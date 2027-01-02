import { Link } from "react-router-dom";
import { usePageMeta } from "../../components/usePageMeta";
import { site } from "../../config/environment";
export default function Privacy() {
  usePageMeta(
    "Privacy notice",
    "This preview does not submit form entries or save your roadmap. Keep sensitive information out of practice projects.",
  );
  return (
    <section className="container-x band">
      <div className="eyebrow">Career development</div>
      <h1>Privacy notice</h1>
      <p className="intro">
        This preview does not submit form entries or save your roadmap. Keep
        sensitive information out of practice projects.
      </p>
      <article className="card-x line">
        <p>
          When Google sign-in is configured, the account pages load Google’s
          sign-in service. Contact us with privacy questions.
        </p>
        <p>{site.support}</p>
      </article>
      <Link className="btn btn-x primary" to="/support">
        Contact us ↗
      </Link>
    </section>
  );
}
