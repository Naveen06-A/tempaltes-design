import React, { useCallback, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Check,
  ExternalLink,
  Gift,
  Home,
  MapPin,
  Music,
  RotateCcw,
  Shirt,
  Sparkles,
  Sun,
  Tractor,
} from 'lucide-react';
import type {
  InvitationContent,
  RsvpSubmission,
  SupportedLanguage,
} from '../../../types/invitation';
import { buildMapsUrl } from '../../registry';
import { CustomRsvpForm } from '../../../components/rsvp/CustomRsvpForm';
import { CustomFeaturePhoto } from '../../../components/media/CustomFeaturePhoto';

interface BarnyardJamboreeChaptersProps {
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

interface BarnyardFriend {
  id: string;
  name: string;
  soundLabel: string;
  activity: string;
  accentBg: string;
  accentText: string;
  notes: number[];
}

const BARNYARD_FRIENDS: BarnyardFriend[] = [
  {
    id: 'cow',
    name: 'Barnaby Cow',
    soundLabel: 'Moo-Moo!',
    activity: 'Ready for the tractor hayride around the clover field!',
    accentBg: 'bg-[#FFF3DA]',
    accentText: 'text-[#8C4D15]',
    notes: [261.63, 329.63, 293.66],
  },
  {
    id: 'rooster',
    name: 'Sunny Rooster',
    soundLabel: 'Cock-a-Doodle!',
    activity: 'Waking up the whole red barn for birthday cake time!',
    accentBg: 'bg-[#FDECE9]',
    accentText: 'text-[#C4382B]',
    notes: [523.25, 659.25, 783.99, 659.25],
  },
  {
    id: 'piglet',
    name: 'Pippa Piglet',
    soundLabel: 'Oink-Oink!',
    activity: 'Leading the golden haystack treasure-coin scramble!',
    accentBg: 'bg-[#FCEEF4]',
    accentText: 'text-[#B5436E]',
    notes: [392.0, 440.0, 392.0],
  },
  {
    id: 'duck',
    name: 'Daisy Duck',
    soundLabel: 'Quack-Quack!',
    activity: 'Splashing by the duck pond with rubber-ducky prizes!',
    accentBg: 'bg-[#EAF5E4]',
    accentText: 'text-[#3D7A2C]',
    notes: [493.88, 587.33, 493.88],
  },
];

const BARNYARD_SWATCHES = [
  { name: 'Barn Red', hex: '#C4382B' },
  { name: 'Meadow Green', hex: '#4D8B3A' },
  { name: 'Golden Hay', hex: '#D99B29' },
  { name: 'Denim Blue', hex: '#3B6FA6' },
  { name: 'Cream Fence', hex: '#F7EBD2' },
];

const BUNTING_FLAGS = ['#C4382B', '#D99B29', '#4D8B3A', '#3B6FA6', '#C4382B', '#D99B29', '#4D8B3A'];

export const BarnyardJamboreeChapters: React.FC<BarnyardJamboreeChaptersProps> = ({
  templateId,
  content,
  onSubmitRsvp,
  onReplayOpening,
}) => {
  const [countdown, setCountdown] = useState<CountdownParts>(() =>
    computeCountdown(content.weddingIsoDate),
  );
  const [greetedFriends, setGreetedFriends] = useState<Record<string, boolean>>({});
  const [activeFriendId, setActiveFriendId] = useState<string | null>(null);
  const [barnDoorsOpen, setBarnDoorsOpen] = useState(false);

  useEffect(() => {
    setCountdown(computeCountdown(content.weddingIsoDate));
    const timer = window.setInterval(() => {
      setCountdown(computeCountdown(content.weddingIsoDate));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [content.weddingIsoDate]);

  const playPlayfulChime = useCallback((notes: number[]) => {
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const start = ctx.currentTime + idx * 0.1;
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, start);
        gain.gain.setValueAtTime(0.001, start);
        gain.gain.exponentialRampToValueAtTime(0.14, start + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, start + 0.18);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(start);
        osc.stop(start + 0.2);
      });
      window.setTimeout(() => {
        ctx.close().catch(() => {});
      }, notes.length * 140 + 300);
    } catch {
      // Audio playback gracefully skipped if blocked
    }
  }, []);

