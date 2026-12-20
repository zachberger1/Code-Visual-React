"use client";

import { useEffect, useMemo, useState } from "react";
import { CheckCircle2 } from "lucide-react";

type Token = [string, string];

const K = "text-sky-400"; // keyword
const F = "text-blue-300"; // function / property
const S = "text-emerald-300"; // string
const P = "text-slate-400"; // punctuation
const C = "text-slate-500 italic"; // comment
const T = "text-indigo-300"; // plain identifiers

const LINES: Token[][] = [
  [["// your next big launch", C]],
  [["const ", K], ["site", T], [" = ", P], ["await ", K], ["codeVisual", T], [".", P], ["build", F], ["({", P]],
  [["  type", F], [": ", P], ['"website"', S], [",", P]],
  [["  design", F], [": ", P], ['"modern"', S], [",", P]],
  [["  devices", F], [": [", P], ['"phone"', S], [", ", P], ['"tablet"', S], [", ", P], ['"desktop"', S], ["],", P]],
  [["  speed", F], [": ", P], ['"lightning"', S], [",", P]],
  [["  seo", F], [": ", P], ["true", K], [",", P]],
  [["});", P]],
  [],
  [["site", T], [".", P], ["launch", F], ["();", P], [" // 🚀", C]],
];

export default function CodeWindow() {
  const total = useMemo(() => LINES.reduce((n, l) => n + l.reduce((m, [t]) => m + t.length, 0) + 1, 0), []);
  const [shown, setShown] = useState(0);
  const done = shown >= total;

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(total);
      return;
    }
    const id = window.setTimeout(
      () => setShown((s) => (s >= total ? 0 : s + 1)),
      shown >= total ? 4500 : shown === 0 ? 700 : 22 + Math.random() * 30
    );
    return () => window.clearTimeout(id);
  }, [shown, total]);

  let remaining = shown;
  let cursorPlaced = false;

  return (
    <div className="glass relative overflow-hidden rounded-2xl shadow-2xl shadow-blue-950/60">
      <div className="flex items-center gap-2 border-b border-blue-300/10 px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
        <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
        <span className="h-3 w-3 rounded-full bg-[#28c840]" />
        <span className="ml-3 rounded-md bg-white/5 px-2.5 py-0.5 font-mono text-xs text-blue-200/70">launch.ts</span>
      </div>
      <pre className="min-h-[300px] overflow-hidden px-5 py-4 font-mono text-[13px] leading-6 sm:text-sm">
        {LINES.map((line, i) => {
          const visible = remaining > 0;
          const out = line.map(([text, cls], j) => {
            const slice = text.slice(0, Math.max(0, remaining));
            remaining -= text.length;
            return slice ? (
              <span key={j} className={cls}>
                {slice}
              </span>
            ) : null;
          });
          remaining -= 1;
          const showCursor = !cursorPlaced && (remaining < 0 || (i === LINES.length - 1 && visible));
          if (showCursor) cursorPlaced = true;
          return (
            <div key={i} className="flex">
              <span className="mr-4 w-5 select-none text-right text-slate-600">{i + 1}</span>
              <span>
                {visible ? out : null}
                {showCursor && <span className="animate-blink ml-px inline-block h-4 w-[2px] translate-y-[3px] bg-sky-300" />}
              </span>
            </div>
          );
        })}
      </pre>
      <div className="flex items-center gap-2 border-t border-blue-300/10 bg-black/20 px-5 py-3 font-mono text-xs">
        {done ? (
          <span className="flex items-center gap-2 text-emerald-300">
            <CheckCircle2 className="h-4 w-4" /> Deployed to yourbusiness.com
          </span>
        ) : (
          <span className="flex items-center gap-2 text-blue-200/60">
            <span className="h-2 w-2 animate-pulse rounded-full bg-sky-400" /> Building…
          </span>
        )}
      </div>
    </div>
  );
}
