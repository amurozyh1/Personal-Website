export function HeroPixelCharacter({ badge = "DEV" }) {
  return (
    <div className="hero-char" aria-hidden="true">
      <div className="pixel-hero">
        <div className="ph-hair" />
        <div className="ph-head">
          <div className="ph-eye1" />
          <div className="ph-eye2" />
          <div className="ph-mouth" />
        </div>
        <div className="ph-body">
          <div className="ph-badge">{badge}</div>
        </div>
        <div className="ph-leg1" />
        <div className="ph-leg2" />
        <div className="ph-foot1" />
        <div className="ph-foot2" />
      </div>
    </div>
  );
}

