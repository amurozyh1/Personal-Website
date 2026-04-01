import { SectionHeader } from "./SectionHeader.jsx";
import amuroPortrait from "../assets/amuro.png";

function StatRow({ label, value, colorVar }) {
  return (
    <div className="stat-row">
      <span className="stat-label">{label}</span>
      <div
        className="stat-bar-wrap"
        role="meter"
        aria-label={label}
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div
          className="stat-bar"
          style={{ width: `${value}%`, background: `var(${colorVar})` }}
        />
      </div>
      <span className="stat-val">{value}</span>
    </div>
  );
}

export function CharacterProfileSection() {
  const character = {
    name: "Yinhao Zhao",
    role: "FULL-STACK\nDEVELOPER",
    level: 99,
    title: "S-RANK HERO · QUEST MASTER",
    stats: [
      { label: "STR", value: 88, colorVar: "--coral" },
      { label: "INT", value: 97, colorVar: "--sky" },
      { label: "DEX", value: 92, colorVar: "--green" },
      { label: "WIS", value: 90, colorVar: "--purple" },
      { label: "CHA", value: 89, colorVar: "--pink" },
    ],
    bio: "Fresh out of the academy — HP full, inventory loaded. Frontend, backend, cloud & CI/CD all unlocked. No raid clears yet, but the skill tree is deep. Currently seeking my first guild to build legendary things together. ⚔️✨",
  };

  return (
    <section id="about" aria-label="Character profile">
      <SectionHeader title="CHARACTER PROFILE" />

      <div className="char-sheet">
        <div className="char-portrait">
          <div className="portrait-box">
            <img
              className="portrait-img"
              src={amuroPortrait}
              alt={`${character.name} portrait`}
            />
          </div>
          <div className="char-class" style={{ whiteSpace: "pre-line" }}>
            {character.role}
          </div>
          <div className="rating-stars" aria-hidden="true">
            ★★★★★
          </div>
          <div className="char-lv">LV. {character.level}</div>
        </div>

        <div className="char-stats">
          <div className="char-name">{character.name}</div>
          <div className="char-title">{character.title}</div>
          {character.stats.map((s) => (
            <StatRow
              key={s.label}
              label={s.label}
              value={s.value}
              colorVar={s.colorVar}
            />
          ))}
          <div className="char-bio">
            {character.bio}
          </div>
        </div>
      </div>
    </section>
  );
}
