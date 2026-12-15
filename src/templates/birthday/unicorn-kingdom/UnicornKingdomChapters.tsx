import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Castle,
  Cloud,
  Crown,
  ExternalLink,
  Gift,
  MapPin,
  RotateCcw,
  Shirt,
  Sparkles,
  Star,
  Wand2,
} from 'lucide-react';
import type {
  InvitationContent,
  RsvpSubmission,
  SupportedLanguage,
} from '../../../types/invitation';
import { buildMapsUrl } from '../../registry';
import { CustomRsvpForm } from '../../../components/rsvp/CustomRsvpForm';
import { CustomFeaturePhoto } from '../../../components/media/CustomFeaturePhoto';

interface UnicornKingdomChaptersProps {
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

const WISH_CLOUDS = [
  {
    id: 'rainbow',
    label: 'Rainbow Cloud',
    wish: 'Endless giggles & rainbow cupcakes!',
    bg: '#FCE9F6',
    border: '#E5A8D8',
    accent: '#B84A9E',
  },
  {
    id: 'stardust',
    label: 'Stardust Cloud',
    wish: 'Sparkling unicorn crowns for every friend!',
    bg: '#F3EAFF',
    border: '#CBB0F2',
    accent: '#7E3EB5',
  },
  {
    id: 'sunbeam',
    label: 'Sunbeam Cloud',
    wish: 'Golden fairy bubbles & castle magic!',
    bg: '#FFF6DE',
    border: '#E8C87A',
    accent: '#B57F1E',
  },
  {
    id: 'sky',
    label: 'Skybell Cloud',
    wish: 'Fluffy cloud slime & sweet birthday wishes!',
    bg: '#E8F6FF',
    border: '#A7D7F5',
    accent: '#2E79AD',
  },
];

const UNICORN_SWATCHES = [
  { name: 'Cloud Lilac', hex: '#D8B4F8' },
  { name: 'Rose Petal', hex: '#F4A6D7' },
  { name: 'Sky Pastel', hex: '#A5D8F3' },
  { name: 'Crown Gold', hex: '#D8A84B' },
  { name: 'Mint Mist', hex: '#B4EAD8' },
];

export const UnicornKingdomChapters: React.FC<UnicornKingdomChaptersProps> = ({
  templateId,
  content,
  onSubmitRsvp,
  onReplayOpening,
}) => {
  const [countdown, setCountdown] = useState<CountdownParts>(() =>
    computeCountdown(content.weddingIsoDate),
  );
  const [caughtClouds, setCaughtClouds] = useState<Record<string, boolean>>({});
  const [chestOpen, setChestOpen] = useState(false);

  useEffect(() => {
    setCountdown(computeCountdown(content.weddingIsoDate));
    const timer = window.setInterval(() => {
      setCountdown(computeCountdown(content.weddingIsoDate));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [content.weddingIsoDate]);

  const toggleCloud = (id: string) => {
    setCaughtClouds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const caughtCount = Object.values(caughtClouds).filter(Boolean).length;

  const venueMapsUrl = buildMapsUrl(
    content.venueName,
    content.venueLocation,
    content.mapsUrl,
  );

  return (
    <div className="relative w-full overflow-x-hidden bg-gradient-to-b from-[#F9F1FF] via-[#FFF9FE] to-[#F3E7FA] pb-24 text-[#3F2357]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-45"
        style={{
          backgroundImage:
            'radial-gradient(circle at 18% 12%, rgba(229,168,232,0.28) 0%, transparent 40%), radial-gradient(circle at 86% 36%, rgba(165,216,243,0.28) 0%, transparent 42%), radial-gradient(circle at 24% 78%, rgba(255,224,148,0.26) 0%, transparent 44%)',
        }}
      />

      <div className="relative mx-auto flex max-w-xl flex-col gap-12 px-5 pt-10 sm:px-7">
        {/* ======================== 1. FLOATING 3D ROYAL CROWN & RAINBOW COUNTDOWN ======================== */}
        <section
          data-edit-section="countdown"
          className="relative rounded-3xl border-2 border-[#E3C8F5] bg-white/95 p-6 shadow-[0_18px_40px_rgba(126,53,158,0.12)]"
        >
          <div className="flex flex-col items-center text-center">
            <span className="font-ui text-[10px] font-bold tracking-[0.26em] text-[#C48C2E] uppercase">
              Royal Starlight Countdown
            </span>
            <h2 className="font-editorial mt-1 text-2xl font-bold text-[#3F2357]">
              {content.partnerOne}&apos;s Magical Day
            </h2>
            <p className="font-ui mt-1 text-xs text-[#7D5E96]">
              {content.familiesLineOne}
              {content.familiesLineTwo ? ` · ${content.familiesLineTwo}` : ''}
            </p>

            {/* 3D Floating Golden Crown Medallion */}
            <div className="mt-5 flex flex-col items-center" style={{ perspective: '900px' }}>
              <div className="animate-unicorn-cloud-float relative flex h-28 w-28 items-center justify-center rounded-full border-2 border-[#E4BE67] bg-gradient-to-br from-[#FFF8E2] via-[#FCE6F6] to-[#E9D5FA] shadow-[0_14px_28px_rgba(157,75,191,0.22),inset_0_2px_8px_rgba(255,255,255,0.9)]">
                <div className="flex h-20 w-20 flex-col items-center justify-center rounded-full border border-[#D8A84B]/60 bg-white/85">
                  <Crown className="h-8 w-8 text-[#D8A84B]" />
                  <span className="font-ui mt-0.5 text-[9px] font-extrabold tracking-[0.18em] text-[#9D4BBF] uppercase">
                    {content.monogram}
                  </span>
                </div>
              </div>
            </div>

            {/* Rainbow Shimmer Countdown Tiles */}
            <div className="mt-6 grid w-full grid-cols-4 gap-2.5">
              {[
                { label: 'Days', value: countdown.days, bg: 'from-[#F9DFF4] to-[#EFBFE8]' },
                { label: 'Hours', value: countdown.hours, bg: 'from-[#EAE0FF] to-[#D4BFFA]' },
                { label: 'Mins', value: countdown.minutes, bg: 'from-[#DCF2FF] to-[#B7E1FA]' },
                { label: 'Secs', value: countdown.seconds, bg: 'from-[#FFF3D4] to-[#F9DF9E]' },
              ].map((unit) => (
                <div
                  key={unit.label}
                  className={`flex flex-col items-center rounded-2xl border border-white/80 bg-gradient-to-b ${unit.bg} px-2 py-3 text-[#3F2357] shadow-[0_8px_16px_rgba(126,53,158,0.12)]`}
                >
                  <span className="font-editorial text-2xl leading-none font-bold tabular-nums">
                    {String(unit.value).padStart(2, '0')}
                  </span>
                  <span className="font-ui mt-1 text-[9px] font-bold tracking-[0.16em] text-[#6B4587] uppercase">
                    {unit.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ======================== 2. INTERACTIVE 3D TAP-THE-CLOUDS WISH CATCHER + STORY ======================== */}
        <section data-edit-section="story" className="space-y-5">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <span className="font-ui text-[10px] font-bold tracking-[0.24em] text-[#9D4BBF] uppercase">
                Tap the Clouds
              </span>
              <h2 className="font-editorial text-2xl font-bold text-[#3F2357]">
                Catch Four Birthday Wishes
              </h2>
            </div>
            <span className="font-ui text-xs font-bold tabular-nums text-[#C48C2E]">
              {caughtCount}/{WISH_CLOUDS.length} Stars Caught
            </span>
          </div>

          <CustomFeaturePhoto
            override={content.customImages?.['story-feature-photo']}
            alt={`${content.partnerOne} unicorn birthday photo`}
            borderClassName="border-[#DFC7F2]"
          />

          {/* 4 Interactive 3D Flipping Wish Clouds */}
          <div className="grid grid-cols-2 gap-3">
            {WISH_CLOUDS.map((cloud) => {
              const caught = Boolean(caughtClouds[cloud.id]);
              return (
                <button
                  key={cloud.id}
                  type="button"
                  onClick={() => toggleCloud(cloud.id)}
                  aria-pressed={caught}
                  className="h-36 w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9D4BBF]"
                  style={{ perspective: '900px' }}
                >
                  <div
                    className="relative h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                    style={{
                      transformStyle: 'preserve-3d',
                      transform: caught ? 'rotateY(180deg)' : 'rotateY(0deg)',
                    }}
                  >
                    {/* Front Cloud */}
                    <div
                      className="absolute inset-0 flex flex-col items-center justify-center rounded-2xl border-2 p-3 text-center shadow-[0_8px_20px_rgba(126,53,158,0.09)]"
                      style={{
                        backgroundColor: cloud.bg,
                        borderColor: cloud.border,
                        backfaceVisibility: 'hidden',
                      }}
                    >
                      <div
                        className="flex h-11 w-11 items-center justify-center rounded-full bg-white shadow-sm"
                        style={{ color: cloud.accent }}
                      >
                        <Cloud className="h-5 w-5" />
                      </div>
                      <p
                        className="font-editorial mt-2 text-base font-bold"
                        style={{ color: cloud.accent }}
                      >
                        {cloud.label}
                      </p>
                      <span className="font-ui mt-0.5 text-[10px] font-semibold tracking-[0.14em] text-[#7A5B94] uppercase">
                        Tap to Wish
                      </span>
                    </div>

                    {/* Back Starlit Wish */}
                    <div
                      className="absolute inset-0 flex flex-col justify-between rounded-2xl border-2 border-[#D8A84B] bg-gradient-to-br from-[#6B3394] to-[#9D4BBF] p-3.5 text-white shadow-[0_12px_24px_rgba(126,53,158,0.28)]"
                      style={{
                        backfaceVisibility: 'hidden',
                        transform: 'rotateY(180deg)',
                      }}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-ui text-[9px] font-bold tracking-[0.18em] text-[#FFF0C2] uppercase">
                          Star Caught!
                        </span>
                        <Star className="h-3.5 w-3.5 fill-[#FFF0C2] text-[#FFF0C2]" />
                      </div>
                      <p className="font-editorial text-sm leading-snug font-semibold text-white">
                        {cloud.wish}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Castle Story Highlights */}
          <div className="space-y-3 pt-1">
            {content.loveStory.map((chapter, idx) => (
              <motion.article
                key={chapter.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.42, delay: idx * 0.06 }}
                className="rounded-2xl border border-[#DFC7F2] bg-white p-4 shadow-[0_8px_20px_rgba(126,53,158,0.08)]"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-ui text-[10px] font-bold tracking-[0.2em] text-[#9D4BBF] uppercase">
                    Realm {chapter.chapter} · {chapter.year}
                  </span>
                  <span className="font-ui text-[11px] font-medium text-[#C48C2E]">
                    {chapter.location}
                  </span>
                </div>
                <h3 className="font-editorial mt-1 text-lg font-bold text-[#3F2357]">
                  {chapter.title}
                </h3>
                <p className="font-ui mt-1.5 text-sm leading-relaxed text-[#64467D]">
                  {chapter.story}
                </p>
              </motion.article>
            ))}
          </div>
        </section>

        {/* ======================== 3. RAINBOW GATE WELCOME ======================== */}
        <section
          data-edit-section="welcome"
          className="relative overflow-hidden rounded-3xl border-2 border-[#E4BE67] bg-gradient-to-br from-[#6D3596] via-[#8A44B5] to-[#B058B8] p-6 text-white shadow-[0_16px_34px_rgba(126,53,158,0.24)]"
        >
          <div className="flex items-start gap-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#FFF0C2] text-[#6D3596] shadow">
              <Wand2 className="h-5 w-5" />
            </div>
            <div className="min-w-0 flex-1">
              <span className="font-ui text-[10px] font-bold tracking-[0.22em] text-[#FFF0C2] uppercase">
                Royal Castle Gate
              </span>
              <h2 className="font-editorial mt-0.5 text-xl font-bold text-white">
                {content.welcomeEventTitle}
              </h2>
              <p className="font-ui mt-1 text-xs font-semibold text-[#F9E3FF]">
                {content.welcomeEventDate}
              </p>
              <p className="font-ui mt-0.5 text-xs text-[#EED0FA]">
                {content.welcomeEventVenue}
              </p>
              <p className="font-ui mt-2.5 text-sm leading-relaxed text-white/95">
                {content.welcomeEventNote}
              </p>
            </div>
          </div>
        </section>

        {/* ======================== 4. RAINBOW SCHEDULE ======================== */}
        <section data-edit-section="timeline" className="space-y-4">
          <div className="text-center">
            <span className="font-ui text-[10px] font-bold tracking-[0.24em] text-[#9D4BBF] uppercase">
              Magical Moments
            </span>
            <h2 className="font-editorial mt-1 text-2xl font-bold text-[#3F2357]">
              Cloud Castle Schedule
            </h2>
          </div>

          <div className="relative space-y-3 pl-7">
            <div
              aria-hidden="true"
              className="absolute top-3 bottom-3 left-3 w-0.5 bg-gradient-to-b from-[#F4A6D7] via-[#C896E8] to-[#A5D8F3]"
            />
            {content.timeline.map((item) => (
              <div
                key={item.id}
                className="relative rounded-2xl border border-[#DFC7F2] bg-white p-4 shadow-[0_6px_16px_rgba(126,53,158,0.07)]"
              >
                <span
                  aria-hidden="true"
                  className="absolute top-4 -left-[26px] flex h-5 w-5 items-center justify-center rounded-full border-2 border-white bg-[#D8A84B] text-white shadow"
                >
                  <Star className="h-2.5 w-2.5 fill-white" />
                </span>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-editorial text-base font-bold text-[#3F2357]">
                    {item.title}
                  </h3>
                  <span className="font-ui text-xs font-bold tabular-nums text-[#9D4BBF]">
                    {item.time}
                  </span>
                </div>
                <p className="font-ui mt-1 text-xs leading-relaxed text-[#6B4E84]">
                  {item.subtitle}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ======================== 5. PASTEL DRESS CODE & CASTLE DIRECTIONS ======================== */}
        <section
          data-edit-section="attire"
          className="rounded-3xl border border-[#DFC7F2] bg-white p-6 shadow-[0_12px_28px_rgba(126,53,158,0.08)]"
        >
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F5E7FC] text-[#9D4BBF]">
              <Shirt className="h-5 w-5" />
            </div>
            <div>
              <span className="font-ui text-[10px] font-bold tracking-[0.22em] text-[#9D4BBF] uppercase">
                Rainbow Attire
              </span>
              <h2 className="font-editorial text-xl font-bold text-[#3F2357]">
                {content.dressCodeTitle}
              </h2>
            </div>
          </div>

          <p className="font-ui mt-3 text-sm leading-relaxed text-[#64467D]">
            {content.dressCodeSubtitle}
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-3">
            {UNICORN_SWATCHES.map((swatch) => (
              <div key={swatch.name} className="flex items-center gap-1.5">
                <span
                  className="h-5 w-5 rounded-full border-2 border-white shadow"
                  style={{ backgroundColor: swatch.hex }}
                />
                <span className="font-ui text-[11px] font-medium text-[#64467D]">
                  {swatch.name}
                </span>
              </div>
            ))}
          </div>
        </section>

        <section
          data-edit-section="stay"
          className="rounded-3xl border border-[#DFC7F2] bg-white p-6 shadow-[0_12px_28px_rgba(126,53,158,0.08)]"
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF6DE] text-[#C48C2E]">
                <Castle className="h-5 w-5" />
              </div>
              <div>
                <span className="font-ui text-[10px] font-bold tracking-[0.22em] text-[#C48C2E] uppercase">
                  Castle Directions
                </span>
                <h2 className="font-editorial text-xl font-bold text-[#3F2357]">
                  Arriving at the Conservatory
                </h2>
              </div>
            </div>
            <a
              href={venueMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-ui inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-[#9D4BBF] px-3 text-xs font-semibold text-white transition-opacity hover:opacity-90"
            >
              <MapPin className="h-3.5 w-3.5" />
              <span>Map</span>
            </a>
          </div>

          <p className="font-ui mt-3 text-sm leading-relaxed text-[#64467D]">
            {content.stayIntro}
          </p>

          <CustomFeaturePhoto
            override={content.customImages?.['venue-feature-photo']}
            alt={`${content.venueName} unicorn venue photo`}
            borderClassName="border-[#DFC7F2]"
          />

          <div className="mt-4 space-y-2.5">
            {content.hotels.map((spot) => (
              <div
                key={spot.id}
                className="flex items-start justify-between gap-3 rounded-2xl border border-[#EEDDFB] bg-[#FAF4FE] p-3.5"
              >
                <div className="min-w-0">
                  <h3 className="font-editorial text-base font-bold text-[#3F2357]">
                    {spot.name}
                  </h3>
                  <p className="font-ui text-[11px] font-semibold text-[#9D4BBF]">
                    {spot.distance}
                  </p>
                  <p className="font-ui mt-1 text-xs text-[#6B4E84]">
                    {spot.note}
                  </p>
                </div>
                {spot.mapsUrl && (
                  <a
                    href={spot.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open directions for ${spot.name}`}
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#DFC7F2] bg-white text-[#9D4BBF]"
                  >
                    <ExternalLink className="h-4 w-4" />
                  </a>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* ======================== 6. INTERACTIVE 3D GOLDEN STAR WISH BOX (GIFT) ======================== */}
        <section
          data-edit-section="gift"
          className="rounded-3xl border-2 border-[#E4BE67] bg-gradient-to-b from-white to-[#F7ECFD] p-6 text-center shadow-[0_16px_34px_rgba(126,53,158,0.12)]"
        >
          <span className="font-ui text-[10px] font-bold tracking-[0.24em] text-[#C48C2E] uppercase">
            Starlight Wish Box
          </span>
          <h2 className="font-editorial mt-1 text-2xl font-bold text-[#3F2357]">
            {content.giftHeadline}
          </h2>
          <p className="font-ui mx-auto mt-2 max-w-md text-sm text-[#64467D]">
            {content.giftNote}
          </p>

          <div className="mx-auto mt-6 max-w-xs" style={{ perspective: '1000px' }}>
            <button
              type="button"
              onClick={() => setChestOpen((prev) => !prev)}
              aria-expanded={chestOpen}
              className="relative w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9D4BBF]"
            >
              <div
                className="relative z-20 flex h-16 w-full items-center justify-center rounded-t-2xl border-2 border-[#C89632] bg-gradient-to-r from-[#EBB7E2] via-[#D7A2EB] to-[#B4C8F7] px-5 shadow-md transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{
                  transformOrigin: 'top center',
                  transform: chestOpen ? 'rotateX(108deg)' : 'rotateX(0deg)',
                }}
              >
                <div className="flex items-center gap-1.5 rounded-lg border border-[#FFF5D6] bg-[#9D4BBF] px-3 py-1 text-[10px] font-bold tracking-[0.18em] text-white uppercase shadow">
                  <Gift className="h-3.5 w-3.5" />
                  <span>{chestOpen ? 'Close Wish Box' : 'Open Wish Box'}</span>
                </div>
              </div>

              <div className="relative z-10 overflow-hidden rounded-b-2xl border-x-2 border-b-2 border-[#C89632] bg-gradient-to-b from-[#7E359E] to-[#562070] px-5 py-5 text-center text-white shadow-[0_14px_26px_rgba(86,32,112,0.26)]">
                {chestOpen ? (
                  <div className="animate-birthday-pop-in space-y-2 rounded-xl border border-[#FFF0C2]/60 bg-white/12 p-4">
                    <div className="flex items-center justify-center gap-1.5 text-[#FFF0C2]">
                      <Sparkles className="h-4 w-4" />
                      <span className="font-ui text-[10px] font-bold tracking-[0.2em] uppercase">
                        {content.giftRegistryLabel}
                      </span>
                    </div>
                    <p className="font-ui text-xs leading-relaxed text-[#F9EBFF]">
                      {content.giftRegistryDetails}
                    </p>
                  </div>
                ) : (
                  <div className="flex flex-col items-center py-2">
                    <Crown className="h-5 w-5 text-[#FFF0C2]" />
                    <p className="font-ui mt-1.5 text-xs font-medium text-[#F5DFFB]">
                      Tap the golden ribbon to peek inside {content.partnerOne}&apos;s wish box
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
            className="rounded-3xl border-2 border-[#D8B4F8] bg-white p-6 shadow-[0_16px_34px_rgba(126,53,158,0.12)]"
          >
            <div className="mb-5 text-center">
              <span className="font-ui text-[10px] font-bold tracking-[0.24em] text-[#9D4BBF] uppercase">
                Royal Guest List
              </span>
              <h2 className="font-editorial mt-1 text-2xl font-bold text-[#3F2357]">
                Unicorn Party RSVP
              </h2>
              <p className="font-ui mt-1 text-xs text-[#7D5E96]">
                {content.rsvpDeadline}
              </p>
            </div>

            <CustomRsvpForm
              templateId={templateId}
              content={content}
              onSubmitRsvp={onSubmitRsvp}
              idPrefix="unicorn-kingdom"
            />
          </section>
        )}

        {/* Footer & Replay */}
        <footer className="flex flex-col items-center gap-3 pt-2 text-center">
          <p className="font-editorial text-sm italic text-[#64467D]">
            {content.additionalMessage}
          </p>
          {onReplayOpening && (
            <button
              type="button"
              onClick={onReplayOpening}
              className="font-ui inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-full border border-[#DFC7F2] bg-white px-5 text-xs font-semibold tracking-[0.16em] text-[#9D4BBF] uppercase shadow-sm transition-transform active:scale-95"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Replay Unicorn Magic</span>
            </button>
          )}
        </footer>
      </div>
    </div>
  );
};
