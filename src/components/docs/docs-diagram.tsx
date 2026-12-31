import type { ReactNode } from "react";

function Box({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="rounded-lg border border-hairline bg-surface px-3.5 py-3">
      <div className="text-[13px] font-semibold text-ink">{title}</div>
      <div className="mt-0.5 text-xs leading-[1.45] text-ink-secondary">
        {children}
      </div>
    </div>
  );
}

/** Points right between columns, and down once they stack. */
function Arrow() {
  return (
    <svg
      viewBox="0 0 28 10"
      className="mx-auto w-7 shrink-0 rotate-90 text-ink-label max-sm:my-2.5 sm:rotate-0"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      aria-hidden
    >
      <path d="M0 5h26M22 1l4 4-4 4" />
    </svg>
  );
}

/** Where Ivren runs and what it talks to. */
export function DocsDiagram() {
  return (
    <figure className="mt-9 mb-2">
      <div className="flex flex-col sm:flex-row sm:items-center sm:gap-2">
        <div className="sm:flex-1">
          <Box title="Your systems">Send messages in</Box>
        </div>
        <Arrow />
        <div className="space-y-2.5 rounded-xl border border-hairline p-3 sm:flex-[1.45]">
          <div className="px-0.5 text-xs text-ink-secondary">Your machine</div>
          <Box title="Engine">Routes, queues, dead letters</Box>
          <Box title="Record">Message archive and audit trail</Box>
          <Box title="Console">Served on 127.0.0.1 only</Box>
        </div>
        <Arrow />
        <div className="sm:flex-1">
          <Box title="Approved targets">Named and pinned before use</Box>
        </div>
      </div>
      <figcaption className="mt-4 text-[13px] leading-relaxed text-ink-label">
        Ivren connects to ivren.io only to activate online, to check its licence about once a week, and when you use Orion. It never sends us messages or patient data.
      </figcaption>
    </figure>
  );
}
