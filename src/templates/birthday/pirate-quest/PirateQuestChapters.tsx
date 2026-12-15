import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Anchor,
  Check,
  Compass,
  ExternalLink,
  Gift,
  MapPin,
  RotateCcw,
  Ship,
  Shirt,
  Sparkles,
  Swords,
} from 'lucide-react';
import type {
  InvitationContent,
  RsvpSubmission,
  SupportedLanguage,
} from '../../../types/invitation';
import { buildMapsUrl } from '../../registry';
import { CustomRsvpForm } from '../../../components/rsvp/CustomRsvpForm';
import { CustomFeaturePhoto } from '../../../components/media/CustomFeaturePhoto';

interface PirateQuestChaptersProps {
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

const ISLAND_HEADINGS = [
  'N · SMUGGLER’S COVE',
  'E · GOLD COIN BAY',
  'S · CANNONBALL BEACH',
  'W · GALLEON CAKE DOCK',
];

const PIRATE_GEAR = [
  {
    id: 'hat',
    name: 'Captain’s Tricorn Hat',
    tag: 'Deck Issue #1',
    note: 'Waiting at the Pier Arch with your official pirate crew badge!',
  },
  {
    id: 'vest',
    name: 'Swashbuckler Bandana',
    tag: 'Deck Issue #2',
    note: 'Crimson & gold striped bandana ready for treasure-hunting.',
  },
  {
    id: 'spyglass',
    name: 'Brass Spyglass',
    tag: 'Deck Issue #3',
    note: 'Spot hidden golden flags and secret map markers across the cove!',
  },
  {
    id: 'cutlass',
    name: 'Soft Foam Cutlass',
    tag: 'Deck Issue #4',
    note: 'Kid-safe foam sword for friendly walk-the-plank games!',
  },
];

const PIRATE_SWATCHES = [
  { name: 'Cove Teal', hex: '#1B5E73' },
  { name: 'Crimson Sail', hex: '#B8392E' },
  { name: 'Doubloon Gold', hex: '#C8922A' },
  { name: 'Map Sand', hex: '#DFC99B' },
  { name: 'Ship Timber', hex: '#4A2F1B' },
];

export const PirateQuestChapters: React.FC<PirateQuestChaptersProps> = ({
  templateId,
  content,
  onSubmitRsvp,
  onReplayOpening,
}) => {
  const [countdown, setCountdown] = useState<CountdownParts>(() =>
    computeCountdown(content.weddingIsoDate),
  );
  const [wheelAngle, setWheelAngle] = useState(0);
  const [headingIdx, setHeadingIdx] = useState(0);
  const [checkedGear, setCheckedGear] = useState<Record<string, boolean>>({
    hat: true,
  });
  const [chestOpen, setChestOpen] = useState(false);

  useEffect(() => {
    setCountdown(computeCountdown(content.weddingIsoDate));
    const timer = window.setInterval(() => {
      setCountdown(computeCountdown(content.weddingIsoDate));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [content.weddingIsoDate]);

  const handleSteerWheel = () => {
    setWheelAngle((prev) => prev + 135);
    setHeadingIdx((prev) => (prev + 1) % ISLAND_HEADINGS.length);
  };

  const toggleGear = (id: string) => {
    setCheckedGear((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const packedCount = Object.values(checkedGear).filter(Boolean).length;

  const venueMapsUrl = buildMapsUrl(
    content.venueName,
    content.venueLocation,
    content.mapsUrl,
  );

  return (
    <div className="relative w-full overflow-x-hidden bg-gradient-to-b from-[#EFE3C6] via-[#FBF4E4] to-[#E6D6B0] pb-24 text-[#2D1D11]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-35"
        style={{
          backgroundImage:
            'radial-gradient(circle at 18% 12%, rgba(27,94,115,0.16) 0%, transparent 40%), radial-gradient(circle at 86% 36%, rgba(200,146,42,0.16) 0%, transparent 42%), radial-gradient(circle at 24% 80%, rgba(184,57,46,0.12) 0%, transparent 44%)',
        }}
      />

      <div className="relative mx-auto flex max-w-xl flex-col gap-12 px-5 pt-10 sm:px-7">
        {/* ======================== 1. INTERACTIVE 3D SPINNING SHIP'S WHEEL & COUNTDOWN ======================== */}
        <section
          data-edit-section="countdown"
          className="relative rounded-3xl border-2 border-[#CFB98B] bg-[#FFFDF7]/95 p-6 shadow-[0_18px_40px_rgba(45,29,17,0.14)]"
        >
          <div className="flex flex-col items-center text-center">
            <span className="font-ui text-[10px] font-bold tracking-[0.26em] text-[#1B5E73] uppercase">
              Chart the Course
            </span>
            <h2 className="font-editorial mt-1 text-2xl font-bold text-[#2D1D11]">
              {content.partnerOne}&apos;s Treasure Countdown
            </h2>
            <p className="font-ui mt-1 text-xs text-[#6B4E34]">
              {content.familiesLineOne}
              {content.familiesLineTwo ? ` · ${content.familiesLineTwo}` : ''}
            </p>

            {/* Interactive 3D Wooden Ship's Wheel */}
            <div className="mt-5 flex flex-col items-center" style={{ perspective: '900px' }}>
              <button
                type="button"
                onClick={handleSteerWheel}
                aria-label="Spin the 3D pirate ship wheel"
                className="group relative flex h-36 w-36 cursor-pointer items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1B5E73]"
              >
                <div
                  className="relative flex h-32 w-32 items-center justify-center rounded-full border-[8px] border-[#784920] bg-transparent shadow-[0_14px_26px_rgba(45,29,17,0.3)] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  style={{ transform: `rotate(${wheelAngle}deg)` }}
                >
                  {[0, 45, 90, 135].map((deg) => (
                    <span
                      key={deg}
                      aria-hidden="true"
                      className="absolute h-[142px] w-2.5 rounded-full bg-gradient-to-b from-[#9E642E] via-[#6B3F19] to-[#9E642E]"
                      style={{ transform: `rotate(${deg}deg)` }}
                    />
                  ))}
                  <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full border-4 border-[#D9A744] bg-[#2D1D11] text-[#FCE3A0] shadow">
                    <Anchor className="h-5 w-5" />
                  </div>
                </div>
              </button>

              <p className="font-ui mt-3 flex items-center gap-1.5 text-[11px] font-bold tracking-[0.16em] text-[#1B5E73] uppercase">
                <Compass className="h-3.5 w-3.5 text-[#C8922A]" />
                <span>{ISLAND_HEADINGS[headingIdx]}</span>
              </p>
              <span className="font-ui mt-0.5 text-[10px] text-[#7A5E45]">
                Tap the captain&apos;s wheel to steer to the next island
              </span>
            </div>

            {/* Weathered Timber Countdown Tiles */}
            <div className="mt-6 grid w-full grid-cols-4 gap-2.5">
              {[
                { label: 'Days', value: countdown.days },
                { label: 'Hours', value: countdown.hours },
                { label: 'Mins', value: countdown.minutes },
                { label: 'Secs', value: countdown.seconds },
              ].map((unit) => (
                <div
                  key={unit.label}
                  className="flex flex-col items-center rounded-2xl border-2 border-[#855A2B] bg-gradient-to-b from-[#4A2F1B] to-[#2D1B0E] px-2 py-3 text-[#FFF7E2] shadow-[0_8px_16px_rgba(45,29,17,0.24)]"
                >
                  <span className="font-editorial text-2xl leading-none font-bold tabular-nums text-[#FFD466]">
                    {String(unit.value).padStart(2, '0')}
                  </span>
                  <span className="font-ui mt-1 text-[9px] font-semibold tracking-[0.18em] text-[#E3CE9E] uppercase">
                    {unit.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ======================== 2. INTERACTIVE 3D PIRATE GEAR CHECKLIST + VOYAGE STORY ======================== */}
        <section data-edit-section="story" className="space-y-5">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <span className="font-ui text-[10px] font-bold tracking-[0.24em] text-[#1B5E73] uppercase">
                Captain&apos;s Outfitting List
              </span>
              <h2 className="font-editorial text-2xl font-bold text-[#2D1D11]">
                Pack Your Pirate Gear
              </h2>
            </div>
            <span className="font-ui text-xs font-bold tabular-nums text-[#B8392E]">
              {packedCount}/{PIRATE_GEAR.length} Crew Ready
            </span>
          </div>

          <CustomFeaturePhoto
            override={content.customImages?.['story-feature-photo']}
            alt={`${content.partnerOne} pirate birthday photo`}
            borderClassName="border-[#CFB98B]"
          />

          <div className="space-y-2.5">
            {PIRATE_GEAR.map((gear) => {
              const ready = Boolean(checkedGear[gear.id]);
              return (
                <button
                  key={gear.id}
                  type="button"
                  onClick={() => toggleGear(gear.id)}
                  aria-pressed={ready}
                  className="group w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B5E73]"
                  style={{ perspective: '900px' }}
                >
                  <div
                    className={`flex items-center justify-between gap-3 rounded-2xl border-2 p-4 transition-all duration-300 ${
                      ready
                        ? 'border-[#1B5E73] bg-[#E8F4F7] shadow-[0_10px_22px_rgba(27,94,115,0.16)]'
                        : 'border-[#CFB98B] bg-[#FAF0D8] shadow-[0_6px_14px_rgba(45,29,17,0.08)] group-hover:[transform:rotateX(6deg)]'
                    }`}
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <div
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border-2 transition-colors ${
                          ready
                            ? 'border-[#1B5E73] bg-[#1B5E73] text-[#FFFBF0]'
                            : 'border-[#B8985C] bg-[#EFE0B9] text-[#4A2F1B]'
                        }`}
                      >
                        <Swords className="h-5 w-5" />
                      </div>
                      <div className="min-w-0">
                        <span className="font-ui block text-[10px] font-bold tracking-[0.16em] text-[#9A6E24] uppercase">
                          {gear.tag}
                        </span>
                        <p className="font-editorial text-base font-bold text-[#2D1D11]">
                          {gear.name}
                        </p>
                        <p className="font-ui mt-0.5 text-xs text-[#64482D]">
                          {ready
                            ? gear.note
                            : 'Tap to claim your gear for the treasure quest'}
                        </p>
                      </div>
                    </div>

                    <div
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 transition-all ${
                        ready
                          ? 'border-[#1B5E73] bg-[#1B5E73] text-white'
                          : 'border-[#B8985C] bg-[#FFFDF7] text-transparent'
                      }`}
                    >
                      <Check className="h-4 w-4" />
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="space-y-3 pt-1">
            {content.loveStory.map((chapter, idx) => (
              <motion.article
                key={chapter.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.42, delay: idx * 0.06 }}
                className="rounded-2xl border border-[#CFB98B] bg-[#FFFDF7] p-4 shadow-[0_8px_20px_rgba(45,29,17,0.08)]"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-ui text-[10px] font-bold tracking-[0.2em] text-[#1B5E73] uppercase">
                    Clue {chapter.chapter} · {chapter.year}
                  </span>
                  <span className="font-ui text-[11px] font-medium text-[#B8392E]">
                    {chapter.location}
                  </span>
                </div>
                <h3 className="font-editorial mt-1 text-lg font-bold text-[#2D1D11]">
                  {chapter.title}
                </h3>
                <p className="font-ui mt-1.5 text-sm leading-relaxed text-[#5A4028]">
                  {chapter.story}
                </p>
              </motion.article>
            ))}
          </div>
        </section>

        {/* ======================== 3. PIER DECK CHECK-IN (WELCOME) ======================== */}
        <section
          data-edit-section="welcome"
          className="relative overflow-hidden rounded-3xl border-2 border-dashed border-[#D9A744] bg-[#164A5B] p-6 text-[#FFFBF0] shadow-[0_16px_34px_rgba(22,74,91,0.28)]"
        >
          <div className="flex items-start gap-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#D9A744] text-[#261608] shadow">
              <Ship className="h-5 w-5" />
            </div>
            <div className="min-w-0 flex-1">
              <span className="font-ui text-[10px] font-bold tracking-[0.22em] text-[#FCE3A0] uppercase">
                Boarding the Galleon
              </span>
              <h2 className="font-editorial mt-0.5 text-xl font-bold text-white">
                {content.welcomeEventTitle}
              </h2>
              <p className="font-ui mt-1 text-xs font-semibold text-[#D6EFF7]">
                {content.welcomeEventDate}
              </p>
              <p className="font-ui mt-0.5 text-xs text-[#B6DFEC]">
                {content.welcomeEventVenue}
              </p>
              <p className="font-ui mt-2.5 text-sm leading-relaxed text-[#EEF9FC]">
                {content.welcomeEventNote}
              </p>
            </div>
          </div>
        </section>

        {/* ======================== 4. TREASURE MAP SCHEDULE ======================== */}
        <section data-edit-section="timeline" className="space-y-4">
          <div className="text-center">
            <span className="font-ui text-[10px] font-bold tracking-[0.24em] text-[#1B5E73] uppercase">
              Captain&apos;s Logbook
            </span>
            <h2 className="font-editorial mt-1 text-2xl font-bold text-[#2D1D11]">
              Treasure Quest Schedule
            </h2>
          </div>

          <div className="relative space-y-3 pl-7">
            <div
              aria-hidden="true"
              className="absolute top-3 bottom-3 left-3 w-0.5 border-l-2 border-dashed border-[#B8392E]"
            />
            {content.timeline.map((item) => (
              <div
                key={item.id}
                className="relative rounded-2xl border border-[#CFB98B] bg-[#FFFDF7] p-4 shadow-[0_6px_16px_rgba(45,29,17,0.07)]"
              >
                <span
                  aria-hidden="true"
                  className="absolute top-4 -left-[26px] flex h-5 w-5 items-center justify-center rounded-full border-2 border-[#FFFDF7] bg-[#1B5E73] text-[#FCE3A0] shadow"
                >
                  <Anchor className="h-2.5 w-2.5" />
                </span>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-editorial text-base font-bold text-[#2D1D11]">
                    {item.title}
                  </h3>
                  <span className="font-ui text-xs font-bold tabular-nums text-[#B8392E]">
                    {item.time}
                  </span>
                </div>
                <p className="font-ui mt-1 text-xs leading-relaxed text-[#64482D]">
                  {item.subtitle}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ======================== 5. PIRATE ATTIRE & COVE DIRECTIONS ======================== */}
        <section
          data-edit-section="attire"
          className="rounded-3xl border border-[#CFB98B] bg-[#FFFDF7] p-6 shadow-[0_12px_28px_rgba(45,29,17,0.08)]"
        >
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E3F1F5] text-[#1B5E73]">
              <Shirt className="h-5 w-5" />
            </div>
            <div>
              <span className="font-ui text-[10px] font-bold tracking-[0.22em] text-[#1B5E73] uppercase">
                Crew Dress Code
              </span>
              <h2 className="font-editorial text-xl font-bold text-[#2D1D11]">
                {content.dressCodeTitle}
              </h2>
            </div>
          </div>

          <p className="font-ui mt-3 text-sm leading-relaxed text-[#5A4028]">
            {content.dressCodeSubtitle}
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-3">
            {PIRATE_SWATCHES.map((swatch) => (
              <div key={swatch.name} className="flex items-center gap-1.5">
                <span
                  className="h-5 w-5 rounded-full border-2 border-white shadow"
                  style={{ backgroundColor: swatch.hex }}
                />
                <span className="font-ui text-[11px] font-medium text-[#5A4028]">
                  {swatch.name}
                </span>
              </div>
            ))}
          </div>
        </section>

        <section
          data-edit-section="stay"
          className="rounded-3xl border border-[#CFB98B] bg-[#FFFDF7] p-6 shadow-[0_12px_28px_rgba(45,29,17,0.08)]"
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FBF0D6] text-[#C8922A]">
                <Compass className="h-5 w-5" />
              </div>
              <div>
                <span className="font-ui text-[10px] font-bold tracking-[0.22em] text-[#C8922A] uppercase">
                  Harbor Chart &amp; Parking
                </span>
                <h2 className="font-editorial text-xl font-bold text-[#2D1D11]">
                  Sailing to the Cove
                </h2>
              </div>
            </div>
            <a
              href={venueMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-ui inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-[#1B5E73] px-3 text-xs font-semibold text-[#FFFBF0] transition-opacity hover:opacity-90"
            >
              <MapPin className="h-3.5 w-3.5" />
              <span>Map</span>
            </a>
          </div>

          <p className="font-ui mt-3 text-sm leading-relaxed text-[#5A4028]">
            {content.stayIntro}
          </p>

          <CustomFeaturePhoto
            override={content.customImages?.['venue-feature-photo']}
            alt={`${content.venueName} pirate cove photo`}
            borderClassName="border-[#CFB98B]"
          />

          <div className="mt-4 space-y-2.5">
            {content.hotels.map((spot) => (
              <div
                key={spot.id}
                className="flex items-start justify-between gap-3 rounded-2xl border border-[#E6D7B4] bg-[#FBF4E4] p-3.5"
              >
                <div className="min-w-0">
                  <h3 className="font-editorial text-base font-bold text-[#2D1D11]">
                    {spot.name}
                  </h3>
                  <p className="font-ui text-[11px] font-semibold text-[#1B5E73]">
                    {spot.distance}
                  </p>
                  <p className="font-ui mt-1 text-xs text-[#64482D]">
                    {spot.note}
                  </p>
                </div>
                {spot.mapsUrl && (
                  <a
                    href={spot.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open directions for ${spot.name}`}
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#CFB98B] bg-white text-[#1B5E73]"
                  >
                    <ExternalLink className="h-4 w-4" />
                  </a>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* ======================== 6. INTERACTIVE 3D CAPTAIN'S GOLD TREASURE CHEST (GIFT) ======================== */}
        <section
          data-edit-section="gift"
          className="rounded-3xl border-2 border-[#C8922A] bg-gradient-to-b from-[#FFFDF7] to-[#F3E5C2] p-6 text-center shadow-[0_16px_34px_rgba(45,29,17,0.14)]"
        >
          <span className="font-ui text-[10px] font-bold tracking-[0.24em] text-[#C8922A] uppercase">
            Captain&apos;s Gold Chest
          </span>
          <h2 className="font-editorial mt-1 text-2xl font-bold text-[#2D1D11]">
            {content.giftHeadline}
          </h2>
          <p className="font-ui mx-auto mt-2 max-w-md text-sm text-[#5A4028]">
            {content.giftNote}
          </p>

          <div className="mx-auto mt-6 max-w-xs" style={{ perspective: '1000px' }}>
            <button
              type="button"
              onClick={() => setChestOpen((prev) => !prev)}
              aria-expanded={chestOpen}
              className="relative w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1B5E73]"
            >
              <div
                className="relative z-20 flex h-16 w-full items-center justify-between rounded-t-2xl border-2 border-[#3E2410] bg-gradient-to-b from-[#784A20] to-[#563314] px-5 shadow-md transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{
                  transformOrigin: 'top center',
                  transform: chestOpen ? 'rotateX(110deg)' : 'rotateX(0deg)',
                }}
              >
                <span className="h-full w-3 bg-[#D9A744]" />
                <div className="flex items-center gap-1.5 rounded-lg border border-[#FCE3A0] bg-[#C8922A] px-3 py-1 text-[10px] font-bold tracking-[0.18em] text-[#261608] uppercase shadow">
                  <Gift className="h-3.5 w-3.5" />
                  <span>{chestOpen ? 'Lock Chest' : 'Unlock Chest'}</span>
                </div>
                <span className="h-full w-3 bg-[#D9A744]" />
              </div>

              <div className="relative z-10 overflow-hidden rounded-b-2xl border-x-2 border-b-2 border-[#3E2410] bg-gradient-to-b from-[#4C2D12] to-[#321C0A] px-5 py-5 text-center text-[#FFFBF0] shadow-[0_14px_26px_rgba(45,29,17,0.3)]">
                {chestOpen ? (
                  <div className="animate-birthday-pop-in space-y-2 rounded-xl border border-[#FFD466]/65 bg-[#164A5B] p-4">
                    <div className="flex items-center justify-center gap-1.5 text-[#FFD466]">
                      <Sparkles className="h-4 w-4" />
                      <span className="font-ui text-[10px] font-bold tracking-[0.2em] uppercase">
                        {content.giftRegistryLabel}
                      </span>
                    </div>
                    <p className="font-ui text-xs leading-relaxed text-[#E6F6FA]">
                      {content.giftRegistryDetails}
                    </p>
                  </div>
                ) : (
                  <div className="flex flex-col items-center py-2">
                    <Anchor className="h-5 w-5 text-[#FFD466]" />
                    <p className="font-ui mt-1.5 text-xs font-medium text-[#EFE0BE]">
                      Tap the gold padlock to peek inside {content.partnerOne}&apos;s treasure chest
                    </p>
                  </div>
                )}
              </div>
            </button>
          </div>
        </section>

        {/* ======================== 7. MULTI-GUEST PARTY RSVP ======================== */}
        {content.rsvpEnabled && (
          <section
            data-edit-section="rsvp"
            className="rounded-3xl border-2 border-[#1B5E73]/35 bg-[#FFFDF7] p-6 shadow-[0_16px_34px_rgba(27,94,115,0.12)]"
          >
            <div className="mb-5 text-center">
              <span className="font-ui text-[10px] font-bold tracking-[0.24em] text-[#1B5E73] uppercase">
                Message in a Bottle
              </span>
              <h2 className="font-editorial mt-1 text-2xl font-bold text-[#2D1D11]">
                Pirate Crew RSVP
              </h2>
              <p className="font-ui mt-1 text-xs text-[#6B4E34]">
                {content.rsvpDeadline}
              </p>
            </div>

            <CustomRsvpForm
              templateId={templateId}
              content={content}
              onSubmitRsvp={onSubmitRsvp}
              idPrefix="pirate-quest"
            />
          </section>
        )}

        {/* Footer & Replay */}
        <footer className="flex flex-col items-center gap-3 pt-2 text-center">
          <p className="font-editorial text-sm italic text-[#5A4028]">
            {content.additionalMessage}
          </p>
          {onReplayOpening && (
            <button
              type="button"
              onClick={onReplayOpening}
              className="font-ui inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-full border border-[#CFB98B] bg-[#FFFDF7] px-5 text-xs font-semibold tracking-[0.16em] text-[#1B5E73] uppercase shadow-sm transition-transform active:scale-95"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Replay Pirate Voyage</span>
            </button>
          )}
        </footer>
      </div>
    </div>
  );
};
