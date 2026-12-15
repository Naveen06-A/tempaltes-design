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
import { CandyKingdomChapters } from './CandyKingdomChapters';

interface CandyKingdomRevealProps {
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

const EASE_CANDY: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const CandyKingdomReveal: React.FC<CandyKingdomRevealProps> = ({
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
    <div className="relative h-[100dvh] w-full overflow-hidden bg-[#3B1B15]">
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
            aria-label={isMusicPlaying ? 'Mute candy party music' : 'Play candy party music'}
            title={content.musicTitle}
            className="pointer-events-auto flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#E579A0] bg-[#FFF8F6]/94 text-[#D64C7D] shadow-[0_6px_18px_rgba(75,36,26,0.26)] backdrop-blur-md transition-transform active:scale-95"
          >
            {isMusicPlaying ? (
              <Volume2 className="h-4 w-4" />
            ) : (
              <VolumeX className="h-4 w-4 opacity-75" />
            )}
          </button>
        )}
      </div>

      {/* SINGLE PERSISTENT ZERO-LAG STAGE + SCROLLABLE CANDY SUITE */}
      <div
        ref={scrollContainerRef}
        data-invitation-scroll
        className={`relative h-[100dvh] w-full overflow-x-hidden overscroll-x-none touch-pan-y bg-[#FCEBF0] ${
          showChapters ? 'overflow-y-auto' : 'overflow-y-hidden'
        }`}
      >
        <section
          aria-label="Candy Kingdom Kids Birthday Invitation Cover"
          className="relative h-[100dvh] w-full shrink-0 overflow-hidden bg-[#3B1B15]"
        >
          {/* LAYER 0: Desktop Warm Gingerbread & Satin Ribbon Backdrop */}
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
              className="h-full w-full scale-110 object-cover object-center opacity-58 blur-3xl saturate-125"
            />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_46%,rgba(255,212,228,0.2)_0%,rgba(84,38,30,0.62)_68%,rgba(44,18,14,0.9)_100%)]" />
          </div>

          {/* LAYER 1: Pixel-Locked Final Frosted Cookie Card Frame */}
          <div className="full-screen-feathered-stage absolute inset-y-0 left-1/2 w-full -translate-x-1/2 lg:max-w-[min(100vw,calc(100dvh*0.62))]">
            <img
              src={template.finalBloomFrameUrl}
              alt="Sprinkled scalloped gingerbread cookie frame crowned with pink satin bows and pastel swirl lollipops"
              loading="eager"
              decoding="sync"
              className="h-full w-full object-cover object-center"
            />
          </div>

          {/* LAYER 2: Pixel-Locked Gingerbread Cottage Video (Zero-Lag Pure Opacity Crossfade) */}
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
              aria-label="Tap anywhere to open the Candy Kingdom birthday invitation"
              initial={{ opacity: 1 }}
              animate={{ opacity: phase === 'opening' ? 1 : 0 }}
              transition={{ duration: 0.42, ease: EASE_CANDY }}
              style={{
                pointerEvents: phase === 'opening' ? 'auto' : 'none',
                willChange: 'opacity',
                transform: 'translateZ(0)',
              }}
              className="full-screen-feathered-stage absolute inset-y-0 left-1/2 z-10 w-full -translate-x-1/2 cursor-pointer lg:max-w-[min(100vw,calc(100dvh*0.62))]"
            >
              <video
                key={`candy-opening-video-${replayKey}`}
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
                  <span className="font-editorial animate-pulse text-sm font-semibold tracking-[0.26em] text-[#FFF8F4] uppercase drop-shadow-[0_2px_12px_rgba(92,28,50,0.92)]">
                    Tap for a Sweet Surprise
                  </span>
                </div>
              )}
            </motion.div>
          )}

          {/* LAYER 3: Frosted Sugar Shimmer Veil */}
          {showCoverTypography && (
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0.48 }}
              animate={{ opacity: 0 }}
              transition={{ duration: 0.72, ease: EASE_CANDY }}
              className="pointer-events-none absolute inset-0 z-15 bg-[radial-gradient(circle_at_50%_46%,rgba(255,232,240,0.58)_0%,rgba(242,155,184,0.22)_48%,transparent_76%)]"
            />
          )}

          {/* Twirling Sprinkles Strictly Outside Center Frosting */}
          {showCoverTypography && !prefersReducedMotion && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-15 overflow-hidden"
            >
              <span className="animate-candy-sprinkle-twirl absolute top-[14%] left-[12%] h-2.5 w-1.5 rounded-full bg-[#FF88B4]" />
              <span
                className="animate-candy-sprinkle-twirl absolute top-[18%] right-[12%] h-2.5 w-1.5 rounded-full bg-[#8CE0C5]"
                style={{ animationDelay: '1.6s' }}
              />
            </div>
          )}

          {/* LAYER 4: Calibrated Frosted Cookie Safe-Zone Typography (Inside Sprinkles, Between Both Pink Bows) */}
          {showCoverTypography && (
            <div
              data-edit-section="cover"
              className="full-screen-feathered-stage absolute inset-y-0 left-1/2 z-20 w-full -translate-x-1/2 lg:max-w-[min(100vw,calc(100dvh*0.62))]"
            >
              <div className="animate-birthday-pop-in absolute inset-x-[20%] top-[29%] bottom-[29.5%] flex flex-col items-center justify-center px-2 text-center">
                <span className="font-ui text-[9px] font-extrabold tracking-[0.25em] text-[#D64C7D] uppercase">
                  {content.monogram}
                </span>

                <p className="font-ui mt-1 text-[8.5px] leading-tight font-bold tracking-[0.14em] text-[#A85D2C] uppercase">
                  {content.introStanzaOne}
                </p>

                <p className="font-ui mt-0.5 text-[9.5px] font-medium text-[#7A4A3E]">
                  {content.introStanzaTwo}
                </p>

                <h1 className="font-editorial mt-1.5 text-[34px] leading-[0.95] font-extrabold tracking-[0.12em] text-[#4B241A] uppercase sm:text-[40px]">
                  {content.partnerOne}
                </h1>

                <span className="font-ui mt-1 text-[12px] font-extrabold tracking-[0.26em] text-[#D64C7D] uppercase">
                  {content.partnerTwo}
                </span>

                <div className="my-2 h-[1.5px] w-14 bg-gradient-to-r from-transparent via-[#E579A0] to-transparent" />

                <p className="font-editorial text-[13.5px] font-bold text-[#4B241A] sm:text-[14.5px]">
                  {content.weddingDate}
                </p>
                <p className="font-ui mt-0.5 text-[9.5px] font-bold tracking-[0.14em] text-[#B53564] uppercase">
                  {content.weddingTime}
                </p>

                <a
                  href={venueMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-editorial mt-1.5 text-[13px] font-bold text-[#4B241A] underline decoration-[#D64C7D]/70 underline-offset-2 sm:text-[14px]"
                >
                  {content.venueName}
                </a>
                <span className="font-ui text-[9px] font-medium text-[#805246]">
                  {content.venueLocation}
                </span>
              </div>
            </div>
          )}
        </section>

        {showChapters && (
          <CandyKingdomChapters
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
          aria-label={isPastCover ? 'Scroll back to top' : 'Scroll down to candy party details'}
          className="font-ui fixed right-4 bottom-4 z-20 cursor-pointer text-[11px] font-semibold tracking-[0.2em] text-[#FFF8F4] uppercase drop-shadow-[0_2px_10px_rgba(75,36,26,0.95)] transition-opacity hover:opacity-80"
        >
          {isPastCover ? 'Scroll Up' : 'Scroll Down'}
        </button>
      )}
    </div>
  );
};
