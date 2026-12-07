import { ArrowUpRight } from "lucide-react";

const Footer = () => (
  <footer className="site-footer">
    <div className="footer-inner">
      <a className="brand footer-brand" href="#top">
        <span className="brand-mark">SA</span>
        <span>Sagheer<span className="brand-dot">.</span></span>
      </a>
      <p>Designed and built by Sagheer Abbas.</p>
      <div className="footer-links">
        <a href="https://github.com/SagheerAbbas041" target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={14} /></a>
        <a href="https://www.linkedin.com/in/sagheerabbas041" target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={14} /></a>
        <a href="https://sagheer-abbas-portfolio.vercel.app/" target="_blank" rel="noreferrer">Portfolio <ArrowUpRight size={14} /></a>
      </div>
      <small>© {new Date().getFullYear()} Sagheer Abbas. All rights reserved.</small>
    </div>
  </footer>
);

export default Footer;
