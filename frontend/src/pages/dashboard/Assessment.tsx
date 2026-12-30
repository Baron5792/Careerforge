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
          <select className="input-x" name="skill0">
            <option>New to this</option>
            <option>With guidance</option>
            <option>Independently</option>
          </select>
        </label>
        <label className="field">
          Summarise sales by region
          <select className="input-x" name="skill1">
            <option>New to this</option>
            <option>With guidance</option>
            <option>Independently</option>
          </select>
        </label>
        <label className="field">
          Join two tables
          <select className="input-x" name="skill2">
            <option>New to this</option>
            <option>With guidance</option>
            <option>Independently</option>
          </select>
        </label>
        <label className="field">
          Explain a chart to a manager
          <select className="input-x" name="skill3">
            <option>New to this</option>
            <option>With guidance</option>
            <option>Independently</option>
          </select>
        </label>
      </form>
      <Link className="primary" to="/dashboard/roadmap">
        See sample plan ↗
      </Link>
    </section>
  );
}
