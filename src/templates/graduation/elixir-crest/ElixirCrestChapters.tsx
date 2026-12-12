import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Atom,
  Clock,
  ExternalLink,
  FlaskConical,
  GraduationCap,
  MapPin,
  RotateCcw,
  ShieldPlus,
  Sparkles,
  Stethoscope,
} from 'lucide-react';
import type {
  InvitationContent,
  RsvpSubmission,
  SupportedLanguage,
} from '../../../types/invitation';
import { buildMapsUrl } from '../../registry';
import { CustomRsvpForm } from '../../../components/rsvp/CustomRsvpForm';
import { CustomFeaturePhoto } from '../../../components/media/CustomFeaturePhoto';

interface ElixirCrestChaptersProps {
  templateId: string;
  content: InvitationContent;
  onSubmitRsvp: (submission: RsvpSubmission) => void;
  onOpenRsvp: () => void;
  onChangeLanguage?: (lang: SupportedLanguage) => void;
  onReplayOpening?: () => void;
}

const EASE_LAB: [number, number, number, number] = [0.22, 1, 0.36, 1];

const ELEMENT_BADGES = [
  { num: '21', sym: 'Or', mass: 'Organic Lab', accent: '#1AB394', icon: FlaskConical },
  { num: '23', sym: 'Cp', mass: 'Compounding', accent: '#7D4CC2', icon: Atom },
  { num: '25', sym: 'Cl', mass: 'Clinical Care', accent: '#1AB394', icon: Stethoscope },
  { num: '26', sym: 'Rx', mass: 'Pharm.D. Hood', accent: '#D4A43A', icon: GraduationCap },
] as const;

const COMPOUND_FORMULAS = [
  { formula: 'C₈H₁₀N₄O₂', label: 'Midnight Espresso & Grit', purity: '99.8%' },
  { formula: 'C₄₃H₆₆N₁₂O₁₂S₂', label: 'Compassion & Patient Care', purity: '100%' },
  { formula: 'Rx · 2026', label: 'Doctor of Pharmacy', purity: 'Honors' },
] as const;

const BOTANICAL_SWATCHES = [
  { name: 'Royal Violet', hex: '#5B2C8E' },
  { name: 'Clinical Mint', hex: '#1AB394' },
  { name: 'Tassel Gold', hex: '#D4A43A' },
  { name: 'Lab Ivory', hex: '#FAF9FE' },
  { name: 'Deep Indigo', hex: '#1E1730' },
];

