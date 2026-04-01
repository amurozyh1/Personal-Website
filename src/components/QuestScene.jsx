import { useEffect, useMemo, useRef, useState } from "react";
import { hotspotPercents, projects } from "../content/projects.js";
import { PixelCharacter } from "./PixelCharacter.jsx";
import { QuestDialog } from "./QuestDialog.jsx";

function clamp(n, min, max) {
  return Math.max(min, Math.min(max, n));
}

function percentToPx(sceneWidth, percent) {
  return (sceneWidth * percent) / 100;
}

export function QuestScene() {
  const sceneRef = useRef(null);
  const [sceneWidth, setSceneWidth] = useState(900);

  const [current, setCurrent] = useState(0);
  const [walking, setWalking] = useState(false);
  const [charX, setCharX] = useState(() => percentToPx(900, hotspotPercents[0]) - 20);
  const [facing, setFacing] = useState(1); // 1 right, -1 left
  const [dialogOpen, setDialogOpen] = useState(true);

  const currentRef = useRef(0);
  const walkingRef = useRef(false);

  useEffect(() => {
    currentRef.current = current;
    walkingRef.current = walking;
  }, [current, walking]);

  const hotspotsPx = useMemo(
    () => hotspotPercents.map((p) => percentToPx(sceneWidth, p)),
    [sceneWidth],
  );

  useEffect(() => {
    if (!sceneRef.current) return;
    const el = sceneRef.current;
    const ro = new ResizeObserver(() => {
      const w = el.getBoundingClientRect().width || 900;
      setSceneWidth(w);
      if (!walkingRef.current) {
        const idx = currentRef.current;
        setCharX(percentToPx(w, hotspotPercents[idx]) - 20);
      }
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  function goTo(idx) {
    if (walking) return;
    const next = ((idx % projects.length) + projects.length) % projects.length;
    setDialogOpen(false);
    setCurrent(next);
    const target = hotspotsPx[next] - 20;
    const cur = charX;
    setFacing(target < cur ? -1 : 1);
    setWalking(true);
    setCharX(target);
    window.setTimeout(() => {
      setWalking(false);
      setFacing(1);
      setDialogOpen(true);
    }, 520);
  }

  function next() {
    goTo(current + 1);
  }
  function prev() {
    goTo(current - 1);
  }

  const project = projects[current];

  // Dialog positioning (prefer right, flip near edge)
  const dlgW = Math.min(340, sceneWidth * 0.9);
  let dlgLeft = hotspotsPx[current] + 20;
  if (dlgLeft + dlgW > sceneWidth - 10) dlgLeft = hotspotsPx[current] - dlgW - 20;
  dlgLeft = clamp(dlgLeft, 8, sceneWidth - dlgW - 8);

  return (
    <div className="quest-scene" ref={sceneRef} aria-label="Quest scene">
      <div className="quest-sky" />
      <div className="quest-sun" aria-hidden="true" />

      <div className="quest-mountains" aria-hidden="true">
        <div className="quest-mtn quest-mtn1" />
        <div className="quest-mtn quest-mtn2" />
        <div className="quest-mtn quest-mtn3" />
        <div className="quest-mtn quest-mtn4" />
      </div>

      <div className="quest-clouds" aria-hidden="true">
        <div className="quest-cloud c1">
          <div className="qcb q1" />
          <div className="qcb q2" />
          <div className="qcb q3" />
          <div className="qcb q4" />
        </div>
        <div className="quest-cloud c2">
          <div className="qcb q1" />
          <div className="qcb q2" />
          <div className="qcb q3" />
          <div className="qcb q4" />
        </div>
        <div className="quest-cloud c3">
          <div className="qcb q1" />
          <div className="qcb q2" />
          <div className="qcb q3" />
          <div className="qcb q4" />
        </div>
        <div className="quest-cloud c4">
          <div className="qcb q1" />
          <div className="qcb q2" />
          <div className="qcb q3" />
          <div className="qcb q4" />
        </div>
      </div>

      <div className="quest-ground quest-ground-far" />
      <div className="quest-ground quest-ground-mid" />
      <div className="quest-ground quest-ground-near" />

      {projects.map((p, i) => (
        <button
          key={p.name}
          type="button"
          className="quest-hotspot"
          style={{ left: `${hotspotPercents[i]}%` }}
          onClick={() => goTo(i)}
          aria-label={`Open ${p.name}`}
        >
          <div className="quest-sign">{p.sign}</div>
          <div className="quest-pole" />
          <div className="quest-base" />
        </button>
      ))}

      <div
        className={`quest-character${walking ? " walking" : ""}`}
        style={{
          left: `${charX}px`,
          transform: `scaleX(${facing})`,
        }}
        onClick={() => setDialogOpen((o) => !o)}
        role="button"
        tabIndex={0}
        aria-label="Character"
        onKeyDown={(e) => {
          if (e.key === "Enter") setDialogOpen((o) => !o);
        }}
      >
        <PixelCharacter badge="DEV" />
      </div>

      <QuestDialog
        project={project}
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        style={{ left: `${dlgLeft}px`, width: `${dlgW}px` }}
      />

      <div className="quest-nav left">
        <button type="button" className="quest-nav-btn" onClick={prev} aria-label="Previous quest">
          ◀
        </button>
      </div>
      <div className="quest-nav right">
        <button type="button" className="quest-nav-btn" onClick={next} aria-label="Next quest">
          ▶
        </button>
      </div>

      <div className="quest-dots" aria-label="Quest dots">
        {projects.map((_, i) => (
          <button
            key={i}
            type="button"
            className={`quest-dot${i === current ? " active" : ""}`}
            onClick={() => goTo(i)}
            aria-label={`Go to quest ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}

