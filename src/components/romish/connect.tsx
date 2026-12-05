import { CONNECT_LINES } from "./data";
import { Reveal } from "./reveal";
import { CopyLine } from "./copy-line";

export function Connect() {
  return (
    <section id="connect" className="border-t border-line px-5 py-24 sm:px-8">
      <div className="mx-auto w-full max-w-[88rem]">
        <Reveal>
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
            S.04 · Connect
          </p>
          <h2 className="mt-6 max-w-4xl font-sans text-4xl font-extrabold leading-[1.05] tracking-[-0.01em] sm:text-5xl lg:text-6xl">
            Direct lines,{" "}
            <span className="font-serif font-normal italic text-accent">as published.</span>
          </h2>
          <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-fg/70 sm:text-base">
            Her personal WhatsApp number and personal email are not published anywhere public, so
            they are not listed here. Collaboration requests run through her Instagram DM, and the
            business lines below are the official published channels.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-x-16 lg:grid-cols-2">
          <div className="border-t border-line">
            {CONNECT_LINES.slice(0, 4).map((l, i) => (
              <CopyLine
                key={`${l.k}-${l.v}`}
                index={`0${i + 1}`}
                label={l.k}
                value={l.v}
                note={l.note}
                href={l.href}
                kind={l.type === "link" ? "link" : "copy"}
              />
            ))}
          </div>
          <div className="border-t border-line">
            {CONNECT_LINES.slice(4).map((l, i) => (
              <CopyLine
                key={`${l.k}-${l.v}`}
                index={`0${i + 5}`}
                label={l.k}
                value={l.v}
                note={l.note}
                href={l.href}
                kind={l.type === "link" ? "link" : "copy"}
              />
            ))}
            <div className="py-4">
              <p className="text-[13px] leading-relaxed text-fg/60">
                PR and collaboration enquiries: Instagram DM is the channel she lists herself, PR,
                collabs, DM.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
