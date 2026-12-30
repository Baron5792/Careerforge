import { Link } from "react-router-dom";
import { usePageMeta } from "../../components/usePageMeta";
import { Photo } from "../../components/Photo";
export default function Study() {
  usePageMeta(
    "A five-hour study week",
    "Make room for steady practice alongside a busy schedule.",
  );
  return (
    <section className="container-x band">
      <div className="eyebrow">Learning library</div>
      <h1>A five-hour study week</h1>
      <p className="intro">
        Make room for steady practice alongside a busy schedule.
      </p>
      <div className="pair">
        <Photo number={8} />
        <div>
          <article className="card-x line">
            <h3>01 / Explore</h3>
            <p>
              Monday and Tuesday · Spend 45 minutes each day on one concept.
              Summarise it from memory and note what is unclear.
            </p>
          </article>
          <article className="card-x line">
            <h3>02 / Practise</h3>
            <p>
              Thursday · Recreate one example without instructions for an hour.
              Compare your result with the original and identify the first
              error.
            </p>
          </article>
          <article className="card-x line">
            <h3>03 / Review</h3>
            <p>
              Saturday · Spend two hours on your project and 30 minutes
              reviewing it. Pick one concrete task for Monday.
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
