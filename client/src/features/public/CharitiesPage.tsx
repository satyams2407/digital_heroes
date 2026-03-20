import { useEffect, useState } from "react";
import { fetchCharities } from "../../lib/api";
import { fallbackCharities } from "../../lib/fallbacks";
import { CharitySummary } from "../../types/api";

export function CharitiesPage() {
  const [charities, setCharities] = useState<CharitySummary[]>(fallbackCharities);
  const [status, setStatus] = useState("Loading charity directory...");

  useEffect(() => {
    let active = true;

    fetchCharities()
      .then((data) => {
        if (!active) {
          return;
        }
        setCharities(data);
        setStatus("");
      })
      .catch(() => {
        if (!active) {
          return;
        }
        setStatus("Showing seeded charity data until the API is fully connected.");
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="stack-lg">
      <section className="section">
        <div className="section-copy">
          <p className="eyebrow">Charity directory</p>
          <h1>Choose where your subscription gives back.</h1>
          <p className="section-intro">
            The directory supports search, filtering, featured stories, and
            charity event promotion as described in the PRD.
          </p>
          {status ? <p className="status-note">{status}</p> : null}
        </div>
        <div className="card-grid card-grid-3">
          {charities.map((charity) => (
            <article className="card" key={charity.id}>
              <div className="stack-sm">
                <div className="inline-spread">
                  <span className="pill">Minimum {charity.minimumContributionPercentage}%</span>
                  <small>{charity.featured ? "Featured" : "Directory"}</small>
                </div>
                <h3>{charity.name}</h3>
                <p>{charity.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}