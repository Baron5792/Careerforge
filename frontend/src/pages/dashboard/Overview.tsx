import { Tabs, Tab } from "react-bootstrap";
import { site } from "../../config/environment";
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
      <div className="card-x preview">
        <div className="between">
          <div className="brand">
            <img width="32" src="/mark.svg" alt="" />
            {site.name}
          </div>
          <span className="badge-x success">Sample plan</span>
        </div>
        <Tabs defaultActiveKey="week" aria-label="Plan preview">
          <Tab eventKey="week" title="This week">
            <div className="metrics">
              <div>
                <small>Career readiness</small>
                <div className="dial">68%</div>
              </div>
              <div>
                <small>Study time · 6 of 10 hours</small>
                <div className="chart">
                  <div>
                    <i style={{ height: "40%" }} />M
                  </div>
                  <div>
                    <i style={{ height: "75%" }} />T
                  </div>
                  <div>
                    <i style={{ height: "25%" }} />W
                  </div>
                  <div>
                    <i style={{ height: "90%" }} />T
                  </div>
                  <div>
                    <i style={{ height: "65%" }} />F
                  </div>
                  <div>
                    <i style={{ height: "5%" }} />S
                  </div>
                  <div>
                    <i style={{ height: "5%" }} />S
                  </div>
                </div>
              </div>
              <div>
                <small>Next exercise · 45 min</small>
                <h3>Clean a sales dataset</h3>
                <p>Check missing dates and duplicate orders.</p>
                <Link to="/dashboard/projects">View brief ↗</Link>
              </div>
            </div>
          </Tab>
          <Tab eventKey="skills" title="Skills">
            <div className="metrics">
              <div>
                <small>Spreadsheets</small>
                <h2>85%</h2>
                <div className="bar">
                  <div style={{ width: "85%" }} />
                </div>
              </div>
              <div>
                <small>Data cleaning</small>
                <h2>55%</h2>
                <div className="bar">
                  <div style={{ width: "55%" }} />
                </div>
              </div>
              <div>
                <small>Data visualisation</small>
                <h2>30%</h2>
                <div className="bar">
                  <div style={{ width: "30%" }} />
                </div>
              </div>
            </div>
          </Tab>
          <Tab eventKey="milestones" title="Milestones">
            <div className="metrics">
              <div>
                01 · Complete<h3>Spreadsheet basics</h3>Built a pivot table
              </div>
              <div>
                02 · In progress<h3>Data quality</h3>Review a sales export
              </div>
              <div>
                03 · Next<h3>Reporting</h3>Visualise the results
              </div>
            </div>
          </Tab>
        </Tabs>
      </div>
      <article className="card-x line">
        <h3>Up next · 45 minutes</h3>
        <p>
          Review the sales dataset for missing dates and document your cleaning
          decisions.
        </p>
      </article>
      <article className="card-x line">
        <h3>Milestone earned</h3>
        <p>
          Completed the spreadsheet foundations exercise and built a first pivot
          table.
        </p>
      </article>
      <Link className="primary" to="/dashboard/projects">
        See project brief ↗
      </Link>
    </section>
  );
}