  const handleGreetFriend = (friend: BarnyardFriend) => {
    setGreetedFriends((prev) => ({ ...prev, [friend.id]: true }));
    setActiveFriendId(friend.id);
    playPlayfulChime(friend.notes);
    window.setTimeout(() => {
      setActiveFriendId((current) => (current === friend.id ? null : current));
    }, 650);
  };

  const greetedCount = Object.values(greetedFriends).filter(Boolean).length;

  const venueMapsUrl = buildMapsUrl(
    content.venueName,
    content.venueLocation,
    content.mapsUrl,
  );

  return (
    <div className="relative w-full overflow-x-hidden bg-gradient-to-b from-[#FFF8E7] via-[#FFFDF6] to-[#F3E9CE] pb-24 text-[#3D2314]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-35"
        style={{
          backgroundImage:
            'radial-gradient(circle at 18% 12%, rgba(217,155,41,0.18) 0%, transparent 40%), radial-gradient(circle at 86% 36%, rgba(77,139,58,0.15) 0%, transparent 42%), radial-gradient(circle at 22% 80%, rgba(196,56,43,0.12) 0%, transparent 44%)',
        }}
      />

      <div className="relative mx-auto flex max-w-xl flex-col gap-12 px-5 pt-10 sm:px-7">
        {/* ======================== 1. 3D SWAYING BUNTING & HAY-BALE COUNTDOWN ======================== */}
        <section
          data-edit-section="countdown"
          className="relative overflow-hidden rounded-3xl border-2 border-[#E3CCA0] bg-[#FFFDF8]/95 p-6 shadow-[0_18px_40px_rgba(61,35,20,0.12)]"
        >
          {/* 3D Swaying Farm Bunting Flags */}
          <div
            aria-hidden="true"
            className="animate-barnyard-bunting-wave mb-4 flex items-start justify-center gap-1.5"
          >
            {BUNTING_FLAGS.map((color, idx) => (
              <span
                key={idx}
                className="block h-5 w-6 shadow-sm"
                style={{
                  backgroundColor: color,
                  clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                }}
              />
            ))}
          </div>

          <div className="flex flex-col items-center text-center">
            <span className="font-ui text-[10px] font-bold tracking-[0.26em] text-[#4D8B3A] uppercase">
              Rise &amp; Shine on the Farm
            </span>
            <h2 className="font-editorial mt-1 text-2xl font-bold text-[#3D2314]">
              {content.partnerOne}&apos;s Barnyard Countdown
            </h2>
            <p className="font-ui mt-1 text-xs text-[#6B4829]">
              {content.familiesLineOne}
              {content.familiesLineTwo ? ` · ${content.familiesLineTwo}` : ''}
            </p>

            {/* Sunlit Barn-Timber Countdown Tiles */}
            <div className="mt-6 grid w-full grid-cols-4 gap-2.5">
              {[
                { label: 'Days', value: countdown.days },
                { label: 'Hours', value: countdown.hours },
                { label: 'Mins', value: countdown.minutes },
                { label: 'Secs', value: countdown.seconds },
              ].map((unit) => (
                <div
                  key={unit.label}
                  className="flex flex-col items-center rounded-2xl border-2 border-[#A4291E] bg-gradient-to-b from-[#C4382B] to-[#98251B] px-2 py-3 text-[#FFFBF0] shadow-[0_8px_16px_rgba(196,56,43,0.22)]"
                >
                  <span className="font-editorial text-2xl leading-none font-bold tabular-nums text-[#FFE58F]">
                    {String(unit.value).padStart(2, '0')}
                  </span>
                  <span className="font-ui mt-1 text-[9px] font-semibold tracking-[0.18em] text-[#FADAD5] uppercase">
                    {unit.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ======================== 2. INTERACTIVE 3D BARNYARD ANIMAL SOUNDBOARD + STORY ======================== */}
        <section data-edit-section="story" className="space-y-5">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <span className="font-ui text-[10px] font-bold tracking-[0.24em] text-[#C4382B] uppercase">
                Meet the Farm Friends
              </span>
              <h2 className="font-editorial text-2xl font-bold text-[#3D2314]">
                Tap to Say Hello!
              </h2>
            </div>
            <span className="font-ui text-xs font-bold tabular-nums text-[#4D8B3A]">
              {greetedCount}/{BARNYARD_FRIENDS.length} Friends Greeted
            </span>
          </div>

          <CustomFeaturePhoto
            override={content.customImages?.['story-feature-photo']}
            alt={`${content.partnerOne} barnyard birthday photo`}
            borderClassName="border-[#E3CCA0]"
          />

          {/* 3D Interactive Animal Soundboard Grid */}
          <div className="grid grid-cols-2 gap-3" style={{ perspective: '900px' }}>
            {BARNYARD_FRIENDS.map((friend) => {
              const greeted = Boolean(greetedFriends[friend.id]);
              const bouncing = activeFriendId === friend.id;
              return (
                <button
                  key={friend.id}
                  type="button"
                  onClick={() => handleGreetFriend(friend)}
                  aria-pressed={greeted}
                  className={`group flex cursor-pointer flex-col items-start rounded-2xl border-2 p-4 text-left transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C4382B] ${
                    greeted
                      ? 'border-[#4D8B3A] bg-[#F4FBF0] shadow-[0_10px_22px_rgba(77,139,58,0.16)]'
                      : 'border-[#E3CCA0] bg-[#FFFDF8] shadow-[0_6px_14px_rgba(61,35,20,0.08)] hover:[transform:rotateX(6deg)_translateY(-2px)]'
                  }`}
                  style={{
                    transform: bouncing
                      ? 'scale(1.04) rotateX(-8deg) translateY(-4px)'
                      : undefined,
                  }}
                >
                  <div className="flex w-full items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1 rounded-lg px-2 py-0.5 text-[10px] font-extrabold tracking-[0.12em] uppercase ${friend.accentBg} ${friend.accentText}`}
                    >
                      <Music className="h-3 w-3" />
                      {friend.soundLabel}
                    </span>
                    {greeted && (
                      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#4D8B3A] text-white">
                        <Check className="h-3 w-3" />
                      </span>
                    )}
                  </div>
                  <h3 className="font-editorial mt-2 text-base font-bold text-[#3D2314]">
                    {friend.name}
                  </h3>
                  <p className="font-ui mt-1 text-xs leading-relaxed text-[#6B4829]">
                    {greeted
                      ? friend.activity
                      : 'Tap to hear a barnyard chime and say hi!'}
                  </p>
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
                className="rounded-2xl border border-[#E3CCA0] bg-[#FFFDF8] p-4 shadow-[0_8px_20px_rgba(61,35,20,0.07)]"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-ui text-[10px] font-bold tracking-[0.2em] text-[#4D8B3A] uppercase">
                    Milestone {chapter.chapter} · {chapter.year}
                  </span>
                  <span className="font-ui text-[11px] font-medium text-[#C4382B]">
                    {chapter.location}
                  </span>
                </div>
                <h3 className="font-editorial mt-1 text-lg font-bold text-[#3D2314]">
                  {chapter.title}
                </h3>
                <p className="font-ui mt-1.5 text-sm leading-relaxed text-[#6B4829]">
                  {chapter.story}
                </p>
              </motion.article>
            ))}
          </div>
        </section>

        {/* ======================== 3. RED BARN GATE WELCOME ======================== */}
        <section
          data-edit-section="welcome"
          className="relative overflow-hidden rounded-3xl border-2 border-dashed border-[#FFE082] bg-[#3E762D] p-6 text-[#FFFBF0] shadow-[0_16px_34px_rgba(62,118,45,0.26)]"
        >
          <div className="flex items-start gap-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#D99B29] text-[#2B1A0D] shadow">
              <Tractor className="h-5 w-5" />
            </div>
            <div className="min-w-0 flex-1">
              <span className="font-ui text-[10px] font-bold tracking-[0.22em] text-[#FFE89C] uppercase">
                Farm Gate Check-In
              </span>
              <h2 className="font-editorial mt-0.5 text-xl font-bold text-white">
                {content.welcomeEventTitle}
              </h2>
              <p className="font-ui mt-1 text-xs font-semibold text-[#E5F7DC]">
                {content.welcomeEventDate}
              </p>
              <p className="font-ui mt-0.5 text-xs text-[#C6EAB6]">
                {content.welcomeEventVenue}
              </p>
              <p className="font-ui mt-2.5 text-sm leading-relaxed text-[#F5FCF1]">
                {content.welcomeEventNote}
              </p>
            </div>
          </div>
        </section>

        {/* ======================== 4. SUNNY FARM PARTY SCHEDULE ======================== */}
        <section data-edit-section="timeline" className="space-y-4">
          <div className="text-center">
            <span className="font-ui text-[10px] font-bold tracking-[0.24em] text-[#C4382B] uppercase">
              Down on the Farm
            </span>
            <h2 className="font-editorial mt-1 text-2xl font-bold text-[#3D2314]">
              Barnyard Party Schedule
            </h2>
          </div>

          <div className="relative space-y-3 pl-7">
            <div
              aria-hidden="true"
              className="absolute top-3 bottom-3 left-3 w-0.5 border-l-2 border-dashed border-[#D99B29]"
            />
            {content.timeline.map((item) => (
              <div
                key={item.id}
                className="relative rounded-2xl border border-[#E3CCA0] bg-[#FFFDF8] p-4 shadow-[0_6px_16px_rgba(61,35,20,0.07)]"
              >
                <span
                  aria-hidden="true"
                  className="absolute top-4 -left-[26px] flex h-5 w-5 items-center justify-center rounded-full border-2 border-[#FFFDF8] bg-[#C4382B] text-[#FFE58F] shadow"
                >
                  <Sun className="h-2.5 w-2.5" />
                </span>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-editorial text-base font-bold text-[#3D2314]">
                    {item.title}
                  </h3>
                  <span className="font-ui text-xs font-bold tabular-nums text-[#4D8B3A]">
                    {item.time}
                  </span>
                </div>
                <p className="font-ui mt-1 text-xs leading-relaxed text-[#6B4829]">
                  {item.subtitle}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ======================== 5. BARNYARD ATTIRE & FARM DIRECTIONS ======================== */}
        <section
          data-edit-section="attire"
          className="rounded-3xl border border-[#E3CCA0] bg-[#FFFDF8] p-6 shadow-[0_12px_28px_rgba(61,35,20,0.08)]"
        >
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FDECE9] text-[#C4382B]">
              <Shirt className="h-5 w-5" />
            </div>
            <div>
              <span className="font-ui text-[10px] font-bold tracking-[0.22em] text-[#C4382B] uppercase">
                Farmhouse Dress Code
              </span>
              <h2 className="font-editorial text-xl font-bold text-[#3D2314]">
                {content.dressCodeTitle}
              </h2>
            </div>
          </div>

          <p className="font-ui mt-3 text-sm leading-relaxed text-[#6B4829]">
            {content.dressCodeSubtitle}
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-3">
            {BARNYARD_SWATCHES.map((swatch) => (
              <div key={swatch.name} className="flex items-center gap-1.5">
                <span
                  className="h-5 w-5 rounded-full border-2 border-white shadow"
                  style={{ backgroundColor: swatch.hex }}
                />
                <span className="font-ui text-[11px] font-medium text-[#6B4829]">
                  {swatch.name}
                </span>
              </div>
            ))}
          </div>
        </section>

        <section
          data-edit-section="stay"
          className="rounded-3xl border border-[#E3CCA0] bg-[#FFFDF8] p-6 shadow-[0_12px_28px_rgba(61,35,20,0.08)]"
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EAF5E4] text-[#4D8B3A]">
                <Home className="h-5 w-5" />
              </div>
              <div>
                <span className="font-ui text-[10px] font-bold tracking-[0.22em] text-[#4D8B3A] uppercase">
                  Farm Map &amp; Parking
                </span>
                <h2 className="font-editorial text-xl font-bold text-[#3D2314]">
                  Finding the Red Barn
                </h2>
              </div>
            </div>
            <a
              href={venueMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-ui inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-[#C4382B] px-3 text-xs font-semibold text-[#FFFBF0] transition-opacity hover:opacity-90"
            >
              <MapPin className="h-3.5 w-3.5" />
              <span>Map</span>
            </a>
          </div>

          <p className="font-ui mt-3 text-sm leading-relaxed text-[#6B4829]">
            {content.stayIntro}
          </p>

          <CustomFeaturePhoto
            override={content.customImages?.['venue-feature-photo']}
            alt={`${content.venueName} sunny farm venue photo`}
            borderClassName="border-[#E3CCA0]"
          />

          <div className="mt-4 space-y-2.5">
            {content.hotels.map((spot) => (
              <div
                key={spot.id}
                className="flex items-start justify-between gap-3 rounded-2xl border border-[#EDDCAE] bg-[#FFF8E7] p-3.5"
              >
                <div className="min-w-0">
                  <h3 className="font-editorial text-base font-bold text-[#3D2314]">
                    {spot.name}
                  </h3>
                  <p className="font-ui text-[11px] font-semibold text-[#4D8B3A]">
                    {spot.distance}
                  </p>
                  <p className="font-ui mt-1 text-xs text-[#6B4829]">
                    {spot.note}
                  </p>
                </div>
                {spot.mapsUrl && (
                  <a
                    href={spot.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open directions for ${spot.name}`}
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#E3CCA0] bg-white text-[#C4382B]"
                  >
                    <ExternalLink className="h-4 w-4" />
                  </a>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* ======================== 6. INTERACTIVE 3D DOUBLE-SWING RED BARN DOORS (GIFT) ======================== */}
        <section
          data-edit-section="gift"
          className="rounded-3xl border-2 border-[#D99B29] bg-gradient-to-b from-[#FFFDF8] to-[#F9EDCD] p-6 text-center shadow-[0_16px_34px_rgba(61,35,20,0.12)]"
        >
          <span className="font-ui text-[10px] font-bold tracking-[0.24em] text-[#C4382B] uppercase">
            Red Barn Gift Loft
          </span>
          <h2 className="font-editorial mt-1 text-2xl font-bold text-[#3D2314]">
            {content.giftHeadline}
          </h2>
          <p className="font-ui mx-auto mt-2 max-w-md text-sm text-[#6B4829]">
            {content.giftNote}
          </p>

          <div className="mx-auto mt-6 max-w-xs" style={{ perspective: '1100px' }}>
            <button
              type="button"
              onClick={() => setBarnDoorsOpen((prev) => !prev)}
              aria-expanded={barnDoorsOpen}
              className="relative h-44 w-full cursor-pointer overflow-visible rounded-2xl border-2 border-[#7A1E15] bg-[#3D2314] text-left shadow-[0_14px_28px_rgba(61,35,20,0.28)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C4382B]"
            >
              {/* Interior Golden Hayloft Surprise */}
              <div className="absolute inset-0 flex flex-col items-center justify-center rounded-2xl bg-gradient-to-b from-[#FFFBF0] to-[#F9E7BA] px-5 text-center">
                <div className="flex items-center justify-center gap-1.5 text-[#C4382B]">
                  <Sparkles className="h-4 w-4" />
                  <span className="font-ui text-[10px] font-bold tracking-[0.2em] uppercase">
                    {content.giftRegistryLabel}
                  </span>
                </div>
                <p className="font-ui mt-2 text-xs leading-relaxed text-[#57341B]">
                  {content.giftRegistryDetails}
                </p>
                <span className="font-ui mt-2 text-[10px] font-bold tracking-[0.16em] text-[#4D8B3A] uppercase">
                  Tap to Close Barn Doors
                </span>
              </div>

              {/* Left 3D Swing Red Barn Door */}
              <div
                aria-hidden="true"
                className="absolute inset-y-0 left-0 z-10 flex w-1/2 items-center justify-end rounded-l-xl border-r border-[#7A1E15] bg-gradient-to-b from-[#C4382B] to-[#9E261B] pr-1.5 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{
                  transformOrigin: 'left center',
                  transform: barnDoorsOpen ? 'rotateY(-108deg)' : 'rotateY(0deg)',
                  backfaceVisibility: 'hidden',
                }}
              >
                <div className="pointer-events-none absolute inset-2 rounded border-2 border-[#FFFBF0]/80" />
                <span className="h-6 w-1.5 rounded-full bg-[#FFE58F] shadow" />
              </div>

              {/* Right 3D Swing Red Barn Door */}
              <div
                aria-hidden="true"
                className="absolute inset-y-0 right-0 z-10 flex w-1/2 items-center justify-start rounded-r-xl border-l border-[#7A1E15] bg-gradient-to-b from-[#C4382B] to-[#9E261B] pl-1.5 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{
                  transformOrigin: 'right center',
                  transform: barnDoorsOpen ? 'rotateY(108deg)' : 'rotateY(0deg)',
                  backfaceVisibility: 'hidden',
                }}
              >
                <div className="pointer-events-none absolute inset-2 rounded border-2 border-[#FFFBF0]/80" />
                <span className="h-6 w-1.5 rounded-full bg-[#FFE58F] shadow" />
              </div>

              {/* Center Badge Over Closed Doors */}
              {!barnDoorsOpen && (
                <div className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center px-4 text-center">
                  <div className="flex items-center gap-1.5 rounded-xl border-2 border-[#FFE58F] bg-[#3D2314]/90 px-3.5 py-1.5 text-[10px] font-bold tracking-[0.18em] text-[#FFE58F] uppercase shadow-lg">
                    <Gift className="h-3.5 w-3.5" />
                    <span>Open Barn Doors</span>
                  </div>
                </div>
              )}
            </button>
          </div>
        </section>

        {/* ======================== 7. MULTI-GUEST PARTY RSVP ======================== */}
        {content.rsvpEnabled && (
          <section
            data-edit-section="rsvp"
            className="rounded-3xl border-2 border-[#4D8B3A]/35 bg-[#FFFDF8] p-6 shadow-[0_16px_34px_rgba(77,139,58,0.12)]"
          >
            <div className="mb-5 text-center">
              <span className="font-ui text-[10px] font-bold tracking-[0.24em] text-[#4D8B3A] uppercase">
                Save Your Hay Bale
              </span>
              <h2 className="font-editorial mt-1 text-2xl font-bold text-[#3D2314]">
                Barnyard Party RSVP
              </h2>
              <p className="font-ui mt-1 text-xs text-[#6B4829]">
                {content.rsvpDeadline}
              </p>
            </div>

            <CustomRsvpForm
              templateId={templateId}
              content={content}
              onSubmitRsvp={onSubmitRsvp}
              idPrefix="barnyard-jamboree"
            />
          </section>
        )}

        {/* Footer & Replay */}
        <footer className="flex flex-col items-center gap-3 pt-2 text-center">
          <p className="font-editorial text-sm italic text-[#6B4829]">
            {content.additionalMessage}
          </p>
          {onReplayOpening && (
            <button
              type="button"
              onClick={onReplayOpening}
              className="font-ui inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-full border border-[#E3CCA0] bg-[#FFFDF8] px-5 text-xs font-semibold tracking-[0.16em] text-[#C4382B] uppercase shadow-sm transition-transform active:scale-95"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Replay Barn Reveal</span>
            </button>
          )}
        </footer>
      </div>
    </div>
  );
};
