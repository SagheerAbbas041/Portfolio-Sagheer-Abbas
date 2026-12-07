import { GraduationCap } from "lucide-react";

const qualifications = [
  { degree: "Bachelor of Computer Science", school: "University of Gujrat", period: "2021–2025" },
  { degree: "Intermediate (ICS)", school: "Concordia College", period: "2019–2021" },
  { degree: "Matriculation", school: "Govt. Sir Syed High School", period: "2017–2019" },
];

const Education = () => (
  <section className="section education-section" id="education">
    <div className="section-heading">
      <p className="eyebrow">Academic background</p>
      <h2>Education</h2>
    </div>
    <div className="education-grid">
      {qualifications.map((item) => (
        <article className="education-card" key={item.degree}>
          <span className="education-icon"><GraduationCap size={22} /></span>
          <span className="period">{item.period}</span>
          <h3>{item.degree}</h3>
          <p>{item.school}</p>
        </article>
      ))}
    </div>
  </section>
);

export default Education;
