import { UserRound, Mail, MessageSquare } from "lucide-react";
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
          <Link className="btn btn-x primary" to="/auth/forgot-password">
            Reset password ↗
          </Link>
          <p>Contact {site.support}</p>
        </div>
        <form method="dialog" noValidate>
          <label className="field">
            Your name
            <span className="input-group input-x">
              <span className="input-group-text" aria-hidden="true">
                <UserRound size={18} />
              </span>
              <input
                className="form-control"
                placeholder="Jordan Ellis"
                name="name"
                autoComplete="name"
              />
            </span>
          </label>
          <label className="field">
            Your email
            <span className="input-group input-x">
              <span className="input-group-text" aria-hidden="true">
                <Mail size={18} />
              </span>
              <input
                className="form-control"
                placeholder="you@example.com"
                name="email"
                type="email"
                autoComplete="email"
              />
            </span>
          </label>
          <label className="field">
            How can we help?
            <span className="input-group input-x">
              <span className="input-group-text" aria-hidden="true">
                <MessageSquare size={18} />
              </span>
              <textarea className="form-control" name="message" rows={5} />
            </span>
          </label>
          <button type="button" className="btn btn-x primary">
            Send message
          </button>
        </form>
      </div>
    </section>
  );
}
