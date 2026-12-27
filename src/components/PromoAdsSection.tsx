import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Pause,
  Play,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { PROMO_ADS, PromoAd } from '../data/promoAds';
import { RoutePath } from '../types';
import { resolveAssetUrl } from './FoodImage';

interface PromoAdsProps {
  onNavigate: (path: RoutePath) => void;
}

function enforceSilent(video: HTMLVideoElement | null) {
  if (!video) return;
  video.muted = true;
  video.defaultMuted = true;
  video.volume = 0;
}

function safePlay(video: HTMLVideoElement | null) {
  if (!video) return;
  enforceSilent(video);
  const attempt = video.play();
  if (attempt !== undefined) {
    attempt.catch(() => {
      // Ignore transient AbortError / buffering rejections so autoplay state never breaks
    });
  }
}

interface HeroVideoBackgroundProps {
  activeIndex: number;
  isPlaying: boolean;
  onIndexChange: (index: number) => void;
  onPlayingChange: (playing: boolean) => void;
}

/**
 * Full-bleed silent background video reel playing directly behind the Home Hero content.
 * Runs continuously in exact sequence: Restaurant -> Pizza -> remaining ads -> loops forever.
 */
export function HeroVideoBackground({
  activeIndex,
  isPlaying,
  onIndexChange,
}: HeroVideoBackgroundProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const isPlayingRef = useRef(isPlaying);
  isPlayingRef.current = isPlaying;

  const activeAd = PROMO_ADS[activeIndex];
  const nextAd = PROMO_ADS[(activeIndex + 1) % PROMO_ADS.length];

  // Keep video element synced with user's explicit play/pause choice
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    enforceSilent(video);
    if (isPlaying) {
      safePlay(video);
    } else {
      video.pause();
    }
  }, [isPlaying, activeIndex]);

  // Preload the next video cleanly in the background so transitions never stall or flash black
  useEffect(() => {
    const preloader = document.createElement('video');
    preloader.preload = 'auto';
    preloader.muted = true;
    preloader.src = resolveAssetUrl(nextAd.videoSrc);
    preloader.load();
  }, [nextAd.videoSrc]);

  const advanceNext = () => {
    onIndexChange((activeIndex + 1) % PROMO_ADS.length);
  };

  return (
    <div aria-hidden="true" className="absolute inset-0 overflow-hidden bg-[#101010]">
      <video
        ref={videoRef}
        src={resolveAssetUrl(activeAd.videoSrc)}
        poster={resolveAssetUrl(activeAd.posterSrc)}
        muted
        autoPlay
        playsInline
        preload="auto"
        onLoadedData={(e) => {
          enforceSilent(e.currentTarget);
          if (isPlayingRef.current) safePlay(e.currentTarget);
        }}
        onCanPlay={(e) => {
          enforceSilent(e.currentTarget);
          if (isPlayingRef.current && e.currentTarget.paused) {
            safePlay(e.currentTarget);
          }
        }}
        onVolumeChange={(e) => enforceSilent(e.currentTarget)}
        onEnded={advanceNext}
        onError={advanceNext}
        className="w-full h-full object-cover brightness-105 contrast-105"
      />

      {/* Light, cinematic scrim: keeps headline crisp while keeping the video vivid & clear */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(16,16,16,0.45) 0%, rgba(16,16,16,0.22) 45%, rgba(16,16,16,0.68) 100%)',
        }}
      />
    </div>
  );
}

interface HeroReelControlsProps {
  activeIndex: number;
  isPlaying: boolean;
  onPrev: () => void;
  onNext: () => void;
  onSelect: (index: number) => void;
  onTogglePlay: () => void;
}

/**
 * Compact minimal inline reel switcher placed cleanly at the bottom of the Hero.
 */
