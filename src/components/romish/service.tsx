import { SERVICE_ROWS, SOURCES } from "./data";
import { Reveal } from "./reveal";

export function Service() {
  return (
    <section id="service" className="border-t border-line bg-surface px-5 py-24 sm:px-8">
      <div className="mx-auto w-full max-w-[88rem]">
        <Reveal>
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
            S.03 · Public service
          </p>
          <h2 className="mt-6 max-w-4xl font-sans text-4xl font-extrabold leading-[1.05] tracking-[-0.01em] sm:text-5xl lg:text-6xl">
            Welfare,{" "}
            <span className="font-serif font-normal italic text-accent">kept on the record.</span>
          </h2>
          <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-fg/70 sm:text-base">
            Her public service record spans party work in the district and welfare engagement with
            the organisations listed here.
          </p>
        </Reveal>

        <div className="mt-16 border-t border-line">
          {SERVICE_ROWS.map((r) => (
            <Reveal key={r.index}>
              <div className="group grid gap-4 border-b border-line py-8 sm:grid-cols-[72px_1fr_1fr] sm:items-baseline">
                <span className="font-serif text-4xl italic text-accent/80 tabular-nums transition-colors duration-300 group-hover:text-accent">
                  {r.index}
                </span>
                <div>
                  <h3 className="font-sans text-xl font-bold tracking-[-0.01em] sm:text-2xl">
                    {r.title}
                  </h3>
                  <div className="mt-2 font-mono text-[10px] uppercase tracking-[0.16em] text-accent">
                    {r.role}
                  </div>
                </div>
                <p className="text-[14px] leading-relaxed text-fg/65">{r.note}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120}>
          <p className="mt-10 max-w-3xl text-[15px] leading-relaxed text-fg/70">
            She also speaks on women empowerment and youth development. Public event posts record
            her addresses across District Abbottabad, including the joining ceremony in Danah
            Village and education and career events in the region.
          </p>
          <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
            Sources · public posts and event pages, including{" "}
            <a
              href={SOURCES.tiktok}
              target="_blank"
              rel="noreferrer noopener"
              className="u-sweep text-accent"
            >
              her TikTok feed
            </a>{" "}
            and district event coverage.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
