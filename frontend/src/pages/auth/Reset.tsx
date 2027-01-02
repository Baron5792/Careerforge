import { LockKeyhole, Eye, EyeOff, ShieldCheck } from "lucide-react";
import { useState } from "react";
import { usePageMeta } from "../../components/usePageMeta";
import { KeyRound } from "lucide-react";
import { Link } from "react-router-dom";

export const Reset = () => {
  usePageMeta("Reset password", "Choose a new password for your account.");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  return (
    <div className="container-x auth-pair">
      <aside>
        <img className="auth-shot" src="/ascent.png" alt="" />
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
          <span className="icon-tile">
            <KeyRound />
          </span>
          <h1>Reset password</h1>
          <p>Choose a new password for your account.</p>
          <form method="dialog" noValidate>
            <div className="field">
              <label htmlFor="password">Password</label>
              <div className="position-relative">
                <span className="input-group input-x">
                  <span className="input-group-text" aria-hidden="true">
                    <LockKeyhole size={18} />
                  </span>
                  <input
                    className="form-control"
                    placeholder="Enter your password"
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="new-password"
                  />
                  <button
                    className="reveal"
                    type="button"
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                    aria-controls="password"
                    onClick={() => setShowPassword((visible) => !visible)}
                  >
                    {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                  </button>
                </span>
              </div>
            </div>
            <div className="field">
              <label htmlFor="confirm">Confirm password</label>
              <div className="position-relative">
                <span className="input-group input-x">
                  <span className="input-group-text" aria-hidden="true">
                    <ShieldCheck size={18} />
                  </span>
                  <input
                    className="form-control"
                    placeholder="Repeat your password"
                    id="confirm"
                    name="confirm"
                    type={showConfirm ? "text" : "password"}
                    autoComplete="new-password"
                  />
                  <button
                    className="reveal"
                    type="button"
                    aria-label={
                      showConfirm
                        ? "Hide confirm password"
                        : "Show confirm password"
                    }
                    aria-controls="confirm"
                    onClick={() => setShowConfirm((visible) => !visible)}
                  >
                    {showConfirm ? <EyeOff size={19} /> : <Eye size={19} />}
                  </button>
                </span>
              </div>
            </div>
            <button type="button" className="btn btn-x primary w-100 mt-3">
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
