import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Candy,
  ChefHat,
  Cookie,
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

interface CandyKingdomChaptersProps {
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

const SWEET_TREATS = [
  {
    id: 'swirl-pop',
    name: 'Swirl Lollipop',
    note: 'Strawberry & vanilla peppermint swirl waiting at the cottage gate!',
    bg: '#FDE8F0',
    border: '#F0A4BF',
    accent: '#D64C7D',
    code: 'POP',
  },
  {
    id: 'gummy-bear',
    name: 'Fruit Gummy Bears',
    note: 'Rainbow berry & mango bears ready for your take-home candy box.',
    bg: '#E8F8F2',
    border: '#9EDAC4',
    accent: '#278A6B',
    code: 'GUM',
  },
  {
    id: 'truffle',
    name: 'Cocoa Truffles',
    note: 'Velvety gingerbread-spiced cocoa bites rolled in sugar pearls.',
    bg: '#FBF0E4',
    border: '#DFB68E',
    accent: '#9E5423',
    code: 'COC',
  },
  {
    id: 'jelly-beans',
    name: 'Rainbow Jelly Beans',
    note: 'Scoop every pastel flavor from our crystal candy-shop jars!',
    bg: '#FFF6DE',
    border: '#ECD088',
    accent: '#B57B1C',
    code: 'JLY',
  },
];

const CANDY_SWATCHES = [
  { name: 'Ribbon Pink', hex: '#E579A0' },
  { name: 'Mint Swirl', hex: '#98DFC6' },
  { name: 'Buttercream', hex: '#FCE4A8' },
  { name: 'Gingerbread', hex: '#C87D44' },
  { name: 'Berry Glaze', hex: '#D64C7D' },
];

export const CandyKingdomChapters: React.FC<CandyKingdomChaptersProps> = ({
  templateId,
  content,
  onSubmitRsvp,
  onReplayOpening,
}) => {
  const [countdown, setCountdown] = useState<CountdownParts>(() =>
    computeCountdown(content.weddingIsoDate),
  );
  const [lollipopSpins, setLollipopSpins] = useState(0);
  const [pickedTreats, setPickedTreats] = useState<Record<string, boolean>>({
    'swirl-pop': true,
  });
  const [tinOpen, setTinOpen] = useState(false);

  useEffect(() => {
    setCountdown(computeCountdown(content.weddingIsoDate));
    const timer = window.setInterval(() => {
      setCountdown(computeCountdown(content.weddingIsoDate));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [content.weddingIsoDate]);

  const toggleTreat = (id: string) => {
    setPickedTreats((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const pickedCount = Object.values(pickedTreats).filter(Boolean).length;

  const venueMapsUrl = buildMapsUrl(
    content.venueName,
    content.venueLocation,
    content.mapsUrl,
  );

  return (
    <div className="relative w-full overflow-x-hidden bg-gradient-to-b from-[#FCEBF0] via-[#FFF9F7] to-[#F9E3EA] pb-24 text-[#4B241A]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            'radial-gradient(circle at 18% 12%, rgba(229,121,160,0.24) 0%, transparent 40%), radial-gradient(circle at 86% 36%, rgba(152,223,198,0.28) 0%, transparent 42%), radial-gradient(circle at 24% 80%, rgba(252,228,168,0.32) 0%, transparent 44%)',
        }}
      />

      <div className="relative mx-auto flex max-w-xl flex-col gap-12 px-5 pt-10 sm:px-7">
        {/* ======================== 1. 3D SPINNING SWIRL LOLLIPOP & COOKIE COUNTDOWN ======================== */}
        <section
          data-edit-section="countdown"
          className="relative rounded-3xl border-2 border-[#EFC2D2] bg-white/95 p-6 shadow-[0_18px_40px_rgba(181,53,100,0.12)]"
        >
          <div className="flex flex-col items-center text-center">
            <span className="font-ui text-[10px] font-bold tracking-[0.26em] text-[#D64C7D] uppercase">
              Sugar Kingdom Countdown
            </span>
            <h2 className="font-editorial mt-1 text-2xl font-bold text-[#4B241A]">
              {content.partnerOne}&apos;s Sweetest Celebration
            </h2>
            <p className="font-ui mt-1 text-xs text-[#805246]">
              {content.familiesLineOne}
              {content.familiesLineTwo ? ` · ${content.familiesLineTwo}` : ''}
            </p>

            {/* Interactive 3D Spinning Swirl Lollipop */}
            <div className="mt-5 flex flex-col items-center" style={{ perspective: '900px' }}>
              <button
                type="button"
                onClick={() => setLollipopSpins((s) => s + 1)}
                aria-label="Spin the 3D pastel swirl lollipop"
                className="group flex flex-col items-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D64C7D]"
              >
                <div
                  className="flex h-28 w-28 items-center justify-center rounded-full border-4 border-white shadow-[0_14px_26px_rgba(214,76,125,0.28)] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  style={{
                    background:
                      'repeating-conic-gradient(from 0deg, #F48FB1 0deg 30deg, #FFF8F4 30deg 60deg, #98DFC6 60deg 90deg, #FCE4A8 90deg 120deg)',
                    transform: `rotate(${lollipopSpins * 240}deg)`,
                  }}
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#F0B4C8] bg-[#FFF8F6] text-[#D64C7D] shadow-inner">
                    <Candy className="h-5 w-5" />
                  </div>
                </div>
                <div className="h-8 w-2.5 rounded-b-full bg-gradient-to-b from-[#F5E8DC] to-[#DFC8B4] shadow" />
              </button>
              <span className="font-ui mt-2 text-[10px] font-semibold text-[#A85D2C]">
                Tap the swirl lollipop to give it a sugar spin!
              </span>
            </div>

            {/* Frosted Cookie Countdown Tiles */}
            <div className="mt-5 grid w-full grid-cols-4 gap-2.5">
              {[
                { label: 'Days', value: countdown.days },
                { label: 'Hours', value: countdown.hours },
                { label: 'Mins', value: countdown.minutes },
                { label: 'Secs', value: countdown.seconds },
              ].map((unit) => (
                <div
                  key={unit.label}
                  className="flex flex-col items-center rounded-2xl border-2 border-[#D99B66] bg-gradient-to-b from-[#FFFDF9] to-[#FBEBD8] px-2 py-3 text-[#4B241A] shadow-[0_8px_16px_rgba(168,93,44,0.16)]"
                >
                  <span className="font-editorial text-2xl leading-none font-bold tabular-nums text-[#D64C7D]">
                    {String(unit.value).padStart(2, '0')}
                  </span>
                  <span className="font-ui mt-1 text-[9px] font-bold tracking-[0.16em] text-[#8E5332] uppercase">
                    {unit.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ======================== 2. INTERACTIVE 3D SWEET TREAT PICKER + STORY ======================== */}
        <section data-edit-section="story" className="space-y-5">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <span className="font-ui text-[10px] font-bold tracking-[0.24em] text-[#D64C7D] uppercase">
                Candyland Sweet Bar
              </span>
              <h2 className="font-editorial text-2xl font-bold text-[#4B241A]">
                Pick Your Favorite Treats
              </h2>
            </div>
            <span className="font-ui text-xs font-bold tabular-nums text-[#B53564]">
              {pickedCount}/{SWEET_TREATS.length} In Your Box
            </span>
          </div>

          <CustomFeaturePhoto
            override={content.customImages?.['story-feature-photo']}
            alt={`${content.partnerOne} candy birthday photo`}
            borderClassName="border-[#EDC1CF]"
          />

          {/* 4 Interactive 3D Flipping Candy Treat Cards */}
          <div className="grid grid-cols-2 gap-3">
            {SWEET_TREATS.map((treat) => {
              const picked = Boolean(pickedTreats[treat.id]);
              return (
                <button
                  key={treat.id}
                  type="button"
                  onClick={() => toggleTreat(treat.id)}
                  aria-pressed={picked}
                  className="h-36 w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D64C7D]"
                  style={{ perspective: '900px' }}
                >
                  <div
                    className="relative h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                    style={{
                      transformStyle: 'preserve-3d',
                      transform: picked ? 'rotateY(180deg)' : 'rotateY(0deg)',
                    }}
                  >
                    {/* Front Treat Card */}
                    <div
                      className="absolute inset-0 flex flex-col items-center justify-center rounded-2xl border-2 p-3 text-center shadow-[0_8px_20px_rgba(181,53,100,0.09)]"
                      style={{
                        backgroundColor: treat.bg,
                        borderColor: treat.border,
                        backfaceVisibility: 'hidden',
                      }}
                    >
                      <div
                        className="flex h-11 w-11 items-center justify-center rounded-full font-editorial text-xs font-extrabold text-white shadow-sm"
                        style={{ backgroundColor: treat.accent }}
                      >
                        {treat.code}
                      </div>
                      <p
                        className="font-editorial mt-2 text-base font-bold"
                        style={{ color: treat.accent }}
                      >
                        {treat.name}
                      </p>
                      <span className="font-ui mt-0.5 text-[10px] font-semibold tracking-[0.14em] text-[#7A4A3E] uppercase">
                        Tap to Pick
                      </span>
                    </div>

                    {/* Back Picked Note */}
                    <div
                      className="absolute inset-0 flex flex-col justify-between rounded-2xl border-2 border-[#E579A0] bg-gradient-to-br from-[#C43E6D] to-[#9E2852] p-3.5 text-white shadow-[0_12px_24px_rgba(181,53,100,0.28)]"
                      style={{
                        backfaceVisibility: 'hidden',
                        transform: 'rotateY(180deg)',
                      }}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-ui text-[9px] font-bold tracking-[0.18em] text-[#FFE4EE] uppercase">
                          Yum! Added
                        </span>
                        <Heart className="h-3.5 w-3.5 fill-[#FFE4EE] text-[#FFE4EE]" />
                      </div>
                      <p className="font-ui text-xs leading-snug text-white">
                        {treat.note}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Gingerbread Cottage Story Chapters */}
          <div className="space-y-3 pt-1">
            {content.loveStory.map((chapter, idx) => (
              <motion.article
                key={chapter.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.42, delay: idx * 0.06 }}
                className="rounded-2xl border border-[#EDC1CF] bg-white p-4 shadow-[0_8px_20px_rgba(181,53,100,0.08)]"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-ui text-[10px] font-bold tracking-[0.2em] text-[#D64C7D] uppercase">
                    Recipe {chapter.chapter} · {chapter.year}
                  </span>
                  <span className="font-ui text-[11px] font-medium text-[#A85D2C]">
                    {chapter.location}
                  </span>
                </div>
                <h3 className="font-editorial mt-1 text-lg font-bold text-[#4B241A]">
                  {chapter.title}
                </h3>
                <p className="font-ui mt-1.5 text-sm leading-relaxed text-[#733F32]">
                  {chapter.story}
                </p>
              </motion.article>
            ))}
          </div>
        </section>

        {/* ======================== 3. JUNIOR CHEF WELCOME ======================== */}
        <section
          data-edit-section="welcome"
          className="relative overflow-hidden rounded-3xl border-2 border-[#F0A4BF] bg-gradient-to-br from-[#B83B67] to-[#8F274B] p-6 text-white shadow-[0_16px_34px_rgba(160,40,84,0.24)]"
        >
          <div className="flex items-start gap-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#FFF3D8] text-[#B83B67] shadow">
              <ChefHat className="h-5 w-5" />
            </div>
            <div className="min-w-0 flex-1">
              <span className="font-ui text-[10px] font-bold tracking-[0.22em] text-[#FFE0EC] uppercase">
                Bakery Porch Welcome
              </span>
              <h2 className="font-editorial mt-0.5 text-xl font-bold text-white">
                {content.welcomeEventTitle}
              </h2>
              <p className="font-ui mt-1 text-xs font-semibold text-[#FFEAF1]">
                {content.welcomeEventDate}
              </p>
              <p className="font-ui mt-0.5 text-xs text-[#FBD3E2]">
                {content.welcomeEventVenue}
              </p>
              <p className="font-ui mt-2.5 text-sm leading-relaxed text-white/95">
                {content.welcomeEventNote}
              </p>
            </div>
          </div>
        </section>

        {/* ======================== 4. CANDYLAND PARTY SCHEDULE ======================== */}
        <section data-edit-section="timeline" className="space-y-4">
          <div className="text-center">
            <span className="font-ui text-[10px] font-bold tracking-[0.24em] text-[#D64C7D] uppercase">
              Sweet Itinerary
            </span>
            <h2 className="font-editorial mt-1 text-2xl font-bold text-[#4B241A]">
              Sugar Kingdom Schedule
            </h2>
          </div>

          <div className="relative space-y-3 pl-7">
            <div
              aria-hidden="true"
              className="absolute top-3 bottom-3 left-3 w-0.5 border-l-2 border-dashed border-[#E579A0]"
            />
            {content.timeline.map((item) => (
              <div
                key={item.id}
                className="relative rounded-2xl border border-[#EDC1CF] bg-white p-4 shadow-[0_6px_16px_rgba(181,53,100,0.07)]"
              >
                <span
                  aria-hidden="true"
                  className="absolute top-4 -left-[26px] flex h-5 w-5 items-center justify-center rounded-full border-2 border-white bg-[#D64C7D] text-white shadow"
                >
                  <Cookie className="h-2.5 w-2.5" />
                </span>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-editorial text-base font-bold text-[#4B241A]">
                    {item.title}
                  </h3>
                  <span className="font-ui text-xs font-bold tabular-nums text-[#A85D2C]">
                    {item.time}
                  </span>
                </div>
                <p className="font-ui mt-1 text-xs leading-relaxed text-[#733F32]">
                  {item.subtitle}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ======================== 5. CANDY DRESS CODE & COTTAGE DIRECTIONS ======================== */}
        <section
          data-edit-section="attire"
          className="rounded-3xl border border-[#EDC1CF] bg-white p-6 shadow-[0_12px_28px_rgba(181,53,100,0.08)]"
        >
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FDE8F0] text-[#D64C7D]">
              <Shirt className="h-5 w-5" />
            </div>
            <div>
              <span className="font-ui text-[10px] font-bold tracking-[0.22em] text-[#D64C7D] uppercase">
                Sweet Dress Code
              </span>
              <h2 className="font-editorial text-xl font-bold text-[#4B241A]">
                {content.dressCodeTitle}
              </h2>
            </div>
          </div>

          <p className="font-ui mt-3 text-sm leading-relaxed text-[#733F32]">
            {content.dressCodeSubtitle}
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-3">
            {CANDY_SWATCHES.map((swatch) => (
              <div key={swatch.name} className="flex items-center gap-1.5">
                <span
                  className="h-5 w-5 rounded-full border-2 border-white shadow"
                  style={{ backgroundColor: swatch.hex }}
                />
                <span className="font-ui text-[11px] font-medium text-[#733F32]">
                  {swatch.name}
                </span>
              </div>
            ))}
          </div>
        </section>

        <section
          data-edit-section="stay"
          className="rounded-3xl border border-[#EDC1CF] bg-white p-6 shadow-[0_12px_28px_rgba(181,53,100,0.08)]"
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FBF0E4] text-[#A85D2C]">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <span className="font-ui text-[10px] font-bold tracking-[0.22em] text-[#A85D2C] uppercase">
                  Cottage Directions
                </span>
                <h2 className="font-editorial text-xl font-bold text-[#4B241A]">
                  Finding Sweet Swirl Courtyard
                </h2>
              </div>
            </div>
            <a
              href={venueMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-ui inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-[#D64C7D] px-3 text-xs font-semibold text-white transition-opacity hover:opacity-90"
            >
              <MapPin className="h-3.5 w-3.5" />
              <span>Map</span>
            </a>
          </div>

          <p className="font-ui mt-3 text-sm leading-relaxed text-[#733F32]">
            {content.stayIntro}
          </p>

          <CustomFeaturePhoto
            override={content.customImages?.['venue-feature-photo']}
            alt={`${content.venueName} candy cottage venue photo`}
            borderClassName="border-[#EDC1CF]"
          />

          <div className="mt-4 space-y-2.5">
            {content.hotels.map((spot) => (
              <div
                key={spot.id}
                className="flex items-start justify-between gap-3 rounded-2xl border border-[#F5D8E2] bg-[#FFF8FA] p-3.5"
              >
                <div className="min-w-0">
                  <h3 className="font-editorial text-base font-bold text-[#4B241A]">
                    {spot.name}
                  </h3>
                  <p className="font-ui text-[11px] font-semibold text-[#D64C7D]">
                    {spot.distance}
                  </p>
                  <p className="font-ui mt-1 text-xs text-[#733F32]">
                    {spot.note}
                  </p>
                </div>
                {spot.mapsUrl && (
                  <a
                    href={spot.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open directions for ${spot.name}`}
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#EDC1CF] bg-white text-[#D64C7D]"
                  >
                    <ExternalLink className="h-4 w-4" />
                  </a>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* ======================== 6. INTERACTIVE 3D PINK RIBBON COOKIE TIN (GIFT) ======================== */}
        <section
          data-edit-section="gift"
          className="rounded-3xl border-2 border-[#E8A5BC] bg-gradient-to-b from-white to-[#FCE8EF] p-6 text-center shadow-[0_16px_34px_rgba(181,53,100,0.12)]"
        >
          <span className="font-ui text-[10px] font-bold tracking-[0.24em] text-[#D64C7D] uppercase">
            Pink Ribbon Cookie Tin
          </span>
          <h2 className="font-editorial mt-1 text-2xl font-bold text-[#4B241A]">
            {content.giftHeadline}
          </h2>
          <p className="font-ui mx-auto mt-2 max-w-md text-sm text-[#733F32]">
            {content.giftNote}
          </p>

          <div className="mx-auto mt-6 max-w-xs" style={{ perspective: '1000px' }}>
            <button
              type="button"
              onClick={() => setTinOpen((prev) => !prev)}
              aria-expanded={tinOpen}
              className="relative w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D64C7D]"
            >
              <div
                className="relative z-20 flex h-16 w-full items-center justify-center rounded-t-2xl border-2 border-[#B53564] bg-gradient-to-b from-[#F495B7] to-[#D64C7D] px-5 shadow-md transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{
                  transformOrigin: 'top center',
                  transform: tinOpen ? 'rotateX(108deg)' : 'rotateX(0deg)',
                }}
              >
                <div className="flex items-center gap-1.5 rounded-lg border border-white/80 bg-[#FFF8F6] px-3 py-1 text-[10px] font-bold tracking-[0.18em] text-[#B53564] uppercase shadow">
                  <Gift className="h-3.5 w-3.5" />
                  <span>{tinOpen ? 'Close Cookie Tin' : 'Untie Ribbon Tin'}</span>
                </div>
              </div>

              <div className="relative z-10 overflow-hidden rounded-b-2xl border-x-2 border-b-2 border-[#B53564] bg-gradient-to-b from-[#9E2852] to-[#7A1C3E] px-5 py-5 text-center text-white shadow-[0_14px_26px_rgba(122,28,62,0.26)]">
                {tinOpen ? (
                  <div className="animate-birthday-pop-in space-y-2 rounded-xl border border-[#FFDCE8]/60 bg-white/12 p-4">
                    <div className="flex items-center justify-center gap-1.5 text-[#FFE5EE]">
                      <Sparkles className="h-4 w-4" />
                      <span className="font-ui text-[10px] font-bold tracking-[0.2em] uppercase">
                        {content.giftRegistryLabel}
                      </span>
                    </div>
                    <p className="font-ui text-xs leading-relaxed text-[#FFF3F7]">
                      {content.giftRegistryDetails}
                    </p>
                  </div>
                ) : (
                  <div className="flex flex-col items-center py-2">
                    <Cookie className="h-5 w-5 text-[#FFE5EE]" />
                    <p className="font-ui mt-1.5 text-xs font-medium text-[#FBD7E4]">
                      Tap the satin bow to peek inside {content.partnerOne}&apos;s sweet wish-list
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
            className="rounded-3xl border-2 border-[#E8A5BC] bg-white p-6 shadow-[0_16px_34px_rgba(181,53,100,0.12)]"
          >
            <div className="mb-5 text-center">
              <span className="font-ui text-[10px] font-bold tracking-[0.24em] text-[#D64C7D] uppercase">
                Save Your Sweet Spot
              </span>
              <h2 className="font-editorial mt-1 text-2xl font-bold text-[#4B241A]">
                Candy Party RSVP
              </h2>
              <p className="font-ui mt-1 text-xs text-[#805246]">
                {content.rsvpDeadline}
              </p>
            </div>

            <CustomRsvpForm
              templateId={templateId}
              content={content}
              onSubmitRsvp={onSubmitRsvp}
              idPrefix="candy-kingdom"
            />
          </section>
        )}

        {/* Footer & Replay */}
        <footer className="flex flex-col items-center gap-3 pt-2 text-center">
          <p className="font-editorial text-sm italic text-[#733F32]">
            {content.additionalMessage}
          </p>
          {onReplayOpening && (
            <button
              type="button"
              onClick={onReplayOpening}
              className="font-ui inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-full border border-[#EDC1CF] bg-white px-5 text-xs font-semibold tracking-[0.16em] text-[#D64C7D] uppercase shadow-sm transition-transform active:scale-95"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Replay Cookie Reveal</span>
            </button>
          )}
        </footer>
      </div>
    </div>
  );
};
