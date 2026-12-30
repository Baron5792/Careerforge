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
          <input className="input-x" name="first_name" type="text" />
        </label>
        <label>
          Last name
          <input className="input-x" name="last_name" type="text" />
        </label>
        <label>
          Email address
          <input className="input-x" name="email_address" type="email" />
        </label>
        <label>
          Country of residence
          <input className="input-x" name="country_of_residence" type="text" />
        </label>
        <label>
          Phone (optional)
          <input className="input-x" name="phone_optional_" type="text" />
        </label>
        <label>
          Profile photo (optional)
          <input
            className="input-x"
            name="profile_photo_optional_"
            type="file"
          />
        </label>
      </form>
      <div className="actions">
        <Link to="/auth/register">← Back</Link>
        <Link className="primary" to="/onboarding/background">
          Continue ↗
        </Link>
      </div>
    </section>
  );
}
