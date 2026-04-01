import { HeroPixelCharacter } from "./HeroPixelCharacter.jsx";

export function HomeHero() {
  return (
    <div className="home-hero">
      <HeroPixelCharacter badge="DEV" />

      <div className="hero-stars" aria-hidden="true">
        ★ ★ ★ ★ ★
      </div>

      <div className="hero-title">PLAYER.DEV</div>
      <div className="hero-name">YINHAO ZHAO</div>
      <div className="hero-sub">FULL STACK ENGINEER</div>
      <div className="hero-tagline">LV.99 · QUEST MASTER · CODE WIZARD</div>

      <div className="press-start" aria-hidden="true">
        ▼ SCROLL ▼
      </div>
    </div>
  );
}

