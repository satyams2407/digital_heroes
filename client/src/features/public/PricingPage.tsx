import { plans } from "../../data/mockData";

const benefits = [
  "Access to monthly prize draws",
  "Rolling 5-score tracker",
  "Charity contribution controls",
  "Subscriber dashboard and winnings history",
  "Winner proof upload when eligible"
];

export function PricingPage() {
  return (
    <div className="stack-lg">
      <section className="section">
        <div className="section-copy">
          <p className="eyebrow">Pricing</p>
          <h1>Simple plans, transparent value.</h1>
          <p className="section-intro">
            Stripe Checkout will power monthly and yearly subscriptions, with
            access restrictions enforced from the backend.
          </p>
        </div>
        <div className="card-grid card-grid-2">
          {plans.map((plan) => (
            <article className="pricing-card" key={plan.id}>
              <h2>{plan.name}</h2>
              <p className="price">
                {plan.price} <span>{plan.cadence}</span>
              </p>
              <p>{plan.description}</p>
              <ul className="feature-list">
                {benefits.map((benefit) => (
                  <li key={`${plan.id}-${benefit}`}>{benefit}</li>
                ))}
              </ul>
              <button className="button button-primary">Start checkout</button>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}