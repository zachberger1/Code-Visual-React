"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import Reveal from "./Reveal";
import { cn } from "@/lib/utils";

const FAQS = [
  {
    q: "How long does it take to build a website?",
    a: "It depends on the size of the project. A simple business site is much quicker than a large online store. After our first conversation you'll get a clear timeline before any work begins.",
  },
  {
    q: "How much does a project cost?",
    a: "Every project is quoted individually based on what you actually need, so you never pay for extras you don't want. Use the project planner above to send us your requirements and we'll get back to you with a quote.",
  },
  {
    q: "Can you redesign my existing website?",
    a: "Yes. We can modernize the look, speed and structure of your current site while keeping the content and search rankings you already have.",
  },
  {
    q: "Will my website work on phones?",
    a: "Absolutely. Every site we build is mobile-first and tested across phones, tablets and desktops.",
  },
  {
    q: "Can I update the content myself?",
    a: "If you'd like to, yes. We can set up an easy-to-use content system so you can edit text, images and blog posts without touching any code.",
  },
  {
    q: "What happens after launch?",
    a: "We don't disappear. We offer ongoing support for updates, fixes, new features and hosting, so your site keeps running smoothly.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="relative py-28">
      <div className="container-x grid gap-14 lg:grid-cols-[1fr_1.6fr]">
        <Reveal>
          <span className="eyebrow">FAQ</span>
          <h2 className="section-title mt-5">
            Questions? <span className="text-gradient">Answers.</span>
          </h2>
          <p className="mt-5 text-lg text-blue-100/65">
            Can&apos;t find what you&apos;re looking for?{" "}
            <a href="#contact" className="text-sky-300 underline-offset-4 hover:underline">
              Just ask.
            </a>
          </p>
        </Reveal>

        <Reveal delay={100}>
          <ul className="space-y-3">
            {FAQS.map(({ q, a }, i) => {
              const isOpen = open === i;
              return (
                <li key={q} className={cn("glass rounded-2xl transition-colors", isOpen && "border-sky-400/30")}>
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-6 px-6 py-5 text-left"
                  >
                    <span className="font-semibold text-white">{q}</span>
                    <span
                      className={cn(
                        "grid h-8 w-8 shrink-0 place-items-center rounded-full border transition-all duration-300",
                        isOpen ? "rotate-45 border-transparent bg-blue-500 text-white" : "border-blue-300/20 text-blue-200"
                      )}
                    >
                      <Plus className="h-4 w-4" />
                    </span>
                  </button>
                  <div className={cn("grid transition-all duration-500 ease-out", isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
                    <p className="min-h-0 overflow-hidden px-6 text-blue-100/65">
                      <span className="block pb-6 leading-relaxed">{a}</span>
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
