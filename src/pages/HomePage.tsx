import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';
import React, { useMemo, useState } from 'react';
import { DishModal } from '../components/DishModal';
import {
  AllAdsGallery,
  HeroReelControls,
  HeroVideoBackground,
} from '../components/PromoAdsSection';
import { ProductCard } from '../components/ProductCard';
import { useCart } from '../context/CartContext';
import { CATEGORIES, MENU_ITEMS, SPECIAL_OFFERS } from '../data/menuData';
import { PROMO_ADS } from '../data/promoAds';
import { MenuCategory, MenuItem, RoutePath } from '../types';

interface HomePageProps {
  onNavigate: (path: RoutePath) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const { addToCart, setSelectedMenuCategory } = useCart();
  const [quickViewItem, setQuickViewItem] = useState<MenuItem | null>(null);
  const [heroAdIndex, setHeroAdIndex] = useState(0);
  const [heroVideoPlaying, setHeroVideoPlaying] = useState(true);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterStatus, setNewsletterStatus] = useState<'idle' | 'error' | 'success'>('idle');

  const topBestsellers = useMemo(
    () => MENU_ITEMS.filter((item) => item.badge === 'Bestseller').slice(0, 3),
    []
  );

  const spotlightBurger = MENU_ITEMS.find((item) => item.id === 'double-smash-burger')!;
  const featuredOffer = SPECIAL_OFFERS[1];

  const handleCategoryExplore = (category: MenuCategory) => {
    setSelectedMenuCategory(category);
    onNavigate('/menu');
  };

  const handleHeroOrderNow = () => {
    addToCart(
      {
        id: spotlightBurger.id,
        name: spotlightBurger.name,
        price: spotlightBurger.price,
        image: spotlightBurger.image,
        category: spotlightBurger.category,
      },
      true
    );
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newsletterEmail.trim())) {
      setNewsletterStatus('error');
      return;
    }
    setNewsletterStatus('success');
    setNewsletterEmail('');
  };

  return (
    <div className="bg-[#101010] text-[#FFF4E8]">
      {/* 1. FULL-BLEED SILENT VIDEO HERO — Restaurant first, Pizza second, then all ads */}
      <section className="relative overflow-hidden bg-[#101010] border-b border-white/10 min-h-[calc(100svh-4rem)] flex items-center">
        <HeroVideoBackground
          activeIndex={heroAdIndex}
          isPlaying={heroVideoPlaying}
          onIndexChange={setHeroAdIndex}
          onPlayingChange={setHeroVideoPlaying}
        />

        <div className="relative z-10 w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 text-center">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-7"
          >
            <p className="text-sm sm:text-base font-bold tracking-[0.2em] text-[#FFCB45] drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)]">
              Where every bite becomes an experience.
            </p>

            <h1
              className="font-display font-extrabold tracking-tight text-[#FFFFFF] leading-[0.98] text-balance mx-auto drop-shadow-[0_6px_26px_rgba(0,0,0,0.85)]"
              style={{ fontSize: 'clamp(3rem, 7.2vw, 6.25rem)' }}
            >
              Big cravings.{' '}
              <span className="text-[#FF5A1F]">Bigger flavors.</span>
            </h1>

            <p className="text-lg sm:text-2xl text-[#FFF4E8] max-w-2xl mx-auto leading-relaxed drop-shadow-[0_3px_14px_rgba(0,0,0,0.9)]">
              Freshly crafted smash burgers, sourdough pizzas, and crisp buttermilk
              chicken delivered hot to your door.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 pt-3">
              <button
                type="button"
                onClick={() => {
                  setSelectedMenuCategory('All');
                  onNavigate('/menu');
                }}
                className="inline-flex items-center gap-2.5 px-8 py-4 rounded-lg bg-[#FF5A1F] hover:bg-[#E84A10] text-[#101010] font-extrabold text-base tracking-wide transition-colors cursor-pointer whitespace-nowrap shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFCB45]"
              >
                <span>Explore Menu</span>
                <ArrowRight className="w-5 h-5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={handleHeroOrderNow}
                className="inline-flex items-center gap-2 px-8 py-4 rounded-lg bg-[#101010]/65 backdrop-blur-xs border border-white/30 hover:border-[#FFCB45] text-[#FFFFFF] font-bold text-base tracking-wide transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFCB45]"
              >
                <span>Order Now</span>
              </button>
            </div>

            {/* Clean unboxed proof row */}
            <div className="pt-8 mt-8 border-t border-white/15 flex flex-wrap items-center justify-center gap-x-10 gap-y-4 text-sm sm:text-base text-[#FFF4E8]">
              <span className="inline-flex items-baseline gap-2">
                <strong className="font-mono tabular-nums text-xl sm:text-2xl font-extrabold text-[#FFFFFF]">
                  30
                </strong>
                <span>signature dishes</span>
              </span>
              <span aria-hidden="true" className="hidden sm:inline text-white/30">
                /
              </span>
              <span className="inline-flex items-baseline gap-2">
                <strong className="font-mono tabular-nums text-xl sm:text-2xl font-extrabold text-[#FFCB45]">
                  4.9
                </strong>
                <span>guest rating</span>
              </span>
              <span aria-hidden="true" className="hidden sm:inline text-white/30">
                /
              </span>
              <span className="inline-flex items-baseline gap-2">
                <strong className="font-mono tabular-nums text-xl sm:text-2xl font-extrabold text-[#FFFFFF]">
                  28 min
                </strong>
                <span>avg. dispatch</span>
              </span>
            </div>

            {/* Lightweight category jump links */}
            <nav
              aria-label="Menu categories"
              className="pt-1 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-[#FFF4E8]/90"
            >
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.name}
                  type="button"
                  onClick={() => handleCategoryExplore(cat.name)}
                  className="hover:text-[#FF5A1F] transition-colors cursor-pointer whitespace-nowrap"
                >
                  {cat.name}
                </button>
              ))}
            </nav>

            {/* Minimal reel switcher showing sequence: 1. Restaurant, 2. Pizza, 3..7 Rest */}
            <HeroReelControls
              activeIndex={heroAdIndex}
              isPlaying={heroVideoPlaying}
              onPrev={() =>
                setHeroAdIndex((prev) => (prev - 1 + PROMO_ADS.length) % PROMO_ADS.length)
              }
              onNext={() => setHeroAdIndex((prev) => (prev + 1) % PROMO_ADS.length)}
              onSelect={(idx) => {
                setHeroAdIndex(idx);
                setHeroVideoPlaying(true);
              }}
              onTogglePlay={() => setHeroVideoPlaying((prev) => !prev)}
            />
          </motion.div>
        </div>
      </section>

      {/* 2. TOP 3 BEST SELLERS */}
      <motion.section
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="py-16 lg:py-24 bg-[#101010] border-b border-white/10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold text-[#FF5A1F] tracking-[0.18em] mb-1.5">
                Featured favorites
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#FFFFFF]">
                Most ordered dishes
              </h2>
            </div>

            <button
              type="button"
              onClick={() => {
                setSelectedMenuCategory('All');
                onNavigate('/menu');
              }}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#FFCB45] hover:text-[#FFFFFF] transition-colors cursor-pointer whitespace-nowrap self-start sm:self-auto"
            >
              <span>View all 30 items</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {topBestsellers.map((item) => (
              <ProductCard
                key={item.id}
                item={item}
                onQuickView={setQuickViewItem}
              />
            ))}
          </div>
        </div>
      </motion.section>

      {/* 3. SEPARATE TFC AD GALLERY — all 7 unique edited silent ads individually */}
      <AllAdsGallery onNavigate={onNavigate} />

      {/* 4. SLIM DEAL STRIP & QUIET NEWSLETTER */}
      <section className="py-16 lg:py-20 bg-[#101010]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          {/* Clean inline offer strip */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-14 border-b border-white/10">
            <div className="space-y-2 max-w-xl">
              <p className="text-xs font-semibold text-[#FF5A1F] tracking-[0.18em]">
                {featuredOffer.tag} · Save {featuredOffer.savingsPercent}%
              </p>
              <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-[#FFFFFF]">
                {featuredOffer.title}
              </h2>
              <p className="text-sm sm:text-base text-[#D9CBBF]">
                {featuredOffer.subtitle}. Rs.{' '}
                <span className="font-mono tabular-nums font-bold text-[#FFCB45]">
                  {featuredOffer.offerPrice.toLocaleString()}
                </span>
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() =>
                  addToCart(
                    {
                      id: featuredOffer.id,
                      name: featuredOffer.title,
                      price: featuredOffer.offerPrice,
                      image: featuredOffer.image,
                      category: featuredOffer.tag,
                    },
                    true
                  )
                }
                className="px-6 py-3.5 rounded-lg bg-[#FF5A1F] hover:bg-[#E84A10] text-[#101010] font-extrabold text-sm transition-colors cursor-pointer whitespace-nowrap"
              >
                Add Feast Deal
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/offers')}
                className="px-6 py-3.5 rounded-lg border border-white/20 hover:border-[#FFCB45] text-[#FFFFFF] font-semibold text-sm transition-colors cursor-pointer whitespace-nowrap"
              >
                All Offers
              </button>
            </div>
          </div>

          {/* Simple newsletter row */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-1">
              <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#FFFFFF]">
                Get new menu drops & offers
              </h2>
              <p className="text-sm text-[#D9CBBF]/80">
                Early access to BOGO deals and seasonal releases.
              </p>
            </div>

            <div className="w-full md:w-auto md:min-w-[360px]">
              <form onSubmit={handleNewsletterSubmit} className="flex gap-2.5">
                <label htmlFor="newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  value={newsletterEmail}
                  onChange={(e) => {
                    setNewsletterEmail(e.target.value);
                    if (newsletterStatus !== 'idle') setNewsletterStatus('idle');
                  }}
                  placeholder="you@example.com"
                  className="flex-1 px-4 py-3 rounded-lg bg-[#191919] border border-white/15 text-sm text-[#FFFFFF] placeholder:text-[#D9CBBF]/45 focus:outline-none focus:border-[#FF5A1F]"
                />
                <button
                  type="submit"
                  className="px-5 py-3 rounded-lg bg-[#FF5A1F] hover:bg-[#E84A10] text-[#101010] font-bold text-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Subscribe
                </button>
              </form>

              {newsletterStatus === 'error' && (
                <p className="mt-2 text-xs text-[#FF5A1F]">
                  Please enter a valid email address.
                </p>
              )}
              {newsletterStatus === 'success' && (
                <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-[#FFCB45]">
                  <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                  Subscribed! Watch your inbox for our next offer.
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      <DishModal item={quickViewItem} onClose={() => setQuickViewItem(null)} />
    </div>
  );
}
