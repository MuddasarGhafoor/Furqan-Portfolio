'use client';

import { useRef, useState, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import { testimonials } from '@/lib/data';

export default function Testimonials() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.1 });
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const autoSlideInterval = 5000; // 5 seconds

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
      transition: { duration: 0.5, ease: "easeOut" as const },
    },
  };

  // Auto-slide. Restarted whenever the slide changes so a manual jump gets a
  // full dwell before the next automatic advance.
  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, autoSlideInterval);

    return () => clearInterval(interval);
  }, [isPaused, activeIndex]);

  const nextTestimonial = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const handleDotClick = (index: number) => {
    setActiveIndex(index);
  };

  // Fixed 5 stars for all testimonials
  const renderStars = () => {
    return (
      <div className="flex gap-1 justify-center">
        {[...Array(5)].map((_, i) => (
          <motion.span
            key={i}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: i * 0.05 + 0.3 }}
            className="text-lg text-quaternary"
          >
            ★
          </motion.span>
        ))}
      </div>
    );
  };

  return (
    <section 
      id="testimonials" 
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

      <div className="max-w-5xl mx-auto w-full relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={isInView ? { scale: 1 } : { scale: 0 }}
            transition={{ delay: 0.2, type: "spring" as const, stiffness: 200 }}
            className="inline-block px-4 py-1.5 rounded-full glass text-xs font-semibold text-tertiary mb-3 border border-quaternary/20"
          >
            <span className="mr-2">✦</span>
            Testimonials
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold mb-2"
          >
            <span className="gradient-text">What People Say</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ delay: 0.2 }}
            className="text-tertiary-dark/80 max-w-2xl mx-auto"
          >
            Real feedback from people I&apos;ve worked with
          </motion.p>
        </motion.div>

        {/* Testimonials Carousel */}
        <div 
          className="relative"
          onPointerEnter={() => setIsPaused(true)}
          onPointerLeave={() => setIsPaused(false)}
          onPointerCancel={() => setIsPaused(false)}
          onFocusCapture={() => setIsPaused(true)}
          onBlurCapture={() => setIsPaused(false)}
        >
          {/* Main Testimonial Card */}
          <div
            key={activeIndex}
            className="testimonial-in glass rounded-3xl p-8 md:p-12 border border-quaternary/20 relative overflow-hidden min-h-[320px] md:min-h-[300px] flex flex-col justify-between"
          >
              {/* Animated gradient background */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-quaternary/5 via-tertiary/5 to-quinary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              />

              {/* Quote icon */}
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2, type: "spring" as const, stiffness: 200 }}
                aria-hidden
                className="text-6xl text-quaternary/10 font-serif absolute top-4 right-6 select-none pointer-events-none"
              >
                &ldquo;
              </motion.div>

              <div className="relative z-10 flex flex-col h-full">
                {/* Stars - Fixed 5 stars */}
                <motion.div 
                  className="mb-4"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                >
                  {renderStars()}
                </motion.div>

                {/* Content - Fixed height */}
                <motion.blockquote
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="text-lg md:text-xl text-tertiary leading-relaxed mb-6 flex-1 flex items-center"
                >
                  &ldquo;{testimonials[activeIndex].content}&rdquo;
                </motion.blockquote>

                {/* Author - Fixed at bottom */}
                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 }}
                  className="flex items-center gap-4 mt-auto pt-4 border-t border-quaternary/10"
                >
                  {/* Avatar Circle with initial */}
                  <div className="w-14 h-14 rounded-full gradient-bg-warm flex items-center justify-center text-primary-darkest font-bold text-xl shadow-lg shadow-quaternary/20 flex-shrink-0">
                    {testimonials[activeIndex].name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-tertiary">
                      {testimonials[activeIndex].name}
                    </h4>
                    <p className="text-sm text-tertiary-dark/70">
                      {testimonials[activeIndex].role}
                    </p>
                  </div>
                </motion.div>
              </div>

              {/* Decorative corner accents */}
              <motion.div 
                className="absolute top-0 right-0 w-16 h-16"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
              >
                <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-quaternary/20 rounded-tr-2xl" />
              </motion.div>
              <motion.div 
                className="absolute bottom-0 left-0 w-16 h-16"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
              >
                <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-quaternary/20 rounded-bl-2xl" />
              </motion.div>
          </div>

          {/* Navigation Controls */}
          <div className="flex justify-center items-center gap-4 mt-8">
            <motion.button
              onClick={prevTestimonial}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="w-12 h-12 rounded-full glass flex items-center justify-center text-tertiary hover:text-quaternary transition-colors duration-300 border border-quaternary/10 hover:border-quaternary/30"
              aria-label="Previous testimonial"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </motion.button>

            {/* Dot Indicators */}
            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <motion.button
                  key={index}
                  onClick={() => handleDotClick(index)}
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.9 }}
                  className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                    activeIndex === index
                      ? 'gradient-bg-warm w-8'
                      : 'bg-quaternary/20 hover:bg-quaternary/40'
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>

            <motion.button
              onClick={nextTestimonial}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="w-12 h-12 rounded-full glass flex items-center justify-center text-tertiary hover:text-quaternary transition-colors duration-300 border border-quaternary/10 hover:border-quaternary/30"
              aria-label="Next testimonial"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </motion.button>
          </div>

          {/* Auto-slide progress bar - FIXED */}
          <motion.div
            className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-32 h-0.5 rounded-full bg-quaternary/20 overflow-hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <motion.div
              key={activeIndex}
              className="h-full gradient-bg-warm rounded-full"
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ 
                duration: autoSlideInterval / 1000,
                ease: "linear",
              }}
            />
          </motion.div>
        </div>

        {/* Bottom decorative text */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-12 text-center"
        >
          <p className="text-xs text-tertiary-dark/40 tracking-widest uppercase">
            <span className="inline-block mx-2">✦</span>
            Trusted by clients worldwide
            <span className="inline-block mx-2">✦</span>
          </p>
        </motion.div>
      </div>
    </section>
  );
}