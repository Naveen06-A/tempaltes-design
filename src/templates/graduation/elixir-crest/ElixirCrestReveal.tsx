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
import { ElixirCrestChapters } from './ElixirCrestChapters';

interface ElixirCrestRevealProps {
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

const EASE_LAB: [number, number, number, number] = [0.22, 1, 0.36, 1];

const MOLECULE_MOTES = [
  { id: 1, left: '12%', top: '28%', color: '#1AB394', drift: '14px', duration: '6.6s', delay: '0.2s', size: 'h-2 w-2' },
  { id: 2, left: '84%', top: '26%', color: '#7D4CC2', drift: '-14px', duration: '7.4s', delay: '1.1s', size: 'h-2.5 w-2.5' },
  { id: 3, left: '16%', top: '60%', color: '#4ADBC0', drift: '10px', duration: '6.2s', delay: '1.9s', size: 'h-1.5 w-1.5' },
  { id: 4, left: '86%', top: '56%', color: '#9D6AE0', drift: '-12px', duration: '7.8s', delay: '0.7s', size: 'h-2 w-2' },
  { id: 5, left: '22%', top: '78%', color: '#1AB394', drift: '12px', duration: '8.1s', delay: '2.3s', size: 'h-2 w-2' },
];

export const ElixirCrestReveal: React.FC<ElixirCrestRevealProps> = ({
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
    <div className="relative h-[100dvh] w-full overflow-hidden bg-[#EAE7F4]">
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
            aria-label={isMusicPlaying ? 'Mute ceremony music' : 'Play ceremony music'}
            title={content.musicTitle}
            className="pointer-events-auto flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#5B2C8E] bg-[#FAF9FE]/95 text-[#5B2C8E] shadow-[0_6px_18px_rgba(44,24,84,0.22)] backdrop-blur-md transition-transform active:scale-95"
          >
            {isMusicPlaying ? (
              <Volume2 className="h-4 w-4" />
            ) : (
              <VolumeX className="h-4 w-4 opacity-75" />
            )}
          </button>
        )}
      </div>

