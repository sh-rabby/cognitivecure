import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Sparkles,
  ShieldCheck,
  Clock,
  MessageCircle,
  ChevronDown,
  Award,
  Languages,
  Video,
  Stethoscope,
  Banknote,
  Building2,
} from 'lucide-react';

const BADGE_ICONS = {
  shield: ShieldCheck,
  award: Award,
  languages: Languages,
};

const METRIC_ICONS = {
  sparkles: Sparkles,
  clock: Clock,
  video: Video,
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.05 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Hero({ hero, booking }) {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-cream pt-12 pb-20 sm:pt-16 sm:pb-28"
    >
      {/* Subtle Low-Opacity Background Texture & Soft Ambient Radial Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.06] bg-cover bg-center"
        style={{ backgroundImage: `url(${hero.heroBgImage})` }}
      />
      <motion.div
        aria-hidden="true"
        animate={{ scale: [1, 1.06, 1], opacity: [0.75, 0.95, 0.75] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -top-32 -right-20 w-[560px] h-[560px] rounded-full bg-sage-tint blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 -left-24 w-[440px] h-[440px] rounded-full bg-cream-warm/90 blur-3xl"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Editorial Copy */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7 space-y-6"
          >
            <motion.div variants={itemVariants}>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/90 backdrop-blur-sm border border-sage/25 text-sage-dark text-xs sm:text-sm font-medium shadow-sm">
                <Stethoscope className="w-3.5 h-3.5 text-sage shrink-0" />
                <span>{hero.eyebrow}</span>
              </div>
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="font-serif text-4xl sm:text-5xl lg:text-[4rem] font-semibold tracking-tight text-charcoal leading-[1.07]"
            >
              {hero.headline}
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="font-serif italic text-lg sm:text-xl text-taupe leading-relaxed border-l-2 border-taupe/50 pl-4"
            >
              “{hero.subtitle}”
            </motion.p>

            <motion.p
              variants={itemVariants}
              className="text-base sm:text-lg text-charcoal/75 leading-relaxed max-w-2xl"
            >
              {hero.description}
            </motion.p>

            {/* Trust Badges */}
            <motion.div variants={itemVariants} className="pt-1">
              <div className="flex flex-wrap gap-2.5">
                {hero.trustBadges.map((badge) => {
                  const Icon = BADGE_ICONS[badge.icon] || ShieldCheck;
                  return (
                    <span
                      key={badge.label}
                      className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 border border-charcoal/10 text-xs font-medium text-charcoal/85 shadow-sm"
                    >
                      <Icon className="w-3.5 h-3.5 text-sage" />
                      <span>{badge.label}</span>
                    </span>
                  );
                })}
              </div>
            </motion.div>

            {/* Magnetic CTAs */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap items-center gap-3.5 pt-2"
            >
              <motion.a
                href={hero.primaryCta.href}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-sage text-white font-semibold text-sm sm:text-base hover:bg-sage-dark transition-colors shadow-elevated group"
              >
                <span>{hero.primaryCta.label}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </motion.a>

              {hero.secondaryCta && (
                <motion.a
                  href={hero.secondaryCta.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white text-sage-dark border border-sage/30 font-semibold text-sm sm:text-base hover:bg-sage-tint/70 transition-colors shadow-sm"
                >
                  <MessageCircle className="w-4 h-4 text-sage" />
                  <span>{hero.secondaryCta.label}</span>
                </motion.a>
              )}

              {hero.tertiaryCta && (
                <a
                  href={hero.tertiaryCta.href}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-charcoal/75 hover:text-sage-dark transition-colors"
                >
                  <span>{hero.tertiaryCta.label}</span>
                  <ChevronDown className="w-4 h-4" />
                </a>
              )}
            </motion.div>

            {/* Editorial Key Metrics Bar */}
            {hero.quickMetrics && (
              <motion.div
                variants={itemVariants}
                className="grid grid-cols-3 gap-4 pt-6 mt-4 border-t border-charcoal/10 max-w-xl"
              >
                {hero.quickMetrics.map((metric) => {
                  const Icon = METRIC_ICONS[metric.icon] || Sparkles;
                  return (
                    <div
                      key={metric.label}
                      className="flex items-start gap-2.5 sm:gap-3"
                    >
                      <div className="w-9 h-9 rounded-xl bg-white text-sage flex items-center justify-center shrink-0 mt-0.5 border border-charcoal/10 shadow-sm">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="font-serif text-lg sm:text-2xl font-semibold text-charcoal leading-none">
                          {metric.value}
                        </p>
                        <p className="text-[11px] sm:text-xs text-charcoal/65 leading-snug mt-1">
                          {metric.label}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </motion.div>
            )}
          </motion.div>

          {/* Right: Clean Doctor Card */}
          <motion.div
            initial={{ opacity: 0, y: 26, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <motion.div
              whileHover={{ y: -4 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
              className="relative mx-auto max-w-md lg:max-w-none rounded-[2rem] overflow-hidden bg-white shadow-[0_28px_70px_-18px_rgba(45,51,49,0.18)] border border-charcoal/[0.06]"
            >
              <div className="relative aspect-[4/4.4] overflow-hidden bg-cream-warm">
                <img
                  src={hero.featuredImage}
                  alt={`${hero.featuredCaption} — ${hero.featuredRole}`}
                  className="w-full h-full object-cover object-top transition-transform duration-700 hover:scale-[1.02]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-charcoal/35 via-transparent to-transparent" />

                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-2 px-4 py-2.5 rounded-2xl bg-white/85 backdrop-blur-md border border-white/60 shadow-sm">
                  <span className="inline-flex items-center gap-2 text-xs font-semibold text-charcoal">
                    <Building2 className="w-3.5 h-3.5 text-sage shrink-0" />
                    <span className="truncate">{hero.featuredAffiliation}</span>
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-sage text-white text-[10px] font-semibold uppercase tracking-wider shrink-0">
                    NIMH
                  </span>
                </div>
              </div>

              <div className="p-6 bg-white space-y-3">
                <div>
                  <h2 className="font-serif text-2xl font-semibold text-charcoal">
                    {hero.featuredCaption}
                  </h2>
                  {hero.featuredRole && (
                    <p className="text-xs sm:text-sm font-medium text-sage-dark mt-0.5">
                      {hero.featuredRole}
                    </p>
                  )}
                </div>

                {hero.feeHighlight && (
                  <div className="pt-3 border-t border-charcoal/[0.06]">
                    <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-sage-tint/85 border border-sage/20 text-xs font-medium text-sage-dark w-full">
                      <Banknote className="w-4 h-4 text-sage shrink-0" />
                      <span>{hero.feeHighlight}</span>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
