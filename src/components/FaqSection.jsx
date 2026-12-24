import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronDown,
  HelpCircle,
  Lock,
  Clock,
  CalendarCheck,
  Video,
  Users,
} from 'lucide-react';

const FAQ_ICONS = {
  lock: Lock,
  clock: Clock,
  calendar: CalendarCheck,
  video: Video,
  users: Users,
};

export default function FaqSection({ faqSection }) {
  const [openIndex, setOpenIndex] = useState(0);

  if (!faqSection) return null;

  return (
    <section id="faq" className="py-20 sm:py-28 bg-cream">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="text-center space-y-4 mb-12"
        >
          <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-sage">
            {faqSection.eyebrow}
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-charcoal">
            {faqSection.title}
          </h2>
          <p className="text-base text-charcoal/70 leading-relaxed max-w-2xl mx-auto">
            {faqSection.subtitle}
          </p>
        </motion.div>

        <div className="space-y-3.5">
          {faqSection.faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            const FaqIcon = FAQ_ICONS[faq.icon] || HelpCircle;
            return (
              <div
                key={faq.question}
                className={`rounded-2xl border transition-all ${
                  isOpen
                    ? 'bg-white border-sage/30 shadow-card'
                    : 'bg-white/80 border-charcoal/10 hover:border-sage/25'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="w-full px-6 py-5 text-left flex items-center justify-between gap-4"
                >
                  <span className="flex items-center gap-3.5 font-serif text-lg font-semibold text-charcoal">
                    <span className="w-9 h-9 rounded-xl bg-sage-tint text-sage flex items-center justify-center shrink-0">
                      <FaqIcon className="w-4 h-4" />
                    </span>
                    <span>{faq.question}</span>
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-taupe shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180 text-sage' : ''
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 sm:px-6 pb-5 sm:pl-[4.25rem] text-sm sm:text-base text-charcoal/75 leading-relaxed border-t border-charcoal/5 pt-3.5">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
