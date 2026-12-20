import { ArrowUp } from "lucide-react";
import Logo from "./Logo";
import { site, whatsappLink } from "@/data/site";

export default function Footer() {
  return (
    <footer className="relative border-t border-blue-300/10 pb-10 pt-16">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-10 md:flex-row">
          <div className="max-w-sm">
            <Logo />
            <p className="mt-4 text-sm leading-relaxed text-blue-100/55">{site.tagline} Custom websites and online stores, designed and developed with care.</p>
          </div>
          <div className="grid grid-cols-2 gap-10 text-sm sm:grid-cols-3">
            <div>
              <h4 className="font-semibold text-white">Explore</h4>
              <ul className="mt-4 space-y-2.5 text-blue-100/60">
                <li><a className="hover:text-sky-300" href="#services">Services</a></li>
                <li><a className="hover:text-sky-300" href="#work">Work</a></li>
                <li><a className="hover:text-sky-300" href="#process">Process</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white">Start</h4>
              <ul className="mt-4 space-y-2.5 text-blue-100/60">
                <li><a className="hover:text-sky-300" href="#planner">Project planner</a></li>
                <li><a className="hover:text-sky-300" href="#faq">FAQ</a></li>
                <li><a className="hover:text-sky-300" href="#contact">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white">Contact</h4>
              <ul className="mt-4 space-y-2.5 text-blue-100/60">
                <li><a className="break-all hover:text-sky-300" href={`mailto:${site.email}`}>{site.email}</a></li>
                <li><a className="hover:text-emerald-300" href={whatsappLink()} target="_blank" rel="noopener noreferrer">WhatsApp: {site.whatsappDisplay}</a></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-blue-300/10 pt-8 text-sm text-blue-100/45 sm:flex-row">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <a href="#top" className="group flex items-center gap-2 hover:text-sky-300">
            Back to top
            <span className="grid h-8 w-8 place-items-center rounded-full border border-blue-300/20 transition-transform group-hover:-translate-y-1">
              <ArrowUp className="h-4 w-4" />
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
