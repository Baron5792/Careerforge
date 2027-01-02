import {
  Clock,
  ListChecks,
  BookOpen,
  Wallet,
  CalendarDays,
} from "lucide-react";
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
          <span className="input-group input-x">
            <span className="input-group-text" aria-hidden="true">
              <Clock size={18} />
            </span>
            <select className="form-select" name="hours_per_week">
              <option value="">Select an option</option>
              <option>1–5</option>
              <option>6–10</option>
              <option>11–20</option>
              <option>20+</option>
            </select>
          </span>
        </label>
        <label>
          Experience level
          <span className="input-group input-x">
            <span className="input-group-text" aria-hidden="true">
              <ListChecks size={18} />
            </span>
            <select className="form-select" name="experience_level">
              <option value="">Select an option</option>
              <option>New</option>
              <option>Beginner</option>
              <option>Intermediate</option>
              <option>Advanced</option>
            </select>
          </span>
        </label>
        <label>
          Learning format
          <span className="input-group input-x">
            <span className="input-group-text" aria-hidden="true">
              <BookOpen size={18} />
            </span>
            <select className="form-select" name="learning_format">
              <option value="">Select an option</option>
              <option>Videos</option>
              <option>Reading</option>
              <option>Projects</option>
              <option>Mentorship</option>
            </select>
          </span>
        </label>
        <label>
          Budget
          <span className="input-group input-x">
            <span className="input-group-text" aria-hidden="true">
              <Wallet size={18} />
            </span>
            <select className="form-select" name="budget">
              <option value="">Select an option</option>
              <option>Free only</option>
              <option>Paid</option>
              <option>Both</option>
            </select>
          </span>
        </label>
        <label>
          Schedule
          <span className="input-group input-x">
            <span className="input-group-text" aria-hidden="true">
              <CalendarDays size={18} />
            </span>
            <select className="form-select" name="schedule">
              <option value="">Select an option</option>
              <option>Morning</option>
              <option>Afternoon</option>
              <option>Evening</option>
              <option>Weekends</option>
              <option>Flexible</option>
            </select>
          </span>
        </label>
      </form>
      <div className="actions">
        <Link to="/onboarding/goals">← Back</Link>
        <Link className="btn btn-x primary" to="/dashboard">
          Preview roadmap ↗
        </Link>
      </div>
    </section>
  );
}
