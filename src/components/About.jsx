import { ArrowUpRight, BriefcaseBusiness, Code2, MapPin } from "lucide-react";

const About = () => (
  <section className="section about-section" id="about">
    <div className="about-copy">
      <p className="eyebrow">A little about me</p>
      <h2>Building useful things for the web.</h2>
      <p>
        MERN Stack Developer skilled in JavaScript, React.js, Node.js, Express.js,
        MongoDB, REST APIs, Git and GitHub. I build responsive full-stack
        applications, integrate APIs, manage databases, use Claude Code, and
        deploy projects. Motivated to build scalable and user-friendly web
        solutions.
      </p>
      <a className="text-link" href="#contact">Let&apos;s work together <ArrowUpRight size={17} /></a>
    </div>
    <div className="about-facts">
      <article className="fact-card">
        <span className="fact-icon"><Code2 size={21} /></span>
        <div><h3>Full-stack focus</h3><p>From polished interfaces to reliable APIs.</p></div>
      </article>
      <article className="fact-card">
        <span className="fact-icon"><BriefcaseBusiness size={21} /></span>
        <div><h3>Practical experience</h3><p>IT support experience across real-world teams.</p></div>
      </article>
      <article className="fact-card">
        <span className="fact-icon"><MapPin size={21} /></span>
        <div><h3>Based in Pakistan</h3><p>Mandi Bahauddin, Punjab, Pakistan.</p></div>
      </article>
    </div>
  </section>
);

export default About;
