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
import { GoldenWingsChapters } from './GoldenWingsChapters';

interface GoldenWingsRevealProps {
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

const EASE_FLIGHT: [number, number, number, number] = [0.22, 1, 0.36, 1];

const SKY_SPARKS = [
  { id: 1, left: '14%', top: '26%', color: '#C89632', drift: '16px', duration: '7.2s', delay: '0.2s' },
  { id: 2, left: '84%', top: '28%', color: '#5CA6D9', drift: '-14px', duration: '7.8s', delay: '1.0s' },
  { id: 3, left: '18%', top: '54%', color: '#E2B652', drift: '12px', duration: '6.9s', delay: '1.8s' },
  { id: 4, left: '82%', top: '56%', color: '#7BB8E2', drift: '-12px', duration: '7.5s', delay: '0.6s' },
];

export const GoldenWingsReveal: React.FC<GoldenWingsRevealProps> = ({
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
    <div className="relative h-[100dvh] w-full overflow-hidden bg-[#DAE8F2]">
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
            aria-label={isMusicPlaying ? 'Mute aviation music' : 'Play aviation music'}
            title={content.musicTitle}
            className="pointer-events-auto flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#C89632] bg-[#F7FAFD]/95 text-[#183A63] shadow-[0_6px_18px_rgba(18,38,63,0.22)] backdrop-blur-md transition-transform active:scale-95"
          >
            {isMusicPlaying ? (
              <Volume2 className="h-4 w-4" />
            ) : (
              <VolumeX className="h-4 w-4 opacity-75" />
            )}
          </button>
        )}
      </div>

