'use client';

import { motion } from 'framer-motion';
import { personalInfo, socialLinks } from '@/lib/data';
import Typewriter from 'typewriter-effect';
import Image from 'next/image';

// The blob is authored in normalized (0..1) coordinates so the same path can
// drive the SVG outline *and* the CSS clip-path via `objectBoundingBox` units.
// That keeps the photo edge glued to the border at every breakpoint — the two
// used to be authored in different unit systems and drifted apart.
const BLOB_PATH =
  'M0.5 0.056 C0.729 0.056 0.914 0.2 0.914 0.378 C0.914 0.556 0.857 0.733 0.7 0.833 C0.543 0.933 0.329 0.967 0.2 0.867 C0.071 0.767 -0.043 0.622 0.014 0.444 C0.071 0.267 0.271 0.056 0.5 0.056Z';

export default function Home() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' as const },
    },
  };

  const imageVariants = {
    hidden: { opacity: 0, scale: 0.9, rotate: -3 },
    visible: {
      opacity: 1,
      scale: 1,
      rotate: 0,
      transition: {
        duration: 0.8,
        ease: 'easeOut' as const,
        delay: 0.2,
      },
    },
  };

  const socialVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.08 + 0.3,
        type: 'spring' as const,
        stiffness: 200,
        damping: 15,
      },
    }),
  };

  // Fixed positions for particles (no random values, so SSR and the client agree)
  const particlePositions = [
    { top: '20%', left: '10%' },
    { top: '30%', left: '85%' },
    { top: '50%', left: '5%' },
    { top: '70%', left: '90%' },
    { top: '85%', left: '15%' },
    { top: '15%', left: '75%' },
  ];

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center section-padding pt-28 lg:pt-24 relative overflow-hidden"
    >
      {/* Animated Background Orbs */}
      <motion.div
        aria-hidden
        className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-tertiary/10 blur-3xl pointer-events-none"
        animate={{ y: [0, -30, 0], scale: [1, 1.1, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        aria-hidden
        className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-quaternary/10 blur-3xl pointer-events-none"
        animate={{ y: [0, 30, 0], scale: [1, 1.2, 1] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        aria-hidden
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full bg-quinary/5 blur-3xl pointer-events-none"
        animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Blob geometry — declared once for the whole section */}
      <svg aria-hidden className="absolute w-0 h-0" focusable="false">
        <defs>
          <clipPath id="heroBlobClip" clipPathUnits="objectBoundingBox">
            <path d={BLOB_PATH} />
          </clipPath>
          <radialGradient id="heroBlobGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#eae0d5" stopOpacity="0.15" />
            <stop offset="70%" stopColor="#c6ac8f" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#5e503f" stopOpacity="0.05" />
          </radialGradient>
          <linearGradient id="heroBlobBorder" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#c6ac8f" stopOpacity="0.4" />
            <stop offset="30%" stopColor="#eae0d5" stopOpacity="0.8" />
            <stop offset="70%" stopColor="#eae0d5" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#c6ac8f" stopOpacity="0.4" />
          </linearGradient>
        </defs>
      </svg>

      <motion.div
        initial="hidden"
        animate="visible"
        variants={containerVariants}
        className="max-w-6xl mx-auto w-full relative z-10"
      >
        {/*
          One layout for every breakpoint.
          Mobile  (column): image → social links → info
          Desktop (row):    info  → image        → social links
        */}
        <div className="flex flex-col items-center gap-8 lg:flex-row lg:items-center lg:justify-between lg:gap-8">
          {/* INFO */}
          <motion.div
            variants={containerVariants}
            className="order-3 w-full text-center lg:order-1 lg:flex-1 lg:text-left"
          >
            <motion.h1
              variants={itemVariants}
              className="text-3xl sm:text-4xl lg:text-6xl font-bold leading-tight text-tertiary"
            >
              I&apos;m <span className="gradient-text">{personalInfo.name}</span>
            </motion.h1>

            <motion.div
              variants={itemVariants}
              className="text-xl sm:text-2xl lg:text-4xl font-semibold text-tertiary-dark mt-2 min-h-[1.5em]"
            >
              <Typewriter
                options={{
                  strings: personalInfo.roles,
                  autoStart: true,
                  loop: true,
                  delay: 50,
                  deleteSpeed: 30,
                }}
              />
            </motion.div>

            <motion.p
              variants={itemVariants}
              className="text-sm lg:text-base text-tertiary-dark/80 leading-relaxed max-w-lg mx-auto lg:mx-0 mt-4"
            >
              {personalInfo.introduction}
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="flex flex-wrap gap-3 justify-center lg:justify-start mt-6"
            >
              <motion.a
                href={personalInfo.projectsLink}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-3 rounded-full text-sm font-medium gradient-bg-warm text-primary-darkest shadow-lg hover:shadow-glow-quaternary transition-shadow duration-300 flex items-center gap-2"
              >
                <i className="fa-solid fa-folder" aria-hidden />
                Projects
              </motion.a>
              <motion.a
                href={personalInfo.contactLink}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-3 rounded-full text-sm font-medium glass text-tertiary hover:text-quaternary hover:shadow-lg hover:shadow-quaternary/20 transition-all duration-300 flex items-center gap-2 border border-quaternary/20"
              >
                <i className="fa-solid fa-envelope" aria-hidden />
                Contact
              </motion.a>
            </motion.div>
          </motion.div>

          {/* IMAGE */}
          <motion.div
            variants={imageVariants}
            className="order-1 shrink-0 lg:order-2"
          >
            <div className="relative w-64 h-80 lg:w-72 lg:h-96">
              {/* Floating gradient blobs behind the portrait */}
              <motion.div
                aria-hidden
                className="absolute -top-10 -right-10 w-40 h-40 lg:w-48 lg:h-48 rounded-full bg-quaternary/20 blur-3xl pointer-events-none"
                animate={{ scale: [1, 1.2, 1], x: [0, 12, 0], y: [0, -12, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              />
              <motion.div
                aria-hidden
                className="absolute -bottom-10 -left-10 w-32 h-32 lg:w-40 lg:h-40 rounded-full bg-tertiary/20 blur-3xl pointer-events-none"
                animate={{ scale: [1, 1.3, 1], x: [0, -12, 0], y: [0, 12, 0] }}
                transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
              />

              {/*
                Soft glow behind the portrait. framer-motion cannot interpolate a
                raw `d` string — it writes `d="undefined"` and the shape vanishes —
                so the breathing motion is a transform on the <svg> instead.
              */}
              <motion.svg
                aria-hidden
                className="absolute inset-0 w-full h-full pointer-events-none"
                viewBox="0 0 1 1"
                preserveAspectRatio="none"
                fill="none"
                animate={{ scale: [1, 1.04, 1], rotate: [0, 1.5, 0] }}
                transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
              >
                <path d={BLOB_PATH} fill="url(#heroBlobGlow)" />
              </motion.svg>

              {/* Portrait, clipped to the blob */}
              <div
                className="absolute inset-0 overflow-hidden"
                style={{ clipPath: 'url(#heroBlobClip)' }}
              >
                {personalInfo.imageUrl ? (
                  <Image
                    src={personalInfo.imageUrl}
                    alt={personalInfo.name}
                    fill
                    sizes="(max-width: 1024px) 16rem, 18rem"
                    className="object-cover object-top scale-105"
                    priority
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-8xl bg-gradient-to-br from-primary/30 via-secondary/20 to-quinary/10">
                    👨‍💻
                  </div>
                )}
              </div>

              {/* Animated outline — same path as the clip, so it traces the photo edge */}
              <svg
                aria-hidden
                className="absolute inset-0 w-full h-full"
                viewBox="0 0 1 1"
                preserveAspectRatio="none"
                fill="none"
              >
                <motion.path
                  d={BLOB_PATH}
                  stroke="url(#heroBlobBorder)"
                  strokeWidth="2"
                  vectorEffect="non-scaling-stroke"
                  fill="none"
                  strokeDasharray="0.6 2.4"
                  animate={{ strokeDashoffset: [3, 0] }}
                  transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
                />
              </svg>

              {/* Decorative floating particles */}
              {particlePositions.map((pos, i) => (
                <motion.div
                  key={i}
                  aria-hidden
                  className="absolute w-1.5 h-1.5 rounded-full bg-quaternary/40 pointer-events-none"
                  style={{ top: pos.top, left: pos.left }}
                  animate={{
                    y: [0, -20, 0],
                    x: [0, 10 * (i % 2 === 0 ? 1 : -1), 0],
                    opacity: [0, 1, 0],
                  }}
                  transition={{
                    duration: 4 + i * 0.5,
                    repeat: Infinity,
                    delay: i * 0.4,
                    ease: 'easeInOut',
                  }}
                />
              ))}

              {/* Status Badge */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                className="absolute -bottom-3 left-1/2 -translate-x-1/2 px-4 py-1.5 lg:px-5 lg:py-2 rounded-full glass text-[11px] lg:text-xs font-medium flex items-center gap-2 whitespace-nowrap text-tertiary border border-quaternary/20 shadow-lg shadow-quaternary/10"
              >
                <span className="w-1.5 h-1.5 lg:w-2 lg:h-2 rounded-full bg-quaternary animate-pulse" />
                {personalInfo.status}
              </motion.div>
            </div>
          </motion.div>

          {/* SOCIAL LINKS */}
          <motion.div
            variants={containerVariants}
            className="order-2 flex flex-row flex-wrap justify-center gap-3 lg:order-3 lg:flex-col lg:flex-nowrap lg:shrink-0"
          >
            {socialLinks.map((social, index) => (
              <motion.a
                key={social.id}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                custom={index}
                variants={socialVariants}
                whileHover={{
                  y: -4,
                  scale: 1.05,
                  transition: { type: 'spring' as const, stiffness: 300 },
                }}
                whileTap={{ scale: 0.95 }}
                className="relative isolate px-4 py-2 rounded-full glass border border-quaternary/10 text-tertiary hover:text-quaternary text-sm font-medium text-center transition-colors duration-300 group"
              >
                <span className="absolute inset-0 -z-10 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-md bg-quaternary/20" />
                {social.name}
              </motion.a>
            ))}
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
