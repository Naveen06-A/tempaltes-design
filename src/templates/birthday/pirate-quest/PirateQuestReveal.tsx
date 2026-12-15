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
import { PirateQuestChapters } from './PirateQuestChapters';

interface PirateQuestRevealProps {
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

const EASE_PIRATE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const PirateQuestReveal: React.FC<PirateQuestRevealProps> = ({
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
    <div className="relative h-[100dvh] w-full overflow-hidden bg-[#1D150D]">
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
            aria-label={isMusicPlaying ? 'Mute pirate adventure music' : 'Play pirate adventure music'}
            title={content.musicTitle}
            className="pointer-events-auto flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#C8922A] bg-[#FBF4E4]/94 text-[#1B5E73] shadow-[0_6px_18px_rgba(29,21,13,0.34)] backdrop-blur-md transition-transform active:scale-95"
          >
            {isMusicPlaying ? (
              <Volume2 className="h-4 w-4" />
            ) : (
              <VolumeX className="h-4 w-4 opacity-75" />
            )}
          </button>
        )}
      </div>

      {/* SINGLE PERSISTENT ZERO-LAG STAGE + SCROLLABLE PIRATE SUITE */}
      <div
        ref={scrollContainerRef}
        data-invitation-scroll
        className={`relative h-[100dvh] w-full overflow-x-hidden overscroll-x-none touch-pan-y bg-[#EFE3C6] ${
          showChapters ? 'overflow-y-auto' : 'overflow-y-hidden'
        }`}
      >
        <section
          aria-label="Pirate Quest Kids Birthday Invitation Cover"
          className="relative h-[100dvh] w-full shrink-0 overflow-hidden bg-[#1D150D]"
        >
          {/* LAYER 0: Desktop Sunlit Treasure Cove Backdrop */}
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
              className="h-full w-full scale-110 object-cover object-center opacity-55 blur-3xl saturate-125"
            />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_46%,rgba(200,146,42,0.18)_0%,rgba(24,48,58,0.68)_65%,rgba(18,12,6,0.94)_100%)]" />
          </div>

          {/* LAYER 1: Pixel-Locked Final Pirate Timber & Parchment Frame */}
          <div className="full-screen-feathered-stage absolute inset-y-0 left-1/2 w-full -translate-x-1/2 lg:max-w-[min(100vw,calc(100dvh*0.62))]">
            <img
              src={template.finalBloomFrameUrl}
              alt="Weathered timber and rope pirate parchment crowned with a ship wheel, ribbon banner, anchor, and gold coins"
              loading="eager"
              decoding="sync"
              className="h-full w-full object-cover object-center"
            />
          </div>

          {/* LAYER 2: Pixel-Locked Pirate Treasure Chest Video (Zero-Lag Pure Opacity Crossfade) */}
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
              aria-label="Tap anywhere to unlock the Pirate Quest birthday invitation"
              initial={{ opacity: 1 }}
              animate={{ opacity: phase === 'opening' ? 1 : 0 }}
              transition={{ duration: 0.42, ease: EASE_PIRATE }}
              style={{
                pointerEvents: phase === 'opening' ? 'auto' : 'none',
                willChange: 'opacity',
                transform: 'translateZ(0)',
              }}
              className="full-screen-feathered-stage absolute inset-y-0 left-1/2 z-10 w-full -translate-x-1/2 cursor-pointer lg:max-w-[min(100vw,calc(100dvh*0.62))]"
            >
              <video
                key={`pirate-opening-video-${replayKey}`}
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
                  <span className="font-editorial animate-pulse text-sm font-semibold tracking-[0.26em] text-[#FFF7E0] uppercase drop-shadow-[0_2px_10px_rgba(24,14,4,0.92)]">
                    Tap to Set Sail
                  </span>
                </div>
              )}
            </motion.div>
          )}

          {/* LAYER 3: Golden Doubloon Shimmer Veil */}
          {showCoverTypography && (
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0.48 }}
              animate={{ opacity: 0 }}
              transition={{ duration: 0.72, ease: EASE_PIRATE }}
              className="pointer-events-none absolute inset-0 z-15 bg-[radial-gradient(circle_at_50%_48%,rgba(252,222,130,0.52)_0%,rgba(27,94,115,0.16)_50%,transparent_76%)]"
            />
          )}

          {/* Floating Gold Glints Strictly Outside Parchment Text */}
          {showCoverTypography && !prefersReducedMotion && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-15 overflow-hidden"
            >
              <span className="animate-golden-sparkle absolute bottom-[18%] left-[22%] h-2 w-2 rounded-full bg-[#FFD466] shadow-[0_0_10px_rgba(255,212,102,0.9)]" />
              <span
                className="animate-golden-sparkle absolute top-[18%] right-[16%] h-2 w-2 rounded-full bg-[#FFE699] shadow-[0_0_8px_rgba(255,230,153,0.9)]"
                style={{ animationDelay: '1.5s' }}
              />
            </div>
          )}

          {/* LAYER 4: Calibrated Pirate Banner + Weathered Parchment Safe-Zone Typography */}
          {showCoverTypography && (
            <div
              data-edit-section="cover"
              className="full-screen-feathered-stage absolute inset-y-0 left-1/2 z-20 w-full -translate-x-1/2 lg:max-w-[min(100vw,calc(100dvh*0.62))]"
            >
              {/* Monogram Nestled Cleanly Inside the Top Gold Scroll Ribbon */}
              <div className="animate-birthday-pop-in absolute inset-x-[30%] top-[25.2%] flex justify-center text-center">
                <span className="font-ui text-[10px] font-extrabold tracking-[0.26em] text-[#4A280A] uppercase">
                  {content.monogram}
                </span>
              </div>

              {/* Center Aged Parchment Safe Zone (Avoiding Rope, Anchor & Ship's Wheel) */}
              <div className="animate-birthday-pop-in absolute inset-x-[19%] top-[31.2%] bottom-[32.5%] flex flex-col items-center justify-center px-2 text-center">
                <p className="font-ui text-[9px] leading-tight font-bold tracking-[0.16em] text-[#8F2920] uppercase">
                  {content.introStanzaOne}
                </p>

                <p className="font-ui mt-0.5 text-[9.5px] font-medium text-[#5A4028]">
                  {content.introStanzaTwo}
                </p>

                <h1 className="font-editorial mt-1.5 text-[36px] leading-[0.95] font-extrabold tracking-[0.14em] text-[#2D1D11] uppercase sm:text-[42px]">
                  {content.partnerOne}
                </h1>

                <span className="font-ui mt-1 text-[12px] font-extrabold tracking-[0.28em] text-[#1B5E73] uppercase">
                  {content.partnerTwo}
                </span>

                <div className="my-2 h-[1.5px] w-16 bg-gradient-to-r from-transparent via-[#A87930] to-transparent" />

                <p className="font-editorial text-[13.5px] font-bold text-[#2D1D11] sm:text-[14.5px]">
                  {content.weddingDate}
                </p>
                <p className="font-ui mt-0.5 text-[9.5px] font-bold tracking-[0.14em] text-[#8F2920] uppercase">
                  {content.weddingTime}
                </p>

                <a
                  href={venueMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-editorial mt-1.5 text-[13px] font-bold text-[#2D1D11] underline decoration-[#1B5E73]/75 underline-offset-2 sm:text-[14px]"
                >
                  {content.venueName}
                </a>
                <span className="font-ui text-[9px] font-medium text-[#64482D]">
                  {content.venueLocation}
                </span>
              </div>
            </div>
          )}
        </section>

        {showChapters && (
          <PirateQuestChapters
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
          aria-label={isPastCover ? 'Scroll back to top' : 'Scroll down to pirate map details'}
          className="font-ui fixed right-4 bottom-4 z-20 cursor-pointer text-[11px] font-semibold tracking-[0.2em] text-[#FFF7E0] uppercase drop-shadow-[0_2px_10px_rgba(24,14,4,0.95)] transition-opacity hover:opacity-80"
        >
          {isPastCover ? 'Scroll Up' : 'Scroll Down'}
        </button>
      )}
    </div>
  );
};
