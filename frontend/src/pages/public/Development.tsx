import { Link } from "react-router-dom";
import { usePageMeta } from "../../components/usePageMeta";
import { Photo } from "../../components/Photo";
export default function Development() {
  usePageMeta("Web development", "Build accessible, responsive interfaces.");
  return (
    <section className="container-x band">
      <div className="eyebrow">Career development</div>
      <h1>Web development</h1>
      <p className="intro">Build accessible, responsive interfaces.</p>
      <div className="pair">
        <Photo number={4} />
        <div>
          <article className="card-x line">
            <h3>First exercise</h3>
            <p>
              Draw the layout of a local library catalogue. Identify the
              headings, navigation and details readers need.
            </p>
          </article>
          <article className="card-x line">
            <h3>Guided practice</h3>
            <p>
              Build a responsive page with semantic HTML and CSS. Add a
              keyboard-friendly filter and test empty results.
            </p>
          </article>
          <article className="card-x line">
            <h3>Portfolio project</h3>
            <p>
              Publish a small catalogue with sample books. Include setup
              instructions, mobile screenshots and accessibility test notes.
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
