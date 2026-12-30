import { Link } from "react-router-dom";
import { usePageMeta } from "../../components/usePageMeta";
export default function Compare() {
  usePageMeta(
    "Compare career paths",
    "Explore six example transitions. Your current title never limits which path you can choose.",
  );
  return (
    <section className="container-x band">
      <div className="eyebrow">Career discovery</div>
      <h1>Compare career paths</h1>
      <p className="intro">
        Explore six example transitions. Your current title never limits which
        path you can choose.
      </p>
      <div className="card-x tablebox">
        <table>
          <thead>
            <tr>
              <th>Next career</th>
              <th>Previous field</th>
              <th>Strength</th>
              <th>Learning goal</th>
              <th>First project</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <Link to="/paths/data-analytics">Data analytics ↗</Link>
              </td>
              <td>Accounting</td>
              <td>Spotting discrepancies</td>
              <td>Querying and cleaning data</td>
              <td>A monthly sales report</td>
            </tr>
            <tr>
              <td>
                <Link to="/paths/product-design">Product design ↗</Link>
              </td>
              <td>Customer support</td>
              <td>Understanding pain points</td>
              <td>Prototyping and testing</td>
              <td>A redesigned returns flow</td>
            </tr>
            <tr>
              <td>
                <Link to="/paths/project-management">Project management ↗</Link>
              </td>
              <td>Teaching</td>
              <td>Organising group work</td>
              <td>Planning dependencies</td>
              <td>A workshop plan</td>
            </tr>
            <tr>
              <td>
                <Link to="/paths/web-development">Web development ↗</Link>
              </td>
              <td>Marketing</td>
              <td>Writing for an audience</td>
              <td>Responsive layouts</td>
              <td>A library catalogue</td>
            </tr>
            <tr>
              <td>
                <Link to="/paths/cybersecurity">Cybersecurity ↗</Link>
              </td>
              <td>Administration</td>
              <td>Handling sensitive records</td>
              <td>Assessing access risks</td>
              <td>A risk register</td>
            </tr>
            <tr>
              <td>
                <Link to="/paths/digital-marketing">Digital marketing ↗</Link>
              </td>
              <td>Retail</td>
              <td>Understanding buying habits</td>
              <td>Campaign measurement</td>
              <td>A newsletter experiment</td>
            </tr>
          </tbody>
        </table>
      </div>
      <Link to="/discovery">Help me choose →</Link>
    </section>
  );
}
