'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import { projects, projectCategories } from '@/lib/data';
import type { Project } from '@/types';
import Image from 'next/image';

export default function Projects() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.1 });
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [currentMediaIndex, setCurrentMediaIndex] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  // AnimatePresence never fired its exit-complete callback for this subtree,
  // which left an invisible `fixed inset-0` backdrop swallowing every click on
  // the page. A plain closing flag plus a CSS animation unmounts deterministically.
  const [isClosing, setIsClosing] = useState(false);
  const closeTimerRef = useRef<number | null>(null);

  // Sort projects by order
  const sortedProjects = [...projects].sort((a, b) => a.order - b.order);

  const filteredProjects = activeCategory === 'all' 
    ? sortedProjects 
    : sortedProjects.filter(p => p.category === activeCategory);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring" as const,
        stiffness: 200,
        damping: 15,
      },
    },
  };

  // Get total media count (images first, then videos)
  const getTotalMedia = (project: Project) => {
    const imageCount = project.images?.length || 0;
    const videoCount = project.videos?.length || 0;
    return imageCount + videoCount;
  };

  // Get media item at index (images first, then videos)
  const getMediaItem = (project: Project, index: number) => {
    const imageCount = project.images?.length || 0;
    if (index < imageCount) {
      return { type: 'image', src: project.images[index] };
    }
    const videoIndex = index - imageCount;
    if (videoIndex < (project.videos?.length || 0)) {
      return { type: 'video', src: project.videos[videoIndex] };
    }
    return null;
  };

  // Modal handlers
  const MODAL_TRANSITION_MS = 200;

  const openModal = (project: Project) => {
    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    setSelectedProject(project);
    setCurrentMediaIndex(0);
    setIsClosing(false);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    setIsClosing(true);
    closeTimerRef.current = window.setTimeout(() => {
      setIsModalOpen(false);
      setIsClosing(false);
      setSelectedProject(null);
    }, MODAL_TRANSITION_MS);
  };

  const nextMedia = () => {
    if (selectedProject) {
      const total = getTotalMedia(selectedProject);
      setCurrentMediaIndex((prev) => (prev + 1) % total);
    }
  };

  const prevMedia = () => {
    if (selectedProject) {
      const total = getTotalMedia(selectedProject);
      setCurrentMediaIndex((prev) => (prev - 1 + total) % total);
    }
  };

  useEffect(
    () => () => {
      if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    },
    []
  );

  // Lock background scrolling while the modal is open, and always release it.
  useEffect(() => {
    if (!isModalOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isModalOpen]);

  // Keyboard navigation — only while the modal is actually open, otherwise
  // Escape anywhere on the page would close a modal that isn't there.
  useEffect(() => {
    if (!isModalOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeModal();
      if (e.key === 'ArrowRight') nextMedia();
      if (e.key === 'ArrowLeft') prevMedia();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isModalOpen, selectedProject]);

  // Render media in modal
  const renderMedia = () => {
    if (!selectedProject) return null;
    
    const total = getTotalMedia(selectedProject);
    if (total === 0) {
      return (
        <div className="w-full h-full flex items-center justify-center text-tertiary/20 text-4xl">
          No media available
        </div>
      );
    }

    const media = getMediaItem(selectedProject, currentMediaIndex);
    if (!media) return null;

    return (
      <>
        {media.type === 'video' ? (
          <video
            key={currentMediaIndex}
            className="w-full h-full object-cover"
            controls
            muted
            playsInline
            src={media.src}
          />
        ) : (
          <div className="w-full h-full relative">
            <Image
              src={media.src}
              alt={selectedProject.title}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
              priority
            />
          </div>
        )}

        {/* Navigation dots */}
        {total > 1 && (
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5 z-20">
            {Array.from({ length: total }).map((_, idx) => (
              <div
                key={idx}
                className={`h-1 rounded-full transition-all duration-300 ${
                  idx === currentMediaIndex 
                    ? 'w-4 bg-quaternary' 
                    : 'w-1.5 bg-quaternary/30'
                }`}
              />
            ))}
          </div>
        )}

        {/* Navigation arrows */}
        {total > 1 && (
          <>
            <button
              onClick={(e) => { e.stopPropagation(); prevMedia(); }}
              aria-label="Previous media"
              className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full glass flex items-center justify-center text-tertiary hover:text-quaternary transition-colors duration-300 border border-quaternary/10 text-sm"
            >
              ←
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); nextMedia(); }}
              aria-label="Next media"
              className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full glass flex items-center justify-center text-tertiary hover:text-quaternary transition-colors duration-300 border border-quaternary/10 text-sm"
            >
              →
            </button>
          </>
        )}

        {/* Media counter */}
        <div className="absolute top-3 left-3 px-2 py-0.5 rounded-full glass text-[10px] text-tertiary">
          {currentMediaIndex + 1} / {total}
        </div>

        {/* Media type badge */}
        <div className="absolute top-3 right-3 px-2 py-0.5 rounded-full glass text-[10px] text-tertiary">
          {media.type === 'video' ? '🎬 Video' : '📷 Image'}
        </div>
      </>
    );
  };

  return (
    <>
      <section 
        id="projects" 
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

        <div className="max-w-7xl mx-auto w-full relative z-10">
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
              Portfolio
            </motion.div>
            
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl font-bold mb-2"
            >
              <span className="gradient-text">Featured Projects</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ delay: 0.2 }}
              className="text-tertiary-dark/80 max-w-2xl mx-auto"
            >
              A showcase of my recent work
            </motion.p>
          </motion.div>

          {/* Category Filters */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ delay: 0.3 }}
            className="flex flex-wrap justify-center gap-3 mb-10"
          >
            <motion.button
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveCategory('all')}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === 'all'
                  ? 'gradient-bg-warm text-primary-darkest shadow-lg shadow-quaternary/30'
                  : 'glass text-tertiary-dark hover:text-tertiary border border-quaternary/10 hover:border-quaternary/30'
              }`}
            >
              All Projects
            </motion.button>
            {projectCategories.map((category) => (
              <motion.button
                key={category}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveCategory(category)}
                className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeCategory === category
                    ? 'gradient-bg-warm text-primary-darkest shadow-lg shadow-quaternary/30'
                    : 'glass text-tertiary-dark hover:text-tertiary border border-quaternary/10 hover:border-quaternary/30'
                }`}
              >
                {category}
              </motion.button>
            ))}
          </motion.div>

          {/* Projects Grid */}
          <motion.div
            key={activeCategory}
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                variants={itemVariants}
                custom={index}
                whileHover={{ y: -8 }}
                role="button"
                tabIndex={0}
                aria-label={`View project: ${project.title}`}
                className="group cursor-pointer rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-quaternary"
                onClick={() => openModal(project)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openModal(project);
                  }
                }}
              >
                <div className="glass rounded-2xl overflow-hidden border border-quaternary/10 hover:border-quaternary/30 transition-all duration-300 h-full">
                  <div className="relative w-full h-56 overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-t from-primary-darkest/60 to-transparent z-10" />
                    
                    {/* Project Image */}
                    {project.image ? (
                      <div className="w-full h-full relative">
                        <Image
                          src={project.image}
                          alt={project.title}
                          fill
                          sizes="(max-width: 768px) 100vw, 33vw"
                          className="object-cover"
                        />
                      </div>
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-primary/30 via-secondary/20 to-quinary/10 flex items-center justify-center text-6xl">
                        <span className="text-tertiary/30">📁</span>
                      </div>
                    )}
                    
                    <div className="absolute top-4 right-4 z-20 px-3 py-1 rounded-full glass text-xs font-medium text-tertiary border border-quaternary/20">
                      {project.category}
                    </div>

                    <div className="absolute inset-0 z-10 flex items-center justify-center bg-primary-darkest/60 backdrop-blur-sm opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity duration-300">
                      <span className="px-6 py-3 rounded-full gradient-bg-warm text-primary-darkest font-medium text-sm shadow-lg">
                        View Project →
                      </span>
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="text-lg font-semibold text-tertiary group-hover:text-tertiary-light transition-colors duration-300 mb-2">
                      {project.title}
                    </h3>
                    <p className="text-sm text-tertiary-dark/70 leading-relaxed">
                      {project.description}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {project.techStack.slice(0, 3).map((tech, i) => (
                        <span key={i} className="text-xs px-2 py-1 rounded-full glass border border-quaternary/10 text-tertiary-dark/60">
                          {tech}
                        </span>
                      ))}
                      {project.techStack.length > 3 && (
                        <span className="text-xs px-2 py-1 rounded-full glass border border-quaternary/10 text-tertiary-dark/60">
                          +{project.techStack.length - 3}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ delay: 0.8 }}
            className="mt-12 text-center"
          >
            <p className="text-xs text-tertiary-dark/40 tracking-widest uppercase">
              <span className="inline-block mx-2">✦</span>
              Each project tells a unique story
              <span className="inline-block mx-2">✦</span>
            </p>
          </motion.div>
        </div>
      </section>

      {/* Full Page Modal */}
      {isModalOpen && selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedProject.title}
          className={`fixed inset-0 z-50 flex items-center justify-center bg-primary-darkest/95 backdrop-blur-xl p-4 ${
            isClosing ? 'modal-backdrop-out' : 'modal-backdrop-in'
          }`}
          onClick={closeModal}
        >
          <div
            className={`relative w-full max-w-6xl max-h-[95vh] glass rounded-3xl border border-quaternary/20 overflow-hidden ${
              isClosing ? 'modal-panel-out' : 'modal-panel-in'
            }`}
            onClick={(e) => e.stopPropagation()}
          >
              {/* Close Button */}
              <motion.button
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                onClick={closeModal}
                aria-label="Close project details"
                className="absolute top-4 right-4 z-30 w-10 h-10 rounded-full glass flex items-center justify-center text-tertiary hover:text-quaternary transition-colors duration-300 border border-quaternary/10"
              >
                ✕
              </motion.button>

              {/* Scrollable Modal Container */}
              <div className="modal-container w-full h-full max-h-[95vh] overflow-y-auto overflow-x-hidden">
                <div className="grid grid-cols-1 lg:grid-cols-2 min-h-full">
                  {/* LEFT: Media Slider, Title, Description, Category, Year */}
                  <div className="p-6 md:p-8 flex flex-col bg-primary-darkest/20">
                    {/* Media Slider - Supports both images and videos */}
                    <div className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden flex-shrink-0 bg-primary-darkest/30">
                      {renderMedia()}
                    </div>

                    {/* Title, Category, Year */}
                    <div className="mt-4 flex-shrink-0">
                      <h3 className="text-xl md:text-2xl font-bold text-tertiary">
                        {selectedProject.title}
                      </h3>
                      <div className="flex flex-wrap gap-2 mt-2">
                        <span className="px-3 py-1 rounded-full glass text-xs font-medium text-tertiary border border-quaternary/20">
                          {selectedProject.category}
                        </span>
                        <span className="px-3 py-1 rounded-full glass text-xs font-medium text-tertiary border border-quaternary/20">
                          {selectedProject.year}
                        </span>
                      </div>
                    </div>

                    {/* Description */}
                    <div className="mt-3 flex-1">
                      <p className="text-sm text-tertiary-dark/70 leading-relaxed">
                        {selectedProject.fullDescription}
                      </p>
                    </div>
                  </div>

                  {/* RIGHT: Problem, Solution, Tech Stack, Metrics */}
                  <div className="p-6 md:p-8 bg-primary-darkest/10">
                    <div className="space-y-5">
                      {/* Problem */}
                      <div>
                        <h4 className="text-sm font-semibold text-tertiary mb-1.5 flex items-center gap-2">
                          <span className="w-1 h-4 rounded-full bg-quaternary" />
                          Problem
                        </h4>
                        <p className="text-sm text-tertiary-dark/70 leading-relaxed">
                          {selectedProject.problem}
                        </p>
                      </div>

                      {/* Solution */}
                      <div>
                        <h4 className="text-sm font-semibold text-tertiary mb-1.5 flex items-center gap-2">
                          <span className="w-1 h-4 rounded-full bg-quaternary" />
                          Solution
                        </h4>
                        <p className="text-sm text-tertiary-dark/70 leading-relaxed">
                          {selectedProject.solution}
                        </p>
                      </div>

                      {/* Tech Stack */}
                      <div>
                        <h4 className="text-sm font-semibold text-tertiary mb-1.5 flex items-center gap-2">
                          <span className="w-1 h-4 rounded-full bg-quaternary" />
                          Tech Stack
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {selectedProject.techStack.map((tech, i) => (
                            <span key={i} className="px-3 py-1.5 rounded-full glass border border-quaternary/10 text-sm text-tertiary-dark/80">
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Key Metrics */}
                      <div>
                        <h4 className="text-sm font-semibold text-tertiary mb-1.5 flex items-center gap-2">
                          <span className="w-1 h-4 rounded-full bg-quaternary" />
                          Key Metrics
                        </h4>
                        <div className="grid grid-cols-2 gap-3">
                          {selectedProject.metrics.map((metric, i) => (
                            <div key={i} className="glass rounded-xl p-3.5 text-center border border-quaternary/10">
                              <div className="text-base font-bold gradient-text">{metric.value}</div>
                              <div className="text-[10px] text-tertiary-dark/60 mt-0.5">{metric.label}</div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
          </div>
        </div>
      )}
    </>
  );
}