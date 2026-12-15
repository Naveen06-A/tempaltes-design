import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Clock,
  ExternalLink,
  Gem,
  Gift,
  Heart,
  MapPin,
  RotateCcw,
  Shirt,
  Sparkles,
  Sun,
  Wine,
} from 'lucide-react';
import type {
  InvitationContent,
  RsvpSubmission,
  SupportedLanguage,
} from '../../../types/invitation';
import { buildMapsUrl } from '../../registry';
import { CustomRsvpForm } from '../../../components/rsvp/CustomRsvpForm';
import { CustomFeaturePhoto } from '../../../components/media/CustomFeaturePhoto';

interface GoldenMeadowChaptersProps {
  templateId: string;
  content: InvitationContent;
  onSubmitRsvp: (submission: RsvpSubmission) => void;
  onOpenRsvp?: () => void;
  onChangeLanguage?: (lang: SupportedLanguage) => void;
  onReplayOpening?: () => void;
}

interface CountdownParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function computeCountdown(isoDate: string): CountdownParts {
  const target = new Date(isoDate).getTime();
  const diff = Math.max(0, (Number.isNaN(target) ? Date.now() : target) - Date.now());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

const MEADOW_SWATCHES = [
  { name: 'Terracotta', hex: '#B96448' },
  { name: 'Dusty Rose', hex: '#D48A84' },
  { name: 'Sage Leaf', hex: '#6B8C6E' },
  { name: 'Champagne', hex: '#C9994A' },
  { name: 'Warm Linen', hex: '#F3E5CE' },
];

export const GoldenMeadowChapters: React.FC<GoldenMeadowChaptersProps> = ({
  templateId,
  content,
  onSubmitRsvp,
  onReplayOpening,
}) => {
  const [countdown, setCountdown] = useState<CountdownParts>(() =>
    computeCountdown(content.weddingIsoDate),
  );
  const [toastCount, setToastCount] = useState(12);
  const [isClinking, setIsClinking] = useState(false);
  const [ringBoxOpen, setRingBoxOpen] = useState(false);

  useEffect(() => {
    setCountdown(computeCountdown(content.weddingIsoDate));
    const timer = window.setInterval(() => {
      setCountdown(computeCountdown(content.weddingIsoDate));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [content.weddingIsoDate]);

  const handleClinkFlutes = () => {
    setIsClinking(true);
    setToastCount((prev) => prev + 1);
    window.setTimeout(() => setIsClinking(false), 620);
  };

  const venueMapsUrl = buildMapsUrl(
    content.venueName,
    content.venueLocation,
    content.mapsUrl,
  );

  return (
    <div className="relative w-full overflow-x-hidden bg-gradient-to-b from-[#FBF3E4] via-[#FFFBF3] to-[#F2E3CB] pb-24 text-[#3E271E]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-35"
        style={{
          backgroundImage:
            'radial-gradient(circle at 18% 12%, rgba(212,138,132,0.18) 0%, transparent 40%), radial-gradient(circle at 86% 36%, rgba(201,153,74,0.18) 0%, transparent 42%), radial-gradient(circle at 22% 82%, rgba(107,140,110,0.15) 0%, transparent 44%)',
        }}
      />

      <div className="relative mx-auto flex max-w-xl flex-col gap-12 px-5 pt-10 sm:px-7">
        {/* ======================== 1. INTERACTIVE 3D CHAMPAGNE TOAST & ENGAGEMENT COUNTDOWN ======================== */}
        <section
          data-edit-section="countdown"
          className="relative overflow-hidden rounded-3xl border border-[#DFC7A8] bg-[#FFFDF8]/95 p-6 shadow-[0_18px_40px_rgba(62,39,30,0.1)]"
        >
          <div className="flex flex-col items-center text-center">
            <span className="font-ui text-[10px] font-bold tracking-[0.26em] text-[#B96448] uppercase">
              Raise a Glass Beneath the Sun
            </span>
            <h2 className="font-editorial mt-1 text-2xl font-bold text-[#3E271E]">
              {content.partnerOne} &amp; {content.partnerTwo}&apos;s Engagement Soirée
            </h2>
            <p className="font-ui mt-1 text-xs text-[#7B5949]">
              {content.familiesLineOne}
              {content.familiesLineTwo ? ` · ${content.familiesLineTwo}` : ''}
            </p>

            {/* Interactive 3D Clinking Champagne Flutes + Floating Diamond */}
            <div className="mt-5 flex flex-col items-center" style={{ perspective: '900px' }}>
              <button
                type="button"
                onClick={handleClinkFlutes}
                aria-label="Clink champagne flutes to send an engagement toast"
                className="group relative flex cursor-pointer items-center justify-center gap-4 rounded-2xl border border-[#E5CFAF] bg-gradient-to-b from-[#FFFBF2] to-[#F6E8D1] px-7 py-4 shadow-[0_10px_24px_rgba(185,100,72,0.14)] transition-shadow hover:shadow-[0_14px_28px_rgba(201,153,74,0.24)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B96448]"
              >
                <div
                  className="flex h-12 w-12 items-center justify-center rounded-full border border-[#C9994A]/70 bg-[#FFFDF8] text-[#C9994A] shadow-sm transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  style={{
                    transform: isClinking
                      ? 'translateX(10px) rotateZ(18deg) rotateY(-14deg)'
                      : 'translateX(0px) rotateZ(-4deg)',
                  }}
                >
                  <Wine className="h-6 w-6" />
                </div>

                <div className="animate-ring-glint-3d flex h-11 w-11 items-center justify-center rounded-full border border-[#E3BE73] bg-gradient-to-br from-[#FFFDF7] to-[#FCE8BE] text-[#B96448]">
                  <Gem className="h-5 w-5" />
                </div>

                <div
                  className="flex h-12 w-12 items-center justify-center rounded-full border border-[#C9994A]/70 bg-[#FFFDF8] text-[#C9994A] shadow-sm transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  style={{
                    transform: isClinking
                      ? 'translateX(-10px) rotateZ(-18deg) rotateY(14deg)'
                      : 'translateX(0px) rotateZ(4deg)',
                  }}
                >
                  <Wine className="h-6 w-6" />
                </div>
              </button>

              <p className="font-ui mt-2.5 flex items-center gap-1.5 text-[11px] font-bold tracking-[0.16em] text-[#B96448] uppercase">
                <Sparkles className="h-3.5 w-3.5 text-[#C9994A]" />
                <span>{toastCount} Champagne Toasts Clinked</span>
              </p>
              <span className="font-ui mt-0.5 text-[10px] text-[#8B6B5A]">
                Tap the flutes to send a golden sunset cheer
              </span>
            </div>

            {/* Warm Terracotta & Champagne Countdown Tiles */}
            <div className="mt-6 grid w-full grid-cols-4 gap-2.5">
              {[
                { label: 'Days', value: countdown.days },
                { label: 'Hours', value: countdown.hours },
                { label: 'Mins', value: countdown.minutes },
                { label: 'Secs', value: countdown.seconds },
              ].map((unit) => (
                <div
                  key={unit.label}
                  className="flex flex-col items-center rounded-2xl border border-[#DFC7A8] bg-gradient-to-b from-[#FAF0DF] to-[#F2E0C4] px-2 py-3.5 shadow-[0_8px_16px_rgba(62,39,30,0.08)]"
                >
                  <span className="font-editorial text-2xl leading-none font-bold tabular-nums text-[#9E4B35]">
                    {String(unit.value).padStart(2, '0')}
                  </span>
                  <span className="font-ui mt-1 text-[9px] font-semibold tracking-[0.18em] text-[#6B8C6E] uppercase">
                    {unit.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ======================== 2. OUR PROPOSAL STORY & FEATURE PHOTO ======================== */}
        <section data-edit-section="story" className="space-y-5">
          <div className="text-center">
            <span className="font-ui text-[10px] font-bold tracking-[0.24em] text-[#6B8C6E] uppercase">
              How We Got Here
            </span>
            <h2 className="font-editorial mt-1 text-2xl font-bold text-[#3E271E]">
              Our Engagement Story
            </h2>
          </div>

          <CustomFeaturePhoto
            override={content.customImages?.['story-feature-photo']}
            alt={`${content.partnerOne} and ${content.partnerTwo} engagement portrait`}
            borderClassName="border-[#DFC7A8]"
          />

          <div className="space-y-3.5" style={{ perspective: '1000px' }}>
            {content.loveStory.map((chapter, idx) => (
              <motion.article
                key={chapter.id}
                initial={{ opacity: 0, y: 18, rotateX: 8 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.48, delay: idx * 0.06 }}
                className="rounded-2xl border border-[#DFC7A8] bg-[#FFFDF8] p-5 shadow-[0_10px_24px_rgba(62,39,30,0.07)]"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-ui text-[10px] font-bold tracking-[0.22em] text-[#B96448] uppercase">
                    Chapter {chapter.chapter} · {chapter.year}
                  </span>
                  <span className="font-ui text-[11px] font-medium text-[#6B8C6E]">
                    {chapter.location}
                  </span>
                </div>
                <h3 className="font-editorial mt-1.5 text-lg font-bold text-[#3E271E]">
                  {chapter.title}
                </h3>
                <p className="font-ui mt-1.5 text-sm leading-relaxed text-[#6A4738]">
                  {chapter.story}
                </p>
              </motion.article>
            ))}
          </div>
        </section>

        {/* ======================== 3. MEADOW APERITIF WELCOME ======================== */}
        <section
          data-edit-section="welcome"
          className="relative overflow-hidden rounded-3xl border border-[#C9994A]/70 bg-gradient-to-br from-[#526E55] via-[#435D46] to-[#304533] p-6 text-[#FFFBF4] shadow-[0_16px_34px_rgba(48,69,51,0.26)]"
        >
          <div className="flex items-start gap-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#E8C57B] text-[#2F1E14] shadow">
              <Sun className="h-5 w-5" />
            </div>
            <div className="min-w-0 flex-1">
              <span className="font-ui text-[10px] font-bold tracking-[0.22em] text-[#FCE8BE] uppercase">
                Golden Hour Gathering
              </span>
              <h2 className="font-editorial mt-0.5 text-xl font-bold text-white">
                {content.welcomeEventTitle}
              </h2>
              <p className="font-ui mt-1 text-xs font-semibold text-[#E8F2E7]">
                {content.welcomeEventDate}
              </p>
              <p className="font-ui mt-0.5 text-xs text-[#C7DEC6]">
                {content.welcomeEventVenue}
              </p>
              <p className="font-ui mt-2.5 text-sm leading-relaxed text-[#F5FAF4]">
                {content.welcomeEventNote}
              </p>
            </div>
          </div>
        </section>

        {/* ======================== 4. ENGAGEMENT EVENING SCHEDULE ======================== */}
        <section data-edit-section="timeline" className="space-y-4">
          <div className="text-center">
            <span className="font-ui text-[10px] font-bold tracking-[0.24em] text-[#B96448] uppercase">
              Order of Celebration
            </span>
            <h2 className="font-editorial mt-1 text-2xl font-bold text-[#3E271E]">
              Sunset Meadow Timeline
            </h2>
          </div>

          <div className="relative space-y-3 pl-7">
            <div
              aria-hidden="true"
              className="absolute top-3 bottom-3 left-3 w-0.5 border-l-2 border-dashed border-[#C9994A]"
            />
            {content.timeline.map((item) => (
              <div
                key={item.id}
                className="relative rounded-2xl border border-[#DFC7A8] bg-[#FFFDF8] p-4 shadow-[0_6px_16px_rgba(62,39,30,0.06)]"
              >
                <span
                  aria-hidden="true"
                  className="absolute top-4 -left-[26px] flex h-5 w-5 items-center justify-center rounded-full border-2 border-[#FFFDF8] bg-[#B96448] text-[#FFFBF4] shadow"
                >
                  <Clock className="h-2.5 w-2.5" />
                </span>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-editorial text-base font-bold text-[#3E271E]">
                    {item.title}
                  </h3>
                  <span className="font-ui text-xs font-bold tabular-nums text-[#6B8C6E]">
                    {item.time}
                  </span>
                </div>
                <p className="font-ui mt-1 text-xs leading-relaxed text-[#6A4738]">
                  {item.subtitle}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ======================== 5. BOHO ATTIRE & VENUE DIRECTIONS ======================== */}
        <section
          data-edit-section="attire"
          className="rounded-3xl border border-[#DFC7A8] bg-[#FFFDF8] p-6 shadow-[0_12px_28px_rgba(62,39,30,0.07)]"
        >
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F9EAE3] text-[#B96448]">
              <Shirt className="h-5 w-5" />
            </div>
            <div>
              <span className="font-ui text-[10px] font-bold tracking-[0.22em] text-[#B96448] uppercase">
                Garden Palette
              </span>
              <h2 className="font-editorial text-xl font-bold text-[#3E271E]">
                {content.dressCodeTitle}
              </h2>
            </div>
          </div>

          <p className="font-ui mt-3 text-sm leading-relaxed text-[#6A4738]">
            {content.dressCodeSubtitle}
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-3">
            {MEADOW_SWATCHES.map((swatch) => (
              <div key={swatch.name} className="flex items-center gap-1.5">
                <span
                  className="h-5 w-5 rounded-full border-2 border-white shadow"
                  style={{ backgroundColor: swatch.hex }}
                />
                <span className="font-ui text-[11px] font-medium text-[#6A4738]">
                  {swatch.name}
                </span>
              </div>
            ))}
          </div>
        </section>

        <section
          data-edit-section="stay"
          className="rounded-3xl border border-[#DFC7A8] bg-[#FFFDF8] p-6 shadow-[0_12px_28px_rgba(62,39,30,0.07)]"
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EAF2E8] text-[#526E55]">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <span className="font-ui text-[10px] font-bold tracking-[0.22em] text-[#526E55] uppercase">
                  Travel &amp; Meadow Stays
                </span>
                <h2 className="font-editorial text-xl font-bold text-[#3E271E]">
                  Finding the Pavilion
                </h2>
              </div>
            </div>
            <a
              href={venueMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-ui inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-[#B96448] px-3 text-xs font-semibold text-[#FFFBF4] transition-opacity hover:opacity-90"
            >
              <MapPin className="h-3.5 w-3.5" />
              <span>Map</span>
            </a>
          </div>

          <p className="font-ui mt-3 text-sm leading-relaxed text-[#6A4738]">
            {content.stayIntro}
          </p>

          <CustomFeaturePhoto
            override={content.customImages?.['venue-feature-photo']}
            alt={`${content.venueName} meadow engagement venue photo`}
            borderClassName="border-[#DFC7A8]"
          />

          <div className="mt-4 space-y-2.5">
            {content.hotels.map((spot) => (
              <div
                key={spot.id}
                className="flex items-start justify-between gap-3 rounded-2xl border border-[#EAD8BE] bg-[#FBF3E4] p-3.5"
              >
                <div className="min-w-0">
                  <h3 className="font-editorial text-base font-bold text-[#3E271E]">
                    {spot.name}
                  </h3>
                  <p className="font-ui text-[11px] font-semibold text-[#6B8C6E]">
                    {spot.distance}
                  </p>
                  <p className="font-ui mt-1 text-xs text-[#6A4738]">
                    {spot.note}
                  </p>
                </div>
                {spot.mapsUrl && (
                  <a
                    href={spot.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open directions for ${spot.name}`}
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#DFC7A8] bg-white text-[#B96448]"
                  >
                    <ExternalLink className="h-4 w-4" />
                  </a>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* ======================== 6. INTERACTIVE 3D VELVET SOLITAIRE RING BOX (GIFT) ======================== */}
        <section
          data-edit-section="gift"
          className="rounded-3xl border border-[#C9994A] bg-gradient-to-b from-[#FFFDF8] to-[#F6E8D3] p-6 text-center shadow-[0_16px_34px_rgba(62,39,30,0.1)]"
        >
          <span className="font-ui text-[10px] font-bold tracking-[0.24em] text-[#B96448] uppercase">
            Velvet Keepsake Box
          </span>
          <h2 className="font-editorial mt-1 text-2xl font-bold text-[#3E271E]">
            {content.giftHeadline}
          </h2>
          <p className="font-ui mx-auto mt-2 max-w-md text-sm text-[#6A4738]">
            {content.giftNote}
          </p>

          <div className="mx-auto mt-6 max-w-xs" style={{ perspective: '1000px' }}>
            <button
              type="button"
              onClick={() => setRingBoxOpen((prev) => !prev)}
              aria-expanded={ringBoxOpen}
              className="relative w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B96448]"
            >
              {/* 3D Hinged Terracotta Velvet Ring-Box Lid */}
              <div
                className="relative z-20 flex h-16 w-full items-center justify-center rounded-t-2xl border-2 border-[#7E3926] bg-gradient-to-b from-[#B96448] to-[#8F432C] shadow-md transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{
                  transformOrigin: 'top center',
                  transform: ringBoxOpen ? 'rotateX(112deg)' : 'rotateX(0deg)',
                }}
              >
                <div className="flex items-center gap-1.5 rounded-full border border-[#FCE8BE]/80 bg-[#3E271E] px-3.5 py-1 text-[10px] font-bold tracking-[0.18em] text-[#FCE8BE] uppercase shadow">
                  <Gift className="h-3.5 w-3.5" />
                  <span>{ringBoxOpen ? 'Close Ring Box' : 'Open Velvet Ring Box'}</span>
                </div>
              </div>

              <div className="relative z-10 rounded-b-2xl border-x-2 border-b-2 border-[#7E3926] bg-[#3E271E] px-5 py-5 text-center text-[#FFFBF4] shadow-[0_14px_26px_rgba(62,39,30,0.28)]">
                {ringBoxOpen ? (
                  <div className="animate-voyage-reveal-in space-y-2 rounded-xl border border-[#C9994A]/70 bg-[#523426] p-4">
                    <div className="animate-ring-glint-3d mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-[#FCE8BE] text-[#8F432C]">
                      <Gem className="h-5 w-5" />
                    </div>
                    <p className="font-ui text-[10px] font-bold tracking-[0.2em] text-[#FCE8BE] uppercase">
                      {content.giftRegistryLabel}
                    </p>
                    <p className="font-ui text-xs leading-relaxed text-[#F8E9D8]">
                      {content.giftRegistryDetails}
                    </p>
                  </div>
                ) : (
                  <div className="flex flex-col items-center py-2">
                    <Heart className="h-5 w-5 text-[#FCE8BE]" />
                    <p className="font-ui mt-1.5 text-xs font-medium text-[#EFE0CE]">
                      Tap to open the velvet ring box &amp; view engagement wishes
                    </p>
                  </div>
                )}
              </div>
            </button>
          </div>
        </section>

        {/* ======================== 7. MULTI-GUEST ENGAGEMENT RSVP ======================== */}
        {content.rsvpEnabled && (
          <section
            data-edit-section="rsvp"
            className="rounded-3xl border border-[#DFC7A8] bg-[#FFFDF8] p-6 shadow-[0_16px_34px_rgba(62,39,30,0.09)]"
          >
            <div className="mb-5 text-center">
              <span className="font-ui text-[10px] font-bold tracking-[0.24em] text-[#B96448] uppercase">
                Celebrate With Us
              </span>
              <h2 className="font-editorial mt-1 text-2xl font-bold text-[#3E271E]">
                Engagement Soirée RSVP
              </h2>
              <p className="font-ui mt-1 text-xs text-[#7B5949]">
                {content.rsvpDeadline}
              </p>
            </div>

            <CustomRsvpForm
              templateId={templateId}
              content={content}
              onSubmitRsvp={onSubmitRsvp}
              idPrefix="golden-meadow"
            />
          </section>
        )}

        {/* Footer & Replay */}
        <footer className="flex flex-col items-center gap-3 pt-2 text-center">
          <p className="font-editorial text-sm italic text-[#6A4738]">
            {content.additionalMessage}
          </p>
          {onReplayOpening && (
            <button
              type="button"
              onClick={onReplayOpening}
              className="font-ui inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-full border border-[#DFC7A8] bg-[#FFFDF8] px-5 text-xs font-semibold tracking-[0.16em] text-[#B96448] uppercase shadow-sm transition-transform active:scale-95"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Replay Meadow Proposal</span>
            </button>
          )}
        </footer>
      </div>
    </div>
  );
};
