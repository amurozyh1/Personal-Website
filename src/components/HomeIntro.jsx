import { HomeHero } from "./HomeHero.jsx";
import { RpgTypewriterBox } from "./RpgTypewriterBox.jsx";

export function HomeIntro() {
  return (
    <section id="home" aria-label="Intro">
      <div className="home-grid">
        <HomeHero />
        <RpgTypewriterBox
          title="[ WELCOME TO MY WORLD ]"
          lines={[
            "Welcome, traveler.",
            "You have entered PLAYER.DEV — a tiny pixel realm.",
            "",
            "PLAYER: YINHAO ZHAO",
            "CLASS: FULL-STACK ENGINEER",
            "SPECIALTY: BUILD · SHIP · DEBUG",
            "",
            "Your next stop: Character Profile.",
          ]}
          footerHint="TIP: SCROLL DOWN TO CONTINUE"
        />
      </div>
    </section>
  );
}