      {/* SINGLE PERSISTENT ZERO-LAG STAGE + SCROLLABLE PHARM.D. GRADUATION SUITE */}
      <div
        ref={scrollContainerRef}
        data-invitation-scroll
        className={`relative h-[100dvh] w-full overflow-x-hidden overscroll-x-none touch-pan-y bg-[#EAE7F4] ${
          showChapters ? 'overflow-y-auto' : 'overflow-y-hidden'
        }`}
      >
        <section
          aria-label="Elixir Crest Pharm.D. Graduation Cover"
          className="relative h-[100dvh] w-full shrink-0 overflow-hidden bg-[#E5E2F1]"
        >
          {/* LAYER 0: Ambient Crystal Lab Backdrop */}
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
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_38%,rgba(246,244,255,0.45)_0%,rgba(222,216,242,0.72)_68%,rgba(182,172,216,0.88)_100%)]" />
          </div>

          {/* LAYER 1: Pixel-Locked Final Violet & Mint Baroque Crest Frame */}
          <div className="full-screen-feathered-stage absolute inset-y-0 left-1/2 w-full -translate-x-1/2 lg:max-w-[min(100vw,calc(100dvh*0.62))]">
            <img
              src={template.finalBloomFrameUrl}
              alt="Ivory pharmacy graduation crest framed in royal violet and gold with mortar, mortarboard cap, molecular diagrams, and DNA double helix"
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
              aria-label="Tap anywhere to open the Elixir Crest Pharmacy graduation invitation"
              initial={{ opacity: 1 }}
              animate={{ opacity: phase === 'opening' ? 1 : 0 }}
              transition={{ duration: 0.42, ease: EASE_LAB }}
              style={{
                pointerEvents: phase === 'opening' ? 'auto' : 'none',
                willChange: 'opacity',
                transform: 'translateZ(0)',
              }}
              className="full-screen-feathered-stage absolute inset-y-0 left-1/2 z-10 w-full -translate-x-1/2 cursor-pointer lg:max-w-[min(100vw,calc(100dvh*0.62))]"
            >
              <video
                key={`elixir-crest-video-${replayKey}`}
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
                  <span className="font-editorial animate-pulse text-sm font-semibold tracking-[0.26em] text-[#FFFFFF] uppercase drop-shadow-[0_2px_12px_rgba(30,23,48,0.92)]">
                    Tap to Open
                  </span>
                </div>
              )}
            </motion.div>
          )}

          {/* LAYER 3: Luminous Mint & Violet Lab Shimmer + Floating Molecular Motes */}
          {showCoverTypography && (
            <>
              <motion.div
                aria-hidden="true"
                initial={{ opacity: 0.5 }}
                animate={{ opacity: 0 }}
                transition={{ duration: 0.72, ease: EASE_LAB }}
                className="pointer-events-none absolute inset-0 z-15 bg-[radial-gradient(circle_at_50%_40%,rgba(26,179,148,0.28)_0%,rgba(125,76,194,0.16)_46%,transparent_72%)]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-15 overflow-hidden"
              >
                {MOLECULE_MOTES.map((m) => (
                  <span
                    key={m.id}
                    style={
                      {
                        left: m.left,
                        top: m.top,
                        backgroundColor: m.color,
                        boxShadow: `0 0 10px ${m.color}`,
                        '--mote-drift': m.drift,
                        '--mote-duration': m.duration,
                        '--mote-delay': m.delay,
                      } as React.CSSProperties
                    }
                    className={`animate-molecule-mote absolute rounded-full opacity-75 ${m.size}`}
                  />
                ))}
              </div>
            </>
          )}

          {/* LAYER 4: Calibrated Typography Strictly Inside the Clean Ivory Crest Canvas */}
          {showCoverTypography && (
            <div
              data-edit-section="cover"
              className="full-screen-feathered-stage absolute inset-y-0 left-1/2 z-20 w-full -translate-x-1/2 lg:max-w-[min(100vw,calc(100dvh*0.62))]"
            >
              <div className="animate-grad-reveal-in absolute inset-x-[15%] top-[30%] bottom-[22%] flex flex-col items-center justify-between text-center">
                <div className="flex flex-col items-center px-2">
                  <span className="font-ui text-[9.5px] font-bold tracking-[0.28em] text-[#178E77] uppercase">
                    {content.monogram}
                  </span>
                  <p className="font-editorial mt-1 text-[11.5px] leading-[1.3] italic text-[#433560] sm:text-[12.5px]">
                    {content.introStanzaOne}
                  </p>
                  <p className="font-editorial text-[11px] leading-[1.28] italic text-[#5B4D7A] sm:text-[12px]">
                    {content.introStanzaTwo}
                  </p>
                </div>

                <div className="flex flex-col items-center px-2">
                  <h1 className="font-editorial text-[25px] leading-[1.06] font-bold tracking-[0.07em] text-[#1E1730] uppercase sm:text-[30px]">
                    {content.partnerOne}
                  </h1>
                  <p className="font-ui mt-1.5 text-[10px] font-semibold tracking-[0.14em] text-[#5B2C8E] uppercase sm:text-[11px]">
                    {content.partnerTwo}
                  </p>
                </div>

                <div className="w-[82%] space-y-0.5 border-y border-[#5B2C8E]/30 py-1.5">
                  <p className="font-editorial text-[13px] font-semibold text-[#1E1730] sm:text-[14px]">
                    {content.weddingDate}
                  </p>
                  <p className="font-ui text-[9.5px] font-medium text-[#4A3B6A]">
                    {content.weddingTime}
                  </p>
                </div>

                <div className="flex flex-col items-center px-3">
                  <a
                    href={venueMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-editorial text-[12.5px] font-semibold text-[#1E1730] underline decoration-[#1AB394]/70 underline-offset-2 sm:text-[13.5px]"
                  >
                    {content.venueName}
                  </a>
                  <span className="font-ui text-[9.5px] text-[#5B4D7A]">
                    {content.venueLocation}
                  </span>
                </div>
              </div>
            </div>
          )}
        </section>

        {showChapters && (
          <ElixirCrestChapters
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
          aria-label={isPastCover ? 'Scroll back to top' : 'Scroll down to graduation details'}
          className="font-ui fixed right-4 bottom-4 z-20 cursor-pointer text-[11px] font-semibold tracking-[0.2em] text-[#441D70] uppercase drop-shadow-[0_1px_6px_rgba(255,255,255,0.95)] transition-opacity hover:opacity-80"
        >
          {isPastCover ? 'Scroll Up' : 'Scroll Down'}
        </button>
      )}
    </div>
  );
};
