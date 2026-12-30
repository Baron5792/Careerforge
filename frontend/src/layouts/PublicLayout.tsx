import { Link, Outlet, useLocation } from "react-router-dom";
import { Dropdown } from "react-bootstrap";
import { Menu, ChevronDown } from "lucide-react";
import { RouteLoader } from "../components/RouteLoader";
import { Suspense, useEffect } from "react";
import { site } from "../config/environment";
const brand = (
  <Link className="brand" to="/">
    <img src="/mark.svg" width="34" alt="" />
    {site.name}
  </Link>
);
export default function Layout() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return (
    <div className="forge site-frame" id="start">
      <a href="#content" className="skip-link">
        Skip to content
      </a>
      <header className="nav-pill" key={pathname}>
        {brand}
        <div className="desktop">
          <Dropdown>
            <Dropdown.Toggle>
              Career paths <ChevronDown size={14} />
            </Dropdown.Toggle>
            <Dropdown.Menu>
              <Link to="/discovery">Career discovery</Link>
              <Link to="/compare">Compare paths</Link>
              <Link to="/paths">All paths</Link>
              <Link to="/paths/data-analytics">Data analytics</Link>
              <Link to="/paths/product-design">Product design</Link>
              <Link to="/paths/project-management">Project management</Link>
              <Link to="/paths/web-development">Web development</Link>
              <Link to="/paths/cybersecurity">Cybersecurity</Link>
              <Link to="/paths/digital-marketing">Digital marketing</Link>
            </Dropdown.Menu>
          </Dropdown>
          <Link to="/dashboard">Roadmap preview</Link>
          <Link to="/resources">Guides</Link>
          <Link to="/company">About</Link>
          <Link to="/support">Support</Link>
        </div>
        <Link className="signin" to="/auth/login">
          Sign in
        </Link>
        <Link className="primary" to="/auth/register">
          Get started
        </Link>
        <Dropdown className="mobile" align="end">
          <Dropdown.Toggle aria-label="Navigation">
            <Menu />
          </Dropdown.Toggle>
          <Dropdown.Menu>
            <Link to="/discovery">Career discovery</Link>
            <Link to="/compare">Compare paths</Link>
            <Link to="/paths">Career paths</Link>
            <Link to="/dashboard">Roadmap preview</Link>
            <Link to="/resources">Guides</Link>
            <Link to="/company">About</Link>
            <Link to="/support">Support</Link>
            <Link to="/auth/login">Sign in</Link>
          </Dropdown.Menu>
        </Dropdown>
      </header>
      <main id="content">
        <Suspense key={pathname} fallback={<RouteLoader />}>
          <Outlet />
        </Suspense>
      </main>
      <footer className="footer">
        <div className="container-x">
          <div className="footer-grid">
            <div>
              {brand}
              <p>
                Build the skills and project experience for your next career.
              </p>
            </div>
            <div>
              <h3>Platform</h3>
              <ul>
                <li>
                  <Link to="/discovery">Career discovery</Link>
                  <Link to="/compare">Compare paths</Link>
                  <Link to="/paths">Career paths</Link>
                </li>
                <li>
                  <Link to="/discovery">Career discovery</Link>
                </li>
                <li>
                  <Link to="/compare">Compare paths</Link>
                </li>
                <li>
                  <Link to="/dashboard/assessment">Skill check</Link>
                </li>
                <li>
                  <Link to="/dashboard/roadmap">Roadmap</Link>
                </li>
              </ul>
            </div>
            <div>
              <h3>Resources</h3>
              <ul>
                <li>
                  <Link to="/resources">Learning hub</Link>
                </li>
                <li>
                  <Link to="/resources/learning-plan">Study planner</Link>
                </li>
                <li>
                  <Link to="/resources/portfolio">Portfolio</Link>
                </li>
                <li>
                  <Link to="/resources/interview-stories">
                    Interview practice
                  </Link>
                </li>
                <li>
                  <Link to="/resources/certifications">Certificates</Link>
                </li>
              </ul>
            </div>
            <div>
              <h3>Company</h3>
              <ul>
                <li>
                  <Link to="/company">About</Link>
                </li>
                <li>
                  <Link to="/how-it-works">How it works</Link>
                </li>
                <li>
                  <Link to="/faq">FAQ</Link>
                </li>
                <li>
                  <Link to="/support">Contact support</Link>
                </li>
              </ul>
            </div>
            <div>
              <h3>Legal</h3>
              <ul>
                <li>
                  <Link to="/privacy">Privacy</Link>
                </li>
                <li>
                  <Link to="/terms">Terms</Link>
                </li>
                <li>
                  <Link to="/cookies">Cookies</Link>
                </li>
                <li>
                  <Link to="/accessibility">Accessibility</Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <span>
              © {new Date().getFullYear()} {site.name}
            </span>
            {site.socials.map((s) =>
              s.url ? (
                <a key={s.id} href={s.url}>
                  {s.id}
                </a>
              ) : null,
            )}
            <a href="#start">Back to top ↑</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
