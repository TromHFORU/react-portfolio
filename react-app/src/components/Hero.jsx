import { Link } from "react-router-dom";
import "./Hero.css";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <span className="hero-badge">Welcome to My Website</span>
        <h1 className="hero-title">
          Building Modern & Responsive Web Experiences
        </h1>
        <p className="hero-subtitle">
          Explore my projects, learn more about what I do, or get in touch to
          start building something great together.
        </p>

        <div className="hero-buttons">
          <Link to="/about" className="btn-primary">
            Learn More
          </Link>
          <Link to="/contact" className="btn-secondary">
            Contact Me
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Hero;
