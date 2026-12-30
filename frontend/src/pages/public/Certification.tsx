import { Link } from "react-router-dom";
import { usePageMeta } from "../../components/usePageMeta";
import { Photo } from "../../components/Photo";
export default function Certification() {
  usePageMeta(
    "Choosing a certificate",
    "Check what a credential demonstrates before paying for it.",
  );
  return (
    <section className="container-x band">
      <div className="eyebrow">Learning library</div>
      <h1>Choosing a certificate</h1>
      <p className="intro">
        Check what a credential demonstrates before paying for it.
      </p>
      <div className="pair">
        <Photo number={3} />
        <div>
          <article className="card-x line">
            <h3>01 / Explore</h3>
            <p>
              Read the syllabus and identify two tasks that match your goal.
              Look for assessed practice and clear marking criteria.
            </p>
          </article>
          <article className="card-x line">
            <h3>02 / Practise</h3>
            <p>
              Compare the full cost, including exams, retakes and any renewals.
              Check prerequisites directly with the issuer.
            </p>
          </article>
          <article className="card-x line">
            <h3>03 / Review</h3>
            <p>
              Pair the course with an independent project. Keep the credential
              and a short account of what you learned together.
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
