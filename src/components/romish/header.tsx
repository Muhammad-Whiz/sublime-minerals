"use client";

import { useEffect, useState } from "react";
import { Clock } from "./clock";
import { ThemeToggle } from "./theme-toggle";

const NAV = [
  { label: "Profile", href: "#profile" },
  { label: "Ventures", href: "#ventures" },
  { label: "Service", href: "#service" },
  { label: "Connect", href: "#connect" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-[80] transition-colors duration-500 ${
        scrolled ? "border-b border-line bg-bg/90 backdrop-blur-md" : "border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex w-full max-w-[88rem] items-center justify-between gap-4 px-5 py-4 sm:px-8">
        <a href="#top" className="group flex items-baseline gap-2 whitespace-nowrap">
          <span className="font-mono text-[12px] font-medium uppercase tracking-[0.14em] text-fg">
            Romish Saleem
          </span>
          <span className="hidden font-mono text-[9px] uppercase tracking-[0.2em] text-accent sm:inline">
            /RS·26
          </span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-7 md:flex">
          {NAV.map((item, i) => (
            <a
              key={item.href}
              href={item.href}
              className="u-sweep font-mono text-[11px] uppercase tracking-[0.16em] text-fg/70 transition-colors hover:text-fg"
            >
              <span className="mr-1.5 text-[9px] text-accent">0{i + 1}</span>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <span className="hidden lg:inline">
            <Clock />
          </span>
          <ThemeToggle />
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="flex h-9 w-9 flex-col items-center justify-center gap-[5px] border border-line md:hidden"
          >
            <span
              className={`block h-px w-4 bg-fg transition-transform duration-300 ${
                open ? "translate-y-[3px] rotate-45" : ""
              }`}
            />
            <span
              className={`block h-px w-4 bg-fg transition-transform duration-300 ${
                open ? "-translate-y-[3px] -rotate-45" : ""
              }`}
            />
          </button>
        </div>
      </div>

      {open && (
        <nav
          aria-label="Mobile"
          className="border-t border-line bg-bg/95 backdrop-blur-md md:hidden"
        >
          {NAV.map((item, i) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="flex items-center justify-between border-b border-line-soft px-5 py-4 font-mono text-[12px] uppercase tracking-[0.16em] text-fg/80"
            >
              <span>{item.label}</span>
              <span className="text-[10px] text-accent">0{i + 1}</span>
            </a>
          ))}
          <div className="px-5 py-4">
            <Clock />
          </div>
        </nav>
      )}
    </header>
  );
}
