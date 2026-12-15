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
import { MarqueePremiereChapters } from './MarqueePremiereChapters';

interface MarqueePremiereRevealProps {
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

const EASE_CINEMA: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const MarqueePremiereReveal: React.FC<MarqueePremiereRevealProps> = ({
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
    <div className="relative h-[100dvh] w-full overflow-hidden bg-[#0E0B09]">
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
            aria-label={isMusicPlaying ? 'Mute cinema overture music' : 'Play cinema overture music'}
            title={content.musicTitle}
            className="pointer-events-auto flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#F5C156]/85 bg-[#14100C]/92 text-[#FFE596] shadow-[0_6px_18px_rgba(0,0,0,0.48)] backdrop-blur-md transition-transform active:scale-95"
          >
            {isMusicPlaying ? (
              <Volume2 className="h-4 w-4" />
            ) : (
              <VolumeX className="h-4 w-4 opacity-75" />
            )}
          </button>
        )}
      </div>

      {/* SINGLE PERSISTENT ZERO-LAG STAGE + SCROLLABLE CINEMA SUITE */}
      <div
        ref={scrollContainerRef}
        data-invitation-scroll
        className={`relative h-[100dvh] w-full overflow-x-hidden overscroll-x-none touch-pan-y bg-[#120E0B] ${
          showChapters ? 'overflow-y-auto' : 'overflow-y-hidden'
        }`}
      >
        <section
          aria-label="Marquee Premiere Engagement Invitation Cover"
          className="relative h-[100dvh] w-full shrink-0 overflow-hidden bg-[#0E0B09]"
        >
          {/* LAYER 0: Desktop Velvet Theatre Spotlight Backdrop */}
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
              className="h-full w-full scale-110 object-cover object-center opacity-50 blur-3xl saturate-125"
            />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,rgba(245,193,86,0.18)_0%,rgba(20,44,50,0.68)_58%,rgba(8,6,4,0.96)_100%)]" />
          </div>

          {/* LAYER 1: Pixel-Locked Final Cinema Marquee & Interlocking Rings Frame */}
          <div className="full-screen-feathered-stage absolute inset-y-0 left-1/2 w-full -translate-x-1/2 lg:max-w-[min(100vw,calc(100dvh*0.62))]">
            <img
              src={template.finalBloomFrameUrl}
              alt="Illuminated vintage cinema marquee stage framed in warm golden bulbs, corner film reels, and interlocking golden engagement rings"
              loading="eager"
              decoding="sync"
              className="h-full w-full object-cover object-center"
            />
          </div>

          {/* LAYER 2: Pixel-Locked 35mm Projector & Proposal Video (Zero-Lag Pure Opacity Crossfade) */}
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
              aria-label="Tap anywhere to roll the Marquee Premiere engagement film"
              initial={{ opacity: 1 }}
              animate={{ opacity: phase === 'opening' ? 1 : 0 }}
              transition={{ duration: 0.42, ease: EASE_CINEMA }}
              style={{
                pointerEvents: phase === 'opening' ? 'auto' : 'none',
                willChange: 'opacity',
                transform: 'translateZ(0)',
              }}
              className="full-screen-feathered-stage absolute inset-y-0 left-1/2 z-10 w-full -translate-x-1/2 cursor-pointer lg:max-w-[min(100vw,calc(100dvh*0.62))]"
            >
              <video
                key={`marquee-premiere-video-${replayKey}`}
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
                  <span className="font-editorial animate-pulse text-sm font-semibold tracking-[0.26em] text-[#FFE596] uppercase drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)]">
                    Tap to Roll Premiere
                  </span>
                </div>
              )}
            </motion.div>
          )}

          {/* LAYER 3: Warm Stage Spotlight Reveal Veil */}
          {showCoverTypography && (
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0.52 }}
              animate={{ opacity: 0 }}
              transition={{ duration: 0.72, ease: EASE_CINEMA }}
              className="pointer-events-none absolute inset-0 z-15 bg-[radial-gradient(circle_at_50%_44%,rgba(255,229,150,0.48)_0%,rgba(245,193,86,0.12)_52%,transparent_76%)]"
            />
          )}

          {/* Subtle Golden Projector Spotlight Sweep Behind Stage Text */}
          {showCoverTypography && !prefersReducedMotion && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-15 overflow-hidden"
            >
              <div className="animate-filmstrip-glide absolute -top-[10%] left-[22%] h-[65%] w-[56%] bg-[radial-gradient(ellipse_at_top,rgba(255,229,150,0.18)_0%,transparent_72%)]" />
            </div>
          )}

          {/* LAYER 4: Calibrated Cinema Marquee Screen Safe-Zone Typography (Clears All 4 Corner Film Reels & Bulbs) */}
          {showCoverTypography && (
            <div
              data-edit-section="cover"
              className="full-screen-feathered-stage absolute inset-y-0 left-1/2 z-20 w-full -translate-x-1/2 lg:max-w-[min(100vw,calc(100dvh*0.62))]"
            >
              <div className="animate-cinema-screen-in absolute inset-x-[20%] top-[32.5%] bottom-[26%] flex flex-col items-center justify-center px-2 text-center">
                <span className="font-ui text-[9px] font-bold tracking-[0.3em] text-[#F5C156] uppercase drop-shadow-[0_1px_6px_rgba(0,0,0,0.9)]">
                  {content.monogram}
                </span>

                <p className="font-ui mt-1.5 text-[8.5px] leading-tight font-semibold tracking-[0.18em] text-[#E6D5B8] uppercase">
                  {content.introStanzaOne}
                </p>

                <p className="font-editorial mt-0.5 text-[11.5px] italic text-[#D9C4A3]">
                  {content.introStanzaTwo}
                </p>

                <h1 className="font-editorial mt-1.5 text-[33px] leading-[0.98] font-bold tracking-[0.14em] text-[#FFF7E6] uppercase drop-shadow-[0_2px_12px_rgba(245,193,86,0.35)] sm:text-[38px]">
                  {content.partnerOne}
                </h1>

                <span className="font-script my-0.5 text-[23px] leading-none text-[#F5C156]">
                  &amp;
                </span>

                <h2 className="font-editorial text-[33px] leading-[0.98] font-bold tracking-[0.14em] text-[#FFF7E6] uppercase drop-shadow-[0_2px_12px_rgba(245,193,86,0.35)] sm:text-[38px]">
                  {content.partnerTwo}
                </h2>

                <div className="my-2.5 flex items-center gap-2">
                  <span className="h-[1px] w-10 bg-gradient-to-r from-transparent to-[#F5C156]" />
                  <span className="h-1.5 w-1.5 rotate-45 bg-[#FFE596]" />
                  <span className="h-[1px] w-10 bg-gradient-to-l from-transparent to-[#F5C156]" />
                </div>

                <p className="font-editorial text-[13.5px] font-semibold text-[#FFF7E6] sm:text-[14.5px]">
                  {content.weddingDate}
                </p>
                <p className="font-ui mt-0.5 text-[9px] font-bold tracking-[0.18em] text-[#F5C156] uppercase">
                  {content.weddingTime}
                </p>

                <a
                  href={venueMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-editorial mt-1.5 text-[13px] font-semibold text-[#FFE596] underline decoration-[#F5C156]/70 underline-offset-2 sm:text-[14px]"
                >
                  {content.venueName}
                </a>
                <span className="font-ui text-[9px] font-medium text-[#C9B699]">
                  {content.venueLocation}
                </span>
              </div>
            </div>
          )}
        </section>

        {showChapters && (
          <MarqueePremiereChapters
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
          aria-label={isPastCover ? 'Scroll back to top' : 'Scroll down to cinema engagement programme'}
          className="font-ui fixed right-4 bottom-4 z-20 cursor-pointer text-[11px] font-semibold tracking-[0.2em] text-[#FFE596] uppercase drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)] transition-opacity hover:opacity-80"
        >
          {isPastCover ? 'Scroll Up' : 'Scroll Down'}
        </button>
      )}
    </div>
  );
};
