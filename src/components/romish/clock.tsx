"use client";

import { useEffect, useState } from "react";

/* Abbottabad local time. Renders a stable placeholder until mounted. */
export function Clock() {
  const [time, setTime] = useState("--:--:--");

  useEffect(() => {
    const tick = () => {
      try {
        setTime(
          new Intl.DateTimeFormat("en-GB", {
            timeZone: "Asia/Karachi",
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
            hour12: false,
          }).format(new Date())
        );
      } catch {
        setTime("--:--:--");
      }
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-fg/60 tabular-nums">
      Abbottabad, PK {time}
    </span>
  );
}
