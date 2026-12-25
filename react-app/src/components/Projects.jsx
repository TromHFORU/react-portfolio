import { Link } from "react-router-dom";
import "./Projects.css";

const PROJECTS_DATA = [
  {
    id: 1,
    title: "Portfolio Website",
    description:
      "A responsive personal portfolio built with React, React Router, and modern CSS.",
    tech: ["React", "CSS3", "Vite"],
    link: "/",
  },
  {
    id: 2,
    title: "Task Manager App",
    description:
      "Full-stack task tracker with categories, due dates, and local storage persistence.",
    tech: ["React", "LocalStorage", "CSS"],
    link: "/tasks",
  },
  {
    id: 3,
    title: "Weather Dashboard",
    description:
      "Real-time city weather forecast app powered by public REST APIs.",
    tech: ["React", "REST API", "Fetch"],
    link: "/weather",
  },
  {
    id: 4,
    title: "E-Commerce Storefront",
    description:
      "Product catalog with live category filtering, shopping cart state, and checkout UI.",
    tech: ["React", "State", "CSS Grid"],
    link: "/store",
  },
];

function Projects({ searchQuery = "" }) {
  const filteredProjects = PROJECTS_DATA.filter((project) => {
    const query = searchQuery.toLowerCase();
    return (
      project.title.toLowerCase().includes(query) ||
      project.description.toLowerCase().includes(query) ||
      project.tech.some((tag) => tag.toLowerCase().includes(query))
    );
  });

  return (
    <section className="projects-page">
      <div className="projects-container">
        <span className="section-badge">My Work</span>
        <h1 className="section-title">Featured Projects</h1>
        <p className="projects-subtitle">
          {searchQuery
            ? `Showing results for "${searchQuery}"`
            : "A collection of web applications and interfaces I've built."}
        </p>

        {filteredProjects.length > 0 ? (
          <div className="projects-grid">
            {filteredProjects.map((project) => (
              <article key={project.id} className="project-card">
                <div>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                </div>

                <div>
                  <div className="project-tags">
                    {project.tech.map((tag) => (
                      <span key={tag} className="tech-tag">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <Link to={project.link} className="project-link">
                    View Project →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <p className="no-results">
            No projects matched "{searchQuery}". Try searching for React,
            API, or CSS.
          </p>
        )}
      </div>
    </section>
  );
}

export default Projects;
