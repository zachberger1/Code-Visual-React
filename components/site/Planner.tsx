"use client";

import { useState } from "react";
import { Globe, LayoutDashboard, ShoppingCart, RefreshCw, Check, Send, CheckCircle2, Loader2 } from "lucide-react";
import Reveal from "./Reveal";
import { FaWhatsapp } from "react-icons/fa";
import { whatsappLink } from "@/data/site";
import { submitLead } from "@/lib/leads";
import { cn } from "@/lib/utils";

const TYPES = [
  { id: "Website", Icon: Globe, hint: "Showcase your business" },
  { id: "Landing page", Icon: LayoutDashboard, hint: "One page, one goal" },
  { id: "Online store", Icon: ShoppingCart, hint: "Sell products online" },
  { id: "Redesign", Icon: RefreshCw, hint: "Upgrade what you have" },
];

const FEATURES = [
  "Contact forms",
  "Online booking",
  "Payments",
  "Blog / CMS",
  "User accounts",
  "Admin dashboard",
  "Animations",
  "SEO setup",
  "Analytics",
  "Multi-language",
];

const TIMELINES = ["ASAP", "1–2 months", "3+ months", "Flexible"];

export default function Planner() {
  const [type, setType] = useState("Website");
  const [features, setFeatures] = useState<string[]>(["Contact forms", "SEO setup"]);
  const [timeline, setTimeline] = useState("Flexible");
  const [contact, setContact] = useState({ name: "", email: "", message: "", website: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");

  const toggle = (f: string) => setFeatures((fs) => (fs.includes(f) ? fs.filter((x) => x !== f) : [...fs, f]));

  const complexity = Math.min(100, 20 + features.length * 8 + (type === "Online store" ? 20 : 0));
  const scope = complexity < 45 ? "Starter" : complexity < 75 ? "Growth" : "Custom build";

  const summary = `Hi Code Visual!\n\nI'd like to talk about a project:\n• Type: ${type}\n• Features: ${
    features.length ? features.join(", ") : "Not sure yet"
  }\n• Timeline: ${timeline}\n\nA bit about my business:\n`;

  const send = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    setError("");
    try {
      await submitLead({ source: "planner", ...contact, project_type: type, features, timeline });
      setStatus("sent");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
      setStatus("error");
    }
  };

  const field =
    "w-full rounded-xl border border-blue-300/15 bg-black/30 px-4 py-2.5 text-sm text-white placeholder:text-blue-100/35 outline-none transition focus:border-sky-400/60 focus:ring-4 focus:ring-blue-500/15";

  return (
    <section id="planner" className="relative py-28">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-transparent via-blue-950/30 to-transparent" />
      <div className="container-x">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">Project planner</span>
          <h2 className="section-title mt-5">
            Build your <span className="text-gradient">project</span> in 30 seconds
          </h2>
          <p className="mt-5 text-lg text-blue-100/65">Pick what you need and we&apos;ll get back to you with a plan tailored to it.</p>
        </Reveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-[1.5fr_1fr]">
          <Reveal>
            <div className="glass space-y-10 rounded-3xl p-6 sm:p-8">
              <div>
                <h3 className="flex items-center gap-3 font-semibold text-white">
                  <span className="grid h-7 w-7 place-items-center rounded-full bg-blue-500 text-xs">1</span>
                  What are we building?
                </h3>
                <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {TYPES.map(({ id, Icon, hint }) => (
                    <button
                      key={id}
                      onClick={() => setType(id)}
                      className={cn(
                        "group rounded-2xl border p-4 text-left transition-all duration-300",
                        type === id
                          ? "border-sky-400/60 bg-blue-500/15 shadow-[0_0_0_4px_rgba(59,130,246,0.15)]"
                          : "border-blue-300/10 bg-white/[0.02] hover:-translate-y-0.5 hover:border-blue-300/30"
                      )}
                    >
                      <Icon className={cn("h-6 w-6 transition-colors", type === id ? "text-sky-300" : "text-blue-200/50 group-hover:text-sky-300")} />
                      <div className="mt-3 font-semibold text-white">{id}</div>
                      <div className="text-xs text-blue-100/50">{hint}</div>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="flex items-center gap-3 font-semibold text-white">
                  <span className="grid h-7 w-7 place-items-center rounded-full bg-blue-500 text-xs">2</span>
                  Features you&apos;d like
                </h3>
                <div className="mt-5 flex flex-wrap gap-2.5">
                  {FEATURES.map((f) => {
                    const on = features.includes(f);
                    return (
                      <button
                        key={f}
                        onClick={() => toggle(f)}
                        aria-pressed={on}
                        className={cn(
                          "flex items-center gap-1.5 rounded-full border px-4 py-2 text-sm transition-all duration-200 active:scale-95",
                          on ? "border-transparent bg-blue-500 text-white shadow-md shadow-blue-500/30" : "border-blue-300/15 text-blue-100/70 hover:border-blue-300/40 hover:text-white"
                        )}
                      >
                        {on && <Check className="h-3.5 w-3.5" />} {f}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <h3 className="flex items-center gap-3 font-semibold text-white">
                  <span className="grid h-7 w-7 place-items-center rounded-full bg-blue-500 text-xs">3</span>
                  Timeline
                </h3>
                <div className="relative mt-5 grid grid-cols-2 gap-1 rounded-2xl border border-blue-300/10 bg-black/20 p-1 sm:grid-cols-4">
                  {TIMELINES.map((t) => (
                    <button
                      key={t}
                      onClick={() => setTimeline(t)}
                      className={cn(
                        "rounded-xl px-3 py-2.5 text-sm font-medium transition-all",
                        timeline === t ? "bg-gradient-to-r from-blue-600 to-sky-500 text-white shadow" : "text-blue-100/60 hover:text-white"
                      )}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="sticky top-28 overflow-hidden rounded-3xl border border-sky-400/25 bg-gradient-to-b from-blue-600/25 via-ink-900 to-ink-900 p-6 shadow-2xl shadow-blue-900/40 sm:p-8">
              <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-sky-400/25 blur-3xl" />
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-sky-300">Your project</p>
              <h3 className="mt-2 font-display text-3xl font-semibold text-white">{type}</h3>

              <div className="mt-6">
                <div className="flex justify-between text-sm">
                  <span className="text-blue-100/60">Scope</span>
                  <span className="font-semibold text-white">{scope}</span>
                </div>
                <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-sky-400 via-blue-500 to-indigo-500 transition-all duration-700 ease-out"
                    style={{ width: `${complexity}%` }}
                  />
                </div>
              </div>

              <dl className="mt-6 space-y-4 text-sm">
                <div>
                  <dt className="text-blue-100/50">Features</dt>
                  <dd className="mt-2 flex flex-wrap gap-1.5">
                    {features.length ? (
                      features.map((f) => (
                        <span key={f} className="rounded-full bg-blue-400/15 px-2.5 py-1 text-xs text-sky-100">
                          {f}
                        </span>
                      ))
                    ) : (
                      <span className="text-blue-100/40">Not sure yet, and that&apos;s okay!</span>
                    )}
                  </dd>
                </div>
                <div className="flex justify-between border-t border-blue-300/10 pt-4">
                  <dt className="text-blue-100/50">Timeline</dt>
                  <dd className="font-medium text-white">{timeline}</dd>
                </div>
              </dl>

              {status === "sent" ? (
                <p role="status" className="mt-8 flex items-start gap-2 rounded-2xl bg-emerald-500/10 p-4 text-sm text-emerald-300">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" /> Request received! We&apos;ll get back to you soon with ideas and a quote.
                </p>
              ) : (
                <form onSubmit={send} className="mt-8 space-y-3">
                  <input required aria-label="Your name" placeholder="Your name" className={field} value={contact.name} onChange={(e) => setContact({ ...contact, name: e.target.value })} />
                  <input required type="email" aria-label="Your email" placeholder="Your email" className={field} value={contact.email} onChange={(e) => setContact({ ...contact, email: e.target.value })} />
                  <textarea rows={2} aria-label="A bit about your business" placeholder="A bit about your business (optional)" className={`${field} resize-none`} value={contact.message} onChange={(e) => setContact({ ...contact, message: e.target.value })} />
                  <input type="text" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" value={contact.website} onChange={(e) => setContact({ ...contact, website: e.target.value })} />
                  <button type="submit" disabled={status === "sending"} className="btn-primary w-full disabled:opacity-70">
                    {status === "sending" ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
                    {status === "sending" ? "Sending…" : "Send request"}
                  </button>
                  {status === "error" && <p role="alert" className="text-sm text-red-300">{error}</p>}
                </form>
              )}
              <a
                href={whatsappLink(summary)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-full bg-emerald-500/90 px-6 py-3 font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-emerald-500"
              >
                <FaWhatsapp className="h-4 w-4" /> Or send on WhatsApp
              </a>
              <p className="mt-4 text-center text-xs text-blue-100/40">Free consultation · No commitment</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
