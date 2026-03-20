import {
  AdminOverview,
  ApiResponse,
  CharitySummary,
  DashboardSnapshot,
  DrawSummary,
  ScoreEntry,
  SignupPayload
} from "../types/api";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ?? "http://localhost:8080/api";

type AuthOptions = {
  accessToken?: string | null;
  demoUserId?: string | null;
  demoRole?: string | null;
};

async function request<T>(path: string, init?: RequestInit, auth?: AuthOptions) {
  const headers = new Headers(init?.headers ?? {});
  headers.set("Content-Type", "application/json");

  if (auth?.accessToken) {
    headers.set("Authorization", `Bearer ${auth.accessToken}`);
  }
  if (auth?.demoUserId) {
    headers.set("x-demo-user-id", auth.demoUserId);
  }
  if (auth?.demoRole) {
    headers.set("x-demo-role", auth.demoRole);
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...init,
    headers
  });

  const payload = (await response.json()) as ApiResponse<T> & {
    errors?: unknown;
  };

  if (!response.ok || !payload.success) {
    const message = payload.message || "Request failed.";
    throw new Error(message);
  }

  return payload;
}

export function getApiBaseUrl() {
  return API_BASE_URL;
}

export async function fetchCharities() {
  const response = await request<CharitySummary[]>("/charities");
  return response.data;
}

export async function fetchDashboard(userId: string, auth?: AuthOptions) {
  const response = await request<DashboardSnapshot>(`/dashboard/subscriber?userId=${encodeURIComponent(userId)}`, undefined, auth);
  return response.data;
}

export async function fetchDraws() {
  const response = await request<DrawSummary[]>("/draws");
  return response.data;
}

export async function createScore(
  payload: {
    userId: string;
    scoreValue: number;
    playedAt: string;
  },
  auth?: AuthOptions
) {
  const response = await request<ScoreEntry[]>(
    "/scores",
    {
      method: "POST",
      body: JSON.stringify(payload)
    },
    auth
  );
  return response;
}

export async function fetchAdminOverview() {
  const response = await request<AdminOverview>("/admin/overview");
  return response.data;
}

export async function signUpSubscriber(payload: SignupPayload) {
  return request<{ nextStep: string }>("/auth/signup", {
    method: "POST",
    body: JSON.stringify(payload)
  });
}