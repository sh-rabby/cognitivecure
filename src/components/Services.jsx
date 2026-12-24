import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Search,
  X,
  LayoutGrid,
  Sun,
  Puzzle,
  HeartHandshake,
  Moon,
  ShieldCheck,
  CloudSun,
  HeartPulse,
  Flame,
  Activity,
  LifeBuoy,
  Sparkles,
  Target,
  Brain,
  MessageSquareHeart,
  Compass,
  Users,
  ChevronDown,
} from 'lucide-react';

const CATEGORY_ICONS = {
  grid: LayoutGrid,
  sun: Sun,
  puzzle: Puzzle,
  heart: HeartHandshake,
};

const SERVICE_ICONS = {
  moon: Moon,
  shield: ShieldCheck,
  cloudSun: CloudSun,
  heartPulse: HeartPulse,
  flame: Flame,
  activity: Activity,
  lifeBuoy: LifeBuoy,
  sparkles: Sparkles,
  puzzle: Puzzle,
  target: Target,
  brain: Brain,
  messageHeart: MessageSquareHeart,
  compass: Compass,
  users: Users,
};

export default function Services({ servicesSection, onSelectService }) {
  const [activeCategory, setActiveCategory] = useState(
    servicesSection.categories?.[0]?.label || 'All'
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedCards, setExpandedCards] = useState({});

  const filteredServices = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return servicesSection.services.filter((s) => {
      const matchesCat = activeCategory === 'All' || s.category === activeCategory;
      const matchesQuery =
        !q ||
        s.title.toLowerCase().includes(q) ||
        s.description.toLowerCase().includes(q) ||
        (s.focusTag && s.focusTag.toLowerCase().includes(q));
      return matchesCat && matchesQuery;
    });
  }, [activeCategory, searchQuery, servicesSection.services]);

  const handleCardClick = (serviceTitle) => {
    if (onSelectService) {
      onSelectService(serviceTitle);
    }
    const bookingEl = document.getElementById('booking');
    if (bookingEl) {
      bookingEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const toggleExpand = (e, id) => {
    e.stopPropagation();
    setExpandedCards((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="services" className="py-20 sm:py-28 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto text-center space-y-4 mb-10"
        >
          <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-sage">
            {servicesSection.eyebrow}
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-charcoal">
            {servicesSection.title}
          </h2>
          <p className="text-base sm:text-lg text-charcoal/70 leading-relaxed">
            {servicesSection.subtitle}
          </p>
        </motion.div>

        {/* Filter Tabs + Quick Search */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-4 mb-12">
          <div
            className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5"
            role="tablist"
            aria-label="Service categories"
          >
            {servicesSection.categories.map((catObj) => {
              const catLabel = typeof catObj === 'string' ? catObj : catObj.label;
              const CatIcon =
                (typeof catObj === 'object' && CATEGORY_ICONS[catObj.icon]) ||
                LayoutGrid;
              const isActive = activeCategory === catLabel;
              const count =
                catLabel === 'All'
                  ? servicesSection.services.length
                  : servicesSection.services.filter((s) => s.category === catLabel).length;

              return (
                <button
                  key={catLabel}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(catLabel)}
                  className={`relative px-4 sm:px-5 py-2.5 rounded-full text-sm font-medium transition-all ${
                    isActive
                      ? 'text-white'
                      : 'text-charcoal/75 bg-white border border-charcoal/10 hover:border-sage/30 hover:text-sage-dark'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeServiceTab"
                      transition={{ type: 'spring', bounce: 0.2, duration: 0.45 }}
                      className="absolute inset-0 rounded-full bg-sage shadow-soft -z-0"
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-2">
                    <CatIcon className="w-3.5 h-3.5" />
                    <span>{catLabel}</span>
                    <span
                      className={`text-xs px-1.5 py-0.5 rounded-full ${
                        isActive
                          ? 'bg-white/20 text-white'
                          : 'bg-sage-tint text-sage-dark'
                      }`}
                    >
                      {count}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          {/* Search Input */}
          <div className="relative w-full max-w-sm">
            <Search className="w-4 h-4 text-charcoal/45 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={servicesSection.searchPlaceholder}
              aria-label="Search mental health services"
              className="w-full pl-10 pr-9 py-2.5 rounded-full bg-white border border-charcoal/15 text-sm text-charcoal placeholder:text-charcoal/45 focus:outline-none focus:ring-2 focus:ring-sage focus:border-sage shadow-sm"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-charcoal/50 hover:text-charcoal"
                aria-label="Clear search"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Service Cards */}
        {filteredServices.length === 0 ? (
          <div className="max-w-lg mx-auto text-center p-10 rounded-3xl bg-white border border-charcoal/10 shadow-card space-y-4">
            <p className="font-serif text-xl font-semibold text-charcoal">
              No service matched “{searchQuery}”
            </p>
            <p className="text-sm text-charcoal/70">
              You can clear the filter or book a general psychiatric consultation directly.
            </p>
            <div className="flex justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setActiveCategory('All');
                }}
                className="px-5 py-2.5 rounded-full border border-charcoal/15 text-sm font-medium hover:bg-cream"
              >
                Show All Services
              </button>
              <a
                href="#booking"
                className="px-5 py-2.5 rounded-full bg-sage text-white text-sm font-medium hover:bg-sage-dark"
              >
                Book General Serial
              </a>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 items-start">
            {filteredServices.map((service, index) => {
              const ServiceIcon = SERVICE_ICONS[service.icon] || Brain;
              const isExpanded = Boolean(expandedCards[service.id]);

              return (
                <motion.article
                  key={service.id}
                  layout
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.4, delay: Math.min(index * 0.03, 0.2) }}
                  onClick={() => handleCardClick(service.title)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleCardClick(service.title);
                    }
                  }}
                  tabIndex={0}
                  role="button"
                  aria-label={`Book ${service.title}`}
                  className="group cursor-pointer flex flex-col rounded-[1.75rem] bg-white border border-charcoal/[0.08] overflow-hidden shadow-card hover:shadow-[0_22px_50px_-14px_rgba(94,131,119,0.24)] hover:border-sage/35 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-sage"
                >
                  {/* Framed Editorial Artwork */}
                  <div className="p-3 pb-0">
                    <div className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-sage-tint/60 border border-charcoal/[0.05]">
                      <img
                        src={service.image}
                        alt={service.title}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-charcoal/30 via-transparent to-transparent opacity-50 group-hover:opacity-30 transition-opacity" />
                      <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-white/95 backdrop-blur-md text-[11px] font-semibold tracking-wide text-charcoal shadow-sm">
                        {service.category}
                      </span>
                      <span className="absolute bottom-3 right-3 w-10 h-10 rounded-2xl bg-white/95 backdrop-blur-md text-sage-dark flex items-center justify-center shadow-sm border border-charcoal/10 group-hover:bg-sage group-hover:text-white transition-colors">
                        <ServiceIcon className="w-5 h-5" />
                      </span>
                    </div>
                  </div>

                  {/* Clean Readable Content */}
                  <div className="flex-1 p-6 pt-5 flex flex-col justify-between gap-4">
                    <div className="space-y-2.5">
                      {service.focusTag && (
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-taupe truncate">
                          {service.focusTag}
                        </p>
                      )}
                      <h3
                        title={service.title}
                        className="font-serif text-[1.15rem] sm:text-xl font-semibold text-charcoal group-hover:text-sage-dark transition-colors leading-snug truncate"
                      >
                        {service.title}
                      </h3>

                      <p
                        className={`text-[0.925rem] text-charcoal/75 leading-[1.65] ${
                          isExpanded ? '' : 'line-clamp-3'
                        }`}
                      >
                        {service.description}
                      </p>

                      <button
                        type="button"
                        onClick={(e) => toggleExpand(e, service.id)}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-taupe hover:text-sage-dark transition-colors"
                      >
                        <span>{isExpanded ? 'Show less' : 'Read full details'}</span>
                        <ChevronDown
                          className={`w-3.5 h-3.5 transition-transform duration-200 ${
                            isExpanded ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                    </div>

                    <div className="pt-3.5 border-t border-charcoal/[0.06] flex items-center justify-between text-sm font-semibold text-sage-dark">
                      <span>{servicesSection.cardCtaLabel}</span>
                      <span className="w-8 h-8 rounded-full bg-sage-tint text-sage-dark flex items-center justify-center group-hover:bg-sage group-hover:text-white transition-colors">
                        <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      </span>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
