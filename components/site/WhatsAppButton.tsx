import { FaWhatsapp } from "react-icons/fa";
import { whatsappLink } from "@/data/site";

/** Floating round "chat on WhatsApp" button, bottom-right on every screen. */
export default function WhatsAppButton() {
  return (
    <a
      href={whatsappLink("Hi Code Visual! I'd like to talk about a project.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      title="Chat with us on WhatsApp"
      className="fixed bottom-5 right-5 z-50 grid aspect-square h-14 w-14 place-items-center rounded-full bg-emerald-500 text-white shadow-xl shadow-emerald-900/40 transition-all duration-300 hover:-translate-y-1 hover:bg-emerald-400 sm:bottom-7 sm:right-7"
    >
      <span className="animate-pulse-ring absolute inset-0 rounded-full border-2 border-emerald-400/70" />
      <FaWhatsapp className="h-7 w-7" />
    </a>
  );
}
