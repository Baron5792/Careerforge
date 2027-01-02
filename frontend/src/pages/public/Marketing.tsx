import { Link } from "react-router-dom";
import { usePageMeta } from "../../components/usePageMeta";
import { Photo } from "../../components/Photo";
export default function Marketing() {
  usePageMeta("Digital marketing", "Find the audience for a useful idea.");
  return (
    <section className="container-x band">
      <div className="eyebrow">Career paths</div>
      <h1>Digital marketing</h1>
      <p className="intro">Find the audience for a useful idea.</p>
      <div className="pair">
        <Photo number={9} />
        <div>
          <article className="card-x line">
            <h3>01 / Start here</h3>
            <p>
              Imagine a bakery that wants more weekday preorders. Pick one group
              of regular customers and describe what they need.
            </p>
          </article>
          <article className="card-x line">
            <h3>02 / Practise</h3>
            <p>
              Draft two email subjects and a short landing page. Make the
              ordering deadline clear and use a single call to action.
            </p>
          </article>
          <article className="card-x line">
            <h3>03 / Review</h3>
            <p>
              Prepare a campaign brief with the audience, copy, a measure of
              success and a plan for comparing results.
            </p>
          </article>
          <Link className="primary" to="/onboarding/personal">
            Plan your transition ↗
          </Link>
        </div>
      </div>
    </section>
  );
}
