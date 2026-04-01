import { skillGroups, skillNotes } from "../content/skills.js";
import { SectionHeader } from "./SectionHeader.jsx";
import { SkillGroup } from "./SkillGroup.jsx";
import { RpgTypewriterBox } from "./RpgTypewriterBox.jsx";
import skillMascot from "../assets/Group 28.png";

export function SkillsSection() {
  return (
    <section id="skills" aria-label="Skill tree">
      <SectionHeader title="SKILL TREE" />
      <div className="skills-panel" role="group" aria-label="Skill panel">
        <div className="skills-panel-left" aria-label="Skills list">
          {skillGroups.map((g) => (
            <SkillGroup key={g.title} title={g.title} rows={g.rows} cols={g.title === "BACKEND" ? 2 : 1} />
          ))}
        </div>
        <div className="skills-panel-divider" aria-hidden="true">
          <div className="skills-divider-line" />
          <img
            className="skills-divider-mascot"
            src={skillMascot}
            alt=""
            aria-hidden="true"
          />
        </div>
        <div className="skills-panel-right" aria-label="Notes">
          <RpgTypewriterBox
            title="[ SKILL NOTE ]"
            lines={skillNotes}
            speed={14}
            footerHint=""
          />
        </div>
      </div>
    </section>
  );
}

