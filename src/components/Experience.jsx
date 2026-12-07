import { BriefcaseBusiness } from "lucide-react";

const roles = [
  {
    title: "IT Officer",
    organization: "PTCL (Pakistan Telecommunication Company Limited)",
    period: "Nov 2026 – Current",
    details: [
      "Provide IT support and troubleshoot hardware, software, networks, and office systems.",
      "Maintain user accounts, system updates, and IT documentation.",
    ],
  },
  {
    title: "IT Support Officer",
    organization: "Daewoo Waste Management Company",
    period: "Oct 2025 – May 2026",
    details: [
      "Supported computer systems, software, networks, and office technology; managed user issues and routine system maintenance.",
      "Installed software, provided basic network support, and maintained IT documentation and records.",
    ],
  },
];

const Experience = () => (
  <section className="section experience-section" id="experience">
    <div className="section-heading">
      <p className="eyebrow">Where I&apos;ve worked</p>
      <h2>Professional experience</h2>
    </div>
    <div className="timeline">
      {roles.map((role) => (
        <article className="timeline-item" key={role.organization}>
          <span className="timeline-icon"><BriefcaseBusiness size={19} /></span>
          <div className="timeline-card">
            <div className="timeline-heading">
              <div><h3>{role.title}</h3><p className="timeline-org">{role.organization}</p></div>
              <span className="period">{role.period}</span>
            </div>
            <ul>{role.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
          </div>
        </article>
      ))}
    </div>
  </section>
);

export default Experience;
