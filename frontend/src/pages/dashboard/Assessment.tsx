import { ListChecks } from "lucide-react";
import { Link } from "react-router-dom";
import { usePageMeta } from "../../components/usePageMeta";
export default function Assessment() {
  usePageMeta(
    "Skill check",
    "Choose the level that reflects what you can do today.",
  );
  return (
    <section className="container-x band">
      <div className="eyebrow">Learning dashboard / Sample progress</div>
      <h1>Skill check</h1>
      <p className="intro">
        Choose the level that reflects what you can do today.
      </p>
      <nav className="actions">
        <Link to="/dashboard">Overview</Link>
        <Link to="/dashboard/roadmap">Roadmap</Link>
        <Link to="/dashboard/assessment">Skills</Link>
        <Link to="/dashboard/projects">Projects</Link>
        <Link to="/resources">Learning hub</Link>
      </nav>
      <form className="card-x sheet" method="dialog" noValidate>
        <label className="field">
          Clean duplicate rows
          <span className="input-group input-x">
            <span className="input-group-text" aria-hidden="true">
              <ListChecks size={18} />
            </span>
            <select className="form-select" name="skill0">
              <option>New to this</option>
              <option>With guidance</option>
              <option>Independently</option>
            </select>
          </span>
        </label>
        <label className="field">
          Summarise sales by region
          <span className="input-group input-x">
            <span className="input-group-text" aria-hidden="true">
              <ListChecks size={18} />
            </span>
            <select className="form-select" name="skill1">
              <option>New to this</option>
              <option>With guidance</option>
              <option>Independently</option>
            </select>
          </span>
        </label>
        <label className="field">
          Join two tables
          <span className="input-group input-x">
            <span className="input-group-text" aria-hidden="true">
              <ListChecks size={18} />
            </span>
            <select className="form-select" name="skill2">
              <option>New to this</option>
              <option>With guidance</option>
              <option>Independently</option>
            </select>
          </span>
        </label>
        <label className="field">
          Explain a chart to a manager
          <span className="input-group input-x">
            <span className="input-group-text" aria-hidden="true">
              <ListChecks size={18} />
            </span>
            <select className="form-select" name="skill3">
              <option>New to this</option>
              <option>With guidance</option>
              <option>Independently</option>
            </select>
          </span>
        </label>
      </form>
      <Link className="btn btn-x primary" to="/dashboard/roadmap">
        See sample plan ↗
      </Link>
    </section>
  );
}
