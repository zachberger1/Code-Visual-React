"use client";

import { useEffect, useState } from "react";
import { ArrowRight, Sparkles, Zap, Smartphone, Gauge } from "lucide-react";
import NetworkCanvas from "./NetworkCanvas";
import CodeWindow from "./CodeWindow";

const WORDS = ["websites", "online stores", "landing pages", "booking sites"];

export default function Hero() {
  const [i, setI] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => setI((n) => (n + 1) % WORDS.length), 2600);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section id="top" className="relative isolate flex min-h-screen items-center overflow-hidden pb-20 pt-28 sm:pt-32">
      {/* Background layers */}
      <div className="grid-bg absolute inset-0 -z-20 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
      <div className="absolute -left-40 top-10 -z-20 h-[520px] w-[520px] rounded-full bg-blue-600/25 blur-[120px]" />
      <div className="absolute -right-32 bottom-0 -z-20 h-[460px] w-[460px] rounded-full bg-sky-500/20 blur-[120px]" />
      <NetworkCanvas className="absolute inset-0 -z-10 h-full w-full" />

      <div className="container-x grid items-center gap-14 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <span className="eyebrow animate-word">
            <Sparkles className="h-3.5 w-3.5" /> Web design &amp; development studio
          </span>

          <h1 className="mt-6 font-display text-5xl font-semibold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-7xl">
            We build
            <span className="block h-[1.15em] overflow-hidden [perspective:600px]">
              <span key={i} className="text-gradient-animated animate-word inline-block">
                {WORDS[i]}
              </span>
            </span>
            that win customers.
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-blue-100/70">
            Code Visual designs and develops fast, beautiful, custom-built digital products for businesses that refuse to
            blend in, from your first landing page to a full online store.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a href="#planner" className="btn-primary">
              Plan your project <ArrowRight className="h-4 w-4" />
            </a>
            <a href="#work" className="btn-ghost">
              See our work
            </a>
          </div>

          <ul className="mt-12 flex flex-wrap gap-x-8 gap-y-3 text-sm text-blue-100/60">
            <li className="flex items-center gap-2"><Smartphone className="h-4 w-4 text-sky-400" /> Mobile-first</li>
            <li className="flex items-center gap-2"><Gauge className="h-4 w-4 text-sky-400" /> Performance-tuned</li>
            <li className="flex items-center gap-2"><Zap className="h-4 w-4 text-sky-400" /> Custom-coded, no templates</li>
          </ul>
        </div>

        <div className="relative mx-auto w-full max-w-xl">
          <div className="absolute -inset-6 -z-10 rounded-[2rem] bg-gradient-to-tr from-blue-600/30 via-sky-400/10 to-indigo-500/30 blur-2xl" />
          <CodeWindow />

          <div className="glass animate-float absolute -left-10 top-1/2 hidden items-center gap-3 rounded-2xl px-4 py-3 sm:flex">
            <span className="relative grid h-9 w-9 place-items-center rounded-xl bg-emerald-400/15 text-emerald-300">
              <span className="animate-pulse-ring absolute inset-0 rounded-xl border border-emerald-300/50" />
              <Gauge className="h-5 w-5" />
            </span>
            <div className="text-xs">
              <div className="font-semibold text-white">Blazing fast</div>
              <div className="text-blue-100/60">Optimized for Core Web Vitals</div>
            </div>
          </div>

          <div className="glass animate-float-delayed absolute -bottom-12 -right-4 hidden items-center gap-3 rounded-2xl px-4 py-3 sm:flex">
            <div className="flex -space-x-2">
              {["bg-sky-400", "bg-blue-500", "bg-indigo-500"].map((c) => (
                <span key={c} className={`h-7 w-7 rounded-full border-2 border-ink-900 ${c}`} />
              ))}
            </div>
            <div className="text-xs">
              <div className="font-semibold text-white">Phone · Tablet · Desktop</div>
              <div className="text-blue-100/60">Pixel-perfect everywhere</div>
            </div>
          </div>
        </div>
      </div>

      <a
        href="#services"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-xs uppercase tracking-[0.25em] text-blue-200/50 transition-colors hover:text-sky-300 md:flex"
      >
        Scroll
        <span className="flex h-9 w-5 justify-center rounded-full border border-current pt-1.5">
          <span className="animate-float block h-2 w-1 rounded-full bg-current" />
        </span>
      </a>
    </section>
  );
}
