import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { Section } from "../../components/Section";
import { plans } from "../../data/mockData";
import { fetchCharities, fetchDraws } from "../../lib/api";
import { fallbackCharities, fallbackDraws } from "../../lib/fallbacks";
import { CharitySummary, DrawSummary } from "../../types/api";

export function HomePage() {
  const [charities, setCharities] = useState<CharitySummary[]>(fallbackCharities);
  const [draws, setDraws] = useState<DrawSummary[]>(fallbackDraws);

  useEffect(() => {
    let active = true;

    Promise.all([fetchCharities(), fetchDraws()])
      .then(([nextCharities, nextDraws]) => {
        if (!active) {
          return;
        }
        setCharities(nextCharities);
        setDraws(nextDraws);
      })
      .catch(() => {
        // Seeded content is already in place for demo mode.
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="stack-xl">
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">Charity-first membership experience</p>
          <h1>Turn every round into recurring impact.</h1>
          <p className="hero-text">
            Subscribe, track your last five Stableford scores, enter monthly
            draws, and direct part of every payment toward a cause you care
            about.
          </p>
          <div className="hero-actions">
            <Link to="/pricing" className="button button-primary">
              View plans
            </Link>
            <Link to="/charities" className="button button-secondary">
              Explore charities
            </Link>
          </div>
        </div>
        <div className="hero-card">
          <p className="metric-label">Live impact snapshot</p>
          <div className="metric-grid">
            <article>
              <strong>1,284</strong>
              <span>Active subscribers</span>
            </article>
            <article>
              <strong>PS12,840</strong>
              <span>Projected charity funds this month</span>
            </article>
            <article>
              <strong>{draws[0]?.isRollover ? "Rollover" : "Published"}</strong>
              <span>Current draw status</span>
            </article>
            <article>
              <strong>{charities.length}</strong>
              <span>Directory charities loaded</span>
            </article>
          </div>
        </div>
      </section>

      <Section
        eyebrow="Core flow"
        title="What members actually do"
        intro="The product experience follows the PRD closely: subscribe, score, support, and stay eligible for monthly draws."
      >
        <div className="card-grid card-grid-4">
          <article className="card">
            <h3>1. Subscribe</h3>
            <p>Choose monthly or yearly access and activate your dashboard.</p>
          </article>
          <article className="card">
            <h3>2. Enter scores</h3>
            <p>
              Log your latest Stableford rounds. The platform always keeps the
              latest five.
            </p>
          </article>
          <article className="card">
            <h3>3. Support a cause</h3>
            <p>
              Pick a charity at signup and set your contribution percentage with
              a 10% minimum.
            </p>
          </article>
          <article className="card">
            <h3>4. Join the draw</h3>
            <p>
              Participate in monthly prize pools with random or algorithmic draw
              logic.
            </p>
          </article>
        </div>
      </Section>

      <Section
        eyebrow="Pricing"
        title="Built for steady participation"
        intro="A simple subscription model keeps access clear and supports predictable prize-pool and charity calculations."
      >
        <div className="card-grid card-grid-2">
          {plans.map((plan) => (
            <article className="pricing-card" key={plan.id}>
              {plan.emphasis ? (
                <span className="pill pill-highlight">{plan.emphasis}</span>
              ) : null}
              <h3>{plan.name}</h3>
              <p className="price">
                {plan.price} <span>{plan.cadence}</span>
              </p>
              <p>{plan.description}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section
        eyebrow="Featured charities"
        title="Impact stays visible throughout the product"
        intro="The UI leads with emotional value and transparency, not golf cliches."
      >
        <div className="card-grid card-grid-3">
          {charities
            .filter((charity) => charity.featured)
            .map((charity) => (
              <article className="card" key={charity.id}>
                <p className="pill">Minimum {charity.minimumContributionPercentage}%</p>
                <h3>{charity.name}</h3>
                <p>{charity.description}</p>
              </article>
            ))}
        </div>
      </Section>

      <Section
        eyebrow="Recent draws"
        title="Prize logic stays transparent"
        intro="The draw engine supports 3, 4, and 5-number matches with jackpot rollover for unclaimed 5-match results."
      >
        <div className="card-grid card-grid-2">
          {draws.map((draw) => (
            <article className="card" key={draw.id}>
              <p className="pill pill-soft">{draw.monthKey}</p>
              <h3>{draw.winningNumbers.join(" - ")}</h3>
              <p>Mode: {draw.mode}</p>
              <p>{draw.isRollover ? "Jackpot rolled over" : "Published with a confirmed top-tier winner state"}</p>
            </article>
          ))}
        </div>
      </Section>
    </div>
  );
}