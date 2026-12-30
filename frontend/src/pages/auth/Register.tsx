import { GoogleButton } from "../../components/GoogleButton";
import { site } from "../../config/environment";
import { usePageMeta } from "../../components/usePageMeta";
import { Photo } from "../../components/Photo";
import { KeyRound } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useState, type ChangeEvent, type FormEvent } from "react";
import { toast } from "sonner";
import { PostService } from "../../services/PostService";

export const Register = () => {
  usePageMeta("Create account", "Choose how you'll use " + site.name + ".");
  const navigate = useNavigate();
  const [input, setInput] = useState({
    name: '',
    email: '',
    password: '',
    terms: false
  });

  const handleInput = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;

    setInput(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
  }

  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const toasterId = toast.loading('Processing...', {  id: 'loading' });

    if (!input.name || !input.email || !input.password) {
      toast.error("All fields are required to proceed.", { id: toasterId, description: 'Please try again later.' });
      return;
    }

    if (!input.terms) {
      toast.error("Please agree to the Terms of Service and Privacy Policy to continue.", { id: toasterId });
      return;
    }

    try { 
      const request = await PostService(input, 'auth', 'register');
      if (!request.success) {
        toast.error(request.message || "Something went wrong.", { description: 'Please try again later.', id: toasterId });
        return;
      }

      toast.success("Registration successful.", { description: "Please log in.", id: toasterId });
      navigate('/auth/login');
    }

    catch (e) {
      // toast.error("Something went wrong. Please try again later.", { id: toasterId });
      console.log(e);
    }

    finally {
      setLoading(false);
    }
  }

  return (
    <div className="container-x auth-pair">
      <aside>
        <Photo className="auth-shot" number={9} />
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
          <span className="icon-tile authicon">
            <KeyRound />
          </span>
          <h1>Create account</h1>
          <p>Start your learning plan with {site.name}.</p>
          <form onSubmit={handleSubmit}>
            <div className="field">
              <label htmlFor="name">Full name</label>
              <div className="position-relative">
                <input
                  className="input-x"
                  id="name"
                  name="name"
                  type="text"
                  value={input.name}
                  onChange={handleInput}
                />
              </div>
            </div>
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
            <label className="agree">
              <input type="checkbox" name="terms" checked={input.terms} onChange={handleInput} /> I agree to the{" "}
              <Link target="_blank" to="/terms">
                Terms of Service
              </Link>
            </label>
            <button type="submit" disabled={loading} className="btn primary w-100 mt-3">
              { loading ? 'Creating...': 'Create account' }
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
