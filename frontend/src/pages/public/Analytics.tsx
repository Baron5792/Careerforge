import { Link } from "react-router-dom";
import { usePageMeta } from "../../components/usePageMeta";
import { Photo } from "../../components/Photo";
export default function Analytics() {
  usePageMeta("Data analytics", "Find patterns and explain what changed.");
  return (
    <section className="container-x band">
      <div className="eyebrow">Career development</div>
      <h1>Data analytics</h1>
      <p className="intro">Find patterns and explain what changed.</p>
      <div className="pair">
        <Photo number={1} />
        <div>
          <article className="card-x line">
            <h3>First exercise</h3>
            <p>
              Start with an inventory sheet. Check for duplicate orders,
              inconsistent dates and missing prices. Keep a short cleaning log.
            </p>
          </article>
          <article className="card-x line">
            <h3>Guided practice</h3>
            <p>
              Create a table of weekly sales. Compare revenue and order counts
              by region before attributing a decline to demand.
            </p>
          </article>
          <article className="card-x line">
            <h3>Portfolio project</h3>
            <p>
              Build a one-page sales report with two charts and a
              recommendation. Include one caveat about missing data.
            </p>
          </article>
          <Link className="btn btn-x primary" to="/onboarding/goals">
            Set a career goal ↗
          </Link>
        </div>
      </div>
    </section>
  );
}
