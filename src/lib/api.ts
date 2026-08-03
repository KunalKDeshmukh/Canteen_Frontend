// Central place that knows how to talk to the Spring Boot backend.
// Every context (Auth, Orders, Wishlist, etc.) should import `api` from here
// instead of hand-rolling its own fetch() calls.

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8084";

const USER_TOKEN_KEY = "canteenhub_token";
const STAFF_TOKEN_KEY = "canteenhub_staff_token";

export function getUserToken() {
  return localStorage.getItem(USER_TOKEN_KEY);
}
export function setUserToken(token: string | null) {
  if (token) localStorage.setItem(USER_TOKEN_KEY, token);
  else localStorage.removeItem(USER_TOKEN_KEY);
}

export function getStaffToken() {
  return localStorage.getItem(STAFF_TOKEN_KEY);
}
export function setStaffToken(token: string | null) {
  if (token) localStorage.setItem(STAFF_TOKEN_KEY, token);
  else localStorage.removeItem(STAFF_TOKEN_KEY);
}

export class ApiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

type RequestOptions = {
  method?: "GET" | "POST" | "PUT" | "DELETE" | "PATCH";
  body?: unknown;
  /** Which bearer token to attach, if any. Defaults to the customer token. */
  auth?: "user" | "staff" | "none";
};

async function request<T>(path: string, opts: RequestOptions = {}): Promise<T> {
  const { method = "GET", body, auth = "user" } = opts;

  const headers: Record<string, string> = {};
  if (body !== undefined) headers["Content-Type"] = "application/json";

  if (auth === "user") {
    const token = getUserToken();
    if (token) headers["Authorization"] = `Bearer ${token}`;
  } else if (auth === "staff") {
    const token = getStaffToken();
    if (token) headers["Authorization"] = `Bearer ${token}`;
  }

  const res = await fetch(`${API_BASE_URL}${path}`, {
    method,
    headers,
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });

  // 204 No Content etc.
  const text = await res.text();
  const data = text ? JSON.parse(text) : null;

  if (!res.ok) {
    const message = (data && (data.message || data.error)) || `Request failed (${res.status})`;
    throw new ApiError(message, res.status);
  }

  return data as T;
}

export const api = {
  get: <T>(path: string, auth?: RequestOptions["auth"]) => request<T>(path, { method: "GET", auth }),
  post: <T>(path: string, body?: unknown, auth?: RequestOptions["auth"]) =>
    request<T>(path, { method: "POST", body, auth }),
  put: <T>(path: string, body?: unknown, auth?: RequestOptions["auth"]) =>
    request<T>(path, { method: "PUT", body, auth }),
  patch: <T>(path: string, body?: unknown, auth?: RequestOptions["auth"]) =>
    request<T>(path, { method: "PATCH", body, auth }),
  delete: <T>(path: string, auth?: RequestOptions["auth"]) => request<T>(path, { method: "DELETE", auth }),
};
