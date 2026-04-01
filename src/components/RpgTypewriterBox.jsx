import { useEffect, useMemo, useState } from "react";

function TypewriterText({ text, speed }) {
  const [cursor, setCursor] = useState(0);
  const typed = text.slice(0, cursor);

  useEffect(() => {
    const t = window.setInterval(() => {
      setCursor((c) => {
        const next = Math.min(text.length, c + 1);
        if (next >= text.length) window.clearInterval(t);
        return next;
      });
    }, Math.max(10, speed));
    return () => window.clearInterval(t);
  }, [speed, text.length]);

  return typed;
}

export function RpgTypewriterBox({
  title = "[ INTRO ]",
  lines = [],
  speed = 18,
  footerHint = "SCROLL TO EXPLORE",
}) {
  const fullText = useMemo(() => lines.join("\n"), [lines]);
  const typeKey = `${speed}:${fullText}`;

  return (
    <aside className="rpg-box" aria-label="Intro message">
      <div className="rpg-box-title">
        <span>{title}</span>
      </div>
      <div className="rpg-box-body">
        <div className="rpg-box-text" style={{ whiteSpace: "pre-line" }}>
          <TypewriterText key={typeKey} text={fullText} speed={speed} />
        </div>
        {footerHint ? (
          <div className="rpg-box-footer" aria-hidden="true">
            {footerHint}
          </div>
        ) : null}
      </div>
    </aside>
  );
}

