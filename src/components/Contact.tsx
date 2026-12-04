'use client';

import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { contactData } from '@/lib/data';

export default function Contact() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.1 });
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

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

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setIsSubmitted(false), 3000);
    }, 1500);
  };

  return (
    <section 
      id="contact" 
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

      <div className="max-w-4xl mx-auto w-full relative z-10">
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
            Get in Touch
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold mb-2"
          >
            <span className="gradient-text">Let&apos;s Talk</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ delay: 0.2 }}
            className="text-tertiary-dark/80 max-w-2xl mx-auto"
          >
            Have a project in mind? Let&apos;s work together
          </motion.p>
        </motion.div>

        {/* Contact Cards - Unique Layout */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8"
        >
          {/* Email Card */}
          <motion.a
            href={`mailto:${contactData.email}`}
            variants={itemVariants}
            whileHover={{ 
              y: -5,
              scale: 1.02,
              transition: { type: "spring" as const, stiffness: 300 }
            }}
            className="glass rounded-2xl p-6 border border-quaternary/10 hover:border-quaternary/30 transition-all duration-300 text-center group cursor-pointer"
          >
            <div className="w-14 h-14 rounded-full gradient-bg-warm flex items-center justify-center mx-auto mb-3 text-primary-darkest shadow-lg shadow-quaternary/20 group-hover:scale-110 transition-transform duration-300">
              <i className="fa-solid fa-envelope text-xl" />
            </div>
            <h4 className="text-sm font-semibold text-tertiary mb-1">Email</h4>
            <p className="text-xs text-tertiary-dark/70 break-all">{contactData.email}</p>
          </motion.a>

          {/* Phone Card */}
          <motion.a
            href={`tel:${contactData.phone}`}
            variants={itemVariants}
            whileHover={{ 
              y: -5,
              scale: 1.02,
              transition: { type: "spring" as const, stiffness: 300 }
            }}
            className="glass rounded-2xl p-6 border border-quaternary/10 hover:border-quaternary/30 transition-all duration-300 text-center group cursor-pointer"
          >
            <div className="w-14 h-14 rounded-full gradient-bg-warm flex items-center justify-center mx-auto mb-3 text-primary-darkest shadow-lg shadow-quaternary/20 group-hover:scale-110 transition-transform duration-300">
              <i className="fa-solid fa-phone text-xl" />
            </div>
            <h4 className="text-sm font-semibold text-tertiary mb-1">Phone</h4>
            <p className="text-xs text-tertiary-dark/70">{contactData.phone}</p>
          </motion.a>

          {/* Location Card */}
          <motion.div
            variants={itemVariants}
            whileHover={{ 
              y: -5,
              scale: 1.02,
              transition: { type: "spring" as const, stiffness: 300 }
            }}
            className="glass rounded-2xl p-6 border border-quaternary/10 hover:border-quaternary/30 transition-all duration-300 text-center group cursor-pointer"
          >
            <div className="w-14 h-14 rounded-full gradient-bg-warm flex items-center justify-center mx-auto mb-3 text-primary-darkest shadow-lg shadow-quaternary/20 group-hover:scale-110 transition-transform duration-300">
              <i className="fa-solid fa-location-dot text-xl" />
            </div>
            <h4 className="text-sm font-semibold text-tertiary mb-1">Location</h4>
            <p className="text-xs text-tertiary-dark/70">{contactData.location}</p>
          </motion.div>
        </motion.div>

        {/* Availability Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
          transition={{ delay: 0.4, type: "spring" as const, stiffness: 200 }}
          className="flex justify-center mb-8"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-quaternary/20">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-xs text-tertiary">{contactData.availability}</span>
          </div>
        </motion.div>

        {/* Form Section - Full Width */}
        <motion.div
          variants={itemVariants}
          className="glass rounded-3xl p-8 md:p-10 border border-quaternary/10"
        >
          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <label htmlFor="name" className="text-sm font-medium text-tertiary-dark/70 mb-1 block">
                  Your Name
                </label>
                <motion.input
                  whileFocus={{ scale: 1.01 }}
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-xl bg-primary-darkest/30 border border-quaternary/10 focus:border-quaternary/30 outline-none text-tertiary placeholder-tertiary-dark/30 transition-colors duration-300"
                  placeholder="Enter your name"
                />
              </div>
              <div>
                <label htmlFor="email" className="text-sm font-medium text-tertiary-dark/70 mb-1 block">
                  Your Email
                </label>
                <motion.input
                  whileFocus={{ scale: 1.01 }}
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-xl bg-primary-darkest/30 border border-quaternary/10 focus:border-quaternary/30 outline-none text-tertiary placeholder-tertiary-dark/30 transition-colors duration-300"
                  placeholder="Enter your email"
                />
              </div>
            </div>

            <div className="mb-4">
              <label htmlFor="message" className="text-sm font-medium text-tertiary-dark/70 mb-1 block">
                Your Message
              </label>
              <motion.textarea
                whileFocus={{ scale: 1.01 }}
                id="message"
                name="message"
                rows={5}
                value={formData.message}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-xl bg-primary-darkest/30 border border-quaternary/10 focus:border-quaternary/30 outline-none text-tertiary placeholder-tertiary-dark/30 transition-colors duration-300 resize-none"
                placeholder="Tell me about your project..."
              />
            </div>

            {/* Submit Button */}
            <motion.button
              type="submit"
              disabled={isSubmitting || isSubmitted}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={`w-full py-3.5 rounded-xl font-medium text-primary-darkest transition-all duration-300 ${
                isSubmitted
                  ? 'bg-green-500 text-white'
                  : 'gradient-bg-warm shadow-lg shadow-quaternary/20 hover:shadow-quaternary/40'
              }`}
            >
              {isSubmitting ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Sending...
                </span>
              ) : isSubmitted ? (
                <span className="flex items-center justify-center gap-2">
                  <i className="fa-solid fa-check" />
                  Message Sent!
                </span>
              ) : (
                <span className="flex items-center justify-center gap-2">
                  Send Message
                  <i className="fa-solid fa-arrow-right text-sm" />
                </span>
              )}
            </motion.button>
          </form>
        </motion.div>

        {/* Bottom decorative text */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-10 text-center"
        >
          <p className="text-xs text-tertiary-dark/40 tracking-widest uppercase">
            <span className="inline-block mx-2">✦</span>
            Let&apos;s Build Something Amazing Together
            <span className="inline-block mx-2">✦</span>
          </p>
        </motion.div>
      </div>
    </section>
  );
}