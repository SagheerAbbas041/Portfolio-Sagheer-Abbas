import { ArrowDown, ArrowUpRight, MapPin } from "lucide-react";
import { assets } from "../assets/assets";

const Header = () => (
  <section className="hero" id="top" aria-labelledby="hero-title">
    <div className="hero-glow" aria-hidden="true" />
    <div className="hero-content">
      <div className="hero-copy reveal">
        <p className="eyebrow"><span className="status-dot" /> Available for opportunities</p>
        <h1 id="hero-title">
          Hi, I&apos;m <span>Sagheer Abbas</span>
          <br />
          <strong>MERN Stack Developer</strong>
        </h1>
        <p className="hero-intro">
          I build responsive, full-stack web applications that turn thoughtful
          ideas into useful digital experiences.
        </p>
        <p className="hero-location"><MapPin size={17} /> Mandi Bahauddin, Punjab, Pakistan</p>
        <div className="hero-actions">
          <a className="button button-primary" href="#projects">
            View Projects <ArrowDown size={17} />
          </a>
          <a className="button button-secondary" href="/resume.pdf" download>
            Download Resume <ArrowUpRight size={17} />
          </a>
        </div>
        <div className="hero-socials" aria-label="Social profiles">
          <a href="https://github.com/SagheerAbbas041" target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={14} /></a>
          <a href="https://www.linkedin.com/in/sagheerabbas041" target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={14} /></a>
        </div>
      </div>
      <div className="hero-portrait-wrap reveal">
        <div className="portrait-orbit" aria-hidden="true" />
        <img
          className="hero-portrait"
          src={assets.profile_img}
          alt="Portrait of Sagheer Abbas"
          fetchPriority="high"
        />
        <div className="portrait-note">
          <span className="portrait-note-icon">{"</>"}</span>
          <span><strong>Full-stack</strong><small>Web developer</small></span>
        </div>
      </div>
    </div>
    <a className="scroll-cue" href="#about" aria-label="Scroll to about section">
      <span /> Scroll to explore
    </a>
  </section>
);

export default Header;
