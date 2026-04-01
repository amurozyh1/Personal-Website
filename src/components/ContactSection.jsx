import { contactLinks } from "../content/contact.js";
import { ContactLink } from "./ContactLink.jsx";
import { SectionHeader } from "./SectionHeader.jsx";

export function ContactSection() {
  return (
    <section id="contact" aria-label="Send message">
      <SectionHeader title="SEND MESSAGE" />
      <div className="contact-box">
        <div className="contact-icon" aria-hidden="true">
          💌
        </div>
        <div className="contact-msg">
          HERO, YOU REACHED THE FINAL DUNGEON!
          <br />
          <br />
          Ready to team up on an epic quest?
          <br />
          Drop a message and let&apos;s build something legendary!
        </div>
        <div className="contact-links" aria-label="Contact links">
          {contactLinks.map((l) => (
            <ContactLink key={l.label} icon={l.icon} label={l.label} href={l.href} />
          ))}
        </div>
      </div>
    </section>
  );
}

