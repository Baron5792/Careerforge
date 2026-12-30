import { Link } from "react-router-dom";
import { usePageMeta } from "../../components/usePageMeta";
import { Photo } from "../../components/Photo";
export default function Marketing() {
  usePageMeta(
    "Digital marketing",
    "Connect a specific audience with a product they can use.",
  );
  return (
    <section className="container-x band">
      <div className="eyebrow">Career paths</div>
      <h1>Digital marketing</h1>
      <p className="intro">
        Connect a specific audience with a product they can use.
      </p>
      <div className="pair">
        <Photo number={9} />
        <div>
          <article className="card-x line">
            <h3>01 / Explore</h3>
            <p>
              Choose a local bakery. Interview a regular customer about what
              brings them back.
            </p>
          </article>
          <article className="card-x line">
            <h3>02 / Practise</h3>
            <p>
              Write two versions of a newsletter with a single goal, such as
              increasing weekday preorders.
            </p>
          </article>
          <article className="card-x line">
            <h3>03 / Review</h3>
            <p>
              Build a campaign brief with a sample email, target audience,
              measure of success and a plan for reviewing results.
            </p>
          </article>
          <Link className="primary" to="/onboarding/goals">
            Choose a direction ↗
          </Link>
        </div>
      </div>
    </section>
  );
}
