import React from "react";

export function LandingWhatsAppFloat() {
  const whatsappNumber = "2290143405361";
  const defaultMessage = encodeURIComponent(
    "Bonjour Oresto ! Je souhaite avoir des informations pour mettre en ligne mon établissement (Restaurant / Boutique / Hôtel)."
  );
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${defaultMessage}`;

  return (
    <div className="fixed bottom-5 left-4 sm:left-6 z-50 pointer-events-auto">
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="group inline-flex items-center gap-2.5 h-12 px-3.5 sm:px-4 rounded-full bg-[#141210] hover:bg-[#25D366] text-white border border-white/15 shadow-xl transition-all duration-200 hover:scale-105 active:scale-95"
        aria-label="Contacter le support Oresto sur WhatsApp"
      >
        <span className="relative flex items-center justify-center w-7 h-7 rounded-full bg-[#25D366] group-hover:bg-white text-white group-hover:text-[#141210] transition-colors">
          <i className="fa-brands fa-whatsapp text-base" />
        </span>
        <span className="hidden sm:inline text-xs font-sub font-bold pr-1">
          Support WhatsApp
        </span>
      </a>
    </div>
  );
}

export default LandingWhatsAppFloat;
