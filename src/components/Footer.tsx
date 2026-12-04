'use client';

import { motion } from 'framer-motion';
import { footerData, socialLinks } from '@/lib/data';

export default function Footer() {
  const currentYear = new Date().getFullYear();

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
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" as const },
    },
  };

  const socialVariants = {
    hidden: { opacity: 0, scale: 0.8, y: 10 },
    visible: (i: number) => ({
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        delay: i * 0.05 + 0.2,
        type: "spring" as const,
        stiffness: 200,
        damping: 15,
      },
    }),
  };

  return (
    <motion.footer
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      variants={containerVariants}
      className="glass border-t border-quaternary/20 w-full overflow-x-hidden"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 w-full">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          {/* Left: Name & Role */}
          <motion.div variants={itemVariants} className="text-center md:text-left">
            <h3 className="text-2xl font-bold gradient-text">
              {footerData.name}
            </h3>
            <p className="text-sm text-tertiary-dark">
              {footerData.role}
            </p>
          </motion.div>

          {/* Center: Social Links - Now with Names */}
          <motion.div 
            variants={itemVariants}
            className="flex gap-2 flex-wrap justify-center"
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
                  transition: { type: "spring" as const, stiffness: 300 }
                }}
                whileTap={{ scale: 0.95 }}
                className="px-4 py-2 rounded-full glass hover:shadow-lg hover:shadow-quaternary/20 transition-all duration-300 relative group border border-quaternary/10 text-tertiary hover:text-quaternary text-sm font-medium"
                aria-label={social.name}
              >
                {/* Glow effect on hover */}
                <span className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-md bg-quaternary/20" />
                
                {/* Social Name */}
                <span className="relative z-10">{social.name}</span>
                
                {/* Decorative dot animation on hover */}
                <motion.span
                  className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-quaternary opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  animate={{
                    scale: [1, 1.5, 1],
                  }}
                  transition={{
                    duration: 1,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
              </motion.a>
            ))}
          </motion.div>
        </div>

        {/* Bottom: Copyright with animated line */}
        <motion.div
          variants={itemVariants}
          className="mt-8 pt-6 border-t border-quaternary/20 text-center relative"
        >
          {/* Decorative divider accent */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 h-0.5 w-20 gradient-bg-warm pointer-events-none" />

          
          <p className="text-sm text-tertiary-dark/70">
            © {currentYear} {footerData.name}. {footerData.copyright}
          </p>
        </motion.div>
      </div>
    </motion.footer>
  );
}