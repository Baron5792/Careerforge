import {
  UserRound,
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  ShieldCheck,
} from "lucide-react";
import { useState } from "react";
import { GoogleButton } from "../../components/GoogleButton";
import { site } from "../../config/environment";
import { usePageMeta } from "../../components/usePageMeta";
import { KeyRound } from "lucide-react";
import { Link } from "react-router-dom";

export const Register = () => {
  usePageMeta(
    "Create account",
    "Create your learner profile on " + site.name + ".",
  );
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  return (
    <div className="container-x auth-pair">
      <aside>
        <img className="auth-shot" src="/ascent.png" alt="" />
        <div className="eyebrow">Joining {site.name}</div>
        <h2>Choose your starting point.</h2>
        <p>
          Bring the skills you already have. Pick a direction, set your weekly
          learning hours and plan your first project.
        </p>
        <Link to="/company">{"How " + site.name + " works"} →</Link>
      </aside>
      <section className="authzone">
        <div className="card-x sheet">
          <span className="icon-tile">
            <KeyRound />
          </span>
          <h1>Create account</h1>
          <p>Start your learning plan with {site.name}.</p>
          <form method="dialog" noValidate>
            <div className="field">
              <label htmlFor="name">Full name</label>
              <div className="position-relative">
                <span className="input-group input-x">
                  <span className="input-group-text" aria-hidden="true">
                    <UserRound size={18} />
                  </span>
                  <input
                    className="form-control"
                    placeholder="Jordan Ellis"
                    id="name"
                    name="name"
                    type="text"
                    autoComplete="name"
                  />
                </span>
              </div>
            </div>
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
            <label className="agree">
              <input
                className="form-check-input"
                type="checkbox"
                name="terms"
              />{" "}
              I agree to the{" "}
              <Link target="_blank" to="/terms">
                Terms of Service
              </Link>{" "}
              and{" "}
              <Link to="/privacy" target="_blank">
                Privacy Policy
              </Link>
            </label>
            <button type="button" className="btn btn-x primary w-100 mt-3">
              Create account
            </button>
          </form>
          <GoogleButton />
          <p className="mt-4">
            Already have an account? <Link to="/auth/login">Sign in</Link>
          </p>
        </div>
      </section>
    </div>
  );
};
export default Register;
