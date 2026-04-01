import { CharacterProfileSection } from "./components/CharacterProfileSection.jsx";
import { ContactSection } from "./components/ContactSection.jsx";
import { GroundStrip } from "./components/GroundStrip.jsx";
import { HomeIntro } from "./components/HomeIntro.jsx";
import { InterestsSection } from "./components/InterestsSection.jsx";
import { ProjectsSection } from "./components/ProjectsSection.jsx";
import { ScrollProgressHud } from "./components/ScrollProgressHud.jsx";
import { SkillsSection } from "./components/SkillsSection.jsx";
import { TopNav } from "./components/TopNav.jsx";

export default function App() {
  return (
    <>
      <TopNav />
      <ScrollProgressHud />
      <main>
        <HomeIntro />
        <GroundStrip />
        <CharacterProfileSection />
        <SkillsSection />
        <InterestsSection />
        <ProjectsSection />
        <ContactSection />
      </main>
    </>
  );
}
