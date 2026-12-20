import { Globe, LayoutDashboard, RefreshCw, ShoppingCart, Palette, Rocket, ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal";
import SpotlightCard from "./SpotlightCard";

const SERVICES = [
  {
    Icon: Globe,
    title: "Custom Websites",
    text: "Fast, responsive, SEO-ready sites that make a killer first impression and turn visitors into leads.",
    points: ["Landing pages", "Business sites", "Redesigns"],
  },
  {
    Icon: LayoutDashboard,
    title: "Landing Pages",
    text: "High-converting single pages for a product, campaign or offer, built to turn clicks into customers.",
    points: ["Lead capture", "A/B-ready", "Fast loading"],
  },
  {
    Icon: RefreshCw,
    title: "Website Redesigns",
    text: "Give an outdated site a modern look, faster load times and a structure that actually brings in business.",
    points: ["Modern design", "Speed upgrades", "Keep your SEO"],
  },
  {
    Icon: ShoppingCart,
    title: "E-Commerce",
    text: "Online stores with secure checkout, inventory, and everything you need to start selling.",
    points: ["Payments", "Product catalogs", "Order tracking"],
  },
  {
    Icon: Palette,
    title: "UI / UX Design",
    text: "Clean, modern interfaces designed around your brand and how your customers actually think.",
    points: ["Wireframes", "Prototypes", "Brand styling"],
  },
  {
    Icon: Rocket,
    title: "Launch & Growth",
    text: "Hosting, analytics, maintenance and ongoing improvements, so your product keeps getting better.",
    points: ["Hosting & domains", "Analytics", "Ongoing support"],
  },
];

export default function Services() {
  return (
    <section id="services" className="relative py-28">
      <div className="container-x">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">What we do</span>
          <h2 className="section-title mt-5">
            Everything you need to <span className="text-gradient">go digital</span>
          </h2>
          <p className="mt-5 text-lg text-blue-100/65">
            From the first sketch to launch day and beyond: one team, one point of contact, zero headaches.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map(({ Icon, title, text, points }, i) => (
            <Reveal key={title} delay={(i % 3) * 100}>
              <SpotlightCard className="group h-full p-7">
                <div className="flex items-start justify-between">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-blue-500/25 to-sky-400/10 text-sky-300 ring-1 ring-inset ring-blue-300/20 transition-all duration-500 group-hover:scale-110 group-hover:from-blue-500 group-hover:to-sky-400 group-hover:text-white">
                    <Icon className="h-6 w-6" />
                  </span>
                  <ArrowUpRight className="h-5 w-5 text-blue-200/30 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-sky-300" />
                </div>
                <h3 className="mt-6 font-display text-xl font-semibold text-white">{title}</h3>
                <p className="mt-3 leading-relaxed text-blue-100/60">{text}</p>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {points.map((p) => (
                    <li key={p} className="rounded-full bg-blue-400/10 px-3 py-1 text-xs text-sky-200/80">
                      {p}
                    </li>
                  ))}
                </ul>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
