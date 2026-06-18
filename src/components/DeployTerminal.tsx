import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";

type Line = { kind: "prompt" | "cmd" | "out" | "ok" | "url"; text: string; nl?: boolean };

const SEQ: Line[] = [
  { kind: "prompt", text: "$ " },
  { kind: "cmd", text: "python schedule.py --orders 1042 --source oracle_live", nl: true },
  { kind: "out", text: "  solving CP-SAT model... 3 shifts, 12 machines", nl: true },
  { kind: "ok", text: "  ✓ feasible plan found  · 1,042 WIP orders scheduled", nl: true },
  { kind: "prompt", text: "$ " },
  { kind: "cmd", text: "uvicorn main:app --host 0.0.0.0 --port 8000 &", nl: true },
  { kind: "out", text: "  starting FastAPI microservice...", nl: true },
  { kind: "ok", text: "  ✓ deployed 24/7 on Windows Server", nl: true },
  { kind: "out", text: "  risk classifier  →  ", nl: false },
  { kind: "url", text: "Safe · At-Risk · Breach", nl: true },
  { kind: "ok", text: "  serving live Oracle data · 0 downtime", nl: true },
];

const COLOR: Record<Line["kind"], string> = {
  prompt: "text-accent",
  cmd: "text-ink",
  out: "text-ink-faint",
  ok: "text-ok",
  url: "text-link",
};

type Rendered = { kind: Line["kind"]; text: string; done: boolean; nl?: boolean };

export default function DeployTerminal() {
  const reduce = useReducedMotion();
  const [rendered, setRendered] = useState<Rendered[]>([]);
  const timer = useRef<number>();

  useEffect(() => {
    if (reduce) {
      setRendered(SEQ.map((l) => ({ ...l, done: true })));
      return;
    }
    let li = 0;
    let ci = 0;
    const out: Rendered[] = [];

    function tick() {
      if (li >= SEQ.length) return;
      const step = SEQ[li];
      if (ci === 0) out.push({ kind: step.kind, text: "", done: false, nl: step.nl });
      out[out.length - 1].text = step.text.slice(0, ci + 1);
      setRendered([...out]);
      ci++;
      if (ci >= step.text.length) {
        out[out.length - 1].done = true;
        li++;
        ci = 0;
        const pause = step.kind === "out" || step.kind === "ok" ? 160 : 60;
        timer.current = window.setTimeout(tick, pause);
      } else {
        const speed = step.kind === "cmd" ? 30 : 10;
        timer.current = window.setTimeout(tick, speed);
      }
    }
    timer.current = window.setTimeout(tick, 500);
    return () => window.clearTimeout(timer.current);
  }, [reduce]);

  const allDone = rendered.length === SEQ.length && rendered.every((r) => r.done);

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-surface shadow-[0_30px_80px_rgba(0,0,0,0.5)]">
      <div className="flex items-center gap-2 border-b border-border bg-[#11161F] px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-[#FF5F56]" />
        <span className="h-3 w-3 rounded-full bg-[#FFBD2E]" />
        <span className="h-3 w-3 rounded-full bg-[#27C93F]" />
        <span className="ml-2 font-mono text-xs text-ink-faint">
          harish@portfolio ~ deploy
        </span>
      </div>
      <div className="min-h-[300px] whitespace-pre-wrap p-6 font-mono text-[13.5px] leading-[1.9]">
        {rendered.map((r, i) => (
          <span key={i} className={COLOR[r.kind]}>
            {r.text}
            {r.nl && r.done ? "\n" : ""}
          </span>
        ))}
        {!reduce && (
          <span
            className="inline-block h-4 w-2 translate-y-[3px] bg-accent"
            style={{ animation: allDone ? "blink 1s steps(1) infinite" : "none" }}
            aria-hidden
          />
        )}
      </div>
      <style>{`@keyframes blink{50%{opacity:0}}`}</style>
    </div>
  );
}
