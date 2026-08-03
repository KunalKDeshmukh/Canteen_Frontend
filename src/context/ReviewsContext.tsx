import { createContext, useContext, ReactNode } from "react";
import { api } from "@/lib/api";
import { useAuth } from "@/context/AuthContext";

export type Review = {
  id: string;
  vendorId: string;
  itemId?: string;
  itemName?: string;
  userName: string;
  rating: number; // 1-5
  comment: string;
  createdAt: number;
};

interface ReviewsContextType {
  fetchReviewsForVendor: (vendorId: string) => Promise<Review[]>;
  fetchReviewsForItem: (itemId: string) => Promise<Review[]>;
  fetchAverageRating: (vendorId: string, itemId?: string) => Promise<number | null>;
  addReview: (data: {
    vendorId: string;
    itemId?: string;
    itemName?: string;
    userName: string;
    rating: number;
    comment: string;
  }) => Promise<Review>;
}

const ReviewsContext = createContext<ReviewsContextType | undefined>(undefined);

function normalize(raw: any): Review {
  return {
    id: raw.id,
    vendorId: raw.vendorId,
    itemId: raw.itemId ?? undefined,
    itemName: raw.itemName ?? undefined,
    userName: raw.userName,
    rating: raw.rating,
    comment: raw.comment,
    createdAt: raw.createdAt ? new Date(raw.createdAt).getTime() : Date.now(),
  };
}

export function ReviewsProvider({ children }: { children: ReactNode }) {
  const { isAuthenticated } = useAuth();

  const fetchReviewsForVendor = async (vendorId: string) => {
    const raw = await api.get<any[]>(`/api/reviews/vendor/${encodeURIComponent(vendorId)}`, "none");
    return raw.map(normalize);
  };

  const fetchReviewsForItem = async (itemId: string) => {
    const raw = await api.get<any[]>(`/api/reviews/item/${encodeURIComponent(itemId)}`, "none");
    return raw.map(normalize);
  };

  const fetchAverageRating = async (vendorId: string, itemId?: string) => {
    const query = itemId ? `?itemId=${encodeURIComponent(itemId)}` : "";
    const res = await api.get<{ average: number | null }>(
      `/api/reviews/vendor/${encodeURIComponent(vendorId)}/average${query}`,
      "none"
    );
    return res.average;
  };

  const addReview: ReviewsContextType["addReview"] = async (data) => {
    // Posting a review requires a signed-in account on the backend.
    if (!isAuthenticated) {
      throw new Error("Please sign in to post a review.");
    }
    const raw = await api.post<any>("/api/reviews", data);
    return normalize(raw);
  };

  return (
    <ReviewsContext.Provider
      value={{ fetchReviewsForVendor, fetchReviewsForItem, fetchAverageRating, addReview }}
    >
      {children}
    </ReviewsContext.Provider>
  );
}

export function useReviews() {
  const context = useContext(ReviewsContext);
  if (context === undefined) throw new Error("useReviews must be used within a ReviewsProvider");
  return context;
}
