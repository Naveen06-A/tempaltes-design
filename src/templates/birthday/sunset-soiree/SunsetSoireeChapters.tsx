import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Clock,
  ExternalLink,
  Gift,
  GlassWater,
  MapPin,
  RotateCcw,
  Shirt,
  Sparkles,
  Sunset,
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

interface SunsetSoireeChaptersProps {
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

interface SignatureCocktail {
  id: string;
  name: string;
  tag: string;
  notes: string;
  liquidFrom: string;
  liquidTo: string;
  garnish: string;
}

const SIGNATURE_COCKTAILS: SignatureCocktail[] = [
  {
    id: 'sunset-coupe',
    name: 'Blood Orange Sunset Coupe',
    tag: 'Signature #01',
    notes: 'Chilled blood orange, botanical gin, prosecco mist & torched rosemary sprig.',
    liquidFrom: '#FF886B',
    liquidTo: '#C93848',
    garnish: 'Citrus Wheel & Rosemary',
  },
  {
    id: 'passion-gold',
    name: 'Gold-Rimmed Passionfruit Martini',
    tag: 'Signature #02',
    notes: 'Silky Madagascar vanilla, fresh passionfruit purée & sparkling champagne sidecar.',
    liquidFrom: '#FFD466',
    liquidTo: '#D97B29',
    garnish: '24K Gold Sugar Rim',
  },
  {
    id: 'hibiscus-spritz',
    name: 'Smoked Hibiscus Mezcal Spritz',
    tag: 'Signature #03',
    notes: 'Velvet hibiscus tea, artisanal mezcal, wild lime & ruby sea-salt sparkle.',
    liquidFrom: '#D6457A',
    liquidTo: '#6B1C43',
    garnish: 'Dehydrated Hibiscus Petal',
  },
  {
    id: 'botanical-fizz',
    name: 'Grapefruit Botanical Fizz',
    tag: 'Zero-Proof #04',
    notes: 'Ruby grapefruit, elderflower tonic, crushed thyme & golden sparkling pearl.',
    liquidFrom: '#F7A894',
    liquidTo: '#D96B52',
    garnish: 'Fresh Thyme & Zest Twist',
  },
];

const SOIREE_SWATCHES = [
  { name: 'Velvet Plum', hex: '#4F1836' },
  { name: 'Sunset Coral', hex: '#E25B4A' },
  { name: 'Shaker Gold', hex: '#D5A755' },
  { name: 'Champagne Silk', hex: '#F4DFC4' },
  { name: 'Skyline Noir', hex: '#22101B' },
];

export const SunsetSoireeChapters: React.FC<SunsetSoireeChaptersProps> = ({
  templateId,
  content,
  onSubmitRsvp,
  onReplayOpening,
}) => {
  const [countdown, setCountdown] = useState<CountdownParts>(() =>
    computeCountdown(content.weddingIsoDate),
  );
  const [selectedCocktailIdx, setSelectedCocktailIdx] = useState(0);
  const [isShaking, setIsShaking] = useState(false);
  const [clocheOpen, setClocheOpen] = useState(false);

  useEffect(() => {
    setCountdown(computeCountdown(content.weddingIsoDate));
    const timer = window.setInterval(() => {
      setCountdown(computeCountdown(content.weddingIsoDate));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [content.weddingIsoDate]);

  const handleShakeCocktail = () => {
    setIsShaking(true);
    window.setTimeout(() => {
      setSelectedCocktailIdx((prev) => (prev + 1) % SIGNATURE_COCKTAILS.length);
      setIsShaking(false);
    }, 420);
  };

  const activeDrink = SIGNATURE_COCKTAILS[selectedCocktailIdx];

  const venueMapsUrl = buildMapsUrl(
    content.venueName,
    content.venueLocation,
    content.mapsUrl,
  );

  return (
    <div className="relative w-full overflow-x-hidden bg-gradient-to-b from-[#FDF5EC] via-[#FFFBF5] to-[#F4E6DB] pb-24 text-[#3C1630]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-35"
        style={{
          backgroundImage:
            'radial-gradient(circle at 18% 12%, rgba(226,91,74,0.16) 0%, transparent 40%), radial-gradient(circle at 86% 36%, rgba(213,167,85,0.2) 0%, transparent 42%), radial-gradient(circle at 22% 82%, rgba(107,28,67,0.12) 0%, transparent 44%)',
        }}
      />

      <div className="relative mx-auto flex max-w-xl flex-col gap-12 px-5 pt-10 sm:px-7">
        {/* ======================== 1. GOLDEN HOUR ROOFTOP COUNTDOWN ======================== */}
        <section
          data-edit-section="countdown"
          className="relative overflow-hidden rounded-3xl border border-[#DFC197] bg-[#FFFDF9]/95 p-6 shadow-[0_18px_40px_rgba(60,22,48,0.12)]"
        >
          {/* Decorative Warm Bistro Bulb Garland */}
          <div
            aria-hidden="true"
            className="mb-4 flex items-center justify-center gap-3"
          >
            {[0, 0.4, 0.8, 1.2, 1.6, 2.0].map((delay, idx) => (
              <span
                key={idx}
                className="animate-marquee-bulb-pulse h-2.5 w-2.5 rounded-full bg-[#FFE29E]"
                style={{ '--bulb-delay': `${delay}s` } as React.CSSProperties}
              />
            ))}
          </div>

          <div className="flex flex-col items-center text-center">
            <span className="font-ui text-[10px] font-bold tracking-[0.26em] text-[#B86832] uppercase">
              Golden Hour Approaches
            </span>
            <h2 className="font-editorial mt-1 text-2xl font-bold text-[#3C1630]">
              Countdown to {content.partnerOne}&apos;s Rooftop Toast
            </h2>
            <p className="font-ui mt-1 text-xs text-[#704258]">
              {content.familiesLineOne}
              {content.familiesLineTwo ? ` · ${content.familiesLineTwo}` : ''}
            </p>

            {/* Velvet Plum & Burnished Gold Countdown Tiles */}
            <div className="mt-6 grid w-full grid-cols-4 gap-2.5">
              {[
                { label: 'Days', value: countdown.days },
                { label: 'Hours', value: countdown.hours },
                { label: 'Mins', value: countdown.minutes },
                { label: 'Secs', value: countdown.seconds },
              ].map((unit) => (
                <div
                  key={unit.label}
                  className="flex flex-col items-center rounded-2xl border border-[#D5A755]/70 bg-gradient-to-b from-[#4F1836] to-[#2F0D21] px-2 py-3.5 text-[#FFF9ED] shadow-[0_10px_20px_rgba(60,22,48,0.22)]"
                >
                  <span className="font-editorial text-2xl leading-none font-bold tabular-nums text-[#FFE29E]">
                    {String(unit.value).padStart(2, '0')}
                  </span>
                  <span className="font-ui mt-1 text-[9px] font-semibold tracking-[0.18em] text-[#E8C8D4] uppercase">
                    {unit.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ======================== 2. INTERACTIVE 3D COPPER SHAKER & COCKTAIL TASTING BAR + STORY ======================== */}
        <section data-edit-section="story" className="space-y-5">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <span className="font-ui text-[10px] font-bold tracking-[0.24em] text-[#C44536] uppercase">
                Interactive Rooftop Bar
              </span>
              <h2 className="font-editorial text-2xl font-bold text-[#3C1630]">
                Shake &amp; Taste the Menu
              </h2>
            </div>
            <span className="font-ui text-xs font-bold tabular-nums text-[#6B1C43]">
              {selectedCocktailIdx + 1}/{SIGNATURE_COCKTAILS.length} Pours
            </span>
          </div>

          <CustomFeaturePhoto
            override={content.customImages?.['story-feature-photo']}
            alt={`${content.partnerOne} rooftop birthday portrait`}
            borderClassName="border-[#DFC197]"
          />

          {/* Interactive 3D Cocktail Shaker Card */}
          <div
            className="relative overflow-hidden rounded-3xl border border-[#D5A755]/70 bg-gradient-to-br from-[#3C1630] via-[#4D1A3A] to-[#260C1E] p-5 text-[#FFF9ED] shadow-[0_18px_36px_rgba(60,22,48,0.24)]"
            style={{ perspective: '1000px' }}
          >
            <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-center">
              {/* 3D Interactive Coupe & Copper Shaker Orb */}
              <button
                type="button"
                onClick={handleShakeCocktail}
                aria-label="Shake to pour the next signature sunset cocktail"
                className="group relative flex h-28 w-28 shrink-0 cursor-pointer flex-col items-center justify-center rounded-2xl border border-[#D5A755]/60 bg-[#220B1A]/75 shadow-inner transition-transform duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFE29E]"
                style={{
                  transform: isShaking
                    ? 'rotateZ(-14deg) rotateY(22deg) scale(1.06)'
                    : 'rotateZ(0deg) rotateY(0deg) scale(1)',
                }}
              >
                <div
                  className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#FFE29E]/80 shadow-[0_0_24px_rgba(255,196,120,0.4)] transition-all duration-500"
                  style={{
                    background: `linear-gradient(145deg, ${activeDrink.liquidFrom}, ${activeDrink.liquidTo})`,
                  }}
                >
                  <Wine className="h-7 w-7 text-[#FFFDF7]" />
                </div>
                <span className="font-ui mt-1.5 text-[9px] font-bold tracking-[0.2em] text-[#FFE29E] uppercase">
                  Tap to Shake
                </span>
              </button>

              <div className="min-w-0 flex-1 text-center sm:text-left">
                <span className="font-ui text-[10px] font-bold tracking-[0.22em] text-[#FFE29E] uppercase">
                  {activeDrink.tag} · {activeDrink.garnish}
                </span>
                <h3 className="font-editorial mt-1 text-xl font-bold text-white">
                  {activeDrink.name}
                </h3>
                <p className="font-ui mt-1.5 text-xs leading-relaxed text-[#F2DCE6]">
                  {activeDrink.notes}
                </p>

                <div className="mt-3 flex flex-wrap justify-center gap-1.5 sm:justify-start">
                  {SIGNATURE_COCKTAILS.map((drink, idx) => (
                    <button
                      key={drink.id}
                      type="button"
                      onClick={() => setSelectedCocktailIdx(idx)}
                      className={`cursor-pointer rounded-lg border px-2.5 py-1 text-[10px] font-semibold transition-all ${
                        idx === selectedCocktailIdx
                          ? 'border-[#FFE29E] bg-[#D5A755] text-[#2B0D1F]'
                          : 'border-[#D5A755]/35 bg-white/8 text-[#F2DCE6] hover:bg-white/15'
                      }`}
                    >
                      0{idx + 1}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-3 pt-1">
            {content.loveStory.map((chapter, idx) => (
              <motion.article
                key={chapter.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.42, delay: idx * 0.06 }}
                className="rounded-2xl border border-[#E2C8B6] bg-[#FFFDF9] p-4 shadow-[0_8px_20px_rgba(60,22,48,0.06)]"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-ui text-[10px] font-bold tracking-[0.2em] text-[#C44536] uppercase">
                    {chapter.year}
                  </span>
                  <span className="font-ui text-[11px] font-medium text-[#8E2849]">
                    {chapter.location}
                  </span>
                </div>
                <h3 className="font-editorial mt-1 text-lg font-bold text-[#3C1630]">
                  {chapter.title}
                </h3>
                <p className="font-ui mt-1.5 text-sm leading-relaxed text-[#66344E]">
                  {chapter.story}
                </p>
              </motion.article>
            ))}
          </div>
        </section>

        {/* ======================== 3. GOLDEN HOUR APERITIF WELCOME ======================== */}
        <section
          data-edit-section="welcome"
          className="relative overflow-hidden rounded-3xl border border-[#D5A755] bg-gradient-to-br from-[#6B1C43] via-[#531536] to-[#360E25] p-6 text-[#FFF9ED] shadow-[0_16px_34px_rgba(60,22,48,0.26)]"
        >
          <div className="flex items-start gap-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#D5A755] text-[#2B0D1F] shadow">
              <Sunset className="h-5 w-5" />
            </div>
            <div className="min-w-0 flex-1">
              <span className="font-ui text-[10px] font-bold tracking-[0.22em] text-[#FFE29E] uppercase">
                Rooftop Welcome Hour
              </span>
              <h2 className="font-editorial mt-0.5 text-xl font-bold text-white">
                {content.welcomeEventTitle}
              </h2>
              <p className="font-ui mt-1 text-xs font-semibold text-[#FCE5D4]">
                {content.welcomeEventDate}
              </p>
              <p className="font-ui mt-0.5 text-xs text-[#E8C5D4]">
                {content.welcomeEventVenue}
              </p>
              <p className="font-ui mt-2.5 text-sm leading-relaxed text-[#FFF3E8]">
                {content.welcomeEventNote}
              </p>
            </div>
          </div>
        </section>

        {/* ======================== 4. EVENING SCHEDULE ======================== */}
        <section data-edit-section="timeline" className="space-y-4">
          <div className="text-center">
            <span className="font-ui text-[10px] font-bold tracking-[0.24em] text-[#B86832] uppercase">
              Evening Itinerary
            </span>
            <h2 className="font-editorial mt-1 text-2xl font-bold text-[#3C1630]">
              Sunset to Starlight Schedule
            </h2>
          </div>

          <div className="relative space-y-3 pl-7">
            <div
              aria-hidden="true"
              className="absolute top-3 bottom-3 left-3 w-0.5 bg-gradient-to-b from-[#E25B4A] via-[#D5A755] to-[#6B1C43]"
            />
            {content.timeline.map((item) => (
              <div
                key={item.id}
                className="relative rounded-2xl border border-[#E2C8B6] bg-[#FFFDF9] p-4 shadow-[0_6px_16px_rgba(60,22,48,0.06)]"
              >
                <span
                  aria-hidden="true"
                  className="absolute top-4 -left-[26px] flex h-5 w-5 items-center justify-center rounded-full border-2 border-[#FFFDF9] bg-[#6B1C43] text-[#FFE29E] shadow"
                >
                  <Clock className="h-2.5 w-2.5" />
                </span>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-editorial text-base font-bold text-[#3C1630]">
                    {item.title}
                  </h3>
                  <span className="font-ui text-xs font-bold tabular-nums text-[#C44536]">
                    {item.time}
                  </span>
                </div>
                <p className="font-ui mt-1 text-xs leading-relaxed text-[#66344E]">
                  {item.subtitle}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ======================== 5. DRESS CODE & ROOFTOP DIRECTIONS ======================== */}
        <section
          data-edit-section="attire"
          className="rounded-3xl border border-[#E2C8B6] bg-[#FFFDF9] p-6 shadow-[0_12px_28px_rgba(60,22,48,0.07)]"
        >
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F8E6EE] text-[#6B1C43]">
              <Shirt className="h-5 w-5" />
            </div>
            <div>
              <span className="font-ui text-[10px] font-bold tracking-[0.22em] text-[#6B1C43] uppercase">
                Evening Attire
              </span>
              <h2 className="font-editorial text-xl font-bold text-[#3C1630]">
                {content.dressCodeTitle}
              </h2>
            </div>
          </div>

          <p className="font-ui mt-3 text-sm leading-relaxed text-[#66344E]">
            {content.dressCodeSubtitle}
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-3">
            {SOIREE_SWATCHES.map((swatch) => (
              <div key={swatch.name} className="flex items-center gap-1.5">
                <span
                  className="h-5 w-5 rounded-full border-2 border-white shadow"
                  style={{ backgroundColor: swatch.hex }}
                />
                <span className="font-ui text-[11px] font-medium text-[#66344E]">
                  {swatch.name}
                </span>
              </div>
            ))}
          </div>
        </section>

        <section
          data-edit-section="stay"
          className="rounded-3xl border border-[#E2C8B6] bg-[#FFFDF9] p-6 shadow-[0_12px_28px_rgba(60,22,48,0.07)]"
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FCEEE2] text-[#B86832]">
                <GlassWater className="h-5 w-5" />
              </div>
              <div>
                <span className="font-ui text-[10px] font-bold tracking-[0.22em] text-[#B86832] uppercase">
                  Venue &amp; Nearby Stays
                </span>
                <h2 className="font-editorial text-xl font-bold text-[#3C1630]">
                  Arriving at the Terrace
                </h2>
              </div>
            </div>
            <a
              href={venueMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-ui inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-[#6B1C43] px-3 text-xs font-semibold text-[#FFF9ED] transition-opacity hover:opacity-90"
            >
              <MapPin className="h-3.5 w-3.5" />
              <span>Map</span>
            </a>
          </div>

          <p className="font-ui mt-3 text-sm leading-relaxed text-[#66344E]">
            {content.stayIntro}
          </p>

          <CustomFeaturePhoto
            override={content.customImages?.['venue-feature-photo']}
            alt={`${content.venueName} rooftop venue photo`}
            borderClassName="border-[#E2C8B6]"
          />

          <div className="mt-4 space-y-2.5">
            {content.hotels.map((spot) => (
              <div
                key={spot.id}
                className="flex items-start justify-between gap-3 rounded-2xl border border-[#EBD8C8] bg-[#FDF5EC] p-3.5"
              >
                <div className="min-w-0">
                  <h3 className="font-editorial text-base font-bold text-[#3C1630]">
                    {spot.name}
                  </h3>
                  <p className="font-ui text-[11px] font-semibold text-[#B86832]">
                    {spot.distance}
                  </p>
                  <p className="font-ui mt-1 text-xs text-[#66344E]">
                    {spot.note}
                  </p>
                </div>
                {spot.mapsUrl && (
                  <a
                    href={spot.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open directions for ${spot.name}`}
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#DFC197] bg-white text-[#6B1C43]"
                  >
                    <ExternalLink className="h-4 w-4" />
                  </a>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* ======================== 6. INTERACTIVE 3D BRASS TASTING CLOCHE (GIFT) ======================== */}
        <section
          data-edit-section="gift"
          className="rounded-3xl border border-[#D5A755] bg-gradient-to-b from-[#FFFDF9] to-[#F9ECE4] p-6 text-center shadow-[0_16px_34px_rgba(60,22,48,0.1)]"
        >
          <span className="font-ui text-[10px] font-bold tracking-[0.24em] text-[#B86832] uppercase">
            Golden Toast Keepsake
          </span>
          <h2 className="font-editorial mt-1 text-2xl font-bold text-[#3C1630]">
            {content.giftHeadline}
          </h2>
          <p className="font-ui mx-auto mt-2 max-w-md text-sm text-[#66344E]">
            {content.giftNote}
          </p>

          <div className="mx-auto mt-6 max-w-xs" style={{ perspective: '1000px' }}>
            <button
              type="button"
              onClick={() => setClocheOpen((prev) => !prev)}
              aria-expanded={clocheOpen}
              className="relative w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6B1C43]"
            >
              {/* 3D Lifting Golden Dome Lid */}
              <div
                className="relative z-20 flex h-16 w-full items-center justify-center rounded-t-[999px] border-2 border-[#B38132] bg-gradient-to-b from-[#F5D388] via-[#D5A755] to-[#B07E2C] shadow-md transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{
                  transformOrigin: 'top center',
                  transform: clocheOpen
                    ? 'translateY(-14px) rotateX(96deg)'
                    : 'translateY(0px) rotateX(0deg)',
                }}
              >
                <div className="flex items-center gap-1.5 rounded-full bg-[#3C1630] px-3.5 py-1 text-[10px] font-bold tracking-[0.18em] text-[#FFE29E] uppercase shadow">
                  <Gift className="h-3.5 w-3.5" />
                  <span>{clocheOpen ? 'Close Cloche' : 'Lift Golden Cloche'}</span>
                </div>
              </div>

              <div className="relative z-10 rounded-b-2xl border-x-2 border-b-2 border-[#D5A755] bg-[#3C1630] px-5 py-5 text-center text-[#FFF9ED] shadow-[0_14px_26px_rgba(60,22,48,0.26)]">
                {clocheOpen ? (
                  <div className="animate-birthday-pop-in space-y-2 rounded-xl border border-[#D5A755]/65 bg-[#531B3F] p-4">
                    <div className="flex items-center justify-center gap-1.5 text-[#FFE29E]">
                      <Sparkles className="h-4 w-4" />
                      <span className="font-ui text-[10px] font-bold tracking-[0.2em] uppercase">
                        {content.giftRegistryLabel}
                      </span>
                    </div>
                    <p className="font-ui text-xs leading-relaxed text-[#FBE9DF]">
                      {content.giftRegistryDetails}
                    </p>
                  </div>
                ) : (
                  <div className="flex flex-col items-center py-2">
                    <Wine className="h-5 w-5 text-[#FFE29E]" />
                    <p className="font-ui mt-1.5 text-xs font-medium text-[#F3D8E3]">
                      Tap to lift the golden cloche &amp; reveal {content.partnerOne}&apos;s wish note
                    </p>
                  </div>
                )}
              </div>
            </button>
          </div>
        </section>

        {/* ======================== 7. MULTI-GUEST ROOFTOP RSVP ======================== */}
        {content.rsvpEnabled && (
          <section
            data-edit-section="rsvp"
            className="rounded-3xl border border-[#DFC197] bg-[#FFFDF9] p-6 shadow-[0_16px_34px_rgba(60,22,48,0.1)]"
          >
            <div className="mb-5 text-center">
              <span className="font-ui text-[10px] font-bold tracking-[0.24em] text-[#6B1C43] uppercase">
                Guest List &amp; Tasting
              </span>
              <h2 className="font-editorial mt-1 text-2xl font-bold text-[#3C1630]">
                Rooftop Soirée RSVP
              </h2>
              <p className="font-ui mt-1 text-xs text-[#704258]">
                {content.rsvpDeadline}
              </p>
            </div>

            <CustomRsvpForm
              templateId={templateId}
              content={content}
              onSubmitRsvp={onSubmitRsvp}
              idPrefix="sunset-soiree"
            />
          </section>
        )}

        {/* Footer & Replay */}
        <footer className="flex flex-col items-center gap-3 pt-2 text-center">
          <p className="font-editorial text-sm italic text-[#66344E]">
            {content.additionalMessage}
          </p>
          {onReplayOpening && (
            <button
              type="button"
              onClick={onReplayOpening}
              className="font-ui inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-full border border-[#DFC197] bg-[#FFFDF9] px-5 text-xs font-semibold tracking-[0.16em] text-[#6B1C43] uppercase shadow-sm transition-transform active:scale-95"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Replay Cocktail Reveal</span>
            </button>
          )}
        </footer>
      </div>
    </div>
  );
};
