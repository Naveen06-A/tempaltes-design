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
import { ForeverExpressChapters } from './ForeverExpressChapters';

interface ForeverExpressRevealProps {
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

const EASE_EXPRESS: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const ForeverExpressReveal: React.FC<ForeverExpressRevealProps> = ({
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
    <div className="relative h-[100dvh] w-full overflow-hidden bg-[#240A0E]">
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
            aria-label={isMusicPlaying ? 'Mute orient saloon music' : 'Play orient saloon music'}
            title={content.musicTitle}
            className="pointer-events-auto flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#C6953E] bg-[#FAF3E3]/94 text-[#6B1C28] shadow-[0_6px_18px_rgba(36,10,14,0.34)] backdrop-blur-md transition-transform active:scale-95"
          >
            {isMusicPlaying ? (
              <Volume2 className="h-4 w-4" />
            ) : (
              <VolumeX className="h-4 w-4 opacity-75" />
            )}
          </button>
        )}
      </div>

      {/* SINGLE PERSISTENT ZERO-LAG STAGE + SCROLLABLE EXPRESS SUITE */}
      <div
        ref={scrollContainerRef}
        data-invitation-scroll
        className={`relative h-[100dvh] w-full overflow-x-hidden overscroll-x-none touch-pan-y bg-[#FAF3E3] ${
          showChapters ? 'overflow-y-auto' : 'overflow-y-hidden'
        }`}
      >
        <section
          aria-label="Forever Express Engagement Invitation Cover"
          className="relative h-[100dvh] w-full shrink-0 overflow-hidden bg-[#240A0E]"
        >
          {/* LAYER 0: Desktop Vintage Saloon Backdrop */}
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
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,rgba(198,149,62,0.22)_0%,rgba(74,18,26,0.72)_60%,rgba(24,8,10,0.95)_100%)]" />
          </div>

          {/* LAYER 1: Pixel-Locked Final Orient Saloon Easel & Ivory Roses Frame */}
          <div className="full-screen-feathered-stage absolute inset-y-0 left-1/2 w-full -translate-x-1/2 lg:max-w-[min(100vw,calc(100dvh*0.62))]">
            <img
              src={template.finalBloomFrameUrl}
              alt="Antique gold and burgundy velvet train saloon engagement easel framed with four corner ivory roses and interlocking golden rings"
              loading="eager"
              decoding="sync"
              className="h-full w-full object-cover object-center"
            />
          </div>

          {/* LAYER 2: Pixel-Locked Split-Flap FOREVER & Steam Train Video (Zero-Lag Pure Opacity Crossfade) */}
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
              aria-label="Tap anywhere to board the Forever Express engagement invitation"
              initial={{ opacity: 1 }}
              animate={{ opacity: phase === 'opening' ? 1 : 0 }}
              transition={{ duration: 0.42, ease: EASE_EXPRESS }}
              style={{
                pointerEvents: phase === 'opening' ? 'auto' : 'none',
                willChange: 'opacity',
                transform: 'translateZ(0)',
              }}
              className="full-screen-feathered-stage absolute inset-y-0 left-1/2 z-10 w-full -translate-x-1/2 cursor-pointer lg:max-w-[min(100vw,calc(100dvh*0.62))]"
            >
              <video
                key={`forever-express-video-${replayKey}`}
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
                  <span className="font-editorial animate-pulse text-sm font-semibold tracking-[0.26em] text-[#F4DCA4] uppercase drop-shadow-[0_2px_12px_rgba(24,8,10,0.95)]">
                    Tap to Board Forever Express
                  </span>
                </div>
              )}
            </motion.div>
          )}

          {/* LAYER 3: Warm Amber Saloon Lamp Veil */}
          {showCoverTypography && (
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0.46 }}
              animate={{ opacity: 0 }}
              transition={{ duration: 0.72, ease: EASE_EXPRESS }}
              className="pointer-events-none absolute inset-0 z-15 bg-[radial-gradient(circle_at_50%_22%,rgba(255,224,152,0.52)_0%,rgba(198,149,62,0.16)_52%,transparent_76%)]"
            />
          )}

          {/* Subtle Golden Ring Sparkles Near Top Interlocking Crest */}
          {showCoverTypography && !prefersReducedMotion && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-15 overflow-hidden"
            >
              <span className="animate-golden-sparkle absolute top-[12%] left-[48%] h-2.5 w-2.5 rounded-full bg-[#FFF7D6] shadow-[0_0_16px_rgba(255,232,165,0.95)]" />
              <span
                className="animate-steam-drift absolute top-[20%] right-[44%] h-2 w-2 rounded-full bg-[#F4DCA4]/70 blur-[1px]"
                style={{ '--steam-delay': '1.2s' } as React.CSSProperties}
              />
            </div>
          )}

          {/* LAYER 4: Calibrated Orient Parchment Safe-Zone Typography (Nested Between Top & Bottom Gold Filigrees) */}
          {showCoverTypography && (
            <div
              data-edit-section="cover"
              className="full-screen-feathered-stage absolute inset-y-0 left-1/2 z-20 w-full -translate-x-1/2 lg:max-w-[min(100vw,calc(100dvh*0.62))]"
            >
              <div className="animate-voyage-reveal-in absolute inset-x-[19%] top-[28.5%] bottom-[30.5%] flex flex-col items-center justify-center px-2 text-center">
                <span className="font-ui text-[9px] font-bold tracking-[0.26em] text-[#6B1C28] uppercase">
                  {content.monogram}
                </span>

                <p className="font-ui mt-1 text-[8px] leading-tight font-semibold tracking-[0.16em] text-[#8E6528] uppercase">
                  {content.introStanzaOne}
                </p>

                <p className="font-editorial mt-0.5 text-[11.5px] italic text-[#5B3D36]">
                  {content.introStanzaTwo}
                </p>

                <h1 className="font-editorial mt-1 text-[32px] leading-[0.96] font-bold tracking-[0.12em] text-[#2D1614] uppercase sm:text-[37px]">
                  {content.partnerOne}
                </h1>

                <span className="font-script my-0.5 text-[23px] leading-none text-[#6B1C28]">
                  &amp;
                </span>

                <h2 className="font-editorial text-[32px] leading-[0.96] font-bold tracking-[0.12em] text-[#2D1614] uppercase sm:text-[37px]">
                  {content.partnerTwo}
                </h2>

                <div className="my-2 flex items-center gap-2">
                  <span className="h-[1px] w-10 bg-gradient-to-r from-transparent to-[#C6953E]" />
                  <span className="h-1.5 w-1.5 rotate-45 bg-[#6B1C28]" />
                  <span className="h-[1px] w-10 bg-gradient-to-l from-transparent to-[#C6953E]" />
                </div>

                <p className="font-editorial text-[13.5px] font-semibold text-[#2D1614] sm:text-[14.5px]">
                  {content.weddingDate}
                </p>
                <p className="font-ui mt-0.5 text-[8.5px] font-bold tracking-[0.16em] text-[#6B1C28] uppercase">
                  {content.weddingTime}
                </p>

                <a
                  href={venueMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-editorial mt-1.5 text-[13px] font-semibold text-[#2D1614] underline decoration-[#C6953E] underline-offset-2 sm:text-[14px]"
                >
                  {content.venueName}
                </a>
                <span className="font-ui text-[8.5px] font-medium text-[#6C4D46]">
                  {content.venueLocation}
                </span>
              </div>
            </div>
          )}
        </section>

        {showChapters && (
          <ForeverExpressChapters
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
          aria-label={isPastCover ? 'Scroll back to top' : 'Scroll down to engagement journey and details'}
          className="font-ui fixed right-4 bottom-4 z-20 cursor-pointer text-[11px] font-semibold tracking-[0.2em] text-[#F4DCA4] uppercase drop-shadow-[0_2px_10px_rgba(24,8,10,0.95)] transition-opacity hover:opacity-80"
        >
          {isPastCover ? 'Scroll Up' : 'Scroll Down'}
        </button>
      )}
    </div>
  );
};
