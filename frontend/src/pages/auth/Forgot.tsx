import { usePageMeta } from "../../components/usePageMeta";
import { Photo } from "../../components/Photo";
import { MailCheck } from "lucide-react";
import { Link } from "react-router-dom";

export const Forgot = () => {
  usePageMeta("Forgot password?", "Enter your email to request a reset link.");
  return (
    <div className="container-x auth-pair">
      <aside>
        <Photo className="auth-shot" number={1} />
        <div className="eyebrow">Account recovery</div>
        <h2>Find your reset email.</h2>
        <p>
          Use the email address you registered with. Check your spam folder and
          open the newest reset message. If you still need help, contact support
          without including your password.
        </p>
        <Link to="/support">{"Get help signing in"} →</Link>
      </aside>
      <section className="authzone">
        <div className="card-x sheet">
          <span className="icon-tile authicon">
            <MailCheck />
          </span>
          <h1>Forgot password?</h1>
          <p>Enter your email to request a reset link.</p>
          <form method="dialog" noValidate>
            <div className="field">
              <label htmlFor="email">Email address</label>
              <div className="position-relative">
                <input
                  className="input-x"
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                />
              </div>
            </div>
            <button type="button" className="btn primary w-100 mt-3">
              Send reset link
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
export default Forgot;
