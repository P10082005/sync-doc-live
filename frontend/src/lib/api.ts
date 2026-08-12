const API_URL = (import.meta.env.VITE_API_URL || (import.meta.env.DEV ? "http://localhost:4000" : "")).replace(/\/$/, "");
const API_KEY = import.meta.env.VITE_API_KEY;

function getStoredUser() {
  try {
    return JSON.parse(localStorage.getItem("syncdoc-user") || "null");
  } catch {
    return null;
  }
}

function setStoredUser(user: unknown) {
  localStorage.setItem("syncdoc-user", JSON.stringify(user));
}

function clearStoredUser() {
  localStorage.removeItem("syncdoc-user");
}

function getAuthToken() {
  return localStorage.getItem("syncdoc-token") || "";
}

function setAuthToken(token: string) {
  localStorage.setItem("syncdoc-token", token);
}

function clearAuthToken() {
  localStorage.removeItem("syncdoc-token");
}

async function getErrorMessage(response: Response, fallback: string): Promise<string> {
  if (response.headers.get("content-type")?.includes("application/json")) {
    try {
      const body = await response.json();
      return body.error || fallback;
    } catch {
      return fallback;
    }
  }

  try {
    const body = await response.text();
    return body || fallback;
  } catch {
    return fallback;
  }
}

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
  const token = getAuthToken();
  if (token) headers.set("Authorization", `Bearer ${token}`);
  if (API_KEY) headers.set("x-api-key", API_KEY);

  let response: Response;
  try {
    response = await fetch(`${API_URL}${path}`, {
      ...options,
      headers,
    });
  } catch (error) {
    throw new Error(error instanceof Error ? error.message : "Network request failed");
  }

  if (!response.ok) {
    const message = await getErrorMessage(response, response.statusText || "The request failed");
    throw new Error(message);
  }

  if (response.status === 204) return undefined as T;
  return response.json() as Promise<T>;
}

export { request };

export const authApi = {
  login: async (email: string, password: string) => {
    const payload = await request<{ token: string; user: { id: string; name: string; email: string; role: string } }>('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
    setAuthToken(payload.token);
    setStoredUser(payload.user);
    return payload;
  },
  register: async (name: string, email: string, password: string) => {
    const payload = await request<{ token: string; user: { id: string; name: string; email: string; role: string } }>('/api/auth/register', {
      method: 'POST',
      body: JSON.stringify({ name, email, password }),
    });
    setAuthToken(payload.token);
    setStoredUser(payload.user);
    return payload;
  },
  logout: () => {
    clearAuthToken();
    clearStoredUser();
  },
  me: async () => {
    const payload = await request<{ user: { id: string; name: string; email: string; role: string } }>('/api/auth/me');
    setStoredUser(payload.user);
    return payload;
  },
  getCurrentUser: () => getStoredUser(),
};

export const documentsApi = {
  list: async () => await request<DocumentRecord[]>("/api/documents"),
  get: async (id: string) => await request<DocumentRecord>(`/api/documents/${id}`),
  create: async (payload: Pick<DocumentRecord, "title" | "content" | "nodes">) =>
    await request<DocumentRecord>("/api/documents", { method: 'POST', body: JSON.stringify(payload) }),
  update: async (id: string, payload: Pick<DocumentRecord, "title" | "content" | "nodes">) =>
    await request<DocumentRecord>(`/api/documents/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  remove: async (id: string) => await request<void>(`/api/documents/${id}`, { method: 'DELETE' }),
};
