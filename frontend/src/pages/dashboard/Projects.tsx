import { Link } from "react-router-dom";
import { usePageMeta } from "../../components/usePageMeta";
export default function Projects() {
  usePageMeta(
    "Sales review",
    "A practice brief for a store manager who wants to understand a dip in sales.",
  );
  return (
    <section className="container-x band">
      <div className="eyebrow">Learning dashboard / Sample progress</div>
      <h1>Sales review</h1>
      <p className="intro">
        A practice brief for a store manager who wants to understand a dip in
        sales.
      </p>
      <nav className="actions">
        <Link to="/dashboard">Overview</Link>
        <Link to="/dashboard/roadmap">Roadmap</Link>
        <Link to="/dashboard/assessment">Skills</Link>
        <Link to="/dashboard/projects">Projects</Link>
        <Link to="/resources">Learning hub</Link>
      </nav>
      <article className="card-x line">
        <h3>01 / Prepare</h3>
        <p>
          Create a sample sheet with date, region, units and price. Include two
          regions and four weeks of orders.
        </p>
      </article>
      <article className="card-x line">
        <h3>02 / Investigate</h3>
        <p>
          Multiply units by price, group by week and compare volume against
          average order value.
        </p>
      </article>
      <article className="card-x line">
        <h3>03 / Deliver</h3>
        <p>
          Share a one-page report with a chart, one limitation and a recommended
          next step.
        </p>
      </article>
      <Link className="btn btn-x primary" to="/resources/portfolio">
        Document your process ↗
      </Link>
    </section>
  );
}
