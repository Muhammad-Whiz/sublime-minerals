import { SOURCES } from "./data";

const SOURCE_LIST = [
  { label: "Instagram", url: SOURCES.instagram, handle: "@romishsaleem19" },
  { label: "TikTok", url: SOURCES.tiktok, handle: "@romishsaleem19" },
  { label: "Facebook", url: SOURCES.facebook, handle: "romish.saleem.1" },
  { label: "LinkedIn", url: SOURCES.linkedin, handle: "romish-saleem-73b877155" },
  { label: "Bukhari Enterprises", url: SOURCES.bukhariSite, handle: "bukharienterprises.com" },
  { label: "Sublime Minerals page", url: SOURCES.sublimeFacebook, handle: "facebook.com/sublimegc" },
];

export function Footer() {
  return (
    <footer className="border-t border-line bg-surface px-5 pb-10 pt-16 sm:px-8">
      <div className="mx-auto w-full max-w-[88rem]">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <div className="font-sans text-2xl font-extrabold uppercase tracking-[-0.01em]">
              Romish Saleem
            </div>
            <div className="mt-2 font-serif text-lg italic text-accent">
              Minerals, trade and public service. On the record.
            </div>
            <p className="mt-6 max-w-xl text-[13px] leading-relaxed text-fg/60">
              This page is compiled from public sources only: verified social profiles, company
              pages and public posts. Figures are quoted as published by their owners. No personal
              contact details are shown beyond what the owners published themselves.
            </p>
          </div>

          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
              Source register
            </div>
            <ul className="mt-4 space-y-2.5">
              {SOURCE_LIST.map((s) => (
                <li key={s.label} className="flex items-baseline justify-between gap-4 text-[12px]">
                  <span className="font-mono uppercase tracking-[0.12em] text-fg/70">{s.label}</span>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="u-sweep font-mono text-[11px] text-accent"
                  >
                    {s.handle}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-line pt-6 font-mono text-[10px] uppercase tracking-[0.18em] text-fg/50 sm:flex-row sm:items-center sm:justify-between">
          <span>&copy;{new Date().getFullYear()} Romish Saleem register</span>
          <span>Abbottabad, Khyber Pakhtunkhwa, Pakistan</span>
          <span>Built dark and light, nothing fancy</span>
        </div>
      </div>
    </footer>
  );
}
