import {
  BriefcaseBusiness,
  Building2,
  GraduationCap,
  CalendarDays,
  Layers,
} from "lucide-react";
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
          <span className="input-group input-x">
            <span className="input-group-text" aria-hidden="true">
              <BriefcaseBusiness size={18} />
            </span>
            <select className="form-select" name="employment_status">
              <option value="">Select an option</option>
              <option>Employed</option>
              <option>Self-employed</option>
              <option>Student</option>
              <option>Recent graduate</option>
              <option>Unemployed</option>
            </select>
          </span>
        </label>
        <label>
          Current occupation
          <span className="input-group input-x">
            <span className="input-group-text" aria-hidden="true">
              <BriefcaseBusiness size={18} />
            </span>
            <input
              className="form-control"
              name="current_occupation"
              type="text"
            />
          </span>
        </label>
        <label>
          Industry
          <span className="input-group input-x">
            <span className="input-group-text" aria-hidden="true">
              <Building2 size={18} />
            </span>
            <input className="form-control" name="industry" type="text" />
          </span>
        </label>
        <label>
          Education
          <span className="input-group input-x">
            <span className="input-group-text" aria-hidden="true">
              <GraduationCap size={18} />
            </span>
            <input className="form-control" name="education" type="text" />
          </span>
        </label>
        <label>
          Years of experience
          <span className="input-group input-x">
            <span className="input-group-text" aria-hidden="true">
              <CalendarDays size={18} />
            </span>
            <input
              className="form-control"
              name="years_of_experience"
              type="text"
            />
          </span>
        </label>
        <label>
          Existing skills
          <span className="input-group input-x">
            <span className="input-group-text" aria-hidden="true">
              <Layers size={18} />
            </span>
            <input
              className="form-control"
              placeholder="e.g. planning, research"
              name="existing_skills"
              type="text"
            />
          </span>
        </label>
        <label>
          CV (optional)
          <input className="form-control" name="cv_optional_" type="file" />
        </label>
      </form>
      <div className="actions">
        <Link to="/onboarding/personal">← Back</Link>
        <Link className="btn btn-x primary" to="/onboarding/goals">
          Continue ↗
        </Link>
      </div>
    </section>
  );
}
