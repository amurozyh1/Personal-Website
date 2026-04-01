export function TopNav() {
  return (
    <nav className="topnav" aria-label="Primary">
      <a className="nav-logo" href="#home" aria-label="Go to home">
        ⚔ YINHAO ZHAO <span className="nav-logo-sub">PLAYER.DEV</span>
      </a>
      <div className="nav-links">
        <a href="#home">HOME</a>
        <a href="#about">ABOUT</a>
        <a href="#skills">SKILLS</a>
        <a href="#interests">INTERESTS</a>
        <a href="#projects">QUESTS</a>
        <a href="#contact">CONTACT</a>
      </div>
    </nav>
  );
}

