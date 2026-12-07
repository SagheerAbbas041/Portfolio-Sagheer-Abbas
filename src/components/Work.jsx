import { ArrowUpRight } from "lucide-react";
import { workData } from "../assets/assets";

const Work = () => (
  <section className="section projects-section" id="projects">
    <div className="section-heading">
      <p className="eyebrow">Selected work</p>
      <h2>Projects I&apos;ve built</h2>
      <p>Purposeful products that make everyday workflows easier to manage.</p>
    </div>
    <div className="projects-grid">
      {workData.map((project, index) => (
        <article className="project-card" key={project.title}>
          <div className={`project-image project-image-${index + 1}`}>
            <img src={project.bgImage} alt={`${project.title} project preview`} loading="lazy" />
            <span className="project-number">0{index + 1}</span>
          </div>
          <div className="project-content">
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <ul className="tech-badges" aria-label="Technology stack">
              {project.stack.map((technology) => <li key={technology}>{technology}</li>)}
            </ul>
            <div className="project-links">
              <a href={project.link} target="_blank" rel="noreferrer">
                Live Demo <ArrowUpRight size={16} />
              </a>
              <a href={project.github} target="_blank" rel="noreferrer">
                GitHub <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
        </article>
      ))}
    </div>
  </section>
);

export default Work;
