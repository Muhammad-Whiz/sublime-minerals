import { PROFILE_FACTS } from "./data";
import { Reveal } from "./reveal";

export function Profile() {
  return (
    <section id="profile" className="border-t border-line px-5 py-24 sm:px-8">
      <div className="mx-auto w-full max-w-[88rem]">
        <Reveal>
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
            S.01 · The record
          </p>
          <h2 className="mt-6 max-w-4xl font-sans text-4xl font-extrabold leading-[1.05] tracking-[-0.01em] sm:text-5xl lg:text-6xl">
            Minerals, trade and public service,{" "}
            <span className="font-serif font-normal italic text-accent">one ledger.</span>
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-14 lg:grid-cols-[1.4fr_1fr]">
          <Reveal delay={120}>
            <div className="space-y-6 text-[15px] leading-relaxed text-fg/80 sm:text-base">
              <p>
                Romish Saleem works at the intersection of minerals, trade and public service.
                Since January 2024 she has served as Assistant Managing Director of Sublime
                Minerals, a phosphate mines and quarries company in Abbottabad, Pakistan. The same
                year she took charge as Chief Executive Officer of Bukhari Enterprises, a
                connectivity and trading company, and she is the Founder and CEO of her own
                venture, DOS Enterprises, Daughter of Soil.
              </p>
              <p>
                She serves as General Secretary of the PPP Women&apos;s Wing, District Abbottabad,
                and her public service record names welfare work with Hajira Hamza Foundation, The
                Orphanage and Abbottabad Sweet Home. Her studies cover Development Studies at
                COMSATS University Islamabad, and public profiles describe her as a Gold Medalist
                and MS Scholar.
              </p>
              <p className="border-l-2 border-accent pl-5 text-fg/70">
                Every statement on this page is drawn from public profiles, company pages and
                posts. Nothing invented, nothing padded.
              </p>
            </div>
          </Reveal>

          <Reveal delay={220}>
            <div className="border border-line bg-card">
              <div className="border-b border-line px-5 py-3 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                Register · Facts on file
              </div>
              <dl>
                {PROFILE_FACTS.map((f, i) => (
                  <div
                    key={f.k}
                    className={`grid grid-cols-[92px_1fr] gap-4 px-5 py-4 ${
                      i !== PROFILE_FACTS.length - 1 ? "border-b border-line-soft" : ""
                    }`}
                  >
                    <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent">
                      {f.k}
                    </dt>
                    <dd className="text-[13px] leading-relaxed text-fg/85">{f.v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
