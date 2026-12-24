// ============================================================================
// COGNITIVE CURE — CENTRALIZED TEMPLATE CONFIGURATION (100% CONFIG-DRIVEN)
// ============================================================================
// Edit ONLY this file (`src/data/data.js`) to rebrand and deploy this site
// for another doctor or clinic in under 10 minutes.
// ============================================================================

import logoWordmark from '../assets/logo-wordmark.jpg';
import logoEmblem from '../assets/logo-emblem.jpg';
import logoNav from '../assets/logo-transparent.png';
import heroImg from '../assets/hero.jpg';
import doctorPortrait from '../assets/doctor-portrait.webp';
import doctorPoster from '../assets/doctor.jpg';
import promotionVideo from '../assets/promotion.mp4';
import mentalHealthBanner from '../assets/mental-health-banner.png';

// Service Images (14 downloaded local assets)
import sleepDisorderImg from '../assets/services/sleep-disorder.jpg';
import sexualDysfunctionImg from '../assets/services/sexual-dysfunction.jpg';
import depressionImg from '../assets/services/depression.jpg';
import panicAttackImg from '../assets/services/panic-attack.jpg';
import angerImg from '../assets/services/anger.webp';
import headacheImg from '../assets/services/headache.jpg';
import addictionImg from '../assets/services/addiction.jpg';
import memoryImg from '../assets/services/memory.jpg';
import autismImg from '../assets/services/autism.jpg';
import adhdImg from '../assets/services/adhd.jpg';
import maniaImg from '../assets/services/mania.jpg';
import therapyImg from '../assets/services/therapy.webp';
import behaviourImg from '../assets/services/behaviour.jpg';
import dementiaImg from '../assets/services/dementia.jpg';

