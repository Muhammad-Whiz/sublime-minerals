import { ArrowDown } from "lucide-react";
import { PROFILE_STATS } from "./data";
import { Reveal } from "./reveal";

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden px-5 pb-16 pt-28 sm:px-8"
    >
      {/* Oversized watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-4vw] top-[8vh] select-none font-serif text-[34vw] leading-none text-fg/[0.045]"
      >
        RS
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[88rem]">
        <Reveal>
          <p className="flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[10px] uppercase tracking-[0.2em] text-muted sm:text-[11px]">
            <span>Abbottabad, PK</span>
            <span className="text-accent">||</span>
            <span>Entrepreneur and business leader</span>
            <span className="text-accent">||</span>
            <span>On the record</span>
          </p>
        </Reveal>

        <div className="mt-10 grid gap-12 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
          {/* Display name */}
          <div>
            <Reveal delay={80}>
              <h1 className="font-sans text-[15vw] font-extrabold uppercase leading-[0.92] tracking-[-0.02em] sm:text-[11vw] lg:text-[7.5rem]">
                <span className="block">Romish</span>
                <span className="block font-serif font-normal normal-case italic tracking-normal text-accent">
                  Saleem
                </span>
              </h1>
            </Reveal>

            <Reveal delay={180}>
              <p className="mt-8 max-w-2xl text-[15px] leading-relaxed text-fg/80 sm:text-base">
                Entrepreneur and business leader from Abbottabad, Khyber Pakhtunkhwa. She serves as
                Assistant Managing Director at Sublime Minerals, Chief Executive Officer at Bukhari
                Enterprises, and Founder and CEO of DOS Enterprises, Daughter of Soil.
              </p>
            </Reveal>

            <Reveal delay={260}>
              <div className="mt-8 flex flex-wrap items-center gap-3 font-mono text-[10px] uppercase tracking-[0.18em]">
                <a
                  href="#ventures"
                  className="u-sweep text-fg transition-colors hover:text-accent"
                >
                  Ventures, on the record
                </a>
                <span className="text-accent">&rarr;</span>
                <a
                  href="#connect"
                  className="u-sweep text-fg transition-colors hover:text-accent"
                >
                  Direct lines
                </a>
                <span className="text-accent">&rarr;</span>
              </div>
            </Reveal>
          </div>

          {/* Portrait register */}
          <Reveal delay={320} className="lg:justify-self-end">
            <figure className="w-full max-w-[340px]">
              <div className="relative border border-line bg-card p-3">
                <img
                  src="/assets/romish-avatar.jpg"
                  alt="Portrait of Romish Saleem, verified profile photograph"
                  width={340}
                  height={340}
                  className="img-tone aspect-square w-full object-cover"
                />
                <div className="mt-3 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.18em] text-muted">
                  <span>FIG. 00 · Portrait</span>
                  <span className="text-accent">Verified</span>
                </div>
              </div>
              <figcaption className="mt-3 text-[11px] leading-relaxed text-muted">
                Profile photograph, taken from her verified TikTok account, @romishsaleem19. Her
                Instagram gallery stays behind its login wall, so nothing was substituted.
              </figcaption>
            </figure>
          </Reveal>
        </div>

        {/* Verified reach */}
        <Reveal delay={380}>
          <div className="mt-16 grid grid-cols-2 border-t border-line md:grid-cols-4">
            {PROFILE_STATS.map((s, i) => (
              <div
                key={s.label}
                className={`border-line py-5 pr-4 md:pl-0 ${i !== 0 ? "md:border-l md:pl-6" : ""} ${
                  i % 2 === 1 ? "border-l pl-4 md:border-l" : ""
                }`}
              >
                <div className="font-serif text-3xl italic text-accent sm:text-4xl tabular-nums">
                  {s.value}
                </div>
                <div className="mt-2 font-mono text-[9px] uppercase tracking-[0.18em] text-muted">
                  {s.label}
                </div>
                <div className="mt-1 font-mono text-[9px] text-fg/40">{s.source}</div>
              </div>
            ))}
          </div>
        </Reveal>

        <div className="mt-10 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
          <ArrowDown className="h-3.5 w-3.5 animate-bounce text-accent" strokeWidth={1.5} />
          <span>Keep scrolling</span>
        </div>
      </div>
    </section>
  );
}
