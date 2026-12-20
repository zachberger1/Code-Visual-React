import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiTailwindcss,
  SiNodedotjs,
  SiFirebase,
  SiSupabase,
  SiFigma,
  SiVercel,
  SiStripe,
  SiJavascript,
  SiPostgresql,
  SiShopify,
} from "react-icons/si";

const TECH = [
  { name: "React", Icon: SiReact },
  { name: "Next.js", Icon: SiNextdotjs },
  { name: "TypeScript", Icon: SiTypescript },
  { name: "Tailwind CSS", Icon: SiTailwindcss },
  { name: "Node.js", Icon: SiNodedotjs },
  { name: "Firebase", Icon: SiFirebase },
  { name: "Supabase", Icon: SiSupabase },
  { name: "PostgreSQL", Icon: SiPostgresql },
  { name: "Stripe", Icon: SiStripe },
  { name: "Shopify", Icon: SiShopify },
  { name: "Figma", Icon: SiFigma },
  { name: "Vercel", Icon: SiVercel },
  { name: "JavaScript", Icon: SiJavascript },
];

export default function TechMarquee() {
  return (
    <section aria-label="Technologies we use" className="relative border-y border-blue-300/10 bg-ink-900/40 py-8">
      <p className="mb-6 text-center text-xs font-medium uppercase tracking-[0.25em] text-blue-200/50">
        Built with modern, battle-tested technology
      </p>
      <div className="mask-fade-x group overflow-hidden">
        <ul className="animate-marquee flex w-max gap-4 group-hover:[animation-play-state:paused]">
          {[...TECH, ...TECH].map(({ name, Icon }, i) => (
            <li
              key={i}
              aria-hidden={i >= TECH.length}
              className="flex items-center gap-2.5 rounded-full border border-blue-300/10 bg-white/[0.03] px-5 py-2.5 text-sm text-blue-100/70 transition-colors hover:border-sky-400/40 hover:text-white"
            >
              <Icon className="h-4 w-4 text-sky-400" /> {name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
