import { Link } from "react-router-dom";
import { usePageMeta } from "../../components/usePageMeta";
export default function Discovery() {
  usePageMeta("Career discovery", "Try a task before committing to a path.");
  return (
    <section className="reading">
      <div className="eyebrow">Career discovery</div>
      <h1>What would you enjoy doing?</h1>
      <p>
        Choose an activity and open the suggested path to try a first exercise.
      </p>
      <details name="choice">
        <summary>Explain a sales dip</summary>
        <p>Turn raw figures into clear decisions.</p>
        <Link to="/paths/data-analytics">Try data analytics ↗</Link>
      </details>
      <details name="choice">
        <summary>Simplify a confusing checkout</summary>
        <p>Make everyday tasks easier for people.</p>
        <Link to="/paths/product-design">Try product design ↗</Link>
      </details>
      <details name="choice">
        <summary>Build a library catalogue</summary>
        <p>Build responsive, accessible websites.</p>
        <Link to="/paths/web-development">Try web development ↗</Link>
      </details>
      <details name="choice">
        <summary>Organise a community event</summary>
        <p>Bring people and deadlines together.</p>
        <Link to="/paths/project-management">Try project management ↗</Link>
      </details>
      <details name="choice">
        <summary>Protect school records</summary>
        <p>Help teams protect sensitive information.</p>
        <Link to="/paths/cybersecurity">Try cybersecurity ↗</Link>
      </details>
      <details name="choice">
        <summary>Promote a local business</summary>
        <p>Find the audience for a useful idea.</p>
        <Link to="/paths/digital-marketing">Try digital marketing ↗</Link>
      </details>
      <Link className="primary mt-4" to="/compare">
        Compare careers
      </Link>
    </section>
  );
}
