'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { aboutData, stats, achievements } from '@/lib/data';

export default function About() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.1 });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" as const },
    },
  };

  const statVariants = {
    hidden: { opacity: 0, scale: 0.8, y: 20 },
    visible: (i: number) => ({
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        delay: i * 0.1 + 0.3,
        type: "spring" as const,
        stiffness: 200,
        damping: 15,
      },
    }),
  };

  const achievementVariants = {
    hidden: { opacity: 0, x: -30, rotateY: -10 },
    visible: (i: number) => ({
      opacity: 1,
      x: 0,
      rotateY: 0,
      transition: {
        delay: i * 0.1 + 0.4,
        type: "spring" as const,
        stiffness: 150,
        damping: 15,
      },
    }),
  };

  const focusAreaVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: (i: number) => ({
      opacity: 1,
      scale: 1,
      transition: {
        delay: i * 0.05 + 0.6,
        type: "spring" as const,
        stiffness: 200,
        damping: 15,
      },
    }),
    hover: {
      scale: 1.08,
      y: -3,
      transition: {
        type: "spring" as const,
        stiffness: 400,
        damping: 10,
      },
    },
  };

  // `transition` has to live *inside* the variant it belongs to — as a sibling
  // key it is read as another (unused) variant and the loop never runs.
  const floatingOrbVariants = {
    animate: {
      y: [0, -30, 0],
      scale: [1, 1.1, 1],
      rotate: [0, 5, -5, 0],
      transition: {
        duration: 8,
        repeat: Infinity,
        ease: "easeInOut" as const,
      },
    },
  };

  const floatingOrbVariants2 = {
    animate: {
      y: [0, 30, 0],
      scale: [1, 1.2, 1],
      rotate: [0, -5, 5, 0],
      transition: {
        duration: 10,
        repeat: Infinity,
        ease: "easeInOut" as const,
      },
    },
  };

  const pulseVariants = {
    animate: {
      scale: [1, 1.3, 1],
      opacity: [0.3, 0.6, 0.3],
      transition: {
        duration: 12,
        repeat: Infinity,
        ease: "easeInOut" as const,
      },
    },
  };

  return (
    <section 
      id="about" 
      ref={sectionRef}
      className="min-h-screen flex items-center justify-center section-padding relative overflow-hidden"
    >
      {/* Animated Background Orbs */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-br from-quinary/5 via-transparent to-tertiary/5 pointer-events-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5 }}
      />
      
      <motion.div
        className="absolute -top-40 -right-40 w-80 h-80 rounded-full bg-tertiary/15 blur-3xl pointer-events-none"
        variants={floatingOrbVariants}
        animate="animate"
      />
      
      <motion.div
        className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-quaternary/10 blur-3xl pointer-events-none"
        variants={floatingOrbVariants2}
        animate="animate"
      />

      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 rounded-full bg-quinary/5 blur-3xl pointer-events-none"
        variants={pulseVariants}
        animate="animate"
      />

      <motion.div
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        variants={containerVariants}
        className="max-w-6xl mx-auto w-full relative z-10"
      >
        {/* Header */}
        <motion.div variants={itemVariants} className="text-center mb-12">
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={isInView ? { scale: 1, rotate: 0 } : { scale: 0, rotate: -180 }}
            transition={{ delay: 0.2, type: "spring" as const, stiffness: 200 }}
            className="inline-block px-4 py-1.5 rounded-full glass text-xs font-semibold text-tertiary mb-3 border border-quaternary/20"
          >
            <span className="mr-2">✦</span>
            Introduction
          </motion.div>
          
          <motion.h2
            variants={itemVariants}
            className="text-4xl md:text-5xl font-bold mb-2"
          >
            <span className="gradient-text">About Me</span>
          </motion.h2>

          <motion.p
            variants={itemVariants}
            className="text-tertiary-dark/80 max-w-2xl mx-auto"
          >
            Get to know me better
          </motion.p>
        </motion.div>

        {/* Bio Section */}
        <motion.div 
          variants={itemVariants} 
          className="max-w-4xl mx-auto mb-16"
          whileHover={{ scale: 1.01 }}
          transition={{ type: "spring" as const, stiffness: 300, damping: 20 }}
        >
          <motion.div 
            className="glass rounded-2xl p-8 md:p-10 border border-quaternary/20 relative overflow-hidden group"
            whileHover={{ 
              borderColor: "rgba(198, 172, 143, 0.4)",
              boxShadow: "0 20px 60px rgba(198, 172, 143, 0.15)",
            }}
            transition={{ duration: 0.3 }}
          >
            {/* Animated gradient overlay */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-quaternary/5 via-transparent to-quaternary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
              animate={{
                x: [-100, 100],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "linear",
              }}
            />

            <div className="space-y-4 relative z-10">
              <motion.p 
                className="text-tertiary-dark/80 leading-relaxed text-base md:text-lg"
                whileHover={{ scale: 1.01 }}
                transition={{ duration: 0.2 }}
              >
                {aboutData.bio}
              </motion.p>
              <motion.p 
                className="text-tertiary-dark/70 leading-relaxed text-base md:text-lg"
                whileHover={{ scale: 1.01 }}
                transition={{ duration: 0.2 }}
              >
                {aboutData.longBio}
              </motion.p>
            </div>

            {/* Focus Areas */}
            <div className="mt-6 relative z-10">
              <motion.h4 
                className="text-sm font-semibold text-tertiary mb-3"
                whileHover={{ x: 5 }}
                transition={{ type: "spring" as const, stiffness: 300 }}
              >
                <span className="mr-2 text-quaternary">✦</span>
                Focus Areas
              </motion.h4>
              <div className="flex flex-wrap gap-2">
                {aboutData.focusAreas.map((area, index) => (
                  <motion.span
                    key={index}
                    custom={index}
                    variants={focusAreaVariants}
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                    whileHover="hover"
                    className="px-3 py-1.5 rounded-full text-xs font-medium glass border border-quaternary/20 text-tertiary-dark cursor-pointer hover:text-tertiary transition-colors duration-300"
                  >
                    {area}
                  </motion.span>
                ))}
              </div>
            </div>

            {/* Decorative corner accents */}
            <motion.div 
              className="absolute top-0 right-0 w-16 h-16 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              whileHover={{ scale: 1.1 }}
            >
              <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-quaternary/30 rounded-tr-2xl" />
            </motion.div>
            <motion.div 
              className="absolute bottom-0 left-0 w-16 h-16 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              whileHover={{ scale: 1.1 }}
            >
              <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-quaternary/30 rounded-bl-2xl" />
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Stats Section - No Icons */}
        <motion.div
          variants={containerVariants}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.id}
              custom={index}
              variants={statVariants}
              whileHover={{ 
                y: -8,
                scale: 1.05,
                transition: { type: "spring" as const, stiffness: 300 }
              }}
              className="glass rounded-2xl p-6 text-center border border-quaternary/20 group relative overflow-hidden cursor-pointer"
            >
              {/* Animated background glow */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-quaternary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                animate={{
                  scale: [1, 1.2, 1],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />

              {/* Large Number with gradient */}
              <motion.div 
                className="text-4xl md:text-5xl font-bold gradient-text mb-1 relative z-10"
                whileHover={{ scale: 1.1 }}
                transition={{ type: "spring" as const, stiffness: 300 }}
              >
                {stat.value}
              </motion.div>
              
              {/* Label with decorative dot */}
              <div className="text-sm text-tertiary-dark/70 relative z-10 flex items-center justify-center gap-2">
                <span className="w-1 h-1 rounded-full bg-quaternary/50" />
                {stat.label}
                <span className="w-1 h-1 rounded-full bg-quaternary/50" />
              </div>

              {/* Animated underline — driven by the card's hover, not its own */}
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-quaternary to-tertiary origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 pointer-events-none" />

              {/* Number background */}
              <motion.div
                className="absolute -bottom-4 -right-1 text-7xl font-bold text-quaternary/5 select-none"
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 + 0.5 }}
              >
                {String(index + 1).padStart(2, '0')}
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        {/* Achievements Section - No Icons */}
        <motion.div variants={itemVariants}>
          <motion.h3 
            className="text-2xl font-semibold text-tertiary text-center mb-6"
            whileHover={{ scale: 1.02 }}
            transition={{ type: "spring" as const, stiffness: 300 }}
          >
            <span className="mr-2 text-quaternary">✦</span>
            Achievements
          </motion.h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {achievements.map((achievement, index) => (
              <motion.div
                key={achievement.id}
                custom={index}
                variants={achievementVariants}
                whileHover={{ 
                  y: -8,
                  scale: 1.05,
                  transition: { type: "spring" as const, stiffness: 300 }
                }}
                className="glass rounded-2xl p-6 border border-quaternary/20 hover:border-quaternary/40 transition-all duration-300 text-center group relative overflow-hidden cursor-pointer"
              >
                {/* Animated background glow */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-quaternary/5 to-tertiary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  animate={{
                    scale: [1, 1.2, 1],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />

                {/* Number instead of icon */}
                <motion.div
                  className="text-5xl font-bold gradient-text opacity-20 mb-2 relative z-10"
                  whileHover={{ 
                    scale: 1.1,
                  }}
                  transition={{ duration: 0.3 }}
                >
                  {String(index + 1).padStart(2, '0')}
                </motion.div>

                <motion.h4 
                  className="text-lg font-semibold text-tertiary mb-1 relative z-10"
                  whileHover={{ x: 5 }}
                  transition={{ type: "spring" as const, stiffness: 300 }}
                >
                  {achievement.title}
                </motion.h4>
                <p className="text-sm text-tertiary-dark/70 relative z-10">
                  {achievement.description}
                </p>

                {/* Decorative corner accents */}
                <motion.div 
                  className="absolute top-0 right-0 w-12 h-12 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  whileHover={{ scale: 1.1 }}
                >
                  <div className="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 border-quaternary/20 rounded-tr-2xl" />
                </motion.div>
                <motion.div 
                  className="absolute bottom-0 left-0 w-12 h-12 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  whileHover={{ scale: 1.1 }}
                >
                  <div className="absolute bottom-0 left-0 w-6 h-6 border-b-2 border-l-2 border-quaternary/20 rounded-bl-2xl" />
                </motion.div>

                {/* Animated border glow */}
                <motion.div
                  className="absolute inset-0 rounded-2xl border-2 border-quaternary/0 group-hover:border-quaternary/20 transition-all duration-500"
                  whileHover={{
                    boxShadow: "0 0 30px rgba(198, 172, 143, 0.1)",
                  }}
                />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}