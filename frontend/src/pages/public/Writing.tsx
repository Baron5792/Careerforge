import { Link } from "react-router-dom";
import { usePageMeta } from "../../components/usePageMeta";
import { Photo } from "../../components/Photo";
export default function Writing() {
  usePageMeta(
    "Write a career change CV",
    "Put your most relevant work where a reader will see it first.",
  );
  return (
    <section className="container-x band">
      <div className="eyebrow">Learning library</div>
      <h1>Write a career change CV</h1>
      <p className="intro">
        Put your most relevant work where a reader will see it first.
      </p>
      <div className="pair">
        <Photo number={4} />
        <div>
          <article className="card-x line">
            <h3>01 / Explore</h3>
            <p>
              Start with your target discipline and one example of related work.
              Replace broad claims with an action and a result.
            </p>
          </article>
          <article className="card-x line">
            <h3>02 / Practise</h3>
            <p>
              Group two relevant projects above older roles. Include the
              question, your contribution and what changed. Label training
              exercises as practice.
            </p>
          </article>
          <article className="card-x line">
            <h3>03 / Review</h3>
            <p>
              Keep dates and titles accurate. Ask a reader to highlight what
              proves you can do the work and cut anything that obscures that
              evidence.
            </p>
          </article>
          <Link className="primary" to="/resources">
            Browse guides ↗
          </Link>
        </div>
      </div>
    </section>
  );
}
