import { useEffect, useState } from "react";
import { fetchDraws } from "../../lib/api";
import { fallbackDraws } from "../../lib/fallbacks";
import { DrawSummary } from "../../types/api";

export function DrawsPage() {
  const [draws, setDraws] = useState<DrawSummary[]>(fallbackDraws);
  const [status, setStatus] = useState("Loading published draw records...");

  useEffect(() => {
    let active = true;

    fetchDraws()
      .then((data) => {
        if (!active) {
          return;
        }
        setDraws(data);
        setStatus("");
      })
      .catch(() => {
        if (!active) {
          return;
        }
        setStatus("Showing seeded draw history until the draw API is connected to live data.");
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="stack-lg">
      <section className="section">
        <div className="section-copy">
          <p className="eyebrow">Draw mechanics</p>
          <h1>Monthly draws with simulation and rollover logic.</h1>
          <p className="section-intro">
            The system supports 3-number, 4-number, and 5-number matches,
            including a pre-publish simulation mode and rollover jackpots for
            unclaimed 5-match prizes.
          </p>
          {status ? <p className="status-note">{status}</p> : null}
        </div>

        <div className="card-grid card-grid-3">
          <article className="card">
            <h3>Random draw mode</h3>
            <p>
              Standard lottery-style generation for a clean and auditable monthly
              result.
            </p>
          </article>
          <article className="card">
            <h3>Algorithmic mode</h3>
            <p>
              Weighted generation informed by score frequency trends across the
              active subscriber base.
            </p>
          </article>
          <article className="card">
            <h3>Prize splits</h3>
            <p>
              40% to five-match, 35% to four-match, and 25% to three-match, with
              equal split across winners in a tier.
            </p>
          </article>
        </div>

        <div className="card-grid card-grid-2">
          {draws.map((draw) => (
            <article className="card" key={draw.id}>
              <p className="pill pill-soft">{draw.monthKey}</p>
              <h3>{draw.winningNumbers.join(" - ")}</h3>
              <p>Mode: {draw.mode}</p>
              <p>{draw.isRollover ? "No 5-match winner. Jackpot rolled forward." : "Published result with no rollover."}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}