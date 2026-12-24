import React from 'react';
import { motion } from 'framer-motion';
import {
  ShieldCheck,
  Brain,
  Globe,
  HeartHandshake,
  CalendarCheck,
  MessageCircle,
  Stethoscope,
  ArrowRight,
} from 'lucide-react';

const PILLAR_ICONS = {
  shield: ShieldCheck,
  brain: Brain,
  globe: Globe,
  heart: HeartHandshake,
};

const STEP_ICONS = {
  calendar: CalendarCheck,
  whatsapp: MessageCircle,
  stethoscope: Stethoscope,
};

export default function CarePillars({ carePillarsSection }) {
  if (!carePillarsSection) return null;

  return (
    <section className="py-16 sm:py-24 bg-sage-tint/55">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Top Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto text-center space-y-3"
        >
          <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-sage">
            {carePillarsSection.eyebrow}
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-charcoal leading-tight">
            {carePillarsSection.title}
          </h2>
          <p className="text-sm sm:text-base text-charcoal/70 leading-relaxed">
            {carePillarsSection.subtitle}
          </p>
        </motion.div>

        {/* 4 Clinical Pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {carePillarsSection.pillars.map((pillar, index) => {
            const Icon = PILLAR_ICONS[pillar.icon] || ShieldCheck;
            return (
              <motion.div
                key={pillar.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: index * 0.06 }}
                className="group p-6 rounded-3xl bg-white border border-charcoal/10 shadow-card hover:shadow-elevated hover:-translate-y-1 transition-all duration-300 space-y-4"
              >
                <div className="w-12 h-12 rounded-2xl bg-sage-tint text-sage-dark flex items-center justify-center border border-sage/20 group-hover:bg-sage group-hover:text-white transition-colors">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-serif text-lg font-semibold text-charcoal">
                  {pillar.title}
                </h3>
                <p className="text-sm text-charcoal/70 leading-relaxed">
                  {pillar.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* 3-Step Patient Consultation Journey */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          className="rounded-[2rem] bg-white border border-charcoal/10 shadow-soft p-7 sm:p-10"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-6 mb-8 border-b border-charcoal/10">
            <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-charcoal">
              {carePillarsSection.stepsTitle}
            </h3>
            <a
              href="#booking"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-sage hover:text-sage-dark transition-colors"
            >
              <span>Start Booking</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {carePillarsSection.steps.map((item) => {
              const StepIcon = STEP_ICONS[item.icon] || CalendarCheck;
              return (
                <div
                  key={item.step}
                  className="relative p-5 rounded-2xl bg-cream/60 border border-charcoal/5 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center px-3 py-1 rounded-full bg-cream-warm text-taupe font-serif text-xs font-semibold border border-taupe/20">
                      Step {item.step}
                    </span>
                    <div className="w-9 h-9 rounded-xl bg-sage-tint text-sage flex items-center justify-center">
                      <StepIcon className="w-4 h-4" />
                    </div>
                  </div>
                  <h4 className="font-serif text-xl font-semibold text-charcoal">
                    {item.title}
                  </h4>
                  <p className="text-sm text-charcoal/70 leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
