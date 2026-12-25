import { Link } from "react-router-dom";
import "./Hero.css";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <span className="hero-badge">React.js Developer</span>
        <h1 className="hero-title">
          Hi, I'm Roman. I build{" "}
          <span className="hero-accent">fast, modern</span> React apps.
        </h1>
        <p className="hero-subtitle">
          Frontend developer focused on clean code, responsive interfaces, and
          turning ideas into smooth web experiences.
        </p>

        <div className="hero-buttons">
          <Link to="/projects" className="btn-primary">
            View Projects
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