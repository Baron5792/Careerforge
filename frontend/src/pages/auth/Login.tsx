import { Mail, LockKeyhole, Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import { GoogleButton } from "../../components/GoogleButton";
import { site } from "../../config/environment";
import { usePageMeta } from "../../components/usePageMeta";
import { KeyRound } from "lucide-react";
import { Link } from "react-router-dom";

export const Login = () => {
  usePageMeta("Sign in", "Enter your email and password to continue.");
  const [showPassword, setShowPassword] = useState(false);
  return (
    <div className="container-x auth-pair">
      <aside>
        <img className="auth-shot" src="/ascent.png" alt="" />
        <div className="eyebrow">Welcome back</div>
        <h2>Pick up your preparation.</h2>
        <p>
          Your public guides are always available. If you’re getting ready for
          an interview, start with a decision you made and practise explaining
          why.
        </p>
        <Link to="/resources/interview-stories">
          {"Read the interview guide"} →
        </Link>
      </aside>
      <section className="authzone">
        <div className="card-x sheet">
          <span className="icon-tile">
            <KeyRound />
          </span>
          <h1>Sign in</h1>
          <p>Enter your email and password to continue.</p>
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
                    autoComplete="current-password"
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
            <Link to="/auth/forgot-password">Forgot password?</Link>
            <button type="button" className="btn btn-x primary w-100 mt-3">
              Sign in
            </button>
          </form>
          <GoogleButton />
          <p className="mt-4">
            New to {site.name}? <Link to="/auth/register">Get Started</Link>
          </p>
        </div>
      </section>
    </div>
  );
};
export default Login;
