import { Link } from "react-router-dom";
import { usePageMeta } from "../../components/usePageMeta";
import { Photo } from "../../components/Photo";
export default function Design() {
  usePageMeta(
    "Product design",
    "Make a difficult task easier for someone to complete.",
  );
  return (
    <section className="container-x band">
      <div className="eyebrow">Career development</div>
      <h1>Product design</h1>
      <p className="intro">
        Make a difficult task easier for someone to complete.
      </p>
      <div className="pair">
        <Photo number={2} />
        <div>
          <article className="card-x line">
            <h3>First exercise</h3>
            <p>
              Ask a volunteer to walk through booking an appointment. Note where
              they hesitate without suggesting a solution.
            </p>
          </article>
          <article className="card-x line">
            <h3>Guided practice</h3>
            <p>
              Sketch three versions of the confusing step. Turn the clearest
              version into a clickable prototype.
            </p>
          </article>
          <article className="card-x line">
            <h3>Portfolio project</h3>
            <p>
              Test the prototype with two people. Document the original problem,
              a design decision and a revision based on feedback.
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
