import { Link } from "react-router-dom";
import { usePageMeta } from "../../components/usePageMeta";
import { site } from "../../config/environment";
import { Photo } from "../../components/Photo";
export default function Company() {
  usePageMeta(
    "About us",
    "A change of direction starts with understanding what you already know.",
  );
  return (
    <section className="container-x band">
      <div className="eyebrow">Career development</div>
      <h1>About us</h1>
      <p className="intro">
        A change of direction starts with understanding what you already know.
      </p>
      <div className="pair">
        <Photo number={8} />
        <div>
          <h2>Why {site.name} exists</h2>
          <p>
            Career changers often face a long list of courses before they know
            whether they like the work. We start with a task you can try in an
            afternoon.
          </p>
          <p>
            Our approach pairs a skill inventory with small projects and
            reflection. We focus on preparation and practical evidence. We do
            not place candidates, award professional licences or guarantee
            employment.
          </p>
          <Link className="btn btn-x primary" to="/paths">
            Try a path ↗
          </Link>
        </div>
      </div>
    </section>
  );
}
