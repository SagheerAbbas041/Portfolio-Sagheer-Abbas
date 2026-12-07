import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";

const Contact = () => (
  <section className="section contact-section" id="contact">
    <div className="contact-card">
      <div className="contact-copy">
        <p className="eyebrow">Have a project in mind?</p>
        <h2>Let&apos;s make something meaningful.</h2>
        <p>
          Reach out for a project, collaboration, or opportunity. I&apos;d be glad
          to hear from you.
        </p>
        <a
          className="button button-primary"
          href="https://mail.google.com/mail/?view=cm&fs=1&to=sagheerabbas700%40gmail.com&su=Let%27s%20work%20together"
          target="_blank"
          rel="noreferrer"
        >
          Send me an email <ArrowUpRight size={17} />
        </a>
      </div>
      <div className="contact-details">
        <a href="mailto:sagheerabbas700@gmail.com">
          <span><Mail size={19} /></span><span><small>Email</small>sagheerabbas700@gmail.com</span>
        </a>
        <a href="tel:+923430915393">
          <span><Phone size={19} /></span><span><small>Phone</small>+92 343-0915393</span>
        </a>
        <div className="contact-location">
          <span><MapPin size={19} /></span><span><small>Location</small>Mandi Bahauddin, Punjab, Pakistan</span>
        </div>
        <a href="https://wa.me/923430915393" target="_blank" rel="noreferrer">
          <span className="whatsapp-symbol" aria-hidden="true">W</span><span><small>WhatsApp</small>Message me on WhatsApp</span>
          <ArrowUpRight className="contact-external" size={16} />
        </a>
      </div>
    </div>
  </section>
);

export default Contact;
