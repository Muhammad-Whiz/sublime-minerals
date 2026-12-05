"use client";

import { MARQUEE_ITEMS } from "./data";

export function Marquee() {
  const row = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];
  return (
    <div
      aria-hidden="true"
      className="overflow-hidden border-y border-line bg-surface py-3"
    >
      <div className="marquee-track">
        {[0, 1].map((half) => (
          <div key={half} className="flex shrink-0 items-center">
            {row.map((item, i) => (
              <span
                key={`${half}-${i}`}
                className="flex items-center whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.22em] text-fg/60"
              >
                <span className="px-5">{item}</span>
                <span className="text-accent">&#9670;</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
