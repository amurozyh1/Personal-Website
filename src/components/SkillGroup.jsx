import { SkillRow } from "./SkillRow.jsx";

export function SkillGroup({ title, rows, cols = 1 }) {
  return (
    <div className="skill-group" aria-label={title}>
      <div className="skill-group-title">{title}</div>
      <div className="skill-group-list" style={cols === 2 ? { display: "grid", gridTemplateColumns: "1fr 1fr" } : {}}>
        {rows.map((r) => (
          <SkillRow key={`${title}:${r.label}`} icon={r.icon} label={r.label} />
        ))}
      </div>
    </div>
  );
}

