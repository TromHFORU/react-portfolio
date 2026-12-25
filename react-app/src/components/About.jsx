import "./About.css";

function About() {
  return (
    <section className="about-page">
      <div className="about-container">
        <span className="section-badge">About Me</span>
        <h1 className="section-title">Crafting Clean & Functional Web Apps</h1>
        <p className="about-description">
          I am a developer passionate about building responsive, user-friendly
          applications with modern web technologies. From interactive frontend
          interfaces to full-stack solutions, I focus on writing clean code and
          creating smooth digital experiences.
        </p>

        <div className="skills-grid">
          <div className="skill-card">
            <h3>Frontend Development</h3>
            <p>React, JavaScript (ES6+), HTML5, and modern responsive CSS.</p>
          </div>
          <div className="skill-card">
            <h3>Backend & Logic</h3>
            <p>Python, Django, REST APIs, and database integration.</p>
          </div>
          <div className="skill-card">
            <h3>UI & Performance</h3>
            <p>Mobile-first design, fast load times, and intuitive layouts.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