function computeCountdown(iso: string) {
  const target = new Date(iso).getTime();
  if (Number.isNaN(target)) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  const diff = Math.max(0, target - Date.now());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export const ElixirCrestChapters: React.FC<ElixirCrestChaptersProps> = ({
  templateId,
  content,
  onSubmitRsvp,
  onReplayOpening,
}) => {
  const [countdown, setCountdown] = useState(() =>
    computeCountdown(content.weddingIsoDate),
  );
  const [formulaIdx, setFormulaIdx] = useState(0);
  const [isCatalyzing, setIsCatalyzing] = useState(false);
  const [activeElementIdx, setActiveElementIdx] = useState(0);
  const [tileFlipped, setTileFlipped] = useState(false);
  const [sealUnfolded, setSealUnfolded] = useState(false);

  useEffect(() => {
    setCountdown(computeCountdown(content.weddingIsoDate));
    const timer = window.setInterval(() => {
      setCountdown(computeCountdown(content.weddingIsoDate));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [content.weddingIsoDate]);

  const milestones = useMemo(
    () => (content.loveStory.length > 0 ? content.loveStory : []),
    [content.loveStory],
  );

  const safeIdx = Math.min(activeElementIdx, Math.max(0, milestones.length - 1));
  const activeMilestone = milestones[safeIdx];
  const activeElement = ELEMENT_BADGES[safeIdx % ELEMENT_BADGES.length];
  const ActiveElementIcon = activeElement.icon;
  const activeFormula = COMPOUND_FORMULAS[formulaIdx % COMPOUND_FORMULAS.length];

  const handleCatalyze = () => {
    setIsCatalyzing(true);
    setFormulaIdx((prev) => (prev + 1) % COMPOUND_FORMULAS.length);
    window.setTimeout(() => setIsCatalyzing(false), 760);
  };

  return (
    <div className="relative w-full bg-gradient-to-b from-[#EAE7F4] via-[#F5F3FC] to-[#E9E4F5] px-4 py-12 text-[#1E1730] sm:px-6">
      <div className="mx-auto flex w-full max-w-2xl flex-col gap-10">
        {/* ============================================================
            1. 3D MOLECULAR ORBIT & COMPOUND REACTOR COUNTDOWN
            ============================================================ */}
        <section
          data-edit-section="countdown"
          style={{ perspective: '1100px' }}
          className="relative overflow-hidden rounded-[28px] border border-[#D4C7EC] bg-gradient-to-b from-[#1A1330] via-[#251A45] to-[#17112B] p-6 text-center text-[#FAF9FE] shadow-[0_24px_54px_rgba(30,23,48,0.28)] sm:p-8"
        >
          {/* Ambient Lab Grid */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                'radial-gradient(circle at 20% 20%, rgba(26,179,148,0.45), transparent 46%), radial-gradient(circle at 82% 76%, rgba(125,76,194,0.5), transparent 48%)',
            }}
          />

          <p className="font-ui relative text-[10px] font-bold tracking-[0.28em] text-[#4CE0C2] uppercase">
            {content.familiesLineOne}
          </p>
          <p className="font-editorial relative mx-auto mt-1.5 max-w-md text-base leading-relaxed italic text-[#DDD5F2]">
            {content.familiesLineTwo}
          </p>

          {/* Interactive 3D Hexagonal Molecular Stage */}
          <div className="relative mx-auto my-5 flex h-44 w-full max-w-[260px] items-center justify-center">
            {/* Expanding Catalyze Ring */}
            <AnimatePresence>
              {isCatalyzing && (
                <motion.span
                  key={`pulse-${formulaIdx}`}
                  initial={{ scale: 0.4, opacity: 0.85 }}
                  animate={{ scale: 1.55, opacity: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.72, ease: EASE_LAB }}
                  className="pointer-events-none absolute h-28 w-28 rounded-full border-2 border-[#4CE0C2]"
                />
              )}
            </AnimatePresence>

            {/* 3D Orbiting Molecular Hexagon SVG */}
            <motion.div
              animate={
                isCatalyzing
                  ? { rotateY: 360, scale: [1, 1.12, 1] }
                  : { rotateY: 0, scale: 1 }
              }
              transition={{ duration: 0.76, ease: EASE_LAB }}
              style={{ transformStyle: 'preserve-3d' }}
              className="animate-molecule-orbit-3d relative flex h-36 w-36 items-center justify-center"
            >
              <svg
                viewBox="0 0 180 180"
                className="h-full w-full drop-shadow-[0_12px_26px_rgba(26,179,148,0.42)]"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="elixirBondGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#4CE0C2" />
                    <stop offset="100%" stopColor="#A678F0" />
                  </linearGradient>
                  <radialGradient id="mintAtom" cx="35%" cy="35%" r="65%">
                    <stop offset="0%" stopColor="#B8FFF0" />
                    <stop offset="55%" stopColor="#1AB394" />
                    <stop offset="100%" stopColor="#0C6E5B" />
                  </radialGradient>
                  <radialGradient id="violetAtom" cx="35%" cy="35%" r="65%">
                    <stop offset="0%" stopColor="#E5D0FF" />
                    <stop offset="55%" stopColor="#7D4CC2" />
                    <stop offset="100%" stopColor="#3B1A6B" />
                  </radialGradient>
                </defs>

                {/* Outer luminous orbit ellipse */}
                <ellipse
                  cx="90"
                  cy="90"
                  rx="72"
                  ry="32"
                  transform="rotate(-24 90 90)"
                  fill="none"
                  stroke="url(#elixirBondGrad)"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                  opacity="0.7"
                />

                {/* Hexagonal chemical bonds */}
                <polygon
                  points="90,32 140,61 140,119 90,148 40,119 40,61"
                  fill="rgba(26,179,148,0.08)"
                  stroke="url(#elixirBondGrad)"
                  strokeWidth="2.8"
                />
                <line x1="90" y1="32" x2="90" y2="90" stroke="#4CE0C2" strokeWidth="1.6" opacity="0.65" />
                <line x1="140" y1="119" x2="90" y2="90" stroke="#A678F0" strokeWidth="1.6" opacity="0.65" />
                <line x1="40" y1="119" x2="90" y2="90" stroke="#4CE0C2" strokeWidth="1.6" opacity="0.65" />

                {/* 6 Molecular Vertices */}
                <circle cx="90" cy="32" r="10.5" fill="url(#mintAtom)" />
                <circle cx="140" cy="61" r="9.5" fill="url(#violetAtom)" />
                <circle cx="140" cy="119" r="10.5" fill="url(#mintAtom)" />
                <circle cx="90" cy="148" r="9.5" fill="url(#violetAtom)" />
                <circle cx="40" cy="119" r="10.5" fill="url(#mintAtom)" />
                <circle cx="40" cy="61" r="9.5" fill="url(#violetAtom)" />

                {/* Center Pharm.D. Core Atom */}
                <circle cx="90" cy="90" r="15" fill="url(#violetAtom)" stroke="#FAF9FE" strokeWidth="1.5" />
                <path d="M90 83 V97 M83 90 H97" stroke="#FAF9FE" strokeWidth="2.8" strokeLinecap="round" />
              </svg>
            </motion.div>
          </div>

          <div className="relative mx-auto mb-5 flex flex-col items-center gap-2">
            <div className="flex items-center gap-3 text-xs text-[#C7BAE6]">
              <span className="font-mono font-bold tracking-wider text-[#4CE0C2]">
                {activeFormula.formula}
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-ui font-medium text-[#F4F0FC]">
                {activeFormula.label}
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-ui font-semibold text-[#E8C15F]">
                {activeFormula.purity}
              </span>
            </div>

            <button
              type="button"
              onClick={handleCatalyze}
              className="font-ui inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl border border-[#4CE0C2]/55 bg-[#2E2056] px-4 py-2 text-xs font-semibold tracking-[0.12em] text-[#FAF9FE] uppercase shadow-[0_8px_22px_rgba(26,179,148,0.22)] transition-transform active:scale-95"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#4CE0C2]" />
              <span>Synthesize Formula in 3D</span>
            </button>
          </div>

          {/* Live Lab-Glass Countdown Readout */}
          <div className="relative grid grid-cols-4 gap-2 sm:gap-3">
            {[
              { label: 'Days', value: countdown.days },
              { label: 'Hours', value: countdown.hours },
              { label: 'Minutes', value: countdown.minutes },
              { label: 'Seconds', value: countdown.seconds },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-[#4CE0C2]/25 bg-white/[0.06] px-2 py-3 backdrop-blur-md"
              >
                <p className="font-editorial text-2xl font-bold tabular-nums text-[#FFFFFF] sm:text-3xl">
                  {String(item.value).padStart(2, '0')}
                </p>
                <p className="font-ui mt-0.5 text-[9.5px] font-semibold tracking-[0.18em] text-[#B8ABD9] uppercase">
                  {item.label}
                </p>
              </div>
            ))}
          </div>

          {content.additionalMessage && (
            <p className="font-editorial relative mx-auto mt-5 max-w-lg text-sm leading-relaxed italic text-[#D9D0EE]">
              “{content.additionalMessage}”
            </p>
          )}
        </section>

        {/* ============================================================
            2. 3D GLASSMORPHIC PERIODIC-ELEMENT MILESTONE EXPLORER
            ============================================================ */}
        <section
          data-edit-section="story"
          style={{ perspective: '1200px' }}
          className="rounded-[28px] border border-[#D6CCE8] bg-[#FAF9FE] p-6 shadow-[0_18px_40px_rgba(44,24,84,0.1)] sm:p-7"
        >
          <div className="text-center">
            <p className="font-ui text-[10px] font-bold tracking-[0.26em] text-[#178E77] uppercase">
              PHARMACY JOURNEY · PERIODIC ARCHIVE
            </p>
            <h2 className="font-editorial mt-1 text-2xl font-semibold text-[#1E1730] sm:text-3xl">
              Formulas of Our Journey
            </h2>
            <p className="font-ui mt-1 text-xs text-[#6F618C]">
              Select a glowing element tile below, then tap the 3D dossier card to flip it.
            </p>
          </div>

          <CustomFeaturePhoto
            override={content.customImages?.['story-feature-photo']}
            alt={`${content.partnerOne} pharmacy graduation portrait`}
            borderClassName="border-[#D6CCE8]"
          />

          {milestones.length > 0 && (
            <>
              {/* Periodic Glass Tile Selector (4-up mobile-friendly grid) */}
              <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {milestones.map((m, idx) => {
                  const badge = ELEMENT_BADGES[idx % ELEMENT_BADGES.length];
                  const Icon = badge.icon;
                  const isActive = idx === safeIdx;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => {
                        setActiveElementIdx(idx);
                        setTileFlipped(false);
                      }}
                      className={`relative flex min-h-[76px] cursor-pointer flex-col justify-between rounded-2xl border p-3 text-left transition-all duration-250 active:scale-[0.97] ${
                        isActive
                          ? 'border-[#5B2C8E] bg-gradient-to-br from-[#281948] to-[#1A1330] text-white shadow-[0_12px_24px_rgba(91,44,142,0.28)]'
                          : 'border-[#D6CCE8] bg-white text-[#1E1730] hover:border-[#1AB394]'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span
                          className={`font-mono text-[10px] font-bold ${
                            isActive ? 'text-[#4CE0C2]' : 'text-[#6F618C]'
                          }`}
                        >
                          {m.year || badge.num}
                        </span>
                        <Icon
                          className="h-3.5 w-3.5"
                          style={{ color: isActive ? '#4CE0C2' : badge.accent }}
                        />
                      </div>
                      <div className="mt-1">
                        <p className="font-editorial text-lg leading-none font-bold">
                          {badge.sym}
                        </p>
                        <p
                          className={`font-ui mt-0.5 truncate text-[10px] font-medium ${
                            isActive ? 'text-[#D6CCF0]' : 'text-[#6F618C]'
                          }`}
                        >
                          {m.chapter}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* 3D Flippable Crystal Lab Dossier Card */}
              {activeMilestone && (
                <div className="mt-5">
                  <button
                    type="button"
                    onClick={() => setTileFlipped((prev) => !prev)}
                    aria-label="Flip 3D pharmacy milestone card"
                    className="block w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-[#5B2C8E]"
                  >
                    <motion.div
                      animate={{ rotateY: tileFlipped ? 180 : 0 }}
                      transition={{ duration: 0.62, ease: EASE_LAB }}
                      style={{ transformStyle: 'preserve-3d' }}
                      className="relative min-h-[225px] w-full"
                    >
                      {/* FRONT FACE */}
                      <div
                        style={{ backfaceVisibility: 'hidden' }}
                        className="absolute inset-0 flex flex-col justify-between rounded-2xl border border-[#CBBCE6] bg-gradient-to-br from-white via-[#F7F5FD] to-[#EEFBF7] p-5 shadow-[0_12px_28px_rgba(91,44,142,0.1)]"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex items-center gap-3">
                            <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#5B2C8E]/25 bg-[#5B2C8E] text-white shadow-md">
                              <ActiveElementIcon className="h-5 w-5 text-[#4CE0C2]" />
                            </div>
                            <div>
                              <p className="font-mono text-[11px] font-bold tracking-[0.16em] text-[#178E77] uppercase">
                                {activeMilestone.chapter} · {activeMilestone.year}
                              </p>
                              <h3 className="font-editorial text-xl font-semibold text-[#1E1730]">
                                {activeMilestone.title}
                              </h3>
                            </div>
                          </div>
                          <span className="font-mono text-2xl font-bold text-[#5B2C8E]/25">
                            {activeElement.sym}
                          </span>
                        </div>

                        <p className="font-ui mt-3 text-sm leading-relaxed text-[#433560]">
                          {activeMilestone.story}
                        </p>

                        <div className="mt-4 flex items-center justify-between border-t border-[#E4DCF3] pt-3 text-[11px]">
                          <span className="font-ui inline-flex items-center gap-1.5 font-medium text-[#5B2C8E]">
                            <MapPin className="h-3.5 w-3.5 text-[#1AB394]" />
                            {activeMilestone.location}
                          </span>
                          <span className="font-ui font-semibold tracking-[0.1em] text-[#178E77] uppercase">
                            Tap for Lab Note ↻
                          </span>
                        </div>
                      </div>

                      {/* BACK FACE (Rotated 180deg) */}
                      <div
                        style={{
                          backfaceVisibility: 'hidden',
                          transform: 'rotateY(180deg)',
                        }}
                        className="absolute inset-0 flex flex-col items-center justify-center rounded-2xl border border-[#4CE0C2]/45 bg-gradient-to-br from-[#231742] via-[#1B1333] to-[#112A2E] p-6 text-center text-white shadow-[0_14px_32px_rgba(26,179,148,0.2)]"
                      >
                        <span className="font-mono text-xs font-bold tracking-[0.22em] text-[#4CE0C2] uppercase">
                          ELEMENT {activeElement.num} · {activeElement.mass}
                        </span>
                        <h3 className="font-editorial mt-2 text-2xl font-bold text-white">
                          {activeMilestone.title}
                        </h3>
                        <p className="font-editorial mt-2 max-w-md text-sm italic text-[#DCD4F0]">
                          “{activeMilestone.story}”
                        </p>
                        <p className="font-ui mt-4 text-[11px] font-semibold tracking-[0.16em] text-[#E8C15F] uppercase">
                          Verified Milestone · {activeMilestone.location} · Tap to Flip Back
                        </p>
                      </div>
                    </motion.div>
                  </button>
                </div>
              )}
            </>
          )}
        </section>

        {/* ============================================================
            3. WELCOME RECEPTION
            ============================================================ */}
        <section
          data-edit-section="welcome"
          className="rounded-[26px] border border-[#D6CCE8] bg-white p-6 text-center shadow-[0_14px_32px_rgba(44,24,84,0.08)]"
        >
          <p className="font-ui text-[10px] font-bold tracking-[0.26em] text-[#178E77] uppercase">
            PRE-CEREMONY GATHERING
          </p>
          <h2 className="font-editorial mt-1.5 text-2xl font-semibold text-[#1E1730]">
            {content.welcomeEventTitle}
          </h2>
          <p className="font-ui mt-1 text-xs font-semibold text-[#5B2C8E]">
            {content.welcomeEventDate} · {content.welcomeEventVenue}
          </p>
          <p className="font-editorial mx-auto mt-2.5 max-w-md text-sm italic text-[#5B4D7A]">
            {content.welcomeEventNote}
          </p>
        </section>

        {/* ============================================================
            4. CEREMONY SCHEDULE / ORDER OF EVENTS
            ============================================================ */}
        <section
          data-edit-section="timeline"
          className="rounded-[26px] border border-[#D6CCE8] bg-[#FAF9FE] p-6 shadow-[0_14px_32px_rgba(44,24,84,0.08)]"
        >
          <div className="mb-5 text-center">
            <p className="font-ui text-[10px] font-bold tracking-[0.26em] text-[#178E77] uppercase">
              ORDER OF COMMENCEMENT
            </p>
            <h2 className="font-editorial mt-1 text-2xl font-semibold text-[#1E1730]">
              Schedule of the Day
            </h2>
          </div>

          <ol className="relative space-y-4 border-l-2 border-[#1AB394]/40 pl-5">
            {content.timeline.map((event) => (
              <li
                key={event.id}
                className="relative rounded-2xl border border-[#E1D8F2] bg-white p-4 shadow-sm"
              >
                <span
                  aria-hidden="true"
                  className="absolute top-5 -left-[27px] flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-[#FAF9FE] bg-[#5B2C8E]"
                />
                <div className="flex items-center gap-1.5 text-[11px] font-bold tracking-[0.14em] text-[#178E77] uppercase">
                  <Clock className="h-3.5 w-3.5" />
                  <span>{event.time}</span>
                </div>
                <h3 className="font-editorial mt-1 text-lg font-semibold text-[#1E1730]">
                  {event.title}
                </h3>
                <p className="font-ui mt-0.5 text-xs leading-relaxed text-[#5B4D7A]">
                  {event.subtitle}
                </p>
              </li>
            ))}
          </ol>
        </section>

        {/* ============================================================
            5. REGALIA & ATTIRE PALETTE
            ============================================================ */}
        <section
          data-edit-section="attire"
          className="rounded-[26px] border border-[#D6CCE8] bg-white p-6 text-center shadow-[0_14px_32px_rgba(44,24,84,0.08)]"
        >
          <p className="font-ui text-[10px] font-bold tracking-[0.26em] text-[#178E77] uppercase">
            REGALIA &amp; CELEBRATION ATTIRE
          </p>
          <h2 className="font-editorial mt-1 text-2xl font-semibold text-[#1E1730]">
            {content.dressCodeTitle}
          </h2>
          <p className="font-ui mx-auto mt-2 max-w-md text-xs leading-relaxed text-[#5B4D7A]">
            {content.dressCodeSubtitle}
          </p>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-4">
            {BOTANICAL_SWATCHES.map((swatch) => (
              <div key={swatch.name} className="flex flex-col items-center gap-1.5">
                <span
                  style={{ backgroundColor: swatch.hex }}
                  className="h-9 w-9 rounded-full border-2 border-[#D6CCE8] shadow-inner"
                />
                <span className="font-ui text-[10px] font-medium text-[#433560]">
                  {swatch.name}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* ============================================================
            6. CAMPUS ARRIVAL, PARKING & STAY
            ============================================================ */}
        <section
          data-edit-section="stay"
          className="rounded-[26px] border border-[#D6CCE8] bg-[#FAF9FE] p-6 shadow-[0_14px_32px_rgba(44,24,84,0.08)]"
        >
          <div className="text-center">
            <p className="font-ui text-[10px] font-bold tracking-[0.26em] text-[#178E77] uppercase">
              CAMPUS ARRIVAL &amp; ACCOMMODATIONS
            </p>
            <h2 className="font-editorial mt-1 text-2xl font-semibold text-[#1E1730]">
              Parking &amp; Nearby Stays
            </h2>
            <p className="font-ui mx-auto mt-2 max-w-md text-xs leading-relaxed text-[#5B4D7A]">
              {content.stayIntro}
            </p>
            {content.stayBookingCode && (
              <p className="font-mono mt-2 text-xs font-bold tracking-[0.16em] text-[#5B2C8E] uppercase">
                Guest Code: {content.stayBookingCode}
              </p>
            )}
          </div>

          <CustomFeaturePhoto
            override={content.customImages?.['venue-feature-photo']}
            alt={`${content.venueName} campus hall photo`}
            borderClassName="border-[#D6CCE8]"
          />

          {content.hotels.length > 0 && (
            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {content.hotels.map((hotel) => (
                <div
                  key={hotel.id}
                  className="flex flex-col justify-between rounded-2xl border border-[#DFD6F2] bg-white p-4 shadow-sm"
                >
                  <div>
                    <h3 className="font-editorial text-base font-semibold text-[#1E1730]">
                      {hotel.name}
                    </h3>
                    <p className="font-ui mt-0.5 text-[11px] font-semibold text-[#178E77]">
                      {hotel.distance}
                    </p>
                    <p className="font-ui mt-1.5 text-xs leading-relaxed text-[#5B4D7A]">
                      {hotel.note}
                    </p>
                  </div>
                  <a
                    href={buildMapsUrl(hotel.name, content.venueLocation, hotel.mapsUrl)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-ui mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#5B2C8E] underline underline-offset-2"
                  >
                    <span>Open Directions</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* ============================================================
            7. 3D INTERACTIVE APOTHECARY SEAL & RESIDENCY FUND
            ============================================================ */}
        <section
          data-edit-section="gift"
          style={{ perspective: '1000px' }}
          className="rounded-[26px] border border-[#D6CCE8] bg-gradient-to-b from-white to-[#F4F0FC] p-6 text-center shadow-[0_16px_34px_rgba(44,24,84,0.1)]"
        >
          <p className="font-ui text-[10px] font-bold tracking-[0.26em] text-[#178E77] uppercase">
            APOTHECARY KEEPSAKE &amp; WISHES
          </p>
          <h2 className="font-editorial mt-1 text-2xl font-semibold text-[#1E1730]">
            {content.giftHeadline}
          </h2>
          <p className="font-ui mx-auto mt-2 max-w-md text-xs leading-relaxed text-[#5B4D7A]">
            {content.giftNote}
          </p>

          <div className="mt-5 flex flex-col items-center">
            <button
              type="button"
              onClick={() => setSealUnfolded((prev) => !prev)}
              aria-expanded={sealUnfolded}
              className="flex min-h-[48px] w-full max-w-sm cursor-pointer items-center justify-center gap-2.5 rounded-2xl border border-[#5B2C8E] bg-[#5B2C8E] px-5 py-3 text-xs font-semibold tracking-[0.14em] text-white uppercase shadow-[0_10px_24px_rgba(91,44,142,0.28)] transition-transform active:scale-[0.98]"
            >
              <ShieldPlus className="h-4 w-4 text-[#4CE0C2]" />
              <span>
                {sealUnfolded
                  ? 'Seal Apothecary Note Closed'
                  : 'Unseal Apothecary Residency Note'}
              </span>
            </button>

            <motion.div
              initial={false}
              animate={{
                opacity: sealUnfolded ? 1 : 0,
                rotateX: sealUnfolded ? 0 : -46,
                scaleY: sealUnfolded ? 1 : 0.72,
                height: sealUnfolded ? 'auto' : 0,
              }}
              transition={{ duration: 0.52, ease: EASE_LAB }}
              style={{ transformOrigin: 'top center' }}
              className="w-full max-w-sm overflow-hidden"
            >
              <div className="mt-3 rounded-2xl border-2 border-[#1AB394]/45 bg-white p-5 text-center shadow-inner">
                <p className="font-mono text-[10px] font-bold tracking-[0.22em] text-[#178E77] uppercase">
                  RX · NEXT CHAPTER TRIBUTE
                </p>
                <p className="font-editorial mt-1.5 text-lg font-bold text-[#1E1730]">
                  {content.giftRegistryLabel}
                </p>
                <p className="font-ui mt-1.5 text-xs leading-relaxed text-[#5B4D7A]">
                  {content.giftRegistryDetails}
                </p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ============================================================
            8. CUSTOMIZABLE MULTI-GUEST PHARM.D. RSVP
            ============================================================ */}
        <section
          data-edit-section="rsvp"
          className="rounded-[26px] border border-[#D6CCE8] bg-white p-5 shadow-[0_18px_38px_rgba(44,24,84,0.12)] sm:p-6"
        >
          <div className="mb-5 text-center">
            <p className="font-ui text-[10px] font-bold tracking-[0.26em] text-[#178E77] uppercase">
              CELEBRATE WITH US · RSVP
            </p>
            <h2 className="font-editorial mt-1 text-2xl font-semibold text-[#1E1730] sm:text-3xl">
              Confirm Your Attendance
            </h2>
            <p className="font-ui mt-1 text-xs font-medium text-[#5B2C8E]">
              {content.rsvpDeadline}
            </p>
          </div>

          {content.rsvpEnabled ? (
            <CustomRsvpForm
              templateId={templateId}
              content={content}
              onSubmitRsvp={onSubmitRsvp}
              idPrefix="elixir-crest-rsvp"
            />
          ) : (
            <p className="font-ui rounded-xl border border-dashed border-[#D6CCE8] py-5 text-center text-xs text-[#6F618C]">
              RSVP responses are currently paused by the host.
            </p>
          )}

          {onReplayOpening && (
            <div className="mt-6 flex justify-center border-t border-[#EAE4F6] pt-5">
              <button
                type="button"
                onClick={onReplayOpening}
                className="font-ui inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl border border-[#5B2C8E]/40 bg-[#F3EEFC] px-4 text-xs font-semibold text-[#1E1730] transition-opacity hover:opacity-85"
              >
                <RotateCcw className="h-3.5 w-3.5 text-[#5B2C8E]" />
                <span>Replay Molecular Opening</span>
              </button>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
