import { Link } from "react-router-dom";
import { usePageMeta } from "../../components/usePageMeta";
import { Photo } from "../../components/Photo";
export default function Method() {
  usePageMeta(
    "How it works",
    "Work backwards from a task you want to perform independently.",
  );
  return (
    <section className="container-x band">
      <div className="eyebrow">Learning library</div>
      <h1>How it works</h1>
      <p className="intro">
        Work backwards from a task you want to perform independently.
      </p>
      <div className="pair">
        <Photo number={2} />
        <div>
          <article className="card-x line">
            <h3>01 / Explore</h3>
            <p>
              List responsibilities you have held at work, at home or while
              volunteering. Mark tasks you want to keep doing in your next role.
            </p>
          </article>
          <article className="card-x line">
            <h3>02 / Practise</h3>
            <p>
              Try a small assignment before committing to a course. Record which
              steps you can complete alone and where you need guidance.
            </p>
          </article>
          <article className="card-x line">
            <h3>03 / Review</h3>
            <p>
              Make a second attempt after feedback. Compare both versions and
              document what you changed. Use that evidence to decide your next
              learning goal.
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
