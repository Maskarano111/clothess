import { MessageCircle } from 'lucide-react';
import { BOUTIQUE_CONTACT } from '../data/catalog';
import { buildWhatsAppUrl } from '../utils/boutique';

export function FloatingWhatsApp() {
  const url = buildWhatsAppUrl(
    `Hello ${BOUTIQUE_CONTACT.curatorName}! I need quick assistance from Frem's Exclusives.`,
  );

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat with ${BOUTIQUE_CONTACT.curatorName} on WhatsApp`}
      className="fixed bottom-5 right-5 z-30 inline-flex h-12 items-center gap-2 rounded-full border border-[#D4AF37]/50 bg-[#120612] px-4 text-xs font-semibold text-white shadow-xl shadow-black/30 transition-all duration-150 hover:-translate-y-0.5 hover:border-[#FF1493] hover:bg-[#E0115F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF1493] sm:px-5"
    >
      <MessageCircle className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
      <span className="hidden sm:inline">WhatsApp Concierge</span>
    </a>
  );
}
