import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import "./Navbar.css";

const LINKS = [
  { to: "/universe", label: "Universe" },
  { to: "/explore", label: "Explore" },
  { to: "/missions", label: "Missions" },
  { to: "/about", label: "About" }
];

function Navbar() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  // Close the mobile menu whenever the route changes
  useEffect(() => setOpen(false), [pathname]);

  return (
    <nav className={`astro-navbar ${open ? "is-open" : ""}`}>
      <Link to="/" className="nav-brand">
        ASTRO<span>VERSE</span>
      </Link>

      <div className="nav-links">
        {LINKS.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            {link.label}
          </NavLink>
        ))}
      </div>

      <Link to="/explore" className="nav-cta">
        DISCOVER <span>↗</span>
      </Link>

      <button
        type="button"
        className="nav-toggle"
        aria-label="Toggle navigation menu"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        <span />
        <span />
      </button>
    </nav>
  );
}

export default Navbar;
