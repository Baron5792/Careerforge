import { Link } from "react-router-dom";
import { usePageMeta } from "../../components/usePageMeta";
import { site } from "../../config/environment";
export default function Faq() {
  usePageMeta("FAQ", "Answers to questions about changing careers.");
  return (
    <section className="reading">
      <h1>Common questions</h1>
      <details>
        <summary>Can I apply for jobs here?</summary>
        <p>
          {site.name} helps you prepare for a new career. We do not recruit or
          process job applications.
        </p>
      </details>
      <details>
        <summary>What if I haven’t chosen a direction?</summary>
        <p>
          Try a short project from two different paths. Compare which tasks you
          enjoyed and which you would willingly repeat.
        </p>
      </details>
      <details>
        <summary>Do I need a professional qualification?</summary>
        <p>
          You can start these exercises without one. Check individual training
          and licensing requirements for your target occupation and location.
        </p>
      </details>
      <details>
        <summary>What if I only have a few hours a week?</summary>
        <p>
          Break a project into short exercises. Use one longer block to put them
          together.
        </p>
        <Link to="/resources/study-plan">See a sample week →</Link>
      </details>
      <Link className="primary mt-4" to="/support">
        Contact support
      </Link>
    </section>
  );
}
