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
import { PrismHoloChapters } from './PrismHoloChapters';

interface PrismHoloRevealProps {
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

const EASE_PRISM: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const PrismHoloReveal: React.FC<PrismHoloRevealProps> = ({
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
    <div className="relative h-[100dvh] w-full overflow-hidden bg-[#050616]">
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
            aria-label={isMusicPlaying ? 'Mute prism music' : 'Play prism music'}
            title={content.musicTitle}
            className="pointer-events-auto flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#38E8FF]/80 bg-[#080A20]/92 text-[#7CE8FF] shadow-[0_6px_18px_rgba(0,0,0,0.55)] backdrop-blur-md transition-transform active:scale-95"
          >
            {isMusicPlaying ? (
              <Volume2 className="h-4 w-4" />
            ) : (
              <VolumeX className="h-4 w-4 opacity-75" />
            )}
          </button>
        )}
      </div>

      {/* SINGLE PERSISTENT ZERO-LAG STAGE + SCROLLABLE PRISM SUITE */}
      <div
        ref={scrollContainerRef}
        data-invitation-scroll
        className={`relative h-[100dvh] w-full overflow-x-hidden overscroll-x-none touch-pan-y bg-[#060718] ${
          showChapters ? 'overflow-y-auto' : 'overflow-y-hidden'
        }`}
      >
        <section
          aria-label="Prism Holo Engagement Invitation Cover"
          className="relative h-[100dvh] w-full shrink-0 overflow-hidden bg-[#050616]"
        >
          {/* LAYER 0: Desktop Holographic Nebula Backdrop */}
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
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(56,232,255,0.16)_0%,rgba(217,70,239,0.14)_46%,rgba(5,6,22,0.96)_100%)]" />
          </div>

          {/* LAYER 1: Pixel-Locked Final Holographic Ring & Luminous Lilies Frame */}
          <div className="full-screen-feathered-stage absolute inset-y-0 left-1/2 w-full -translate-x-1/2 lg:max-w-[min(100vw,calc(100dvh*0.62))]">
            <img
              src={template.finalBloomFrameUrl}
              alt="Holographic neon-framed engagement arch crowned with glowing interlocking diamond rings and luminous violet lilies"
              loading="eager"
              decoding="sync"
              className="h-full w-full object-cover object-center"
            />
          </div>

          {/* LAYER 2: Pixel-Locked Holographic Ring Projection Video (Zero-Lag Pure Opacity Crossfade) */}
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
              aria-label="Tap anywhere to project the Prism Holo engagement ring"
              initial={{ opacity: 1 }}
              animate={{ opacity: phase === 'opening' ? 1 : 0 }}
              transition={{ duration: 0.42, ease: EASE_PRISM }}
              style={{
                pointerEvents: phase === 'opening' ? 'auto' : 'none',
                willChange: 'opacity',
                transform: 'translateZ(0)',
              }}
              className="full-screen-feathered-stage absolute inset-y-0 left-1/2 z-10 w-full -translate-x-1/2 cursor-pointer lg:max-w-[min(100vw,calc(100dvh*0.62))]"
            >
              <video
                key={`prism-holo-video-${replayKey}`}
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
                  <span className="font-editorial animate-pulse text-sm font-semibold tracking-[0.26em] text-[#7CE8FF] uppercase drop-shadow-[0_2px_14px_rgba(56,232,255,0.65)]">
                    Tap to Project the Ring
                  </span>
                </div>
              )}
            </motion.div>
          )}

          {/* LAYER 3: Luminous Cyan-Violet Prism Veil */}
          {showCoverTypography && (
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0.48 }}
              animate={{ opacity: 0 }}
              transition={{ duration: 0.7, ease: EASE_PRISM }}
              className="pointer-events-none absolute inset-0 z-15 bg-[radial-gradient(circle_at_50%_30%,rgba(56,232,255,0.42)_0%,rgba(217,70,239,0.16)_52%,transparent_78%)]"
            />
          )}

          {/* Subtle Holographic Scan Beam Inside Frame */}
          {showCoverTypography && !prefersReducedMotion && (
            <div
              aria-hidden="true"
              className="full-screen-feathered-stage pointer-events-none absolute inset-y-0 left-1/2 z-15 w-full -translate-x-1/2 overflow-hidden lg:max-w-[min(100vw,calc(100dvh*0.62))]"
            >
              <div className="animate-holo-scan-beam absolute inset-x-[18%] top-[36%] h-12 bg-gradient-to-b from-transparent via-[#38E8FF]/18 to-transparent" />
            </div>
          )}

          {/* LAYER 4: Calibrated Hologlass Arch Safe-Zone Typography (Nested Between Top & Bottom Cyan Dividers) */}
          {showCoverTypography && (
            <div
              data-edit-section="cover"
              className="full-screen-feathered-stage absolute inset-y-0 left-1/2 z-20 w-full -translate-x-1/2 lg:max-w-[min(100vw,calc(100dvh*0.62))]"
            >
              <div className="animate-cinema-screen-in absolute inset-x-[17%] top-[38.5%] bottom-[27%] flex flex-col items-center justify-center rounded-2xl bg-[radial-gradient(ellipse_at_center,rgba(5,6,22,0.98)_0%,rgba(5,6,22,0.94)_68%,rgba(5,6,22,0.72)_92%,transparent_100%)] px-3 text-center">
                <span className="font-ui text-[9px] font-bold tracking-[0.28em] text-[#38E8FF] uppercase drop-shadow-[0_0_8px_rgba(56,232,255,0.55)]">
                  {content.monogram}
                </span>

                <p className="font-ui mt-1.5 text-[8px] leading-tight font-semibold tracking-[0.18em] text-[#D8B4FE] uppercase">
                  {content.introStanzaOne}
                </p>

                <p className="font-editorial mt-0.5 text-[11.5px] italic text-[#C5D5F2]">
                  {content.introStanzaTwo}
                </p>

                <h1 className="font-editorial mt-1 text-[32px] leading-[0.96] font-bold tracking-[0.14em] text-[#F4F8FF] uppercase drop-shadow-[0_2px_14px_rgba(56,232,255,0.4)] sm:text-[37px]">
                  {content.partnerOne}
                </h1>

                <span className="font-script my-0.5 text-[22px] leading-none text-[#E879F9]">
                  &amp;
                </span>

                <h2 className="font-editorial text-[32px] leading-[0.96] font-bold tracking-[0.14em] text-[#F4F8FF] uppercase drop-shadow-[0_2px_14px_rgba(217,70,239,0.4)] sm:text-[37px]">
                  {content.partnerTwo}
                </h2>

                <div className="my-2 flex items-center gap-2">
                  <span className="h-[1px] w-9 bg-gradient-to-r from-transparent to-[#38E8FF]" />
                  <span className="h-1.5 w-1.5 rotate-45 bg-[#E879F9]" />
                  <span className="h-[1px] w-9 bg-gradient-to-l from-transparent to-[#D946EF]" />
                </div>

                <p className="font-editorial text-[13px] font-semibold text-[#F0F6FF] sm:text-[14px]">
                  {content.weddingDate}
                </p>
                <p className="font-ui mt-0.5 text-[8.5px] font-bold tracking-[0.18em] text-[#7CE8FF] uppercase">
                  {content.weddingTime}
                </p>

                <a
                  href={venueMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-editorial mt-1.5 text-[12.5px] font-semibold text-[#F0ABFC] underline decoration-[#38E8FF]/65 underline-offset-2 sm:text-[13.5px]"
                >
                  {content.venueName}
                </a>
                <span className="font-ui text-[8.5px] font-medium text-[#A9BCE0]">
                  {content.venueLocation}
                </span>
              </div>
            </div>
          )}
        </section>

        {showChapters && (
          <PrismHoloChapters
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
          className="font-ui fixed right-4 bottom-4 z-20 cursor-pointer text-[11px] font-semibold tracking-[0.2em] text-[#7CE8FF] uppercase drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)] transition-opacity hover:opacity-80"
        >
          {isPastCover ? 'Scroll Up' : 'Scroll Down'}
        </button>
      )}
    </div>
  );
};
