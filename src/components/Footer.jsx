import React from 'react';
import { motion } from 'framer-motion';
import {
  Phone,
  Mail,
  MessageCircle,
  Download,
  Clock,
  Compass,
  Facebook,
  Linkedin,
  ChevronRight,
  MapPin,
  Headphones,
} from 'lucide-react';
import { downloadClinicVCard } from '../utils/vcard';

const SOCIAL_ICONS = {
  facebook: Facebook,
  linkedin: Linkedin,
  email: Mail,
};

export default function Footer({ clinicData }) {
  const { brand, navigation, contact, footer } = clinicData;

  return (
    <footer
      id="contact"
      className="relative overflow-hidden bg-gradient-to-b from-[#2A302E] via-[#232826] to-[#1A1F1D] text-cream pt-16 sm:pt-20 pb-10"
    >
      {/* Subtle top glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[520px] h-[220px] rounded-full bg-sage/10 blur-3xl"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Top Editorial Banner */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center pb-12 border-b border-white/10">
          <div className="lg:col-span-7 space-y-4">
            <img
              src={brand.logoWordmark}
              alt={brand.name}
              className="h-12 w-auto rounded-xl bg-white px-3.5 py-1.5 object-contain shadow-sm"
            />
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-white leading-tight">
              {footer.heading}
            </h2>
            <p className="text-sm sm:text-base text-cream/75 leading-relaxed max-w-2xl">
              {footer.subheading}
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <motion.button
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => downloadClinicVCard(clinicData)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-sage text-white text-sm font-medium hover:bg-sage-light transition-colors shadow-soft"
              >
                <Download className="w-4 h-4" />
                <span>{footer.vCardLabel}</span>
              </motion.button>
              <motion.a
                href={contact.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 text-white text-sm font-medium hover:bg-white/20 transition-colors border border-white/15"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Clinic</span>
              </motion.a>
            </div>
          </div>

          {/* Mental Health Day Artwork */}
          {footer.bannerImage && (
            <div className="lg:col-span-5">
              <div className="rounded-3xl overflow-hidden border border-white/15 bg-white/5 shadow-elevated p-1.5">
                <img
                  src={footer.bannerImage}
                  alt={footer.heading}
                  loading="lazy"
                  className="w-full h-52 sm:h-60 object-cover rounded-2xl"
                />
              </div>
            </div>
          )}
        </div>

        {/* Links & Contact Columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 text-sm">
          {/* Column 1: Quick Links */}
          <div className="space-y-4">
            <h3 className="font-serif text-lg font-semibold text-white flex items-center gap-2">
              <Compass className="w-4 h-4 text-sage-light" />
              <span>{footer.quickLinksTitle}</span>
            </h3>
            <ul className="space-y-2.5 text-cream/75">
              {navigation.links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="inline-flex items-center gap-1.5 hover:text-sage-light transition-colors"
                  >
                    <ChevronRight className="w-3.5 h-3.5 text-sage-light/70" />
                    <span>{link.label}</span>
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={navigation.ctaHref}
                  className="inline-flex items-center gap-1.5 hover:text-sage-light transition-colors"
                >
                  <ChevronRight className="w-3.5 h-3.5 text-sage-light/70" />
                  <span>{navigation.ctaLabel}</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Column 2: Contact Info & Chamber Address */}
          <div className="space-y-4">
            <h3 className="font-serif text-lg font-semibold text-white flex items-center gap-2">
              <Headphones className="w-4 h-4 text-sage-light" />
              <span>{footer.contactTitle}</span>
            </h3>
            <ul className="space-y-3 text-cream/80">
              <li>
                <a
                  href={`tel:${contact.phoneRaw}`}
                  className="inline-flex items-center gap-2.5 hover:text-sage-light transition-colors"
                >
                  <Phone className="w-4 h-4 text-sage-light shrink-0" />
                  <span>{contact.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={contact.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 hover:text-sage-light transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-sage-light shrink-0" />
                  <span>WhatsApp: {contact.whatsappDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${contact.email}`}
                  className="inline-flex items-center gap-2.5 hover:text-sage-light transition-colors break-all"
                >
                  <Mail className="w-4 h-4 text-sage-light shrink-0" />
                  <span>{contact.email}</span>
                </a>
              </li>
              {footer.chamberAddress && (
                <li className="flex items-start gap-2.5 pt-0.5 text-cream/85 leading-relaxed">
                  <MapPin className="w-4 h-4 text-sage-light shrink-0 mt-0.5" />
                  <span>{footer.chamberAddress}</span>
                </li>
              )}
            </ul>
          </div>

          {/* Column 3: Visiting Schedule & Icon-Only Social Links */}
          <div className="space-y-4">
            <h3 className="font-serif text-lg font-semibold text-white flex items-center gap-2">
              <Clock className="w-4 h-4 text-sage-light" />
              <span>Visiting Schedule</span>
            </h3>
            <p className="text-cream/75 leading-relaxed">{footer.hoursSummary}</p>

            {/* Social Media: Icon-Only Luxury Circles */}
            <div className="flex items-center gap-3 pt-1">
              {contact.socials.map((soc) => {
                const SocIcon = SOCIAL_ICONS[soc.platform] || Mail;
                return (
                  <motion.a
                    key={soc.label}
                    href={soc.href}
                    target={soc.href.startsWith('http') ? '_blank' : undefined}
                    rel={soc.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    aria-label={soc.label}
                    title={soc.label}
                    whileHover={{ y: -2, scale: 1.08 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-10 h-10 rounded-full bg-white/10 hover:bg-sage border border-white/15 hover:border-sage text-white flex items-center justify-center transition-colors shadow-sm"
                  >
                    <SocIcon className="w-4 h-4" />
                  </motion.a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Developer Credit Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-cream/65 pb-12 sm:pb-0">
          <p className="text-center sm:text-left">{brand.copyright}</p>

          {footer.developerCredit && (
            <p className="text-cream/80 text-center sm:text-right">
              {footer.developerCredit.prefix}
              <a
                href={footer.developerCredit.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-white hover:text-sage-light underline decoration-sage/60 underline-offset-4 transition-colors"
              >
                {footer.developerCredit.name}
              </a>
            </p>
          )}
        </div>
      </div>
    </footer>
  );
}
