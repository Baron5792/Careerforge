import { usePageMeta } from "../../components/usePageMeta";
import { Link } from "react-router-dom";

export const ErrorPage = () => {
  usePageMeta(
    "Something went wrong",
    "We couldn’t load this page. Try again or return home.",
  );
  return (
    <article className="reading text-center">
      <img className="status-mark" src="/mark.svg" width="52" alt="" />
      <h1>{"Something went wrong"}</h1>
      <p>{"We couldn’t load this page. Try again or return home."}</p>
      <Link className="btn btn-x primary" to="/onboarding/personal">
        Start onboarding
      </Link>
      <p className="mt-3">
        <Link to="/support">Contact support</Link>
      </p>
      <div className="recovery">
        <p>
          Check your connection and reload the page you were viewing. If the
          problem continues, include the page title when contacting support.
        </p>
        <Link to="/paths">Explore paths</Link> ·{" "}
        <Link to="/resources">Career guides</Link>
      </div>
    </article>
  );
};
export default ErrorPage;
