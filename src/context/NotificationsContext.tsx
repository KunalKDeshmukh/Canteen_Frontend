import { createContext, useContext, useState, ReactNode, useEffect } from "react";
import { api } from "@/lib/api";
import { useAuth } from "@/context/AuthContext";

export type AppNotification = {
  id: string;
  title: string;
  message: string;
  createdAt: number;
  read: boolean;
  link?: string;
};

interface NotificationsContextType {
  notifications: AppNotification[];
  unreadCount: number;
  addNotification: (data: { title: string; message: string; link?: string }) => void;
  markAllRead: () => void;
  markRead: (id: string) => void;
  clearAll: () => void;
  refresh: () => void;
}

const NotificationsContext = createContext<NotificationsContextType | undefined>(undefined);

const seedNotifications: AppNotification[] = [
  {
    id: "local-seed-1",
    title: "Welcome to CanteenHub! 🎉",
    message: "Browse today's specials and combo offers from every canteen on campus.",
    createdAt: Date.now() - 1000 * 60 * 60 * 6,
    read: true,
  },
];

function normalize(raw: any): AppNotification {
  return {
    id: String(raw.id),
    title: raw.title,
    message: raw.message,
    link: raw.link ?? undefined,
    read: !!raw.isRead || !!raw.read,
    createdAt: raw.createdAt ? new Date(raw.createdAt).getTime() : Date.now(),
  };
}

export function NotificationsProvider({ children }: { children: ReactNode }) {
  const { isAuthenticated } = useAuth();
  const [notifications, setNotifications] = useState<AppNotification[]>([]);

  // Local (non-persisted) notifications used for in-session status animation
  // ticks that don't have a real backend event behind them yet. Anything
  // fetched from the server is kept separately and merged in.
  useEffect(() => {
    if (!isAuthenticated) {
      setNotifications(seedNotifications);
      return;
    }
    loadFromServer();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isAuthenticated]);

  function loadFromServer() {
    api
      .get<any[]>("/api/notifications")
      .then((raw) => {
        const fromServer = raw.map(normalize);
        setNotifications((prev) => {
          const localOnly = prev.filter((n) => n.id.startsWith("local-"));
          return [...fromServer, ...localOnly].sort((a, b) => b.createdAt - a.createdAt);
        });
      })
      .catch(() => {
        // keep whatever was already shown
      });
  }

  const refresh = () => {
    if (isAuthenticated) loadFromServer();
  };

  const addNotification: NotificationsContextType["addNotification"] = (data) => {
    const notif: AppNotification = {
      id: `local-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
      createdAt: Date.now(),
      read: false,
      ...data,
    };
    setNotifications((prev) => [notif, ...prev].slice(0, 50));
  };

  const markRead = (id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
    if (id.startsWith("local-")) return;
    api.patch(`/api/notifications/${id}/read`).catch(() => {
      // best-effort; local state already reflects "read"
    });
  };

  const markAllRead = () => {
    const unreadServerIds = notifications.filter((n) => !n.read && !n.id.startsWith("local-")).map((n) => n.id);
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    unreadServerIds.forEach((id) => {
      api.patch(`/api/notifications/${id}/read`).catch(() => {});
    });
  };

  const clearAll = () => setNotifications([]);

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <NotificationsContext.Provider
      value={{ notifications, unreadCount, addNotification, markAllRead, markRead, clearAll, refresh }}
    >
      {children}
    </NotificationsContext.Provider>
  );
}

export function useNotifications() {
  const context = useContext(NotificationsContext);
  if (context === undefined)
    throw new Error("useNotifications must be used within a NotificationsProvider");
  return context;
}
