import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Clock,
  ExternalLink,
  Gem,
  Gift,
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

interface PrismHoloChaptersProps {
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

const PRISM_MODES = [
  {
    name: 'Crystal Cyan Spectrum',
    caption: 'Diamond clarity synced · Tap to shift prism',
    ringColor: '#38E8FF',
    glow: 'rgba(56, 232, 255, 0.42)',
  },
  {
    name: 'Luminous Violet Lily',
    caption: 'Evening blooms illuminated · Tap to shift prism',
    ringColor: '#E879F9',
    glow: 'rgba(232, 121, 249, 0.42)',
  },
  {
    name: 'Starlight Diamond Ice',
    caption: 'Interlocking forever bands · Tap to shift prism',
    ringColor: '#A5F3FC',
    glow: 'rgba(165, 243, 252, 0.45)',
  },
];

const PRISM_SWATCHES = [
  { name: 'Midnight Obsidian', hex: '#0D102B' },
  { name: 'Prism Cyan', hex: '#38E8FF' },
  { name: 'Violet Satin', hex: '#C026D3' },
  { name: 'Silver Mist', hex: '#CBD5E1' },
  { name: 'Crystal Ivory', hex: '#F8FAFC' },
];

export const PrismHoloChapters: React.FC<PrismHoloChaptersProps> = ({
  templateId,
  content,
  onSubmitRsvp,
  onReplayOpening,
}) => {
  const [countdown, setCountdown] = useState<CountdownParts>(() =>
    computeCountdown(content.weddingIsoDate),
  );
  const [prismModeIdx, setPrismModeIdx] = useState(0);
  const [ringRotation, setRingRotation] = useState(0);
  const [activeStoryId, setActiveStoryId] = useState<string | null>(null);
  const [vaultOpen, setVaultOpen] = useState(false);

  useEffect(() => {
    setCountdown(computeCountdown(content.weddingIsoDate));
    const timer = window.setInterval(() => {
      setCountdown(computeCountdown(content.weddingIsoDate));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [content.weddingIsoDate]);

  const activeMode = PRISM_MODES[prismModeIdx];

  const handleCyclePrism = () => {
    setRingRotation((prev) => prev + 180);
    setPrismModeIdx((prev) => (prev + 1) % PRISM_MODES.length);
  };

  const venueMapsUrl = buildMapsUrl(
    content.venueName,
    content.venueLocation,
    content.mapsUrl,
  );

  return (
    <div className="relative w-full overflow-x-hidden bg-gradient-to-b from-[#060718] via-[#0B0D28] to-[#050614] pb-24 text-[#F0F6FF]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-50"
        style={{
          backgroundImage:
            'radial-gradient(circle at 18% 12%, rgba(56,232,255,0.16) 0%, transparent 42%), radial-gradient(circle at 84% 40%, rgba(217,70,239,0.18) 0%, transparent 45%), radial-gradient(circle at 24% 82%, rgba(56,232,255,0.12) 0%, transparent 46%)',
        }}
      />

      <div className="relative mx-auto flex max-w-xl flex-col gap-12 px-5 pt-10 sm:px-7">
        {/* ======================== 1. INTERACTIVE 3D HOLOGRAPHIC RING PROJECTOR & COUNTDOWN ======================== */}
        <section
          data-edit-section="countdown"
          className="relative overflow-hidden rounded-3xl border border-[#38E8FF]/35 bg-gradient-to-b from-[#111338] to-[#08091E] p-6 shadow-[0_22px_48px_rgba(0,0,0,0.55)]"
        >
          <div className="flex flex-col items-center text-center">
            <span className="font-ui text-[10px] font-bold tracking-[0.26em] text-[#38E8FF] uppercase">
              Counting Down in Light
            </span>
            <h2 className="font-editorial mt-1 text-2xl font-bold text-[#F4F8FF]">
              {content.partnerOne} &amp; {content.partnerTwo}
            </h2>
            <p className="font-ui mt-1 text-xs text-[#9BB0DC]">
              {content.familiesLineOne}
              {content.familiesLineTwo ? ` · ${content.familiesLineTwo}` : ''}
            </p>

            {/* Interactive 3D Rotating Crystal Diamond Ring Pad */}
            <div className="mt-6 flex flex-col items-center" style={{ perspective: '1000px' }}>
              <button
                type="button"
                onClick={handleCyclePrism}
                aria-label="Rotate the 3D holographic diamond ring and shift prism color"
                className="group relative flex h-36 w-36 cursor-pointer items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#38E8FF]"
              >
                {/* 3D Orbiting Outer Hologram Ring */}
                <span
                  aria-hidden="true"
                  className="animate-holo-ring-orbit pointer-events-none absolute inset-1 rounded-full border-2 border-dashed"
                  style={{
                    borderColor: activeMode.ringColor,
                    boxShadow: `0 0 22px ${activeMode.glow}`,
                  }}
                />
                {/* Projector Base Disc */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-2 h-6 w-28 rounded-full blur-md transition-colors duration-500"
                  style={{ backgroundColor: activeMode.glow }}
                />

                {/* 3D Turning Diamond Ring Medallion */}
                <div
                  className="relative flex h-24 w-24 items-center justify-center rounded-full border border-[#38E8FF]/60 bg-[#0A0C26]/90 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  style={{
                    transform: `rotateY(${ringRotation}deg)`,
                    boxShadow: `0 0 30px ${activeMode.glow}, inset 0 0 18px ${activeMode.glow}`,
                  }}
                >
                  <svg
                    viewBox="0 0 64 64"
                    className="h-14 w-14"
                    fill="none"
                    aria-hidden="true"
                  >
                    <polygon
                      points="32,7 41,15 32,23 23,15"
                      stroke={activeMode.ringColor}
                      strokeWidth="2.2"
                      fill="rgba(56,232,255,0.22)"
                    />
                    <circle
                      cx="26"
                      cy="39"
                      r="13"
                      stroke="#38E8FF"
                      strokeWidth="2.6"
                    />
                    <circle
                      cx="38"
                      cy="39"
                      r="13"
                      stroke="#E879F9"
                      strokeWidth="2.6"
                    />
                  </svg>
                </div>
              </button>

              <p
                className="font-ui mt-2 text-[11px] font-bold tracking-[0.2em] uppercase transition-colors duration-300"
                style={{ color: activeMode.ringColor }}
              >
                {activeMode.name}
              </p>
              <span className="font-ui mt-0.5 text-[10px] text-[#9BB0DC]">
                {activeMode.caption}
              </span>
            </div>

            {/* Luminous Tabular Countdown Grid */}
            <div className="mt-6 grid w-full grid-cols-4 gap-2.5">
              {[
                { label: 'Days', value: countdown.days },
                { label: 'Hours', value: countdown.hours },
                { label: 'Mins', value: countdown.minutes },
                { label: 'Secs', value: countdown.seconds },
              ].map((unit) => (
                <div
                  key={unit.label}
                  className="flex flex-col items-center rounded-2xl border border-[#38E8FF]/30 bg-[#0A0C24] px-2 py-3.5 shadow-[inset_0_1px_14px_rgba(56,232,255,0.12)]"
                >
                  <span className="font-editorial text-2xl leading-none font-bold tabular-nums text-[#F0F6FF]">
                    {String(unit.value).padStart(2, '0')}
                  </span>
                  <span className="font-ui mt-1 text-[9px] font-semibold tracking-[0.18em] text-[#7CE8FF] uppercase">
                    {unit.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ======================== 2. INTERACTIVE 3D PRISM GLASS STORY CHAPTERS ======================== */}
        <section data-edit-section="story" className="space-y-5">
          <div className="text-center">
            <span className="font-ui text-[10px] font-bold tracking-[0.24em] text-[#E879F9] uppercase">
              Our Love Story
            </span>
            <h2 className="font-editorial mt-1 text-2xl font-bold text-[#F4F8FF]">
              Three Moments That Sparked Forever
            </h2>
          </div>

          <CustomFeaturePhoto
            override={content.customImages?.['story-feature-photo']}
            alt={`${content.partnerOne} and ${content.partnerTwo} engagement portrait`}
            borderClassName="border-[#38E8FF]/45"
          />

          <div className="space-y-3.5" style={{ perspective: '1000px' }}>
            {content.loveStory.map((chapter, idx) => {
              const isIlluminated = activeStoryId === chapter.id;
              return (
                <motion.button
                  key={chapter.id}
                  type="button"
                  onClick={() =>
                    setActiveStoryId((prev) =>
                      prev === chapter.id ? null : chapter.id,
                    )
                  }
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.42, delay: idx * 0.06 }}
                  style={{
                    transform: isIlluminated
                      ? 'rotateX(3deg) translateY(-2px)'
                      : 'rotateX(0deg)',
                  }}
                  className={`relative block w-full cursor-pointer overflow-hidden rounded-2xl border p-5 text-left transition-all duration-300 ${
                    isIlluminated
                      ? 'border-[#38E8FF] bg-[#141742] shadow-[0_14px_32px_rgba(56,232,255,0.22)]'
                      : 'border-[#38E8FF]/25 bg-[#101233] shadow-[0_12px_26px_rgba(0,0,0,0.38)] hover:border-[#E879F9]/55'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-ui text-[10px] font-bold tracking-[0.2em] text-[#38E8FF] uppercase">
                      {chapter.chapter} · {chapter.year}
                    </span>
                    <span className="font-ui text-[11px] font-medium text-[#E879F9]">
                      {chapter.location}
                    </span>
                  </div>
                  <h3 className="font-editorial mt-1.5 text-lg font-bold text-[#F4F8FF]">
                    {chapter.title}
                  </h3>
                  <p className="font-ui mt-1.5 text-sm leading-relaxed text-[#CBD8F5]">
                    {chapter.story}
                  </p>
                </motion.button>
              );
            })}
          </div>
        </section>

        {/* ======================== 3. SKYLINE ATRIUM WELCOME ======================== */}
        <section
          data-edit-section="welcome"
          className="relative overflow-hidden rounded-3xl border border-[#D946EF]/45 bg-gradient-to-br from-[#2B1044] via-[#17113A] to-[#0B1230] p-6 text-[#F4F8FF] shadow-[0_18px_38px_rgba(0,0,0,0.48)]"
        >
          <div className="flex items-start gap-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#38E8FF]/20 text-[#7CE8FF] ring-1 ring-[#38E8FF]/50">
              <Sparkles className="h-5 w-5" />
            </div>
            <div className="min-w-0 flex-1">
              <span className="font-ui text-[10px] font-bold tracking-[0.22em] text-[#7CE8FF] uppercase">
                Evening Welcome
              </span>
              <h2 className="font-editorial mt-0.5 text-xl font-bold text-white">
                {content.welcomeEventTitle}
              </h2>
              <p className="font-ui mt-1 text-xs font-semibold text-[#F0ABFC]">
                {content.welcomeEventDate}
              </p>
              <p className="font-ui mt-0.5 text-xs text-[#C5D5F2]">
                {content.welcomeEventVenue}
              </p>
              <p className="font-ui mt-2.5 text-sm leading-relaxed text-[#E2EBFF]">
                {content.welcomeEventNote}
              </p>
            </div>
          </div>
        </section>

        {/* ======================== 4. CELEBRATION TIMELINE ======================== */}
        <section data-edit-section="timeline" className="space-y-4">
          <div className="text-center">
            <span className="font-ui text-[10px] font-bold tracking-[0.24em] text-[#38E8FF] uppercase">
              Night Programme
            </span>
            <h2 className="font-editorial mt-1 text-2xl font-bold text-[#F4F8FF]">
              Order of the Evening
            </h2>
          </div>

          <div className="relative space-y-3 pl-7">
            <div
              aria-hidden="true"
              className="absolute top-3 bottom-3 left-3 w-0.5 bg-gradient-to-b from-[#38E8FF] via-[#D946EF] to-[#6366F1]"
            />
            {content.timeline.map((item) => (
              <div
                key={item.id}
                className="relative rounded-2xl border border-[#38E8FF]/25 bg-[#101233] p-4 shadow-[0_8px_20px_rgba(0,0,0,0.34)]"
              >
                <span
                  aria-hidden="true"
                  className="absolute top-4 -left-[26px] flex h-5 w-5 items-center justify-center rounded-full border-2 border-[#060718] bg-[#38E8FF] text-[#050616] shadow"
                >
                  <Clock className="h-2.5 w-2.5" />
                </span>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-editorial text-base font-bold text-[#F4F8FF]">
                    {item.title}
                  </h3>
                  <span className="font-ui text-xs font-bold tabular-nums text-[#7CE8FF]">
                    {item.time}
                  </span>
                </div>
                <p className="font-ui mt-1 text-xs leading-relaxed text-[#B6C7EA]">
                  {item.subtitle}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ======================== 5. LUMINOUS ATTIRE & DIRECTIONS ======================== */}
        <section
          data-edit-section="attire"
          className="rounded-3xl border border-[#38E8FF]/25 bg-[#101233] p-6 shadow-[0_14px_30px_rgba(0,0,0,0.38)]"
        >
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1A1D4D] text-[#E879F9]">
              <Shirt className="h-5 w-5" />
            </div>
            <div>
              <span className="font-ui text-[10px] font-bold tracking-[0.22em] text-[#E879F9] uppercase">
                Dress Code
              </span>
              <h2 className="font-editorial text-xl font-bold text-[#F4F8FF]">
                {content.dressCodeTitle}
              </h2>
            </div>
          </div>

          <p className="font-ui mt-3 text-sm leading-relaxed text-[#CBD8F5]">
            {content.dressCodeSubtitle}
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-3">
            {PRISM_SWATCHES.map((swatch) => (
              <div key={swatch.name} className="flex items-center gap-1.5">
                <span
                  className="h-5 w-5 rounded-full border border-[#38E8FF]/55 shadow"
                  style={{ backgroundColor: swatch.hex }}
                />
                <span className="font-ui text-[11px] font-medium text-[#CBD8F5]">
                  {swatch.name}
                </span>
              </div>
            ))}
          </div>
        </section>

        <section
          data-edit-section="stay"
          className="rounded-3xl border border-[#38E8FF]/25 bg-[#101233] p-6 shadow-[0_14px_30px_rgba(0,0,0,0.38)]"
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#112A42] text-[#7CE8FF]">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <span className="font-ui text-[10px] font-bold tracking-[0.22em] text-[#7CE8FF] uppercase">
                  Venue &amp; Stays
                </span>
                <h2 className="font-editorial text-xl font-bold text-[#F4F8FF]">
                  Skyline Arrival
                </h2>
              </div>
            </div>
            <a
              href={venueMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-ui inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-[#38E8FF] px-3 text-xs font-semibold text-[#050616] transition-opacity hover:opacity-90"
            >
              <MapPin className="h-3.5 w-3.5" />
              <span>Map</span>
            </a>
          </div>

          <p className="font-ui mt-3 text-sm leading-relaxed text-[#CBD8F5]">
            {content.stayIntro}
          </p>

          <CustomFeaturePhoto
            override={content.customImages?.['venue-feature-photo']}
            alt={`${content.venueName} skyline venue photo`}
            borderClassName="border-[#38E8FF]/40"
          />

          <div className="mt-4 space-y-2.5">
            {content.hotels.map((spot) => (
              <div
                key={spot.id}
                className="flex items-start justify-between gap-3 rounded-2xl border border-[#38E8FF]/20 bg-[#0A0C24] p-3.5"
              >
                <div className="min-w-0">
                  <h3 className="font-editorial text-base font-bold text-[#F4F8FF]">
                    {spot.name}
                  </h3>
                  <p className="font-ui text-[11px] font-semibold text-[#7CE8FF]">
                    {spot.distance}
                  </p>
                  <p className="font-ui mt-1 text-xs text-[#B6C7EA]">
                    {spot.note}
                  </p>
                </div>
                {spot.mapsUrl && (
                  <a
                    href={spot.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open directions for ${spot.name}`}
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#38E8FF]/35 bg-[#12153A] text-[#7CE8FF]"
                  >
                    <ExternalLink className="h-4 w-4" />
                  </a>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* ======================== 6. INTERACTIVE 3D HOLO-VAULT GIFT REVEAL ======================== */}
        <section
          data-edit-section="gift"
          className="rounded-3xl border border-[#D946EF]/35 bg-gradient-to-b from-[#14163D] to-[#090B22] p-6 text-center shadow-[0_18px_36px_rgba(0,0,0,0.46)]"
        >
          <span className="font-ui text-[10px] font-bold tracking-[0.24em] text-[#7CE8FF] uppercase">
            Keepsake &amp; Wishes
          </span>
          <h2 className="font-editorial mt-1 text-2xl font-bold text-[#F4F8FF]">
            {content.giftHeadline}
          </h2>
          <p className="font-ui mx-auto mt-2 max-w-md text-sm text-[#CBD8F5]">
            {content.giftNote}
          </p>

          <div className="tarot-3d-stage mx-auto mt-6 max-w-xs">
            <button
              type="button"
              onClick={() => setVaultOpen((prev) => !prev)}
              aria-pressed={vaultOpen}
              aria-label="Flip the 3D holographic vault card to reveal gift details"
              className="relative h-44 w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#38E8FF]"
            >
              <div
                className="tarot-3d-inner relative h-full w-full"
                style={{
                  transform: vaultOpen ? 'rotateY(180deg)' : 'rotateY(0deg)',
                }}
              >
                {/* Vault Front */}
                <div className="tarot-3d-face absolute inset-0 flex flex-col items-center justify-center rounded-2xl border border-[#38E8FF]/70 bg-gradient-to-br from-[#121948] via-[#1C1242] to-[#0B102E] p-5 text-center shadow-[0_14px_32px_rgba(56,232,255,0.18)]">
                  <Gem className="h-7 w-7 text-[#38E8FF]" />
                  <span className="font-ui mt-2 text-[10px] font-bold tracking-[0.24em] text-[#E879F9] uppercase">
                    Crystal Keepsake Vault
                  </span>
                  <p className="font-editorial mt-1 text-lg font-bold text-[#F4F8FF]">
                    {content.partnerOne} &amp; {content.partnerTwo}
                  </p>
                  <span className="font-ui mt-3 text-[10px] font-bold tracking-[0.18em] text-[#7CE8FF] uppercase">
                    Tap to Open Vault
                  </span>
                </div>

                {/* Vault Back */}
                <div className="tarot-3d-face tarot-3d-back absolute inset-0 flex flex-col items-center justify-center rounded-2xl border border-[#E879F9]/75 bg-gradient-to-br from-[#231040] via-[#12163D] to-[#081529] p-5 text-center shadow-[0_14px_32px_rgba(217,70,239,0.2)]">
                  <div className="flex items-center justify-center gap-1.5 text-[#7CE8FF]">
                    <Gift className="h-4 w-4" />
                    <span className="font-ui text-[10px] font-bold tracking-[0.2em] uppercase">
                      {content.giftRegistryLabel}
                    </span>
                  </div>
                  <p className="font-ui mt-2.5 text-xs leading-relaxed text-[#E2EBFF]">
                    {content.giftRegistryDetails}
                  </p>
                  <span className="font-ui mt-3 text-[10px] font-bold tracking-[0.16em] text-[#F0ABFC] uppercase">
                    Tap to Close
                  </span>
                </div>
              </div>
            </button>
          </div>
        </section>

        {/* ======================== 7. ENGAGEMENT RSVP ======================== */}
        {content.rsvpEnabled && (
          <section
            data-edit-section="rsvp"
            className="rounded-3xl border border-[#38E8FF]/30 bg-[#101233] p-6 shadow-[0_16px_34px_rgba(0,0,0,0.42)]"
          >
            <div className="mb-5 text-center">
              <span className="font-ui text-[10px] font-bold tracking-[0.24em] text-[#38E8FF] uppercase">
                Confirm Your Attendance
              </span>
              <h2 className="font-editorial mt-1 text-2xl font-bold text-[#F4F8FF]">
                Engagement RSVP
              </h2>
              <p className="font-ui mt-1 text-xs text-[#9BB0DC]">
                {content.rsvpDeadline}
              </p>
            </div>

            <CustomRsvpForm
              templateId={templateId}
              content={content}
              onSubmitRsvp={onSubmitRsvp}
              idPrefix="prism-holo"
            />
          </section>
        )}

        {/* Footer & Replay */}
        <footer className="flex flex-col items-center gap-3 pt-2 text-center">
          <p className="font-editorial text-sm italic text-[#C5D5F2]">
            {content.additionalMessage}
          </p>
          {onReplayOpening && (
            <button
              type="button"
              onClick={onReplayOpening}
              className="font-ui inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-full border border-[#38E8FF]/55 bg-[#101233] px-5 text-xs font-semibold tracking-[0.16em] text-[#7CE8FF] uppercase shadow-sm transition-transform active:scale-95"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Replay Hologram Opening</span>
            </button>
          )}
        </footer>
      </div>
    </div>
  );
};
