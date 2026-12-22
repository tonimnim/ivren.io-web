"use client";

import { useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";

// What the commands print, from cli/cmd/ivren shadow.go, run.go and gate.go.
// The shadow run compares against the incumbent's written output; it
// delivers nothing.
const SCRIPT = `$ ivren shadow -route adt-to-billing.json -input adt-two-weeks/ \\
    -reference billing=mirth-billing-out/ -signing-key cutover.key \\
    -o adt-to-billing.shadow.json
route            adt-to-billing
offered          16940
captured         16940 outbound(s) across 16940 consistent, 0 mismatched pair(s)
unpaired         0 capture(s), 0 reference(s)
divergences      0
ivren shadow: signed divergence report written to adt-to-billing.shadow.json

$ ivren run mirth-billing-out/ ivren-billing-out/ -report-v2 billing.report.json
$ ivren gate billing.report.json -policy cutover.policy.json
IVREN GATE PASS
  policy: cutover@1 sha256:9f2c…
$ echo $?
0`;

const TYPE_MS = 18;
const HOLD_MS = 6000;

export function TerminalPanel() {
  const [text, setText] = useState("");
  const [playing, setPlaying] = useState(true);
  const reduced = usePrefersReducedMotion();
  const indexRef = useRef(0);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (reduced || !playing) return;

    function tick() {
      indexRef.current += 1;
      setText(SCRIPT.slice(0, indexRef.current));

      if (indexRef.current >= SCRIPT.length) {
        timeoutRef.current = setTimeout(() => {
          indexRef.current = 0;
          setText("");
        }, HOLD_MS);
        return;
      }
      timeoutRef.current = setTimeout(tick, TYPE_MS);
    }

    timeoutRef.current = setTimeout(tick, TYPE_MS);
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [playing, reduced]);

  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-terminal-bg">
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
        </div>
        {!reduced && (
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            className="rounded px-2 py-1 font-mono text-[11px] text-terminal-ink/60 hover:text-terminal-ink"
          >
            {playing ? "pause" : "play"}
          </button>
        )}
      </div>
      <pre className="min-h-[280px] overflow-x-auto whitespace-pre-wrap px-5 py-5 font-mono text-[13px] leading-relaxed text-terminal-ink">
        {reduced ? SCRIPT : text}
        {!reduced && <span className="animate-pulse text-accent">▍</span>}
      </pre>
    </div>
  );
}