      {/* SINGLE PERSISTENT ZERO-LAG STAGE + SCROLLABLE AVIATION GRADUATION SUITE */}
      <div
        ref={scrollContainerRef}
        data-invitation-scroll
        className={`relative h-[100dvh] w-full overflow-x-hidden overscroll-x-none touch-pan-y bg-[#DAE8F2] ${
          showChapters ? 'overflow-y-auto' : 'overflow-y-hidden'
        }`}
      >
        <section
          aria-label="Golden Wings Aviation Graduation Cover"
          className="relative h-[100dvh] w-full shrink-0 overflow-hidden bg-[#D4E4F0]"
        >
          {/* LAYER 0: Ambient Horizon Sky Desktop Backdrop */}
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
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_38%,rgba(244,250,255,0.45)_0%,rgba(202,224,240,0.72)_68%,rgba(148,186,216,0.88)_100%)]" />
          </div>

          {/* LAYER 1: Pixel-Locked Final Sky-Blue & Gold Wings Crest Frame */}
          <div className="full-screen-feathered-stage absolute inset-y-0 left-1/2 w-full -translate-x-1/2 lg:max-w-[min(100vw,calc(100dvh*0.62))]">
            <img
              src={template.finalBloomFrameUrl}
              alt="Ivory aviation graduation invitation framed in sky blue and gold with mortarboard cap, golden pilot wings, takeoff jet, and control tower"
              loading="eager"
              decoding="sync"
              className="h-full w-full object-cover object-center"
            />
          </div>

          {/* LAYER 2: Pixel-Locked Opening Video (Zero-Lag Pure Opacity Crossfade) */}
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
              aria-label="Tap anywhere to open the Golden Wings Aviation graduation invitation"
              initial={{ opacity: 1 }}
              animate={{ opacity: phase === 'opening' ? 1 : 0 }}
              transition={{ duration: 0.42, ease: EASE_FLIGHT }}
              style={{
                pointerEvents: phase === 'opening' ? 'auto' : 'none',
                willChange: 'opacity',
                transform: 'translateZ(0)',
              }}
              className="full-screen-feathered-stage absolute inset-y-0 left-1/2 z-10 w-full -translate-x-1/2 cursor-pointer lg:max-w-[min(100vw,calc(100dvh*0.62))]"
            >
              <video
                key={`golden-wings-video-${replayKey}`}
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
                  <span className="font-editorial animate-pulse text-sm font-semibold tracking-[0.26em] text-[#FFFFFF] uppercase drop-shadow-[0_2px_12px_rgba(12,26,46,0.95)]">
                    Tap to Open
                  </span>
                </div>
              )}
            </motion.div>
          )}

          {/* LAYER 3: Sunlit Sky Reveal Flash + Golden Altitude Sparks */}
          {showCoverTypography && (
            <>
              <motion.div
                aria-hidden="true"
                initial={{ opacity: 0.46 }}
                animate={{ opacity: 0 }}
                transition={{ duration: 0.72, ease: EASE_FLIGHT }}
                className="pointer-events-none absolute inset-0 z-15 bg-[radial-gradient(circle_at_50%_38%,rgba(255,244,208,0.58)_0%,rgba(92,166,217,0.18)_48%,transparent_72%)]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-15 overflow-hidden"
              >
                {SKY_SPARKS.map((s) => (
                  <span
                    key={s.id}
                    style={
                      {
                        left: s.left,
                        top: s.top,
                        backgroundColor: s.color,
                        '--mote-drift': s.drift,
                        '--mote-duration': s.duration,
                        '--mote-delay': s.delay,
                      } as React.CSSProperties
                    }
                    className="animate-molecule-mote absolute h-1.5 w-1.5 rounded-full opacity-75"
                  />
                ))}
              </div>
            </>
          )}

          {/* LAYER 4: Calibrated Flight-Plan Typography Between Golden Wings & Takeoff Horizon */}
          {showCoverTypography && (
            <div
              data-edit-section="cover"
              className="full-screen-feathered-stage absolute inset-y-0 left-1/2 z-20 w-full -translate-x-1/2 lg:max-w-[min(100vw,calc(100dvh*0.62))]"
            >
              <div className="animate-grad-reveal-in absolute inset-x-[14%] top-[30%] bottom-[30%] flex flex-col items-center justify-between text-center">
                <div className="flex flex-col items-center px-2">
                  <span className="font-ui text-[9.5px] font-bold tracking-[0.26em] text-[#B58222] uppercase">
                    {content.monogram}
                  </span>
                  <p className="font-editorial mt-1 text-[11.5px] leading-[1.3] italic text-[#304C6D] sm:text-[12.5px]">
                    {content.introStanzaOne}
                  </p>
                  <p className="font-editorial text-[11px] leading-[1.28] italic text-[#476484] sm:text-[12px]">
                    {content.introStanzaTwo}
                  </p>
                </div>

                <div className="flex flex-col items-center px-2">
                  <h1 className="font-editorial text-[24px] leading-[1.06] font-bold tracking-[0.07em] text-[#12263F] uppercase sm:text-[29px]">
                    {content.partnerOne}
                  </h1>
                  <p className="font-ui mt-1.5 text-[10px] font-semibold tracking-[0.13em] text-[#183A63] uppercase sm:text-[11px]">
                    {content.partnerTwo}
                  </p>
                </div>

                <div className="w-[84%] space-y-0.5 border-y border-[#C89632]/40 py-1.5">
                  <p className="font-editorial text-[13px] font-semibold text-[#12263F] sm:text-[14px]">
                    {content.weddingDate}
                  </p>
                  <p className="font-ui text-[9.5px] font-medium text-[#3D5B7C]">
                    {content.weddingTime}
                  </p>
                </div>

                <div className="flex flex-col items-center px-3">
                  <a
                    href={venueMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-editorial text-[12.5px] font-semibold text-[#12263F] underline decoration-[#C89632]/70 underline-offset-2 sm:text-[13.5px]"
                  >
                    {content.venueName}
                  </a>
                  <span className="font-ui text-[9.5px] text-[#476484]">
                    {content.venueLocation}
                  </span>
                </div>
              </div>
            </div>
          )}
        </section>

        {showChapters && (
          <GoldenWingsChapters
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
          aria-label={isPastCover ? 'Scroll back to top' : 'Scroll down to flight itinerary'}
          className="font-ui fixed right-4 bottom-4 z-20 cursor-pointer text-[11px] font-semibold tracking-[0.2em] text-[#12263F] uppercase drop-shadow-[0_1px_6px_rgba(247,250,253,0.95)] transition-opacity hover:opacity-80"
        >
          {isPastCover ? 'Scroll Up' : 'Scroll Down'}
        </button>
      )}
    </div>
  );
};
