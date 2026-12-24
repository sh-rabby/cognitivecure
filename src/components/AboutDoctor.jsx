import React from 'react';
import { motion } from 'framer-motion';
import {
  Award,
  Quote,
  Globe,
  Video,
  GraduationCap,
  Stethoscope,
  Building2,
  Languages,
} from 'lucide-react';

const CRED_ICONS = {
  graduation: GraduationCap,
  award: Award,
  stethoscope: Stethoscope,
  building: Building2,
  languages: Languages,
  video: Video,
};

export default function AboutDoctor({ doctor }) {
  return (
    <section
      id="about"
      className="py-20 sm:py-28 bg-sage-tint/70"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 lg:items-stretch">
          {/* Left Column: Doctor Portrait + Intro Video aligned bottom-to-bottom with right column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-5 flex flex-col gap-6"
          >
            {/* Portrait Card */}
            <div className="shrink-0 rounded-3xl overflow-hidden bg-white border border-charcoal/10 shadow-elevated">
              <div className="aspect-[4/3.6] overflow-hidden bg-cream-warm">
                <img
                  src={doctor.photo}
                  alt={doctor.name}
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="p-5 sm:p-6 space-y-1">
                <h3 className="font-serif text-2xl font-semibold text-charcoal">
                  {doctor.name}
                </h3>
                <p className="text-sm font-medium text-sage-dark">
                  {doctor.credentials}
                </p>
                <p className="text-xs text-charcoal/70 flex items-center gap-1.5 pt-0.5">
                  <Building2 className="w-3.5 h-3.5 text-taupe shrink-0" />
                  <span>{doctor.affiliation}</span>
                </p>
              </div>
            </div>

            {/* Intro Video Card — stretches cleanly to align with right-side CTA button */}
            {doctor.introVideo && (
              <div className="flex-1 flex flex-col rounded-3xl overflow-hidden bg-white border border-charcoal/10 shadow-card p-4 gap-3">
                <div className="shrink-0 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-taupe px-1">
                  <Video className="w-4 h-4 text-sage" />
                  <span>{doctor.videoCaption}</span>
                </div>
                <div className="flex-1 min-h-[360px] lg:min-h-0 relative rounded-2xl overflow-hidden bg-charcoal">
                  <video
                    controls
                    preload="metadata"
                    poster={doctor.posterImage}
                    className="w-full h-full lg:absolute lg:inset-0 object-contain bg-charcoal"
                  >
                    <source src={doctor.introVideo} type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>
                </div>
              </div>
            )}
          </motion.div>

          {/* Right Column: Editorial Bio & Credentials */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="lg:col-span-7 flex flex-col justify-between gap-7"
          >
            <div className="space-y-6">
              <div className="space-y-4">
                <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-sage">
                  {doctor.eyebrow}
                </p>

                <blockquote className="relative pl-6 border-l-2 border-taupe">
                  <Quote className="w-7 h-7 text-taupe/40 mb-2" />
                  <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-charcoal leading-tight">
                    “{doctor.quote}”
                  </h2>
                </blockquote>
              </div>

              <p className="text-lg text-charcoal/85 leading-relaxed font-medium">
                {doctor.leadText}
              </p>

              <div className="space-y-4 text-base text-charcoal/75 leading-relaxed">
                {doctor.bioParagraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              {/* Academic & Clinical Credentials Card */}
              {doctor.academicTimeline && (
                <div className="p-6 rounded-3xl bg-white border border-charcoal/10 shadow-sm space-y-4">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-sage-dark">
                    <GraduationCap className="w-4 h-4 text-sage" />
                    <span>Academic &amp; Clinical Credentials</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {doctor.academicTimeline.map((cred) => {
                      const CredIcon = CRED_ICONS[cred.icon] || GraduationCap;
                      return (
                        <div
                          key={cred.title}
                          className="flex items-start gap-3 p-3 rounded-2xl bg-cream/70 border border-charcoal/5"
                        >
                          <div className="w-8 h-8 rounded-xl bg-sage-tint text-sage-dark flex items-center justify-center shrink-0">
                            <CredIcon className="w-4 h-4" />
                          </div>
                          <div className="space-y-0.5">
                            <p className="text-sm font-semibold text-charcoal">
                              {cred.title}
                            </p>
                            <p className="text-xs text-charcoal/65">{cred.org}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Key Highlights */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {doctor.highlights.map((item) => {
                  const HiliteIcon = CRED_ICONS[item.icon] || Award;
                  return (
                    <div
                      key={item.label}
                      className="p-4 rounded-2xl bg-white border border-charcoal/10 shadow-sm flex items-start gap-3"
                    >
                      <div className="w-8 h-8 rounded-xl bg-sage-tint text-sage flex items-center justify-center shrink-0">
                        <HiliteIcon className="w-4 h-4" />
                      </div>
                      <div className="space-y-0.5">
                        <p className="text-[11px] uppercase tracking-wider text-taupe font-semibold">
                          {item.label}
                        </p>
                        <p className="text-sm font-semibold text-charcoal">
                          {item.value}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <a
                href="#booking"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-sage text-white text-sm font-medium hover:bg-sage-dark transition-colors shadow-soft"
              >
                <Award className="w-4 h-4" />
                <span>Consult {doctor.name}</span>
              </a>
              <span className="inline-flex items-center gap-2 text-xs sm:text-sm text-charcoal/70">
                <Globe className="w-4 h-4 text-sage" />
                <span>In-person in Dhaka &amp; Online Tele-Psychiatry</span>
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
