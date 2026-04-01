import { useEffect, useMemo, useState } from "react";

export function TypewriterText({ text, speed = 18, className = "" }) {
  const safeText = useMemo(() => text ?? "", [text]);
  const [cursor, setCursor] = useState(0);
  const typed = safeText.slice(0, cursor);

  useEffect(() => {
    const t = window.setInterval(() => {
      setCursor((c) => {
        const next = Math.min(safeText.length, c + 1);
        if (next >= safeText.length) window.clearInterval(t);
        return next;
      });
    }, Math.max(10, speed));
    return () => window.clearInterval(t);
  }, [safeText.length, speed]);

  return (
    <div className={className} style={{ whiteSpace: "pre-line" }}>
      {typed}
    </div>
  );
}

