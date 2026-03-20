import { FormEvent, useEffect, useState } from "react";
import { createScore, fetchDashboard, fetchDraws } from "../../lib/api";
import { fallbackDashboard, fallbackDraws } from "../../lib/fallbacks";
import { DashboardSnapshot, DrawSummary } from "../../types/api";
import { useAuth } from "../auth/AuthProvider";

const demoUserId = "user-1";

export function UserDashboardPage() {
  const { user } = useAuth();
  const activeUserId = user?.id ?? demoUserId;
  const auth = user
    ? {
        demoUserId: user.id,
        demoRole: user.role
      }
    : undefined;
  const [snapshot, setSnapshot] = useState<DashboardSnapshot>(fallbackDashboard);
  const [draws, setDraws] = useState<DrawSummary[]>(fallbackDraws);
  const [scoreValue, setScoreValue] = useState(36);
  const [playedAt, setPlayedAt] = useState("2026-03-20");
  const [status, setStatus] = useState("Loading subscriber dashboard...");
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    let active = true;

    Promise.all([fetchDashboard(activeUserId, auth), fetchDraws()])
      .then(([dashboard, nextDraws]) => {
        if (!active) {
          return;
        }
        setSnapshot(dashboard);
        setDraws(nextDraws);
        setStatus("");
      })
      .catch(() => {
        if (!active) {
          return;
        }
        setStatus("Showing seeded dashboard data until the API or MongoDB connection is fully available.");
      });

    return () => {
      active = false;
    };
  }, [activeUserId, user?.id, user?.role]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSaving(true);
    setStatus("Saving score and refreshing the latest 5 rounds...");

    try {
      const response = await createScore(
        {
          userId: activeUserId,
          scoreValue,
          playedAt
        },
        auth
      );

      setSnapshot((current) => ({
        ...current,
        scores: response.data
      }));
      setStatus(response.message ?? "Score saved.");
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Failed to save score.");
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <div className="stack-lg">
      <section className="section">
        <div className="section-copy">
          <p className="eyebrow">Subscriber dashboard</p>
          <h1>Everything your members need in one place.</h1>
          <p className="section-intro">
            This dashboard now consumes the backend dashboard and score APIs while
            retaining seeded fallback data for local preview mode.
          </p>
          {user ? <p className="status-chip">Signed in as {user.fullName}</p> : null}
          {status ? <p className="status-note">{status}</p> : null}
        </div>
        <div className="dashboard-grid">
          <article className="panel panel-hero">
            <div className="inline-spread">
              <div>
                <p className="eyebrow">Subscription</p>
                <h2>{snapshot.subscription?.status ?? "Inactive"}</h2>
              </div>
              <span className="pill pill-highlight">
                Renews {snapshot.subscription?.renewalDate ?? "Not scheduled"}
              </span>
            </div>
            <p>
              {snapshot.subscription?.planType ?? "No active"} plan. Charity contribution is currently set to {snapshot.profile?.charityContributionPercentage ?? 10}%.
            </p>
          </article>

          <article className="panel">
            <h3>Latest 5 scores</h3>
            <div className="stack-xs">
              {snapshot.scores.map((score) => (
                <div className="score-row" key={score.id}>
                  <span>{score.playedAt}</span>
                  <strong>{score.scoreValue}</strong>
                </div>
              ))}
            </div>
          </article>

          <article className="panel">
            <h3>Add a new score</h3>
            <form className="stack-sm" onSubmit={handleSubmit}>
              <label className="field">
                <span>Stableford score</span>
                <input
                  type="number"
                  min={1}
                  max={45}
                  value={scoreValue}
                  onChange={(event) => setScoreValue(Number(event.target.value))}
                  placeholder="1-45"
                />
              </label>
              <label className="field">
                <span>Round date</span>
                <input type="date" value={playedAt} onChange={(event) => setPlayedAt(event.target.value)} />
              </label>
              <button disabled={isSaving} type="submit" className="button button-primary">
                {isSaving ? "Saving..." : "Save score"}
              </button>
            </form>
          </article>

          <article className="panel">
            <h3>Participation summary</h3>
            <p>{draws.length} draw records available</p>
            <p>{draws.filter((draw) => draw.published).length} published results</p>
            <p>Proof upload required only when marked as a winner</p>
          </article>

          <article className="panel panel-wide">
            <h3>Recent draw outcomes</h3>
            <div className="stack-sm">
              {draws.map((draw) => (
                <div className="draw-row" key={draw.id}>
                  <div>
                    <strong>{draw.monthKey}</strong>
                    <p>{draw.winningNumbers.join(" - ")}</p>
                  </div>
                  <div className="align-right">
                    <strong>{draw.mode}</strong>
                    <p>{draw.isRollover ? "Jackpot rolled over" : "Winner confirmed"}</p>
                  </div>
                </div>
              ))}
            </div>
          </article>
        </div>
      </section>
    </div>
  );
}