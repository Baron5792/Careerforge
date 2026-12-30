import { GoogleButton } from "../../components/GoogleButton";
import { site } from "../../config/environment";
import { usePageMeta } from "../../components/usePageMeta";
import { Photo } from "../../components/Photo";
import { KeyRound } from "lucide-react";
import { Link } from "react-router-dom";

export const Login = () => {
  usePageMeta("Sign in", "Enter your email and password to continue.");
  return (
    <div className="container-x auth-pair">
      <aside>
        <Photo className="auth-shot" number={8} />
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
          <span className="icon-tile authicon">
            <KeyRound />
          </span>
          <h1>Sign in</h1>
          <p>Enter your email and password to continue.</p>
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
            <div className="field">
              <label htmlFor="password">Password</label>
              <div className="position-relative">
                <input
                  className="input-x"
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="current-password"
                />
              </div>
            </div>
            <Link to="/auth/forgot-password">Forgot password?</Link>
            <button type="button" className="btn primary w-100 mt-3">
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
