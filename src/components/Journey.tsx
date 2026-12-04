'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { education, experience } from '@/lib/data';

// Define types
type Education = {
  id: number;
  degree: string;
  institution: string;
  year: string;
  description: string;
};

type Experience = {
  id: number;
  role: string;
  company: string;
  year: string;
  description: string;
};

type JourneyItem = Education | Experience;

export default function Journey() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.1 });
  const [activeTab, setActiveTab] = useState<'experience' | 'education'>('experience');

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" as const },
    },
  };

  const cardVariants = {
    hidden: { 
      opacity: 0, 
      scale: 0.9, 
      rotateY: -10 
    },
    visible: (i: number) => ({
      opacity: 1,
      scale: 1,
      rotateY: 0,
      transition: {
        delay: i * 0.08,
        duration: 0.5,
        type: "spring" as const,
        stiffness: 100,
        damping: 15,
      },
    }),
    hover: {
      y: -10,
      scale: 1.02,
      boxShadow: "0 20px 60px rgba(198, 172, 143, 0.2)",
      transition: {
        type: "spring" as const,
        stiffness: 300,
        damping: 20,
      },
    },
  };

  const currentItems: JourneyItem[] = activeTab === 'experience' ? experience : education;

  const getTitle = (item: JourneyItem) => {
    if (activeTab === 'education' && 'degree' in item) {
      return item.degree;
    }
    if (activeTab === 'experience' && 'role' in item) {
      return item.role;
    }
    return '';
  };

  const getSubtitle = (item: JourneyItem) => {
    if (activeTab === 'education' && 'institution' in item) {
      return item.institution;
    }
    if (activeTab === 'experience' && 'company' in item) {
      return item.company;
    }
    return '';
  };

  return (
    <section 
      id="journey" 
      ref={sectionRef}
      className="min-h-screen flex items-center justify-center section-padding relative overflow-hidden"
    >
      {/* Animated Background Orbs */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-br from-quinary/5 via-transparent to-tertiary/5 pointer-events-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      />
      
      <motion.div
        className="absolute -top-40 -right-40 w-80 h-80 rounded-full bg-tertiary/15 blur-3xl pointer-events-none"
        animate={{
          y: [0, -30, 0],
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      
      <motion.div
        className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-quaternary/10 blur-3xl pointer-events-none"
        animate={{
          y: [0, 30, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 rounded-full bg-quinary/5 blur-3xl pointer-events-none"
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.3, 0.6, 0.3],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <motion.div
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        variants={containerVariants}
        className="max-w-5xl mx-auto w-full relative z-10"
      >
        {/* Header */}
        <motion.div variants={itemVariants} className="text-center mb-10">
          <motion.div
            initial={{ scale: 0 }}
            animate={isInView ? { scale: 1 } : { scale: 0 }}
            transition={{ delay: 0.2, type: "spring" as const, stiffness: 200 }}
            className="inline-block px-4 py-1.5 rounded-full glass text-xs font-semibold text-tertiary mb-3 border border-quaternary/20"
          >
            <i className="fa-solid fa-timeline mr-2" />
            Timeline
          </motion.div>
          
          <motion.h2
            variants={itemVariants}
            className="text-4xl md:text-5xl font-bold mb-2"
          >
            <span className="gradient-text">My Journey</span>
          </motion.h2>

          <motion.p
            variants={itemVariants}
            className="text-tertiary-dark/80 max-w-md mx-auto"
          >
            My educational background and professional experience
          </motion.p>
        </motion.div>

        {/* Tab Switcher */}
        <motion.div
          variants={itemVariants}
          className="flex justify-center gap-2 p-1.5 glass rounded-xl max-w-xs mx-auto mb-10 border border-quaternary/20"
        >
          <button
            onClick={() => setActiveTab('experience')}
            className={`flex-1 px-6 py-2.5 rounded-lg text-sm font-medium transition-all duration-300 flex items-center justify-center gap-2 ${
              activeTab === 'experience'
                ? 'gradient-bg-warm text-primary-darkest shadow-lg shadow-quaternary/30'
                : 'text-tertiary-dark hover:text-tertiary'
            }`}
          >
            <i className="fa-solid fa-briefcase" />
            Experience
          </button>
          <button
            onClick={() => setActiveTab('education')}
            className={`flex-1 px-6 py-2.5 rounded-lg text-sm font-medium transition-all duration-300 flex items-center justify-center gap-2 ${
              activeTab === 'education'
                ? 'gradient-bg-warm text-primary-darkest shadow-lg shadow-quaternary/30'
                : 'text-tertiary-dark hover:text-tertiary'
            }`}
          >
            <i className="fa-solid fa-graduation-cap" />
            Education
          </button>
        </motion.div>

        {/* Cards Grid */}
        <motion.div
          key={activeTab}
          initial="hidden"
          animate="visible"
          variants={containerVariants}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {currentItems.map((item, index) => (
            <motion.div
              key={item.id}
              custom={index}
              variants={cardVariants}
              whileHover="hover"
              className="group relative"
            >
              {/* Card Glow Effect */}
              <div className="absolute -inset-0.5 rounded-2xl bg-gradient-to-r from-quaternary/30 via-tertiary/20 to-quaternary/30 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl" />
              
              <div className="relative glass rounded-2xl p-6 md:p-8 border border-quaternary/20 overflow-hidden h-full min-h-[220px] flex flex-col">
                {/* Animated Number Badge */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 + 0.3 }}
                  className="absolute top-4 right-4 text-5xl font-bold text-quaternary/10 select-none"
                >
                  {String(index + 1).padStart(2, '0')}
                </motion.div>

                {/* Icon Circle */}
                <motion.div
                  whileHover={{ 
                    rotate: 360,
                    scale: 1.1,
                  }}
                  transition={{ 
                    rotate: { duration: 0.6, ease: "easeInOut" },
                    scale: { type: "spring" as const, stiffness: 300 }
                  }}
                  className="w-12 h-12 rounded-full gradient-bg-warm flex items-center justify-center mb-4 text-primary-darkest shadow-lg shadow-quaternary/30"
                >
                  <i className={`fa-solid ${activeTab === 'education' ? 'fa-graduation-cap' : 'fa-briefcase'} text-lg`} />
                </motion.div>

                {/* Header */}
                <div className="flex-1">
                  <h4 className="text-lg md:text-xl font-semibold text-tertiary leading-tight mb-1">
                    {getTitle(item)}
                  </h4>
                  <p className="text-sm text-tertiary-dark/80 mb-3">
                    <i className="fa-solid fa-building mr-2 text-xs opacity-60" />
                    {getSubtitle(item)}
                  </p>

                  {/* Year Badge */}
                  <motion.div
                    whileHover={{ 
                      scale: 1.05,
                      boxShadow: "0 4px 20px rgba(198, 172, 143, 0.2)",
                    }}
                    className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium glass border border-quaternary/20 text-quaternary mb-3"
                  >
                    <i className="fa-regular fa-calendar text-xs" />
                    {item.year}
                  </motion.div>

                  {/* Description */}
                  <p className="text-sm text-tertiary-dark/70 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                {/* Bottom Animated Gradient — driven by the card's hover */}
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-quaternary via-tertiary to-quaternary origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 pointer-events-none" />

                {/* Corner Accents */}
                <motion.div 
                  className="absolute top-0 right-0 w-16 h-16 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  initial={{ scale: 0 }}
                  whileHover={{ scale: 1 }}
                >
                  <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-quaternary/30 rounded-tr-2xl" />
                </motion.div>
                <motion.div 
                  className="absolute bottom-0 left-0 w-16 h-16 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  initial={{ scale: 0 }}
                  whileHover={{ scale: 1 }}
                >
                  <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-quaternary/30 rounded-bl-2xl" />
                </motion.div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}