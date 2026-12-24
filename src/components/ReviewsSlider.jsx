import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Star,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  MessageSquarePlus,
  Quote,
  ShieldCheck,
  HeartHandshake,
  Brain,
} from 'lucide-react';

const THEME_ICONS = {
  heart: HeartHandshake,
  brain: Brain,
  shield: ShieldCheck,
};

function normalizeFeaturablePayload(json) {
  const root = json?.widget || json || {};
  const list = root.reviews || json?.reviews || [];
  const mapped = list
    .map((r, idx) => {
      const authorName =
        (typeof r.author === 'object' ? r.author?.name : r.author) ||
        r.reviewer?.displayName ||
        'Google Patient';
      const authorPhoto =
        (typeof r.author === 'object' ? r.author?.avatarUrl || r.author?.photoUrl : '') ||
        r.reviewer?.profilePhotoUrl ||
        r.profilePhotoUrl ||
        '';
      const ratingVal =
        (typeof r.rating === 'object' ? r.rating?.value : r.rating) ||
        r.starRating ||
        5;
      const rawDate = r.publishedAt || r.createTime || r.date;
      const relativeTime =
        r.relativeTime ||
        (rawDate
          ? new Intl.DateTimeFormat('en-US', {
              month: 'short',
              year: 'numeric',
            }).format(new Date(rawDate))
          : 'Google Review');

      return {
        id: r.id || `feat-${idx}`,
        author: authorName,
        authorPhoto,
        rating: Number(ratingVal),
        relativeTime,
        text: r.comment || r.text || '',
      };
    })
    .filter((item) => item.text);

  return {
    rating: Number(
      root.averageRating || json?.averageRating || root.rating || json?.rating || 5.0
    ),
    reviews: mapped,
  };
}

function getInitials(name) {
  return String(name || 'P')
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() || '')
    .join('');
}

