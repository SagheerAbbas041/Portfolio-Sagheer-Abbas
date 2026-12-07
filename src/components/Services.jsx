import { Braces, Database, LifeBuoy, Server, Wrench } from "lucide-react";

const skillGroups = [
  { icon: Braces, title: "Frontend", skills: ["JavaScript", "React.js", "Next.js"] },
  { icon: Server, title: "Backend", skills: ["Node.js", "Express.js", "REST API development"] },
  { icon: Database, title: "Database", skills: ["MongoDB", "Mongoose"] },
  { icon: Wrench, title: "Tools", skills: ["Postman", "Git and GitHub", "Claude Code"] },
  { icon: LifeBuoy, title: "IT Support", skills: ["Technical troubleshooting", "Hardware and software support"] },
];

const Services = () => (
  <section className="section skills-section" id="skills">
    <div className="section-heading">
      <p className="eyebrow">What I work with</p>
      <h2>Skills &amp; expertise</h2>
      <p>A practical toolkit for designing, building, and supporting web applications.</p>
    </div>
    <div className="skills-grid">
      {skillGroups.map(({ icon: Icon, title, skills }) => (
        <article className="skill-card" key={title}>
          <span className="skill-icon"><Icon size={22} strokeWidth={1.8} /></span>
          <h3>{title}</h3>
          <ul>{skills.map((skill) => <li key={skill}>{skill}</li>)}</ul>
        </article>
      ))}
    </div>
  </section>
);

export default Services;
