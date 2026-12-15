import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Clock,
  ExternalLink,
  Gift,
  Heart,
  MapPin,
  RotateCcw,
  Shirt,
  Sparkles,
} from 'lucide-react';
import type {
  InvitationContent,
  RsvpSubmission,
  SupportedLanguage,
} from '../../../types/invitation';
import { buildMapsUrl } from '../../registry';
import { CustomRsvpForm } from '../../../components/rsvp/CustomRsvpForm';
import { CustomFeaturePhoto } from '../../../components/media/CustomFeaturePhoto';

interface VelvetUnveilChaptersProps {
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

const VELVET_SWATCHES = [
  { name: 'Midnight Velvet', hex: '#143154' },
  { name: 'Antique Gold', hex: '#C89B48' },
  { name: 'Dusty Blush', hex: '#D2A6A2' },
  { name: 'Garden Sage', hex: '#8FA38A' },
  { name: 'Ivory Silk', hex: '#FAF4E8' },
];

export const VelvetUnveilChapters: React.FC<VelvetUnveilChaptersProps> = ({
  templateId,
  content,
  onSubmitRsvp,
  onReplayOpening,
}) => {
  const [countdown, setCountdown] = useState<CountdownParts>(() =>
    computeCountdown(content.weddingIsoDate),
  );
  const [zipperProgress, setZipperProgress] = useState(0);
  const [keepsakeOpen, setKeepsakeOpen] = useState(false);

  useEffect(() => {
    setCountdown(computeCountdown(content.weddingIsoDate));
    const timer = window.setInterval(() => {
      setCountdown(computeCountdown(content.weddingIsoDate));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [content.weddingIsoDate]);

  const isUnzipped = zipperProgress >= 65;

  const handleToggleZipper = () => {
    setZipperProgress((prev) => (prev >= 65 ? 0 : 100));
  };

  const venueMapsUrl = buildMapsUrl(
    content.venueName,
    content.venueLocation,
    content.mapsUrl,
  );

  return (
    <div className="relative w-full overflow-x-hidden bg-gradient-to-b from-[#FAF4E8] via-[#F6EEE0] to-[#EFE4D0] pb-24 text-[#182A44]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-50"
        style={{
          backgroundImage:
            'radial-gradient(circle at 18% 12%, rgba(200,155,72,0.16) 0%, transparent 42%), radial-gradient(circle at 82% 45%, rgba(20,49,84,0.08) 0%, transparent 45%), radial-gradient(circle at 22% 84%, rgba(210,166,162,0.18) 0%, transparent 46%)',
        }}
      />

      <div className="relative mx-auto flex max-w-xl flex-col gap-12 px-5 pt-10 sm:px-7">
        {/* ======================== 1. INTERACTIVE 3D BRASS ZIPPER & LANTERN COUNTDOWN ======================== */}
        <section
          data-edit-section="countdown"
          className="relative overflow-hidden rounded-3xl border border-[#D8C5A0] bg-white/95 p-6 shadow-[0_18px_40px_rgba(20,49,84,0.12)]"
        >
          <div className="flex flex-col items-center text-center">
            {/* 3D Swaying Brass Garden Lantern */}
            <div className="animate-lantern-sway-3d mb-2 flex flex-col items-center">
              <span className="h-4 w-[1.5px] bg-[#C89B48]" aria-hidden="true" />
              <div className="flex h-11 w-9 items-center justify-center rounded-b-xl rounded-t-md border-2 border-[#C89B48] bg-gradient-to-b from-[#FFF3C4] via-[#F5CF76] to-[#D99B29] shadow-[0_0_24px_rgba(245,207,118,0.65)]">
                <Sparkles className="h-4 w-4 text-[#7C4F10]" />
              </div>
            </div>

            <span className="font-ui text-[10px] font-bold tracking-[0.26em] text-[#9E7328] uppercase">
              Under the Lantern Arch
            </span>
            <h2 className="font-editorial mt-1 text-2xl font-bold text-[#143154]">
              {content.partnerOne} &amp; {content.partnerTwo}
            </h2>
            <p className="font-ui mt-1 text-xs text-[#546780]">
              {content.familiesLineOne}
              {content.familiesLineTwo ? ` · ${content.familiesLineTwo}` : ''}
            </p>

            {/* Interactive 3D Midnight Velvet Zipper Pull Reveal */}
            <div className="mt-5 w-full" style={{ perspective: '1000px' }}>
              <div className="relative h-36 w-full overflow-hidden rounded-2xl border border-[#C89B48]/70 bg-gradient-to-b from-[#FFFBF2] to-[#F4E8D2] shadow-[inset_0_2px_18px_rgba(200,155,72,0.2)]">
                {/* Inner Revealed Engagement Note */}
                <div className="flex h-full flex-col items-center justify-center px-6 text-center">
                  <Heart className="h-5 w-5 text-[#B68635]" />
                  <p className="font-editorial mt-1.5 text-base font-bold text-[#143154]">
                    {content.monogram}
                  </p>
                  <p className="font-ui mt-1 max-w-xs text-xs leading-relaxed text-[#465A73]">
                    {content.celebrationDetails}
                  </p>
                </div>

                {/* Left Parting Midnight Velvet Curtain */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-0 w-1/2 border-r-2 border-dashed border-[#D9AF5B] bg-gradient-to-br from-[#16365C] via-[#0F2642] to-[#0A1A2E] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  style={{
                    transformOrigin: 'left center',
                    transform: `translateX(${-zipperProgress * 0.92}%) rotateY(${zipperProgress * 0.28}deg)`,
                  }}
                />
                {/* Right Parting Midnight Velvet Curtain */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 right-0 w-1/2 border-l-2 border-dashed border-[#D9AF5B] bg-gradient-to-bl from-[#16365C] via-[#0F2642] to-[#0A1A2E] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  style={{
                    transformOrigin: 'right center',
                    transform: `translateX(${zipperProgress * 0.92}%) rotateY(${-zipperProgress * 0.28}deg)`,
                  }}
                />

                {/* Gleaming Brass Zipper Pull Tab */}
                <button
                  type="button"
                  onClick={handleToggleZipper}
                  aria-pressed={isUnzipped}
                  aria-label={isUnzipped ? 'Zip midnight velvet curtain closed' : 'Unzip midnight velvet curtain to reveal engagement toast'}
                  className="absolute left-1/2 z-10 flex h-11 w-9 -translate-x-1/2 cursor-pointer flex-col items-center justify-center rounded-b-xl rounded-t-md border border-[#F8E4B0] bg-gradient-to-b from-[#EED089] via-[#C89B48] to-[#986D24] shadow-[0_6px_18px_rgba(0,0,0,0.45)] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5DFAA]"
                  style={{
                    top: `${16 + zipperProgress * 0.56}%`,
                  }}
                >
                  <span className="h-1.5 w-3 rounded-full bg-[#694810]" />
                  <span className="mt-1 h-3 w-3 rounded-sm border border-[#FFF5D6]/80" />
                </button>
              </div>

              <div className="mt-2.5 flex items-center justify-between gap-3 px-1">
                <label
                  htmlFor="velvet-zipper-slider"
                  className="font-ui text-[10px] font-bold tracking-[0.18em] text-[#143154] uppercase"
                >
                  {isUnzipped ? 'Velvet Unveiled' : 'Slide or Tap Brass Zipper'}
                </label>
                <input
                  id="velvet-zipper-slider"
                  type="range"
                  min={0}
                  max={100}
                  value={zipperProgress}
                  onChange={(e) => setZipperProgress(Number(e.target.value))}
                  aria-label="Unzip the midnight velvet curtain"
                  className="h-1.5 w-36 cursor-pointer accent-[#C89B48]"
                />
              </div>
            </div>

            {/* Tabular Countdown Grid */}
            <div className="mt-6 grid w-full grid-cols-4 gap-2.5">
              {[
                { label: 'Days', value: countdown.days },
                { label: 'Hours', value: countdown.hours },
                { label: 'Mins', value: countdown.minutes },
                { label: 'Secs', value: countdown.seconds },
              ].map((unit) => (
                <div
                  key={unit.label}
                  className="flex flex-col items-center rounded-2xl border border-[#DFCEAD] bg-[#FAF4E8] px-2 py-3.5"
                >
                  <span className="font-editorial text-2xl leading-none font-bold tabular-nums text-[#143154]">
                    {String(unit.value).padStart(2, '0')}
                  </span>
                  <span className="font-ui mt-1 text-[9px] font-semibold tracking-[0.18em] text-[#9E7328] uppercase">
                    {unit.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ======================== 2. OUR PROPOSAL STORY ======================== */}
        <section data-edit-section="story" className="space-y-5">
          <div className="text-center">
            <span className="font-ui text-[10px] font-bold tracking-[0.24em] text-[#9E7328] uppercase">
              Our Love Story
            </span>
            <h2 className="font-editorial mt-1 text-2xl font-bold text-[#143154]">
              Chapters Leading to Yes
            </h2>
          </div>

          <CustomFeaturePhoto
            override={content.customImages?.['story-feature-photo']}
            alt={`${content.partnerOne} and ${content.partnerTwo} engagement portrait`}
            borderClassName="border-[#D8C5A0]"
          />

          <div className="space-y-3.5">
            {content.loveStory.map((chapter, idx) => (
              <motion.article
                key={chapter.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.42, delay: idx * 0.06 }}
                className="rounded-2xl border border-[#DFCEAD] bg-white/95 p-5 shadow-[0_10px_24px_rgba(20,49,84,0.08)]"
              >
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-ui text-[10px] font-bold tracking-[0.2em] text-[#9E7328] uppercase">
                    {chapter.chapter} · {chapter.year}
                  </span>
                  <span className="font-ui text-[11px] font-medium text-[#546780]">
                    {chapter.location}
                  </span>
                </div>
                <h3 className="font-editorial mt-1.5 text-lg font-bold text-[#143154]">
                  {chapter.title}
                </h3>
                <p className="font-ui mt-1.5 text-sm leading-relaxed text-[#3E516B]">
                  {chapter.story}
                </p>
              </motion.article>
            ))}
          </div>
        </section>

        {/* ======================== 3. TWILIGHT GARDEN WELCOME ======================== */}
        <section
          data-edit-section="welcome"
          className="relative overflow-hidden rounded-3xl border border-[#C89B48]/70 bg-gradient-to-br from-[#16365C] via-[#112A48] to-[#0B1C32] p-6 text-[#FAF4E8] shadow-[0_18px_36px_rgba(10,26,46,0.32)]"
        >
          <div className="flex items-start gap-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#C89B48] text-[#0E2038] shadow">
              <Sparkles className="h-5 w-5" />
            </div>
            <div className="min-w-0 flex-1">
              <span className="font-ui text-[10px] font-bold tracking-[0.22em] text-[#F5DFAA] uppercase">
                Garden Aperitif
              </span>
              <h2 className="font-editorial mt-0.5 text-xl font-bold text-white">
                {content.welcomeEventTitle}
              </h2>
              <p className="font-ui mt-1 text-xs font-semibold text-[#F5DFAA]">
                {content.welcomeEventDate}
              </p>
              <p className="font-ui mt-0.5 text-xs text-[#C7D4E5]">
                {content.welcomeEventVenue}
              </p>
              <p className="font-ui mt-2.5 text-sm leading-relaxed text-[#EFF4FA]">
                {content.welcomeEventNote}
              </p>
            </div>
          </div>
        </section>

        {/* ======================== 4. CELEBRATION SCHEDULE ======================== */}
        <section data-edit-section="timeline" className="space-y-4">
          <div className="text-center">
            <span className="font-ui text-[10px] font-bold tracking-[0.24em] text-[#9E7328] uppercase">
              Evening Itinerary
            </span>
            <h2 className="font-editorial mt-1 text-2xl font-bold text-[#143154]">
              Celebration Schedule
            </h2>
          </div>

          <div className="relative space-y-3 pl-7">
            <div
              aria-hidden="true"
              className="absolute top-3 bottom-3 left-3 w-0.5 bg-gradient-to-b from-[#C89B48] via-[#143154] to-[#D2A6A2]"
            />
            {content.timeline.map((item) => (
              <div
                key={item.id}
                className="relative rounded-2xl border border-[#DFCEAD] bg-white/95 p-4 shadow-[0_8px_20px_rgba(20,49,84,0.07)]"
              >
                <span
                  aria-hidden="true"
                  className="absolute top-4 -left-[26px] flex h-5 w-5 items-center justify-center rounded-full border-2 border-[#FAF4E8] bg-[#143154] text-[#F5DFAA] shadow"
                >
                  <Clock className="h-2.5 w-2.5" />
                </span>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-editorial text-base font-bold text-[#143154]">
                    {item.title}
                  </h3>
                  <span className="font-ui text-xs font-bold tabular-nums text-[#9E7328]">
                    {item.time}
                  </span>
                </div>
                <p className="font-ui mt-1 text-xs leading-relaxed text-[#4E6078]">
                  {item.subtitle}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ======================== 5. ATTIRE & DIRECTIONS ======================== */}
        <section
          data-edit-section="attire"
          className="rounded-3xl border border-[#DFCEAD] bg-white/95 p-6 shadow-[0_12px_28px_rgba(20,49,84,0.08)]"
        >
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EDF2F8] text-[#143154]">
              <Shirt className="h-5 w-5" />
            </div>
            <div>
              <span className="font-ui text-[10px] font-bold tracking-[0.22em] text-[#9E7328] uppercase">
                Evening Dress Code
              </span>
              <h2 className="font-editorial text-xl font-bold text-[#143154]">
                {content.dressCodeTitle}
              </h2>
            </div>
          </div>

          <p className="font-ui mt-3 text-sm leading-relaxed text-[#3E516B]">
            {content.dressCodeSubtitle}
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-3">
            {VELVET_SWATCHES.map((swatch) => (
              <div key={swatch.name} className="flex items-center gap-1.5">
                <span
                  className="h-5 w-5 rounded-full border border-[#C89B48]/70 shadow-sm"
                  style={{ backgroundColor: swatch.hex }}
                />
                <span className="font-ui text-[11px] font-medium text-[#3E516B]">
                  {swatch.name}
                </span>
              </div>
            ))}
          </div>
        </section>

        <section
          data-edit-section="stay"
          className="rounded-3xl border border-[#DFCEAD] bg-white/95 p-6 shadow-[0_12px_28px_rgba(20,49,84,0.08)]"
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EDF2F8] text-[#143154]">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <span className="font-ui text-[10px] font-bold tracking-[0.22em] text-[#9E7328] uppercase">
                  Venue &amp; Stays
                </span>
                <h2 className="font-editorial text-xl font-bold text-[#143154]">
                  Courtyard Directions
                </h2>
              </div>
            </div>
            <a
              href={venueMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-ui inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-[#143154] px-3 text-xs font-semibold text-[#FAF4E8] transition-opacity hover:opacity-90"
            >
              <MapPin className="h-3.5 w-3.5" />
              <span>Map</span>
            </a>
          </div>

          <p className="font-ui mt-3 text-sm leading-relaxed text-[#3E516B]">
            {content.stayIntro}
          </p>

          <CustomFeaturePhoto
            override={content.customImages?.['venue-feature-photo']}
            alt={`${content.venueName} garden pavilion photo`}
            borderClassName="border-[#D8C5A0]"
          />

          <div className="mt-4 space-y-2.5">
            {content.hotels.map((spot) => (
              <div
                key={spot.id}
                className="flex items-start justify-between gap-3 rounded-2xl border border-[#E5D7BC] bg-[#FAF4E8] p-3.5"
              >
                <div className="min-w-0">
                  <h3 className="font-editorial text-base font-bold text-[#143154]">
                    {spot.name}
                  </h3>
                  <p className="font-ui text-[11px] font-semibold text-[#9E7328]">
                    {spot.distance}
                  </p>
                  <p className="font-ui mt-1 text-xs text-[#4E6078]">
                    {spot.note}
                  </p>
                </div>
                {spot.mapsUrl && (
                  <a
                    href={spot.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open directions for ${spot.name}`}
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#D8C5A0] bg-white text-[#143154]"
                  >
                    <ExternalLink className="h-4 w-4" />
                  </a>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* ======================== 6. INTERACTIVE 3D DOUBLE-DOOR VELVET KEEPSAKE BOX ======================== */}
        <section
          data-edit-section="gift"
          className="rounded-3xl border border-[#D8C5A0] bg-white/95 p-6 text-center shadow-[0_14px_32px_rgba(20,49,84,0.1)]"
        >
          <span className="font-ui text-[10px] font-bold tracking-[0.24em] text-[#9E7328] uppercase">
            Keepsake &amp; Wishes
          </span>
          <h2 className="font-editorial mt-1 text-2xl font-bold text-[#143154]">
            {content.giftHeadline}
          </h2>
          <p className="font-ui mx-auto mt-2 max-w-md text-sm text-[#3E516B]">
            {content.giftNote}
          </p>

          <div className="mx-auto mt-6 max-w-xs" style={{ perspective: '1000px' }}>
            <button
              type="button"
              onClick={() => setKeepsakeOpen((prev) => !prev)}
              aria-pressed={keepsakeOpen}
              aria-label="Open the midnight velvet double-door keepsake box"
              className="relative h-44 w-full cursor-pointer overflow-hidden rounded-2xl border-2 border-[#C89B48] bg-gradient-to-b from-[#FFFBF2] to-[#F3E6CE] text-center shadow-[0_14px_30px_rgba(20,49,84,0.2)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#143154]"
            >
              {/* Inside Gold-Foiled Registry Card */}
              <div className="flex h-full flex-col items-center justify-center px-5">
                <div className="flex items-center justify-center gap-1.5 text-[#9E7328]">
                  <Gift className="h-4 w-4" />
                  <span className="font-ui text-[10px] font-bold tracking-[0.2em] uppercase">
                    {content.giftRegistryLabel}
                  </span>
                </div>
                <p className="font-ui mt-2 text-xs leading-relaxed text-[#182A44]">
                  {content.giftRegistryDetails}
                </p>
                <span className="font-ui mt-3 text-[10px] font-bold tracking-[0.16em] text-[#9E7328] uppercase">
                  Tap to Close Velvet Box
                </span>
              </div>

              {/* Left 3D Swinging Midnight Velvet Door */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 flex w-1/2 items-center justify-end border-r border-[#C89B48] bg-gradient-to-br from-[#16365C] to-[#0B1C32] pr-2 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{
                  transformOrigin: 'left center',
                  transform: keepsakeOpen ? 'rotateY(-112deg)' : 'rotateY(0deg)',
                }}
              >
                <span className="h-7 w-1.5 rounded-full bg-[#E6C577]" />
              </div>

              {/* Right 3D Swinging Midnight Velvet Door */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 right-0 flex w-1/2 items-center justify-start border-l border-[#C89B48] bg-gradient-to-bl from-[#16365C] to-[#0B1C32] pl-2 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{
                  transformOrigin: 'right center',
                  transform: keepsakeOpen ? 'rotateY(112deg)' : 'rotateY(0deg)',
                }}
              >
                <span className="h-7 w-1.5 rounded-full bg-[#E6C577]" />
              </div>

              {/* Center Prompt Overlay When Closed */}
              {!keepsakeOpen && (
                <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-[#FAF4E8]">
                  <span className="font-editorial text-lg font-bold drop-shadow">
                    {content.partnerOne} &amp; {content.partnerTwo}
                  </span>
                  <span className="font-ui mt-1 text-[10px] font-bold tracking-[0.2em] text-[#F5DFAA] uppercase">
                    Tap to Open Keepsake Box
                  </span>
                </div>
              )}
            </button>
          </div>
        </section>

        {/* ======================== 7. ENGAGEMENT RSVP ======================== */}
        {content.rsvpEnabled && (
          <section
            data-edit-section="rsvp"
            className="rounded-3xl border border-[#DFCEAD] bg-white/95 p-6 shadow-[0_14px_30px_rgba(20,49,84,0.1)]"
          >
            <div className="mb-5 text-center">
              <span className="font-ui text-[10px] font-bold tracking-[0.24em] text-[#9E7328] uppercase">
                Kindly Reply
              </span>
              <h2 className="font-editorial mt-1 text-2xl font-bold text-[#143154]">
                Engagement RSVP
              </h2>
              <p className="font-ui mt-1 text-xs text-[#546780]">
                {content.rsvpDeadline}
              </p>
            </div>

            <CustomRsvpForm
              templateId={templateId}
              content={content}
              onSubmitRsvp={onSubmitRsvp}
              idPrefix="velvet-unveil"
            />
          </section>
        )}

        {/* Footer & Replay */}
        <footer className="flex flex-col items-center gap-3 pt-2 text-center">
          <p className="font-editorial text-sm italic text-[#4E6078]">
            {content.additionalMessage}
          </p>
          {onReplayOpening && (
            <button
              type="button"
              onClick={onReplayOpening}
              className="font-ui inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-full border border-[#C89B48] bg-white px-5 text-xs font-semibold tracking-[0.16em] text-[#143154] uppercase shadow-sm transition-transform active:scale-95"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Replay Velvet Unveil</span>
            </button>
          )}
        </footer>
      </div>
    </div>
  );
};