export function HeroReelControls({
  activeIndex,
  isPlaying,
  onPrev,
  onNext,
  onSelect,
  onTogglePlay,
}: HeroReelControlsProps) {
  const activeAd = PROMO_ADS[activeIndex];

  return (
    <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 pt-4 text-xs text-[#D9CBBF]">
      <div className="flex items-center gap-1.5">
        <button
          type="button"
          onClick={onPrev}
          aria-label="Previous background video"
          className="w-7 h-7 rounded-md bg-[#101010]/70 border border-white/20 hover:border-[#FFCB45] text-[#FFFFFF] flex items-center justify-center transition-colors cursor-pointer"
        >
          <ChevronLeft className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={onTogglePlay}
          aria-label={isPlaying ? 'Pause background video' : 'Play background video'}
          className="w-7 h-7 rounded-md bg-[#101010]/70 border border-white/20 hover:border-[#FF5A1F] text-[#FFFFFF] flex items-center justify-center transition-colors cursor-pointer"
        >
          {isPlaying ? (
            <Pause className="w-3 h-3" aria-hidden="true" />
          ) : (
            <Play className="w-3 h-3 ml-0.5" aria-hidden="true" />
          )}
        </button>
        <button
          type="button"
          onClick={onNext}
          aria-label="Next background video"
          className="w-7 h-7 rounded-md bg-[#101010]/70 border border-white/20 hover:border-[#FFCB45] text-[#FFFFFF] flex items-center justify-center transition-colors cursor-pointer"
        >
          <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
        {PROMO_ADS.map((ad, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={ad.id}
              type="button"
              onClick={() => onSelect(idx)}
              className={`font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                isActive
                  ? 'text-[#FFCB45] underline underline-offset-4 decoration-[#FF5A1F] decoration-2'
                  : 'text-[#D9CBBF]/80 hover:text-[#FFFFFF]'
              }`}
              aria-current={isActive ? 'true' : undefined}
            >
              {idx + 1}. {ad.shortLabel}
            </button>
          );
        })}
      </div>

      <span className="sr-only">Now playing: {activeAd.title} (muted)</span>
    </div>
  );
}

interface GalleryCardProps {
  ad: PromoAd;
  index: number;
  onExpand: (ad: PromoAd) => void;
  onNavigate: (path: RoutePath) => void;
}

function AdGalleryCard({ ad, index, onExpand, onNavigate }: GalleryCardProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [userPaused, setUserPaused] = useState(false);

  // Auto-start muted and keep looping smoothly without stopping on scroll
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    enforceSilent(video);
    if (!userPaused) {
      safePlay(video);
    }
  }, [userPaused]);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    enforceSilent(video);
    if (video.paused) {
      setUserPaused(false);
      safePlay(video);
    } else {
      setUserPaused(true);
      video.pause();
    }
  };

  return (
    <article className="group rounded-2xl overflow-hidden bg-[#191919] border border-white/10 hover:border-[#FF5A1F]/40 transition-colors flex flex-col">
      <div className="relative aspect-video bg-[#0B0B0B] overflow-hidden">
        <video
          ref={videoRef}
          src={resolveAssetUrl(ad.videoSrc)}
          poster={resolveAssetUrl(ad.posterSrc)}
          muted
          autoPlay
          loop
          playsInline
          preload="auto"
          onCanPlay={(e) => {
            enforceSilent(e.currentTarget);
            if (!userPaused && e.currentTarget.paused) {
              safePlay(e.currentTarget);
            }
          }}
          onVolumeChange={(e) => enforceSilent(e.currentTarget)}
          onClick={togglePlay}
          className="w-full h-full object-cover cursor-pointer transition-transform duration-500 group-hover:scale-[1.02]"
          aria-label={ad.title}
        />

        <div className="absolute top-2.5 right-2.5 flex items-center gap-1.5 opacity-90 group-hover:opacity-100 transition-opacity">
          <button
            type="button"
            onClick={togglePlay}
            aria-label={userPaused ? `Play ${ad.title}` : `Pause ${ad.title}`}
            className="w-8 h-8 rounded-lg bg-[#101010]/80 border border-white/15 hover:border-[#FF5A1F] text-[#FFFFFF] flex items-center justify-center transition-colors cursor-pointer"
          >
            {userPaused ? (
              <Play className="w-3.5 h-3.5 ml-0.5" aria-hidden="true" />
            ) : (
              <Pause className="w-3.5 h-3.5" aria-hidden="true" />
            )}
          </button>
          <button
            type="button"
            onClick={() => onExpand(ad)}
            aria-label={`Expand ${ad.title}`}
            className="w-8 h-8 rounded-lg bg-[#101010]/80 border border-white/15 hover:border-[#FFCB45] text-[#FFFFFF] flex items-center justify-center transition-colors cursor-pointer"
          >
            <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="p-4 flex flex-col flex-1 justify-between gap-3">
        <div className="space-y-1">
          <p className="text-[11px] font-semibold text-[#FF5A1F] tracking-[0.16em]">
            {String(index + 1).padStart(2, '0')} · {ad.category}
          </p>
          <h3 className="font-display text-lg font-extrabold text-[#FFFFFF] leading-snug">
            {ad.title}
          </h3>
          <p className="text-xs sm:text-sm text-[#D9CBBF]/85 leading-relaxed">
            {ad.caption}
          </p>
        </div>

        <button
          type="button"
          onClick={() => onNavigate(ad.targetRoute)}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#FFCB45] hover:text-[#FFFFFF] transition-colors cursor-pointer self-start whitespace-nowrap"
        >
          <span>View {ad.category}</span>
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}

