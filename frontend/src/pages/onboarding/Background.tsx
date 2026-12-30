import { Link } from "react-router-dom";
import { usePageMeta } from "../../components/usePageMeta";
export default function Background() {
  usePageMeta(
    "Your experience",
    "Include skills from work, education or volunteering.",
  );
  return (
    <section className="container-x band">
      <div className="eyebrow">Your transition / 2 of 4</div>
      <h1>Your experience</h1>
      <p className="intro">
        Include skills from work, education or volunteering.
      </p>
      <form noValidate method="dialog" className="card-x sheet formgrid">
        <label>
          Employment status
          <select className="input-x" name="employment_status">
            <option value="">Select an option</option>
            <option>Employed</option>
            <option>Self-employed</option>
            <option>Student</option>
            <option>Recent graduate</option>
            <option>Unemployed</option>
          </select>
        </label>
        <label>
          Current occupation
          <input className="input-x" name="current_occupation" type="text" />
        </label>
        <label>
          Industry
          <input className="input-x" name="industry" type="text" />
        </label>
        <label>
          Education
          <input className="input-x" name="education" type="text" />
        </label>
        <label>
          Years of experience
          <input className="input-x" name="years_of_experience" type="text" />
        </label>
        <label>
          Existing skills
          <input className="input-x" name="existing_skills" type="text" />
        </label>
        <label>
          CV (optional)
          <input className="input-x" name="cv_optional_" type="file" />
        </label>
      </form>
      <div className="actions">
        <Link to="/onboarding/personal">← Back</Link>
        <Link className="primary" to="/onboarding/goals">
          Continue ↗
        </Link>
      </div>
    </section>
  );
}
