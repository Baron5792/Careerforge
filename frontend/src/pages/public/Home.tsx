import { Carousel, Tabs, Tab } from "react-bootstrap";
import { Link } from "react-router-dom";
import { usePageMeta } from "../../components/usePageMeta";
import { Photo } from "../../components/Photo";
import { site } from "../../config/environment";
import { motion } from "motion/react";
import {
  ArrowUpRight,
  Bell,
  Layers,
  Compass,
  Target,
  BookOpen,
  Check,
  ChartNoAxesCombined,
} from "lucide-react";
export default function Home() {
  usePageMeta(
    "Change careers",
    "Explore new directions, practise real tasks and build a portfolio.",
  );
  return (
    <>
      <section className="hero container-x">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="eyebrow">01 / Welcome to {site.name}</div>
          <h1>
            Your next
            <br />
            career starts
            <br />
            here.
          </h1>
          <p>
            Turn your experience into a plan for your next career. Build new
            skills through projects you can show.
          </p>
          <div className="actions">
            <Link className="btn-x btn-x-primary" to="/onboarding/personal">
              Plan my transition <ArrowUpRight size={19} />
            </Link>
            <Link to="/paths">Explore paths →</Link>
          </div>
          <div className="hero-meta">
            <span>
              <Check size={14} /> Skill checks
            </span>
            <span>
              <Check size={14} /> Guided projects
            </span>
            <span>
              <Check size={14} /> Weekly plans
            </span>
          </div>
        </motion.div>
        <div className="orbit" aria-label="Example learning dashboard">
          <span className="tag t1">
            <Target /> Skills
          </span>
          <span className="tag t2">
            <Layers /> Projects
          </span>
          <span className="tag t3">
            <Compass /> Roadmap
          </span>
          <motion.div
            className="phone"
            initial={{ y: 36, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.65 }}
          >
            <div className="between">
              <i>JD</i>
              <i>
                <Bell size={17} />
              </i>
            </div>
            <small>Career readiness</small>
            <strong>
              68<span>%</span>
            </strong>
            <em>↗ 8% this month</em>
            <div className="course">
              <ChartNoAxesCombined />
              <small>Current path</small>
              <h3>Data analytics</h3>
              <div className="bar">
                <div />
              </div>
              <div className="between">
                Module 4 of 8 <span>50%</span>
              </div>
            </div>
            <div className="between tools">
              <i>
                <BookOpen />
              </i>
              <i>
                <Layers />
              </i>
              <i>
                <Compass />
              </i>
              <i>
                <Target />
              </i>
            </div>
            <h4>Weekly goals</h4>
            <p>
              <Check /> Clean a dataset
            </p>
            <p>Build a sales report</p>
          </motion.div>
        </div>
      </section>
      <div className="ticker">
        <div className="ticker-track">
          <div>
            <span className="ticker-item">
              Accounting <ArrowUpRight size={15} /> Data analytics
            </span>
            <span className="ticker-item">
              Customer support <ArrowUpRight size={15} /> Product design
            </span>
            <span className="ticker-item">
              Teaching <ArrowUpRight size={15} /> Project management
            </span>
            <span className="ticker-item">
              Marketing <ArrowUpRight size={15} /> Web development
            </span>
            <span className="ticker-item">
              Administration <ArrowUpRight size={15} /> Cybersecurity
            </span>
            <span className="ticker-item">
              Retail <ArrowUpRight size={15} /> Digital marketing
            </span>
          </div>
          <div aria-hidden="true">
            <span className="ticker-item">
              Accounting <ArrowUpRight size={15} /> Data analytics
            </span>
            <span className="ticker-item">
              Customer support <ArrowUpRight size={15} /> Product design
            </span>
            <span className="ticker-item">
              Teaching <ArrowUpRight size={15} /> Project management
            </span>
            <span className="ticker-item">
              Marketing <ArrowUpRight size={15} /> Web development
            </span>
            <span className="ticker-item">
              Administration <ArrowUpRight size={15} /> Cybersecurity
            </span>
            <span className="ticker-item">
              Retail <ArrowUpRight size={15} /> Digital marketing
            </span>
          </div>
        </div>
      </div>
      <section className="container-x band">
        <div className="eyebrow">02 / Discover {site.name}</div>
        <h2>From your first lesson to your first case study.</h2>
        <p className="intro">
          {site.name} helps you decide what to learn next. Explore this example
          of a learner moving from accounting into data analytics.
        </p>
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
        <Link className="primary mt-4" to="/dashboard">
          Explore the dashboard ↗
        </Link>
      </section>
      <section className="container-x band">
        <div className="eyebrow">03 / How it works</div>
        <h2>Start with what you know.</h2>
        <div className="grid">
          <Link
            className="card-x hoverable"
            to="/resources/transferable-skills"
          >
            <Photo number={7} />
            <span className="icon-tile mb-3">
              <Target />
            </span>
            <h3>Map your strengths ↗</h3>
            <p>
              Managed a busy shop? Forecasting demand and explaining shortfalls
              are skills you can take into analytics.
            </p>
          </Link>
          <Link className="card-x hoverable" to="/dashboard/roadmap">
            <Photo number={2} />
            <span className="icon-tile mb-3">
              <BookOpen />
            </span>
            <h3>Make time to learn ↗</h3>
            <p>
              Set a weekly time budget. Break a big goal down into skills,
              exercises and a first project.
            </p>
          </Link>
          <Link className="card-x hoverable" to="/resources/portfolio">
            <Photo number={8} />
            <span className="icon-tile mb-3">
              <Layers />
            </span>
            <h3>Show your work ↗</h3>
            <p>
              Build a case study that explains your decisions, the result and
              what you would test next.
            </p>
          </Link>
        </div>
        <Link className="primary mt-4" to="/how-it-works">
          Our learning method ↗
        </Link>
      </section>
      <section className="container-x band">
        <div className="eyebrow">04 / Transferable skills</div>
        <h2>What can you take with you?</h2>
        <p>Choose a starting point to explore a sample career change.</p>
        <Tabs defaultActiveKey="Accounting" className="switcher">
          <Tab eventKey="Accounting" title="Accounting">
            <div className="card-x switch">
              <h3>Accounting → Data analytics</h3>
              <div className="metrics">
                <div>
                  <small>Bring with you</small>Spotting discrepancies
                </div>
                <div>
                  <small>Learn next</small>Querying and cleaning data
                </div>
                <div>
                  <small>Build</small>A monthly sales report
                </div>
              </div>
              <Link to="/paths/data-analytics">Explore this path ↗</Link>
            </div>
          </Tab>
          <Tab eventKey="Customer support" title="Customer support">
            <div className="card-x switch">
              <h3>Customer support → Product design</h3>
              <div className="metrics">
                <div>
                  <small>Bring with you</small>Understanding pain points
                </div>
                <div>
                  <small>Learn next</small>Prototyping and testing
                </div>
                <div>
                  <small>Build</small>A redesigned returns flow
                </div>
              </div>
              <Link to="/paths/product-design">Explore this path ↗</Link>
            </div>
          </Tab>
          <Tab eventKey="Teaching" title="Teaching">
            <div className="card-x switch">
              <h3>Teaching → Project management</h3>
              <div className="metrics">
                <div>
                  <small>Bring with you</small>Organising group work
                </div>
                <div>
                  <small>Learn next</small>Planning dependencies
                </div>
                <div>
                  <small>Build</small>A workshop plan
                </div>
              </div>
              <Link to="/paths/project-management">Explore this path ↗</Link>
            </div>
          </Tab>
        </Tabs>
      </section>
      <section className="container-x band">
        <div className="eyebrow">05 / Career paths</div>
        <h2>Find work you want to practise.</h2>
        <div className="actions">
          <Link to="/compare">Compare all paths →</Link>
          <Link to="/discovery">Help me choose →</Link>
        </div>
        <div className="grid">
          <Link className="card-x hoverable" to="/paths/data-analytics">
            <Photo number={1} />
            <h3>Data analytics ↗</h3>
            <p>Find patterns and explain what changed.</p>
          </Link>
          <Link className="card-x hoverable" to="/paths/product-design">
            <Photo number={2} />
            <h3>Product design ↗</h3>
            <p>Make a difficult task easier for someone to complete.</p>
          </Link>
          <Link className="card-x hoverable" to="/paths/project-management">
            <Photo number={3} />
            <h3>Project management ↗</h3>
            <p>Bring people, deadlines and budgets together.</p>
          </Link>
          <Link className="card-x hoverable" to="/paths/web-development">
            <Photo number={4} />
            <h3>Web development ↗</h3>
            <p>Build accessible, responsive interfaces.</p>
          </Link>
          <Link className="card-x hoverable" to="/paths/cybersecurity">
            <Photo number={7} />
            <h3>Cybersecurity ↗</h3>
            <p>Help people protect information and recognise risk.</p>
          </Link>
          <Link className="card-x hoverable" to="/paths/digital-marketing">
            <Photo number={9} />
            <h3>Digital marketing ↗</h3>
            <p>Connect a specific audience with a product they can use.</p>
          </Link>
        </div>
      </section>
      <section className="container-x band pair">
        <Photo number={3} />
        <div>
          <div className="eyebrow">06 / Why {site.name}</div>
          <h2>Try the work before buying a course.</h2>
          <p>
            Use a short assignment to find out which part you enjoy. You might
            love explaining a sales trend and dislike cleaning spreadsheets.
            Knowing that early can change what you study next.
          </p>
          <Link className="btn-x btn-x-primary" to="/discovery">
            Find a first exercise ↗
          </Link>
        </div>
      </section>
      <section className="container-x band">
        <div className="eyebrow">07 / Illustrative stories</div>
        <h2>Three ways to change direction.</h2>
        <Carousel interval={null} className="card-x stories">
          <Carousel.Item>
            <article className="story">
              <Photo number={4} className="avatar" />
              <p>
                “I used to explain slow weekends to my manager. My first
                portfolio piece turned that question into a dashboard.”
              </p>
              <b>Maya · Retail to analytics</b>
            </article>
          </Carousel.Item>
          <Carousel.Item>
            <article className="story">
              <Photo number={5} className="avatar" />
              <p>
                “Planning a school trip gave me a real example of handling
                deadlines, budgets and risk.”
              </p>
              <b>Sam · Teaching to project management</b>
            </article>
          </Carousel.Item>
          <Carousel.Item>
            <article className="story">
              <Photo number={6} className="avatar" />
              <p>
                “I drew a new returns flow around the question customers asked
                me every day.”
              </p>
              <b>Alex · Support to product design</b>
            </article>
          </Carousel.Item>
        </Carousel>
      </section>
      <section className="container-x band">
        <div className="eyebrow">08 / Learning library</div>
        <h2>Make your experience visible.</h2>
        <div className="grid">
          <Link
            className="card-x hoverable"
            to="/resources/transferable-skills"
          >
            <Photo number={6} />
            <h3>Find transferable skills ↗</h3>
            <p>Translate experience into capabilities you can demonstrate.</p>
          </Link>
          <Link className="card-x hoverable" to="/resources/portfolio">
            <Photo number={7} />
            <h3>Build a portfolio case study ↗</h3>
            <p>
              Explain how you approached a problem and why your decisions
              mattered.
            </p>
          </Link>
          <Link className="card-x hoverable" to="/resources/interview-stories">
            <Photo number={8} />
            <h3>Tell your transition story ↗</h3>
            <p>Connect a previous responsibility to your new direction.</p>
          </Link>
        </div>
        <Link className="primary mt-4" to="/resources">
          All guides ↗
        </Link>
      </section>
      <section className="container-x band">
        <div className="eyebrow">09 / FAQ</div>
        <h2>Before you start</h2>
        <details>
          <summary>Can I apply for jobs here?</summary>
          <p>
            {site.name} helps you prepare for a new career. We do not recruit or
            process job applications.
          </p>
        </details>
        <details>
          <summary>What if I haven’t chosen a direction?</summary>
          <p>
            Try a short project from two different paths. Compare which tasks
            you enjoyed and which you would willingly repeat.
          </p>
        </details>
        <details>
          <summary>Do I need a professional qualification?</summary>
          <p>
            You can start these exercises without one. Check individual training
            and licensing requirements for your target occupation and location.
          </p>
        </details>
        <details>
          <summary>How much time should I set aside?</summary>
          <p>
            Start with two short sessions and one longer project block each
            week. Adjust after a trial week.
          </p>
          <Link to="/resources/learning-plan">See a sample week →</Link>
        </details>
        <details>
          <summary>Is the readiness score a qualification?</summary>
          <p>
            No. The dashboard shows sample progress. It does not certify
            professional competence.
          </p>
        </details>
        <Link to="/support">Ask a question →</Link>
      </section>
      <section className="container-x band">
        <div className="card-x closing">
          <div className="eyebrow">Your next step</div>
          <h2>What would you like to learn first?</h2>
          <p>
            Tell us about your experience and choose a starting point for your
            next career.
          </p>
          <Link className="btn-x btn-x-primary" to="/auth/register">
            Start my career journey ↗
          </Link>
        </div>
      </section>
    </>
  );
}
