import { usePageMeta } from "../../components/usePageMeta";
import { Photo } from "../../components/Photo";
import { KeyRound } from "lucide-react";
import { Link } from "react-router-dom";

export const Reset = () => {
  usePageMeta("Reset password", "Choose a new password for your account.");
  return (
    <div className="container-x auth-pair">
      <aside>
        <Photo className="auth-shot" number={3} />
        <div className="eyebrow">Account recovery</div>
        <h2>Choose a fresh password.</h2>
        <p>
          Use a password you haven’t used for another service. Enter it twice,
          then sign in with the new password. An expired link can be replaced
          from the password recovery page.
        </p>
        <Link to="/auth/forgot-password">{"Request another link"} →</Link>
      </aside>
      <section className="authzone">
        <div className="card-x sheet">
          <span className="icon-tile authicon">
            <KeyRound />
          </span>
          <h1>Reset password</h1>
          <p>Choose a new password for your account.</p>
          <form method="dialog" noValidate>
            <div className="field">
              <label htmlFor="password">Password</label>
              <div className="position-relative">
                <input
                  className="input-x"
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="new-password"
                />
              </div>
            </div>
            <div className="field">
              <label htmlFor="confirm">Confirm password</label>
              <div className="position-relative">
                <input
                  className="input-x"
                  id="confirm"
                  name="confirm"
                  type="password"
                  autoComplete="new-password"
                />
              </div>
            </div>
            <button type="button" className="btn primary w-100 mt-3">
              Update password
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
export default Reset;
