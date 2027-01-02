import { Link } from "react-router-dom";
import { usePageMeta } from "../../components/usePageMeta";
import { Photo } from "../../components/Photo";
import { site } from "../../config/environment";
import { motion } from "motion/react";
import { Carousel, Tabs, Tab } from "react-bootstrap";
import { ArrowUpRight, ArrowRight } from "lucide-react";
export default function Home() {
  usePageMeta(
    "Change careers",
    "Build skills and a portfolio for your next career.",
  );
  return (
    <>
      <section className="hero">
        <img className="scene" src="/ascent.png" fetchPriority="high" alt="" />
        <div className="container-x">
          <motion.div
            className="hero-copy"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="eyebrow">Career transition platform</div>
            <h1>
              Your next
              <br />
              career
              <br />
              <span>starts here.</span>
            </h1>
            <p>
              Build on your experience, learn new skills and create a portfolio
              you’re proud of.
            </p>
            <div className="actions">
              <Link className="btn btn-x primary" to="/discovery">
                Find my path <ArrowUpRight size={20} />
              </Link>
              <Link to="/paths">
                Explore careers <ArrowRight size={19} />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
      <section className="container-x explore">
        <div className="eyebrow">01 / Explore</div>
        <h2>Where could your skills take you?</h2>
        <div className="row g-3 g-lg-4">
          <div className="col-md-6 col-lg-4">
            <Link className="card-x path hoverable" to="/paths/data-analytics">
              <h3>Data analytics</h3>
              <span className="glass g0" aria-hidden="true"></span>
              <span className="arrow">↗</span>
              <p>Turn raw figures into clear decisions.</p>
            </Link>
          </div>
          <div className="col-md-6 col-lg-4">
            <Link className="card-x path hoverable" to="/paths/product-design">
              <h3>Product design</h3>
              <span className="glass g1" aria-hidden="true"></span>
              <span className="arrow">↗</span>
              <p>Make everyday tasks easier for people.</p>
            </Link>
          </div>
          <div className="col-md-6 col-lg-4">
            <Link className="card-x path hoverable" to="/paths/web-development">
              <h3>Web development</h3>
              <span className="glass g2" aria-hidden="true"></span>
              <span className="arrow">↗</span>
              <p>Build responsive, accessible websites.</p>
            </Link>
          </div>
        </div>
        <div className="actions">
          <Link to="/paths">All six career paths →</Link>
          <Link to="/compare">Compare paths →</Link>
        </div>
      </section>
      <section className="container-x band">
        <div className="eyebrow">02 / How it works</div>
        <h2>Start with what you know.</h2>
        <div className="grid">
          <Link
            className="card-x hoverable"
            to="/resources/transferable-skills"
          >
            <Photo number={7} />
            <h3>Map your strengths ↗</h3>
            <p>
              Managed a busy shop? Forecasting demand and explaining shortfalls
              are skills you can take into analytics.
            </p>
          </Link>
          <Link className="card-x hoverable" to="/dashboard/roadmap">
            <Photo number={2} />
            <h3>Make time to learn ↗</h3>
            <p>
              Set a weekly time budget. Break a big goal down into skills,
              exercises and a first project.
            </p>
          </Link>
          <Link className="card-x hoverable" to="/resources/portfolio">
            <Photo number={8} />
            <h3>Show your work ↗</h3>
            <p>
              Build a case study that explains your decisions, the result and
              what you would test next.
            </p>
          </Link>
        </div>
      </section>
      <section className="wash">
        <div className="container-x band">
          <div className="eyebrow">03 / Your learning plan</div>
          <h2>A week with {site.name}</h2>
          <p>
            Here’s how someone moving from accounting into analytics might spend
            their fourth week.
          </p>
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
          <Link className="primary mt-4" to="/dashboard">
            Explore the dashboard ↗
          </Link>
        </div>
      </section>
      <section className="container-x band">
        <div className="eyebrow">04 / Transferable skills</div>
        <h2>What can you take with you?</h2>
        <p>Choose a starting point to explore an example transition.</p>
        <Tabs defaultActiveKey="Accounting" aria-label="Previous career">
          <Tab eventKey="Accounting" title="Accounting">
            <article className="card-x example">
              <h3>Accounting → Data analytics</h3>
              <div className="row g-4 my-2">
                <div className="col-md-4">
                  <small>Build on</small>Checking monthly balances
                </div>
                <div className="col-md-4">
                  <small>Practise</small>Cleaning data and explaining trends
                </div>
                <div className="col-md-4">
                  <small>Make</small>A sales report
                </div>
              </div>
              <Link to="/paths/data-analytics">Explore this path ↗</Link>
            </article>
          </Tab>
          <Tab eventKey="Teaching" title="Teaching">
            <article className="card-x example">
              <h3>Teaching → Project management</h3>
              <div className="row g-4 my-2">
                <div className="col-md-4">
                  <small>Build on</small>Organising a group
                </div>
                <div className="col-md-4">
                  <small>Practise</small>Mapping risks and dependencies
                </div>
                <div className="col-md-4">
                  <small>Make</small>A workshop plan
                </div>
              </div>
              <Link to="/paths/project-management">Explore this path ↗</Link>
            </article>
          </Tab>
          <Tab eventKey="Customer support" title="Customer support">
            <article className="card-x example">
              <h3>Customer support → Product design</h3>
              <div className="row g-4 my-2">
                <div className="col-md-4">
                  <small>Build on</small>Understanding customer concerns
                </div>
                <div className="col-md-4">
                  <small>Practise</small>Prototyping and usability testing
                </div>
                <div className="col-md-4">
                  <small>Make</small>A returns flow
                </div>
              </div>
              <Link to="/paths/product-design">Explore this path ↗</Link>
            </article>
          </Tab>
        </Tabs>
      </section>
      <section className="container-x band">
        <div className="eyebrow">05 / Illustrative learner stories</div>
        <h2>Three changes of direction.</h2>
        <Carousel
          interval={null}
          className="card-x stories"
          data-bs-theme="dark"
        >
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
      <section className="container-x band pair">
        <div>
          <div className="eyebrow">06 / Career guides</div>
          <h2>Make your experience visible.</h2>
          <Link className="primary" to="/resources">
            Browse all guides ↗
          </Link>
        </div>
        <div>
          <Link className="guide" to="/resources/transferable-skills">
            Identify your transferable skills ↗
          </Link>
          <Link className="guide" to="/resources/portfolio">
            Build a portfolio case study ↗
          </Link>
          <Link className="guide" to="/resources/interview-stories">
            Tell your transition story ↗
          </Link>
        </div>
      </section>
      <section className="container-x band">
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
          <summary>What if I only have a few hours a week?</summary>
          <p>
            Break a project into short exercises. Use one longer block to put
            them together.
          </p>
          <Link to="/resources/study-plan">See a sample week →</Link>
        </details>
      </section>
      <section className="container-x mb-5">
        <div className="card-x closing">
          <h2>Choose your first step.</h2>
          <p>
            Start with a skill you already have and a project you want to build.
          </p>
          <Link className="primary" to="/auth/register">
            Get started ↗
          </Link>
        </div>
      </section>
    </>
  );
}
