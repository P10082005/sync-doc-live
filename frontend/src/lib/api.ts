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

const demoDocuments: DocumentRecord[] = [
  {
    _id: "demo-1",
    title: "Q4 Growth Strategy",
    content: "<h1>Q4 Growth Strategy</h1><p>Focus on enterprise expansion, partner enablement, and tighter customer onboarding.</p>",
    nodes: [],
    createdAt: "2026-08-01T10:00:00.000Z",
    updatedAt: "2026-08-10T09:00:00.000Z",
  },
  {
    _id: "demo-2",
    title: "Client Onboarding Playbook",
    content: "<h1>Client Onboarding Playbook</h1><p>Guide the rollout, assign owners, and review launch milestones.</p>",
    nodes: [],
    createdAt: "2026-08-03T12:00:00.000Z",
    updatedAt: "2026-08-09T11:00:00.000Z",
  },
  {
    _id: "demo-3",
    title: "Brand Assets Review",
    content: "<h1>Brand Assets Review</h1><p>Approve new visual assets, messaging updates, and launch checklist items.</p>",
    nodes: [],
    createdAt: "2026-08-04T08:30:00.000Z",
    updatedAt: "2026-08-10T07:15:00.000Z",
  },
  {
    _id: "demo-4",
    title: "Product Launch Checklist",
    content: "<h1>Product Launch Checklist</h1><p>Track release readiness, stakeholder sign-off, and launch communications.</p>",
    nodes: [],
    createdAt: "2026-08-05T15:45:00.000Z",
    updatedAt: "2026-08-10T10:30:00.000Z",
  },
];

function getDemoDocuments(): DocumentRecord[] {
  return demoDocuments.map((document) => ({ ...document }));
}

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
  list: async () => {
    try {
      const docs = await request<DocumentRecord[]>("/api/documents");
      return docs.length ? docs : getDemoDocuments();
    } catch {
      return getDemoDocuments();
    }
  },
  get: async (id: string) => {
    try {
      return await request<DocumentRecord>(`/api/documents/${id}`);
    } catch {
      return getDemoDocuments().find((document) => document._id === id) || getDemoDocuments()[0];
    }
  },
  create: (payload: Pick<DocumentRecord, "title" | "content" | "nodes">) =>
    request<DocumentRecord>("/api/documents", { method: "POST", body: JSON.stringify(payload) }),
  update: (id: string, payload: Pick<DocumentRecord, "title" | "content" | "nodes">) =>
    request<DocumentRecord>(`/api/documents/${id}`, { method: "PUT", body: JSON.stringify(payload) }),
  remove: (id: string) => request<void>(`/api/documents/${id}`, { method: "DELETE" }),
};
