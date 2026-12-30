import { Link } from "react-router-dom";
import { usePageMeta } from "../../components/usePageMeta";
import { site } from "../../config/environment";
export default function Support() {
  usePageMeta(
    "How can we help?",
    "Find a starting point or get help with your account.",
  );
  return (
    <section className="container-x band">
      <div className="eyebrow">Career development</div>
      <h1>How can we help?</h1>
      <p className="intro">
        Find a starting point or get help with your account.
      </p>
      <div className="pair">
        <div>
          <article className="card-x line">
            <h3>How do I choose a path?</h3>
            <p>
              Try the first exercise in two paths and compare which task you
              enjoyed repeating.
            </p>
          </article>
          <article className="card-x line">
            <h3>Where is my roadmap?</h3>
            <p>
              Open the roadmap preview to see an example of a weekly plan.
              Progress is illustrative in this version.
            </p>
          </article>
          <Link className="primary" to="/auth/forgot-password">
            Reset password ↗
          </Link>
          <p>Contact {site.support}</p>
        </div>
        <form method="dialog" noValidate>
          <label className="field">
            Your name
            <input className="input-x" name="name" autoComplete="name" />
          </label>
          <label className="field">
            Your email
            <input
              className="input-x"
              name="email"
              type="email"
              autoComplete="email"
            />
          </label>
          <label className="field">
            How can we help?
            <textarea className="input-x" name="message" rows={5} />
          </label>
          <button type="button" className="btn primary">
            Send message
          </button>
        </form>
      </div>
    </section>
  );
}
