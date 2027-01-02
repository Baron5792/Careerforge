import { Link } from "react-router-dom";
import { usePageMeta } from "../../components/usePageMeta";
import { site } from "../../config/environment";
export default function Terms() {
  usePageMeta(
    "Terms of use",
    "Our exercises are educational examples. Review the requirements for your chosen profession before committing to a course.",
  );
  return (
    <section className="container-x band">
      <div className="eyebrow">Career development</div>
      <h1>Terms of use</h1>
      <p className="intro">
        Our exercises are educational examples. Review the requirements for your
        chosen profession before committing to a course.
      </p>
      <article className="card-x line">
        <p>
          Use your own work or material you have permission to share. Credit
          collaborators and label example projects.
        </p>
        <p>{site.support}</p>
      </article>
      <Link className="btn btn-x primary" to="/support">
        Contact us ↗
      </Link>
    </section>
  );
}
