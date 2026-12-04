'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { services } from '@/lib/data';

export default function Services() {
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
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring" as const,
        stiffness: 150,
        damping: 20,
      },
    },
  };

  return (
    <section 
      id="services" 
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
        className="absolute -top-40 -right-40 w-80 h-80 rounded-full bg-quaternary/10 blur-3xl pointer-events-none"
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
        className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-tertiary/10 blur-3xl pointer-events-none"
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

      <div className="max-w-6xl mx-auto w-full relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={isInView ? { scale: 1 } : { scale: 0 }}
            transition={{ delay: 0.2, type: "spring" as const, stiffness: 200 }}
            className="inline-block px-4 py-1.5 rounded-full glass text-xs font-semibold text-tertiary mb-3 border border-quaternary/20"
          >
            <span className="mr-2">✦</span>
            What I Do
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold mb-2"
          >
            <span className="gradient-text">Services</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ delay: 0.2 }}
            className="text-tertiary-dark/80 max-w-2xl mx-auto"
          >
            Transforming ideas into exceptional digital experiences
          </motion.p>
        </motion.div>

        {/* Services Grid - Alternating Layout */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="space-y-6 md:space-y-8"
        >
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              variants={itemVariants}
              custom={index}
              className={`flex flex-col ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} gap-6 md:gap-8 items-center group`}
            >
              {/* Number - Large and prominent */}
              <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.5 }}
                transition={{ delay: index * 0.1 + 0.3, type: "spring" as const, stiffness: 200 }}
                className={`w-full md:w-20 shrink-0 text-center ${
                  index % 2 === 0 ? 'md:text-right' : 'md:text-left'
                }`}
              >
                <span className="text-6xl md:text-7xl font-bold gradient-text opacity-30">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </motion.div>

              {/* Content Card */}
              <motion.div
                whileHover={{ 
                  scale: 1.02,
                  x: index % 2 === 0 ? 10 : -10,
                  transition: { type: "spring" as const, stiffness: 300 }
                }}
                className="flex-1 glass rounded-2xl p-6 md:p-8 border border-quaternary/10 hover:border-quaternary/30 transition-all duration-300 relative overflow-hidden group/card"
              >
                {/* Animated gradient background */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-quaternary/5 via-tertiary/5 to-quinary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                />

                {/* Decorative line */}
                <div
                  className={`absolute top-0 ${
                    index % 2 === 0 ? 'left-0' : 'right-0'
                  } w-1 h-full gradient-bg-warm origin-top scale-y-0 group-hover/card:scale-y-100 transition-transform duration-500 pointer-events-none`}
                />

                <div className="relative z-10 pl-0 md:pl-4">
                  {/* Title */}
                  <h3 className="text-xl md:text-2xl font-bold text-tertiary group-hover/card:text-tertiary-light transition-colors duration-300 mb-2">
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm md:text-base text-tertiary-dark/70 leading-relaxed">
                    {service.description}
                  </p>

                </div>

                {/* Decorative corner accent */}
                <div className="absolute top-3 right-3 w-8 h-8 opacity-0 group-hover/card:opacity-100 transition-opacity duration-500 pointer-events-none">
                  <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-quaternary/20 rounded-tr-2xl" />
                </div>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom decorative element */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-16 text-center"
        >
          <div className="inline-flex items-center gap-4 text-xs text-tertiary-dark/30">
            <span className="w-12 h-px gradient-bg-warm" />
            <span className="tracking-widest uppercase">Let&apos;s Build Together</span>
            <span className="w-12 h-px gradient-bg-warm" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}