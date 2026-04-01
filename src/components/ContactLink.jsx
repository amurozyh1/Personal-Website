export function ContactLink({ icon, label, href }) {
  const isExternal = /^https?:\/\//i.test(href);
  return (
    <a
      className="contact-link"
      href={href}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noreferrer" : undefined}
    >
      <span aria-hidden="true">{icon}</span>
      <span>{label}</span>
    </a>
  );
}

