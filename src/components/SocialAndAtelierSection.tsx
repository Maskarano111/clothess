import { ArrowUpRight, Star } from 'lucide-react';
import {
  BOUTIQUE_CONTACT,
  CUSTOMER_REVIEWS,
  HERO_MEDIA,
  SOCIAL_CHANNELS,
} from '../data/catalog';
import { ResilientImage } from './ResilientImage';

export function SocialAndAtelierSection() {
  return (
    <>
      {/* About & Atelier Promise */}
      <section
        id="about"
        className="relative overflow-hidden bg-[#120612] py-16 text-white sm:py-24"
      >
        <div
          aria-hidden="true"
          className="halftone-dark pointer-events-none absolute right-0 top-0 h-56 w-56 opacity-60"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <div className="h-full overflow-hidden rounded-t-[160px] rounded-b-2xl border border-[#D4AF37]/30 bg-[#1E0B1E]">
                <div className="aspect-[4/4.5] w-full lg:aspect-auto lg:h-full">
                  <ResilientImage
                    src={HERO_MEDIA.boutiqueSalon}
                    alt="Inside Frem's Exclusives boutique atelier"
                    className="h-full w-full object-cover object-left"
                  />
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-center lg:col-span-7">
              <p className="text-xs font-semibold tracking-[0.22em] text-[#D4AF37]">
                The Atelier Standard
              </p>
              <h2 className="mt-3 font-serif text-3xl font-bold leading-tight text-white sm:text-4xl [text-wrap:balance]">
                Personally Curated by {BOUTIQUE_CONTACT.curatorName} for Discerning
                Wardrobes
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/80">
                Every stiletto heel, structured leather handbag, and contemporary unisex
                garment at Frem&apos;s Exclusives is sourced in limited runs and inspected
                individually before dispatch. Shop online and confirm sizing, shade, and
                express delivery directly with our stylist team on WhatsApp.
              </p>

              <div className="mt-9 grid grid-cols-1 gap-6 border-t border-white/15 pt-8 sm:grid-cols-3">
                <div>
                  <p className="font-serif text-2xl font-bold text-[#FF4DA6] tabular-nums">
                    Same Day
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-white/70">
                    Dispatch across Accra &amp; Tema for orders confirmed before 3 PM
                  </p>
                </div>
                <div>
                  <p className="font-serif text-2xl font-bold text-[#D4AF37] tabular-nums">
                    24–48 hrs
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-white/70">
                    Tracked courier delivery to Kumasi, Takoradi, Cape Coast &amp; nationwide
                  </p>
                </div>
                <div>
                  <p className="font-serif text-2xl font-bold text-white tabular-nums">
                    1-on-1 Fit
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-white/70">
                    Direct WhatsApp measurements, video checks &amp; styling guidance
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* As Seen on Socials & Client Reviews */}
      <section className="relative overflow-hidden bg-[#FFF0F5] py-16 sm:py-24">
        <div
          aria-hidden="true"
          className="halftone-blush pointer-events-none absolute left-0 top-0 h-44 w-44 opacity-70"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Customer Reviews */}
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] text-[#E0115F]">
                Client Impressions
              </p>
              <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-[#120612] sm:text-4xl [text-wrap:balance]">
                Trusted by Style Leaders Nationwide
              </h2>
            </div>
            <p className="text-sm text-[#120612]/65">
              Verified WhatsApp boutique orders across Ghana
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {CUSTOMER_REVIEWS.map((review) => (
              <figure
                key={review.id}
                className="flex flex-col justify-between rounded-2xl border border-[#120612]/10 bg-white p-6"
              >
                <div>
                  <div
                    className="flex items-center gap-1"
                    aria-label={`${review.rating} out of 5 stars`}
                  >
                    {Array.from({ length: review.rating }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="h-4 w-4 fill-[#D4AF37] text-[#D4AF37]"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <blockquote className="mt-4 text-sm leading-relaxed text-[#120612]/80">
                    &ldquo;{review.quote}&rdquo;
                  </blockquote>
                </div>

                <figcaption className="mt-6 border-t border-[#120612]/10 pt-4">
                  <p className="font-serif text-base font-semibold text-[#120612]">
                    {review.author}
                  </p>
                  <p className="mt-0.5 text-xs text-[#120612]/60">
                    {review.location} · {review.purchasedItem}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>

          {/* As Seen on Socials Feed Grid */}
          <div className="mt-16 border-t border-[#120612]/10 pt-14">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-semibold tracking-[0.2em] text-[#E0115F]">
                  As Seen on Socials
                </p>
                <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-[#120612] sm:text-4xl [text-wrap:balance]">
                  Follow Our Latest Drops
                </h2>
              </div>
              <p className="text-sm text-[#120612]/70">
                Daily unboxings, real-life fittings &amp; restock alerts
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {SOCIAL_CHANNELS.map((channel) => (
                <a
                  key={channel.id}
                  href={channel.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative overflow-hidden rounded-2xl border border-[#120612]/10 bg-[#120612] text-white transition-transform duration-200 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E0115F]"
                >
                  <div className="aspect-[4/4.6] w-full overflow-hidden">
                    <ResilientImage
                      src={channel.image}
                      alt={`${channel.platform} ${channel.handle} — ${channel.caption}`}
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#120612] via-[#120612]/40 to-transparent"
                    />
                  </div>

                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <p className="text-[11px] font-semibold uppercase tracking-widest text-[#D4AF37]">
                      {channel.platform}
                    </p>
                    <p className="mt-1 flex items-center justify-between gap-2 font-serif text-lg font-semibold text-white">
                      <span className="truncate">{channel.handle}</span>
                      <ArrowUpRight
                        className="h-4 w-4 shrink-0 text-[#FF4DA6] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </p>
                    <p className="mt-1 text-xs leading-snug text-white/75">
                      {channel.caption}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
