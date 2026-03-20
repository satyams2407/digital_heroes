import {
  PropsWithChildren,
  createContext,
  useContext,
  useEffect,
  useState
} from "react";
import { getApiBaseUrl } from "../../lib/api";
import { fallbackDashboard } from "../../lib/fallbacks";

type AuthUser = {
  id: string;
  email: string;
  role: "subscriber" | "admin";
  fullName: string;
  charityId: string | null;
  charityContributionPercentage: number;
  source: "demo";
};

type AuthContextValue = {
  user: AuthUser | null;
  accessToken: string | null;
  loading: boolean;
  isAuthenticated: boolean;
  usesDemoAuth: boolean;
  signUp: (input: {
    fullName: string;
    email: string;
    password: string;
    charityId: string;
    charityContributionPercentage: number;
  }) => Promise<string>;
  signIn: (input: { email: string; password: string }) => Promise<string>;
  signOut: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);
const DEMO_STORAGE_KEY = "golf-charity-demo-auth";
const apiBaseUrl = getApiBaseUrl();

function deriveDemoUser(email?: string, fullName?: string): AuthUser {
  const isAdmin = email?.toLowerCase().includes("admin") ?? false;
  return {
    id: isAdmin ? "admin-1" : fallbackDashboard.profile?.id ?? "user-1",
    email:
      email ??
      (isAdmin
        ? "admin@example.com"
        : fallbackDashboard.profile?.email ?? "alex@example.com"),
    role: isAdmin ? "admin" : "subscriber",
    fullName:
      fullName ??
      (isAdmin
        ? "Operations Admin"
        : fallbackDashboard.profile?.fullName ?? "Alex Walker"),
    charityId: isAdmin ? null : fallbackDashboard.profile?.charityId ?? "charity-1",
    charityContributionPercentage:
      isAdmin ? 0 : fallbackDashboard.profile?.charityContributionPercentage ?? 15,
    source: "demo"
  };
}

function saveDemoUser(user: AuthUser | null) {
  if (!user) {
    localStorage.removeItem(DEMO_STORAGE_KEY);
    return;
  }

  localStorage.setItem(DEMO_STORAGE_KEY, JSON.stringify(user));
}

function getDemoUser() {
  const raw = localStorage.getItem(DEMO_STORAGE_KEY);
  if (!raw) {
    return null;
  }

  try {
    return JSON.parse(raw) as AuthUser;
  } catch {
    return null;
  }
}

async function syncDemoProfile(user: AuthUser) {
  const response = await fetch(`${apiBaseUrl}/auth/sync-profile`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-demo-user-id": user.id,
      "x-demo-role": user.role
    },
    body: JSON.stringify({
      fullName: user.fullName,
      charityId: user.charityId,
      charityContributionPercentage: user.charityContributionPercentage
    })
  });

  const payload = await response.json();
  if (!response.ok || !payload.success) {
    throw new Error(payload.message || "Failed to sync demo profile.");
  }
}

export function AuthProvider({ children }: PropsWithChildren) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setUser(getDemoUser());
    setLoading(false);
  }, []);

  async function signUp(input: {
    fullName: string;
    email: string;
    password: string;
    charityId: string;
    charityContributionPercentage: number;
  }) {
    const demoUser = deriveDemoUser(input.email, input.fullName);
    demoUser.charityId = input.charityId;
    demoUser.charityContributionPercentage = input.charityContributionPercentage;

    await syncDemoProfile(demoUser);
    setUser(demoUser);
    saveDemoUser(demoUser);
    setLoading(false);
    return "Demo account created and profile synced to the backend persistence layer.";
  }

  async function signIn(input: { email: string; password: string }) {
    const demoUser = deriveDemoUser(input.email);
    setUser(demoUser);
    saveDemoUser(demoUser);
    setLoading(false);
    return "Demo sign-in complete.";
  }

  async function signOut() {
    setUser(null);
    saveDemoUser(null);
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        accessToken: null,
        loading,
        isAuthenticated: Boolean(user),
        usesDemoAuth: true,
        signUp,
        signIn,
        signOut
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider.");
  }
  return context;
}