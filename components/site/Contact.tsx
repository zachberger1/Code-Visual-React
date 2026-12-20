"use client";

import { useState } from "react";
import { Mail, ArrowRight, Clock, Sparkles, CheckCircle2, Loader2 } from "lucide-react";
import Reveal from "./Reveal";
import { FaWhatsapp } from "react-icons/fa";
import { site, whatsappLink } from "@/data/site";
import { submitLead } from "@/lib/leads";

const EMPTY = { name: "", email: "", phone: "", message: "", website: "" };

export default function Contact() {
  const [form, setForm] = useState(EMPTY);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    setError("");
    try {
      await submitLead({ source: "contact", ...form });
      setStatus("sent");
      setForm(EMPTY);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
      setStatus("error");
    }
  };

  const field =
    "w-full rounded-xl border border-blue-300/15 bg-black/25 px-4 py-3 text-white placeholder:text-blue-100/30 outline-none transition focus:border-sky-400/60 focus:ring-4 focus:ring-blue-500/15";

  return (
    <section id="contact" className="relative py-28">
      <div className="container-x">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] border border-blue-300/15 bg-gradient-to-br from-blue-700/40 via-ink-900 to-ink-950 p-6 sm:p-12">
            <div className="grid-bg absolute inset-0 -z-0 opacity-60 [mask-image:radial-gradient(ellipse_at_top_left,black,transparent_70%)]" />
            <div className="animate-spin-slow absolute -right-40 -top-40 h-96 w-96 rounded-full bg-[conic-gradient(from_0deg,#38bdf8,#2563eb,#6366f1,#38bdf8)] opacity-25 blur-3xl" />

            <div className="relative grid gap-12 lg:grid-cols-2">
              <div>
                <span className="eyebrow">
                  <Sparkles className="h-3.5 w-3.5" /> Let&apos;s build together
                </span>
                <h2 className="mt-5 font-display text-4xl font-semibold leading-tight tracking-tight text-white sm:text-6xl">
                  Have an idea? <br />
                  <span className="text-gradient-animated">Let&apos;s make it real.</span>
                </h2>
                <p className="mt-6 max-w-md text-lg text-blue-100/70">
                  Tell us about your business and what you&apos;re looking for. We&apos;ll reply with ideas, a plan and
                  next steps.
                </p>
                <div className="mt-10 space-y-4">
                  <a href={`mailto:${site.email}`} className="group flex items-center gap-4">
                    <span className="grid h-12 w-12 place-items-center rounded-2xl bg-blue-500/20 text-sky-300 transition-colors group-hover:bg-blue-500 group-hover:text-white">
                      <Mail className="h-5 w-5" />
                    </span>
                    <span>
                      <span className="block text-xs uppercase tracking-widest text-blue-100/50">Email</span>
                      <span className="text-white group-hover:text-sky-300">{site.email}</span>
                    </span>
                  </a>
                  <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-4">
                    <span className="grid h-12 w-12 place-items-center rounded-2xl bg-emerald-500/15 text-emerald-300 transition-colors group-hover:bg-emerald-500 group-hover:text-white">
                      <FaWhatsapp className="h-5 w-5" />
                    </span>
                    <span>
                      <span className="block text-xs uppercase tracking-widest text-blue-100/50">WhatsApp</span>
                      <span className="text-white group-hover:text-emerald-300">{site.whatsappDisplay}</span>
                    </span>
                  </a>
                  <div className="flex items-center gap-4">
                    <span className="grid h-12 w-12 place-items-center rounded-2xl bg-blue-500/20 text-sky-300">
                      <Clock className="h-5 w-5" />
                    </span>
                    <span>
                      <span className="block text-xs uppercase tracking-widest text-blue-100/50">Response</span>
                      <span className="text-white">We reply as fast as we can</span>
                    </span>
                  </div>
                </div>
              </div>

              <form onSubmit={submit} className="glass space-y-4 rounded-3xl p-6 sm:p-8">
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block">
                    <span className="mb-2 block text-sm text-blue-100/70">Name</span>
                    <input required className={field} placeholder="Jane Smith" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                  </label>
                  <label className="block">
                    <span className="mb-2 block text-sm text-blue-100/70">Email</span>
                    <input type="email" required className={field} placeholder="jane@company.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
                  </label>
                </div>
                <label className="block">
                  <span className="mb-2 block text-sm text-blue-100/70">
                    Phone / WhatsApp <span className="text-blue-100/40">(optional)</span>
                  </span>
                  <input type="tel" className={field} placeholder="+972 ..." value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
                </label>
                {/* Honeypot for spam bots: hidden from people */}
                <input
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden
                  className="hidden"
                  value={form.website}
                  onChange={(e) => setForm({ ...form, website: e.target.value })}
                />
                <label className="block">
                  <span className="mb-2 block text-sm text-blue-100/70">Tell us about your project</span>
                  <textarea
                    required
                    rows={5}
                    className={`${field} resize-none`}
                    placeholder="I need a website for my bakery with online ordering…"
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                  />
                </label>
                <button type="submit" disabled={status === "sending"} className="btn-primary group w-full disabled:opacity-70">
                  {status === "sending" ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" /> Sending…
                    </>
                  ) : (
                    <>
                      Send message <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </>
                  )}
                </button>
                {status === "sent" && (
                  <p role="status" className="flex items-center gap-2 rounded-xl bg-emerald-500/10 px-4 py-3 text-sm text-emerald-300">
                    <CheckCircle2 className="h-4 w-4 shrink-0" /> Thanks! Your message is in. We&apos;ll get back to you soon.
                  </p>
                )}
                {status === "error" && (
                  <p role="alert" className="rounded-xl bg-red-500/10 px-4 py-3 text-sm text-red-300">
                    {error}{" "}
                    <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="underline">
                      Message us on WhatsApp
                    </a>{" "}
                    or <a href={`mailto:${site.email}`} className="underline">email us</a>.
                  </p>
                )}
              </form>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
