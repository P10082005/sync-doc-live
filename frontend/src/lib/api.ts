const API_URL = import.meta.env.VITE_API_URL || (import.meta.env.DEV ? "http://localhost:4000" : "");
const API_KEY = import.meta.env.VITE_API_KEY;

export type DocumentRecord = {
  _id: string;
  title: string;
  content: string;
  nodes: unknown[];
  createdAt: string;
  updatedAt: string;
};

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  if (!API_URL) throw new Error("VITE_API_URL must be configured for this deployment");
  const headers = new Headers(options.headers);
  headers.set("Content-Type", "application/json");
  if (API_KEY) headers.set("x-api-key", API_KEY);
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers,
  });
  if (!response.ok) {
    const body = await response.json().catch(() => ({ error: response.statusText }));
    throw new Error(body.error || "The request failed");
  }
  return response.status === 204 ? undefined as T : response.json() as Promise<T>;
}

export const documentsApi = {
  list: () => request<DocumentRecord[]>("/api/documents"),
  get: (id: string) => request<DocumentRecord>(`/api/documents/${id}`),
  create: (payload: Pick<DocumentRecord, "title" | "content" | "nodes">) =>
    request<DocumentRecord>("/api/documents", { method: "POST", body: JSON.stringify(payload) }),
  update: (id: string, payload: Pick<DocumentRecord, "title" | "content" | "nodes">) =>
    request<DocumentRecord>(`/api/documents/${id}`, { method: "PUT", body: JSON.stringify(payload) }),
  remove: (id: string) => request<void>(`/api/documents/${id}`, { method: "DELETE" }),
};
