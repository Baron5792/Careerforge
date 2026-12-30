import { Link } from "react-router-dom";
import { usePageMeta } from "../../components/usePageMeta";
import { Photo } from "../../components/Photo";
export default function Security() {
  usePageMeta(
    "Cybersecurity",
    "Help people protect information and recognise risk.",
  );
  return (
    <section className="container-x band">
      <div className="eyebrow">Career paths</div>
      <h1>Cybersecurity</h1>
      <p className="intro">
        Help people protect information and recognise risk.
      </p>
      <div className="pair">
        <Photo number={7} />
        <div>
          <article className="card-x line">
            <h3>01 / Explore</h3>
            <p>
              Map the information a fictional school needs to keep private.
              Identify who should have access and why.
            </p>
          </article>
          <article className="card-x line">
            <h3>02 / Practise</h3>
            <p>
              Draft a checklist for new staff covering updates, backup routines
              and reporting suspicious emails.
            </p>
          </article>
          <article className="card-x line">
            <h3>03 / Review</h3>
            <p>
              Present a risk register with three priorities, a named owner for
              each action and a review date.
            </p>
          </article>
          <Link className="primary" to="/onboarding/goals">
            Choose a direction ↗
          </Link>
        </div>
      </div>
    </section>
  );
}
