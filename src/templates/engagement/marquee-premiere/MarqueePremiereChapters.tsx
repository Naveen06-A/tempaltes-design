import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Clapperboard,
  Clock,
  ExternalLink,
  Film,
  Gift,
  MapPin,
  RotateCcw,
  Shirt,
  Sparkles,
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

interface MarqueePremiereChaptersProps {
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

const REEL_BILLINGS = [
  'REEL 01 · OPENING SCENE',
  'REEL 02 · THE GOLDEN PROPOSAL',
  'REEL 03 · ENGAGEMENT PREMIERE',
];

const MARQUEE_SWATCHES = [
  { name: 'Marquee Gold', hex: '#F5C156' },
  { name: 'Curtain Teal', hex: '#1A4E5A' },
  { name: 'Velvet Crimson', hex: '#9C2530' },
  { name: 'Midnight Tux', hex: '#181412' },
  { name: 'Spotlight Silk', hex: '#FFF2D6' },
];

export const MarqueePremiereChapters: React.FC<MarqueePremiereChaptersProps> = ({
  templateId,
  content,
  onSubmitRsvp,
  onReplayOpening,
}) => {
  const [countdown, setCountdown] = useState<CountdownParts>(() =>
    computeCountdown(content.weddingIsoDate),
  );
  const [reelIndex, setReelIndex] = useState(0);
  const [reelAngle, setReelAngle] = useState(0);
  const [clapperOpen, setClapperOpen] = useState(false);
  const [takeNumber, setTakeNumber] = useState(1);
  const [ticketFlipped, setTicketFlipped] = useState(false);

  useEffect(() => {
    setCountdown(computeCountdown(content.weddingIsoDate));
    const timer = window.setInterval(() => {
      setCountdown(computeCountdown(content.weddingIsoDate));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [content.weddingIsoDate]);

  const handleSpinReel = () => {
    setReelAngle((prev) => prev + 180);
    setReelIndex((prev) => (prev + 1) % REEL_BILLINGS.length);
  };

  const handleSnapClapper = () => {
    setClapperOpen(true);
    window.setTimeout(() => {
      setClapperOpen(false);
      setTakeNumber((prev) => prev + 1);
    }, 280);
  };

  const venueMapsUrl = buildMapsUrl(
    content.venueName,
    content.venueLocation,
    content.mapsUrl,
  );

  return (
    <div className="relative w-full overflow-x-hidden bg-gradient-to-b from-[#120E0B] via-[#19130F] to-[#0D0A08] pb-24 text-[#FFF7E6]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-45"
        style={{
          backgroundImage:
            'radial-gradient(circle at 20% 10%, rgba(245,193,86,0.16) 0%, transparent 40%), radial-gradient(circle at 84% 38%, rgba(26,78,90,0.28) 0%, transparent 44%), radial-gradient(circle at 22% 82%, rgba(156,37,48,0.22) 0%, transparent 46%)',
        }}
      />

      <div className="relative mx-auto flex max-w-xl flex-col gap-12 px-5 pt-10 sm:px-7">
        {/* ======================== 1. INTERACTIVE 3D MARQUEE BULB & SPINNING REEL COUNTDOWN ======================== */}
        <section
          data-edit-section="countdown"
          className="relative overflow-hidden rounded-3xl border border-[#F5C156]/45 bg-gradient-to-b from-[#211913] to-[#140F0B] p-6 shadow-[0_20px_44px_rgba(0,0,0,0.5)]"
        >
          {/* Chasing Cinema Marquee Bulbs */}
          <div
            aria-hidden="true"
            className="mb-4 flex items-center justify-between px-2"
          >
            {[0, 0.3, 0.6, 0.9, 1.2, 1.5, 1.8, 2.1].map((delay, idx) => (
              <span
                key={idx}
                className="animate-marquee-bulb-pulse h-2.5 w-2.5 rounded-full bg-[#FFE596]"
                style={{ '--bulb-delay': `${delay}s` } as React.CSSProperties}
              />
            ))}
          </div>

          <div className="flex flex-col items-center text-center">
            <span className="font-ui text-[10px] font-bold tracking-[0.28em] text-[#F5C156] uppercase">
              Curtain Rises Soon
            </span>
            <h2 className="font-editorial mt-1 text-2xl font-bold text-[#FFF7E6]">
              {content.partnerOne} &amp; {content.partnerTwo} · The Premiere
            </h2>
            <p className="font-ui mt-1 text-xs text-[#C9B699]">
              {content.familiesLineOne}
              {content.familiesLineTwo ? ` · ${content.familiesLineTwo}` : ''}
            </p>

            {/* Interactive 3D Spinning Brass Film Reel */}
            <div className="mt-5 flex flex-col items-center" style={{ perspective: '900px' }}>
              <button
                type="button"
                onClick={handleSpinReel}
                aria-label="Spin the 35mm brass film reel to cycle premiere billings"
                className="group relative flex h-28 w-28 cursor-pointer items-center justify-center rounded-full border-4 border-[#F5C156] bg-gradient-to-br from-[#2B2016] to-[#120D09] shadow-[0_0_28px_rgba(245,193,86,0.28)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F5C156]"
              >
                <div
                  className="relative flex h-24 w-24 items-center justify-center rounded-full border-2 border-dashed border-[#FFE596]/60 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  style={{ transform: `rotate(${reelAngle}deg)` }}
                >
                  {[0, 60, 120, 180, 240, 300].map((deg) => (
                    <span
                      key={deg}
                      aria-hidden="true"
                      className="absolute h-4 w-4 rounded-full border border-[#F5C156]/60 bg-[#0D0A08]"
                      style={{
                        transform: `rotate(${deg}deg) translateY(-28px)`,
                      }}
                    />
                  ))}
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F5C156] text-[#140F0B] shadow">
                    <Film className="h-5 w-5" />
                  </div>
                </div>
              </button>

              <p className="font-ui mt-3 text-[11px] font-bold tracking-[0.2em] text-[#FFE596] uppercase">
                {REEL_BILLINGS[reelIndex]}
              </p>
              <span className="font-ui mt-0.5 text-[10px] text-[#B8A286]">
                Tap the 35mm reel to advance the preview
              </span>
            </div>

            {/* Illuminated Box-Office Countdown Tiles */}
            <div className="mt-6 grid w-full grid-cols-4 gap-2.5">
              {[
                { label: 'Days', value: countdown.days },
                { label: 'Hours', value: countdown.hours },
                { label: 'Mins', value: countdown.minutes },
                { label: 'Secs', value: countdown.seconds },
              ].map((unit) => (
                <div
                  key={unit.label}
                  className="flex flex-col items-center rounded-2xl border border-[#F5C156]/40 bg-[#120D0A] px-2 py-3.5 shadow-[inset_0_1px_12px_rgba(245,193,86,0.12)]"
                >
                  <span className="font-editorial text-2xl leading-none font-bold tabular-nums text-[#FFE596]">
                    {String(unit.value).padStart(2, '0')}
                  </span>
                  <span className="font-ui mt-1 text-[9px] font-semibold tracking-[0.18em] text-[#B8A286] uppercase">
                    {unit.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ======================== 2. INTERACTIVE 3D CLAPPERBOARD & 35MM FILMSTRIP STORY ======================== */}
        <section data-edit-section="story" className="space-y-5">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <span className="font-ui text-[10px] font-bold tracking-[0.24em] text-[#F5C156] uppercase">
                Director&apos;s Cut
              </span>
              <h2 className="font-editorial text-2xl font-bold text-[#FFF7E6]">
                Our Love Story in Three Acts
              </h2>
            </div>
            <span className="font-ui text-xs font-bold tabular-nums text-[#FFE596]">
              Take #{takeNumber}
            </span>
          </div>

          <CustomFeaturePhoto
            override={content.customImages?.['story-feature-photo']}
            alt={`${content.partnerOne} and ${content.partnerTwo} engagement film still`}
            borderClassName="border-[#F5C156]/45"
          />

          {/* Interactive 3D Cinema Clapperboard */}
          <button
            type="button"
            onClick={handleSnapClapper}
            aria-label="Snap the 3D cinema clapperboard for action"
            className="w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F5C156]"
            style={{ perspective: '900px' }}
          >
            <div className="overflow-hidden rounded-2xl border border-[#F5C156]/55 bg-[#1B1510] shadow-[0_14px_28px_rgba(0,0,0,0.42)]">
              {/* Hinged Striped Clapper Slate Arm */}
              <div
                className="flex h-7 w-full items-center justify-between border-b border-[#F5C156]/40 px-4 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{
                  transformOrigin: 'left bottom',
                  transform: clapperOpen ? 'rotateZ(-12deg)' : 'rotateZ(0deg)',
                  backgroundImage:
                    'repeating-linear-gradient(-55deg, #F5C156 0 14px, #16110D 14px 28px)',
                }}
              />
              <div className="flex items-center justify-between gap-3 px-4 py-3.5">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#9C2530] text-[#FFF7E6]">
                    <Clapperboard className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-ui text-[10px] font-bold tracking-[0.2em] text-[#F5C156] uppercase">
                      PRODUCTION · {content.partnerOne} &amp; {content.partnerTwo}
                    </p>
                    <p className="font-editorial text-sm font-semibold text-[#FFF7E6]">
                      Tap to Snap Clapperboard · Scene {content.loveStory.length} · Take {takeNumber}
                    </p>
                  </div>
                </div>
                <span className="font-ui text-[10px] font-bold tracking-[0.16em] text-[#FFE596] uppercase">
                  Action!
                </span>
              </div>
            </div>
          </button>

          {/* 35mm Sprocket Filmstrip Milestone Cards */}
          <div className="space-y-3.5">
            {content.loveStory.map((chapter, idx) => (
              <motion.article
                key={chapter.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="relative overflow-hidden rounded-2xl border border-[#F5C156]/35 bg-[#1F1813] p-5 shadow-[0_12px_26px_rgba(0,0,0,0.35)]"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-ui text-[10px] font-bold tracking-[0.22em] text-[#F5C156] uppercase">
                    {chapter.year} · Frame {chapter.chapter}
                  </span>
                  <span className="font-ui text-[11px] font-medium text-[#7FC4D1]">
                    {chapter.location}
                  </span>
                </div>
                <h3 className="font-editorial mt-1.5 text-lg font-bold text-[#FFF7E6]">
                  {chapter.title}
                </h3>
                <p className="font-ui mt-1.5 text-sm leading-relaxed text-[#D8C7AE]">
                  {chapter.story}
                </p>
              </motion.article>
            ))}
          </div>
        </section>

        {/* ======================== 3. RED CARPET LOBBY WELCOME ======================== */}
        <section
          data-edit-section="welcome"
          className="relative overflow-hidden rounded-3xl border border-[#F5C156]/55 bg-gradient-to-br from-[#6B1720] via-[#4D1017] to-[#26080B] p-6 text-[#FFF7E6] shadow-[0_18px_36px_rgba(0,0,0,0.46)]"
        >
          <div className="flex items-start gap-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#F5C156] text-[#140F0B] shadow">
              <Sparkles className="h-5 w-5" />
            </div>
            <div className="min-w-0 flex-1">
              <span className="font-ui text-[10px] font-bold tracking-[0.22em] text-[#FFE596] uppercase">
                Red Carpet Reception
              </span>
              <h2 className="font-editorial mt-0.5 text-xl font-bold text-white">
                {content.welcomeEventTitle}
              </h2>
              <p className="font-ui mt-1 text-xs font-semibold text-[#FCE5B8]">
                {content.welcomeEventDate}
              </p>
              <p className="font-ui mt-0.5 text-xs text-[#EBC5CB]">
                {content.welcomeEventVenue}
              </p>
              <p className="font-ui mt-2.5 text-sm leading-relaxed text-[#FFF2E2]">
                {content.welcomeEventNote}
              </p>
            </div>
          </div>
        </section>

        {/* ======================== 4. PREMIERE PROGRAMME SCHEDULE ======================== */}
        <section data-edit-section="timeline" className="space-y-4">
          <div className="text-center">
            <span className="font-ui text-[10px] font-bold tracking-[0.24em] text-[#F5C156] uppercase">
              Evening Programme
            </span>
            <h2 className="font-editorial mt-1 text-2xl font-bold text-[#FFF7E6]">
              Showtime Schedule
            </h2>
          </div>

          <div className="relative space-y-3 pl-7">
            <div
              aria-hidden="true"
              className="absolute top-3 bottom-3 left-3 w-0.5 bg-gradient-to-b from-[#F5C156] via-[#9C2530] to-[#1A4E5A]"
            />
            {content.timeline.map((item) => (
              <div
                key={item.id}
                className="relative rounded-2xl border border-[#F5C156]/30 bg-[#1F1813] p-4 shadow-[0_8px_20px_rgba(0,0,0,0.34)]"
              >
                <span
                  aria-hidden="true"
                  className="absolute top-4 -left-[26px] flex h-5 w-5 items-center justify-center rounded-full border-2 border-[#120E0B] bg-[#F5C156] text-[#120E0B] shadow"
                >
                  <Clock className="h-2.5 w-2.5" />
                </span>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-editorial text-base font-bold text-[#FFF7E6]">
                    {item.title}
                  </h3>
                  <span className="font-ui text-xs font-bold tabular-nums text-[#FFE596]">
                    {item.time}
                  </span>
                </div>
                <p className="font-ui mt-1 text-xs leading-relaxed text-[#C9B699]">
                  {item.subtitle}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ======================== 5. BLACK-TIE ATTIRE & THEATRE DIRECTIONS ======================== */}
        <section
          data-edit-section="attire"
          className="rounded-3xl border border-[#F5C156]/30 bg-[#1F1813] p-6 shadow-[0_14px_30px_rgba(0,0,0,0.36)]"
        >
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#2E2318] text-[#F5C156]">
              <Shirt className="h-5 w-5" />
            </div>
            <div>
              <span className="font-ui text-[10px] font-bold tracking-[0.22em] text-[#F5C156] uppercase">
                Red Carpet Dress Code
              </span>
              <h2 className="font-editorial text-xl font-bold text-[#FFF7E6]">
                {content.dressCodeTitle}
              </h2>
            </div>
          </div>

          <p className="font-ui mt-3 text-sm leading-relaxed text-[#D8C7AE]">
            {content.dressCodeSubtitle}
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-3">
            {MARQUEE_SWATCHES.map((swatch) => (
              <div key={swatch.name} className="flex items-center gap-1.5">
                <span
                  className="h-5 w-5 rounded-full border border-[#F5C156]/60 shadow"
                  style={{ backgroundColor: swatch.hex }}
                />
                <span className="font-ui text-[11px] font-medium text-[#D8C7AE]">
                  {swatch.name}
                </span>
              </div>
            ))}
          </div>
        </section>

        <section
          data-edit-section="stay"
          className="rounded-3xl border border-[#F5C156]/30 bg-[#1F1813] p-6 shadow-[0_14px_30px_rgba(0,0,0,0.36)]"
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#16363E] text-[#8CD5E3]">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <span className="font-ui text-[10px] font-bold tracking-[0.22em] text-[#8CD5E3] uppercase">
                  Theatre Arrival &amp; Stays
                </span>
                <h2 className="font-editorial text-xl font-bold text-[#FFF7E6]">
                  Grand Marquee Directions
                </h2>
              </div>
            </div>
            <a
              href={venueMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-ui inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-[#F5C156] px-3 text-xs font-semibold text-[#140F0B] transition-opacity hover:opacity-90"
            >
              <MapPin className="h-3.5 w-3.5" />
              <span>Map</span>
            </a>
          </div>

          <p className="font-ui mt-3 text-sm leading-relaxed text-[#D8C7AE]">
            {content.stayIntro}
          </p>

          <CustomFeaturePhoto
            override={content.customImages?.['venue-feature-photo']}
            alt={`${content.venueName} cinema theatre venue photo`}
            borderClassName="border-[#F5C156]/40"
          />

          <div className="mt-4 space-y-2.5">
            {content.hotels.map((spot) => (
              <div
                key={spot.id}
                className="flex items-start justify-between gap-3 rounded-2xl border border-[#F5C156]/25 bg-[#15100C] p-3.5"
              >
                <div className="min-w-0">
                  <h3 className="font-editorial text-base font-bold text-[#FFF7E6]">
                    {spot.name}
                  </h3>
                  <p className="font-ui text-[11px] font-semibold text-[#F5C156]">
                    {spot.distance}
                  </p>
                  <p className="font-ui mt-1 text-xs text-[#C9B699]">
                    {spot.note}
                  </p>
                </div>
                {spot.mapsUrl && (
                  <a
                    href={spot.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open directions for ${spot.name}`}
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#F5C156]/40 bg-[#221A14] text-[#FFE596]"
                  >
                    <ExternalLink className="h-4 w-4" />
                  </a>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* ======================== 6. INTERACTIVE 3D FLIPPING GOLDEN VIP TICKET (GIFT) ======================== */}
        <section
          data-edit-section="gift"
          className="rounded-3xl border border-[#F5C156]/45 bg-gradient-to-b from-[#231B14] to-[#15100C] p-6 text-center shadow-[0_18px_36px_rgba(0,0,0,0.44)]"
        >
          <span className="font-ui text-[10px] font-bold tracking-[0.24em] text-[#F5C156] uppercase">
            Box Office Keepsake
          </span>
          <h2 className="font-editorial mt-1 text-2xl font-bold text-[#FFF7E6]">
            {content.giftHeadline}
          </h2>
          <p className="font-ui mx-auto mt-2 max-w-md text-sm text-[#D8C7AE]">
            {content.giftNote}
          </p>

          <div className="tarot-3d-stage mx-auto mt-6 max-w-xs">
            <button
              type="button"
              onClick={() => setTicketFlipped((prev) => !prev)}
              aria-pressed={ticketFlipped}
              aria-label="Flip the golden VIP engagement ticket to view gift note"
              className="relative h-44 w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F5C156]"
            >
              <div
                className="tarot-3d-inner relative h-full w-full"
                style={{
                  transform: ticketFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
                }}
              >
                {/* Ticket Front */}
                <div className="tarot-3d-face absolute inset-0 flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#FFE596] bg-gradient-to-br from-[#F5C156] via-[#D99B29] to-[#B07718] p-5 text-center text-[#1B1208] shadow-[0_14px_28px_rgba(0,0,0,0.45)]">
                  <Ticket className="h-7 w-7 text-[#1B1208]" />
                  <span className="font-ui mt-2 text-[10px] font-extrabold tracking-[0.26em] uppercase">
                    ADMIT ONE · VIP PREMIERE
                  </span>
                  <p className="font-editorial mt-1 text-lg font-bold">
                    {content.partnerOne} &amp; {content.partnerTwo}
                  </p>
                  <span className="font-ui mt-2 rounded-full bg-[#1B1208] px-3 py-1 text-[10px] font-bold tracking-[0.16em] text-[#FFE596] uppercase">
                    Tap to Flip Ticket
                  </span>
                </div>

                {/* Ticket Back (Registry Details) */}
                <div className="tarot-3d-face tarot-3d-back absolute inset-0 flex flex-col items-center justify-center rounded-2xl border-2 border-[#F5C156] bg-[#16363E] p-5 text-center text-[#FFF7E6] shadow-[0_14px_28px_rgba(0,0,0,0.45)]">
                  <div className="flex items-center justify-center gap-1.5 text-[#FFE596]">
                    <Gift className="h-4 w-4" />
                    <span className="font-ui text-[10px] font-bold tracking-[0.2em] uppercase">
                      {content.giftRegistryLabel}
                    </span>
                  </div>
                  <p className="font-ui mt-2.5 text-xs leading-relaxed text-[#E6F4F7]">
                    {content.giftRegistryDetails}
                  </p>
                  <span className="font-ui mt-3 text-[10px] font-bold tracking-[0.16em] text-[#F5C156] uppercase">
                    Tap to Flip Back
                  </span>
                </div>
              </div>
            </button>
          </div>
        </section>

        {/* ======================== 7. MULTI-GUEST PREMIERE RSVP ======================== */}
        {content.rsvpEnabled && (
          <section
            data-edit-section="rsvp"
            className="rounded-3xl border border-[#F5C156]/35 bg-[#1F1813] p-6 shadow-[0_16px_34px_rgba(0,0,0,0.4)]"
          >
            <div className="mb-5 text-center">
              <span className="font-ui text-[10px] font-bold tracking-[0.24em] text-[#F5C156] uppercase">
                Reserve Your Front-Row Seat
              </span>
              <h2 className="font-editorial mt-1 text-2xl font-bold text-[#FFF7E6]">
                Premiere Engagement RSVP
              </h2>
              <p className="font-ui mt-1 text-xs text-[#C9B699]">
                {content.rsvpDeadline}
              </p>
            </div>

            <CustomRsvpForm
              templateId={templateId}
              content={content}
              onSubmitRsvp={onSubmitRsvp}
              idPrefix="marquee-premiere"
            />
          </section>
        )}

        {/* Footer & Replay */}
        <footer className="flex flex-col items-center gap-3 pt-2 text-center">
          <p className="font-editorial text-sm italic text-[#D8C7AE]">
            {content.additionalMessage}
          </p>
          {onReplayOpening && (
            <button
              type="button"
              onClick={onReplayOpening}
              className="font-ui inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-full border border-[#F5C156]/55 bg-[#1F1813] px-5 text-xs font-semibold tracking-[0.16em] text-[#FFE596] uppercase shadow-sm transition-transform active:scale-95"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Replay Premiere Film</span>
            </button>
          )}
        </footer>
      </div>
    </div>
  );
};
