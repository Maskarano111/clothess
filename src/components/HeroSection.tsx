import { ArrowRight, MessageCircle } from 'lucide-react';
import { BOUTIQUE_CONTACT, HERO_MEDIA } from '../data/catalog';
import { buildWhatsAppUrl } from '../utils/boutique';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onExploreCatalog: () => void;
}

export function HeroSection({ onExploreCatalog }: HeroSectionProps) {
  const whatsappUrl = buildWhatsAppUrl(
    `Hello ${BOUTIQUE_CONTACT.curatorName}! I'd love to explore Frem's Exclusives luxury heels, stylish bags, and unisex clothing.`,
  );

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#120612] bg-[radial-gradient(ellipse_at_25%_15%,rgba(224,17,95,0.16),transparent_55%)] text-white"
    >
      {/* Subtle flyer-inspired halftone dot accent in corners */}
      <div
        aria-hidden="true"
        className="halftone-dark pointer-events-none absolute -left-8 top-8 h-56 w-56 opacity-60"
      />
      <div
        aria-hidden="true"
        className="halftone-dark pointer-events-none absolute -right-6 bottom-6 h-56 w-56 opacity-50"
      />

      <div className="relative mx-auto max-w-7xl px-4 pb-12 pt-10 sm:px-6 lg:px-8 lg:pb-16 lg:pt-14">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Column */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="mb-4 text-xs font-medium tracking-[0.22em] text-[#D4AF37]">
              Accra Luxury Atelier · Nationwide Delivery
            </p>

            <h1 className="font-serif text-[clamp(2.65rem,4.8vw,4.35rem)] font-bold leading-[1.05] tracking-tight text-white [text-wrap:balance]">
              <span className="italic font-semibold text-[#FF4DA6]">Elevate</span>{' '}
              Your Style
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
              Curated Luxury Heels, Stylish Bags, and Contemporary Unisex Clothing
              hand-selected for effortless presence from boardroom to gala evening.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onExploreCatalog}
                className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 rounded-full bg-[#E0115F] px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#E0115F]/25 transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#FF1493] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF1493]"
              >
                Explore Catalog
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 rounded-full border border-[#D4AF37]/60 bg-white/5 px-7 py-3.5 text-sm font-semibold text-[#F8E7B9] transition-all duration-150 hover:-translate-y-0.5 hover:border-[#D4AF37] hover:bg-[#D4AF37]/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
              >
                <MessageCircle className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
                Shop on WhatsApp
              </a>
            </div>

            {/* Clean unboxed trust metadata strip */}
            <div className="mt-10 border-t border-white/10 pt-6">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-medium tracking-wide text-white/80 sm:text-sm">
                <span className="text-white">Premium Quality</span>
                <span aria-hidden="true" className="text-[#D4AF37]">
                  ·
                </span>
                <span className="text-white">Nationwide Delivery</span>
                <span aria-hidden="true" className="text-[#D4AF37]">
                  ·
                </span>
                <span className="text-white">Instant WhatsApp Inquiries</span>
              </div>
            </div>
          </div>

          {/* Right Editorial Arched Boutique Visual */}
          <div className="flex lg:col-span-6">
            <div className="relative w-full overflow-hidden rounded-t-[160px] rounded-b-2xl border border-[#FF1493]/30 bg-[#1E0B1E] shadow-2xl shadow-black/50 sm:rounded-t-[210px]">
              <div className="aspect-[16/11] w-full lg:aspect-auto lg:h-full lg:min-h-[430px]">
                <ResilientImage
                  src={HERO_MEDIA.boutiqueSalon}
                  alt="Frem's Exclusives luxury boutique displaying designer stilettos, quilted handbags, and tailored unisex outerwear"
                  loading="eager"
                  className="h-full w-full object-cover object-center"
                />
              </div>

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#120612]/90 via-[#120612]/40 to-transparent"
              />
              <div className="absolute inset-x-6 bottom-5 flex items-end justify-between gap-4">
                <div>
                  <p className="text-xs font-medium tracking-widest text-[#D4AF37]">
                    Signature Collection
                  </p>
                  <p className="mt-0.5 font-serif text-lg font-semibold text-white">
                    Curated by {BOUTIQUE_CONTACT.curatorName}
                  </p>
                </div>
                <span className="hidden whitespace-nowrap text-xs font-medium text-white/80 sm:inline">
                  DM for Prices &amp; Sizing
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
