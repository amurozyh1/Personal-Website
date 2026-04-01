export function SkillRow({ icon, label }) {
  return (
    <div className="skill-row">
      <span className="skill-row-icon" aria-hidden="true">
        {icon}
      </span>
      <span className="skill-row-label">{label}</span>
    </div>
  );
}

