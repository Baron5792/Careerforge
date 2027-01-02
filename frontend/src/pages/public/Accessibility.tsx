import { Link } from "react-router-dom";
import { usePageMeta } from "../../components/usePageMeta";
import { site } from "../../config/environment";
export default function Accessibility() {
  usePageMeta(
    "Accessibility",
    "Navigate by keyboard with Tab and Shift + Tab. Activate links with Enter and use Escape to close menus.",
  );
  return (
    <section className="container-x band">
      <div className="eyebrow">Career development</div>
      <h1>Accessibility</h1>
      <p className="intro">
        Navigate by keyboard with Tab and Shift + Tab. Activate links with Enter
        and use Escape to close menus.
      </p>
      <article className="card-x line">
        <p>
          The site follows your reduced motion setting. Report barriers with the
          page name, browser and device you used.
        </p>
        <p>{site.support}</p>
      </article>
      <Link className="btn btn-x primary" to="/support">
        Contact us ↗
      </Link>
    </section>
  );
}
