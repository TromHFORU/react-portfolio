import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import "./Nav.css";

function Nav({ searchQuery, setSearchQuery }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchQuery(value);
    navigate("/projects"); // Automatically opens Projects page while typing
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    navigate("/projects");
    setMenuOpen(false);
  };

  return (
    <nav className="navbar">
      {/* 1. Left: Brand Logo */}
      <Link to="/" className="nav-logo" onClick={() => setSearchQuery("")}>
        RomanThapa
      </Link>

      {/* 2. Center: Navigation Links */}
      <ul className={`nav-list ${menuOpen ? "active" : ""}`}>
        <li>
          <NavLink to="/" end onClick={() => setMenuOpen(false)}>
            Home
          </NavLink>
        </li>
        <li>
          <NavLink to="/projects" onClick={() => setMenuOpen(false)}>
            Projects
          </NavLink>
        </li>
        <li>
          <NavLink to="/about" onClick={() => setMenuOpen(false)}>
            About
          </NavLink>
        </li>
        <li>
          <NavLink to="/contact" onClick={() => setMenuOpen(false)}>
            Contact
          </NavLink>
        </li>
      </ul>

      {/* 3. Right: Live Search Bar & Mobile Toggle */}
      <div className="nav-right">
        <form className="nav-search" onSubmit={handleSearchSubmit}>
          <input
            type="text"
            placeholder="Search projects..."
            value={searchQuery}
            onChange={handleSearchChange}
          />
        </form>

        <button
          className="nav-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>
    </nav>
  );
}

export default Nav;
