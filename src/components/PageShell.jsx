import { Link } from "react-router-dom";
import Navbar from "./Navbar";

function Footer() {
  return (
    <footer className="site-footer">
      <div>
        <Link to="/" className="nav-brand">
          ASTRO<span>VERSE</span>
        </Link>
        <p>A journey through the wonders of our universe.</p>
      </div>
      <div className="footer-links">
        <Link to="/universe">Universe</Link>
        <Link to="/explore">Explore</Link>
        <Link to="/missions">Missions</Link>
        <Link to="/about">About</Link>
      </div>
      <small>© {new Date().getFullYear()} ASTROVERSE. Beyond the known.</small>
    </footer>
  );
}

// Shared layout for every inner page: scrolling container, ambient
// background, navbar and footer. The body is overflow:hidden globally
// (for the landing canvas), so inner pages scroll inside `.page`.
export default function PageShell({ children, footer = true, className = "" }) {
  return (
    <div className={`page ${className}`}>
      <div className="page-bg" aria-hidden="true">
        <span className="orb orb-a" />
        <span className="orb orb-b" />
        <span className="orb orb-c" />
        <span className="grid-fade" />
      </div>
      <Navbar />
      <main className="page-main">{children}</main>
      {footer && <Footer />}
    </div>
  );
}
