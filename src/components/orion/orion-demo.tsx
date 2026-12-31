"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Loader2 } from "lucide-react";
import {
  OrionFrame,
  OrionQuestion,
  OrionSources,
  type OrionSource,
} from "@/components/orion/orion-panel";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";

type Example = {
  question: string;
  /** As the console names each lookup while it runs. */
  steps: string[];
  answer: React.ReactNode;
  sources: OrionSource[];
};

const DRAFT = [
  { part: "Route", detail: "Lab results in over MLLP, out to the EHR" },
  { part: "Field map", detail: "Local test codes to LOINC" },
  { part: "Data rules", detail: "PID-3 and OBR-4 must be present" },
  { part: "Test cases", detail: "A final result, a correction, a missing ID" },
];

const EXAMPLES: Example[] = [
  {
    question: "Why did orders to the reference lab stop?",
    steps: ["Reading the routes", "Reading the dead letters"],
    answer: (
      <>
        <p>
          Deliveries began failing at <strong>09:14</strong>. The lab rejects{" "}
          <strong>OBR-4</strong>: the code sent is local to this site and is not
          in the lab&rsquo;s table.
        </p>
        <p>
          <strong>212 messages</strong> were rejected and set aside. None is
          lost. Map the code, then send them again.
        </p>
      </>
    ),
    sources: [
      { screen: "Routes", detail: "orders-to-reference-lab" },
      { screen: "Dead letters", detail: "212 since 09:14" },
    ],
  },
  {
    question: "What breaks if I change PID-3?",
    steps: ["Tracing the impact"],
    answer: (
      <>
        <p>
          <strong>Four interfaces use PID-3:</strong> ADT to lab, ADT to
          radiology, results to the EHR, and charges.
        </p>
        <p>
          Two more sit downstream. Rehearse the change on recorded traffic
          first.
        </p>
      </>
    ),
    sources: [
      { screen: "Interfaces", detail: "4 use the field, 2 downstream" },
    ],
  },
  {
    question: "Build a feed from our lab to the EHR.",
    steps: ["Reading the routes", "Preparing a proposal"],
    answer: (
      <>
        <p>Here is a draft to review.</p>
        <dl className="divide-y divide-white/[0.07] rounded-xl border border-white/10">
          {DRAFT.map((d) => (
            <div key={d.part} className="px-3.5 py-2.5 sm:flex sm:gap-3">
              <dt className="shrink-0 text-sm font-medium text-ink sm:w-24">
                {d.part}
              </dt>
              <dd className="text-sm text-ink-secondary">{d.detail}</dd>
            </div>
          ))}
        </dl>
        <p>
          <strong>Draft.</strong> A second person approves the map after a
          shadow run.
        </p>
      </>
    ),
    sources: [{ screen: "Routes", detail: "The routes you have today" }],
  },
];

const STEP_MS = 950;
const SOURCES_MS = 650;

/**
 * Three questions, each played as Orion works: its steps, the whole answer,
 * then the sources. The server renders the first one finished; it plays once
 * when it scrolls into view. Under reduced motion every answer is immediate.
 */
export function OrionDemo() {
  const reduced = usePrefersReducedMotion();
  const [active, setActive] = useState(0);
  /** Steps finished; steps.length shows the answer, one more the sources. */
  const [at, setAt] = useState(EXAMPLES[0].steps.length + 1);
  const panelRef = useRef<HTMLDivElement>(null);
  const touched = useRef(false);

  const example = EXAMPLES[active];
  const done = example.steps.length;
  const stage = reduced ? done + 1 : at;
  const answered = stage >= done;
  const finished = stage > done;

  useEffect(() => {
    if (finished) return;
    const timer = setTimeout(
      () => setAt((v) => v + 1),
      answered ? SOURCES_MS : STEP_MS,
    );
    return () => clearTimeout(timer);
  }, [answered, finished, at, active]);

  useEffect(() => {
    const el = panelRef.current;
    if (!el || reduced) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        if (!touched.current) setAt(0);
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [reduced]);

  function ask(i: number) {
    touched.current = true;
    setActive(i);
    setAt(0);
  }

  return (
    <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-14">
      <div role="group" aria-label="Questions to ask Orion">
        {EXAMPLES.map((e, i) => (
          <button
            key={e.question}
            type="button"
            aria-pressed={i === active}
            aria-controls="orion-answer"
            onClick={() => ask(i)}
            className={`block w-full border-b border-hairline py-4 text-left text-[1.25rem] leading-[1.15] font-semibold tracking-[-0.03em] text-balance transition-colors duration-150 last:border-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent lg:py-7 lg:text-[1.875rem] ${
              i === active ? "text-ink" : "text-[#7a7a7a] hover:text-ink"
            }`}
          >
            {e.question}
          </button>
        ))}
      </div>

      <div ref={panelRef}>
        <OrionFrame>
          <div
            id="orion-answer"
            aria-live="polite"
            className="min-h-[34rem] space-y-5 p-5 sm:min-h-[29rem] sm:p-7"
          >
            <OrionQuestion>{example.question}</OrionQuestion>

            <ul className="space-y-2">
              {example.steps.map((step, i) =>
                i > stage ? null : (
                  <li
                    key={step}
                    className="flex items-center gap-2 text-sm text-ink-label"
                  >
                    {i < stage ? (
                      <Check className="size-3.5 text-ok" aria-hidden />
                    ) : (
                      <Loader2
                        className="size-3.5 animate-spin text-accent"
                        aria-hidden
                      />
                    )}
                    {step}
                  </li>
                ),
              )}
            </ul>

            {answered && (
              <div
                className={`space-y-3.5 text-base leading-relaxed text-ink-secondary sm:text-[17px] [&_strong]:font-semibold [&_strong]:text-ink ${
                  reduced ? "" : "animate-fade-up"
                }`}
              >
                {example.answer}
              </div>
            )}

            {finished && (
              <div className={reduced ? "" : "animate-fade-up"}>
                <OrionSources sources={example.sources} />
              </div>
            )}
          </div>
        </OrionFrame>
      </div>
    </div>
  );
}
