import { Link } from "react-router-dom";
import { usePageMeta } from "../../components/usePageMeta";
export default function Overview() {
  usePageMeta("Welcome back, Jordan", "Data analytics · Week 4 of 8");
  return (
    <section className="container-x band">
      <div className="eyebrow">Learning dashboard / Sample progress</div>
      <h1>Welcome back, Jordan</h1>
      <p className="intro">Data analytics · Week 4 of 8</p>
      <nav className="actions">
        <Link to="/dashboard">Overview</Link>
        <Link to="/dashboard/roadmap">Roadmap</Link>
        <Link to="/dashboard/assessment">Skills</Link>
        <Link to="/dashboard/projects">Projects</Link>
        <Link to="/resources">Learning hub</Link>
      </nav>
      <div className="card-x progress-board">
        <div className="between">
          <b>Data analytics · Week 4</b>
          <span className="badge-x">Example</span>
        </div>
        <div className="grid">
          <div>
            <small>Career readiness</small>
            <div className="dial">68%</div>
          </div>
          <div>
            <small>Weekly activity · 6 / 10 hrs</small>
            <div className="chart">
              <div>
                <i style={{ height: "45%" }} />M
              </div>
              <div>
                <i style={{ height: "30%" }} />T
              </div>
              <div>
                <i style={{ height: "80%" }} />W
              </div>
              <div>
                <i style={{ height: "55%" }} />T
              </div>
              <div>
                <i style={{ height: "42%" }} />F
              </div>
              <div>
                <i style={{ height: "6%" }} />S
              </div>
              <div>
                <i style={{ height: "6%" }} />S
              </div>
            </div>
          </div>
          <div>
            <small>Next exercise · 45 mins</small>
            <h3>Clean a sales dataset</h3>
            <p>Check for missing dates and duplicate orders.</p>
            <Link to="/dashboard/projects">View brief ↗</Link>
          </div>
        </div>
      </div>
      <article className="card-x line">
        <h3>8 of 15 skills practised</h3>
        <p>
          You have covered the spreadsheet basics. Check how confidently you can
          summarise sales by region before moving on.
        </p>
        <Link to="/dashboard/assessment">Review your skills →</Link>
      </article>
      <article className="card-x line">
        <h3>Milestone earned</h3>
        <p>
          Completed the spreadsheet foundations exercise and built a first pivot
          table.
        </p>
      </article>
      <Link className="btn btn-x primary" to="/dashboard/projects">
        See project brief ↗
      </Link>
    </section>
  );
}
