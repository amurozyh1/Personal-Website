export function SectionHeader({ title }) {
  return (
    <div className="sec-header">
      <span className="sec-bracket">[</span>
      <span className="sec-title">{title}</span>
      <div className="sec-line" />
      <span className="sec-bracket">]</span>
    </div>
  );
}

