import { Link } from "react-router-dom";
import { usePageMeta } from "../../components/usePageMeta";
import { Photo } from "../../components/Photo";
export default function Study() {
  usePageMeta(
    "A five-hour study week",
    "Build a routine around work and family.",
  );
  return (
    <section className="container-x band">
      <div className="eyebrow">Learning guide</div>
      <h1>A five-hour study week</h1>
      <p className="intro">Build a routine around work and family.</p>
      <div className="pair">
        <Photo number={3} />
        <div>
          <article className="card-x line">
            <h3>01 / Start here</h3>
            <p>
              Monday and Tuesday · Spend 45 minutes each evening learning one
              idea. Write a short explanation from memory.
            </p>
          </article>
          <article className="card-x line">
            <h3>02 / Practise</h3>
            <p>
              Thursday · Use one hour to reproduce a worked example on your own.
              Circle the first point where your result differs.
            </p>
          </article>
          <article className="card-x line">
            <h3>03 / Review</h3>
            <p>
              Saturday · Give your project two hours. Use the last 30 minutes to
              review your work and set a goal for Monday.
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
