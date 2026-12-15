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
import { LumiereCinemaChapters } from './LumiereCinemaChapters';

interface LumiereCinemaRevealProps {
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

export const LumiereCinemaReveal: React.FC<LumiereCinemaRevealProps> = ({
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
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [isPastCover, setIsPastCover] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);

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
    crossfadeLeadSeconds: 0.14,
    crossfadeDurationMs: 420,
  });

  useEffect(() => {
    setIsPastCover(false);
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = 0;
    }
  }, [replayKey, skipOpening]);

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
    const onScroll = () => {
      setIsPastCover(el.scrollTop > 140);
    };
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
    <div className="relative h-[100dvh] w-full overflow-hidden bg-[#22333B]">
      {/* Ambient Soundtrack */}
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
            aria-label={isMusicPlaying ? 'Mute ambient music' : 'Play ambient music'}
            title={content.musicTitle}
            className="pointer-events-auto flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#C4A47C]/85 bg-[#1F3038]/88 text-[#FAF6F1] shadow-[0_6px_18px_rgba(12,21,26,0.45)] backdrop-blur-md transition-transform active:scale-95"
          >
            {isMusicPlaying ? (
              <Volume2 className="h-4 w-4 text-[#F2B8B8]" />
            ) : (
              <VolumeX className="h-4 w-4 opacity-75" />
            )}
          </button>
        )}
      </div>

      {/* SINGLE PERSISTENT CONTINUOUS STAGE + SCROLLABLE SUITE */}
      <div
        ref={scrollContainerRef}
        data-invitation-scroll
        className={`relative h-[100dvh] w-full overflow-x-hidden overscroll-x-none touch-pan-y bg-gradient-to-b from-[#2A3D46] via-[#24353E] to-[#1A2830] ${
          showChapters ? 'overflow-y-auto' : 'overflow-y-hidden'
        }`}
      >
        {/* PERSISTENT PIXEL-ALIGNED HERO STAGE */}
        <section
          aria-label="Lumiere Cinema Wedding Invitation Cover"
          className="relative h-[100dvh] w-full shrink-0 overflow-hidden bg-[#1D2C34]"
        >
          {/* LAYER 0: Desktop Atmospheric Backdrop */}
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
              className="h-full w-full scale-110 object-cover object-center opacity-40 blur-3xl saturate-125"
            />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,rgba(250,246,241,0.1)_0%,rgba(29,44,52,0.68)_65%,rgba(19,30,36,0.9)_100%)]" />
          </div>

          {/* LAYER 1: Pixel-Aligned Final Cinema Screen Artwork (Always Mounted Underneath Video) */}
          <div className="full-screen-feathered-stage absolute inset-y-0 left-1/2 w-full -translate-x-1/2 lg:max-w-[min(100vw,calc(100dvh*0.62))]">
            <img
              src={template.finalBloomFrameUrl}
              alt="Vintage ivory cinema screen framed by blush pink lilies"
              loading="eager"
              decoding="sync"
              style={{ transform: 'translateZ(0)' }}
              className="h-full w-full object-cover object-center"
            />
          </div>

          {/* LAYER 2: Pixel-Aligned 35mm Cinema Video (Pure Opacity Crossfade Into Layer 1) */}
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
              aria-label="Tap anywhere to open the Lumiere Cinema wedding invitation"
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
                key={`lumiere-opening-video-${replayKey}`}
                ref={videoRef}
                src={template.openingVideoUrl}
                poster={template.openingPosterUrl}
                playsInline
                preload="auto"
                onEnded={beginSeamlessReveal}
                className="h-full w-full object-cover object-center"
              />

              {/* Pure Text-Only Tap to Open Cue */}
              {!hasStarted && !isPlaying && (
                <div className="pointer-events-none absolute inset-x-0 bottom-[10%] flex justify-center">
                  <span className="font-editorial animate-pulse text-sm font-medium tracking-[0.26em] text-[#FAF6F1] uppercase drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]">
                    Tap to Open
                  </span>
                </div>
              )}
            </motion.div>
          )}

          {/* LAYER 3: Embedded Projector Warm Tungsten Beam Sweep */}
          {showCoverTypography && (
            <>
              <motion.div
                aria-hidden="true"
                initial={{ opacity: 0.52 }}
                animate={{ opacity: 0 }}
                transition={{ duration: 0.72, ease: EASE_CINEMA }}
                className="pointer-events-none absolute inset-0 z-15 bg-[radial-gradient(ellipse_at_top,rgba(255,250,242,0.42)_0%,rgba(242,184,184,0.14)_40%,transparent_72%)]"
              />
              <div
                aria-hidden="true"
                className="animate-projector-beam pointer-events-none absolute top-0 left-1/2 z-15 h-[62%] w-[135%] -translate-x-1/2 bg-[radial-gradient(ellipse_at_top,rgba(250,246,241,0.18),rgba(242,184,184,0.06)_42%,transparent_72%)]"
              />
            </>
          )}

          {/* LAYER 4: Calibrated Safe-Area Premiere Typography */}
          {showCoverTypography && (
            <div
              data-edit-section="cover"
              className="full-screen-feathered-stage absolute inset-y-0 left-1/2 z-20 w-full -translate-x-1/2 lg:max-w-[min(100vw,calc(100dvh*0.62))]"
            >
              <div className="animate-cinema-screen-in absolute inset-x-[15.5%] top-[22%] bottom-[19.5%] flex flex-col items-center justify-between text-center">
                <div className="flex flex-col items-center">
                  <span className="font-ui text-[9px] font-semibold tracking-[0.26em] text-[#8E7460] uppercase">
                    Now Showing · {content.monogram}
                  </span>
                  <p className="font-editorial mt-2 whitespace-pre-line text-[11.5px] leading-[1.45] italic text-[#4E5E66] sm:text-[12.5px]">
                    {content.introStanzaOne}
                  </p>
                </div>

                <div className="my-1 flex flex-col items-center">
                  <h1 className="font-editorial text-[26px] leading-none font-semibold tracking-[0.14em] text-[#24363F] uppercase sm:text-[29px]">
                    {content.partnerOne}
                  </h1>
                  <span className="font-script my-0.5 text-[24px] leading-none text-[#B48A64]">
                    &amp;
                  </span>
                  <h1 className="font-editorial text-[26px] leading-none font-semibold tracking-[0.14em] text-[#24363F] uppercase sm:text-[29px]">
                    {content.partnerTwo}
                  </h1>
                </div>

                <p className="font-editorial whitespace-pre-line text-[11px] leading-[1.42] italic text-[#57676F] sm:text-[12px]">
                  {content.introStanzaTwo}
                </p>

                <div className="w-full space-y-0.5 border-y border-[#C4A47C]/50 py-2">
                  <p className="font-editorial text-[13px] font-semibold tracking-[0.06em] text-[#24363F] sm:text-[14px]">
                    {content.weddingDate}
                  </p>
                  <p className="font-ui text-[10.5px] font-medium text-[#7A6352]">
                    {content.weddingTime}
                  </p>
                </div>

                <div className="flex flex-col items-center">
                  <a
                    href={venueMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-editorial text-[13px] font-semibold text-[#24363F] underline decoration-[#C4A47C]/70 underline-offset-2 transition-opacity hover:opacity-75 sm:text-[14px]"
                  >
                    {content.venueName}
                  </a>
                  <span className="font-ui text-[10.5px] tracking-[0.08em] text-[#5B7079]">
                    {content.venueLocation}
                  </span>
                </div>

                <p className="font-ui text-[9px] font-semibold tracking-[0.22em] text-[#8C715B] uppercase">
                  {content.celebrationDetails}
                </p>
              </div>
            </div>
          )}
        </section>

        {/* Full Multi-Chapter 3D Cinema Suite */}
        {showChapters && (
          <LumiereCinemaChapters
            templateId={template.id}
            content={content}
            onSubmitRsvp={onSubmitRsvp}
            onOpenRsvp={onOpenRsvp}
            onChangeLanguage={onChangeLanguage}
            onReplayOpening={onReplayOpening}
          />
        )}
      </div>

      {/* Pure Text-Only Scroll Down / Scroll Up Cue */}
      {showChapters && (
        <button
          type="button"
          onClick={handleScrollCue}
          aria-label={isPastCover ? 'Scroll back to top' : 'Scroll down to details'}
          className="font-ui fixed right-4 bottom-4 z-20 cursor-pointer text-[11px] font-medium tracking-[0.2em] text-[#FAF6F1] uppercase drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)] transition-opacity hover:opacity-80"
        >
          {isPastCover ? 'Scroll Up' : 'Scroll Down'}
        </button>
      )}
    </div>
  );
};
