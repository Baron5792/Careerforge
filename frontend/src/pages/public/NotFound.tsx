import { usePageMeta } from "../../components/usePageMeta";
import { Link } from "react-router-dom";

export const NotFound = () => {
  usePageMeta(
    "Page not found",
    "This link may have changed or the page may have moved.",
  );
  return (
    <article className="reading text-center">
      <b>404</b>
      <img className="status-mark" src="/mark.svg" width="52" alt="" />
      <h1>{"Page not found"}</h1>
      <p>{"This link may have changed or the page may have moved."}</p>
      <Link className="btn btn-x primary" to="/onboarding/personal">
        Start onboarding
      </Link>
      <p className="mt-3">
        <Link to="/support">Contact support</Link>
      </p>
      <div className="recovery">
        <p>
          If you followed a saved link, browse the career paths or return to the
          guide library.
        </p>
        <Link to="/paths">Explore paths</Link> ·{" "}
        <Link to="/resources">Career guides</Link>
      </div>
    </article>
  );
};
export default NotFound;
