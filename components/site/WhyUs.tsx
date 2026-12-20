"use client";

import { useState } from "react";
import { Smartphone, Tablet, Monitor, MessageCircle, Search, ShieldCheck, Menu } from "lucide-react";
import Reveal, { useInView } from "./Reveal";
import { cn } from "@/lib/utils";

const DEVICES = [
  { label: "Phone", Icon: Smartphone, value: 22 },
  { label: "Tablet", Icon: Tablet, value: 55 },
  { label: "Desktop", Icon: Monitor, value: 100 },
];

function ResponsiveDemo() {
  const [size, setSize] = useState(100);
  const mode = size < 38 ? "phone" : size < 72 ? "tablet" : "desktop";
  const cols = mode === "phone" ? 1 : mode === "tablet" ? 2 : 3;

  return (
    <div className="flex h-full flex-col">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-display text-2xl font-semibold text-white">Looks perfect on every screen</h3>
          <p className="mt-1 text-blue-100/60">Drag the slider and watch the layout adapt. That&apos;s responsive design.</p>
        </div>
        <div className="flex gap-1 rounded-full border border-blue-300/15 bg-black/20 p-1">
          {DEVICES.map(({ label, Icon, value }) => (
            <button
              key={label}
              onClick={() => setSize(value)}
              aria-label={label}
              className={cn(
                "grid h-9 w-9 place-items-center rounded-full transition-all",
                (label.toLowerCase() === mode) ? "bg-blue-500 text-white shadow-lg shadow-blue-500/40" : "text-blue-200/60 hover:text-white"
              )}
            >
              <Icon className="h-4 w-4" />
            </button>
          ))}
        </div>
      </div>

      <input
        type="range"
        min={22}
        max={100}
        value={size}
        onChange={(e) => setSize(Number(e.target.value))}
        aria-label="Preview width"
        className="mt-6 w-full accent-sky-400"
      />

      <div className="mt-6 flex flex-1 items-start justify-center rounded-2xl bg-black/25 p-4 grid-bg">
        <div
          className="overflow-hidden rounded-xl border border-blue-300/20 bg-ink-900 shadow-2xl shadow-black/50 transition-[width] duration-500 ease-out"
          style={{ width: `${size}%` }}
        >
          <div className="flex items-center justify-between border-b border-blue-300/10 bg-ink-800/80 px-3 py-2">
            <div className="flex items-center gap-1.5">
              <span className="h-3 w-3 rounded bg-gradient-to-br from-sky-400 to-blue-600" />
              <span className="h-1.5 w-12 rounded-full bg-blue-100/30" />
            </div>
            {mode === "phone" ? (
              <Menu className="h-3.5 w-3.5 text-blue-100/60" />
            ) : (
              <div className="flex gap-2">
                {Array.from({ length: mode === "tablet" ? 3 : 5 }).map((_, i) => (
                  <span key={i} className="h-1.5 w-7 rounded-full bg-blue-100/20" />
                ))}
              </div>
            )}
          </div>
          <div className="p-4">
            <div className={cn("flex gap-4", mode === "phone" ? "flex-col" : "flex-row items-center")}>
              <div className="flex-1 space-y-2">
                <span className="block h-3 w-4/5 rounded-full bg-gradient-to-r from-sky-300 to-blue-500" />
                <span className="block h-3 w-3/5 rounded-full bg-gradient-to-r from-sky-300 to-blue-500" />
                <span className="block h-1.5 w-full rounded-full bg-blue-100/15" />
                <span className="block h-1.5 w-11/12 rounded-full bg-blue-100/15" />
                <span className="mt-2 inline-block h-5 w-20 rounded-full bg-blue-500" />
              </div>
              <div className={cn("rounded-lg bg-gradient-to-br from-blue-500/40 via-sky-400/20 to-indigo-500/40", mode === "phone" ? "h-20 w-full" : "h-24 flex-1")} />
            </div>
            <div className="mt-4 grid gap-3" style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}>
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="space-y-2 rounded-lg border border-blue-300/10 bg-white/[0.03] p-3">
                  <span className="block h-5 w-5 rounded-md bg-sky-400/40" />
                  <span className="block h-1.5 w-3/4 rounded-full bg-blue-100/30" />
                  <span className="block h-1.5 w-full rounded-full bg-blue-100/10" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <p className="mt-3 text-center font-mono text-xs uppercase tracking-widest text-sky-300/70">{mode} layout</p>
    </div>
  );
}

function SpeedGauge() {
  const { ref, inView } = useInView<HTMLDivElement>(0.4);
  const r = 52;
  const c = 2 * Math.PI * r;
  return (
    <div ref={ref} className="flex h-full flex-col items-center justify-center text-center">
      <div className="relative h-36 w-36">
        <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90">
          <circle cx="60" cy="60" r={r} stroke="rgba(148,179,255,0.12)" strokeWidth="10" fill="none" />
          <circle
            cx="60"
            cy="60"
            r={r}
            stroke="url(#gauge)"
            strokeWidth="10"
            strokeLinecap="round"
            fill="none"
            strokeDasharray={c}
            strokeDashoffset={inView ? c * 0.03 : c}
            style={{ transition: "stroke-dashoffset 2s cubic-bezier(0.2,0.7,0.2,1)" }}
          />
          <defs>
            <linearGradient id="gauge" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#34d399" />
              <stop offset="100%" stopColor="#38bdf8" />
            </linearGradient>
          </defs>
        </svg>
        <span className="absolute inset-0 grid place-items-center font-display text-4xl font-semibold text-white">
          {inView ? "A+" : "–"}
        </span>
      </div>
      <h3 className="mt-5 font-display text-xl font-semibold text-white">Speed obsessed</h3>
      <p className="mt-2 text-sm text-blue-100/60">Lean code and optimized assets, built to load in a blink.</p>
    </div>
  );
}

const SMALL = [
  { Icon: Search, title: "SEO from day one", text: "Clean markup, metadata and structure so customers can find you on Google." },
  { Icon: MessageCircle, title: "Talk to the developer", text: "No account managers or runaround. You work directly with the person building it." },
  { Icon: ShieldCheck, title: "Here after launch", text: "Updates, fixes and new features whenever you need them." },
];

export default function WhyUs() {
  return (
    <section className="relative py-28">
      <div className="absolute inset-x-0 top-1/3 -z-10 h-96 bg-gradient-to-r from-transparent via-blue-700/10 to-transparent blur-3xl" />
      <div className="container-x">
        <Reveal className="max-w-2xl">
          <span className="eyebrow">Why Code Visual</span>
          <h2 className="section-title mt-5">
            Built different. <span className="text-gradient">Built right.</span>
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          <Reveal className="lg:col-span-2 lg:row-span-2">
            <div className="glass h-full rounded-3xl p-7">
              <ResponsiveDemo />
            </div>
          </Reveal>
          <Reveal delay={100}>
            <div className="glass h-full rounded-3xl p-7">
              <SpeedGauge />
            </div>
          </Reveal>
          <Reveal delay={200}>
            <div className="glass flex h-full flex-col justify-center gap-6 rounded-3xl p-7">
              {SMALL.map(({ Icon, title, text }) => (
                <div key={title} className="flex gap-4">
                  <Icon className="mt-0.5 h-5 w-5 shrink-0 text-sky-400" />
                  <div>
                    <h3 className="font-semibold text-white">{title}</h3>
                    <p className="mt-1 text-sm text-blue-100/60">{text}</p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