export const CLINIC_DATA = {
  // 1. BRAND & THEME
  theme: {
    primary: '#5E8377',
    softTint: '#EDF2F0',
    cream: '#F9F8F6',
    taupe: '#9A8A73',
    charcoal: '#2D3331',
    enableAmbientMotion: true,
  },

  analytics: {
    // Facebook Meta Pixel Setup:
    // Paste your Meta Pixel ID (e.g. "123456789012345") below.
    // PageView & Schedule (appointment booking) events fire automatically when set.
    metaPixelId: '',
  },

  seo: {
    title: 'Cognitive Cure | Dr. Muntasir Khan — Psychiatrist in South Banasree, Dhaka',
    description:
      'Cognitive Cure is a premier psychiatric and mental health clinic in South Banasree, Rampura, Dhaka led by Dr. Muntasir Khan (MBBS, BCS, MD Psychiatry — NIMH). Fee: BDT 800 (BDT 600 follow-up within 1 month).',
    keywords:
      'Cognitive Cure, Dr. Muntasir Khan, psychiatrist in South Banasree, psychiatrist in Dhaka, Banasree mental health clinic, depression anxiety treatment Dhaka, tele-psychiatry Bangladesh',
    canonicalUrl: 'https://cognitive-cure.web.app/',
  },

  brand: {
    name: 'Cognitive Cure',
    shortName: 'Cognitive Cure',
    tagline: 'Reignite Your Inner Spark',
    faithTagline: 'A service of faith and medicine: Where Allah cures every patient',
    websiteUrl: 'https://cognitive-cure.web.app/',
    logoNav,
    logoWordmark,
    logoEmblem,
    copyright: `© ${new Date().getFullYear()} Cognitive Cure. All rights reserved.`,
  },

  // 2. NAVIGATION
  navigation: {
    links: [
      { label: 'Home', href: '#home' },
      { label: 'Services', href: '#services' },
      { label: 'About Doctor', href: '#about' },
      { label: 'Reviews', href: '#reviews' },
      { label: 'Chambers', href: '#chambers' },
      { label: 'FAQ', href: '#faq' },
    ],
    ctaLabel: 'Book Serial',
    ctaHref: '#booking',
  },

  // 3. HERO SECTION
  hero: {
    eyebrow: 'Psychiatric & Mental Wellness Clinic • South Banasree, Dhaka',
    headline: 'Reignite Your Inner Spark',
    subtitle: 'A service of faith and medicine: Where Allah cures every patient',
    description:
      'Calm, confidential, evidence-based psychiatric care and psychotherapy led by Dr. Muntasir Khan (MBBS, BCS, MD Psychiatry — NIMH). In-person evening consultations in South Banasree and online tele-psychiatry worldwide.',
    primaryCta: { label: 'Book Appointment', href: '#booking' },
    secondaryCta: {
      label: 'WhatsApp Serial',
      href: 'https://wa.me/8801684320857?text=Assalamu%20Alaikum%2C%20I%20would%20like%20to%20book%20an%20appointment%20at%20Cognitive%20Cure.',
    },
    tertiaryCta: { label: 'Explore 14 Services', href: '#services' },
    heroBgImage: heroImg,
    featuredImage: doctorPortrait,
    featuredCaption: 'Dr. Muntasir Khan',
    featuredRole: 'MBBS (Dhaka), BCS (Health), MD (Psychiatry — NIMH)',
    featuredAffiliation: 'Shaheed Suhrawardy Medical College & Hospital',
    feeHighlight: 'Consultation Fee: BDT 800 • Follow-up (within 1 month): BDT 600',
    trustBadges: [
      { icon: 'shield', label: '100% Confidential Care' },
      { icon: 'award', label: 'NIMH Trained Psychiatrist' },
      { icon: 'languages', label: 'Bangla & English Sessions' },
    ],
    quickMetrics: [
      { icon: 'sparkles', value: '14+', label: 'Specialized Services' },
      { icon: 'clock', value: 'Sat–Wed', label: '7:00 PM – 11:00 PM' },
      { icon: 'video', value: '24/7', label: 'Online Tele-Psychiatry' },
    ],
  },

  // 4. CARE PILLARS & CONSULTATION JOURNEY
  carePillarsSection: {
    eyebrow: 'Why Patients Trust Cognitive Cure',
    title: 'Compassionate Psychiatry Rooted in Clinical Rigor & Dignity',
    subtitle:
      'Every consultation combines diagnostic precision, individualized medication & psychotherapy planning, and respectful privacy for individuals and families.',
    pillars: [
      {
        id: 'confidentiality',
        icon: 'shield',
        title: 'Strict Clinical Confidentiality',
        description:
          'Private chamber atmosphere in South Banasree and encrypted online sessions so you can speak openly without stigma or hesitation.',
      },
      {
        id: 'evidence-based',
        icon: 'brain',
        title: 'Evidence-Based + Holistic Care',
        description:
          'Balanced treatment plans combining modern psychiatric medicine, Cognitive Behavioral Therapy (CBT), lifestyle guidance, and faith-sensitive support.',
      },
      {
        id: 'bilingual',
        icon: 'globe',
        title: 'Bangla & English Worldwide',
        description:
          'Seamless in-person chamber visits in Dhaka plus flexible tele-psychiatry consultations for patients across Bangladesh and abroad.',
      },
      {
        id: 'family-centered',
        icon: 'heart',
        title: 'Family & Caregiver Support',
        description:
          'Dedicated psychoeducation and guidance for parents, spouses, and caregivers navigating autism, ADHD, addiction recovery, or dementia care.',
      },
    ],
    stepsTitle: 'How Your Consultation Works',
    steps: [
      {
        step: '01',
        icon: 'calendar',
        title: 'Pick Date & Lock Your Time Slot',
        detail:
          'Choose any open day (Saturday to Wednesday, 7:00 PM – 11:00 PM BD Time) and reserve an available 30-minute slot—preventing double bookings.',
      },
      {
        step: '02',
        icon: 'whatsapp',
        title: 'Instant WhatsApp Serial Confirmation',
        detail:
          'Your chosen date and time slot is secured immediately and prepares a pre-filled WhatsApp message for instant confirmation with our clinic assistant.',
      },
      {
        step: '03',
        icon: 'stethoscope',
        title: 'Calm Evaluation & Care Plan',
        detail:
          'Meet Dr. Muntasir Khan in-person at South Banasree or online to receive a clear diagnosis, therapy roadmap, and follow-up guidance.',
      },
    ],
  },

  // 5. SERVICES SECTION (ALL 14 SERVICES FROM cognitive-cure.web.app)
  servicesSection: {
    eyebrow: 'Specialized Clinical Care',
    title: 'Comprehensive Mental Health Services',
    subtitle:
      'Browse all 14 specialized psychiatric and counseling services. Click any card to pre-select it in the appointment scheduler.',
    categories: [
      { label: 'All', icon: 'grid' },
      { label: 'Mood & Anxiety', icon: 'sun' },
      { label: 'Child & Behavioral', icon: 'puzzle' },
      { label: 'Therapy & Support', icon: 'heart' },
    ],
    searchPlaceholder: 'Search a condition (e.g., sleep, anxiety, ADHD, addiction)...',
    cardCtaLabel: 'Book This Service',
    services: [
      {
        id: 'sleep-disorders',
        title: 'Sleep Disorders',
        category: 'Mood & Anxiety',
        icon: 'moon',
        focusTag: 'Insomnia • Circadian & Sleep Apnea',
        image: sleepDisorderImg,
        description:
          'Regain restful nights with tailored solutions for insomnia, sleep apnea, and other sleep disturbances. Cognitive Cure utilizes advanced diagnostics to uncover underlying causes, offering personalized treatment plans that may include cognitive-behavioral therapy, lifestyle modifications, and medication management.',
      },
      {
        id: 'sexual-dysfunction',
        title: 'Sexual Dysfunction',
        category: 'Therapy & Support',
        icon: 'shield',
        focusTag: 'Confidential • Holistic Medical & CBT Care',
        image: sexualDysfunctionImg,
        description:
          'Address intimate concerns with confidential consultations and effective treatments for issues like erectile dysfunction and low libido. Cognitive Cure provides a holistic approach, combining medical interventions, psychotherapy, and lifestyle adjustments to restore sexual health and confidence.',
      },
      {
        id: 'depression-anxiety',
        title: 'Depression & Anxiety',
        category: 'Mood & Anxiety',
        icon: 'cloudSun',
        focusTag: 'Mood Recovery • CBT & Mindfulness',
        image: depressionImg,
        description:
          'Find relief from overwhelming emotions through personalized therapy sessions and evidence-based interventions. Cognitive Cure offers compassionate support and utilizes a variety of therapeutic modalities, including cognitive-behavioral therapy (CBT), mindfulness-based techniques, and medication management, to help individuals manage symptoms and regain emotional balance.',
      },
      {
        id: 'phobias-panic-attacks',
        title: 'Phobias & Panic Attacks',
        category: 'Mood & Anxiety',
        icon: 'heartPulse',
        focusTag: 'Exposure Therapy • Panic Relief',
        image: panicAttackImg,
        description:
          "Overcome paralyzing fears and anxiety attacks with Cognitive Cure's supportive guidance and proven coping strategies. Through exposure therapy, relaxation techniques, and cognitive restructuring, individuals learn to confront their fears gradually and develop skills to manage panic symptoms effectively.",
      },
      {
        id: 'anger-management',
        title: 'Anger Management',
        category: 'Child & Behavioral',
        icon: 'flame',
        focusTag: 'Emotional Regulation • Conflict Skills',
        image: angerImg,
        description:
          "Learn to manage anger constructively with Cognitive Cure's techniques for emotional regulation and conflict resolution. Drawing from cognitive-behavioral principles and mindfulness practices, therapy sessions focus on identifying triggers, developing coping strategies, and fostering healthier communication patterns.",
      },
      {
        id: 'pain-headache-management',
        title: 'Pain & Headache Management',
        category: 'Mood & Anxiety',
        icon: 'activity',
        focusTag: 'Mind-Body • Migraine & Chronic Pain',
        image: headacheImg,
        description:
          'Alleviate chronic pain and headaches through holistic approaches that target the mind-body connection. Cognitive Cure employs a multidisciplinary approach, integrating pain management techniques such as biofeedback, relaxation training, and physical therapy to reduce pain perception and improve overall well-being.',
      },
      {
        id: 'addiction-counseling',
        title: 'Addiction Counseling',
        category: 'Therapy & Support',
        icon: 'lifeBuoy',
        focusTag: 'Recovery • Relapse Prevention',
        image: addictionImg,
        description:
          'Break free from substance dependence with compassionate counseling and comprehensive addiction treatment plans. Cognitive Cure offers individualized care, combining psychoeducation, motivational interviewing, and relapse prevention strategies to support individuals on their journey to recovery.',
      },
      {
        id: 'memory-enhancement',
        title: 'Memory Enhancement',
        category: 'Therapy & Support',
        icon: 'sparkles',
        focusTag: 'Cognitive Rehab • Recall & Focus',
        image: memoryImg,
        description:
          'Enhance cognitive function and memory recall with tailored strategies and brain-training techniques. Cognitive Cure provides personalized cognitive rehabilitation programs, incorporating memory exercises, lifestyle modifications, and medication management to optimize cognitive performance.',
      },
      {
        id: 'autism-spectrum-disorders',
        title: 'Autism Spectrum Disorders (ASD)',
        category: 'Child & Behavioral',
        icon: 'puzzle',
        focusTag: 'Child & Family Support • Skill Building',
        image: autismImg,
        description:
          "Navigate the challenges of ASD with Cognitive Cure's specialized support for individuals and families, promoting understanding and empowerment. Through psychoeducation, behavior modification strategies, and family counseling, Cognitive Cure helps individuals with ASD develop essential skills and thrive in their environment.",
      },
      {
        id: 'adhd-ocd-management',
        title: 'ADHD & OCD Management',
        category: 'Child & Behavioral',
        icon: 'target',
        focusTag: 'Attention • Compulsion & Routine Control',
        image: adhdImg,
        description:
          'Develop coping skills and strategies to manage symptoms of ADHD and OCD, fostering greater focus and control. Cognitive Cure offers a combination of psychoeducation, cognitive-behavioral therapy (CBT), and medication management to address symptom severity and improve daily functioning.',
      },
      {
        id: 'schizophrenia-mania',
        title: 'Schizophrenia & Mania',
        category: 'Mood & Anxiety',
        icon: 'brain',
        focusTag: 'Bipolar Stability • Psychosocial Care',
        image: maniaImg,
        description:
          'Receive personalized treatment plans for schizophrenia and manic episodes, restoring stability and well-being. Cognitive Cure utilizes a combination of medication management, psychotherapy, and psychosocial interventions to reduce symptom severity, prevent relapse, and enhance quality of life.',
      },
      {
        id: 'psychotherapy-counseling',
        title: 'Psychotherapy & Counseling',
        category: 'Therapy & Support',
        icon: 'messageHeart',
        focusTag: 'CBT • Psychodynamic & Interpersonal',
        image: therapyImg,
        description:
          "Explore underlying issues and develop coping mechanisms through individualized therapy sessions in a supportive environment. Cognitive Cure offers various therapeutic approaches, including psychodynamic therapy, cognitive-behavioral therapy (CBT), and interpersonal therapy, tailored to each individual's needs and goals.",
      },
      {
        id: 'behavioral-medicine',
        title: 'Behavioral Medicine',
        category: 'Child & Behavioral',
        icon: 'compass',
        focusTag: 'Habit Change • Stress Management',
        image: behaviourImg,
        description:
          'Address behavioral patterns affecting health and well-being, with targeted interventions for sustainable change. Cognitive Cure employs behavioral modification techniques, lifestyle coaching, and stress management strategies to promote healthier habits and improve overall health outcomes.',
      },
      {
        id: 'dementia-care',
        title: 'Dementia Care',
        category: 'Therapy & Support',
        icon: 'users',
        focusTag: 'Geriatric Care • Caregiver Guidance',
        image: dementiaImg,
        description:
          'Provide compassionate care and support for individuals living with dementia, focusing on dignity and quality of life. Cognitive Cure collaborates with caregivers and families to develop personalized care plans, integrating cognitive stimulation activities, caregiver support services, and community resources to enhance the well-being of individuals with dementia.',
      },
    ],
  },

  // 6. ABOUT THE DOCTOR
  doctor: {
    eyebrow: 'Meet Your Psychiatrist',
    quote: "Don't Ignore Your Mental Health",
    name: 'Dr. Muntasir Khan',
    firstName: 'Muntasir',
    lastName: 'Khan',
    specialtyTitle: 'Psychiatrist & Mental Health Specialist',
    credentials: 'MBBS (Dhaka), BCS (Health), MD (Psychiatry, NIMH — Dhaka)',
    affiliation: 'Psychiatrist, Shaheed Suhrawardy Medical College & Hospital',
    leadText:
      "Cognitive Cure is your partner in mental wellness. Led by Dr. Muntasir Khan, a trusted expert in psychiatry, we provide personalized care for a wide range of mental health needs. From anxiety to addiction, we're here to help you find clarity, balance, and peace of mind. Welcome to a brighter tomorrow with Cognitive Cure.",
    bioParagraphs: [
      'Dr. Muntasir Khan is a compassionate and highly skilled psychiatrist dedicated to enhancing mental health and well-being. With a background in MBBS (Dhaka), BCS (Health) and MD (Psychiatry, National Institute of Mental Health, Dhaka), he specializes in treating brain and mental disorders with a focus on areas such as addiction, autism, schizophrenia, and more.',
      'As a trusted authority in the field, Dr. Muntasir Khan is committed to delivering comprehensive and compassionate support to his patients. With Cognitive Cure, he offers a beacon of hope and healing for those seeking effective solutions for their mental health needs.',
      'We offer online tele-psychiatry services with 24/7 appointment availability, tailored for both Bangla and English-speaking individuals around the globe.',
    ],
    academicTimeline: [
      {
        icon: 'graduation',
        title: 'MD in Psychiatry',
        org: 'National Institute of Mental Health (NIMH), Dhaka',
      },
      {
        icon: 'award',
        title: 'BCS (Health) Cadre',
        org: 'Ministry of Health & Family Welfare, Bangladesh',
      },
      {
        icon: 'stethoscope',
        title: 'MBBS',
        org: 'University of Dhaka',
      },
      {
        icon: 'building',
        title: 'Consultant Psychiatrist',
        org: 'Shaheed Suhrawardy Medical College & Hospital',
      },
    ],
    highlights: [
      { icon: 'award', label: 'Qualification', value: 'MD (Psychiatry), NIMH' },
      { icon: 'languages', label: 'Languages', value: 'Bangla & English' },
      { icon: 'video', label: 'Care Modes', value: 'In-Person & Tele-Psychiatry' },
    ],
    photo: doctorPortrait,
    posterImage: doctorPoster,
    introVideo: promotionVideo,
    videoCaption: 'Introduction to Cognitive Cure & Mental Wellness',
  },

  // 7. GOOGLE REVIEWS SLIDER (LIVE AUTO-SYNC READY)
  reviewsSection: {
    eyebrow: 'Verified Patient Feedback',
    title: 'Trusted by Patients & Families',
    subtitle:
      'Rated 5.0 out of 5 stars on Google for calm, attentive, and evidence-based psychiatric care in South Banasree, Dhaka.',
    profileName: 'Dr Muntasir Khan (Psychiatrist)',
    rating: 5.0,
    totalReviews: 46,
    autoPlayMs: 5500,
    // AUTO-SYNC ALL 46+ EXISTING & NEW GOOGLE REVIEWS:
    // MULTI-CLIENT GOOGLE REVIEWS AUTO-SYNC (WORKS WITH YOUR OWN GMAIL):
    // Option A (Recommended for all your clients): Set `PLACES_API_KEY` once in your
    //   Google Cloud / Apps Script Script Properties. Change `googlePlaceQuery` (or `googlePlaceId`)
    //   below for each doctor — Apps Script resolves the clinic, updates live rating & count (46 -> 47...),
    //   and auto-archives new reviews into the Google Sheet "Reviews" tab.
    // Option B: Paste a Featurable widget URL below if using Featurable.
    googlePlaceId: '',
    googlePlaceQuery: 'Dr Muntasir Khan (Psychiatrist), Block L, House 4 Rd 7, Dhaka 1219',
    featurableWidgetUrl: '',
    featurableApiKey: '',
    googleProfileUrl:
      'https://www.google.com/maps/search/?api=1&query=Dr+Muntasir+Khan+Psychiatrist+South+Banasree+Dhaka&query_place_id=0x3755b9fed41d3aad:0xef43183accb7c8ac',
    googleMapsListingUrl:
      'https://www.google.com/maps/place/Dr+Muntasir%27s+Chamber+(Brain+%26+Mental+Disorder+Specialist)/@23.7592962,90.4422358,17z/data=!4m8!3m7!1s0x3755b9fed41d3aad:0xef43183accb7c8ac!8m2!3d23.7592962!4d90.4422358!9m1!1b1!16s%2Fg%2F11v_3x0_6t',
    readAllLabel: 'Read All Reviews on Google',
    writeReviewLabel: 'Leave a Google Review',
    verifiedSubtitle: 'Verified Google Reviews',
    // Verified feedback themes highlighted across Dr. Muntasir Khan's public listings
    verifiedThemes: [
      {
        id: 'theme-1',
        icon: 'heart',
        tag: 'Patient Care & Listening',
        rating: 5,
        text: 'Patients and families consistently highlight Dr. Muntasir Khan’s calm, unhurried approach—taking time to listen carefully without judgment before explaining every step of treatment.',
        source: '5.0 ★ Google Feedback',
      },
      {
        id: 'theme-2',
        icon: 'brain',
        tag: 'Clinical Clarity & Counseling',
        rating: 5,
        text: 'Reviewers commend his balanced combination of evidence-based medication and thoughtful psychotherapy for anxiety, depression, OCD, sleep disorders, and family concerns.',
        source: '5.0 ★ Google Feedback',
      },
      {
        id: 'theme-3',
        icon: 'shield',
        tag: 'Private & Supportive Care',
        rating: 5,
        text: 'Visitors to the South Banasree chamber appreciate the private, respectful environment and responsive serial coordination for both in-person and online tele-psychiatry visits.',
        source: '5.0 ★ Google Feedback',
      },
    ],
  },

  // 8. CHAMBER LOCATIONS & MAPS
  chambersSection: {
    eyebrow: 'Clinic & Chambers',
    title: 'Chamber Locations & Visiting Hours',
    subtitle:
      'Visit our calm, private psychiatric chamber in South Banasree, Rampura, Dhaka, or reach our partner hospital schedule.',
  },
  chambers: [
    {
      id: 'cognitive-cure-banasree',
      isPrimary: true,
      bookable: true,
      badge: 'Primary Chamber',
      name: 'Cognitive Cure — South Banasree',
      shortName: 'Cognitive Cure (South Banasree)',
      addressLine: 'House 4, Road 7, Block L, Dakkhin (South) Banasree, Rampura, Dhaka',
      directionsNote:
        'Located on Road 7, Block L in South Banasree, Rampura — easily accessible from Rampura Bridge, Meradia, Khilgaon, and Aftabnagar.',
      visitingHours: '7:00 PM – 11:00 PM',
      openDays: 'Saturday, Sunday, Monday, Tuesday, Wednesday',
      closedDays: 'Thursday & Friday Closed',
      consultationFee: 'BDT 800',
      followUpFee: 'BDT 600 (Follow-up within 1 month)',
      phone: '+880 1684 320857',
      mapEmbedUrl:
        'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3651.665743999037!2d90.4422342!3d23.759296199999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755b9d1c43e64bb%3A0x40ae0c0e3dabf59e!2sCognitive%20Cure!5e0!3m2!1sen!2sbd!4v1714626423597!5m2!1sen!2sbd',
      mapDirectionsUrl:
        'https://www.google.com/maps/search/?api=1&query=23.7592962,90.4422342',
    },
    {
      id: 'dr-muntasir-farazy',
      isPrimary: false,
      bookable: false,
      badge: 'Evening Hospital Chamber',
      name: "Dr. Muntasir's Chamber — Farazy Hospital, Banasree",
      shortName: 'Farazy Hospital (Banasree)',
      addressLine: 'Bhaban 2, House #61/1, Road #04, Block-G, Banasree, Rampura, Dhaka',
      directionsNote:
        'Convenient Banasree Block-G hospital chamber for late-afternoon consultations prior to Cognitive Cure evening hours.',
      visitingHours: '4:00 PM – 7:00 PM',
      openDays: 'Sunday, Monday & Tuesday',
      closedDays: 'Wed, Thu, Fri & Sat Closed',
      consultationFee: 'Hospital Standard Fee',
      phone: '+880 1905 597001',
      mapEmbedUrl:
        "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d912.9164359997593!2d90.44223579999999!3d23.759296199999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755b9fed41d3aad%3A0xef43183accb7c8ac!2sDr%20Muntasir's%20Chamber%20(Brain%20%26%20Mental%20Disorder%20Specialist)!5e0!3m2!1sen!2sbd!4v1715101737810!5m2!1sen!2sbd",
      mapDirectionsUrl:
        'https://www.google.com/maps/search/?api=1&query=23.7592962,90.4422358',
    },
  ],

  // 8. SMART APPOINTMENT BOOKING & WHATSAPP CONFIRMATION
  bookingSection: {
    eyebrow: 'Smart Serial & WhatsApp Booking',
    title: 'Book Your Appointment',
    subtitle:
      'Select your preferred date and time slot in Bangladesh Time. Confirmed serials are locked immediately and sent straight to WhatsApp.',
  },
  booking: {
    // GOOGLE SHEETS CONNECTION (2-Minute Setup):
    // 1. Create a Google Sheet -> Extensions -> Apps Script -> paste `google-apps-script.js`.
    // 2. Deploy -> New deployment -> Web app (Execute as: Me | Who has access: Anyone).
    // 3. Paste the Web App URL inside `googleScriptUrl` below and rebuild/deploy.
    googleScriptUrl: '',
    localStorageKey: 'cognitive_cure_bookings_v1',
    // Keep [] so all open slots start available and only actual booked slots lock per date & time.
    demoPrebookedSlots: [],

    timezone: 'Asia/Dhaka',
    timezoneShortLabel: 'BD Time',
    // 0=Sun, 1=Mon, 2=Tue, 3=Wed, 4=Thu, 5=Fri, 6=Sat
    closedDays: [4, 5],
    closedDaysLabel: 'Thursday & Friday',
    unavailableTitle: 'Doctor is unavailable on Thursday & Friday',
    unavailableMessage:
      'Chamber consultations are closed every Thursday and Friday. Please select any day from Saturday to Wednesday between 7:00 PM and 11:00 PM (BD Time).',

    openMinutes: 19 * 60, // 7:00 PM
    closeMinutes: 23 * 60, // 11:00 PM
    hoursLabel: '7:00 PM – 11:00 PM',
    openLabel: 'Available Today',
    closedLabel: 'Available Today',
    offDayLabel: 'Unavailable Today',
    availableTodayLabel: 'Available Today',
    unavailableTodayLabel: 'Unavailable Today',
    scheduleStatusBadge: 'Live BD Schedule • Instant Slot Lock',
    feeSummaryText: 'New Visit: BDT 800 • Follow-up (within 1 month): BDT 600',

    timeSlots: [
      { label: '7:00 PM', minutes24h: 19 * 60 },
      { label: '7:30 PM', minutes24h: 19 * 60 + 30 },
      { label: '8:00 PM', minutes24h: 20 * 60 },
      { label: '8:30 PM', minutes24h: 20 * 60 + 30 },
      { label: '9:00 PM', minutes24h: 21 * 60 },
      { label: '9:30 PM', minutes24h: 21 * 60 + 30 },
      { label: '10:00 PM', minutes24h: 22 * 60 },
      { label: '10:30 PM', minutes24h: 22 * 60 + 30 },
    ],

    visitTypes: ['In-Person Chamber', 'Online Tele-Psychiatry'],
    defaultService: 'Depression & Anxiety',

    autoOpenWhatsappOnSubmit: true,

    whatsappNumber: '8801684320857',
    quickWhatsappGreeting:
      'Assalamu Alaikum, I would like assistance booking a consultation with Dr. Muntasir Khan at Cognitive Cure.',
    buildWhatsappMessage: ({
      bookingId,
      dateDisplay,
      timeSlot,
      patientName,
      phone,
      age,
      visitType,
      service,
      chamber,
      notes,
    }) =>
      [
        `Assalamu Alaikum, I have booked an appointment at *Cognitive Cure*:`,
        ``,
        bookingId ? `*Serial / Booking ID:* ${bookingId}` : null,
        `*Patient Name:* ${patientName}`,
        `*Phone:* ${phone}`,
        age ? `*Age:* ${age} years` : null,
        `*Date:* ${dateDisplay}`,
        `*Time Slot:* ${timeSlot} (BD Time)`,
        `*Visit Type:* ${visitType}`,
        `*Concern / Service:* ${service}`,
        `*Chamber:* ${chamber}`,
        notes ? `*Brief Note:* ${notes}` : null,
        ``,
        `Kindly confirm my serial. JazakAllahu Khairan.`,
      ]
        .filter((line) => line !== null)
        .join('\n'),
  },

  // 9. PATIENT FAQ SECTION
  faqSection: {
    eyebrow: 'Patient Information',
    title: 'Frequently Asked Questions',
    subtitle:
      'Clear answers about confidentiality, chamber hours, online tele-psychiatry, and how our date-and-time serial booking works.',
    faqs: [
      {
        icon: 'lock',
        question: 'Are my psychiatric consultations and personal details kept confidential?',
        answer:
          'Yes, 100%. Every consultation—whether in-person at South Banasree or online—is strictly private. Your personal details and clinical notes are protected and never displayed publicly.',
      },
      {
        icon: 'clock',
        question: 'What is the consultation fee, and which days is Cognitive Cure open?',
        answer:
          'At Cognitive Cure (House 4, Road 7, Block L, South Banasree), the consultation fee is BDT 800 for a new visit and BDT 600 for a follow-up visit within 1 month. Dr. Muntasir Khan sees patients from Saturday to Wednesday, 7:00 PM to 11:00 PM (BD Time), and is closed Thursday and Friday.',
      },
      {
        icon: 'calendar',
        question: 'How does the date & time slot booking + WhatsApp confirmation work?',
        answer:
          'Choose your preferred open date and an available 30-minute time slot, enter your details, and submit. Your slot is immediately locked by date and time so nobody else can double-book it, and a pre-filled WhatsApp confirmation opens for quick verification with our clinic assistant.',
      },
      {
        icon: 'video',
        question: 'Can I book an online consultation if I live outside Dhaka or abroad?',
        answer:
          'Yes. Select "Online Tele-Psychiatry" in the booking form. Cognitive Cure provides tele-psychiatry sessions in both Bangla and English for patients across Bangladesh and worldwide.',
      },
      {
        icon: 'users',
        question: 'Can family members accompany a patient or book on their behalf?',
        answer:
          'Yes. Parents, spouses, or caregivers are welcome to book an appointment on behalf of a loved one—especially for child/adolescent behavioral care, autism spectrum support, addiction counseling, or dementia care.',
      },
    ],
  },

  // 10. CONTACT & FOOTER
  contact: {
    phoneDisplay: '+880 1684 320857',
    phoneRaw: '+8801684320857',
    whatsappDisplay: '+880 1684 320857',
    whatsappLink: 'https://wa.me/8801684320857',
    email: 'cogcure.bd@gmail.com',
    socials: [
      {
        label: 'Facebook',
        href: 'https://www.facebook.com/CogCure',
        platform: 'facebook',
      },
      {
        label: 'LinkedIn',
        href: 'https://www.linkedin.com/company/cognitive-cure/',
        platform: 'linkedin',
      },
      {
        label: 'Email',
        href: 'mailto:cogcure.bd@gmail.com',
        platform: 'email',
      },
    ],
  },

  footer: {
    heading: 'Delivering Excellence in Mental Health Care',
    subheading:
      "World Mental Health Day — 'Mental health is a universal human right.' Compassionate psychiatric care in South Banasree, Dhaka & online.",
    bannerImage: mentalHealthBanner,
    vCardLabel: 'Save Contact (.vcf)',
    quickLinksTitle: 'Navigation',
    contactTitle: 'Clinic Contact',
    hoursSummary: 'Sat – Wed: 7:00 PM – 11:00 PM (BD Time) • Thu & Fri Closed',
    chamberAddress: 'House 4, Road 7, Block L, Dakkhin (South) Banasree, Rampura, Dhaka',
    developerCredit: {
      prefix: 'Built with ❤️ by ',
      name: 'Suzaul Haque',
      url: 'https://suzualhaque.vercel.app/',
    },
  },
};
