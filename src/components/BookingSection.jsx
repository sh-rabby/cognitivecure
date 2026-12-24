import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Calendar,
  Clock,
  Lock,
  CheckCircle2,
  AlertCircle,
  MessageCircle,
  User,
  Phone,
  Stethoscope,
  MapPin,
  Copy,
  Check,
  X,
  Loader2,
  CalendarOff,
  FileText,
  Building2,
  Video,
  ShieldCheck,
  Hash,
  Banknote,
} from 'lucide-react';
import {
  formatDisplayDate,
  getClinicNow,
  getDefaultOpenDate,
  getUpcomingDates,
  getWeekdayName,
  isClosedDay,
  isSlotInPast,
} from '../utils/timeUtils';

function readLocalBookedMap(storageKey) {
  try {
    const raw = localStorage.getItem(storageKey);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function writeLocalBookedMap(storageKey, data) {
  try {
    localStorage.setItem(storageKey, JSON.stringify(data));
  } catch {
    // Ignore storage quota errors
  }
}

export default function BookingSection({
  bookingSection,
  booking,
  services,
  chambers,
  analytics,
  preselectedService,
  preselectedChamber,
}) {
  const bookableChambers = useMemo(
    () => chambers.filter((c) => c.bookable !== false),
    [chambers]
  );

  const [selectedChamber, setSelectedChamber] = useState(
    preselectedChamber || bookableChambers[0]?.shortName || chambers[0]?.shortName || ''
  );
  const [selectedService, setSelectedService] = useState(
    preselectedService || booking.defaultService || services[0]?.title || ''
  );
  const [selectedDate, setSelectedDate] = useState(() =>
    getDefaultOpenDate(booking.closedDays, booking.timezone)
  );
  const [selectedSlot, setSelectedSlot] = useState('');
  const [visitType, setVisitType] = useState(booking.visitTypes?.[0] || 'In-Person Chamber');

  // Patient form fields
  const [patientName, setPatientName] = useState('');
  const [phone, setPhone] = useState('');
  const [age, setAge] = useState('');
  const [notes, setNotes] = useState('');

  // Slot locking & submission states
  const [bookedSlots, setBookedSlots] = useState([]);
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [confirmationModal, setConfirmationModal] = useState(null);
  const [copiedMsg, setCopiedMsg] = useState(false);

  const [clinicNow, setClinicNow] = useState(() => getClinicNow(booking.timezone));
  useEffect(() => {
    const timer = setInterval(() => {
      setClinicNow(getClinicNow(booking.timezone));
    }, 20000);
    return () => clearInterval(timer);
  }, [booking.timezone]);

  useEffect(() => {
    if (preselectedService) setSelectedService(preselectedService);
  }, [preselectedService]);

  useEffect(() => {
    if (preselectedChamber) setSelectedChamber(preselectedChamber);
  }, [preselectedChamber]);

  const upcomingDates = useMemo(
    () => getUpcomingDates(7, booking.closedDays, booking.timezone),
    [booking.closedDays, booking.timezone, clinicNow.dateStr]
  );

  const isDateClosed = useMemo(
    () => isClosedDay(selectedDate, booking.closedDays),
    [selectedDate, booking.closedDays]
  );

  const fetchBookedSlots = useCallback(
    async (dateToFetch, chamberToFetch) => {
      setErrorMsg('');
      if (isClosedDay(dateToFetch, booking.closedDays)) {
        setBookedSlots([]);
        return;
      }

      if (!booking.googleScriptUrl) {
        const map = readLocalBookedMap(booking.localStorageKey);
        const key = `${dateToFetch}__${chamberToFetch}`;
        const saved = map[key] || [];
        const combined = Array.from(
          new Set([...(booking.demoPrebookedSlots || []), ...saved])
        );
        setBookedSlots(combined);
        return;
      }

      setLoadingSlots(true);
      try {
        const url = `${booking.googleScriptUrl}?date=${encodeURIComponent(
          dateToFetch
        )}&chamber=${encodeURIComponent(chamberToFetch)}`;
        const res = await fetch(url);
        const data = await res.json();
        if (data && Array.isArray(data.bookedSlots)) {
          setBookedSlots(data.bookedSlots);
        } else {
          setBookedSlots([]);
        }
      } catch {
        setErrorMsg(
          'Unable to check live availability right now. You can book directly using the WhatsApp button below.'
        );
      } finally {
        setLoadingSlots(false);
      }
    },
    [booking]
  );

  useEffect(() => {
    setSelectedSlot('');
    fetchBookedSlots(selectedDate, selectedChamber);
  }, [selectedDate, selectedChamber, fetchBookedSlots]);

  useEffect(() => {
    if (!selectedSlot) return;
    const slotObj = booking.timeSlots.find((s) => s.label === selectedSlot);
    if (
      bookedSlots.includes(selectedSlot) ||
      (slotObj && isSlotInPast(selectedDate, slotObj.minutes24h, booking.timezone))
    ) {
      setSelectedSlot('');
    }
  }, [bookedSlots, selectedDate, selectedSlot, booking.timeSlots, booking.timezone]);

  const handleJumpToNextOpen = () => {
    const nextOpen = upcomingDates.find((d) => !d.isClosed && d.dateStr >= selectedDate);
    if (nextOpen) {
      setSelectedDate(nextOpen.dateStr);
    } else {
      setSelectedDate(getDefaultOpenDate(booking.closedDays, booking.timezone));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (isDateClosed) {
      setErrorMsg(booking.unavailableMessage);
      return;
    }
    if (!selectedSlot) {
      setErrorMsg('Please select an available time slot.');
      return;
    }
    if (!patientName.trim() || !phone.trim()) {
      setErrorMsg('Please enter the patient name and mobile phone number.');
      return;
    }

    const slotObj = booking.timeSlots.find((s) => s.label === selectedSlot);
    if (slotObj && isSlotInPast(selectedDate, slotObj.minutes24h, booking.timezone)) {
      setErrorMsg(
        'This time slot has already passed in Bangladesh Time. Please pick a later slot.'
      );
      return;
    }

    setIsSubmitting(true);

    const payload = {
      date: selectedDate,
      timeSlot: selectedSlot,
      patientName: patientName.trim(),
      phone: phone.trim(),
      age: age.trim(),
      visitType,
      service: selectedService,
      chamber: selectedChamber,
      notes: notes.trim(),
    };

    try {
      let bookingId = `CC-${selectedDate.replace(/-/g, '').slice(2)}-${Math.floor(
        100 + Math.random() * 900
      )}`;

      if (booking.googleScriptUrl) {
        const res = await fetch(booking.googleScriptUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify(payload),
        });
        const result = await res.json();

        if (!result.ok) {
          if (result.error === 'SLOT_ALREADY_BOOKED') {
            await fetchBookedSlots(selectedDate, selectedChamber);
            setErrorMsg(
              result.message ||
                'Someone just booked this slot a moment ago. Please select another available slot.'
            );
            setIsSubmitting(false);
            return;
          }
          throw new Error(result.message || 'Booking submission failed.');
        }

        if (result.bookingId) bookingId = result.bookingId;
        if (Array.isArray(result.bookedSlots)) {
          setBookedSlots(result.bookedSlots);
        } else {
          setBookedSlots((prev) => Array.from(new Set([...prev, selectedSlot])));
        }
      } else {
        await new Promise((r) => setTimeout(r, 380));
        const map = readLocalBookedMap(booking.localStorageKey);
        const key = `${selectedDate}__${selectedChamber}`;
        const existing = map[key] || [];
        if (
          existing.includes(selectedSlot) ||
          (booking.demoPrebookedSlots || []).includes(selectedSlot)
        ) {
          setErrorMsg('This slot is already booked. Please choose another time slot.');
          setIsSubmitting(false);
          return;
        }
        const nextForKey = Array.from(new Set([...existing, selectedSlot]));
        map[key] = nextForKey;
        writeLocalBookedMap(booking.localStorageKey, map);
        setBookedSlots(
          Array.from(new Set([...(booking.demoPrebookedSlots || []), ...nextForKey]))
        );
      }

      if (analytics?.metaPixelId && typeof window.fbq === 'function') {
        window.fbq('track', 'Schedule', {
          content_name: selectedService,
          content_category: visitType,
        });
      }

      const dateDisplay = formatDisplayDate(selectedDate);
      const whatsappMessage = booking.buildWhatsappMessage({
        bookingId,
        dateDisplay,
        timeSlot: selectedSlot,
        patientName: payload.patientName,
        phone: payload.phone,
        age: payload.age,
        visitType,
        service: selectedService,
        chamber: selectedChamber,
        notes: payload.notes,
      });

      const whatsappUrl = `https://wa.me/${booking.whatsappNumber}?text=${encodeURIComponent(
        whatsappMessage
      )}`;

      setConfirmationModal({
        bookingId,
        dateDisplay,
        ...payload,
        whatsappMessage,
        whatsappUrl,
      });

      if (booking.autoOpenWhatsappOnSubmit) {
        window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
      }

      setSelectedSlot('');
      setPatientName('');
      setPhone('');
      setAge('');
      setNotes('');
    } catch (err) {
      setErrorMsg(
        err.message ||
          'Something went wrong while confirming your slot. Please try again.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopyWhatsappMessage = async () => {
    if (!confirmationModal?.whatsappMessage) return;
    try {
      await navigator.clipboard.writeText(confirmationModal.whatsappMessage);
      setCopiedMsg(true);
      setTimeout(() => setCopiedMsg(false), 2000);
    } catch {
      // Clipboard blocked
    }
  };

  const quickWhatsappHref = `https://wa.me/${booking.whatsappNumber}?text=${encodeURIComponent(
    booking.quickWhatsappGreeting || ''
  )}`;

  return (
    <section
      id="booking"
      className="py-20 sm:py-28 bg-sage-tint/60"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto text-center space-y-4 mb-14"
        >
          <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-sage">
            {bookingSection.eyebrow}
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-charcoal">
            {bookingSection.title}
          </h2>
          <p className="text-base sm:text-lg text-charcoal/70 leading-relaxed">
            {bookingSection.subtitle}
          </p>
        </motion.div>

        {/* Main Booking Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          className="max-w-5xl mx-auto rounded-[2rem] bg-white border border-charcoal/10 shadow-elevated overflow-hidden"
        >
          {/* Top BD Clock & Clean Schedule Status Bar */}
          <div className="px-6 sm:px-10 py-4 bg-cream-warm border-b border-charcoal/10 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm">
            <div className="flex items-center gap-2 text-charcoal/80">
              <Clock className="w-4 h-4 text-sage" />
              <span>
                Current {booking.timezoneShortLabel}:{' '}
                <strong className="text-charcoal">
                  {clinicNow.formattedDate}, {clinicNow.formattedTime}
                </strong>
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {booking.feeSummaryText && (
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white border border-taupe/25 text-charcoal text-xs font-medium">
                  <Banknote className="w-3.5 h-3.5 text-taupe" />
                  <span>{booking.feeSummaryText}</span>
                </span>
              )}
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-sage-tint border border-sage/25 text-sage-dark text-xs font-medium">
                <ShieldCheck className="w-3.5 h-3.5 text-sage" />
                <span>{booking.scheduleStatusBadge}</span>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="p-6 sm:p-10 space-y-9">
            {/* STEP 1: DATE SELECTION */}
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h3 className="font-serif text-xl sm:text-2xl font-semibold text-charcoal flex items-center gap-2.5">
                    <span className="w-8 h-8 rounded-full bg-sage text-white text-xs font-sans font-bold inline-flex items-center justify-center shadow-sm">
                      1
                    </span>
                    <span>Select Consultation Date</span>
                  </h3>
                  <p className="text-xs sm:text-sm text-charcoal/65 mt-1 pl-10">
                    Open Sat–Wed ({booking.hoursLabel}) • Closed {booking.closedDaysLabel}
                  </p>
                </div>

                <label className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-charcoal/15 bg-cream text-sm text-charcoal cursor-pointer hover:border-sage transition-colors">
                  <Calendar className="w-4 h-4 text-sage" />
                  <input
                    type="date"
                    value={selectedDate}
                    min={clinicNow.dateStr}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    className="bg-transparent text-sm font-medium focus:outline-none cursor-pointer"
                    aria-label="Pick consultation date"
                  />
                </label>
              </div>

              {/* Quick 7-Day Tactile Strip */}
              <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-2.5">
                {upcomingDates.map((d) => {
                  const isSelected = selectedDate === d.dateStr;
                  return (
                    <motion.button
                      key={d.dateStr}
                      type="button"
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={() => setSelectedDate(d.dateStr)}
                      className={`p-3 rounded-2xl border text-left transition-all ${
                        isSelected
                          ? d.isClosed
                            ? 'bg-taupe/15 border-taupe text-charcoal ring-2 ring-taupe/30'
                            : 'bg-sage text-white border-sage shadow-soft'
                          : d.isClosed
                          ? 'bg-cream-warm/70 border-charcoal/10 text-charcoal/50 hover:border-taupe/40'
                          : 'bg-cream/60 border-charcoal/10 text-charcoal hover:border-sage/50 hover:bg-sage-tint/40'
                      }`}
                    >
                      <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-wide">
                        <span>{d.isToday ? 'Today' : d.weekdayShort}</span>
                        {d.isClosed && (
                          <span
                            className={`px-1.5 py-0.5 rounded text-[10px] ${
                              isSelected
                                ? 'bg-taupe text-white'
                                : 'bg-charcoal/10 text-charcoal/60'
                            }`}
                          >
                            Off
                          </span>
                        )}
                      </div>
                      <div className="mt-1 font-serif text-lg font-semibold">
                        {d.dayNum} {d.monthShort}
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            </div>

            {/* STEP 2: TIME SLOT SELECTION OR CLOSED NOTICE */}
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-serif text-xl sm:text-2xl font-semibold text-charcoal flex items-center gap-2.5">
                  <span className="w-8 h-8 rounded-full bg-sage text-white text-xs font-sans font-bold inline-flex items-center justify-center shadow-sm">
                    2
                  </span>
                  <span>
                    Choose Time Slot ({getWeekdayName(selectedDate)},{' '}
                    {formatDisplayDate(selectedDate)})
                  </span>
                </h3>
                {loadingSlots && (
                  <span className="inline-flex items-center gap-1.5 text-xs text-sage font-medium">
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    Checking availability...
                  </span>
                )}
              </div>

              {isDateClosed ? (
                <div className="p-6 sm:p-8 rounded-2xl bg-cream-warm border border-taupe/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-2xl bg-taupe/15 text-taupe flex items-center justify-center shrink-0">
                      <CalendarOff className="w-5 h-5" />
                    </div>
                    <div className="space-y-1">
                      <h4 className="font-serif text-lg font-semibold text-charcoal">
                        {booking.unavailableTitle}
                      </h4>
                      <p className="text-sm text-charcoal/75 leading-relaxed">
                        {booking.unavailableMessage}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleJumpToNextOpen}
                    className="shrink-0 px-5 py-2.5 rounded-full bg-sage text-white text-sm font-medium hover:bg-sage-dark transition-colors"
                  >
                    Next Open Day
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {booking.timeSlots.map((slot) => {
                    const isBooked = bookedSlots.includes(slot.label);
                    const isPast = isSlotInPast(
                      selectedDate,
                      slot.minutes24h,
                      booking.timezone
                    );
                    const isDisabled = isBooked || isPast || loadingSlots;
                    const isSelected = selectedSlot === slot.label;

                    return (
                      <motion.button
                        key={slot.label}
                        type="button"
                        disabled={isDisabled}
                        whileHover={isDisabled ? undefined : { y: -2 }}
                        whileTap={isDisabled ? undefined : { scale: 0.97 }}
                        onClick={() => setSelectedSlot(slot.label)}
                        className={`relative px-4 py-3.5 rounded-2xl border text-left transition-all flex items-center justify-between gap-2 ${
                          isBooked
                            ? 'bg-charcoal/5 border-charcoal/10 text-charcoal/40 cursor-not-allowed'
                            : isPast
                            ? 'bg-cream-warm/60 border-charcoal/10 text-charcoal/40 cursor-not-allowed'
                            : isSelected
                            ? 'bg-sage text-white border-sage shadow-soft ring-2 ring-sage/25'
                            : 'bg-white border-charcoal/15 text-charcoal hover:border-sage hover:bg-sage-tint/40'
                        }`}
                      >
                        <span
                          className={`inline-flex items-center gap-1.5 text-sm font-semibold tabular-nums ${
                            isBooked ? 'line-through' : ''
                          }`}
                        >
                          <Clock
                            className={`w-3.5 h-3.5 ${
                              isSelected
                                ? 'text-white'
                                : isBooked || isPast
                                ? 'text-charcoal/35'
                                : 'text-sage'
                            }`}
                          />
                          <span>{slot.label}</span>
                        </span>

                        {isBooked ? (
                          <span className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wide text-taupe">
                            <Lock className="w-3 h-3" />
                            Booked
                          </span>
                        ) : isPast ? (
                          <span className="text-[11px] font-medium text-charcoal/45">
                            Passed
                          </span>
                        ) : isSelected ? (
                          <CheckCircle2 className="w-4 h-4 text-white shrink-0" />
                        ) : (
                          <span className="text-[11px] font-medium text-sage">
                            Open
                          </span>
                        )}
                      </motion.button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* STEP 3: PATIENT & CONSULTATION DETAILS */}
            <div className="space-y-5 pt-3 border-t border-charcoal/10">
              <h3 className="font-serif text-xl sm:text-2xl font-semibold text-charcoal flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-full bg-sage text-white text-xs font-sans font-bold inline-flex items-center justify-center shadow-sm">
                  3
                </span>
                <span>Patient &amp; Consultation Details</span>
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {/* Service Selection */}
                <div className="space-y-1.5">
                  <label
                    htmlFor="booking-service"
                    className="block text-xs font-semibold uppercase tracking-wider text-charcoal/70"
                  >
                    Service / Concern
                  </label>
                  <div className="relative">
                    <Stethoscope className="w-4 h-4 text-sage absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <select
                      id="booking-service"
                      value={selectedService}
                      onChange={(e) => setSelectedService(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 rounded-xl border border-charcoal/15 bg-cream/60 text-sm font-medium text-charcoal focus:outline-none focus:ring-2 focus:ring-sage focus:border-sage"
                    >
                      {services.map((s) => (
                        <option key={s.id} value={s.title}>
                          {s.title}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Chamber Selection */}
                <div className="space-y-1.5">
                  <label
                    htmlFor="booking-chamber"
                    className="block text-xs font-semibold uppercase tracking-wider text-charcoal/70"
                  >
                    Chamber
                  </label>
                  <div className="relative">
                    <MapPin className="w-4 h-4 text-sage absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <select
                      id="booking-chamber"
                      value={selectedChamber}
                      onChange={(e) => setSelectedChamber(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 rounded-xl border border-charcoal/15 bg-cream/60 text-sm font-medium text-charcoal focus:outline-none focus:ring-2 focus:ring-sage focus:border-sage"
                    >
                      {bookableChambers.map((c) => (
                        <option key={c.id} value={c.shortName}>
                          {c.shortName}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Patient Name */}
                <div className="space-y-1.5">
                  <label
                    htmlFor="patient-name"
                    className="block text-xs font-semibold uppercase tracking-wider text-charcoal/70"
                  >
                    Patient Full Name *
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-sage absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="patient-name"
                      type="text"
                      required
                      placeholder="e.g., Tanvir Ahmed"
                      value={patientName}
                      onChange={(e) => setPatientName(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 rounded-xl border border-charcoal/15 bg-cream/60 text-sm text-charcoal placeholder:text-charcoal/40 focus:outline-none focus:ring-2 focus:ring-sage focus:border-sage"
                    />
                  </div>
                </div>

                {/* Phone Number */}
                <div className="space-y-1.5">
                  <label
                    htmlFor="patient-phone"
                    className="block text-xs font-semibold uppercase tracking-wider text-charcoal/70"
                  >
                    Mobile / WhatsApp Number *
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-sage absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="patient-phone"
                      type="tel"
                      required
                      placeholder="e.g., 017XXXXXXXX"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 rounded-xl border border-charcoal/15 bg-cream/60 text-sm text-charcoal placeholder:text-charcoal/40 focus:outline-none focus:ring-2 focus:ring-sage focus:border-sage"
                    />
                  </div>
                </div>

                {/* Age */}
                <div className="space-y-1.5">
                  <label
                    htmlFor="patient-age"
                    className="block text-xs font-semibold uppercase tracking-wider text-charcoal/70"
                  >
                    Patient Age (Years)
                  </label>
                  <div className="relative">
                    <Hash className="w-4 h-4 text-sage absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="patient-age"
                      type="number"
                      min="1"
                      max="120"
                      placeholder="e.g., 28"
                      value={age}
                      onChange={(e) => setAge(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 rounded-xl border border-charcoal/15 bg-cream/60 text-sm text-charcoal placeholder:text-charcoal/40 focus:outline-none focus:ring-2 focus:ring-sage focus:border-sage"
                    />
                  </div>
                </div>

                {/* Visit Type */}
                <div className="space-y-1.5">
                  <span className="block text-xs font-semibold uppercase tracking-wider text-charcoal/70">
                    Consultation Mode
                  </span>
                  <div className="grid grid-cols-2 gap-2.5">
                    {booking.visitTypes.map((type, idx) => {
                      const active = visitType === type;
                      const ModeIcon = idx === 0 ? Building2 : Video;
                      return (
                        <button
                          key={type}
                          type="button"
                          onClick={() => setVisitType(type)}
                          className={`py-3 px-3 rounded-xl border text-xs sm:text-sm font-medium transition-all inline-flex items-center justify-center gap-2 ${
                            active
                              ? 'bg-sage-tint border-sage text-sage-dark font-semibold shadow-sm'
                              : 'bg-cream/60 border-charcoal/15 text-charcoal/75 hover:border-sage/40'
                          }`}
                        >
                          <ModeIcon className="w-4 h-4 shrink-0" />
                          <span>{type}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Optional Brief Note */}
                <div className="md:col-span-2 space-y-1.5">
                  <label
                    htmlFor="patient-notes"
                    className="block text-xs font-semibold uppercase tracking-wider text-charcoal/70"
                  >
                    Brief Reason / Note (Optional)
                  </label>
                  <div className="relative">
                    <FileText className="w-4 h-4 text-sage absolute left-3.5 top-3.5 pointer-events-none" />
                    <textarea
                      id="patient-notes"
                      rows={2}
                      placeholder="Optional: mention first-time visit, follow-up, or preferred language (Bangla / English)..."
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-charcoal/15 bg-cream/60 text-sm text-charcoal placeholder:text-charcoal/40 focus:outline-none focus:ring-2 focus:ring-sage focus:border-sage resize-none"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Error Alert */}
            {errorMsg && (
              <div
                role="alert"
                className="p-4 rounded-2xl bg-red-50 border border-red-200 text-red-800 text-sm flex items-start gap-3"
              >
                <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                <span>{errorMsg}</span>
              </div>
            )}

            {/* Submit & Direct WhatsApp Bar */}
            <div className="pt-4 border-t border-charcoal/10 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <p className="text-xs text-charcoal/65 leading-relaxed max-w-md">
                Confirming locks your selected <strong>Date &amp; Time</strong> slot
                immediately and opens a pre-formatted <strong>WhatsApp</strong>{' '}
                message for instant serial verification.
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={quickWhatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-sage-tint text-sage-dark border border-sage/25 text-sm font-semibold hover:bg-sage/15 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Direct WhatsApp Help</span>
                </a>

                <button
                  type="submit"
                  disabled={isSubmitting || isDateClosed || !selectedSlot}
                  className="inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full bg-sage text-white font-semibold text-sm sm:text-base hover:bg-sage-dark disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-soft"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      <span>Confirming &amp; Opening WhatsApp...</span>
                    </>
                  ) : (
                    <>
                      <CheckCircle2 className="w-5 h-5" />
                      <span>
                        {selectedSlot
                          ? `Confirm ${selectedSlot} & WhatsApp`
                          : 'Select a Time Slot'}
                      </span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </form>
        </motion.div>
      </div>

      {/* Confirmation + WhatsApp Preview Modal */}
      <AnimatePresence>
        {confirmationModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-charcoal/50 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setConfirmationModal(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-3xl bg-white border border-charcoal/10 shadow-elevated overflow-hidden"
            >
              <div className="px-6 py-5 bg-sage-tint border-b border-sage/15 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-sage text-white flex items-center justify-center">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-serif text-xl font-semibold text-charcoal">
                      Appointment Slot Reserved
                    </h4>
                    <p className="text-xs text-sage-dark font-medium">
                      Serial ID: {confirmationModal.bookingId}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setConfirmationModal(null)}
                  className="p-2 rounded-full hover:bg-white/70 text-charcoal/70"
                  aria-label="Close confirmation modal"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 space-y-5">
                <div className="grid grid-cols-2 gap-3 text-xs bg-cream p-4 rounded-2xl border border-charcoal/10">
                  <div>
                    <span className="text-charcoal/60 block">Date &amp; Time</span>
                    <strong className="text-charcoal text-sm">
                      {confirmationModal.dateDisplay} • {confirmationModal.timeSlot}
                    </strong>
                  </div>
                  <div>
                    <span className="text-charcoal/60 block">Visit Mode</span>
                    <strong className="text-charcoal text-sm">
                      {confirmationModal.visitType}
                    </strong>
                  </div>
                  <div>
                    <span className="text-charcoal/60 block">Patient</span>
                    <strong className="text-charcoal text-sm">
                      {confirmationModal.patientName}
                    </strong>
                  </div>
                  <div>
                    <span className="text-charcoal/60 block">Concern</span>
                    <strong className="text-charcoal text-sm">
                      {confirmationModal.service}
                    </strong>
                  </div>
                </div>

                {/* WhatsApp Message Preview */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-taupe">
                    <span>WhatsApp Message Preview</span>
                    <button
                      type="button"
                      onClick={handleCopyWhatsappMessage}
                      className="inline-flex items-center gap-1 text-sage hover:text-sage-dark"
                    >
                      {copiedMsg ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                  <pre className="whitespace-pre-wrap font-sans text-xs text-charcoal/85 bg-sage-tint/50 border border-sage/20 rounded-2xl p-4 max-h-44 overflow-y-auto leading-relaxed">
                    {confirmationModal.whatsappMessage}
                  </pre>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href={confirmationModal.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-sage text-white text-sm font-semibold hover:bg-sage-dark transition-colors shadow-soft"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Send via WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setConfirmationModal(null)}
                    className="px-5 py-3.5 rounded-full border border-charcoal/15 text-sm font-medium text-charcoal hover:bg-cream transition-colors"
                  >
                    Done
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
