import { Target, Compass, Clock } from "lucide-react";
import { Link } from "react-router-dom";
import { usePageMeta } from "../../components/usePageMeta";
export default function Goals() {
  usePageMeta(
    "Choose a direction",
    "You can explore more than one field before you decide.",
  );
  return (
    <section className="container-x band">
      <div className="eyebrow">Your transition / 3 of 4</div>
      <h1>Choose a direction</h1>
      <p className="intro">
        You can explore more than one field before you decide.
      </p>
      <form noValidate method="dialog" className="card-x sheet formgrid">
        <label>
          Target career
          <span className="input-group input-x">
            <span className="input-group-text" aria-hidden="true">
              <Target size={18} />
            </span>
            <select className="form-select" name="target_career">
              <option value="">Select an option</option>
              <option>Undecided</option>
              <option>Data analytics</option>
              <option>Product design</option>
              <option>Project management</option>
              <option>Web development</option>
              <option>Cybersecurity</option>
              <option>Digital marketing</option>
              <option>Other</option>
            </select>
          </span>
        </label>
        <label>
          Reason for changing careers
          <span className="input-group input-x">
            <span className="input-group-text" aria-hidden="true">
              <Compass size={18} />
            </span>
            <input
              className="form-control"
              name="reason_for_changing_careers"
              type="text"
            />
          </span>
        </label>
        <label>
          Transition timeline
          <span className="input-group input-x">
            <span className="input-group-text" aria-hidden="true">
              <Clock size={18} />
            </span>
            <select className="form-select" name="transition_timeline">
              <option value="">Select an option</option>
              <option>3 months</option>
              <option>6 months</option>
              <option>12 months</option>
              <option>Flexible</option>
            </select>
          </span>
        </label>
      </form>
      <div className="actions">
        <Link to="/onboarding/background">← Back</Link>
        <Link className="btn btn-x primary" to="/onboarding/preferences">
          Continue ↗
        </Link>
      </div>
    </section>
  );
}
