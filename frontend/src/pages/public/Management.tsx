import { Link } from "react-router-dom";
import { usePageMeta } from "../../components/usePageMeta";
import { Photo } from "../../components/Photo";
export default function Management() {
  usePageMeta(
    "Project management",
    "Bring people, deadlines and budgets together.",
  );
  return (
    <section className="container-x band">
      <div className="eyebrow">Career development</div>
      <h1>Project management</h1>
      <p className="intro">Bring people, deadlines and budgets together.</p>
      <div className="pair">
        <Photo number={3} />
        <div>
          <article className="card-x line">
            <h3>First exercise</h3>
            <p>
              Plan a community workshop for twenty people. Write a one-paragraph
              brief and define the budget and a measurable outcome.
            </p>
          </article>
          <article className="card-x line">
            <h3>Guided practice</h3>
            <p>
              Work backwards from the event date. Identify who owns the venue,
              publicity and registration. Highlight dependencies.
            </p>
          </article>
          <article className="card-x line">
            <h3>Portfolio project</h3>
            <p>
              Prepare a project plan and a risk register. Explain how you would
              respond if the venue cancelled a week before launch.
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
