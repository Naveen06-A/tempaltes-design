import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Check,
  Compass,
  ExternalLink,
  Flame,
  Footprints,
  Gift,
  MapPin,
  Pickaxe,
  RotateCcw,
  Shirt,
  Sparkles,
  Tent,
} from 'lucide-react';
import type {
  InvitationContent,
  RsvpSubmission,
  SupportedLanguage,
} from '../../../types/invitation';
import { buildMapsUrl } from '../../registry';
import { CustomRsvpForm } from '../../../components/rsvp/CustomRsvpForm';
import { CustomFeaturePhoto } from '../../../components/media/CustomFeaturePhoto';

interface DinoExpeditionChaptersProps {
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

const FOSSIL_FINDS = [
  {
    id: 'skull',
    name: 'T-Rex Fossil Skull',
    tag: 'Layer 01 · Sand Pit',
    fact: 'Uncover the glowing skull badge at the main excavation box!',
  },
  {
    id: 'ribs',
    name: 'Jurassic Rib Cage',
    tag: 'Layer 02 · Amber Trail',
    fact: 'Brush away canyon dust to claim golden amber stickers.',
  },
  {
    id: 'femur',
    name: 'Giant Dino Bone',
    tag: 'Layer 03 · Volcano Tent',
    fact: 'Trade your bone token for a fizzy hatching dinosaur egg.',
  },
  {
    id: 'tracks',
    name: 'Three-Toed Footprint',
    tag: 'Layer 04 · Cake Camp',
    fact: 'Follow giant footprints straight to the roaring volcano cake!',
  },
];

const DINO_SWATCHES = [
  { name: 'Jungle Fern', hex: '#3B6E38' },
  { name: 'Volcano Ember', hex: '#C45B24' },
  { name: 'Fossil Sand', hex: '#DEC696' },
  { name: 'Amber Gold', hex: '#D9932C' },
  { name: 'Canyon Bark', hex: '#5A3D22' },
];

export const DinoExpeditionChapters: React.FC<DinoExpeditionChaptersProps> = ({
  templateId,
  content,
  onSubmitRsvp,
  onReplayOpening,
}) => {
  const [countdown, setCountdown] = useState<CountdownParts>(() =>
    computeCountdown(content.weddingIsoDate),
  );
  const [eggCracks, setEggCracks] = useState(0);
  const [uncoveredFossils, setUncoveredFossils] = useState<Record<string, boolean>>({
    skull: true,
  });
  const [crateOpen, setCrateOpen] = useState(false);

  useEffect(() => {
    setCountdown(computeCountdown(content.weddingIsoDate));
    const timer = window.setInterval(() => {
      setCountdown(computeCountdown(content.weddingIsoDate));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [content.weddingIsoDate]);

  const handleTapEgg = () => {
    setEggCracks((prev) => (prev >= 3 ? 0 : prev + 1));
  };

  const toggleFossil = (id: string) => {
    setUncoveredFossils((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const discoveredCount = Object.values(uncoveredFossils).filter(Boolean).length;

  const venueMapsUrl = buildMapsUrl(
    content.venueName,
    content.venueLocation,
    content.mapsUrl,
  );

  return (
    <div className="relative w-full overflow-x-hidden bg-gradient-to-b from-[#F5EAD2] via-[#FBF5E8] to-[#EDE0C2] pb-24 text-[#352212]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-35"
        style={{
          backgroundImage:
            'radial-gradient(circle at 16% 12%, rgba(59,110,56,0.14) 0%, transparent 40%), radial-gradient(circle at 84% 38%, rgba(196,91,36,0.14) 0%, transparent 42%), radial-gradient(circle at 22% 80%, rgba(217,147,44,0.14) 0%, transparent 44%)',
        }}
      />

      <div className="relative mx-auto flex max-w-xl flex-col gap-12 px-5 pt-10 sm:px-7">
        {/* ======================== 1. INTERACTIVE 3D HATCHING DINO EGG & COUNTDOWN ======================== */}
        <section
          data-edit-section="countdown"
          className="relative rounded-3xl border-2 border-[#D4BC8B] bg-[#FFFDF7]/95 p-6 shadow-[0_18px_40px_rgba(74,46,18,0.13)]"
        >
          <div className="flex flex-col items-center text-center">
            <span className="font-ui text-[10px] font-bold tracking-[0.26em] text-[#3B6E38] uppercase">
              Hatching Countdown
            </span>
            <h2 className="font-editorial mt-1 text-2xl font-bold text-[#352212]">
              {content.partnerOne}&apos;s Jurassic Countdown
            </h2>
            <p className="font-ui mt-1 text-xs text-[#735638]">
              {content.familiesLineOne}
              {content.familiesLineTwo ? ` · ${content.familiesLineTwo}` : ''}
            </p>

            {/* Interactive 3D Cracking Dino Egg */}
            <div className="mt-5 flex flex-col items-center" style={{ perspective: '900px' }}>
              <button
                type="button"
                onClick={handleTapEgg}
                aria-label="Tap the 3D dinosaur egg to crack and hatch it"
                className="group relative flex h-36 w-28 cursor-pointer items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C45B24]"
              >
                <motion.div
                  animate={
                    eggCracks === 3
                      ? { rotateZ: [0, -6, 6, 0], scale: [1, 1.06, 1] }
                      : eggCracks > 0
                        ? { rotateZ: [-5, 5, -3, 0] }
                        : { y: [0, -4, 0] }
                  }
                  transition={{
                    duration: eggCracks === 3 ? 0.55 : 1.6,
                    repeat: eggCracks === 0 ? Infinity : 0,
                  }}
                  style={{ transformStyle: 'preserve-3d' }}
                  className="relative flex h-32 w-24 flex-col items-center justify-center rounded-[52%_52%_48%_48%/62%_62%_38%_38%] border-2 border-[#A6783D] bg-gradient-to-br from-[#FFF6DD] via-[#E8CE96] to-[#B8894B] shadow-[0_16px_28px_rgba(88,52,18,0.28),inset_-6px_-10px_18px_rgba(120,76,28,0.28)]"
                >
                  {/* Speckled Shell Spots */}
                  <span className="absolute top-5 left-5 h-3 w-3 rounded-full bg-[#8A6132]/35" />
                  <span className="absolute top-12 right-4 h-4 w-3.5 rounded-full bg-[#7A5326]/30" />
                  <span className="absolute bottom-6 left-6 h-3.5 w-4 rounded-full bg-[#8A6132]/30" />

                  {/* Glowing Crack Overlay */}
                  {eggCracks >= 1 && (
                    <svg
                      viewBox="0 0 80 80"
                      className="pointer-events-none absolute inset-0 h-full w-full"
                      aria-hidden="true"
                    >
                      <path
                        d={
                          eggCracks === 1
                            ? 'M26 42 L38 36 L44 45'
                            : eggCracks === 2
                              ? 'M16 44 L30 35 L42 46 L56 34 L66 43'
                              : 'M10 42 L26 32 L38 48 L52 30 L70 44'
                        }
                        fill="none"
                        stroke="#FFAE34"
                        strokeWidth={eggCracks === 3 ? 3.5 : 2.5}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  )}

                  {eggCracks === 3 ? (
                    <div className="animate-birthday-pop-in relative z-10 flex flex-col items-center rounded-xl bg-[#3B6E38] px-2.5 py-1.5 text-[#FFF9E6] shadow-md">
                      <Flame className="h-4 w-4 text-[#FFCA57]" />
                      <span className="font-ui text-[9px] font-extrabold tracking-[0.16em] uppercase">
                        ROAR!
                      </span>
                    </div>
                  ) : (
                    <span className="font-ui relative z-10 rounded-md bg-[#352212]/80 px-2 py-0.5 text-[9px] font-bold tracking-[0.16em] text-[#FCE3A6] uppercase">
                      {eggCracks === 0
                        ? 'Tap Egg'
                        : eggCracks === 1
                          ? 'Crack!'
                          : 'Almost!'}
                    </span>
                  )}
                </motion.div>
              </button>
              <p className="font-ui mt-2 text-[11px] font-semibold text-[#A84A1B]">
                {eggCracks === 3
                  ? `Hatchling awake! ${content.partnerOne} is ready to party!`
                  : `Tap the glowing dino egg (${eggCracks}/3 cracks)`}
              </p>
            </div>

            {/* Sandstone Carved Countdown Blocks */}
            <div className="mt-6 grid w-full grid-cols-4 gap-2.5">
              {[
                { label: 'Days', value: countdown.days },
                { label: 'Hours', value: countdown.hours },
                { label: 'Mins', value: countdown.minutes },
                { label: 'Secs', value: countdown.seconds },
              ].map((unit) => (
                <div
                  key={unit.label}
                  className="flex flex-col items-center rounded-2xl border-2 border-[#7C5228] bg-gradient-to-b from-[#5E3A1C] to-[#3E2510] px-2 py-3 text-[#FFF8E6] shadow-[0_8px_16px_rgba(62,37,16,0.22)]"
                >
                  <span className="font-editorial text-2xl leading-none font-bold tabular-nums text-[#FFCA62]">
                    {String(unit.value).padStart(2, '0')}
                  </span>
                  <span className="font-ui mt-1 text-[9px] font-semibold tracking-[0.18em] text-[#E6D1AB] uppercase">
                    {unit.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ======================== 2. INTERACTIVE 3D FOSSIL EXCAVATION CHECKLIST + DIG STORY ======================== */}
        <section data-edit-section="story" className="space-y-5">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <span className="font-ui text-[10px] font-bold tracking-[0.24em] text-[#3B6E38] uppercase">
                Fossil Excavation Board
              </span>
              <h2 className="font-editorial text-2xl font-bold text-[#352212]">
                Brush &amp; Uncover Every Fossil
              </h2>
            </div>
            <span className="font-ui text-xs font-bold tabular-nums text-[#C45B24]">
              {discoveredCount}/{FOSSIL_FINDS.length} Discovered
            </span>
          </div>

          <CustomFeaturePhoto
            override={content.customImages?.['story-feature-photo']}
            alt={`${content.partnerOne} dino birthday photo`}
            borderClassName="border-[#D5BF94]"
          />

          {/* Interactive 3D Stone-Slab Fossil Checklist */}
          <div className="space-y-2.5">
            {FOSSIL_FINDS.map((fossil) => {
              const found = Boolean(uncoveredFossils[fossil.id]);
              return (
                <button
                  key={fossil.id}
                  type="button"
                  onClick={() => toggleFossil(fossil.id)}
                  aria-pressed={found}
                  className="group w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B6E38]"
                  style={{ perspective: '900px' }}
                >
                  <div
                    className={`flex items-center justify-between gap-3 rounded-2xl border-2 p-4 transition-all duration-300 ${
                      found
                        ? 'border-[#3B6E38] bg-[#EFF7EB] shadow-[0_10px_22px_rgba(59,110,56,0.16)]'
                        : 'border-[#C9AD79] bg-gradient-to-r from-[#EFE0BE] to-[#E6D1A6] shadow-[0_6px_14px_rgba(74,46,18,0.1)] group-hover:[transform:rotateX(6deg)]'
                    }`}
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <div
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border-2 transition-colors ${
                          found
                            ? 'border-[#3B6E38] bg-[#3B6E38] text-[#FFFDF5]'
                            : 'border-[#A6824B] bg-[#DFC592] text-[#5A3D22]'
                        }`}
                      >
                        <Pickaxe className="h-5 w-5" />
                      </div>
                      <div className="min-w-0">
                        <span className="font-ui block text-[10px] font-bold tracking-[0.16em] text-[#8E5B24] uppercase">
                          {fossil.tag}
                        </span>
                        <p className="font-editorial text-base font-bold text-[#352212]">
                          {fossil.name}
                        </p>
                        <p className="font-ui mt-0.5 text-xs text-[#64482A]">
                          {found
                            ? fossil.fact
                            : 'Tap to brush away sandstone & log this fossil'}
                        </p>
                      </div>
                    </div>

                    <div
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 transition-all ${
                        found
                          ? 'border-[#3B6E38] bg-[#3B6E38] text-white'
                          : 'border-[#A6824B] bg-[#FBF5E8] text-transparent'
                      }`}
                    >
                      <Check className="h-4 w-4" />
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Dig Site Story Highlights */}
          <div className="space-y-3 pt-1">
            {content.loveStory.map((chapter, idx) => (
              <motion.article
                key={chapter.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.42, delay: idx * 0.06 }}
                className="rounded-2xl border border-[#D5BF94] bg-[#FFFDF7] p-4 shadow-[0_8px_20px_rgba(74,46,18,0.08)]"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-ui text-[10px] font-bold tracking-[0.2em] text-[#3B6E38] uppercase">
                    Log {chapter.chapter} · {chapter.year}
                  </span>
                  <span className="font-ui text-[11px] font-medium text-[#A84A1B]">
                    {chapter.location}
                  </span>
                </div>
                <h3 className="font-editorial mt-1 text-lg font-bold text-[#352212]">
                  {chapter.title}
                </h3>
                <p className="font-ui mt-1.5 text-sm leading-relaxed text-[#5E4427]">
                  {chapter.story}
                </p>
              </motion.article>
            ))}
          </div>
        </section>

        {/* ======================== 3. BASECAMP CHECK-IN (WELCOME) ======================== */}
        <section
          data-edit-section="welcome"
          className="relative overflow-hidden rounded-3xl border-2 border-dashed border-[#D9932C] bg-[#2D4F2B] p-6 text-[#FFFDF5] shadow-[0_16px_34px_rgba(32,58,30,0.24)]"
        >
          <div className="flex items-start gap-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#D9932C] text-[#281608] shadow">
              <Tent className="h-5 w-5" />
            </div>
            <div className="min-w-0 flex-1">
              <span className="font-ui text-[10px] font-bold tracking-[0.22em] text-[#FCE3A6] uppercase">
                Camp Gate Check-In
              </span>
              <h2 className="font-editorial mt-0.5 text-xl font-bold text-white">
                {content.welcomeEventTitle}
              </h2>
              <p className="font-ui mt-1 text-xs font-semibold text-[#DDF0D8]">
                {content.welcomeEventDate}
              </p>
              <p className="font-ui mt-0.5 text-xs text-[#C2E0BA]">
                {content.welcomeEventVenue}
              </p>
              <p className="font-ui mt-2.5 text-sm leading-relaxed text-[#F2FAF0]">
                {content.welcomeEventNote}
              </p>
            </div>
          </div>
        </section>

        {/* ======================== 4. DINO-TRACK SCHEDULE ======================== */}
        <section data-edit-section="timeline" className="space-y-4">
          <div className="text-center">
            <span className="font-ui text-[10px] font-bold tracking-[0.24em] text-[#3B6E38] uppercase">
              Prehistoric Itinerary
            </span>
            <h2 className="font-editorial mt-1 text-2xl font-bold text-[#352212]">
              Dino Track Schedule
            </h2>
          </div>

          <div className="relative space-y-3 pl-7">
            <div
              aria-hidden="true"
              className="absolute top-3 bottom-3 left-3 w-0.5 border-l-2 border-dashed border-[#C45B24]"
            />
            {content.timeline.map((item) => (
              <div
                key={item.id}
                className="relative rounded-2xl border border-[#DFCCA2] bg-[#FFFDF7] p-4 shadow-[0_6px_16px_rgba(74,46,18,0.07)]"
              >
                <span
                  aria-hidden="true"
                  className="absolute top-4 -left-[26px] flex h-5 w-5 items-center justify-center rounded-full border-2 border-[#FFFDF7] bg-[#C45B24] text-[#FFF8E6] shadow"
                >
                  <Footprints className="h-2.5 w-2.5" />
                </span>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-editorial text-base font-bold text-[#352212]">
                    {item.title}
                  </h3>
                  <span className="font-ui text-xs font-bold tabular-nums text-[#3B6E38]">
                    {item.time}
                  </span>
                </div>
                <p className="font-ui mt-1 text-xs leading-relaxed text-[#64482A]">
                  {item.subtitle}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ======================== 5. EXPLORER DRESS CODE & DIG SITE DIRECTIONS ======================== */}
        <section
          data-edit-section="attire"
          className="rounded-3xl border border-[#D5BF94] bg-[#FFFDF7] p-6 shadow-[0_12px_28px_rgba(74,46,18,0.08)]"
        >
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EAF3E7] text-[#3B6E38]">
              <Shirt className="h-5 w-5" />
            </div>
            <div>
              <span className="font-ui text-[10px] font-bold tracking-[0.22em] text-[#3B6E38] uppercase">
                Ranger Dress Code
              </span>
              <h2 className="font-editorial text-xl font-bold text-[#352212]">
                {content.dressCodeTitle}
              </h2>
            </div>
          </div>

          <p className="font-ui mt-3 text-sm leading-relaxed text-[#5E4427]">
            {content.dressCodeSubtitle}
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-3">
            {DINO_SWATCHES.map((swatch) => (
              <div key={swatch.name} className="flex items-center gap-1.5">
                <span
                  className="h-5 w-5 rounded-full border-2 border-white shadow"
                  style={{ backgroundColor: swatch.hex }}
                />
                <span className="font-ui text-[11px] font-medium text-[#5E4427]">
                  {swatch.name}
                </span>
              </div>
            ))}
          </div>
        </section>

        <section
          data-edit-section="stay"
          className="rounded-3xl border border-[#D5BF94] bg-[#FFFDF7] p-6 shadow-[0_12px_28px_rgba(74,46,18,0.08)]"
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FBE8DB] text-[#C45B24]">
                <Compass className="h-5 w-5" />
              </div>
              <div>
                <span className="font-ui text-[10px] font-bold tracking-[0.22em] text-[#C45B24] uppercase">
                  Excavation Map &amp; Parking
                </span>
                <h2 className="font-editorial text-xl font-bold text-[#352212]">
                  Finding Dino Camp
                </h2>
              </div>
            </div>
            <a
              href={venueMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-ui inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-[#3B6E38] px-3 text-xs font-semibold text-[#FFFDF5] transition-opacity hover:opacity-90"
            >
              <MapPin className="h-3.5 w-3.5" />
              <span>Map</span>
            </a>
          </div>

          <p className="font-ui mt-3 text-sm leading-relaxed text-[#5E4427]">
            {content.stayIntro}
          </p>

          <CustomFeaturePhoto
            override={content.customImages?.['venue-feature-photo']}
            alt={`${content.venueName} dino camp photo`}
            borderClassName="border-[#D5BF94]"
          />

          <div className="mt-4 space-y-2.5">
            {content.hotels.map((spot) => (
              <div
                key={spot.id}
                className="flex items-start justify-between gap-3 rounded-2xl border border-[#EAE0C3] bg-[#FBF6E8] p-3.5"
              >
                <div className="min-w-0">
                  <h3 className="font-editorial text-base font-bold text-[#352212]">
                    {spot.name}
                  </h3>
                  <p className="font-ui text-[11px] font-semibold text-[#3B6E38]">
                    {spot.distance}
                  </p>
                  <p className="font-ui mt-1 text-xs text-[#64482A]">
                    {spot.note}
                  </p>
                </div>
                {spot.mapsUrl && (
                  <a
                    href={spot.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open directions for ${spot.name}`}
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#D5BF94] bg-white text-[#3B6E38]"
                  >
                    <ExternalLink className="h-4 w-4" />
                  </a>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* ======================== 6. INTERACTIVE 3D AMBER FOSSIL CRATE (GIFT) ======================== */}
        <section
          data-edit-section="gift"
          className="rounded-3xl border-2 border-[#CFA964] bg-gradient-to-b from-[#FFFDF7] to-[#F5E8C8] p-6 text-center shadow-[0_16px_34px_rgba(74,46,18,0.12)]"
        >
          <span className="font-ui text-[10px] font-bold tracking-[0.24em] text-[#C45B24] uppercase">
            Amber Fossil Crate
          </span>
          <h2 className="font-editorial mt-1 text-2xl font-bold text-[#352212]">
            {content.giftHeadline}
          </h2>
          <p className="font-ui mx-auto mt-2 max-w-md text-sm text-[#5E4427]">
            {content.giftNote}
          </p>

          <div className="mx-auto mt-6 max-w-xs" style={{ perspective: '1000px' }}>
            <button
              type="button"
              onClick={() => setCrateOpen((prev) => !prev)}
              aria-expanded={crateOpen}
              className="relative w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C45B24]"
            >
              <div
                className="relative z-20 flex h-16 w-full items-center justify-between rounded-t-2xl border-2 border-[#4A2D12] bg-gradient-to-b from-[#8A5A2B] to-[#68401B] px-5 shadow-md transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{
                  transformOrigin: 'top center',
                  transform: crateOpen ? 'rotateX(108deg)' : 'rotateX(0deg)',
                }}
              >
                <span className="h-full w-3 bg-[#C45B24]/85" />
                <div className="flex items-center gap-1.5 rounded-lg border border-[#FCE3A6] bg-[#C45B24] px-3 py-1 text-[10px] font-bold tracking-[0.18em] text-[#FFFDF5] uppercase shadow">
                  <Gift className="h-3.5 w-3.5" />
                  <span>{crateOpen ? 'Close Crate' : 'Open Crate'}</span>
                </div>
                <span className="h-full w-3 bg-[#C45B24]/85" />
              </div>

              <div className="relative z-10 overflow-hidden rounded-b-2xl border-x-2 border-b-2 border-[#4A2D12] bg-gradient-to-b from-[#5E3A1B] to-[#42270F] px-5 py-5 text-center text-[#FFFDF5] shadow-[0_14px_26px_rgba(68,42,16,0.26)]">
                {crateOpen ? (
                  <div className="animate-birthday-pop-in space-y-2 rounded-xl border border-[#FCE3A6]/60 bg-[#2D4F2B] p-4">
                    <div className="flex items-center justify-center gap-1.5 text-[#FCE3A6]">
                      <Sparkles className="h-4 w-4" />
                      <span className="font-ui text-[10px] font-bold tracking-[0.2em] uppercase">
                        {content.giftRegistryLabel}
                      </span>
                    </div>
                    <p className="font-ui text-xs leading-relaxed text-[#E9F5E6]">
                      {content.giftRegistryDetails}
                    </p>
                  </div>
                ) : (
                  <div className="flex flex-col items-center py-2">
                    <Pickaxe className="h-5 w-5 text-[#FCE3A6]" />
                    <p className="font-ui mt-1.5 text-xs font-medium text-[#EFE0BE]">
                      Tap the wooden crate to peek at {content.partnerOne}&apos;s dino wish-list
                    </p>
                  </div>
                )}
              </div>
            </button>
          </div>
        </section>

        {/* ======================== 7. MULTI-GUEST KIDS PARTY RSVP ======================== */}
        {content.rsvpEnabled && (
          <section
            data-edit-section="rsvp"
            className="rounded-3xl border-2 border-[#3B6E38]/35 bg-[#FFFDF7] p-6 shadow-[0_16px_34px_rgba(59,110,56,0.12)]"
          >
            <div className="mb-5 text-center">
              <span className="font-ui text-[10px] font-bold tracking-[0.24em] text-[#3B6E38] uppercase">
                Join the Excavation
              </span>
              <h2 className="font-editorial mt-1 text-2xl font-bold text-[#352212]">
                Dino Party RSVP
              </h2>
              <p className="font-ui mt-1 text-xs text-[#735638]">
                {content.rsvpDeadline}
              </p>
            </div>

            <CustomRsvpForm
              templateId={templateId}
              content={content}
              onSubmitRsvp={onSubmitRsvp}
              idPrefix="dino-expedition"
            />
          </section>
        )}

        {/* Footer & Replay */}
        <footer className="flex flex-col items-center gap-3 pt-2 text-center">
          <p className="font-editorial text-sm italic text-[#5E4427]">
            {content.additionalMessage}
          </p>
          {onReplayOpening && (
            <button
              type="button"
              onClick={onReplayOpening}
              className="font-ui inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-full border border-[#C9AD79] bg-[#FFFDF7] px-5 text-xs font-semibold tracking-[0.16em] text-[#3B6E38] uppercase shadow-sm transition-transform active:scale-95"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Replay Dino Hatch</span>
            </button>
          )}
        </footer>
      </div>
    </div>
  );
};
