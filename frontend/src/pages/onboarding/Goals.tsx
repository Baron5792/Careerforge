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
          <select className="input-x" name="target_career">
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
        </label>
        <label>
          Reason for changing careers
          <input
            className="input-x"
            name="reason_for_changing_careers"
            type="text"
          />
        </label>
        <label>
          Transition timeline
          <select className="input-x" name="transition_timeline">
            <option value="">Select an option</option>
            <option>3 months</option>
            <option>6 months</option>
            <option>12 months</option>
            <option>Flexible</option>
          </select>
        </label>
      </form>
      <div className="actions">
        <Link to="/onboarding/background">← Back</Link>
        <Link className="primary" to="/onboarding/preferences">
          Continue ↗
        </Link>
      </div>
    </section>
  );
}
