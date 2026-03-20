import { useEffect, useState } from "react";
import { fetchAdminOverview } from "../../lib/api";
import { fallbackAdminOverview } from "../../lib/fallbacks";
import { AdminOverview } from "../../types/api";

export function AdminDashboardPage() {
  const cards = [
    {
      title: "User management",
      detail: "View, edit, and support subscriber records and profile metadata."
    },
    {
      title: "Subscription control",
      detail: "Review active, inactive, cancelled, and lapsed subscription states."
    },
    {
      title: "Score overrides",
      detail: "Correct subscriber score history while preserving auditability."
    },
    {
      title: "Draw management",
      detail: "Run simulations, configure logic mode, and publish official results."
    },
    {
      title: "Charity management",
      detail: "Create and update charity stories, media, and featured homepage slots."
    },
    {
      title: "Winner verification",
      detail: "Approve submissions, reject invalid proof, and mark payouts complete."
    }
  ];

  const [overview, setOverview] = useState<AdminOverview>(fallbackAdminOverview);
  const [status, setStatus] = useState("Loading admin overview...");

  useEffect(() => {
    let active = true;

    fetchAdminOverview()
      .then((data) => {
        if (!active) {
          return;
        }
        setOverview(data);
        setStatus("");
      })
      .catch(() => {
        if (!active) {
          return;
        }
        setStatus("Showing seeded admin metrics until the backend is connected to live data.");
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="stack-lg">
      <section className="section">
        <div className="section-copy">
          <p className="eyebrow">Admin dashboard</p>
          <h1>Operational control across every core module.</h1>
          <p className="section-intro">
            The admin area is structured around the PRD: users, subscriptions,
            scores, draws, charities, winner verification, payouts, and high-level
            reports.
          </p>
          {status ? <p className="status-note">{status}</p> : null}
        </div>

        <div className="stats-grid">
          <article className="panel">
            <span>Total users</span>
            <strong>{overview.totalUsers}</strong>
          </article>
          <article className="panel">
            <span>Active subscriptions</span>
            <strong>{overview.activeSubscriptions}</strong>
          </article>
          <article className="panel">
            <span>Total draws</span>
            <strong>{overview.totalDraws}</strong>
          </article>
          <article className="panel">
            <span>Charity count</span>
            <strong>{overview.charityCount}</strong>
          </article>
        </div>

        <div className="card-grid card-grid-3">
          {cards.map((card) => (
            <article className="card" key={card.title}>
              <h3>{card.title}</h3>
              <p>{card.detail}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}