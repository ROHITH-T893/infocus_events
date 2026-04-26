"use client";

import { MessageCircleMore } from "lucide-react";

const whatsappLink =
  "https://wa.me/919841168089?text=Hi%20InFocus%20Team%2C%20I%20need%20help%20planning%20an%20event.";

export default function FloatingWhatsApp() {
  return (
    <a
      href={whatsappLink}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-full border border-[#1db954] bg-[#25d366] px-4 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#07381b] shadow-[0_14px_30px_rgba(37,211,102,0.25)] transition-transform hover:-translate-y-1"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircleMore size={16} />
      WhatsApp
    </a>
  );
}
