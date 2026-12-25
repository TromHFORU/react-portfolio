import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        {/* 1. Left: Brand Logo (matches Nav) */}
        <Link to="/" className="footer-logo">
          Roman<span>Thapa</span>
        </Link>

        {/* 2. Center: Copyright */}
        <p className="footer-copy">
          © {new Date().getFullYear()} RomanThapa. All rights reserved.
        </p>

        {/* 3. Right: Navigation Links (same order as Nav) */}
        <nav className="footer-links" aria-label="Footer navigation">
          <Link to="/">Home</Link>
          <Link to="/projects">Projects</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        </nav>
      </div>
    </footer>
  );
}

export default Footer;