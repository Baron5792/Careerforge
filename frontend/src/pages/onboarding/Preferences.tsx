import { Link } from "react-router-dom";
import { usePageMeta } from "../../components/usePageMeta";
export default function Preferences() {
  usePageMeta(
    "Your learning routine",
    "Choose a pace you can keep up on busy weeks.",
  );
  return (
    <section className="container-x band">
      <div className="eyebrow">Your transition / 4 of 4</div>
      <h1>Your learning routine</h1>
      <p className="intro">Choose a pace you can keep up on busy weeks.</p>
      <form noValidate method="dialog" className="card-x sheet formgrid">
        <label>
          Hours per week
          <select className="input-x" name="hours_per_week">
            <option value="">Select an option</option>
            <option>1–5</option>
            <option>6–10</option>
            <option>11–20</option>
            <option>20+</option>
          </select>
        </label>
        <label>
          Experience level
          <select className="input-x" name="experience_level">
            <option value="">Select an option</option>
            <option>New</option>
            <option>Beginner</option>
            <option>Intermediate</option>
            <option>Advanced</option>
          </select>
        </label>
        <label>
          Learning format
          <select className="input-x" name="learning_format">
            <option value="">Select an option</option>
            <option>Videos</option>
            <option>Reading</option>
            <option>Projects</option>
            <option>Mentorship</option>
          </select>
        </label>
        <label>
          Budget
          <select className="input-x" name="budget">
            <option value="">Select an option</option>
            <option>Free only</option>
            <option>Paid</option>
            <option>Both</option>
          </select>
        </label>
        <label>
          Schedule
          <select className="input-x" name="schedule">
            <option value="">Select an option</option>
            <option>Morning</option>
            <option>Afternoon</option>
            <option>Evening</option>
            <option>Weekends</option>
            <option>Flexible</option>
          </select>
        </label>
      </form>
      <div className="actions">
        <Link to="/onboarding/goals">← Back</Link>
        <Link className="primary" to="/dashboard">
          Preview roadmap ↗
        </Link>
      </div>
    </section>
  );
}
