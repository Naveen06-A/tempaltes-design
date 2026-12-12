import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Award,
  Clock,
  Compass,
  ExternalLink,
  Gauge,
  MapPin,
  Plane,
  PlaneTakeoff,
  RotateCcw,
  Ticket,
} from 'lucide-react';
import type {
  InvitationContent,
  RsvpSubmission,
  SupportedLanguage,
} from '../../../types/invitation';
import { buildMapsUrl } from '../../registry';
import { CustomRsvpForm } from '../../../components/rsvp/CustomRsvpForm';
import { CustomFeaturePhoto } from '../../../components/media/CustomFeaturePhoto';

interface GoldenWingsChaptersProps {
  templateId: string;
  content: InvitationContent;
  onSubmitRsvp: (submission: RsvpSubmission) => void;
  onOpenRsvp: () => void;
  onChangeLanguage?: (lang: SupportedLanguage) => void;
  onReplayOpening?: () => void;
}

const EASE_FLIGHT: [number, number, number, number] = [0.22, 1, 0.36, 1];

const FLIGHT_TELEMETRY = [
  { code: 'SOLO', alt: '3,500 FT', hrs: '45 HRS', icon: PlaneTakeoff },
  { code: 'IFR', alt: 'FL120', hrs: '185 HRS', icon: Compass },
  { code: 'CFI', alt: 'FL240', hrs: '520 HRS', icon: Gauge },
  { code: 'WINGS', alt: 'FL380', hrs: 'CADET', icon: Award },
] as const;

