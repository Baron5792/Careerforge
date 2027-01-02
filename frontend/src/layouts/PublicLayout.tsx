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
    <div className="forge">
      <a href="#main" className="visually-hidden-focusable">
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
              <Link to="/paths">All paths</Link>
              <Link to="/paths/data-analytics">Data analytics</Link>
              <Link to="/paths/product-design">Product design</Link>
              <Link to="/paths/project-management">Project management</Link>
              <Link to="/paths/web-development">Web development</Link>
            </Dropdown.Menu>
          </Dropdown>
          <Link to="/how-it-works">How it works</Link>
          <Link to="/resources">Resources</Link>
          <Link to="/company">About</Link>
          <Link to="/support">Support</Link>
        </div>
        <Link className="signin" to="/auth/login">
          Sign in
        </Link>
        <Link className="btn btn-x primary" to="/auth/register">
          Get started ↗
        </Link>
        <Dropdown className="mobile" align="end">
          <Dropdown.Toggle aria-label="Navigation">
            <Menu />
          </Dropdown.Toggle>
          <Dropdown.Menu>
            <Link to="/paths">Career paths</Link>
            <Link to="/how-it-works">How it works</Link>
            <Link to="/resources">Resources</Link>
            <Link to="/company">About</Link>
            <Link to="/support">Support</Link>
            <Link to="/auth/login">Sign in</Link>
          </Dropdown.Menu>
        </Dropdown>
      </header>
      <main id="main">
        <Suspense key={pathname} fallback={<RouteLoader />}>
          <Outlet />
        </Suspense>
      </main>
      <footer>
        <div className="container-x">
          <div className="footer-grid">
            <div>
              {brand}
              <p>
                Make the most of your experience as you build the skills for
                your next career.
              </p>
            </div>
            <div>
              <h3>Platform</h3>
              <Link to="/paths">Career paths</Link>
              <Link to="/how-it-works">How it works</Link>
              <Link to="/dashboard">Dashboard preview</Link>
              <Link to="/dashboard/assessment">Skill check</Link>
            </div>
            <div>
              <h3>Resources</h3>
              <Link to="/resources">Career guides</Link>
              <Link to="/resources/portfolio">Portfolio</Link>
              <Link to="/resources/interview-stories">Interview practice</Link>
              <Link to="/resources/study-plan">Study planner</Link>
            </div>
            <div>
              <h3>Company</h3>
              <Link to="/company">About</Link>
              <Link to="/faq">FAQ</Link>
              <Link to="/support">Support</Link>
            </div>
            <div>
              <h3>Legal</h3>
              <Link to="/privacy">Privacy</Link>
              <Link to="/terms">Terms</Link>
              <Link to="/cookies">Cookies</Link>
              <Link to="/accessibility">Accessibility</Link>
            </div>
          </div>
          <div className="d-flex justify-content-between border-top pt-4">
            <small>
              © {new Date().getFullYear()} {site.name}
            </small>
            <a href="#root">Back to top ↑</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
