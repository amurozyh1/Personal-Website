import { useEffect, useMemo, useState } from "react";

function clamp(n, min, max) {
  return Math.max(min, Math.min(max, n));
}

export function ScrollProgressHud() {
  const sections = useMemo(
    () => [
      { id: "home", label: "HOME" },
      { id: "about", label: "ABOUT" },
      { id: "skills", label: "SKILLS" },
      { id: "interests", label: "INTERESTS" },
      { id: "projects", label: "QUESTS" },
      { id: "contact", label: "CONTACT" },
    ],
    [],
  );

  const [percent, setPercent] = useState(0);
  const [area, setArea] = useState("HOME");

  useEffect(() => {
    let raf = 0;

    function compute() {
      const doc = document.documentElement;
      const max = Math.max(1, doc.scrollHeight - window.innerHeight);
      const p = (window.scrollY / max) * 100;
      setPercent(clamp(p, 0, 100));

      const probeY = window.scrollY + 120;
      let current = sections[0]?.label ?? "HOME";
      for (const s of sections) {
        const el = document.getElementById(s.id);
        if (!el) continue;
        if (el.offsetTop <= probeY) current = s.label;
      }
      setArea(current);
    }

    function onScrollOrResize() {
      if (raf) return;
      raf = window.requestAnimationFrame(() => {
        raf = 0;
        compute();
      });
    }

    compute();
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize);
    return () => {
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, [sections]);

  return (
    <div className="scroll-hud" aria-label="Quest progress">
      <div className="scroll-hud-title">QUEST PROGRESS</div>
      <div className="scroll-hud-row">
        <div className="scroll-hud-bar" aria-hidden="true">
          <div className="scroll-hud-fill" style={{ width: `${percent}%` }} />
        </div>
        <div className="scroll-hud-val" aria-hidden="true">
          {Math.round(percent)}%
        </div>
      </div>
      <div className="scroll-hud-area" aria-hidden="true">
        AREA: {area}
      </div>
    </div>
  );
}

