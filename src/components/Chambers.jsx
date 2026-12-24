import React from 'react';
import { motion } from 'framer-motion';
import {
  MapPin,
  Clock,
  Phone,
  Banknote,
  Navigation,
  CalendarCheck,
  CalendarOff,
  Building2,
  Sparkles,
} from 'lucide-react';

export default function Chambers({ chambersSection, chambers, onSelectChamber }) {
  const handleBookChamber = (chamberName) => {
    if (onSelectChamber) onSelectChamber(chamberName);
    const el = document.getElementById('booking');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section id="chambers" className="py-20 sm:py-28 bg-cream-warm/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl mx-auto text-center space-y-4 mb-14"
        >
          <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-sage">
            {chambersSection.eyebrow}
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-charcoal">
            {chambersSection.title}
          </h2>
          <p className="text-base sm:text-lg text-charcoal/70 leading-relaxed">
            {chambersSection.subtitle}
          </p>
        </motion.div>

        {/* Chambers Grid */}
        <div
          className={`grid grid-cols-1 ${
            chambers.length > 1 ? 'lg:grid-cols-2' : 'max-w-4xl mx-auto'
          } gap-8`}
        >
          {chambers.map((chamber, index) => (
            <motion.div
              key={chamber.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`rounded-3xl overflow-hidden flex flex-col justify-between transition-shadow ${
                chamber.isPrimary
                  ? 'bg-white border-2 border-sage/30 shadow-elevated'
                  : 'bg-white border border-charcoal/10 shadow-card'
              }`}
            >
              {/* Chamber Details */}
              <div className="p-7 sm:p-8 space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-2.5">
                  <span
                    className={`inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-semibold ${
                      chamber.isPrimary
                        ? 'bg-sage text-white'
                        : 'bg-sage-tint text-sage-dark'
                    }`}
                  >
                    <Building2 className="w-3.5 h-3.5" />
                    <span>{chamber.badge}</span>
                  </span>

                  {chamber.consultationFee && (
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-sage-dark bg-sage-tint px-3.5 py-1 rounded-full border border-sage/20">
                      <Banknote className="w-3.5 h-3.5 text-sage" />
                      <span>Fee: {chamber.consultationFee}</span>
                    </span>
                  )}
                </div>

                {/* Follow-up Fee Highlight if present */}
                {chamber.followUpFee && (
                  <div className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-cream-warm border border-taupe/25 text-xs sm:text-sm text-charcoal">
                    <Sparkles className="w-4 h-4 text-taupe shrink-0" />
                    <span>
                      <strong>{chamber.followUpFee}</strong>
                    </span>
                  </div>
                )}

                <div className="space-y-2">
                  <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-charcoal">
                    {chamber.name}
                  </h3>
                  <p className="text-sm text-charcoal/70 leading-relaxed">
                    {chamber.directionsNote}
                  </p>
                </div>

                <div className="space-y-3.5 pt-3 border-t border-charcoal/10 text-sm">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-xl bg-sage-tint text-sage flex items-center justify-center shrink-0">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <span className="text-charcoal font-medium pt-1">
                      {chamber.addressLine}
                    </span>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-xl bg-sage-tint text-sage flex items-center justify-center shrink-0">
                      <Clock className="w-4 h-4" />
                    </div>
                    <div className="pt-0.5">
                      <p className="text-charcoal font-semibold">
                        {chamber.visitingHours}
                      </p>
                      <p className="text-charcoal/70 text-xs mt-0.5">
                        {chamber.openDays}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-xl bg-cream-warm text-taupe flex items-center justify-center shrink-0">
                      <CalendarOff className="w-4 h-4" />
                    </div>
                    <span className="text-charcoal/75">{chamber.closedDays}</span>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-xl bg-sage-tint text-sage flex items-center justify-center shrink-0">
                      <Phone className="w-4 h-4" />
                    </div>
                    <a
                      href={`tel:${chamber.phone.replace(/\s+/g, '')}`}
                      className="text-charcoal font-medium hover:text-sage transition-colors"
                    >
                      {chamber.phone}
                    </a>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap gap-3 pt-2">
                  {chamber.bookable && (
                    <motion.button
                      type="button"
                      whileHover={{ y: -1 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handleBookChamber(chamber.shortName)}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-sage text-white text-sm font-medium hover:bg-sage-dark transition-colors shadow-soft"
                    >
                      <CalendarCheck className="w-4 h-4" />
                      <span>Book Serial Here</span>
                    </motion.button>
                  )}
                  <motion.a
                    href={chamber.mapDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ y: -1 }}
                    whileTap={{ scale: 0.98 }}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-sage-tint/80 text-sage-dark text-sm font-medium hover:bg-sage-tint transition-colors border border-sage/20"
                  >
                    <Navigation className="w-4 h-4" />
                    <span>Google Maps Directions</span>
                  </motion.a>
                </div>
              </div>

              {/* Map Embed */}
              <div className="h-64 sm:h-72 w-full bg-sage-tint border-t border-charcoal/10">
                <iframe
                  title={`${chamber.name} Map`}
                  src={chamber.mapEmbedUrl}
                  className="w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
