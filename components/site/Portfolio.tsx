"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Plus, Lock, Hammer, EyeOff } from "lucide-react";
import Reveal from "./Reveal";
import SpotlightCard from "./SpotlightCard";
import { projects, type Project } from "@/data/site";
import { cn } from "@/lib/utils";

function hostOf(url: string) {
  try {
    return new URL(url).host.replace(/^www\./, "");
  } catch {
    return url;
  }
}

function Preview({ project }: { project: Project }) {
  const [a, b] = project.accent;
  if (project.image) {
    // next/image resizes and compresses the screenshot automatically
    return (
      <Image
        src={project.image}
        alt={`${project.title} screenshot`}
        fill
        sizes="(min-width: 768px) 600px, 100vw"
        className="object-cover object-top transition-transform duration-[1.5s] ease-out group-hover:scale-105"
      />
    );
  }
  // Generated preview when no screenshot is provided
  return (
    <div className="relative h-full w-full overflow-hidden" style={{ background: `linear-gradient(135deg, ${a}33, ${b}55)` }}>
      <div
        className="absolute -right-10 -top-10 h-40 w-40 rounded-full blur-2xl transition-transform duration-700 group-hover:scale-150"
        style={{ background: a, opacity: 0.45 }}
      />
      <div className="absolute inset-0 p-5 transition-transform duration-700 group-hover:-translate-y-2">
        <div className="space-y-2">
          <span className="block h-3 w-1/2 rounded-full bg-white/80" />
          <span className="block h-3 w-1/3 rounded-full bg-white/60" />
          <span className="block h-1.5 w-2/3 rounded-full bg-white/25" />
          <span className="mt-3 inline-block h-5 w-16 rounded-full" style={{ background: b }} />
        </div>
        <div className="mt-5 grid grid-cols-3 gap-2">
          {[0, 1, 2].map((i) => (
            <div key={i} className="h-14 rounded-lg bg-white/10 ring-1 ring-inset ring-white/10" />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Portfolio() {
  const categories = useMemo(() => ["All", ...Array.from(new Set(projects.map((p) => p.category)))], []);
  const [filter, setFilter] = useState("All");
  const list = filter === "All" ? projects : projects.filter((p) => p.category === filter);

  return (
    <section id="work" className="relative py-28">
      <div className="container-x">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <Reveal className="max-w-2xl">
            <span className="eyebrow">Portfolio</span>
            <h2 className="section-title mt-5">
              Recent <span className="text-gradient">work</span>
            </h2>
            <p className="mt-5 text-lg text-blue-100/65">A few of the projects we&apos;ve designed, built and launched. Click any one to see it live.</p>
            <div className="mt-4 flex flex-col items-start gap-2.5">
              <p className="inline-flex items-center gap-2 rounded-xl border border-amber-300/30 bg-amber-400/10 px-4 py-2.5 text-sm font-medium text-amber-200">
                <Lock className="h-4 w-4 shrink-0" />
                These websites are private and should not be shared.
              </p>
              <p className="inline-flex items-center gap-2 rounded-xl border border-sky-300/30 bg-sky-400/10 px-4 py-2.5 text-sm font-medium text-sky-200">
                <Hammer className="h-4 w-4 shrink-0" />
                Some of these websites are still under development.
              </p>
            </div>
          </Reveal>

          {/* Filters only appear once projects span more than one category */}
          {categories.length > 2 && (
          <Reveal delay={100}>
            <div className="flex flex-wrap gap-2 rounded-full border border-blue-300/10 bg-white/[0.03] p-1">
              {categories.map((c) => (
                <button
                  key={c}
                  onClick={() => setFilter(c)}
                  className={cn(
                    "rounded-full px-4 py-2 text-sm font-medium transition-all",
                    filter === c ? "bg-blue-500 text-white shadow-lg shadow-blue-500/30" : "text-blue-100/70 hover:text-white"
                  )}
                >
                  {c}
                </button>
              ))}
            </div>
          </Reveal>
          )}
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {list.map((p, i) => (
            <Reveal key={p.title} delay={(i % 2) * 120}>
              <a href={p.url} target="_blank" rel="noopener noreferrer" className="group block h-full">
                <SpotlightCard tilt={false} className="h-full overflow-hidden p-3 transition-transform duration-500 group-hover:-translate-y-1.5">
                  <div className="overflow-hidden rounded-2xl border border-blue-300/10">
                    <div className="flex items-center gap-2 border-b border-blue-300/10 bg-ink-900 px-3 py-2">
                      <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                      <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                      <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
                      <span className="ml-2 flex-1 truncate rounded-md bg-white/5 px-3 py-1 font-mono text-[11px] text-blue-200/60">
                        {hostOf(p.url)}
                      </span>
                    </div>
                    <div className="relative aspect-[16/9] overflow-hidden">
                      <Preview project={p} />
                      {p.underDevelopment && (
                        <span className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-amber-400 px-3 py-1 text-xs font-semibold text-amber-950 shadow-lg shadow-black/30">
                          <Hammer className="h-3.5 w-3.5" /> Under development
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="flex items-start justify-between gap-4 p-4 pt-5">
                    <div>
                      <span className="text-xs font-medium uppercase tracking-widest text-sky-300/80">{p.category}</span>
                      <h3 className="mt-1 font-display text-xl font-semibold text-white">{p.title}</h3>
                      {p.description && <p className="mt-2 text-sm leading-relaxed text-blue-100/60">{p.description}</p>}
                      {p.infoHidden && (
                        <p className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-sky-300/25 bg-sky-400/10 px-3 py-1 text-xs font-medium text-sky-200">
                          <EyeOff className="h-3.5 w-3.5 shrink-0" /> Private information has been hidden
                        </p>
                      )}
                      <ul className="mt-4 flex flex-wrap gap-2">
                        {p.tags.map((t) => (
                          <li key={t} className="rounded-full border border-blue-300/15 px-2.5 py-0.5 text-xs text-blue-100/70">
                            {t}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-blue-300/20 text-blue-100 transition-all duration-300 group-hover:rotate-45 group-hover:border-transparent group-hover:bg-blue-500 group-hover:text-white">
                      <ArrowUpRight className="h-5 w-5" />
                    </span>
                  </div>
                </SpotlightCard>
              </a>
            </Reveal>
          ))}

          <Reveal delay={100}>
            <a
              href="#planner"
              className="group grid h-full min-h-[280px] place-items-center rounded-3xl border-2 border-dashed border-blue-300/15 p-8 text-center transition-colors hover:border-sky-400/50 hover:bg-blue-500/5"
            >
              <div>
                <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-blue-500/15 text-sky-300 transition-transform duration-500 group-hover:rotate-90 group-hover:scale-110">
                  <Plus className="h-6 w-6" />
                </span>
                <h3 className="mt-5 font-display text-xl font-semibold text-white">Your project could be next</h3>
                <p className="mt-2 text-sm text-blue-100/60">Tell us what you have in mind →</p>
              </div>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