/**
 * Separate Ads Showcase Section lower down on the Home page in the exact sequence:
 * 1. Restaurant -> 2. Pizza -> 3..7. Rest.
 */
export function AllAdsGallery({ onNavigate }: PromoAdsProps) {
  const [expandedAd, setExpandedAd] = useState<PromoAd | null>(null);
  const featureFilm = PROMO_ADS[0];
  const mainFoodAds = PROMO_ADS.slice(1, 7);
  const warmDesserts = PROMO_ADS.slice(7, 11);
  const sweetTreats = PROMO_ADS.slice(11);
  const heroVideoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    safePlay(heroVideoRef.current);
  }, []);

  useEffect(() => {
    if (!expandedAd) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setExpandedAd(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [expandedAd]);

  return (
    <motion.section
      id="promo-ads"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className="py-16 lg:py-24 bg-[#101010] border-b border-white/10"
      aria-label="All TFC promotional ads"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-[#FF5A1F] tracking-[0.18em] mb-1.5">
              Watch all ads individually
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#FFFFFF]">
              TFC Ad Gallery
            </h2>
          </div>

          <p className="text-sm text-[#D9CBBF]/80">
            Restaurant first, Pizza second, then every signature favorite — muted & non-stop.
          </p>
        </div>

        {/* 01. Featured wide card for the TFC Restaurant commercial */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center rounded-2xl overflow-hidden bg-[#191919] border border-white/10 p-4 sm:p-5">
          <div className="lg:col-span-7 relative aspect-video rounded-xl overflow-hidden bg-[#0B0B0B]">
            <video
              ref={heroVideoRef}
              src={resolveAssetUrl(featureFilm.videoSrc)}
              poster={resolveAssetUrl(featureFilm.posterSrc)}
              muted
              autoPlay
              loop
              playsInline
              preload="auto"
              onCanPlay={(e) => {
                enforceSilent(e.currentTarget);
                if (e.currentTarget.paused) safePlay(e.currentTarget);
              }}
              onVolumeChange={(e) => enforceSilent(e.currentTarget)}
              onClick={() => setExpandedAd(featureFilm)}
              className="w-full h-full object-cover cursor-pointer"
              aria-label={featureFilm.title}
            />
            <button
              type="button"
              onClick={() => setExpandedAd(featureFilm)}
              aria-label={`Expand ${featureFilm.title}`}
              className="absolute top-3 right-3 w-8 h-8 rounded-lg bg-[#101010]/80 border border-white/15 hover:border-[#FFCB45] text-[#FFFFFF] flex items-center justify-center transition-colors cursor-pointer"
            >
              <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>

          <div className="lg:col-span-5 space-y-4 px-1 lg:px-3">
            <p className="text-xs font-semibold text-[#FF5A1F] tracking-[0.18em]">
              01 · {featureFilm.category}
            </p>
            <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#FFFFFF] leading-tight">
              {featureFilm.title}
            </h3>
            <p className="text-sm sm:text-base text-[#D9CBBF] leading-relaxed">
              {featureFilm.caption}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onNavigate('/menu')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#FF5A1F] hover:bg-[#E84A10] text-[#101010] font-extrabold text-sm transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Order Menu</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setExpandedAd(featureFilm)}
                className="px-5 py-3 rounded-lg border border-white/20 hover:border-[#FFCB45] text-[#FFFFFF] font-semibold text-sm transition-colors cursor-pointer whitespace-nowrap"
              >
                Watch Fullscreen
              </button>
            </div>
          </div>
        </div>

        {/* 02..07. Balanced 3x2 grid for Pizza, Burger, Shawarma, Fries & Shakes */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {mainFoodAds.map((ad, idx) => (
            <AdGalleryCard
              key={ad.id}
              ad={ad}
              index={idx + 1}
              onExpand={setExpandedAd}
              onNavigate={onNavigate}
            />
          ))}
        </div>

        {/* 08..11. Balanced 4x1 row (2x2 on tablet) for Desserts & Pastry */}
        <div className="space-y-4 pt-2">
          <p className="text-xs font-semibold text-[#FFCB45] tracking-[0.18em]">
            Desserts & Pastry
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {warmDesserts.map((ad, idx) => (
              <AdGalleryCard
                key={ad.id}
                ad={ad}
                index={idx + 7}
                onExpand={setExpandedAd}
                onNavigate={onNavigate}
              />
            ))}
          </div>
        </div>

        {/* 12..15. Balanced 4x1 row (2x2 on tablet) for Bakery & Ice Cream */}
        <div className="space-y-4 pt-2">
          <p className="text-xs font-semibold text-[#FFCB45] tracking-[0.18em]">
            Bakery & Ice Cream
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {sweetTreats.map((ad, idx) => (
              <AdGalleryCard
                key={ad.id}
                ad={ad}
                index={idx + 11}
                onExpand={setExpandedAd}
                onNavigate={onNavigate}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Silent Lightbox Modal */}
      <AnimatePresence>
        {expandedAd && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setExpandedAd(null)}
            role="dialog"
            aria-modal="true"
            aria-label={expandedAd.title}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl rounded-2xl overflow-hidden bg-[#191919] border border-white/15 shadow-2xl"
            >
              <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/10">
                <div>
                  <p className="text-[11px] font-semibold text-[#FF5A1F] tracking-[0.16em]">
                    {expandedAd.category}
                  </p>
                  <h3 className="font-display text-lg font-extrabold text-[#FFFFFF]">
                    {expandedAd.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setExpandedAd(null)}
                  aria-label="Close video preview"
                  className="w-9 h-9 rounded-lg bg-[#101010] border border-white/15 hover:border-[#FF5A1F] text-[#FFFFFF] flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              <div className="aspect-video bg-[#0B0B0B]">
                <video
                  src={resolveAssetUrl(expandedAd.videoSrc)}
                  poster={resolveAssetUrl(expandedAd.posterSrc)}
                  muted
                  autoPlay
                  loop
                  playsInline
                  onVolumeChange={(e) => enforceSilent(e.currentTarget)}
                  className="w-full h-full object-cover"
                  aria-label={expandedAd.title}
                />
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-5 py-4">
                <p className="text-sm text-[#D9CBBF]">{expandedAd.caption}</p>
                <button
                  type="button"
                  onClick={() => {
                    const route = expandedAd.targetRoute;
                    setExpandedAd(null);
                    onNavigate(route);
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#FF5A1F] hover:bg-[#E84A10] text-[#101010] font-extrabold text-sm transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>Explore {expandedAd.category}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
}
