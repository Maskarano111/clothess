import { Clock, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BOUTIQUE_CONTACT, SOCIAL_CHANNELS } from '../data/catalog';
import { buildWhatsAppUrl } from '../utils/boutique';
import { BrandMark } from './BrandMark';

export function Footer() {
  const directWhatsApp = buildWhatsAppUrl(
    `Hello ${BOUTIQUE_CONTACT.curatorName}! I'd like to inquire about prices and availability at Frem's Exclusives.`,
  );

  return (
    <footer id="contact" className="bg-[#120612] text-white">
      {/* Prominent DM for Prices & Inquiries Banner */}
      <div className="border-b border-white/10 bg-gradient-to-r from-[#240920] via-[#3A0C2A] to-[#1D081D]">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-center lg:px-8">
          <div>
            <p className="text-xs font-semibold tracking-[0.22em] text-[#D4AF37]">
              Direct Concierge · {BOUTIQUE_CONTACT.curatorName}
            </p>
            <h2 className="mt-1.5 font-serif text-2xl font-bold text-white sm:text-3xl">
              DM for Prices &amp; Inquiries!
            </h2>
            <p className="mt-1 text-sm text-white/75">
              Instant size checks, custom requests, and nationwide courier bookings via
              WhatsApp or direct call.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={directWhatsApp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-[#E0115F] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#FF1493]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              WhatsApp {BOUTIQUE_CONTACT.phoneDisplay}
            </a>

            <a
              href={`tel:+${BOUTIQUE_CONTACT.whatsappDigits}`}
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-[#D4AF37]/60 px-5 py-3 text-sm font-semibold text-[#F8E7B9] transition-colors hover:bg-[#D4AF37]/15"
            >
              <Phone className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
              Call Boutique
            </a>
          </div>
        </div>
      </div>

      {/* Main Footer Grid */}
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div>
            <BrandMark light />
            <p className="mt-4 text-sm leading-relaxed text-white/70">
              Elevate Your Style with curated luxury heels, structured leather handbags, and
              contemporary unisex clothing delivered nationwide.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif text-base font-semibold text-white">Quick Links</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/70">
              <li>
                <a href="#home" className="transition-colors hover:text-[#FF4DA6]">
                  Home
                </a>
              </li>
              <li>
                <a href="#categories" className="transition-colors hover:text-[#FF4DA6]">
                  Featured Collections
                </a>
              </li>
              <li>
                <a href="#catalog" className="transition-colors hover:text-[#FF4DA6]">
                  Full Style Catalog
                </a>
              </li>
              <li>
                <a href="#about" className="transition-colors hover:text-[#FF4DA6]">
                  Atelier Standard
                </a>
              </li>
            </ul>
          </div>

          {/* Hours & Delivery Policy */}
          <div>
            <h3 className="font-serif text-base font-semibold text-white">
              Hours &amp; Delivery
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-white/70">
              <li className="flex items-start gap-2.5">
                <Clock
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]"
                  aria-hidden="true"
                />
                <span>{BOUTIQUE_CONTACT.hours}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]"
                  aria-hidden="true"
                />
                <span>
                  {BOUTIQUE_CONTACT.city} — {BOUTIQUE_CONTACT.deliveryPromise}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]"
                  aria-hidden="true"
                />
                <a
                  href={`tel:+${BOUTIQUE_CONTACT.whatsappDigits}`}
                  className="tabular-nums transition-colors hover:text-[#FF4DA6]"
                >
                  {BOUTIQUE_CONTACT.phoneDisplay}
                </a>
              </li>
            </ul>
          </div>

          {/* Social Handles */}
          <div>
            <h3 className="font-serif text-base font-semibold text-white">
              Connect With Us
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/70">
              {SOCIAL_CHANNELS.map((social) => (
                <li key={social.id}>
                  <a
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 transition-colors hover:text-[#FF4DA6]"
                  >
                    <span className="text-xs font-semibold text-[#D4AF37]">
                      {social.platform}:
                    </span>
                    <span>{social.handle}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/50 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {BOUTIQUE_CONTACT.brandName}. All rights reserved.
          </p>
          <p>Curated by {BOUTIQUE_CONTACT.curatorName} · Elevate Your Style</p>
        </div>
      </div>
    </footer>
  );
}
