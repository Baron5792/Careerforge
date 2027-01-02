import { Link } from "react-router-dom";
import { usePageMeta } from "../../components/usePageMeta";
import { Photo } from "../../components/Photo";
export default function Interview() {
  usePageMeta(
    "Tell your transition story",
    "Connect a previous responsibility to your new direction.",
  );
  return (
    <section className="container-x band">
      <div className="eyebrow">Career development</div>
      <h1>Tell your transition story</h1>
      <p className="intro">
        Connect a previous responsibility to your new direction.
      </p>
      <div className="pair">
        <Photo number={8} />
        <div>
          <article className="card-x line">
            <h3>01 / Start here</h3>
            <p>
              Name the moment you became curious about the new field. For
              example, a recurring customer complaint might have sparked your
              interest in design.
            </p>
          </article>
          <article className="card-x line">
            <h3>02 / Develop the idea</h3>
            <p>
              Describe a project where you practised the skill. Explain your
              decision and what was difficult about it.
            </p>
          </article>
          <article className="card-x line">
            <h3>03 / Put it to work</h3>
            <p>
              Record a 90-second answer. Listen for vague claims and replace one
              with a specific example.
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
