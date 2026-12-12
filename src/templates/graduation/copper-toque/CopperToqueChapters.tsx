import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ChefHat,
  Clock,
  ExternalLink,
  Flame,
  MapPin,
  RotateCcw,
  Sparkles,
  UtensilsCrossed,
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

interface CopperToqueChaptersProps {
  templateId: string;
  content: InvitationContent;
  onSubmitRsvp: (submission: RsvpSubmission) => void;
  onOpenRsvp: () => void;
  onChangeLanguage?: (lang: SupportedLanguage) => void;
  onReplayOpening?: () => void;
}

const EASE_CULINARY: [number, number, number, number] = [0.22, 1, 0.36, 1];

const COURSE_ICONS = [Flame, UtensilsCrossed, Wine, ChefHat] as const;
const COURSE_PAIRINGS = [
  'Foundation · Knife & Flame',
  'Lamination · Hearth & Pastry',
  'Brigade · Michelin Line',
  'Capstone · Grand Diplôme',
] as const;

const VINEYARD_SWATCHES = [
  { name: 'Burnished Copper', hex: '#B5622E' },
  { name: 'Herb Rosemary', hex: '#4F6F3E' },
  { name: 'Flambé Gold', hex: '#D59B42' },
  { name: 'Warm Cream', hex: '#FCF8F1' },
  { name: 'Espresso', hex: '#2A1B14' },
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

export const CopperToqueChapters: React.FC<CopperToqueChaptersProps> = ({
  templateId,
  content,
  onSubmitRsvp,
  onReplayOpening,
}) => {
  const [countdown, setCountdown] = useState(() =>
    computeCountdown(content.weddingIsoDate),
  );
  const [clocheLifted, setClocheLifted] = useState(true);
  const [activeCourseIdx, setActiveCourseIdx] = useState(0);
  const [plateFlipped, setPlateFlipped] = useState(false);
  const [menuOpened, setMenuOpened] = useState(false);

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

  const safeIdx = Math.min(activeCourseIdx, Math.max(0, milestones.length - 1));
  const activeMilestone = milestones[safeIdx];
  const ActiveCourseIcon = COURSE_ICONS[safeIdx % COURSE_ICONS.length];
  const activePairing = COURSE_PAIRINGS[safeIdx % COURSE_PAIRINGS.length];

  return (
    <div className="relative w-full bg-gradient-to-b from-[#EDE3D4] via-[#F7F1E6] to-[#EADEC9] px-4 py-12 text-[#2A1B14] sm:px-6">
      <div className="mx-auto flex w-full max-w-2xl flex-col gap-10">
        {/* ============================================================
            1. 3D INTERACTIVE LIFT-THE-COPPER-CLOCHE COUNTDOWN
            ============================================================ */}
        <section
          data-edit-section="countdown"
          style={{ perspective: '1100px' }}
          className="relative overflow-hidden rounded-[28px] border border-[#DFC9B0] bg-gradient-to-b from-[#2A1912] via-[#3A2319] to-[#24150E] p-6 text-center text-[#FCF8F1] shadow-[0_24px_54px_rgba(42,27,20,0.3)] sm:p-8"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-25"
            style={{
              backgroundImage:
                'radial-gradient(circle at 50% 18%, rgba(213,155,66,0.5), transparent 56%)',
            }}
          />

          <p className="font-ui relative text-[10px] font-bold tracking-[0.28em] text-[#E8B86B] uppercase">
            {content.familiesLineOne}
          </p>
          <p className="font-editorial relative mx-auto mt-1.5 max-w-md text-base leading-relaxed italic text-[#EEDEC9]">
            {content.familiesLineTwo}
          </p>

          {/* 3D Interactive Brushed-Copper Cloche + Porcelain Platter */}
          <div className="relative mx-auto my-5 flex h-44 w-full max-w-[260px] flex-col items-center justify-end">
            {/* Rising aromatic steam wisps when lifted */}
            {clocheLifted && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-6 flex justify-center gap-6"
              >
                {[0, 1, 2].map((s) => (
                  <span
                    key={s}
                    style={
                      {
                        '--steam-duration': `${3.8 + s * 0.6}s`,
                        '--steam-delay': `${s * 0.7}s`,
                      } as React.CSSProperties
                    }
                    className="animate-culinary-steam h-12 w-3 rounded-full bg-gradient-to-t from-transparent via-[#F8E4C2]/35 to-transparent blur-[3px]"
                  />
                ))}
              </div>
            )}

            {/* Animated 3D Copper Cloche Dome */}
            <motion.button
              type="button"
              onClick={() => setClocheLifted((prev) => !prev)}
              aria-label={clocheLifted ? 'Lower copper cloche' : 'Lift copper cloche to reveal tasting countdown'}
              animate={{
                y: clocheLifted ? -34 : 10,
                rotateX: clocheLifted ? -20 : 0,
                rotateZ: clocheLifted ? -6 : 0,
                scale: clocheLifted ? 0.94 : 1,
              }}
              transition={{ type: 'spring', stiffness: 220, damping: 20 }}
              style={{ transformStyle: 'preserve-3d' }}
              className="relative z-20 flex cursor-pointer flex-col items-center focus-visible:outline-none"
            >
              <svg
                viewBox="0 0 200 104"
                className="h-24 w-48 drop-shadow-[0_14px_22px_rgba(0,0,0,0.45)]"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="copperDomeGrad" x1="0%" y1="0%" x2="100%" y2="85%">
                    <stop offset="0%" stopColor="#F5CFA0" />
                    <stop offset="32%" stopColor="#C97A42" />
                    <stop offset="68%" stopColor="#94471B" />
                    <stop offset="100%" stopColor="#E6AE75" />
                  </linearGradient>
                </defs>
                {/* Handle knob */}
                <circle cx="100" cy="14" r="9" fill="url(#copperDomeGrad)" stroke="#FFF2DE" strokeWidth="1.2" />
                {/* Dome */}
                <path
                  d="M24 88 C24 38, 56 22, 100 22 C144 22, 176 38, 176 88 Z"
                  fill="url(#copperDomeGrad)"
                  stroke="#F7D8B0"
                  strokeWidth="1.5"
                />
                {/* Specular metallic reflection */}
                <path
                  d="M54 78 C56 48, 72 34, 90 30"
                  fill="none"
                  stroke="rgba(255,250,240,0.55)"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
                {/* Rim */}
                <rect x="14" y="86" width="172" height="10" rx="5" fill="#E6B27A" stroke="#7A3814" strokeWidth="1" />
              </svg>
            </motion.button>

            {/* Revealed Porcelain Platter & Dish Label */}
            <div className="relative z-10 -mt-3 flex w-56 flex-col items-center">
              <motion.div
                animate={{
                  opacity: clocheLifted ? 1 : 0.2,
                  scale: clocheLifted ? 1 : 0.85,
                }}
                transition={{ duration: 0.36, ease: EASE_CULINARY }}
                className="mb-1 flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.14em] text-[#F7D79E] uppercase"
              >
                <Sparkles className="h-3.5 w-3.5 text-[#E8B86B]" />
                <span>{clocheLifted ? 'Service Ready · Class of 2026' : 'Tap Cloche to Serve'}</span>
              </motion.div>
              <div className="h-3.5 w-full rounded-full border border-[#E6C596]/60 bg-gradient-to-r from-[#D5B58B] via-[#FFF9F0] to-[#D5B58B] shadow-[0_8px_18px_rgba(0,0,0,0.38)]" />
            </div>
          </div>

          <div className="relative mb-5 flex justify-center">
            <button
              type="button"
              onClick={() => setClocheLifted((prev) => !prev)}
              className="font-ui inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl border border-[#E8B86B]/55 bg-[#4B2C1E] px-4 py-2 text-xs font-semibold tracking-[0.12em] text-[#FCF8F1] uppercase shadow-md transition-transform active:scale-95"
            >
              <ChefHat className="h-4 w-4 text-[#E8B86B]" />
              <span>{clocheLifted ? 'Lower Copper Cloche' : 'Lift Copper Cloche'}</span>
            </button>
          </div>

          {/* Live Dinner Service Countdown */}
          <div className="relative grid grid-cols-4 gap-2 sm:gap-3">
            {[
              { label: 'Days', value: countdown.days },
              { label: 'Hours', value: countdown.hours },
              { label: 'Minutes', value: countdown.minutes },
              { label: 'Seconds', value: countdown.seconds },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-[#E8B86B]/25 bg-white/[0.06] px-2 py-3 backdrop-blur-md"
              >
                <p className="font-editorial text-2xl font-bold tabular-nums text-[#FFFDF9] sm:text-3xl">
                  {String(item.value).padStart(2, '0')}
                </p>
                <p className="font-ui mt-0.5 text-[9.5px] font-semibold tracking-[0.18em] text-[#DEC8B0] uppercase">
                  {item.label}
                </p>
              </div>
            ))}
          </div>

          {content.additionalMessage && (
            <p className="font-editorial relative mx-auto mt-5 max-w-lg text-sm leading-relaxed italic text-[#EEDEC9]">
              “{content.additionalMessage}”
            </p>
          )}
        </section>

        {/* ============================================================
            2. 3D TASTING-MENU COURSE FOLIO (4-COURSE CULINARY JOURNEY)
            ============================================================ */}
        <section
          data-edit-section="story"
          style={{ perspective: '1200px' }}
          className="rounded-[28px] border border-[#DEC9B0] bg-[#FCF8F1] p-6 shadow-[0_18px_40px_rgba(42,27,20,0.1)] sm:p-7"
        >
          <div className="text-center">
            <p className="font-ui text-[10px] font-bold tracking-[0.26em] text-[#B5622E] uppercase">
              DEGUSTATION · FOUR COURSES OF MASTERY
            </p>
            <h2 className="font-editorial mt-1 text-2xl font-semibold text-[#2A1B14] sm:text-3xl">
              The Chef’s Journey Menu
            </h2>
            <p className="font-ui mt-1 text-xs text-[#7E6150]">
              Choose any course below and tap the 3D porcelain menu plate to inspect the chef’s note.
            </p>
          </div>

          <CustomFeaturePhoto
            override={content.customImages?.['story-feature-photo']}
            alt={`${content.partnerOne} culinary graduation portrait`}
            borderClassName="border-[#DEC9B0]"
          />

          {milestones.length > 0 && (
            <>
              <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4">
                {milestones.map((m, idx) => {
                  const Icon = COURSE_ICONS[idx % COURSE_ICONS.length];
                  const isActive = idx === safeIdx;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => {
                        setActiveCourseIdx(idx);
                        setPlateFlipped(false);
                      }}
                      className={`flex min-h-[68px] cursor-pointer flex-col justify-between rounded-2xl border p-3 text-left transition-all duration-200 active:scale-[0.97] ${
                        isActive
                          ? 'border-[#B5622E] bg-[#B5622E] text-[#FFFDF9] shadow-[0_10px_22px_rgba(181,98,46,0.28)]'
                          : 'border-[#E2D0BC] bg-white text-[#2A1B14] hover:border-[#B5622E]/65'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span
                          className={`font-ui text-[10px] font-bold tracking-[0.14em] uppercase ${
                            isActive ? 'text-[#FDEBD3]' : 'text-[#8E481D]'
                          }`}
                        >
                          {m.chapter}
                        </span>
                        <Icon
                          className={`h-3.5 w-3.5 ${
                            isActive ? 'text-[#FFE2B8]' : 'text-[#4F6F3E]'
                          }`}
                        />
                      </div>
                      <p
                        className={`font-editorial mt-1 text-sm font-semibold ${
                          isActive ? 'text-white' : 'text-[#2A1B14]'
                        }`}
                      >
                        {m.year}
                      </p>
                    </button>
                  );
                })}
              </div>

              {activeMilestone && (
                <div className="mt-5">
                  <button
                    type="button"
                    onClick={() => setPlateFlipped((prev) => !prev)}
                    aria-label="Flip 3D culinary tasting course card"
                    className="block w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-[#B5622E]"
                  >
                    <motion.div
                      animate={{ rotateY: plateFlipped ? 180 : 0 }}
                      transition={{ duration: 0.62, ease: EASE_CULINARY }}
                      style={{ transformStyle: 'preserve-3d' }}
                      className="relative min-h-[225px] w-full"
                    >
                      {/* FRONT: Porcelain Menu Course Card */}
                      <div
                        style={{ backfaceVisibility: 'hidden' }}
                        className="absolute inset-0 flex flex-col justify-between rounded-2xl border-2 border-[#DFC7AC] bg-white p-5 shadow-[0_12px_28px_rgba(42,27,20,0.09)]"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex items-center gap-3">
                            <div className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#B5622E]/35 bg-[#FAF2E6] text-[#B5622E]">
                              <ActiveCourseIcon className="h-5 w-5" />
                            </div>
                            <div>
                              <p className="font-ui text-[10.5px] font-bold tracking-[0.18em] text-[#4F6F3E] uppercase">
                                {activeMilestone.chapter} · {activeMilestone.year}
                              </p>
                              <h3 className="font-editorial text-xl font-semibold text-[#2A1B14]">
                                {activeMilestone.title}
                              </h3>
                            </div>
                          </div>
                        </div>

                        <p className="font-ui mt-3 text-sm leading-relaxed text-[#543A2C]">
                          {activeMilestone.story}
                        </p>

                        <div className="mt-4 flex items-center justify-between border-t border-[#EFE3D2] pt-3 text-[11px]">
                          <span className="font-ui inline-flex items-center gap-1.5 font-medium text-[#7E6150]">
                            <MapPin className="h-3.5 w-3.5 text-[#B5622E]" />
                            {activeMilestone.location}
                          </span>
                          <span className="font-ui font-semibold tracking-[0.1em] text-[#B5622E] uppercase">
                            Tap for Chef’s Note ↻
                          </span>
                        </div>
                      </div>

                      {/* BACK: Copper Engraved Chef's Note */}
                      <div
                        style={{
                          backfaceVisibility: 'hidden',
                          transform: 'rotateY(180deg)',
                        }}
                        className="absolute inset-0 flex flex-col items-center justify-center rounded-2xl border border-[#E8B86B]/50 bg-gradient-to-br from-[#351F16] via-[#281710] to-[#1F2C1B] p-6 text-center text-[#FCF8F1] shadow-[0_14px_32px_rgba(42,27,20,0.28)]"
                      >
                        <span className="font-ui text-[10px] font-bold tracking-[0.22em] text-[#E8B86B] uppercase">
                          {activePairing}
                        </span>
                        <h3 className="font-editorial mt-2 text-2xl font-bold text-white">
                          {activeMilestone.title}
                        </h3>
                        <p className="font-editorial mt-2 max-w-md text-sm italic text-[#EEDEC9]">
                          “{activeMilestone.story}”
                        </p>
                        <p className="font-ui mt-4 text-[11px] font-semibold tracking-[0.16em] text-[#96B882] uppercase">
                          Kitchen Station · {activeMilestone.location} · Tap to Flip Back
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
            3. AMUSE-BOUCHE WELCOME RECEPTION
            ============================================================ */}
        <section
          data-edit-section="welcome"
          className="rounded-[26px] border border-[#DEC9B0] bg-white p-6 text-center shadow-[0_14px_32px_rgba(42,27,20,0.08)]"
        >
          <p className="font-ui text-[10px] font-bold tracking-[0.26em] text-[#4F6F3E] uppercase">
            APERITIF &amp; FIRST BITE
          </p>
          <h2 className="font-editorial mt-1.5 text-2xl font-semibold text-[#2A1B14]">
            {content.welcomeEventTitle}
          </h2>
          <p className="font-ui mt-1 text-xs font-semibold text-[#B5622E]">
            {content.welcomeEventDate} · {content.welcomeEventVenue}
          </p>
          <p className="font-editorial mx-auto mt-2.5 max-w-md text-sm italic text-[#6B4E3E]">
            {content.welcomeEventNote}
          </p>
        </section>

        {/* ============================================================
            4. EVENING SERVICE SCHEDULE
            ============================================================ */}
        <section
          data-edit-section="timeline"
          className="rounded-[26px] border border-[#DEC9B0] bg-[#FCF8F1] p-6 shadow-[0_14px_32px_rgba(42,27,20,0.08)]"
        >
          <div className="mb-5 text-center">
            <p className="font-ui text-[10px] font-bold tracking-[0.26em] text-[#B5622E] uppercase">
              ORDER OF SERVICE
            </p>
            <h2 className="font-editorial mt-1 text-2xl font-semibold text-[#2A1B14]">
              Evening Tasting Schedule
            </h2>
          </div>

          <ol className="relative space-y-4 border-l-2 border-[#B5622E]/40 pl-5">
            {content.timeline.map((event) => (
              <li
                key={event.id}
                className="relative rounded-2xl border border-[#E7D7C2] bg-white p-4 shadow-sm"
              >
                <span
                  aria-hidden="true"
                  className="absolute top-5 -left-[27px] flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-[#FCF8F1] bg-[#B5622E]"
                />
                <div className="flex items-center gap-1.5 text-[11px] font-bold tracking-[0.14em] text-[#4F6F3E] uppercase">
                  <Clock className="h-3.5 w-3.5" />
                  <span>{event.time}</span>
                </div>
                <h3 className="font-editorial mt-1 text-lg font-semibold text-[#2A1B14]">
                  {event.title}
                </h3>
                <p className="font-ui mt-0.5 text-xs leading-relaxed text-[#6B4E3E]">
                  {event.subtitle}
                </p>
              </li>
            ))}
          </ol>
        </section>

        {/* ============================================================
            5. ATTIRE & VINEYARD PALETTE
            ============================================================ */}
        <section
          data-edit-section="attire"
          className="rounded-[26px] border border-[#DEC9B0] bg-white p-6 text-center shadow-[0_14px_32px_rgba(42,27,20,0.08)]"
        >
          <p className="font-ui text-[10px] font-bold tracking-[0.26em] text-[#4F6F3E] uppercase">
            EVENING ATTIRE
          </p>
          <h2 className="font-editorial mt-1 text-2xl font-semibold text-[#2A1B14]">
            {content.dressCodeTitle}
          </h2>
          <p className="font-ui mx-auto mt-2 max-w-md text-xs leading-relaxed text-[#6B4E3E]">
            {content.dressCodeSubtitle}
          </p>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-4">
            {VINEYARD_SWATCHES.map((swatch) => (
              <div key={swatch.name} className="flex flex-col items-center gap-1.5">
                <span
                  style={{ backgroundColor: swatch.hex }}
                  className="h-9 w-9 rounded-full border-2 border-[#DEC9B0] shadow-inner"
                />
                <span className="font-ui text-[10px] font-medium text-[#543A2C]">
                  {swatch.name}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* ============================================================
            6. VENUE ARRIVAL & VINEYARD STAYS
            ============================================================ */}
        <section
          data-edit-section="stay"
          className="rounded-[26px] border border-[#DEC9B0] bg-[#FCF8F1] p-6 shadow-[0_14px_32px_rgba(42,27,20,0.08)]"
        >
          <div className="text-center">
            <p className="font-ui text-[10px] font-bold tracking-[0.26em] text-[#B5622E] uppercase">
              ARRIVAL &amp; ACCOMMODATIONS
            </p>
            <h2 className="font-editorial mt-1 text-2xl font-semibold text-[#2A1B14]">
              Valet &amp; Nearby Inns
            </h2>
            <p className="font-ui mx-auto mt-2 max-w-md text-xs leading-relaxed text-[#6B4E3E]">
              {content.stayIntro}
            </p>
            {content.stayBookingCode && (
              <p className="font-mono mt-2 text-xs font-bold tracking-[0.16em] text-[#B5622E] uppercase">
                Guest Code: {content.stayBookingCode}
              </p>
            )}
          </div>

          <CustomFeaturePhoto
            override={content.customImages?.['venue-feature-photo']}
            alt={`${content.venueName} culinary venue photo`}
            borderClassName="border-[#DEC9B0]"
          />

          {content.hotels.length > 0 && (
            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {content.hotels.map((hotel) => (
                <div
                  key={hotel.id}
                  className="flex flex-col justify-between rounded-2xl border border-[#E7D7C2] bg-white p-4 shadow-sm"
                >
                  <div>
                    <h3 className="font-editorial text-base font-semibold text-[#2A1B14]">
                      {hotel.name}
                    </h3>
                    <p className="font-ui mt-0.5 text-[11px] font-semibold text-[#4F6F3E]">
                      {hotel.distance}
                    </p>
                    <p className="font-ui mt-1.5 text-xs leading-relaxed text-[#6B4E3E]">
                      {hotel.note}
                    </p>
                  </div>
                  <a
                    href={buildMapsUrl(hotel.name, content.venueLocation, hotel.mapsUrl)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-ui mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#B5622E] underline underline-offset-2"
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
            7. 3D UNFOLDABLE CHEF'S SIGNATURE MENU KEEPSAKE
            ============================================================ */}
        <section
          data-edit-section="gift"
          style={{ perspective: '1000px' }}
          className="rounded-[26px] border border-[#DEC9B0] bg-gradient-to-b from-white to-[#F7EFE2] p-6 text-center shadow-[0_16px_34px_rgba(42,27,20,0.1)]"
        >
          <p className="font-ui text-[10px] font-bold tracking-[0.26em] text-[#B5622E] uppercase">
            CHEF’S TABLE WISHES &amp; FUTURE FUND
          </p>
          <h2 className="font-editorial mt-1 text-2xl font-semibold text-[#2A1B14]">
            {content.giftHeadline}
          </h2>
          <p className="font-ui mx-auto mt-2 max-w-md text-xs leading-relaxed text-[#6B4E3E]">
            {content.giftNote}
          </p>

          <div className="mt-5 flex flex-col items-center">
            <button
              type="button"
              onClick={() => setMenuOpened((prev) => !prev)}
              aria-expanded={menuOpened}
              className="flex min-h-[48px] w-full max-w-sm cursor-pointer items-center justify-center gap-2.5 rounded-2xl border border-[#B5622E] bg-[#B5622E] px-5 py-3 text-xs font-semibold tracking-[0.14em] text-[#FFFDF9] uppercase shadow-[0_10px_24px_rgba(181,98,46,0.28)] transition-transform active:scale-[0.98]"
            >
              <UtensilsCrossed className="h-4 w-4 text-[#FDEBD3]" />
              <span>
                {menuOpened
                  ? 'Close Chef’s Signature Menu'
                  : 'Open Chef’s Signature Menu'}
              </span>
            </button>

            <motion.div
              initial={false}
              animate={{
                opacity: menuOpened ? 1 : 0,
                rotateX: menuOpened ? 0 : -48,
                scaleY: menuOpened ? 1 : 0.72,
                height: menuOpened ? 'auto' : 0,
              }}
              transition={{ duration: 0.54, ease: EASE_CULINARY }}
              style={{ transformOrigin: 'top center' }}
              className="w-full max-w-sm overflow-hidden"
            >
              <div className="mt-3 rounded-2xl border-2 border-[#D4A77B] bg-[#FFFDF8] p-5 text-center shadow-inner">
                <p className="font-ui text-[10px] font-bold tracking-[0.22em] text-[#4F6F3E] uppercase">
                  CULINARY LAUNCH TRIBUTE
                </p>
                <p className="font-editorial mt-1.5 text-lg font-bold text-[#2A1B14]">
                  {content.giftRegistryLabel}
                </p>
                <p className="font-ui mt-1.5 text-xs leading-relaxed text-[#6B4E3E]">
                  {content.giftRegistryDetails}
                </p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ============================================================
            8. CUSTOMIZABLE MULTI-GUEST TASTING RSVP
            ============================================================ */}
        <section
          data-edit-section="rsvp"
          className="rounded-[26px] border border-[#DEC9B0] bg-white p-5 shadow-[0_18px_38px_rgba(42,27,20,0.12)] sm:p-6"
        >
          <div className="mb-5 text-center">
            <p className="font-ui text-[10px] font-bold tracking-[0.26em] text-[#B5622E] uppercase">
              RESERVE YOUR SEAT · RSVP
            </p>
            <h2 className="font-editorial mt-1 text-2xl font-semibold text-[#2A1B14] sm:text-3xl">
              Join Us at the Chef’s Table
            </h2>
            <p className="font-ui mt-1 text-xs font-medium text-[#4F6F3E]">
              {content.rsvpDeadline}
            </p>
          </div>

          {content.rsvpEnabled ? (
            <CustomRsvpForm
              templateId={templateId}
              content={content}
              onSubmitRsvp={onSubmitRsvp}
              idPrefix="copper-toque-rsvp"
            />
          ) : (
            <p className="font-ui rounded-xl border border-dashed border-[#DEC9B0] py-5 text-center text-xs text-[#7E6150]">
              RSVP responses are currently paused by the host.
            </p>
          )}

          {onReplayOpening && (
            <div className="mt-6 flex justify-center border-t border-[#EFE3D2] pt-5">
              <button
                type="button"
                onClick={onReplayOpening}
                className="font-ui inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl border border-[#B5622E]/45 bg-[#F9ECE2] px-4 text-xs font-semibold text-[#2A1B14] transition-opacity hover:opacity-85"
              >
                <RotateCcw className="h-3.5 w-3.5 text-[#B5622E]" />
                <span>Replay Culinary Opening</span>
              </button>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
