import { Link } from "react-router-dom";
import { usePageMeta } from "../../components/usePageMeta";
import { Photo } from "../../components/Photo";
export default function PortfolioReview() {
  usePageMeta(
    "Make a career change CV",
    "Show where your experience meets the new role.",
  );
  return (
    <section className="container-x band">
      <div className="eyebrow">Learning guide</div>
      <h1>Make a career change CV</h1>
      <p className="intro">Show where your experience meets the new role.</p>
      <div className="pair">
        <Photo number={1} />
        <div>
          <article className="card-x line">
            <h3>01 / Start here</h3>
            <p>
              Choose one responsibility from your target field. Find a project
              where you demonstrated the same skill.
            </p>
          </article>
          <article className="card-x line">
            <h3>02 / Practise</h3>
            <p>
              Describe the problem, your action and an outcome you can verify.
              Label training projects clearly.
            </p>
          </article>
          <article className="card-x line">
            <h3>03 / Review</h3>
            <p>
              Ask a reader to underline the evidence for your strongest skill.
              If they miss it, move that example closer to the top.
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