export default function ReviewsSlider({ reviewsSection, booking }) {
  const [liveReviews, setLiveReviews] = useState([]);
  const [rating, setRating] = useState(reviewsSection?.rating || 5.0);
  const [isLive, setIsLive] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [cardsPerView, setCardsPerView] = useState(3);

  useEffect(() => {
    const updateView = () => {
      if (window.innerWidth < 768) setCardsPerView(1);
      else if (window.innerWidth < 1024) setCardsPerView(2);
      else setCardsPerView(3);
    };
    updateView();
    window.addEventListener('resize', updateView);
    return () => window.removeEventListener('resize', updateView);
  }, []);

  useEffect(() => {
    let cancelled = false;

    async function loadReviews() {
      const featRaw = reviewsSection?.featurableWidgetUrl?.trim();
      const featApiKey = reviewsSection?.featurableApiKey?.trim();
      if (featRaw) {
        try {
          const url = featRaw.startsWith('http')
            ? featRaw
            : `https://featurable.com/api/v1/widgets/${encodeURIComponent(featRaw)}`;
          const fetchOpts = featApiKey
            ? { headers: { 'X-API-Key': featApiKey } }
            : undefined;
          const res = await fetch(url, fetchOpts);
          if (res.ok) {
            const json = await res.json();
            const parsed = normalizeFeaturablePayload(json);
            if (!cancelled && parsed.reviews.length > 0) {
              setLiveReviews(parsed.reviews);
              setRating(parsed.rating);
              setIsLive(true);
              return;
            }
          }
        } catch {
          // Fall through
        }
      }

      const scriptUrl = booking?.googleScriptUrl?.trim();
      if (scriptUrl) {
        try {
          const qs = new URLSearchParams({ action: 'reviews' });
          if (reviewsSection?.googlePlaceId?.trim()) {
            qs.set('placeId', reviewsSection.googlePlaceId.trim());
          }
          if (reviewsSection?.googlePlaceQuery?.trim()) {
            qs.set('placeQuery', reviewsSection.googlePlaceQuery.trim());
          }
          const res = await fetch(`${scriptUrl}?${qs.toString()}`);
          if (res.ok) {
            const json = await res.json();
            if (!cancelled && json?.ok && Array.isArray(json.reviews) && json.reviews.length > 0) {
              setLiveReviews(json.reviews);
              setRating(Number(json.rating || reviewsSection?.rating || 5.0));
              setIsLive(true);
            }
          }
        } catch {
          // Silent fallback
        }
      }
    }

    loadReviews();
    return () => {
      cancelled = true;
    };
  }, [reviewsSection, booking?.googleScriptUrl]);

  const displayItems = useMemo(() => {
    if (liveReviews.length > 0) return liveReviews;
    return (reviewsSection?.verifiedThemes || []).map((t) => ({
      id: t.id,
      icon: t.icon,
      author: t.tag,
      rating: t.rating || 5,
      relativeTime: t.source,
      text: t.text,
      isTheme: true,
    }));
  }, [liveReviews, reviewsSection?.verifiedThemes]);

  const totalSlides = Math.max(1, Math.ceil(displayItems.length / cardsPerView));

  useEffect(() => {
    setCurrentIndex((prev) => (prev >= totalSlides ? 0 : prev));
  }, [totalSlides]);

  useEffect(() => {
    if (isPaused || totalSlides <= 1) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % totalSlides);
    }, reviewsSection?.autoPlayMs || 5500);
    return () => clearInterval(interval);
  }, [isPaused, totalSlides, reviewsSection?.autoPlayMs]);

  if (!reviewsSection) return null;

  const visibleSlice = displayItems.slice(
    currentIndex * cardsPerView,
    currentIndex * cardsPerView + cardsPerView
  );

  const paddedSlice =
    visibleSlice.length < cardsPerView && displayItems.length >= cardsPerView
      ? [
          ...visibleSlice,
          ...displayItems.slice(0, cardsPerView - visibleSlice.length),
        ]
      : visibleSlice;

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % totalSlides);
  };

  return (
    <section
      id="reviews"
      className="py-20 sm:py-28 bg-cream"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Top Editorial Header + Verified Google Rating Bar (No Static Count) */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl space-y-3"
          >
            <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-sage">
              {reviewsSection.eyebrow}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-charcoal">
              {reviewsSection.title}
            </h2>
            <p className="text-base text-charcoal/70 leading-relaxed">
              {reviewsSection.subtitle}
            </p>
          </motion.div>

          {/* Refined Google Rating Summary Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="p-5 sm:p-6 rounded-3xl bg-white border border-charcoal/[0.08] shadow-elevated flex flex-col sm:flex-row sm:items-center gap-5 shrink-0"
          >
            <div className="space-y-1">
              <div className="flex items-center gap-2.5">
                <span className="font-serif text-3xl font-semibold text-charcoal">
                  {rating.toFixed(1)}
                </span>
                <div className="flex items-center gap-0.5" aria-label="5 out of 5 stars">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
              </div>
              <p className="text-xs font-medium text-charcoal/75 flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-sage shrink-0" />
                <span>{reviewsSection.verifiedSubtitle || 'Verified Google Reviews'}</span>
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5 sm:border-l sm:border-charcoal/10 sm:pl-5">
              <motion.a
                href={reviewsSection.googleMapsListingUrl || reviewsSection.googleProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-sage text-white text-xs font-semibold hover:bg-sage-dark transition-colors shadow-soft"
              >
                <span>{reviewsSection.readAllLabel}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </motion.a>
              <motion.a
                href={reviewsSection.googleMapsListingUrl || reviewsSection.googleProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-sage-tint text-sage-dark text-xs font-semibold hover:bg-sage/15 transition-colors border border-sage/20"
              >
                <MessageSquarePlus className="w-3.5 h-3.5" />
                <span>{reviewsSection.writeReviewLabel}</span>
              </motion.a>
            </div>
          </motion.div>
        </div>

        {/* Review Cards Grid */}
        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${currentIndex}-${cardsPerView}-${isLive}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7"
            >
              {paddedSlice.map((item, idx) => {
                const ThemeIcon = item.icon ? THEME_ICONS[item.icon] : null;
                return (
                  <motion.article
                    key={item.id}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    whileHover={{ y: -5 }}
                    transition={{ duration: 0.4, delay: idx * 0.06 }}
                    className="group relative rounded-[1.75rem] bg-white border border-charcoal/[0.08] p-7 shadow-card hover:shadow-[0_22px_50px_-14px_rgba(94,131,119,0.22)] hover:border-sage/35 transition-all duration-300 flex flex-col justify-between gap-6 overflow-hidden"
                  >
                    {/* Subtle Top Sage Accent Strip on Hover */}
                    <div
                      aria-hidden="true"
                      className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-sage/60 via-taupe/50 to-sage/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    />

                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-0.5">
                          {[...Array(item.rating || 5)].map((_, i) => (
                            <Star
                              key={i}
                              className="w-4 h-4 fill-amber-400 text-amber-400"
                            />
                          ))}
                        </div>
                        <div className="w-8 h-8 rounded-full bg-cream-warm/80 text-taupe flex items-center justify-center">
                          <Quote className="w-4 h-4" />
                        </div>
                      </div>

                      <p className="text-sm sm:text-[0.95rem] text-charcoal/80 leading-[1.7]">
                        “{item.text}”
                      </p>
                    </div>

                    <div className="pt-4 border-t border-charcoal/[0.06] flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        {item.authorPhoto ? (
                          <img
                            src={item.authorPhoto}
                            alt={item.author}
                            className="w-10 h-10 rounded-full object-cover border border-charcoal/10 shrink-0"
                          />
                        ) : ThemeIcon ? (
                          <div className="w-10 h-10 rounded-2xl bg-sage-tint text-sage-dark flex items-center justify-center shrink-0 border border-sage/20 group-hover:bg-sage group-hover:text-white transition-colors">
                            <ThemeIcon className="w-4 h-4" />
                          </div>
                        ) : (
                          <div className="w-10 h-10 rounded-full bg-sage-tint text-sage-dark font-serif font-semibold text-sm flex items-center justify-center shrink-0 border border-sage/20">
                            {getInitials(item.author)}
                          </div>
                        )}
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-charcoal truncate">
                            {item.author}
                          </p>
                          <p className="text-xs text-charcoal/60 truncate">
                            {item.relativeTime}
                          </p>
                        </div>
                      </div>

                      <span className="px-2.5 py-1 rounded-full bg-sage-tint/70 text-[10px] font-semibold uppercase tracking-wider text-sage-dark shrink-0 border border-sage/15">
                        Google
                      </span>
                    </div>
                  </motion.article>
                );
              })}
            </motion.div>
          </AnimatePresence>

          {/* Slider Controls */}
          {totalSlides > 1 && (
            <div className="mt-8 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                {[...Array(totalSlides)].map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setCurrentIndex(idx)}
                    aria-label={`Go to review slide ${idx + 1}`}
                    className={`h-2 rounded-full transition-all ${
                      currentIndex === idx
                        ? 'w-7 bg-sage'
                        : 'w-2 bg-charcoal/20 hover:bg-sage/50'
                    }`}
                  />
                ))}
              </div>

              <div className="flex items-center gap-2.5">
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.94 }}
                  onClick={handlePrev}
                  aria-label="Previous reviews"
                  className="w-10 h-10 rounded-full bg-white border border-charcoal/10 text-charcoal hover:bg-sage hover:text-white hover:border-sage transition-colors flex items-center justify-center shadow-sm"
                >
                  <ChevronLeft className="w-4 h-4" />
                </motion.button>
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.94 }}
                  onClick={handleNext}
                  aria-label="Next reviews"
                  className="w-10 h-10 rounded-full bg-white border border-charcoal/10 text-charcoal hover:bg-sage hover:text-white hover:border-sage transition-colors flex items-center justify-center shadow-sm"
                >
                  <ChevronRight className="w-4 h-4" />
                </motion.button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
