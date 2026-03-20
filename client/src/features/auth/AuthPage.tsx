import { FormEvent, useEffect, useState } from "react";
import { fetchCharities } from "../../lib/api";
import { fallbackCharities } from "../../lib/fallbacks";
import { CharitySummary } from "../../types/api";
import { useAuth } from "./AuthProvider";

export function AuthPage() {
  const { signIn, signUp, usesDemoAuth } = useAuth();
  const [mode, setMode] = useState<"signup" | "login">("signup");
  const [fullName, setFullName] = useState("Alex Walker");
  const [email, setEmail] = useState("alex@example.com");
  const [password, setPassword] = useState("DemoPassword123");
  const [charityId, setCharityId] = useState(fallbackCharities[0]?.id ?? "");
  const [contribution, setContribution] = useState(10);
  const [charities, setCharities] = useState<CharitySummary[]>(fallbackCharities);
  const [message, setMessage] = useState("Choose signup to create a new subscriber account or login to restore a session.");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    let active = true;

    fetchCharities()
      .then((data) => {
        if (!active || data.length === 0) {
          return;
        }
        setCharities(data);
        setCharityId((current) => current || data[0].id);
      })
      .catch(() => {
        setMessage("Using seeded charity options until the API is connected to MongoDB.");
      });

    return () => {
      active = false;
    };
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    setMessage(mode === "signup" ? "Creating account and syncing profile..." : "Signing in and restoring session...");

    try {
      const nextMessage =
        mode === "signup"
          ? await signUp({
              fullName,
              email,
              password,
              charityId,
              charityContributionPercentage: contribution
            })
          : await signIn({ email, password });
      setMessage(nextMessage);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Authentication failed.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="stack-lg">
      <section className="auth-shell">
        <div className="auth-card">
          <p className="eyebrow">Access</p>
          <h1>{mode === "signup" ? "Join as a subscriber." : "Welcome back."}</h1>
          <p>
            {usesDemoAuth
              ? "The app now uses MongoDB for persistence, while auth stays in a local demo/session flow until we add the final production auth layer."
              : "Authentication is connected."}
          </p>

          <div className="toggle-row">
            <button type="button" className={mode === "signup" ? "button button-primary" : "button button-secondary"} onClick={() => setMode("signup")}>
              Signup
            </button>
            <button type="button" className={mode === "login" ? "button button-primary" : "button button-secondary"} onClick={() => setMode("login")}>
              Login
            </button>
          </div>

          <form className="stack-sm" onSubmit={handleSubmit}>
            {mode === "signup" ? (
              <label className="field">
                <span>Full name</span>
                <input value={fullName} onChange={(event) => setFullName(event.target.value)} type="text" placeholder="Alex Walker" />
              </label>
            ) : null}
            <label className="field">
              <span>Email</span>
              <input value={email} onChange={(event) => setEmail(event.target.value)} type="email" placeholder="name@example.com" />
            </label>
            <label className="field">
              <span>Password</span>
              <input value={password} onChange={(event) => setPassword(event.target.value)} type="password" placeholder="Create a secure password" />
            </label>
            {mode === "signup" ? (
              <>
                <label className="field">
                  <span>Preferred charity</span>
                  <select value={charityId} onChange={(event) => setCharityId(event.target.value)}>
                    {charities.map((charity) => (
                      <option key={charity.id} value={charity.id}>
                        {charity.name}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="field">
                  <span>Charity contribution %</span>
                  <input
                    type="number"
                    min={10}
                    value={contribution}
                    onChange={(event) => setContribution(Number(event.target.value))}
                  />
                </label>
              </>
            ) : null}
            <button disabled={isSubmitting} type="submit" className="button button-primary">
              {isSubmitting ? "Working..." : mode === "signup" ? "Create account" : "Sign in"}
            </button>
          </form>
          <p className="status-note">{message}</p>
        </div>
      </section>
    </div>
  );
}