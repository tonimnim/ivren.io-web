import { ChevronRight, ShieldCheck, Sparkles } from "lucide-react";

/*
 * Orion's panel as the console draws it (console/src/app/orion/panel.tsx in
 * the product): the question, the steps, the answer, and "Rests on N sources".
 * Everything shown in it on this site is made up and says so.
 */

export type OrionSource = { screen: string; detail: string };

export function OrionFrame({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`overflow-hidden rounded-2xl border border-white/[0.16] bg-paper ${className}`}
    >
      <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-3">
        <p className="flex items-center gap-2 text-sm font-semibold text-ink">
          <Sparkles className="size-4 text-accent" aria-hidden />
          Orion
        </p>
        <p className="text-xs text-ink-label">Example with made-up data</p>
      </div>
      {children}
    </div>
  );
}

export function OrionQuestion({ children }: { children: React.ReactNode }) {
  return (
    <p className="ml-auto w-fit max-w-[88%] rounded-2xl rounded-br-md bg-surface-2 px-4 py-2.5 text-[15px] leading-snug text-ink">
      {children}
    </p>
  );
}

export function RestsOn({ count }: { count: number }) {
  return (
    <p className="flex items-center gap-1.5 text-xs font-medium text-ink-secondary">
      <ShieldCheck className="size-3.5 text-ok" aria-hidden />
      Rests on {count} {count === 1 ? "source" : "sources"}
    </p>
  );
}

export function OrionSources({ sources }: { sources: OrionSource[] }) {
  return (
    <div>
      <RestsOn count={sources.length} />
      <ul className="mt-2.5 divide-y divide-white/[0.07] rounded-xl border border-white/10">
        {sources.map((s) => (
          <li
            key={s.screen}
            className="flex items-center gap-3 px-3.5 py-2.5 text-sm"
          >
            <span className="shrink-0 font-medium text-ink">{s.screen}</span>
            <span className="min-w-0 flex-1 text-ink-secondary">
              {s.detail}
            </span>
            <ChevronRight
              className="size-3.5 shrink-0 text-ink-label"
              aria-hidden
            />
          </li>
        ))}
      </ul>
    </div>
  );
}
