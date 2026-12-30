import { Link } from "react-router-dom";
import { usePageMeta } from "../../components/usePageMeta";
import { Photo } from "../../components/Photo";
export default function Paths() {
  usePageMeta(
    "Explore career paths",
    "Compare the work and try a small project before choosing your direction.",
  );
  return (
    <section className="container-x band">
      <div className="eyebrow">Career development</div>
      <h1>Explore career paths</h1>
      <p className="intro">
        Compare the work and try a small project before choosing your direction.
      </p>
      <div className="actions">
        <Link to="/discovery">Find a starting point →</Link>
        <Link to="/compare">Compare paths →</Link>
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
  );
}
