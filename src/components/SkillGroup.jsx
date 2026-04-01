import { SkillRow } from "./SkillRow.jsx";

export function SkillGroup({ title, rows }) {
  return (
    <div className="skill-group" aria-label={title}>
      <div className="skill-group-title">{title}</div>
      <div className="skill-group-list">
        {rows.map((r) => (
          <SkillRow key={`${title}:${r.label}`} icon={r.icon} label={r.label} />
        ))}
      </div>
    </div>
  );
}

