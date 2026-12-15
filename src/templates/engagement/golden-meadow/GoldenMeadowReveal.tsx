import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Volume2, VolumeX } from 'lucide-react';
import type {
  InvitationContent,
  InvitationTemplateDefinition,
  OpeningPhase,
  RsvpSubmission,
  SupportedLanguage,
} from '../../../types/invitation';
import { buildMapsUrl } from '../../registry';
import { useZeroLagOpening } from '../../../hooks/useZeroLagOpening';
import { GoldenMeadowChapters } from './GoldenMeadowChapters';

interface GoldenMeadowRevealProps {
  template: InvitationTemplateDefinition;
  content: InvitationContent;
  replayKey: number;
  skipOpening?: boolean;
  onOpenRsvp: () => void;
  onSubmitRsvp: (submission: RsvpSubmission) => void;
  onChangeLanguage?: (lang: SupportedLanguage) => void;
  onReplayOpening?: () => void;
  onPhaseChange?: (phase: OpeningPhase) => void;
  topLeftSlot?: React.ReactNode;
}

const EASE_MEADOW: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const GoldenMeadowReveal: React.FC<GoldenMeadowRevealProps> = ({
  template,
  content,
  replayKey,
  skipOpening = false,
  onOpenRsvp,
  onSubmitRsvp,
  onChangeLanguage,
  onReplayOpening,
  onPhaseChange,
  topLeftSlot,
}) => {
  const {
    videoRef,
    phase,
    hasStarted,
    isPlaying,
    prefersReducedMotion,
    showCoverTypography,
    showChapters,
    handleStartOpening,
    beginSeamlessReveal,
  } = useZeroLagOpening({
    finalFrameUrl: template.finalBloomFrameUrl,
    replayKey,
    skipOpening,
    onPhaseChange,
  });

  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [isPastCover, setIsPastCover] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (scrollContainerRef.current && phase === 'opening') {
      scrollContainerRef.current.scrollTop = 0;
      setIsPastCover(false);
    }
  }, [phase, replayKey]);

  const toggleMusic = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isMusicPlaying) {
      audio.pause();
      setIsMusicPlaying(false);
    } else {
      audio.volume = 0.42;
      audio
        .play()
        .then(() => setIsMusicPlaying(true))
        .catch(() => setIsMusicPlaying(false));
    }
  }, [isMusicPlaying]);

  useEffect(() => {
    const el = scrollContainerRef.current;
    if (!el || phase !== 'invitation') return;
    const onScroll = () => setIsPastCover(el.scrollTop > 140);
    el.addEventListener('scroll', onScroll, { passive: true });
    return () => el.removeEventListener('scroll', onScroll);
  }, [phase]);

  const handleScrollCue = () => {
    const el = scrollContainerRef.current;
    if (!el) return;
    if (isPastCover) {
      el.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      el.scrollTo({ top: el.clientHeight * 0.94, behavior: 'smooth' });
    }
  };

  const venueMapsUrl = buildMapsUrl(
    content.venueName,
    content.venueLocation,
    content.mapsUrl,
  );

  return (
    <div className="relative h-[100dvh] w-full overflow-hidden bg-[#2D1D14]">
      {content.musicEnabled && content.musicUrl && (
        <audio ref={audioRef} src={content.musicUrl} loop preload="none" />
      )}

      {/* Top Floating Controls */}
      <div className="pointer-events-none fixed inset-x-0 top-0 z-30 flex items-center justify-between px-4 pt-4">
        <div className="pointer-events-auto">{topLeftSlot}</div>

        {content.musicEnabled && showChapters && (
          <button
            type="button"
            onClick={toggleMusic}
            aria-label={isMusicPlaying ? 'Mute golden meadow music' : 'Play golden meadow music'}
            title={content.musicTitle}
            className="pointer-events-auto flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#C9994A] bg-[#FBF3E4]/94 text-[#B96448] shadow-[0_6px_18px_rgba(45,29,20,0.28)] backdrop-blur-md transition-transform active:scale-95"
          >
            {isMusicPlaying ? (
              <Volume2 className="h-4 w-4" />
            ) : (
              <VolumeX className="h-4 w-4 opacity-75" />
            )}
          </button>
        )}
      </div>

      {/* SINGLE PERSISTENT ZERO-LAG STAGE + SCROLLABLE ENGAGEMENT SUITE */}
      <div
        ref={scrollContainerRef}
        data-invitation-scroll
        className={`relative h-[100dvh] w-full overflow-x-hidden overscroll-x-none touch-pan-y bg-[#FBF3E4] ${
          showChapters ? 'overflow-y-auto' : 'overflow-y-hidden'
        }`}
      >
        <section
          aria-label="Golden Meadow Engagement Invitation Cover"
          className="relative h-[100dvh] w-full shrink-0 overflow-hidden bg-[#2D1D14]"
        >
          {/* LAYER 0: Desktop Sunlit Boho Meadow Backdrop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden"
          >
            <img
              src={
                showCoverTypography || hasStarted
                  ? template.finalBloomFrameUrl
                  : template.openingPosterUrl
              }
              alt=""
              className="h-full w-full scale-110 object-cover object-center opacity-55 blur-3xl saturate-115"
            />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_46%,rgba(201,153,74,0.2)_0%,rgba(62,39,30,0.68)_65%,rgba(30,18,12,0.92)_100%)]" />
          </div>

          {/* LAYER 1: Pixel-Locked Final Boho Macramé & Diamond Ring Frame */}
          <div className="full-screen-feathered-stage absolute inset-y-0 left-1/2 w-full -translate-x-1/2 lg:max-w-[min(100vw,calc(100dvh*0.62))]">
            <img
              src={template.finalBloomFrameUrl}
              alt="Boho meadow parchment invitation framed with dusty roses, pampas grass, sage eucalyptus, macramé fringe, and a gold solitaire diamond ring"
              loading="eager"
              decoding="sync"
              className="h-full w-full object-cover object-center"
            />
          </div>

          {/* LAYER 2: Pixel-Locked Champagne Ring Proposal Video (Zero-Lag Pure Opacity Crossfade) */}
          {!skipOpening && !prefersReducedMotion && phase !== 'invitation' && (
            <motion.div
              onClick={handleStartOpening}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleStartOpening();
                }
              }}
              aria-label="Tap anywhere to open the Golden Meadow engagement invitation"
              initial={{ opacity: 1 }}
              animate={{ opacity: phase === 'opening' ? 1 : 0 }}
              transition={{ duration: 0.42, ease: EASE_MEADOW }}
              style={{
                pointerEvents: phase === 'opening' ? 'auto' : 'none',
                willChange: 'opacity',
                transform: 'translateZ(0)',
              }}
              className="full-screen-feathered-stage absolute inset-y-0 left-1/2 z-10 w-full -translate-x-1/2 cursor-pointer lg:max-w-[min(100vw,calc(100dvh*0.62))]"
            >
              <video
                key={`golden-meadow-video-${replayKey}`}
                ref={videoRef}
                src={template.openingVideoUrl}
                poster={template.openingPosterUrl}
                playsInline
                preload="auto"
                onEnded={beginSeamlessReveal}
                className="h-full w-full object-cover object-center"
              />

              {!hasStarted && !isPlaying && (
                <div className="pointer-events-none absolute inset-x-0 bottom-[10%] flex justify-center">
                  <span className="font-editorial animate-pulse text-sm font-semibold tracking-[0.26em] text-[#FFF8EA] uppercase drop-shadow-[0_2px_10px_rgba(45,29,20,0.92)]">
                    Tap to Unveil the Ring
                  </span>
                </div>
              )}
            </motion.div>
          )}

          {/* LAYER 3: Golden Sunset Shimmer Reveal Veil */}
          {showCoverTypography && (
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0.48 }}
              animate={{ opacity: 0 }}
              transition={{ duration: 0.72, ease: EASE_MEADOW }}
              className="pointer-events-none absolute inset-0 z-15 bg-[radial-gradient(circle_at_50%_32%,rgba(255,235,176,0.58)_0%,rgba(212,138,132,0.16)_52%,transparent_76%)]"
            />
          )}

          {/* Subtle Diamond Sparkles Near the Top Solitaire Ring */}
          {showCoverTypography && !prefersReducedMotion && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-15 overflow-hidden"
            >
              <span className="animate-golden-sparkle absolute top-[13%] left-[47%] h-2.5 w-2.5 rounded-full bg-[#FFF7D6] shadow-[0_0_14px_rgba(255,244,196,0.95)]" />
              <span
                className="animate-golden-sparkle absolute top-[16%] right-[45%] h-1.5 w-1.5 rounded-full bg-[#FFE29E] shadow-[0_0_10px_rgba(255,226,158,0.9)]"
                style={{ animationDelay: '1.2s' }}
              />
            </div>
          )}

          {/* LAYER 4: Calibrated Meadow Parchment Safe-Zone Typography */}
          {showCoverTypography && (
            <div
              data-edit-section="cover"
              className="full-screen-feathered-stage absolute inset-y-0 left-1/2 z-20 w-full -translate-x-1/2 lg:max-w-[min(100vw,calc(100dvh*0.62))]"
            >
              <div className="animate-voyage-reveal-in absolute inset-x-[17%] top-[33.5%] bottom-[23.5%] flex flex-col items-center justify-center rounded-[28px] bg-[radial-gradient(ellipse_at_center,rgba(251,243,228,0.92)_0%,rgba(251,243,228,0.78)_62%,transparent_95%)] px-3 text-center">
                <span className="font-ui text-[9.5px] font-bold tracking-[0.28em] text-[#B96448] uppercase">
                  {content.monogram}
                </span>

                <p className="font-ui mt-1.5 text-[8.5px] leading-tight font-semibold tracking-[0.18em] text-[#6B8C6E] uppercase">
                  {content.introStanzaOne}
                </p>

                <p className="font-editorial mt-0.5 text-[12px] italic text-[#7B5949]">
                  {content.introStanzaTwo}
                </p>

                <h1 className="font-editorial mt-1.5 text-[33px] leading-[0.98] font-bold tracking-[0.12em] text-[#3E271E] uppercase sm:text-[38px]">
                  {content.partnerOne}
                </h1>

                <span className="font-script my-0.5 text-[24px] leading-none text-[#B96448]">
                  &amp;
                </span>

                <h2 className="font-editorial text-[33px] leading-[0.98] font-bold tracking-[0.12em] text-[#3E271E] uppercase sm:text-[38px]">
                  {content.partnerTwo}
                </h2>

                <div className="my-2.5 flex items-center gap-2">
                  <span className="h-[1px] w-10 bg-gradient-to-r from-transparent to-[#C9994A]" />
                  <span className="h-1.5 w-1.5 rotate-45 bg-[#C9994A]" />
                  <span className="h-[1px] w-10 bg-gradient-to-l from-transparent to-[#C9994A]" />
                </div>

                <p className="font-editorial text-[13.5px] font-semibold text-[#3E271E] sm:text-[14.5px]">
                  {content.weddingDate}
                </p>
                <p className="font-ui mt-0.5 text-[9px] font-bold tracking-[0.16em] text-[#B96448] uppercase">
                  {content.weddingTime}
                </p>

                <a
                  href={venueMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-editorial mt-1.5 text-[13px] font-semibold text-[#3E271E] underline decoration-[#C9994A] underline-offset-2 sm:text-[14px]"
                >
                  {content.venueName}
                </a>
                <span className="font-ui text-[9px] font-medium text-[#7B5949]">
                  {content.venueLocation}
                </span>
              </div>
            </div>
          )}
        </section>

        {showChapters && (
          <GoldenMeadowChapters
            templateId={template.id}
            content={content}
            onSubmitRsvp={onSubmitRsvp}
            onOpenRsvp={onOpenRsvp}
            onChangeLanguage={onChangeLanguage}
            onReplayOpening={onReplayOpening}
          />
        )}
      </div>

      {/* Pure Text-Only Scroll Cue */}
      {showChapters && (
        <button
          type="button"
          onClick={handleScrollCue}
          aria-label={isPastCover ? 'Scroll back to top' : 'Scroll down to engagement story and details'}
          className="font-ui fixed right-4 bottom-4 z-20 cursor-pointer text-[11px] font-semibold tracking-[0.2em] text-[#FFF8EA] uppercase drop-shadow-[0_2px_10px_rgba(45,29,20,0.95)] transition-opacity hover:opacity-80"
        >
          {isPastCover ? 'Scroll Up' : 'Scroll Down'}
        </button>
      )}
    </div>
  );
};
