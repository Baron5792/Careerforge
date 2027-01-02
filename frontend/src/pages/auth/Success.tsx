import { site } from "../../config/environment";
import { usePageMeta } from "../../components/usePageMeta";
import { Link } from "react-router-dom";

export const Success = () => {
  usePageMeta(
    "You’re signed in.",
    "The " + site.name + " roadmap starts with a few questions.",
  );
  return (
    <article className="reading text-center">
      <img className="status-mark" src="/mark.svg" width="52" alt="" />
      <h1>{"You’re signed in."}</h1>
      <p>{"The " + site.name + " roadmap starts with a few questions."}</p>
      <Link className="btn btn-x primary" to="/onboarding/personal">
        Start onboarding
      </Link>
    </article>
  );
};
export default Success;
