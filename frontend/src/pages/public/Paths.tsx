import { Link } from "react-router-dom";
import { usePageMeta } from "../../components/usePageMeta";
export default function Paths() {
  usePageMeta("Career paths", "Explore six career paths through practice.");
  return (
    <section className="container-x band">
      <div className="eyebrow">Explore</div>
      <h1>Career paths</h1>
      <p>Try a small project before you commit to a course.</p>
      <div className="actions">
        <Link to="/discovery">Find my path →</Link>
        <Link to="/compare">Compare careers →</Link>
      </div>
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
        <div className="col-md-6 col-lg-4">
          <Link
            className="card-x path hoverable"
            to="/paths/project-management"
          >
            <h3>Project management</h3>
            <span className="glass g3" aria-hidden="true"></span>
            <span className="arrow">↗</span>
            <p>Bring people and deadlines together.</p>
          </Link>
        </div>
        <div className="col-md-6 col-lg-4">
          <Link className="card-x path hoverable" to="/paths/cybersecurity">
            <h3>Cybersecurity</h3>
            <span className="glass g4" aria-hidden="true"></span>
            <span className="arrow">↗</span>
            <p>Help teams protect sensitive information.</p>
          </Link>
        </div>
        <div className="col-md-6 col-lg-4">
          <Link className="card-x path hoverable" to="/paths/digital-marketing">
            <h3>Digital marketing</h3>
            <span className="glass g5" aria-hidden="true"></span>
            <span className="arrow">↗</span>
            <p>Find the audience for a useful idea.</p>
          </Link>
        </div>
      </div>
    </section>
  );
}
