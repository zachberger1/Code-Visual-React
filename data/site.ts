/**
 * All of the site's editable content lives here.
 * To add a portfolio piece, copy one of the objects in `projects` and fill it in.
 */

export const site = {
  name: "Code Visual",
  email: "zachsberger@gmail.com",
  /** WhatsApp number: digits only for the link, plus a readable version for display */
  whatsapp: "972553249174",
  whatsappDisplay: "+972 55-324-9174",
  tagline: "Websites built to grow your business.",
};

export type ProjectCategory = "Website" | "Online Store" | "Landing Page";

export type Project = {
  title: string;
  description: string;
  /** Full link to the live site, e.g. "https://example.com" */
  url: string;
  category: ProjectCategory;
  tags: string[];
  /** Optional screenshot path in /public, e.g. "/portfolio/my-site.png". Without one, an animated preview is drawn. */
  image?: string;
  /** Two colors used for the generated preview */
  accent: [string, string];
  /** Set to true to show an "Under development" badge on the card */
  underDevelopment?: boolean;
  /** Set to true to show a "Private information has been hidden" tag on the card */
  infoHidden?: boolean;
};

// Your portfolio. Fill in each `description` (one or two sentences), and adjust tags if you like.
// To add another project, copy one { ... } block.
export const projects: Project[] = [
  {
    title: "Be'er Yosef",
    description: "", // TODO: add a short description
    url: "https://beeryosefprimary.vercel.app",
    image: "/portfolio/beer-yosef.png",
    underDevelopment: false,
    category: "Website",
    tags: ["TypeScript"],
    accent: ["#38bdf8", "#2563eb"],
  },
  {
    title: "Teichman Mikvah & Spa",
    description: "", // TODO: add a short description
    url: "https://teichman-mikvah.vercel.app",
    image: "/portfolio/teichman-mikvah.png",
    underDevelopment: false,
    category: "Website",
    tags: ["TypeScript"],
    accent: ["#818cf8", "#3b82f6"],
  },
  {
    title: "YBM Kehillah",
    description: "", // TODO: add a short description
    url: "https://ybm.vercel.app",
    image: "/portfolio/ybm.png",
    underDevelopment: false,
    category: "Website",
    tags: ["TypeScript"],
    accent: ["#22d3ee", "#1d4ed8"],
  },
  {
    title: "Art by Dovid Q",
    description: "", // TODO: add a short description
    url: "https://art-by-dovid-q.vercel.app",
    image: "/portfolio/art-by-dovid-q.png",
    underDevelopment: false,
    infoHidden: true,
    category: "Website",
    tags: ["HTML", "CSS"],
    accent: ["#60a5fa", "#6366f1"],
  },
  {
    title: "Mattis Cohen Art",
    description: "", // TODO: add a short description
    url: "https://mattis-cohen-art-react-hilc.vercel.app",
    image: "/portfolio/mattis-cohen-art.png",
    underDevelopment: false,
    infoHidden: true,
    category: "Website",
    tags: ["Next.js", "TypeScript"],
    accent: ["#38bdf8", "#4f46e5"],
  },
];

/** Builds a WhatsApp chat link, optionally with a pre-filled message. */
export function whatsappLink(text?: string) {
  return `https://wa.me/${site.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
}
