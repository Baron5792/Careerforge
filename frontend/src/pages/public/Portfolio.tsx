import { Link } from "react-router-dom";
import { usePageMeta } from "../../components/usePageMeta";
import { Photo } from "../../components/Photo";
export default function Portfolio() {
  usePageMeta(
    "Build a portfolio case study",
    "Explain how you approached a problem and why your decisions mattered.",
  );
  return (
    <section className="container-x band">
      <div className="eyebrow">Career development</div>
      <h1>Build a portfolio case study</h1>
      <p className="intro">
        Explain how you approached a problem and why your decisions mattered.
      </p>
      <div className="pair">
        <Photo number={7} />
        <div>
          <article className="card-x line">
            <h3>01 / Start here</h3>
            <p>
              Begin with the decision your reader needs to make. Describe your
              role, time constraints and the evidence you had.
            </p>
          </article>
          <article className="card-x line">
            <h3>02 / Develop the idea</h3>
            <p>
              Show an early attempt alongside the final version. Explain one
              change and the feedback or finding behind it.
            </p>
          </article>
          <article className="card-x line">
            <h3>03 / Put it to work</h3>
            <p>
              End with a measured result or a proposed test. Label simulated
              work clearly and remove private information.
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
