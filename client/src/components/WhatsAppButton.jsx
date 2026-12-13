import whatsapp from "../assets/whatsapp.svg";
import { COMPANY } from "../data/kbpData";

const message = encodeURIComponent(COMPANY.whatsappMessage);

const WhatsAppButton = () => {
  return (
    <a
      href={`https://wa.me/${COMPANY.whatsappNumber}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp with Kashif Brothers Packages"
      className="group fixed right-4 bottom-4 z-40 inline-flex items-center gap-2.5 rounded-full bg-[#16a34a] p-3 text-white shadow-lg ring-2 ring-white transition-all hover:-translate-y-0.5 hover:bg-[#15803d] hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-green sm:right-6 sm:bottom-6 sm:pr-4"
    >
      <img
        src={whatsapp}
        alt=""
        width="32"
        height="32"
        className="h-8 w-8 shrink-0"
      />
      <span className="hidden text-sm font-semibold tracking-tight sm:inline">
        WhatsApp Us
      </span>
    </a>
  );
};

export default WhatsAppButton;
