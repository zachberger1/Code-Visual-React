"use client";

import { useEffect, useRef, useState } from "react";
import { Lightbulb, PenTool, Code2, Rocket } from "lucide-react";
import Reveal from "./Reveal";
import { cn } from "@/lib/utils";

const STEPS = [
  { Icon: Lightbulb, title: "Discover", text: "We talk through your goals, your customers, and what success looks like. You get a clear plan and quote." },
  { Icon: PenTool, title: "Design", text: "We design the look and flow of your site, and refine it with you until it feels just right." },
  { Icon: Code2, title: "Build", text: "Your product is hand-coded with modern tech. You get preview links to watch it come to life." },
  { Icon: Rocket, title: "Launch & grow", text: "We launch, monitor and keep improving. Your product grows as your business does." },
];

export default function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const start = window.innerHeight * 0.7;
      const p = (start - r.top) / r.height;
      setProgress(Math.max(0, Math.min(1, p)));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section id="process" className="relative py-28">
      <div className="container-x grid gap-16 lg:grid-cols-[1fr_1.3fr]">
        <Reveal className="lg:sticky lg:top-32 lg:self-start">
          <span className="eyebrow">How it works</span>
          <h2 className="section-title mt-5">
            From idea to launch, <span className="text-gradient">simplified</span>
          </h2>
          <p className="mt-5 text-lg text-blue-100/65">
            A clear, collaborative process with no tech jargon and no surprises. You always know what&apos;s happening and
            what comes next.
          </p>
          <a href="#contact" className="btn-primary mt-8">Let&apos;s talk</a>
        </Reveal>

        <div ref={ref} className="relative">
          <div className="absolute bottom-0 left-6 top-0 w-px bg-blue-300/10" />
          <div
            className="absolute left-6 top-0 w-px bg-gradient-to-b from-sky-400 via-blue-500 to-indigo-500 shadow-[0_0_12px_rgba(56,189,248,0.8)]"
            style={{ height: `${progress * 100}%` }}
          />
          <ol className="space-y-10">
            {STEPS.map(({ Icon, title, text }, i) => {
              const active = progress >= i / STEPS.length;
              return (
                <li key={title} className="relative pl-20">
                  <span
                    className={cn(
                      "absolute left-0 top-0 grid h-12 w-12 place-items-center rounded-2xl border transition-all duration-500",
                      active
                        ? "border-transparent bg-gradient-to-br from-sky-400 to-blue-600 text-white shadow-lg shadow-blue-500/40"
                        : "border-blue-300/15 bg-ink-900 text-blue-200/40"
                    )}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <div className={cn("glass rounded-3xl p-6 transition-all duration-500", active ? "opacity-100" : "opacity-50")}>
                    <span className="font-mono text-xs text-sky-300/80">STEP 0{i + 1}</span>
                    <h3 className="mt-1 font-display text-2xl font-semibold text-white">{title}</h3>
                    <p className="mt-2 leading-relaxed text-blue-100/60">{text}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
