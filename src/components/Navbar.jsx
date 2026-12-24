import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { Menu, X, Calendar, ArrowUpRight } from 'lucide-react';
import { getClinicLiveStatus } from '../utils/timeUtils';

export default function Navbar({ brand, navigation, booking }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeHref, setActiveHref] = useState(navigation.links?.[0]?.href || '#home');
  const [liveStatus, setLiveStatus] = useState(() => getClinicLiveStatus(booking));

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const update = () => setLiveStatus(getClinicLiveStatus(booking));
    update();
    const timer = setInterval(update, 15000);
    return () => clearInterval(timer);
  }, [booking]);

  // Track active section smoothly as user scrolls
  useEffect(() => {
    const ids = navigation.links
      .map((l) => l.href.replace('#', ''))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveHref(`#${entry.target.id}`);
          }
        }
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0.01 }
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [navigation.links]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-cream/92 backdrop-blur-xl border-b border-charcoal/[0.08] shadow-[0_8px_30px_-12px_rgba(45,51,49,0.08)]'
          : 'bg-cream/80 backdrop-blur-md border-b border-charcoal/[0.04]'
      }`}
    >
      {/* Top Scroll Progress Hairline */}
      <motion.div
        style={{ scaleX: smoothProgress }}
        className="h-[2.5px] origin-left bg-gradient-to-r from-sage via-taupe to-sage"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-[4.75rem] flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <a
            href="#home"
            className="flex items-center gap-3 shrink-0 focus:outline-none group"
            aria-label={brand.name}
          >
            <img
              src={brand.logoNav || brand.logoWordmark}
              alt={brand.name}
              className="h-10 sm:h-11 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.03]"
            />
          </a>

          {/* Centered Glass Pill Navigation */}
          <nav
            className="hidden lg:flex items-center gap-1 p-1.5 rounded-full bg-white/80 border border-charcoal/[0.08] shadow-sm backdrop-blur-md"
            aria-label="Primary"
          >
            {navigation.links.map((link) => {
              const isActive = activeHref === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setActiveHref(link.href)}
                  className={`relative px-4 py-1.5 rounded-full text-sm font-medium transition-colors whitespace-nowrap ${
                    isActive
                      ? 'text-white'
                      : 'text-charcoal/75 hover:text-charcoal'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavPill"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-sage shadow-sm -z-0"
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </a>
              );
            })}
          </nav>

          {/* Right Controls: Live BD Status Pill + CTA */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            {/* Daily Availability Status Pill (Available Today / Unavailable Today) */}
            <div
              className={`hidden sm:inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold border shadow-sm transition-colors ${
                liveStatus.isAvailableToday
                  ? 'bg-sage-tint/90 text-sage-dark border-sage/25'
                  : 'bg-cream-warm text-taupe border-taupe/25'
              }`}
              title={liveStatus.detailLabel}
            >
              <span className="relative flex h-2 w-2">
                {liveStatus.isAvailableToday && (
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sage opacity-75" />
                )}
                <span
                  className={`relative inline-flex rounded-full h-2 w-2 ${
                    liveStatus.isAvailableToday ? 'bg-sage' : 'bg-taupe'
                  }`}
                />
              </span>
              <span>{liveStatus.availabilityLabel}</span>
            </div>

            <motion.a
              href={navigation.ctaHref}
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.98 }}
              className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-charcoal text-white text-sm font-medium hover:bg-sage transition-colors shadow-soft whitespace-nowrap group"
            >
              <Calendar className="w-4 h-4 text-sage-light group-hover:text-white transition-colors" />
              <span>{navigation.ctaLabel}</span>
              <ArrowUpRight className="w-3.5 h-3.5 opacity-75 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </motion.a>

            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center justify-center p-2.5 rounded-xl border border-charcoal/10 bg-white/80 text-charcoal hover:bg-sage-tint transition-colors"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Animated Mobile Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden overflow-hidden border-t border-charcoal/10 bg-cream/95 backdrop-blur-xl"
          >
            <div className="px-4 py-5 space-y-4">
              <div className="flex items-center justify-between px-4 py-2.5 rounded-2xl bg-sage-tint/80 border border-sage/20 text-xs">
                <div className="flex items-center gap-2">
                  <span
                    className={`h-2.5 w-2.5 rounded-full ${
                      liveStatus.isAvailableToday ? 'bg-sage' : 'bg-taupe'
                    }`}
                  />
                  <span className="font-semibold text-charcoal">
                    {liveStatus.availabilityLabel}
                  </span>
                </div>
                <span className="text-charcoal/65">{liveStatus.detailLabel}</span>
              </div>

              <div className="flex flex-col space-y-1">
                {navigation.links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => {
                      setActiveHref(link.href);
                      setMenuOpen(false);
                    }}
                    className={`px-3.5 py-2.5 rounded-xl text-base font-medium transition-colors ${
                      activeHref === link.href
                        ? 'bg-sage text-white'
                        : 'text-charcoal hover:bg-sage-tint/60 hover:text-sage-dark'
                    }`}
                  >
                    {link.label}
                  </a>
                ))}
              </div>

              <a
                href={navigation.ctaHref}
                onClick={() => setMenuOpen(false)}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-charcoal text-white text-sm font-semibold hover:bg-sage transition-colors"
              >
                <Calendar className="w-4 h-4" />
                <span>{navigation.ctaLabel}</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
