import { SOURCES, VENTURES } from "./data";
import { Reveal } from "./reveal";
import { CopyLine } from "./copy-line";

export function Ventures() {
  return (
    <section id="ventures" className="border-t border-line px-5 py-24 sm:px-8">
      <div className="mx-auto w-full max-w-[88rem]">
        <Reveal>
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
            S.02 · Ventures
          </p>
          <h2 className="mt-6 max-w-4xl font-sans text-4xl font-extrabold leading-[1.05] tracking-[-0.01em] sm:text-5xl lg:text-6xl">
            Three houses,{" "}
            <span className="font-serif font-normal italic text-accent">separately held.</span>
          </h2>
          <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-fg/70 sm:text-base">
            Each venture is its own entry, kept apart, with its own register and its own source.
          </p>
        </Reveal>

        <div className="mt-20 space-y-28">
          {VENTURES.map((v) => (
            <article key={v.index} className="grid gap-10 lg:grid-cols-[280px_1fr] lg:gap-14">
              {/* Left register column */}
              <Reveal>
                <div className="lg:sticky lg:top-28">
                  <div className="font-serif text-6xl italic text-accent/90 tabular-nums">
                    {v.index}
                  </div>
                  <div className="mt-1 font-mono text-[9px] uppercase tracking-[0.2em] text-muted">
                    || 03
                  </div>
                  <h3 className="mt-6 font-sans text-2xl font-extrabold uppercase tracking-[-0.01em] sm:text-3xl">
                    {v.name}
                  </h3>
                  <div className="mt-4 space-y-1 font-mono text-[11px] uppercase tracking-[0.14em]">
                    <div className="text-accent">{v.role}</div>
                    <div className="text-muted">{v.since}</div>
                  </div>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {v.tags.map((t) => (
                      <span
                        key={t}
                        className="border border-line px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.16em] text-fg/70"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>

              {/* Right content column */}
              <div>
                <Reveal delay={100}>
                  <p className="font-serif text-xl italic text-fg/85 sm:text-2xl">{v.line}</p>
                  <p className="mt-6 max-w-3xl text-[15px] leading-relaxed text-fg/75 sm:text-base">
                    {v.body}
                  </p>
                  <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                    {v.sourceNote}
                  </p>
                </Reveal>

                {/* Company reported stats (Bukhari) */}
                {"companyStats" in v && v.companyStats && (
                  <Reveal delay={160}>
                    <div className="mt-10 grid grid-cols-2 border border-line bg-card sm:grid-cols-4">
                      {v.companyStats.map((s, i) => (
                        <div
                          key={s.label}
                          className={`px-5 py-5 ${i % 2 === 1 ? "border-l border-line" : ""} ${
                            i >= 2 ? "border-t border-line sm:border-t-0" : ""
                          } ${i >= 1 ? "sm:border-l" : ""} border-line`}
                        >
                          <div className="font-serif text-3xl italic text-accent tabular-nums">
                            {s.value}
                          </div>
                          <div className="mt-2 font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
                            {s.label}
                          </div>
                        </div>
                      ))}
                    </div>
                    <p className="mt-2 font-mono text-[9px] uppercase tracking-[0.16em] text-fg/40">
                      Figures as reported by the company on its own site.
                    </p>
                  </Reveal>
                )}

                {/* Image register (Sublime) */}
                {"images" in v && v.images && (
                  <Reveal delay={160}>
                    <div className="mt-10 grid gap-4 sm:grid-cols-3">
                      {v.images.map((img) => (
                        <figure key={img.src} className="border border-line bg-card p-2.5">
                          <img
                            src={img.src}
                            alt={img.fig}
                            loading="lazy"
                            className="img-tone aspect-[4/5] w-full object-cover"
                          />
                          <figcaption className="mt-2.5 px-1 font-mono text-[9px] uppercase leading-relaxed tracking-[0.14em] text-muted">
                            {img.fig}
                          </figcaption>
                        </figure>
                      ))}
                    </div>
                    <p className="mt-2 font-mono text-[9px] uppercase tracking-[0.16em] text-fg/40">
                      Real mineral photography. No renders, no AI images.
                    </p>
                  </Reveal>
                )}

                {/* Lines */}
                <Reveal delay={200}>
                  <div className="mt-10">
                    {"publicLine" in v && v.publicLine && (
                      <CopyLine
                        index="L1"
                        label="Public company line"
                        value={v.publicLine}
                        note={v.publicLineNote}
                        kind="copy"
                      />
                    )}
                    {"site" in v && v.site && (
                      <CopyLine
                        index="L1"
                        label="Official site"
                        value={v.site.label}
                        href={v.site.url}
                        kind="link"
                      />
                    )}
                    {"email" in v && v.email && (
                      <CopyLine index="L2" label="Company mailbox" value={v.email} kind="copy" />
                    )}
                    {"phone" in v && v.phone && (
                      <CopyLine index="L3" label="Company line" value={v.phone} kind="copy" />
                    )}
                  </div>
                </Reveal>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
