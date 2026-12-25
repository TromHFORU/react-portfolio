import { useState } from "react";
import { Link, NavLink, useNavigate, useLocation } from "react-router-dom";
import "./Nav.css";

function Nav({ searchQuery, setSearchQuery }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchQuery(value);

    // Only navigate if the user isn't already on /projects
    if (location.pathname !== "/projects") {
      navigate("/projects");
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (location.pathname !== "/projects") {
      navigate("/projects");
    }
    setMenuOpen(false);
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="navbar">
      {/* 1. Left: Brand Logo */}
      <Link
        to="/"
        className="nav-logo"
        onClick={() => {
          setSearchQuery("");
          closeMenu();
        }}
      >
        Roman<span>Thapa</span>
      </Link>

      {/* 2. Center: Navigation Links */}
      <ul className={`nav-list ${menuOpen ? "active" : ""}`}>
        <li>
          <NavLink to="/" end onClick={closeMenu}>
            Home
          </NavLink>
        </li>
        <li>
          <NavLink to="/projects" onClick={closeMenu}>
            Projects
          </NavLink>
        </li>
        <li>
          <NavLink to="/about" onClick={closeMenu}>
            About
          </NavLink>
        </li>
        <li>
          <NavLink to="/contact" onClick={closeMenu}>
            Contact
          </NavLink>
        </li>
      </ul>

      {/* 3. Right: Search Bar & Mobile Toggle */}
      <div className="nav-right">
        <form className="nav-search" onSubmit={handleSearchSubmit}>
          <input
            type="search"
            placeholder="Search projects..."
            value={searchQuery}
            onChange={handleSearchChange}
            aria-label="Search projects"
          />
        </form>

        <button
          className="nav-toggle"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>
    </nav>
  );
}

export default Nav;