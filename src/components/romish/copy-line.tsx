"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";

type CopyLineProps = {
  label: string;
  value: string;
  note?: string;
  href?: string;
  kind?: "copy" | "link";
  index?: string;
};

export function CopyLine({ label, value, note, href, kind, index }: CopyLineProps) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard unavailable, ignore */
    }
  };

  return (
    <div className="group flex flex-col gap-1 border-b border-line-soft py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
      <div className="flex items-baseline gap-3">
        {index && <span className="font-mono text-[10px] text-accent">{index}</span>}
        <div>
          <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">{label}</div>
          <div className="mt-1 font-mono text-[13px] tracking-[0.02em] text-fg sm:text-sm">
            {value}
          </div>
          {note && <div className="mt-1 text-[12px] text-muted">{note}</div>}
        </div>
      </div>

      <div className="flex items-center gap-2 sm:justify-end">
        {kind === "link" && href && (
          <a
            href={href}
            target="_blank"
            rel="noreferrer noopener"
            aria-label={`Open ${label}`}
            className="flex items-center gap-1.5 border border-line px-3 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-fg/80 transition-colors hover:border-accent hover:text-accent"
          >
            Open
            <ArrowUpRight className="h-3 w-3" strokeWidth={1.5} />
          </a>
        )}
        {kind !== "link" && (
          <button
            type="button"
            onClick={copy}
            aria-live="polite"
            className="flex items-center gap-1.5 border border-line px-3 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-fg/80 transition-colors hover:border-accent hover:text-accent"
          >
            {copied ? (
              <>
                <Check className="h-3 w-3 text-accent" strokeWidth={1.5} />
                Copied
              </>
            ) : (
              <>
                <Copy className="h-3 w-3" strokeWidth={1.5} />
                Copy
              </>
            )}
          </button>
        )}
        {kind === "both" && href && null}
      </div>
    </div>
  );
}