const FLIGHT_SWATCHES = [
  { name: 'Cockpit Navy', hex: '#12263F' },
  { name: 'Captain Gold', hex: '#C89632' },
  { name: 'Horizon Sky', hex: '#5CA6D9' },
  { name: 'Cloud Ivory', hex: '#F7FAFD' },
  { name: 'Runway Slate', hex: '#3D5B7C' },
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

export const GoldenWingsChapters: React.FC<GoldenWingsChaptersProps> = ({
  templateId,
  content,
  onSubmitRsvp,
  onReplayOpening,
}) => {
  const [countdown, setCountdown] = useState(() =>
    computeCountdown(content.weddingIsoDate),
  );
  const [togaEngaged, setTogaEngaged] = useState(false);
  const [activeLogIdx, setActiveLogIdx] = useState(0);
  const [logFlipped, setLogFlipped] = useState(false);
  const [boardingPassOpen, setBoardingPassOpen] = useState(false);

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

  const safeIdx = Math.min(activeLogIdx, Math.max(0, milestones.length - 1));
  const activeMilestone = milestones[safeIdx];
  const activeTelemetry = FLIGHT_TELEMETRY[safeIdx % FLIGHT_TELEMETRY.length];
  const ActiveTelemetryIcon = activeTelemetry.icon;

  return (
    <div className="relative w-full bg-gradient-to-b from-[#DAE8F2] via-[#EFF5FA] to-[#DCEAF4] px-4 py-12 text-[#12263F] sm:px-6">
      <div className="mx-auto flex w-full max-w-2xl flex-col gap-10">
        {/* ============================================================
            1. 3D COCKPIT THROTTLE & ARTIFICIAL HORIZON COUNTDOWN
            ============================================================ */}
        <section
          data-edit-section="countdown"
          style={{ perspective: '1100px' }}
          className="relative overflow-hidden rounded-[28px] border border-[#2B4E75] bg-gradient-to-b from-[#0C1A2E] via-[#132946] to-[#0B1728] p-6 text-center text-[#F7FAFD] shadow-[0_24px_54px_rgba(12,26,46,0.34)] sm:p-8"
        >
          {/* Cockpit Instrument Grid */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                'radial-gradient(circle at 50% 24%, rgba(92,166,217,0.42), transparent 54%), radial-gradient(circle at 50% 90%, rgba(200,150,50,0.36), transparent 48%)',
            }}
          />

          <p className="font-ui relative text-[10px] font-bold tracking-[0.28em] text-[#E6BE68] uppercase">
            {content.familiesLineOne}
          </p>
          <p className="font-editorial relative mx-auto mt-1.5 max-w-md text-base leading-relaxed italic text-[#D5E6F4]">
            {content.familiesLineTwo}
          </p>

          {/* Interactive 3D Golden Wings & Artificial Horizon Pitch Stage */}
          <div className="relative mx-auto my-5 flex h-44 w-full max-w-[300px] flex-col items-center justify-center">
            {/* Pitching Horizon Instrument Backdrop */}
            <motion.div
              animate={{
                rotateX: togaEngaged ? 14 : 4,
                y: togaEngaged ? -6 : 0,
              }}
              transition={{ duration: 0.65, ease: EASE_FLIGHT }}
              style={{ transformStyle: 'preserve-3d' }}
              className="animate-wings-glide-3d relative flex flex-col items-center"
            >
              <svg
                viewBox="0 0 260 110"
                className="h-28 w-64 drop-shadow-[0_14px_24px_rgba(200,150,50,0.36)]"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="captainWingsGold" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#FFF0BF" />
                    <stop offset="42%" stopColor="#D6A23E" />
                    <stop offset="100%" stopColor="#946716" />
                  </linearGradient>
                </defs>

                {/* Left Wing Feathers */}
                <path
                  d="M100 44 L14 34 L28 48 L96 54 Z M98 56 L30 52 L44 64 L98 64 Z M102 66 L52 67 L66 77 L104 74 Z"
                  fill="url(#captainWingsGold)"
                />
                {/* Right Wing Feathers */}
                <path
                  d="M160 44 L246 34 L232 48 L164 54 Z M162 56 L230 52 L216 64 L162 64 Z M158 66 L208 67 L194 77 L156 74 Z"
                  fill="url(#captainWingsGold)"
                />
                {/* Center Medallion */}
                <circle cx="130" cy="56" r="28" fill="#10233B" stroke="url(#captainWingsGold)" strokeWidth="4.5" />
                {/* Ascending Aircraft Silhouette */}
                <path
                  d="M130 37 L134 51 L147 57 L147 61 L134 58 L133 68 L138 71 L138 74 L130 72 L122 74 L122 71 L127 68 L126 58 L113 61 L113 57 L126 51 Z"
                  fill="#FFF0BF"
                />
              </svg>
            </motion.div>

            {/* Glowing Golden Runway Centerline Beacons */}
            <div className="mt-2 flex items-center gap-3">
              {[0, 1, 2, 3, 4].map((b) => (
                <span
                  key={b}
                  style={
                    {
                      '--beacon-delay': `${b * 0.25}s`,
                    } as React.CSSProperties
                  }
                  className={`animate-runway-beacon h-1.5 rounded-full ${
                    togaEngaged
                      ? 'w-5 bg-[#4CE0C2] shadow-[0_0_10px_#4CE0C2]'
                      : 'w-3.5 bg-[#E6BE68] shadow-[0_0_10px_#E6BE68]'
                  }`}
                />
              ))}
            </div>

            <div className="mt-2.5 flex items-center gap-3 font-mono text-[10.5px] font-bold tracking-[0.14em] uppercase">
              <span className="text-[#8AC8F0]">
                ALT: {togaEngaged ? 'FL380 CLIMB' : 'RUNWAY 07L'}
              </span>
              <span aria-hidden="true" className="text-[#4B6C91]">
                ·
              </span>
              <span className={togaEngaged ? 'text-[#4CE0C2]' : 'text-[#E6BE68]'}>
                THRUST: {togaEngaged ? '100% TOGA' : 'IDLE ARMED'}
              </span>
            </div>
          </div>

          <div className="relative mb-5 flex justify-center">
            <button
              type="button"
              onClick={() => setTogaEngaged((prev) => !prev)}
              className={`font-ui inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl border px-4 py-2 text-xs font-semibold tracking-[0.12em] uppercase shadow-md transition-all active:scale-95 ${
                togaEngaged
                  ? 'border-[#4CE0C2] bg-[#164A5A] text-[#E6FFFA]'
                  : 'border-[#E6BE68]/70 bg-[#1B3960] text-[#FFFDF7]'
              }`}
            >
              <PlaneTakeoff className="h-4 w-4 text-[#E6BE68]" />
              <span>
                {togaEngaged ? 'Cruise Altitude Reached · Reset' : 'Advance Takeoff Throttles'}
              </span>
            </button>
          </div>

          {/* Live T-Minus Flight Countdown */}
          <div className="relative grid grid-cols-4 gap-2 sm:gap-3">
            {[
              { label: 'Days', value: countdown.days },
              { label: 'Hours', value: countdown.hours },
              { label: 'Minutes', value: countdown.minutes },
              { label: 'Seconds', value: countdown.seconds },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-[#5CA6D9]/25 bg-white/[0.06] px-2 py-3 backdrop-blur-md"
              >
                <p className="font-editorial text-2xl font-bold tabular-nums text-[#FFFFFF] sm:text-3xl">
                  {String(item.value).padStart(2, '0')}
                </p>
                <p className="font-ui mt-0.5 text-[9.5px] font-semibold tracking-[0.18em] text-[#9BB9D6] uppercase">
                  {item.label}
                </p>
              </div>
            ))}
          </div>

          {content.additionalMessage && (
            <p className="font-editorial relative mx-auto mt-5 max-w-lg text-sm leading-relaxed italic text-[#D5E6F4]">
              “{content.additionalMessage}”
            </p>
          )}
        </section>

        {/* ============================================================
            2. 3D COCKPIT FLIGHT-LOGBOOK & DEPARTURE BOARD
            ============================================================ */}
        <section
          data-edit-section="story"
          style={{ perspective: '1200px' }}
          className="rounded-[28px] border border-[#BFD6E6] bg-[#F7FAFD] p-6 shadow-[0_18px_40px_rgba(18,38,63,0.1)] sm:p-7"
        >
          <div className="text-center">
            <p className="font-ui text-[10px] font-bold tracking-[0.26em] text-[#B58222] uppercase">
              PILOT LOGBOOK · FLIGHT HOURS &amp; RATINGS
            </p>
            <h2 className="font-editorial mt-1 text-2xl font-semibold text-[#12263F] sm:text-3xl">
              Ascent to Captain’s Wings
            </h2>
            <p className="font-ui mt-1 text-xs text-[#5C7794]">
              Select any flight rating below, then tap the 3D logbook card to flip cockpit telemetry.
            </p>
          </div>

          <CustomFeaturePhoto
            override={content.customImages?.['story-feature-photo']}
            alt={`${content.partnerOne} aviation graduation portrait`}
            borderClassName="border-[#BFD6E6]"
          />

          {milestones.length > 0 && (
            <>
              {/* Dark Cockpit Departure Selector Strip */}
              <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4">
                {milestones.map((m, idx) => {
                  const telemetry = FLIGHT_TELEMETRY[idx % FLIGHT_TELEMETRY.length];
                  const Icon = telemetry.icon;
                  const isActive = idx === safeIdx;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => {
                        setActiveLogIdx(idx);
                        setLogFlipped(false);
                      }}
                      className={`flex min-h-[74px] cursor-pointer flex-col justify-between rounded-2xl border p-3 text-left transition-all duration-200 active:scale-[0.97] ${
                        isActive
                          ? 'border-[#C89632] bg-[#12263F] text-white shadow-[0_12px_24px_rgba(18,38,63,0.28)]'
                          : 'border-[#C7DBE9] bg-white text-[#12263F] hover:border-[#C89632]'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span
                          className={`font-mono text-[10px] font-bold ${
                            isActive ? 'text-[#E6BE68]' : 'text-[#5C7794]'
                          }`}
                        >
                          {telemetry.code}
                        </span>
                        <Icon
                          className={`h-3.5 w-3.5 ${
                            isActive ? 'text-[#7BC4F0]' : 'text-[#B58222]'
                          }`}
                        />
                      </div>
                      <div className="mt-1">
                        <p className="font-editorial text-base leading-none font-bold">
                          {m.year}
                        </p>
                        <p
                          className={`font-mono mt-0.5 text-[9.5px] ${
                            isActive ? 'text-[#B8D4EA]' : 'text-[#5C7794]'
                          }`}
                        >
                          {telemetry.alt}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>

              {activeMilestone && (
                <div className="mt-5">
                  <button
                    type="button"
                    onClick={() => setLogFlipped((prev) => !prev)}
                    aria-label="Flip 3D aviation flight logbook card"
                    className="block w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-[#183A63]"
                  >
                    <motion.div
                      animate={{ rotateY: logFlipped ? 180 : 0 }}
                      transition={{ duration: 0.62, ease: EASE_FLIGHT }}
                      style={{ transformStyle: 'preserve-3d' }}
                      className="relative min-h-[225px] w-full"
                    >
                      {/* FRONT: Ivory Flight Log Entry */}
                      <div
                        style={{ backfaceVisibility: 'hidden' }}
                        className="absolute inset-0 flex flex-col justify-between rounded-2xl border-2 border-[#C7DBE9] bg-white p-5 shadow-[0_12px_28px_rgba(18,38,63,0.1)]"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex items-center gap-3">
                            <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#C89632]/40 bg-[#12263F] text-[#E6BE68] shadow-md">
                              <ActiveTelemetryIcon className="h-5 w-5" />
                            </div>
                            <div>
                              <p className="font-mono text-[10.5px] font-bold tracking-[0.16em] text-[#B58222] uppercase">
                                {activeMilestone.chapter} · {activeMilestone.year} · {activeTelemetry.alt}
                              </p>
                              <h3 className="font-editorial text-xl font-semibold text-[#12263F]">
                                {activeMilestone.title}
                              </h3>
                            </div>
                          </div>
                        </div>

                        <p className="font-ui mt-3 text-sm leading-relaxed text-[#304C6D]">
                          {activeMilestone.story}
                        </p>

                        <div className="mt-4 flex items-center justify-between border-t border-[#E4EEF6] pt-3 text-[11px]">
                          <span className="font-ui inline-flex items-center gap-1.5 font-medium text-[#183A63]">
                            <MapPin className="h-3.5 w-3.5 text-[#C89632]" />
                            {activeMilestone.location}
                          </span>
                          <span className="font-ui font-semibold tracking-[0.1em] text-[#B58222] uppercase">
                            Tap for Flight Log ↻
                          </span>
                        </div>
                      </div>

                      {/* BACK: Cockpit Avionics Flight Log Stamp */}
                      <div
                        style={{
                          backfaceVisibility: 'hidden',
                          transform: 'rotateY(180deg)',
                        }}
                        className="absolute inset-0 flex flex-col items-center justify-center rounded-2xl border border-[#C89632]/55 bg-gradient-to-br from-[#0F223A] via-[#17355A] to-[#0D1C31] p-6 text-center text-white shadow-[0_14px_32px_rgba(12,26,46,0.3)]"
                      >
                        <span className="font-mono text-[11px] font-bold tracking-[0.22em] text-[#E6BE68] uppercase">
                          RATING: {activeTelemetry.code} · {activeTelemetry.hrs} · {activeTelemetry.alt}
                        </span>
                        <h3 className="font-editorial mt-2 text-2xl font-bold text-white">
                          {activeMilestone.title}
                        </h3>
                        <p className="font-editorial mt-2 max-w-md text-sm italic text-[#D2E4F5]">
                          “{activeMilestone.story}”
                        </p>
                        <p className="font-mono mt-4 text-[10.5px] font-semibold tracking-[0.16em] text-[#7BC4F0] uppercase">
                          LOGGED AT {activeMilestone.location} · TAP TO FLIP BACK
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
            3. PRE-FLIGHT BOARDING WELCOME
            ============================================================ */}
        <section
          data-edit-section="welcome"
          className="rounded-[26px] border border-[#BFD6E6] bg-white p-6 text-center shadow-[0_14px_32px_rgba(18,38,63,0.08)]"
        >
          <p className="font-ui text-[10px] font-bold tracking-[0.26em] text-[#B58222] uppercase">
            PRE-FLIGHT LOUNGE
          </p>
          <h2 className="font-editorial mt-1.5 text-2xl font-semibold text-[#12263F]">
            {content.welcomeEventTitle}
          </h2>
          <p className="font-ui mt-1 text-xs font-semibold text-[#183A63]">
            {content.welcomeEventDate} · {content.welcomeEventVenue}
          </p>
          <p className="font-editorial mx-auto mt-2.5 max-w-md text-sm italic text-[#476484]">
            {content.welcomeEventNote}
          </p>
        </section>

        {/* ============================================================
            4. GRADUATION FLIGHT ITINERARY
            ============================================================ */}
        <section
          data-edit-section="timeline"
          className="rounded-[26px] border border-[#BFD6E6] bg-[#F7FAFD] p-6 shadow-[0_14px_32px_rgba(18,38,63,0.08)]"
        >
          <div className="mb-5 text-center">
            <p className="font-ui text-[10px] font-bold tracking-[0.26em] text-[#B58222] uppercase">
              GRADUATION FLIGHT ITINERARY
            </p>
            <h2 className="font-editorial mt-1 text-2xl font-semibold text-[#12263F]">
              From Boarding to Final Approach
            </h2>
          </div>

          <ol className="relative space-y-4 border-l-2 border-[#C89632]/50 pl-5">
            {content.timeline.map((event) => (
              <li
                key={event.id}
                className="relative rounded-2xl border border-[#CEE0EE] bg-white p-4 shadow-sm"
              >
                <span
                  aria-hidden="true"
                  className="absolute top-5 -left-[27px] flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-[#F7FAFD] bg-[#183A63]"
                />
                <div className="flex items-center gap-1.5 text-[11px] font-bold tracking-[0.14em] text-[#B58222] uppercase">
                  <Clock className="h-3.5 w-3.5" />
                  <span>{event.time}</span>
                </div>
                <h3 className="font-editorial mt-1 text-lg font-semibold text-[#12263F]">
                  {event.title}
                </h3>
                <p className="font-ui mt-0.5 text-xs leading-relaxed text-[#476484]">
                  {event.subtitle}
                </p>
              </li>
            ))}
          </ol>
        </section>

        {/* ============================================================
            5. AVIATION ATTIRE PALETTE
            ============================================================ */}
        <section
          data-edit-section="attire"
          className="rounded-[26px] border border-[#BFD6E6] bg-white p-6 text-center shadow-[0_14px_32px_rgba(18,38,63,0.08)]"
        >
          <p className="font-ui text-[10px] font-bold tracking-[0.26em] text-[#B58222] uppercase">
            CABIN DRESS CODE
          </p>
          <h2 className="font-editorial mt-1 text-2xl font-semibold text-[#12263F]">
            {content.dressCodeTitle}
          </h2>
          <p className="font-ui mx-auto mt-2 max-w-md text-xs leading-relaxed text-[#476484]">
            {content.dressCodeSubtitle}
          </p>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-4">
            {FLIGHT_SWATCHES.map((swatch) => (
              <div key={swatch.name} className="flex flex-col items-center gap-1.5">
                <span
                  style={{ backgroundColor: swatch.hex }}
                  className="h-9 w-9 rounded-full border-2 border-[#BFD6E6] shadow-inner"
                />
                <span className="font-ui text-[10px] font-medium text-[#304C6D]">
                  {swatch.name}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* ============================================================
            6. HANGAR PARKING & HOTEL ACCOMMODATIONS
            ============================================================ */}
        <section
          data-edit-section="stay"
          className="rounded-[26px] border border-[#BFD6E6] bg-[#F7FAFD] p-6 shadow-[0_14px_32px_rgba(18,38,63,0.08)]"
        >
          <div className="text-center">
            <p className="font-ui text-[10px] font-bold tracking-[0.26em] text-[#B58222] uppercase">
              GATE ARRIVAL &amp; STAYS
            </p>
            <h2 className="font-editorial mt-1 text-2xl font-semibold text-[#12263F]">
              Hangar Parking &amp; Hotels
            </h2>
            <p className="font-ui mx-auto mt-2 max-w-md text-xs leading-relaxed text-[#476484]">
              {content.stayIntro}
            </p>
            {content.stayBookingCode && (
              <p className="font-mono mt-2 text-xs font-bold tracking-[0.16em] text-[#183A63] uppercase">
                Boarding Code: {content.stayBookingCode}
              </p>
            )}
          </div>

          <CustomFeaturePhoto
            override={content.customImages?.['venue-feature-photo']}
            alt={`${content.venueName} aviation hangar photo`}
            borderClassName="border-[#BFD6E6]"
          />

          {content.hotels.length > 0 && (
            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {content.hotels.map((hotel) => (
                <div
                  key={hotel.id}
                  className="flex flex-col justify-between rounded-2xl border border-[#CEE0EE] bg-white p-4 shadow-sm"
                >
                  <div>
                    <h3 className="font-editorial text-base font-semibold text-[#12263F]">
                      {hotel.name}
                    </h3>
                    <p className="font-ui mt-0.5 text-[11px] font-semibold text-[#B58222]">
                      {hotel.distance}
                    </p>
                    <p className="font-ui mt-1.5 text-xs leading-relaxed text-[#476484]">
                      {hotel.note}
                    </p>
                  </div>
                  <a
                    href={buildMapsUrl(hotel.name, content.venueLocation, hotel.mapsUrl)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-ui mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#183A63] underline underline-offset-2"
                  >
                    <span>Open Flight Map</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* ============================================================
            7. 3D FIRST-CLASS GOLDEN BOARDING PASS KEEPSAKE
            ============================================================ */}
        <section
          data-edit-section="gift"
          style={{ perspective: '1000px' }}
          className="rounded-[26px] border border-[#BFD6E6] bg-gradient-to-b from-white to-[#EDF4FA] p-6 text-center shadow-[0_16px_34px_rgba(18,38,63,0.1)]"
        >
          <p className="font-ui text-[10px] font-bold tracking-[0.26em] text-[#B58222] uppercase">
            CLEAR SKIES &amp; NEXT HORIZON
          </p>
          <h2 className="font-editorial mt-1 text-2xl font-semibold text-[#12263F]">
            {content.giftHeadline}
          </h2>
          <p className="font-ui mx-auto mt-2 max-w-md text-xs leading-relaxed text-[#476484]">
            {content.giftNote}
          </p>

          <div className="mt-5 flex flex-col items-center">
            <button
              type="button"
              onClick={() => setBoardingPassOpen((prev) => !prev)}
              aria-expanded={boardingPassOpen}
              className="flex min-h-[48px] w-full max-w-sm cursor-pointer items-center justify-center gap-2.5 rounded-2xl border border-[#C89632] bg-[#12263F] px-5 py-3 text-xs font-semibold tracking-[0.14em] text-[#FFFDF7] uppercase shadow-[0_10px_24px_rgba(18,38,63,0.28)] transition-transform active:scale-[0.98]"
            >
              <Ticket className="h-4 w-4 text-[#E6BE68]" />
              <span>
                {boardingPassOpen
                  ? 'Fold Captain’s Boarding Pass'
                  : 'Unfold First-Class Boarding Pass'}
              </span>
            </button>

            <motion.div
              initial={false}
              animate={{
                opacity: boardingPassOpen ? 1 : 0,
                rotateX: boardingPassOpen ? 0 : -48,
                scaleY: boardingPassOpen ? 1 : 0.72,
                height: boardingPassOpen ? 'auto' : 0,
              }}
              transition={{ duration: 0.54, ease: EASE_FLIGHT }}
              style={{ transformOrigin: 'top center' }}
              className="w-full max-w-sm overflow-hidden"
            >
              <div className="mt-3 rounded-2xl border-2 border-dashed border-[#C89632] bg-[#FFFDF8] p-5 text-center shadow-inner">
                <div className="flex items-center justify-center gap-2 font-mono text-[10px] font-bold tracking-[0.2em] text-[#183A63] uppercase">
                  <Plane className="h-3.5 w-3.5 text-[#C89632]" />
                  <span>FIRST CLASS · FLIGHT 2026</span>
                </div>
                <p className="font-editorial mt-1.5 text-lg font-bold text-[#12263F]">
                  {content.giftRegistryLabel}
                </p>
                <p className="font-mono mt-1.5 text-xs leading-relaxed text-[#476484]">
                  {content.giftRegistryDetails}
                </p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ============================================================
            8. CUSTOMIZABLE MULTI-GUEST FLIGHT DECK RSVP
            ============================================================ */}
        <section
          data-edit-section="rsvp"
          className="rounded-[26px] border border-[#BFD6E6] bg-white p-5 shadow-[0_18px_38px_rgba(18,38,63,0.12)] sm:p-6"
        >
          <div className="mb-5 text-center">
            <p className="font-ui text-[10px] font-bold tracking-[0.26em] text-[#B58222] uppercase">
              PASSENGER MANIFEST · RSVP
            </p>
            <h2 className="font-editorial mt-1 text-2xl font-semibold text-[#12263F] sm:text-3xl">
              Confirm Your Boarding Pass
            </h2>
            <p className="font-ui mt-1 text-xs font-medium text-[#183A63]">
              {content.rsvpDeadline}
            </p>
          </div>

          {content.rsvpEnabled ? (
            <CustomRsvpForm
              templateId={templateId}
              content={content}
              onSubmitRsvp={onSubmitRsvp}
              idPrefix="golden-wings-rsvp"
            />
          ) : (
            <p className="font-ui rounded-xl border border-dashed border-[#BFD6E6] py-5 text-center text-xs text-[#5C7794]">
              RSVP responses are currently paused by the host.
            </p>
          )}

          {onReplayOpening && (
            <div className="mt-6 flex justify-center border-t border-[#E4EEF6] pt-5">
              <button
                type="button"
                onClick={onReplayOpening}
                className="font-ui inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl border border-[#C89632]/50 bg-[#ECF4FB] px-4 text-xs font-semibold text-[#12263F] transition-opacity hover:opacity-85"
              >
                <RotateCcw className="h-3.5 w-3.5 text-[#183A63]" />
                <span>Replay Takeoff Opening</span>
              </button>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
