import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, MotionConfig } from 'framer-motion';
import { MessageCircle, ArrowUp } from 'lucide-react';
import { CLINIC_DATA } from './data/data';
import AmbientBackground from './components/AmbientBackground';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CarePillars from './components/CarePillars';
import Services from './components/Services';
import AboutDoctor from './components/AboutDoctor';
import ReviewsSlider from './components/ReviewsSlider';
import Chambers from './components/Chambers';
import BookingSection from './components/BookingSection';
import FaqSection from './components/FaqSection';
import Footer from './components/Footer';

function hexToRgbChannels(hex) {
  if (!hex || typeof hex !== 'string') return null;
  const clean = hex.replace('#', '').trim();
  if (clean.length !== 6) return null;
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  if ([r, g, b].some(Number.isNaN)) return null;
  return `${r} ${g} ${b}`;
}

function upsertMetaTag(attrName, attrValue, content) {
  if (!content) return;
  let tag = document.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attrName, attrValue);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

export default function App() {
  const [preselectedService, setPreselectedService] = useState(
    CLINIC_DATA.booking.defaultService
  );
  const [preselectedChamber, setPreselectedChamber] = useState(
    CLINIC_DATA.chambers.find((c) => c.bookable !== false)?.shortName || ''
  );
  const [showBackToTop, setShowBackToTop] = useState(false);

  // Sync theme palette from centralized data.js
  useEffect(() => {
    const t = CLINIC_DATA.theme;
    if (!t) return;
    const root = document.documentElement;
    const mapping = {
      '--color-primary': t.primary,
      '--color-soft-tint': t.softTint,
      '--color-cream': t.cream,
      '--color-taupe': t.taupe,
      '--color-charcoal': t.charcoal,
    };
    for (const [varName, hex] of Object.entries(mapping)) {
      const rgb = hexToRgbChannels(hex);
      if (rgb) root.style.setProperty(varName, rgb);
    }
  }, []);

  // Dynamic On-Page SEO sync from data.js
  useEffect(() => {
    const seo = CLINIC_DATA.seo;
    if (!seo) return;
    if (seo.title) document.title = seo.title;
    upsertMetaTag('name', 'description', seo.description);
    upsertMetaTag('name', 'keywords', seo.keywords);
    upsertMetaTag('property', 'og:title', seo.title);
    upsertMetaTag('property', 'og:description', seo.description);
    if (seo.canonicalUrl) {
      let canonical = document.querySelector('link[rel="canonical"]');
      if (canonical) canonical.setAttribute('href', seo.canonicalUrl);
    }
  }, []);

  // Optional Meta Pixel loader driven completely by data.js
  useEffect(() => {
    const pixelId = CLINIC_DATA.analytics?.metaPixelId?.trim();
    if (!pixelId || window.fbq) return;

    !(function (f, b, e, v, n, t, s) {
      if (f.fbq) return;
      n = f.fbq = function () {
        n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
      };
      if (!f._fbq) f._fbq = n;
      n.push = n;
      n.loaded = !0;
      n.version = '2.0';
      n.queue = [];
      t = b.createElement(e);
      t.async = !0;
      t.src = v;
      s = b.getElementsByTagName(e)[0];
      s.parentNode.insertBefore(t, s);
    })(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');

    window.fbq('init', pixelId);
    window.fbq('track', 'PageView');
  }, []);

  // Show Back-to-Top circular button after scrolling down
  useEffect(() => {
    const handleScroll = () => setShowBackToTop(window.scrollY > 320);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const floatingWhatsappHref = `https://wa.me/${
    CLINIC_DATA.booking.whatsappNumber
  }?text=${encodeURIComponent(CLINIC_DATA.booking.quickWhatsappGreeting || '')}`;

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-cream text-charcoal overflow-x-clip relative">
        <AmbientBackground enabled={CLINIC_DATA.theme?.enableAmbientMotion !== false} />
        <Navbar
        brand={CLINIC_DATA.brand}
        navigation={CLINIC_DATA.navigation}
        booking={CLINIC_DATA.booking}
      />

      <main className="flex-1 pt-[4.9rem]">
        <Hero hero={CLINIC_DATA.hero} booking={CLINIC_DATA.booking} />

        <CarePillars carePillarsSection={CLINIC_DATA.carePillarsSection} />

        <Services
          servicesSection={CLINIC_DATA.servicesSection}
          onSelectService={(serviceTitle) => setPreselectedService(serviceTitle)}
        />

        <AboutDoctor doctor={CLINIC_DATA.doctor} />

        <ReviewsSlider
          reviewsSection={CLINIC_DATA.reviewsSection}
          booking={CLINIC_DATA.booking}
        />

        <Chambers
          chambersSection={CLINIC_DATA.chambersSection}
          chambers={CLINIC_DATA.chambers}
          onSelectChamber={(chamberName) => setPreselectedChamber(chamberName)}
        />

        <BookingSection
          bookingSection={CLINIC_DATA.bookingSection}
          booking={CLINIC_DATA.booking}
          services={CLINIC_DATA.servicesSection.services}
          chambers={CLINIC_DATA.chambers}
          analytics={CLINIC_DATA.analytics}
          preselectedService={preselectedService}
          preselectedChamber={preselectedChamber}
        />

        <FaqSection faqSection={CLINIC_DATA.faqSection} />
      </main>

      <Footer clinicData={CLINIC_DATA} />

      {/* Floating WhatsApp Serial Button — Bottom-Left Corner */}
      <motion.a
        href={floatingWhatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp Serial Booking"
        initial={{ opacity: 0, y: 20, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ delay: 0.7, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        whileHover={{ y: -3, scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        className="fixed bottom-4 left-4 sm:bottom-6 sm:left-6 z-40 inline-flex items-center gap-2 px-4 py-3 rounded-full bg-sage text-white text-xs sm:text-sm font-semibold shadow-elevated hover:bg-sage-dark transition-colors border border-white/25"
      >
        <MessageCircle className="w-4 h-4 shrink-0" />
        <span>WhatsApp Serial</span>
      </motion.a>

      {/* Floating Back-to-Top Circle Button — Bottom-Right Corner */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            title="Back to top"
            initial={{ opacity: 0, scale: 0.7, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.7, y: 16 }}
            whileHover={{ y: -3, scale: 1.06 }}
            whileTap={{ scale: 0.94 }}
            transition={{ duration: 0.25 }}
            className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 w-12 h-12 rounded-full bg-charcoal text-white flex items-center justify-center shadow-elevated hover:bg-sage transition-colors border border-white/20"
          >
            <ArrowUp className="w-5 h-5" />
          </motion.button>
        )}
      </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
