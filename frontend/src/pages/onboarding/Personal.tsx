import { UserRound, Mail, Globe, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import { usePageMeta } from "../../components/usePageMeta";
export default function Personal() {
  usePageMeta("About you", "Tell us where you are starting from.");
  return (
    <section className="container-x band">
      <div className="eyebrow">Your transition / 1 of 4</div>
      <h1>About you</h1>
      <p className="intro">Tell us where you are starting from.</p>
      <form noValidate method="dialog" className="card-x sheet formgrid">
        <label>
          First name
          <span className="input-group input-x">
            <span className="input-group-text" aria-hidden="true">
              <UserRound size={18} />
            </span>
            <input className="form-control" name="first_name" type="text" />
          </span>
        </label>
        <label>
          Last name
          <span className="input-group input-x">
            <span className="input-group-text" aria-hidden="true">
              <UserRound size={18} />
            </span>
            <input className="form-control" name="last_name" type="text" />
          </span>
        </label>
        <label>
          Email address
          <span className="input-group input-x">
            <span className="input-group-text" aria-hidden="true">
              <Mail size={18} />
            </span>
            <input
              className="form-control"
              placeholder="you@example.com"
              name="email_address"
              type="email"
            />
          </span>
        </label>
        <label>
          Country of residence
          <span className="input-group input-x">
            <span className="input-group-text" aria-hidden="true">
              <Globe size={18} />
            </span>
            <input
              className="form-control"
              placeholder="Country"
              name="country_of_residence"
              type="text"
            />
          </span>
        </label>
        <label>
          Phone (optional)
          <span className="input-group input-x">
            <span className="input-group-text" aria-hidden="true">
              <Phone size={18} />
            </span>
            <input
              className="form-control"
              placeholder="+44 7700 900123"
              name="phone_optional_"
              type="text"
            />
          </span>
        </label>
        <label>
          Profile photo (optional)
          <input
            className="form-control"
            name="profile_photo_optional_"
            type="file"
          />
        </label>
      </form>
      <div className="actions">
        <Link to="/auth/register">← Back</Link>
        <Link className="btn btn-x primary" to="/onboarding/background">
          Continue ↗
        </Link>
      </div>
    </section>
  );
}
