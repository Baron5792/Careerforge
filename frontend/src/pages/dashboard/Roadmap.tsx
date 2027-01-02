import { Link } from "react-router-dom";
import { usePageMeta } from "../../components/usePageMeta";
export default function Roadmap() {
  usePageMeta(
    "Your learning roadmap",
    "Eight weeks of practice in data analytics.",
  );
  return (
    <section className="container-x band">
      <div className="eyebrow">Learning dashboard / Sample progress</div>
      <h1>Your learning roadmap</h1>
      <p className="intro">Eight weeks of practice in data analytics.</p>
      <nav className="actions">
        <Link to="/dashboard">Overview</Link>
        <Link to="/dashboard/roadmap">Roadmap</Link>
        <Link to="/dashboard/assessment">Skills</Link>
        <Link to="/dashboard/projects">Projects</Link>
        <Link to="/resources">Learning hub</Link>
      </nav>
      <article className="card-x line">
        <h3>Weeks 1–2 · Foundations</h3>
        <p>
          Organise a spreadsheet, calculate totals and check duplicate rows.
        </p>
      </article>
      <article className="card-x line">
        <h3>Weeks 3–4 · Data quality</h3>
        <p>
          Clean a sales export and document changes. Compare revenue by week.
        </p>
      </article>
      <article className="card-x line">
        <h3>Weeks 5–6 · Reporting</h3>
        <p>
          Build a chart for a manager and explain what the chart cannot tell
          you.
        </p>
      </article>
      <article className="card-x line">
        <h3>Weeks 7–8 · Portfolio</h3>
        <p>
          Share the report for feedback, revise your recommendation and rehearse
          a walkthrough.
        </p>
      </article>
      <Link className="btn btn-x primary" to="/resources/portfolio">
        Write a case study ↗
      </Link>
    </section>
  );
}
