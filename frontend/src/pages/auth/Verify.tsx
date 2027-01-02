import { Mail } from "lucide-react";
import { site } from "../../config/environment";
import { usePageMeta } from "../../components/usePageMeta";
import { MailCheck } from "lucide-react";
import { Link } from "react-router-dom";

export const Verify = () => {
  usePageMeta(
    "Verify your email",
    "Confirm your email address to finish setting up your account.",
  );
  return (
    <div className="container-x auth-pair">
      <aside>
        <img className="auth-shot" src="/ascent.png" alt="" />
        <div className="eyebrow">Email confirmation</div>
        <h2>Check the address you used.</h2>
        <p>
          Open the latest message from {site.name}. Follow the link and confirm
          your email here. If the link has expired, request a replacement on
          this page.
        </p>
        <Link to="/support">{"Visit support"} →</Link>
      </aside>
      <section className="authzone">
        <div className="card-x sheet">
          <span className="icon-tile">
            <MailCheck />
          </span>
          <h1>Check your inbox</h1>
          <p>
            Follow the verification link in your email. Check your spam folder
            if it hasn’t arrived.
          </p>
          <form method="dialog" noValidate>
            <div className="field">
              <label htmlFor="email">Email address</label>
              <div className="position-relative">
                <span className="input-group input-x">
                  <span className="input-group-text" aria-hidden="true">
                    <Mail size={18} />
                  </span>
                  <input
                    className="form-control"
                    placeholder="you@example.com"
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                  />
                </span>
              </div>
            </div>
            <button type="button" className="btn btn-x primary w-100 mt-3">
              Resend email
            </button>
          </form>
          <p className="mt-4">
            <Link to="/auth/login">Sign in</Link>
          </p>
        </div>
      </section>
    </div>
  );
};
export default Verify;
