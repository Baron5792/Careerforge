import { Link } from "react-router-dom";
import { usePageMeta } from "../../components/usePageMeta";
export default function Compare() {
  usePageMeta("Compare paths", "Compare six practice projects.");
  return (
    <section className="container-x band">
      <h1>Compare career paths</h1>
      <p>Start with a task you enjoy and see what you could build.</p>
      <div className="card-x table-responsive">
        <table className="table align-middle">
          <thead>
            <tr>
              <th>Path</th>
              <th>Focus</th>
              <th>First project</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <Link to="/paths/data-analytics">Data analytics ↗</Link>
              </td>
              <td>Turn raw figures into clear decisions.</td>
              <td>Sales report</td>
            </tr>
            <tr>
              <td>
                <Link to="/paths/product-design">Product design ↗</Link>
              </td>
              <td>Make everyday tasks easier for people.</td>
              <td>Booking prototype</td>
            </tr>
            <tr>
              <td>
                <Link to="/paths/web-development">Web development ↗</Link>
              </td>
              <td>Build responsive, accessible websites.</td>
              <td>Library catalogue</td>
            </tr>
            <tr>
              <td>
                <Link to="/paths/project-management">Project management ↗</Link>
              </td>
              <td>Bring people and deadlines together.</td>
              <td>Workshop plan</td>
            </tr>
            <tr>
              <td>
                <Link to="/paths/cybersecurity">Cybersecurity ↗</Link>
              </td>
              <td>Help teams protect sensitive information.</td>
              <td>Risk register</td>
            </tr>
            <tr>
              <td>
                <Link to="/paths/digital-marketing">Digital marketing ↗</Link>
              </td>
              <td>Find the audience for a useful idea.</td>
              <td>Campaign brief</td>
            </tr>
          </tbody>
        </table>
      </div>
      <Link className="primary mt-4" to="/discovery">
        Help me choose
      </Link>
    </section>
  );
}
