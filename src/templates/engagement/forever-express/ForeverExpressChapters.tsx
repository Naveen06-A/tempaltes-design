import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Clock,
  ExternalLink,
  Gift,
  MapPin,
  RotateCcw,
  Shirt,
  Ticket,
  TrainFront,
} from 'lucide-react';
import type {
  InvitationContent,
  RsvpSubmission,
  SupportedLanguage,
} from '../../../types/invitation';
import { buildMapsUrl } from '../../registry';
import { CustomRsvpForm } from '../../../components/rsvp/CustomRsvpForm';
import { CustomFeaturePhoto } from '../../../components/media/CustomFeaturePhoto';

interface ForeverExpressChaptersProps {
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

const SPLIT_FLAP_WORDS = [
  { word: 'FOREVER', subtitle: 'Platform 01 · Non-Stop Engagement Express' },
  { word: 'SAY YES', subtitle: 'Carriage 01 · Champagne Toast Boarding' },
  { word: 'EXPRESS', subtitle: 'First-Class Saloon · All Aboard' },
];

const EXPRESS_SWATCHES = [
  { name: 'Saloon Burgundy', hex: '#6B1C28' },
  { name: 'Antique Brass', hex: '#C6953E' },
  { name: 'Velvet Espresso', hex: '#2D1614' },
  { name: 'Emerald Sleeper', hex: '#1B4D3E' },
  { name: 'Ivory Rose', hex: '#FAF3E3' },
];

export const ForeverExpressChapters: React.FC<ForeverExpressChaptersProps> = ({
  templateId,
  content,
  onSubmitRsvp,
  onReplayOpening,
}) => {
  const [countdown, setCountdown] = useState<CountdownParts>(() =>
    computeCountdown(content.weddingIsoDate),
  );
  const [boardIndex, setBoardIndex] = useState(0);
  const [flipGeneration, setFlipGeneration] = useState(0);
  const [passFlipped, setPassFlipped] = useState(false);

  useEffect(() => {
    setCountdown(computeCountdown(content.weddingIsoDate));
    const timer = window.setInterval(() => {
      setCountdown(computeCountdown(content.weddingIsoDate));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [content.weddingIsoDate]);

  const activeBoard = SPLIT_FLAP_WORDS[boardIndex];

  const handleFlipDepartureBoard = () => {
    setBoardIndex((prev) => (prev + 1) % SPLIT_FLAP_WORDS.length);
    setFlipGeneration((prev) => prev + 1);
  };

  const venueMapsUrl = buildMapsUrl(
    content.venueName,
    content.venueLocation,
    content.mapsUrl,
  );

  return (
    <div className="relative w-full overflow-x-hidden bg-gradient-to-b from-[#FAF3E3] via-[#F4E9D2] to-[#ECDEC3] pb-24 text-[#2D1614]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-45"
        style={{
          backgroundImage:
            'radial-gradient(circle at 18% 10%, rgba(198,149,62,0.18) 0%, transparent 42%), radial-gradient(circle at 84% 46%, rgba(107,28,40,0.09) 0%, transparent 45%), radial-gradient(circle at 22% 84%, rgba(198,149,62,0.16) 0%, transparent 46%)',
        }}
      />

      <div className="relative mx-auto flex max-w-xl flex-col gap-12 px-5 pt-10 sm:px-7">
        {/* ======================== 1. INTERACTIVE 3D MECHANICAL SPLIT-FLAP DEPARTURE BOARD & COUNTDOWN ======================== */}
        <section
          data-edit-section="countdown"
          className="relative overflow-hidden rounded-3xl border border-[#D8C19B] bg-[#FFFDF8] p-6 shadow-[0_18px_40px_rgba(45,22,20,0.12)]"
        >
          <div className="flex flex-col items-center text-center">
            <span className="font-ui text-[10px] font-bold tracking-[0.26em] text-[#6B1C28] uppercase">
              Grand Terminus Departures
            </span>
            <h2 className="font-editorial mt-1 text-2xl font-bold text-[#2D1614]">
              {content.partnerOne} &amp; {content.partnerTwo}
            </h2>
            <p className="font-ui mt-1 text-xs text-[#6E4D45]">
              {content.familiesLineOne}
              {content.familiesLineTwo ? ` · ${content.familiesLineTwo}` : ''}
            </p>

            {/* Interactive 3D Split-Flap Mechanical Station Board */}
            <div className="mt-5 w-full" style={{ perspective: '900px' }}>
              <button
                type="button"
                onClick={handleFlipDepartureBoard}
                aria-label="Flip the vintage mechanical split-flap departure board"
                className="group w-full cursor-pointer rounded-2xl border-2 border-[#C6953E] bg-gradient-to-b from-[#231814] to-[#140D0B] p-4 shadow-[0_14px_30px_rgba(45,22,20,0.28)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6B1C28]"
              >
                <div className="mb-2.5 flex items-center justify-between px-1 text-[9px] font-bold tracking-[0.22em] text-[#C6953E] uppercase">
                  <span>Destination</span>
                  <span>Tap to Flip</span>
                </div>

                <div className="grid grid-cols-7 gap-1.5">
                  {activeBoard.word.split('').map((char, idx) => (
                    <motion.div
                      key={`${flipGeneration}-${idx}`}
                      initial={{ rotateX: -88, opacity: 0.4 }}
                      animate={{ rotateX: 0, opacity: 1 }}
                      transition={{
                        duration: 0.42,
                        delay: idx * 0.045,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      style={{ transformOrigin: 'center center' }}
                      className="relative flex h-12 items-center justify-center rounded-lg border border-[#C6953E]/45 bg-gradient-to-b from-[#2E221D] via-[#1C1411] to-[#120D0B] shadow-inner"
                    >
                      {/* Mechanical Split-Flap Center Hinge Line */}
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 top-1/2 h-[1px] bg-black/70"
                      />
                      <span className="font-ui text-lg font-extrabold tracking-wide text-[#FAF3E3] sm:text-xl">
                        {char === ' ' ? '\u00A0' : char}
                      </span>
                    </motion.div>
                  ))}
                </div>

                <p className="font-ui mt-3 text-[10px] font-semibold tracking-[0.16em] text-[#F4DCA4] uppercase">
                  {activeBoard.subtitle}
                </p>
              </button>
            </div>

            {/* Station Clock Countdown Grid */}
            <div className="mt-6 grid w-full grid-cols-4 gap-2.5">
              {[
                { label: 'Days', value: countdown.days },
                { label: 'Hours', value: countdown.hours },
                { label: 'Mins', value: countdown.minutes },
                { label: 'Secs', value: countdown.seconds },
              ].map((unit) => (
                <div
                  key={unit.label}
                  className="flex flex-col items-center rounded-2xl border border-[#DFC9A4] bg-[#FAF3E3] px-2 py-3.5"
                >
                  <span className="font-editorial text-2xl leading-none font-bold tabular-nums text-[#6B1C28]">
                    {String(unit.value).padStart(2, '0')}
                  </span>
                  <span className="font-ui mt-1 text-[9px] font-semibold tracking-[0.18em] text-[#8A6224] uppercase">
                    {unit.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ======================== 2. FIRST-CLASS RAIL STOPS (STORY) ======================== */}
        <section data-edit-section="story" className="space-y-5">
          <div className="text-center">
            <span className="font-ui text-[10px] font-bold tracking-[0.24em] text-[#6B1C28] uppercase">
              Our Journey So Far
            </span>
            <h2 className="font-editorial mt-1 text-2xl font-bold text-[#2D1614]">
              Three Stops to Forever
            </h2>
          </div>

          <CustomFeaturePhoto
            override={content.customImages?.['story-feature-photo']}
            alt={`${content.partnerOne} and ${content.partnerTwo} engagement portrait`}
            borderClassName="border-[#D8C19B]"
          />

          <div className="space-y-3.5">
            {content.loveStory.map((chapter, idx) => (
              <motion.article
                key={chapter.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.42, delay: idx * 0.06 }}
                className="overflow-hidden rounded-2xl border border-[#DFC9A4] bg-[#FFFDF8] shadow-[0_10px_24px_rgba(45,22,20,0.08)]"
              >
                <div className="flex items-center justify-between border-b border-[#EAD9BC] bg-[#F6ECDA] px-5 py-2.5 text-xs">
                  <span className="font-ui text-[10px] font-bold tracking-[0.2em] text-[#6B1C28] uppercase">
                    {chapter.year} · Carriage {chapter.chapter}
                  </span>
                  <span className="font-ui text-[11px] font-medium text-[#7C593C]">
                    {chapter.location}
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="font-editorial text-lg font-bold text-[#2D1614]">
                    {chapter.title}
                  </h3>
                  <p className="font-ui mt-1.5 text-sm leading-relaxed text-[#59342F]">
                    {chapter.story}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        {/* ======================== 3. PLATFORM 01 WELCOME ======================== */}
        <section
          data-edit-section="welcome"
          className="relative overflow-hidden rounded-3xl border border-[#C6953E]/75 bg-gradient-to-br from-[#6B1C28] via-[#51131D] to-[#2F0A10] p-6 text-[#FAF3E3] shadow-[0_18px_36px_rgba(45,22,20,0.3)]"
        >
          <div className="flex items-start gap-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#C6953E] text-[#2D1614] shadow">
              <TrainFront className="h-5 w-5" />
            </div>
            <div className="min-w-0 flex-1">
              <span className="font-ui text-[10px] font-bold tracking-[0.22em] text-[#F4DCA4] uppercase">
                Platform Welcome
              </span>
              <h2 className="font-editorial mt-0.5 text-xl font-bold text-white">
                {content.welcomeEventTitle}
              </h2>
              <p className="font-ui mt-1 text-xs font-semibold text-[#F4DCA4]">
                {content.welcomeEventDate}
              </p>
              <p className="font-ui mt-0.5 text-xs text-[#E8C8CD]">
                {content.welcomeEventVenue}
              </p>
              <p className="font-ui mt-2.5 text-sm leading-relaxed text-[#FFF3E6]">
                {content.welcomeEventNote}
              </p>
            </div>
          </div>
        </section>

        {/* ======================== 4. GRAND SALOON TIMETABLE ======================== */}
        <section data-edit-section="timeline" className="space-y-4">
          <div className="text-center">
            <span className="font-ui text-[10px] font-bold tracking-[0.24em] text-[#6B1C28] uppercase">
              Evening Timetable
            </span>
            <h2 className="font-editorial mt-1 text-2xl font-bold text-[#2D1614]">
              Saloon Schedule
            </h2>
          </div>

          <div className="relative space-y-3 pl-7">
            <div
              aria-hidden="true"
              className="absolute top-3 bottom-3 left-3 w-0.5 bg-gradient-to-b from-[#6B1C28] via-[#C6953E] to-[#2D1614]"
            />
            {content.timeline.map((item) => (
              <div
                key={item.id}
                className="relative rounded-2xl border border-[#DFC9A4] bg-[#FFFDF8] p-4 shadow-[0_8px_20px_rgba(45,22,20,0.07)]"
              >
                <span
                  aria-hidden="true"
                  className="absolute top-4 -left-[26px] flex h-5 w-5 items-center justify-center rounded-full border-2 border-[#FAF3E3] bg-[#6B1C28] text-[#F4DCA4] shadow"
                >
                  <Clock className="h-2.5 w-2.5" />
                </span>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-editorial text-base font-bold text-[#2D1614]">
                    {item.title}
                  </h3>
                  <span className="font-ui text-xs font-bold tabular-nums text-[#6B1C28]">
                    {item.time}
                  </span>
                </div>
                <p className="font-ui mt-1 text-xs leading-relaxed text-[#6E4D45]">
                  {item.subtitle}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ======================== 5. FIRST-CLASS ATTIRE & STATION ARRIVAL ======================== */}
        <section
          data-edit-section="attire"
          className="rounded-3xl border border-[#DFC9A4] bg-[#FFFDF8] p-6 shadow-[0_12px_28px_rgba(45,22,20,0.08)]"
        >
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F6E8EA] text-[#6B1C28]">
              <Shirt className="h-5 w-5" />
            </div>
            <div>
              <span className="font-ui text-[10px] font-bold tracking-[0.22em] text-[#8A6224] uppercase">
                Saloon Attire
              </span>
              <h2 className="font-editorial text-xl font-bold text-[#2D1614]">
                {content.dressCodeTitle}
              </h2>
            </div>
          </div>

          <p className="font-ui mt-3 text-sm leading-relaxed text-[#59342F]">
            {content.dressCodeSubtitle}
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-3">
            {EXPRESS_SWATCHES.map((swatch) => (
              <div key={swatch.name} className="flex items-center gap-1.5">
                <span
                  className="h-5 w-5 rounded-full border border-[#C6953E]/70 shadow-sm"
                  style={{ backgroundColor: swatch.hex }}
                />
                <span className="font-ui text-[11px] font-medium text-[#59342F]">
                  {swatch.name}
                </span>
              </div>
            ))}
          </div>
        </section>

        <section
          data-edit-section="stay"
          className="rounded-3xl border border-[#DFC9A4] bg-[#FFFDF8] p-6 shadow-[0_12px_28px_rgba(45,22,20,0.08)]"
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F6E8EA] text-[#6B1C28]">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <span className="font-ui text-[10px] font-bold tracking-[0.22em] text-[#8A6224] uppercase">
                  Terminus &amp; Stays
                </span>
                <h2 className="font-editorial text-xl font-bold text-[#2D1614]">
                  Station Arrival
                </h2>
              </div>
            </div>
            <a
              href={venueMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-ui inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-[#6B1C28] px-3 text-xs font-semibold text-[#FAF3E3] transition-opacity hover:opacity-90"
            >
              <MapPin className="h-3.5 w-3.5" />
              <span>Map</span>
            </a>
          </div>

          <p className="font-ui mt-3 text-sm leading-relaxed text-[#59342F]">
            {content.stayIntro}
          </p>

          <CustomFeaturePhoto
            override={content.customImages?.['venue-feature-photo']}
            alt={`${content.venueName} grand terminus venue photo`}
            borderClassName="border-[#D8C19B]"
          />

          <div className="mt-4 space-y-2.5">
            {content.hotels.map((spot) => (
              <div
                key={spot.id}
                className="flex items-start justify-between gap-3 rounded-2xl border border-[#E5D3B3] bg-[#FAF3E3] p-3.5"
              >
                <div className="min-w-0">
                  <h3 className="font-editorial text-base font-bold text-[#2D1614]">
                    {spot.name}
                  </h3>
                  <p className="font-ui text-[11px] font-semibold text-[#6B1C28]">
                    {spot.distance}
                  </p>
                  <p className="font-ui mt-1 text-xs text-[#6E4D45]">
                    {spot.note}
                  </p>
                </div>
                {spot.mapsUrl && (
                  <a
                    href={spot.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open directions for ${spot.name}`}
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#D8C19B] bg-white text-[#6B1C28]"
                  >
                    <ExternalLink className="h-4 w-4" />
                  </a>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* ======================== 6. INTERACTIVE 3D FLIPPING FIRST-CLASS BOARDING PASS (GIFT) ======================== */}
        <section
          data-edit-section="gift"
          className="rounded-3xl border border-[#D8C19B] bg-[#FFFDF8] p-6 text-center shadow-[0_14px_32px_rgba(45,22,20,0.1)]"
        >
          <span className="font-ui text-[10px] font-bold tracking-[0.24em] text-[#6B1C28] uppercase">
            First-Class Keepsake
          </span>
          <h2 className="font-editorial mt-1 text-2xl font-bold text-[#2D1614]">
            {content.giftHeadline}
          </h2>
          <p className="font-ui mx-auto mt-2 max-w-md text-sm text-[#59342F]">
            {content.giftNote}
          </p>

          <div className="tarot-3d-stage mx-auto mt-6 max-w-xs">
            <button
              type="button"
              onClick={() => setPassFlipped((prev) => !prev)}
              aria-pressed={passFlipped}
              aria-label="Flip the golden first-class boarding pass to view registry details"
              className="relative h-44 w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6B1C28]"
            >
              <div
                className="tarot-3d-inner relative h-full w-full"
                style={{
                  transform: passFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
                }}
              >
                {/* Boarding Pass Front */}
                <div className="tarot-3d-face absolute inset-0 flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#F4DCA4] bg-gradient-to-br from-[#6B1C28] via-[#53131D] to-[#320A10] p-5 text-center text-[#FAF3E3] shadow-[0_14px_28px_rgba(45,22,20,0.34)]">
                  <Ticket className="h-7 w-7 text-[#F4DCA4]" />
                  <span className="font-ui mt-2 text-[9.5px] font-bold tracking-[0.24em] text-[#F4DCA4] uppercase">
                    FIRST CLASS · FOREVER EXPRESS
                  </span>
                  <p className="font-editorial mt-1 text-lg font-bold text-white">
                    {content.partnerOne} &amp; {content.partnerTwo}
                  </p>
                  <span className="font-ui mt-3 text-[10px] font-bold tracking-[0.18em] text-[#F4DCA4] uppercase">
                    Tap to Flip Boarding Pass
                  </span>
                </div>

                {/* Boarding Pass Back (Registry Details) */}
                <div className="tarot-3d-face tarot-3d-back absolute inset-0 flex flex-col items-center justify-center rounded-2xl border-2 border-[#C6953E] bg-gradient-to-br from-[#FFFBF2] to-[#F3E5CA] p-5 text-center text-[#2D1614] shadow-[0_14px_28px_rgba(45,22,20,0.22)]">
                  <div className="flex items-center justify-center gap-1.5 text-[#6B1C28]">
                    <Gift className="h-4 w-4" />
                    <span className="font-ui text-[10px] font-bold tracking-[0.2em] uppercase">
                      {content.giftRegistryLabel}
                    </span>
                  </div>
                  <p className="font-ui mt-2.5 text-xs leading-relaxed text-[#4A2A25]">
                    {content.giftRegistryDetails}
                  </p>
                  <span className="font-ui mt-3 text-[10px] font-bold tracking-[0.16em] text-[#8A6224] uppercase">
                    Tap to Flip Back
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
            className="rounded-3xl border border-[#DFC9A4] bg-[#FFFDF8] p-6 shadow-[0_14px_30px_rgba(45,22,20,0.1)]"
          >
            <div className="mb-5 text-center">
              <span className="font-ui text-[10px] font-bold tracking-[0.24em] text-[#6B1C28] uppercase">
                Reserve Your Seat
              </span>
              <h2 className="font-editorial mt-1 text-2xl font-bold text-[#2D1614]">
                Engagement RSVP
              </h2>
              <p className="font-ui mt-1 text-xs text-[#6E4D45]">
                {content.rsvpDeadline}
              </p>
            </div>

            <CustomRsvpForm
              templateId={templateId}
              content={content}
              onSubmitRsvp={onSubmitRsvp}
              idPrefix="forever-express"
            />
          </section>
        )}

        {/* Footer & Replay */}
        <footer className="flex flex-col items-center gap-3 pt-2 text-center">
          <p className="font-editorial text-sm italic text-[#6E4D45]">
            {content.additionalMessage}
          </p>
          {onReplayOpening && (
            <button
              type="button"
              onClick={onReplayOpening}
              className="font-ui inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-full border border-[#C6953E] bg-[#FFFDF8] px-5 text-xs font-semibold tracking-[0.16em] text-[#6B1C28] uppercase shadow-sm transition-transform active:scale-95"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Replay Express Departure</span>
            </button>
          )}
        </footer>
      </div>
    </div>
  );
};
