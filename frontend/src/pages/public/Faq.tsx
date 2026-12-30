import {site} from "../../config/environment";
import { Link } from "react-router-dom";
import { usePageMeta } from "../../components/usePageMeta";
export default function Faq() {
  usePageMeta(
    "Common questions",
    "Choosing a path, fitting learning into your week and understanding the preview.",
  );
  return (
    <section className="container-x band">
      <div className="eyebrow">Career discovery</div>
      <h1>Common questions</h1>
      <p className="intro">
        Choosing a path, fitting learning into your week and understanding the
        preview.
      </p>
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
        <summary>How much time should I set aside?</summary>
        <p>
          Start with two short sessions and one longer project block each week.
          Adjust after a trial week.
        </p>
        <Link to="/resources/learning-plan">See a sample week →</Link>
      </details>
      <details>
        <summary>Is the readiness score a qualification?</summary>
        <p>
          No. The dashboard shows sample progress. It does not certify
          professional competence.
        </p>
      </details>
      <Link className="primary mt-4" to="/support">
        Contact support
      </Link>
    </section>
  );
}
