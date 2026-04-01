import { SectionHeader } from "./SectionHeader.jsx";
import { QuestScene } from "./QuestScene.jsx";

export function ProjectsSection() {
  return (
    <section id="projects" aria-label="Projects">
      <SectionHeader title="QUEST BOARD" />
      <div className="quest-wrap">
        <QuestScene />
      </div>
    </section>
  );
}

