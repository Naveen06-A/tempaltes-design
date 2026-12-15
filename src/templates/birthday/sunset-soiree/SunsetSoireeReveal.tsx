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
import { SunsetSoireeChapters } from './SunsetSoireeChapters';

interface SunsetSoireeRevealProps {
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

const EASE_SOIREE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const SunsetSoireeReveal: React.FC<SunsetSoireeRevealProps> = ({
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
    <div className="relative h-[100dvh] w-full overflow-hidden bg-[#220B1A]">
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
            aria-label={isMusicPlaying ? 'Mute rooftop soirée music' : 'Play rooftop soirée music'}
            title={content.musicTitle}
            className="pointer-events-auto flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#D5A755] bg-[#FFF9ED]/94 text-[#6B1C43] shadow-[0_6px_18px_rgba(34,11,26,0.34)] backdrop-blur-md transition-transform active:scale-95"
          >
            {isMusicPlaying ? (
              <Volume2 className="h-4 w-4" />
            ) : (
              <VolumeX className="h-4 w-4 opacity-75" />
            )}
          </button>
        )}
      </div>

      {/* SINGLE PERSISTENT ZERO-LAG STAGE + SCROLLABLE ROOFTOP SUITE */}
      <div
        ref={scrollContainerRef}
        data-invitation-scroll
        className={`relative h-[100dvh] w-full overflow-x-hidden overscroll-x-none touch-pan-y bg-[#FDF5EC] ${
          showChapters ? 'overflow-y-auto' : 'overflow-y-hidden'
        }`}
      >
        <section
          aria-label="Sunset Soirée Adult Birthday Invitation Cover"
          className="relative h-[100dvh] w-full shrink-0 overflow-hidden bg-[#220B1A]"
        >
          {/* LAYER 0: Desktop Golden-Hour Rooftop Bokeh Backdrop */}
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
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_46%,rgba(226,91,74,0.22)_0%,rgba(60,22,48,0.72)_64%,rgba(24,8,18,0.95)_100%)]" />
          </div>

          {/* LAYER 1: Pixel-Locked Final Plum & Burnished Gold Martini Crest Frame */}
          <div className="full-screen-feathered-stage absolute inset-y-0 left-1/2 w-full -translate-x-1/2 lg:max-w-[min(100vw,calc(100dvh*0.62))]">
            <img
              src={template.finalBloomFrameUrl}
              alt="Ivory cocktail invitation card framed in velvet plum and burnished gold with a martini glass crest and citrus branches"
              loading="eager"
              decoding="sync"
              className="h-full w-full object-cover object-center"
            />
          </div>

          {/* LAYER 2: Pixel-Locked Rooftop Cocktail Opening Video (Zero-Lag Pure Opacity Crossfade) */}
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
              aria-label="Tap anywhere to pour the Sunset Soirée birthday invitation"
              initial={{ opacity: 1 }}
              animate={{ opacity: phase === 'opening' ? 1 : 0 }}
              transition={{ duration: 0.42, ease: EASE_SOIREE }}
              style={{
                pointerEvents: phase === 'opening' ? 'auto' : 'none',
                willChange: 'opacity',
                transform: 'translateZ(0)',
              }}
              className="full-screen-feathered-stage absolute inset-y-0 left-1/2 z-10 w-full -translate-x-1/2 cursor-pointer lg:max-w-[min(100vw,calc(100dvh*0.62))]"
            >
              <video
                key={`sunset-soiree-video-${replayKey}`}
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
                  <span className="font-editorial animate-pulse text-sm font-semibold tracking-[0.26em] text-[#FFF7E2] uppercase drop-shadow-[0_2px_10px_rgba(34,11,26,0.94)]">
                    Tap to Pour &amp; Celebrate
                  </span>
                </div>
              )}
            </motion.div>
          )}

          {/* LAYER 3: Sunset Coral & Champagne Gold Shimmer Veil */}
          {showCoverTypography && (
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0.48 }}
              animate={{ opacity: 0 }}
              transition={{ duration: 0.72, ease: EASE_SOIREE }}
              className="pointer-events-none absolute inset-0 z-15 bg-[radial-gradient(circle_at_50%_46%,rgba(255,214,148,0.5)_0%,rgba(226,91,74,0.16)_52%,transparent_76%)]"
            />
          )}

          {/* Rising Champagne Bubbles Strictly Outside Safe Text Zone */}
          {showCoverTypography && !prefersReducedMotion && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-15 overflow-hidden"
            >
              <span
                className="animate-cocktail-fizz-rise absolute bottom-[22%] left-[12%] h-2 w-2 rounded-full bg-[#FFE29E] shadow-[0_0_10px_rgba(255,226,158,0.9)]"
                style={{ '--fizz-x': '8px', '--fizz-duration': '5.8s' } as React.CSSProperties}
              />
              <span
                className="animate-cocktail-fizz-rise absolute bottom-[28%] right-[12%] h-2 w-2 rounded-full bg-[#F7A48E] shadow-[0_0_10px_rgba(247,164,142,0.85)]"
                style={{ '--fizz-x': '-10px', '--fizz-duration': '6.4s', '--fizz-delay': '1.6s' } as React.CSSProperties}
              />
            </div>
          )}

          {/* LAYER 4: Calibrated Cocktail Menu Parchment Safe-Zone Typography */}
          {showCoverTypography && (
            <div
              data-edit-section="cover"
              className="full-screen-feathered-stage absolute inset-y-0 left-1/2 z-20 w-full -translate-x-1/2 lg:max-w-[min(100vw,calc(100dvh*0.62))]"
            >
              <div className="animate-birthday-pop-in absolute inset-x-[18%] top-[24.5%] bottom-[21.5%] flex flex-col items-center justify-center px-2 text-center">
                <span className="font-ui text-[9.5px] font-bold tracking-[0.28em] text-[#B86832] uppercase">
                  {content.monogram}
                </span>

                <p className="font-ui mt-1.5 text-[9px] leading-tight font-semibold tracking-[0.18em] text-[#6B1C43] uppercase">
                  {content.introStanzaOne}
                </p>

                <p className="font-editorial mt-0.5 text-[12px] italic text-[#704258]">
                  {content.introStanzaTwo}
                </p>

                <h1 className="font-editorial mt-2 text-[38px] leading-[0.94] font-bold tracking-[0.14em] text-[#3C1630] uppercase sm:text-[44px]">
                  {content.partnerOne}
                </h1>

                <span className="font-ui mt-1.5 text-[12.5px] font-bold tracking-[0.3em] text-[#C44536] uppercase">
                  {content.partnerTwo}
                </span>

                <div className="my-2.5 flex items-center gap-2">
                  <span className="h-[1px] w-10 bg-gradient-to-r from-transparent to-[#D5A755]" />
                  <span className="h-1.5 w-1.5 rotate-45 bg-[#D5A755]" />
                  <span className="h-[1px] w-10 bg-gradient-to-l from-transparent to-[#D5A755]" />
                </div>

                <p className="font-editorial text-[14px] font-semibold text-[#3C1630] sm:text-[15px]">
                  {content.weddingDate}
                </p>
                <p className="font-ui mt-0.5 text-[9.5px] font-bold tracking-[0.16em] text-[#8E2849] uppercase">
                  {content.weddingTime}
                </p>

                <a
                  href={venueMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-editorial mt-2 text-[13.5px] font-semibold text-[#3C1630] underline decoration-[#D5A755] underline-offset-2 sm:text-[14.5px]"
                >
                  {content.venueName}
                </a>
                <span className="font-ui text-[9.5px] font-medium text-[#704258]">
                  {content.venueLocation}
                </span>
              </div>
            </div>
          )}
        </section>

        {showChapters && (
          <SunsetSoireeChapters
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
          aria-label={isPastCover ? 'Scroll back to top' : 'Scroll down to cocktail lounge details'}
          className="font-ui fixed right-4 bottom-4 z-20 cursor-pointer text-[11px] font-semibold tracking-[0.2em] text-[#FFF7E2] uppercase drop-shadow-[0_2px_10px_rgba(34,11,26,0.95)] transition-opacity hover:opacity-80"
        >
          {isPastCover ? 'Scroll Up' : 'Scroll Down'}
        </button>
      )}
    </div>
  );
};
