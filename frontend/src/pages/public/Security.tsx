import { Link } from "react-router-dom";
import { usePageMeta } from "../../components/usePageMeta";
import { Photo } from "../../components/Photo";
export default function Security() {
  usePageMeta("Cybersecurity", "Help teams protect sensitive information.");
  return (
    <section className="container-x band">
      <div className="eyebrow">Career paths</div>
      <h1>Cybersecurity</h1>
      <p className="intro">Help teams protect sensitive information.</p>
      <div className="pair">
        <Photo number={7} />
        <div>
          <article className="card-x line">
            <h3>01 / Start here</h3>
            <p>
              Sketch the information a fictional school handles. List who needs
              access to each record and why.
            </p>
          </article>
          <article className="card-x line">
            <h3>02 / Practise</h3>
            <p>
              Write a short onboarding checklist covering account access,
              backups and reporting unusual messages.
            </p>
          </article>
          <article className="card-x line">
            <h3>03 / Review</h3>
            <p>
              Prepare a risk register with three priorities, an owner and a
              review date for each action.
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
