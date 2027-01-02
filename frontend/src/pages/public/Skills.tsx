import { Link } from "react-router-dom";
import { usePageMeta } from "../../components/usePageMeta";
import { Photo } from "../../components/Photo";
export default function Skills() {
  usePageMeta(
    "Find transferable skills",
    "Translate experience into capabilities you can demonstrate.",
  );
  return (
    <section className="container-x band">
      <div className="eyebrow">Career development</div>
      <h1>Find transferable skills</h1>
      <p className="intro">
        Translate experience into capabilities you can demonstrate.
      </p>
      <div className="pair">
        <Photo number={6} />
        <div>
          <article className="card-x line">
            <h3>01 / Start here</h3>
            <p>
              Write down three difficult tasks from your last role. Include
              informal experience such as organising a club or caring for
              someone.
            </p>
          </article>
          <article className="card-x line">
            <h3>02 / Develop the idea</h3>
            <p>
              Underline the verbs. A shift supervisor who rearranges cover is
              prioritising, negotiating and managing risk.
            </p>
          </article>
          <article className="card-x line">
            <h3>03 / Put it to work</h3>
            <p>
              Choose one skill and write a sentence about when you used it. Add
              a result you can verify.
            </p>
          </article>
          <Link className="btn btn-x primary" to="/resources">
            All guides ↗
          </Link>
        </div>
      </div>
    </section>
  );
}
