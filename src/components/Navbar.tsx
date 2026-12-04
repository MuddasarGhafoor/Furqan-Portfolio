'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { navLinks } from '@/lib/data';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  // The menu is a full-screen `fixed inset-0` layer, so its teardown must not
  // hinge on an animation callback — a missed one leaves an invisible sheet
  // over the page. A closing flag plus a CSS animation unmounts deterministically.
  const [isMenuClosing, setIsMenuClosing] = useState(false);
  const menuCloseTimerRef = useRef<number | null>(null);

  const MENU_CLOSE_MS = 220;

  const openMenu = () => {
    if (menuCloseTimerRef.current) window.clearTimeout(menuCloseTimerRef.current);
    setIsMenuClosing(false);
    setIsMenuOpen(true);
  };

  const closeMenu = () => {
    if (menuCloseTimerRef.current) window.clearTimeout(menuCloseTimerRef.current);
    setIsMenuClosing(true);
    menuCloseTimerRef.current = window.setTimeout(() => {
      setIsMenuOpen(false);
      setIsMenuClosing(false);
    }, MENU_CLOSE_MS);
  };

  useEffect(
    () => () => {
      if (menuCloseTimerRef.current) window.clearTimeout(menuCloseTimerRef.current);
    },
    []
  );

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setIsScrolled(scrollY > 50);

      const sections = navLinks.map((link) => link.id);
      let current = 'home';

      sections.forEach((section) => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 150 && rect.bottom >= 150) {
            current = section;
          }
        }
      });

      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock background scrolling while the mobile menu is open. `overflow: hidden`
  // alone is enough here — using `position: fixed` on <body> would also detach
  // the fixed header and force a scroll restore that fights anchor navigation.
  useEffect(() => {
    if (!isMenuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isMenuOpen]);

  // Close the menu on Escape.
  useEffect(() => {
    if (!isMenuOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeMenu();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isMenuOpen]);

  // The menu unmounts with an exit animation, so the browser's default anchor
  // jump can land before the scroll lock is released. Scroll explicitly instead.
  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string
  ) => {
    e.preventDefault();
    if (isMenuOpen) closeMenu();

    const target = document.getElementById(id);
    if (!target) return;
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setActiveSection(id);
  };

  const navVariants = {
    hidden: { y: -100, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1,
      transition: { 
        type: "spring" as const,
        stiffness: 100, 
        damping: 20,
        delay: 0.1
      }
    }
  };

  const mobileLinkVariants = {
    hidden: { opacity: 0, x: 30 },
    visible: { 
      opacity: 1, 
      x: 0,
      transition: { type: "spring" as const, stiffness: 300, damping: 20 }
    }
  };

  return (
    <>
      <motion.header
        variants={navVariants}
        initial="hidden"
        animate="visible"
        className={`fixed left-1/2 -translate-x-1/2 z-50 w-[95%] md:w-[90%] lg:w-[80%] transition-all duration-500 ${
          isScrolled 
            ? 'top-0 rounded-none shadow-2xl bg-primary-darkest/95 backdrop-blur-xl border-b border-quaternary/10' 
            : 'top-5 rounded-2xl glass'
        }`}
      >
        <nav className="flex items-center justify-between px-4 md:px-8 h-16 md:h-[60px] lg:h-[65px]">
          {/* Logo */}
          <motion.a
            href="#home"
            onClick={(e) => handleLinkClick(e, 'home')}
            aria-label="Back to top"
            whileHover={{ 
              scale: 1.05,
              transition: { type: "spring" as const, stiffness: 400 }
            }}
            whileTap={{ scale: 0.95 }}
            className="text-2xl md:text-3xl font-black tracking-tight gradient-text"
          >
            FA
          </motion.a>

          {/* Desktop Nav */}
          <ul className="hidden md:flex items-center gap-1 lg:gap-2">
            {navLinks.map((link) => (
              <motion.li
                key={link.id}
                className="relative"
              >
                <motion.a
                  href={`#${link.id}`}
                  onClick={(e) => handleLinkClick(e, link.id)}
                  aria-current={activeSection === link.id ? 'page' : undefined}
                  className={`relative isolate px-3 lg:px-4 py-2 rounded-xl text-xs lg:text-sm font-medium transition-all duration-300 ${
                    activeSection === link.id
                      ? 'text-tertiary'
                      : 'text-tertiary-dark hover:text-tertiary'
                  }`}
                  whileHover={{ 
                    scale: 1.05,
                    transition: { type: "spring" as const, stiffness: 400, damping: 10 }
                  }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span className="relative z-10">{link.label}</span>
                  
                  {activeSection === link.id && (
                    <motion.span
                      layoutId="activeNav"
                      className="absolute -bottom-1 left-1/2 -translate-x-1/2 h-0.5 rounded-full"
                      style={{
                        width: '60%',
                        background: 'linear-gradient(to right, #c6ac8f, #eae0d5)',
                      }}
                      transition={{ type: "spring" as const, stiffness: 300, damping: 25 }}
                    />
                  )}

                  <motion.span
                    initial={{ opacity: 0 }}
                    whileHover={{ 
                      opacity: 1,
                      transition: { duration: 0.2 }
                    }}
                    className="absolute inset-0 rounded-xl bg-quaternary/10 blur-xl -z-10"
                  />
                </motion.a>
              </motion.li>
            ))}
          </ul>

          {/* Mobile Hamburger */}
          <div className="flex items-center gap-3 md:gap-4">
            <motion.button
              onClick={() => (isMenuOpen ? closeMenu() : openMenu())}
              className="md:hidden flex flex-col gap-1.5 p-2 rounded-xl hover:bg-quaternary/10 transition-all duration-300"
              aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isMenuOpen}
              whileTap={{ scale: 0.9 }}
            >
              {[0, 1, 2].map((index) => (
                <motion.span
                  key={index}
                  animate={{
                    rotate: isMenuOpen
                      ? index === 0
                        ? 45
                        : index === 1
                        ? 0
                        : -45
                      : 0,
                    y: isMenuOpen
                      ? index === 0
                        ? 6
                        : index === 1
                        ? 0
                        : -6
                      : 0,
                    opacity: isMenuOpen && index === 1 ? 0 : 1,
                  }}
                  transition={{ type: "spring" as const, stiffness: 300, damping: 20 }}
                  className={`h-0.5 rounded-full transition-colors duration-300 w-6 ${
                    isMenuOpen ? 'bg-quaternary' : 'bg-tertiary'
                  }`}
                />
              ))}
            </motion.button>
          </div>
        </nav>
      </motion.header>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div
          className={`fixed inset-0 z-40 bg-primary-darkest/98 backdrop-blur-2xl flex items-center justify-center md:hidden ${
            isMenuClosing ? 'nav-panel-out' : 'nav-panel-in'
          }`}
          onClick={(e) => {
            if (e.target === e.currentTarget) closeMenu();
          }}
        >
            {/* Decorative background elements */}
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 0.3 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="absolute top-1/4 right-1/4 w-64 h-64 rounded-full bg-quaternary/20 blur-3xl pointer-events-none"
            />
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 0.2 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="absolute bottom-1/4 left-1/4 w-48 h-48 rounded-full bg-tertiary/20 blur-3xl pointer-events-none"
            />
            
            <motion.ul
              initial="hidden"
              animate="visible"
              variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
              }}
              className="flex flex-col items-center gap-1 z-10"
            >
              {navLinks.map((link, index) => (
                <motion.li
                  key={link.id}
                  variants={mobileLinkVariants}
                  custom={index}
                  className="relative"
                >
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => handleLinkClick(e, link.id)}
                    aria-current={activeSection === link.id ? 'page' : undefined}
                    className={`text-xl md:text-2xl lg:text-3xl font-bold transition-all duration-300 relative block px-8 py-3 ${
                      activeSection === link.id
                        ? 'gradient-text'
                        : 'text-tertiary-dark hover:text-tertiary'
                    }`}
                  >
                    {link.label}
                    {activeSection === link.id && (
                      <motion.span
                        layoutId="mobileActive"
                        className="absolute -left-6 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-quaternary"
                      />
                    )}
                  </a>
                </motion.li>
              ))}
            </motion.ul>

            {/* Close button */}
            <motion.button
              onClick={closeMenu}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 }}
              aria-label="Close menu"
              className="absolute top-6 right-6 w-12 h-12 rounded-full glass flex items-center justify-center text-2xl hover:scale-110 hover:bg-quaternary/20 transition-all duration-300 text-tertiary"
            >
              ✕
          </motion.button>
        </div>
      )}
    </>
  );
}