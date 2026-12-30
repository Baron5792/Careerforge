import { Link } from "react-router-dom";
import { usePageMeta } from "../../components/usePageMeta";
export default function Discovery() {
  usePageMeta(
    "Which task feels most like you?",
    "Pick an activity you would willingly repeat. Open its suggestion and try the exercise before settling on a path.",
  );
  return (
    <section className="container-x band">
      <div className="eyebrow">Career discovery</div>
      <h1>Which task feels most like you?</h1>
      <p className="intro">
        Pick an activity you would willingly repeat. Open its suggestion and try
        the exercise before settling on a path.
      </p>
      <details name="discovery">
        <summary>Explain why a number changed</summary>
        <h3>Try data analytics</h3>
        <p>
          Spotting discrepancies is a useful starting point. Your next challenge
          is querying and cleaning data.
        </p>
        <Link to="/paths/data-analytics">A monthly sales report ↗</Link>
      </details>
      <details name="discovery">
        <summary>Make a frustrating process easier</summary>
        <h3>Try product design</h3>
        <p>
          Understanding pain points is a useful starting point. Your next
          challenge is prototyping and testing.
        </p>
        <Link to="/paths/product-design">A redesigned returns flow ↗</Link>
      </details>
      <details name="discovery">
        <summary>Get people working to a deadline</summary>
        <h3>Try project management</h3>
        <p>
          Organising group work is a useful starting point. Your next challenge
          is planning dependencies.
        </p>
        <Link to="/paths/project-management">A workshop plan ↗</Link>
      </details>
      <details name="discovery">
        <summary>Build an interactive page</summary>
        <h3>Try web development</h3>
        <p>
          Writing for an audience is a useful starting point. Your next
          challenge is responsive layouts.
        </p>
        <Link to="/paths/web-development">A library catalogue ↗</Link>
      </details>
      <details name="discovery">
        <summary>Keep sensitive information safe</summary>
        <h3>Try cybersecurity</h3>
        <p>
          Handling sensitive records is a useful starting point. Your next
          challenge is assessing access risks.
        </p>
        <Link to="/paths/cybersecurity">A risk register ↗</Link>
      </details>
      <details name="discovery">
        <summary>Test what interests an audience</summary>
        <h3>Try digital marketing</h3>
        <p>
          Understanding buying habits is a useful starting point. Your next
          challenge is campaign measurement.
        </p>
        <Link to="/paths/digital-marketing">A newsletter experiment ↗</Link>
      </details>
      <Link className="primary mt-4" to="/compare">
        Compare all six paths
      </Link>
    </section>
  );
}
