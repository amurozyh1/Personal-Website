export function PixelCharacter({ className = "", badge = "DEV" }) {
  return (
    <div className={`px-char ${className}`.trim()} aria-hidden="true">
      <div className="px-char-fig">
        <div className="px-hair" />
        <div className="px-head">
          <div className="px-eye px-eye1" />
          <div className="px-eye px-eye2" />
          <div className="px-mouth" />
        </div>
        <div className="px-body">
          <div className="px-badge">{badge}</div>
        </div>
        <div className="px-leg px-leg1" />
        <div className="px-leg px-leg2" />
        <div className="px-foot px-foot1" />
        <div className="px-foot px-foot2" />
      </div>
    </div>
  );
}

