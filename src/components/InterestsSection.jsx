import { interestNotes, interestRows } from "../content/interests.js";
import { SectionHeader } from "./SectionHeader.jsx";
import { RpgTypewriterBox } from "./RpgTypewriterBox.jsx";
import { InterestRow } from "./InterestRow.jsx";
import mascot from "../assets/Pixel-PNG.png";

export function InterestsSection() {
  return (
    <section id="interests" aria-label="Character interests">
      <SectionHeader title="CHARACTER INTERESTS" />

      <div className="interests-panel" role="group" aria-label="Interests panel">
        <div className="interests-panel-left" aria-label="Interests list">
          {interestRows.map((r) => (
            <InterestRow key={r.label} icon={r.icon} label={r.label} />
          ))}
        </div>

        <div className="interests-panel-divider" aria-hidden="true">
          <div className="interests-divider-line" />
          <img className="interests-divider-mascot" src={mascot} alt="" />
        </div>

        <div className="interests-panel-right" aria-label="Notes">
          <RpgTypewriterBox
            title="[ INTERESTS ]"
            lines={interestNotes}
            speed={14}
            footerHint=""
          />
        </div>
      </div>
    </section>
  );
}

