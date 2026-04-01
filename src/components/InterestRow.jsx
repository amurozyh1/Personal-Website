export function InterestRow({ icon, label }) {
  return (
    <div className="interest-row">
      <span className="interest-row-icon" aria-hidden="true">
        {icon}
      </span>
      <span className="interest-row-label">{label}</span>
    </div>
  );
}

