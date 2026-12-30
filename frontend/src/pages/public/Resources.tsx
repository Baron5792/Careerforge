import { Link } from "react-router-dom";
import { usePageMeta } from "../../components/usePageMeta";
import { Photo } from "../../components/Photo";
export default function Resources() {
  usePageMeta(
    "Career guides",
    "Practical exercises for telling your story and documenting your skills.",
  );
  return (
    <section className="container-x band">
      <div className="eyebrow">Career development</div>
      <h1>Career guides</h1>
      <p className="intro">
        Practical exercises for telling your story and documenting your skills.
      </p>
      <div className="grid">
        <Link className="card-x hoverable" to="/resources/transferable-skills">
          <Photo number={6} />
          <h3>Find transferable skills ↗</h3>
          <p>Translate experience into capabilities you can demonstrate.</p>
        </Link>
        <Link className="card-x hoverable" to="/resources/portfolio">
          <Photo number={7} />
          <h3>Build a portfolio case study ↗</h3>
          <p>
            Explain how you approached a problem and why your decisions
            mattered.
          </p>
        </Link>
        <Link className="card-x hoverable" to="/resources/interview-stories">
          <Photo number={8} />
          <h3>Tell your transition story ↗</h3>
          <p>Connect a previous responsibility to your new direction.</p>
        </Link>
        <Link className="card-x hoverable" to="/resources/career-change-cv">
          <Photo number={4} />
          <h3>Write a career change CV ↗</h3>
          <p>Put your most relevant work where a reader will see it first.</p>
        </Link>
        <Link className="card-x hoverable" to="/resources/learning-plan">
          <Photo number={8} />
          <h3>A five-hour study week ↗</h3>
          <p>Make room for steady practice alongside a busy schedule.</p>
        </Link>
        <Link className="card-x hoverable" to="/resources/certifications">
          <Photo number={3} />
          <h3>Choosing a certificate ↗</h3>
          <p>Check what a credential demonstrates before paying for it.</p>
        </Link>
      </div>
    </section>
  );
}
