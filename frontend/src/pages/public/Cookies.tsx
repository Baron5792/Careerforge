import { Link } from "react-router-dom";
import { usePageMeta } from "../../components/usePageMeta";
import { site } from "../../config/environment";
export default function Cookies() {
  usePageMeta(
    "Cookie notice",
    "The preview does not save learning preferences or run advertising analytics.",
  );
  return (
    <section className="container-x band">
      <div className="eyebrow">Career development</div>
      <h1>Cookie notice</h1>
      <p className="intro">
        The preview does not save learning preferences or run advertising
        analytics.
      </p>
      <article className="card-x line">
        <p>
          Google sign-in may use browser storage when enabled. You can manage
          site permissions in your browser.
        </p>
        <p>{site.support}</p>
      </article>
      <Link className="btn btn-x primary" to="/support">
        Contact us ↗
      </Link>
    </section>
  );
}
