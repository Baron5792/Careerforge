import { GoogleButton } from "../../components/GoogleButton";
import { site } from "../../config/environment";
import { usePageMeta } from "../../components/usePageMeta";
import { Photo } from "../../components/Photo";
import { KeyRound } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useState, type ChangeEvent, type FormEvent } from "react";
import { toast } from "sonner";
import { PostService } from "../../services/PostService";

export const Login = () => {
  usePageMeta("Sign in", "Enter your email and password to continue.");
  const navigate = useNavigate();

  const [input, setInput] = useState({
    email: '',
    password: ''
  });

  const handleInput = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setInput(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const [loading, setLoading] = useState(false);
  const toasterId = toast.loading('Processing...', { id: 'loading' });
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!input.email || !input.password) {
      toast.error("All fields are required to proceed.", { id: toasterId });
      return;
    }

    try {
      setLoading(true);
      const request = await PostService(input, 'auth', 'login');
      if (!request.success) {
        toast.error(request.message || "Something went wrong", { id: toasterId });
        return;
      }

      navigate('/user/dashboard');
    }

    catch (e) {
      toast.error("Something went wrong. Please try again later.", { id: toasterId });
    }

    finally {
      setLoading(false);
    }
  }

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
          <form onSubmit={handleSubmit}>
            <div className="field">
              <label htmlFor="email">Email address</label>
              <div className="position-relative">
                <input
                  className="input-x"
                  id="email"
                  name="email"
                  type="email"
                  value={input.email}
                  onChange={handleInput}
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
                  value={input.password}
                  onChange={handleInput}
                />
              </div>
            </div>
            <Link to="/auth/forgot-password">Forgot password?</Link>
            <button type="button" disabled={loading} className="btn primary w-100 mt-3">
              { loading ? 'Logging in' : 'Sign in' }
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
