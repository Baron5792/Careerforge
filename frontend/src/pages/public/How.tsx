import { Link } from "react-router-dom";
import { usePageMeta } from "../../components/usePageMeta";
import { Photo } from "../../components/Photo";
export default function How() {
  usePageMeta(
    "How it works",
    "Start with a task, then decide which skills deserve your time.",
  );
  return (
    <section className="container-x band">
      <div className="eyebrow">Learning guide</div>
      <h1>How it works</h1>
      <p className="intro">
        Start with a task, then decide which skills deserve your time.
      </p>
      <div className="pair">
        <Photo number={8} />
        <div>
          <article className="card-x line">
            <h3>01 / Start here</h3>
            <p>
              List three things people already ask you for help with. Look for
              the part of each task you enjoy repeating.
            </p>
          </article>
          <article className="card-x line">
            <h3>02 / Practise</h3>
            <p>
              Choose a small exercise and make a first attempt without a
              tutorial. Record where you get stuck. That gives you a focused
              study plan.
            </p>
          </article>
          <article className="card-x line">
            <h3>03 / Review</h3>
            <p>
              Revisit the exercise after feedback. Save both versions and
              explain one improvement in your portfolio.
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
