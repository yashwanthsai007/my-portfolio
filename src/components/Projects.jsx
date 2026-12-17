import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { PROJECTS_DATA } from '../data/projectsData';

const Projects = () => {
  const trackRef = useRef(null);
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeVisualIdx, setActiveVisualIdx] = useState(0);

  const openProjectModal = (project) => {
    setSelectedProject(project);
    setActiveVisualIdx(0);
  };

  const closeProjectModal = () => {
    setSelectedProject(null);
  };

  useEffect(() => {
    if (!selectedProject) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') closeProjectModal();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedProject]);

  const scrollRow = (direction) => {
    const container = trackRef.current;
    if (!container) return;
    const distance = Math.max(container.clientWidth * 0.72, 340);
    container.scrollBy({
      left: direction === 'next' ? distance : -distance,
      behavior: 'smooth',
    });
  };

  return (
    <section
      id="projects"
      className="relative w-full bg-[#080808] text-white py-24 sm:py-28 px-5 sm:px-8 md:px-12 border-t border-slate-900 overflow-hidden"
    >
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[560px] rounded-full blur-[180px] pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(37,99,235,0.12), transparent 70%)' }}
      />

      <div className="relative z-10 max-w-7xl mx-auto space-y-10">
        {/* Header + Prev/Next Scroll Controls */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0C1017] border border-blue-500/35 text-[11px] font-mono uppercase tracking-widest text-slate-200">
              <span className="w-2 h-2 rounded-full bg-sky-400 animate-pulse" />
              <span className="text-sky-400 font-bold">04 // ACADEMIC PROJECTS</span>
              <span className="text-slate-600">|</span>
              <span>FEATURED BUILDS</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-white">
              Engineering{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-300 via-blue-400 to-blue-600">
                Projects &amp; Research.
              </span>
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => scrollRow('prev')}
              aria-label="Scroll projects left"
              className="px-4 py-2.5 rounded-xl bg-[#0D1016] hover:bg-blue-600 border border-slate-800 hover:border-blue-500 text-slate-200 hover:text-white text-xs font-mono uppercase tracking-wider transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
              <span>Prev</span>
            </button>
            <button
              type="button"
              onClick={() => scrollRow('next')}
              aria-label="Scroll projects right"
              className="px-4 py-2.5 rounded-xl bg-[#0D1016] hover:bg-blue-600 border border-slate-800 hover:border-blue-500 text-slate-200 hover:text-white text-xs font-mono uppercase tracking-wider transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <span>Next</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>

        {/* Netflix-Style Horizontal Scrolling Project Row */}
        <div
          ref={trackRef}
          className="flex gap-6 overflow-x-auto snap-x snap-mandatory pb-4 hide-scrollbar scroll-smooth"
        >
          {PROJECTS_DATA.map((project) => (
            <article
              key={project.id}
              onClick={() => openProjectModal(project)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  openProjectModal(project);
                }
              }}
              role="button"
              tabIndex={0}
              className="snap-start shrink-0 w-[88vw] sm:w-[500px] lg:w-[580px] rounded-3xl overflow-hidden bg-[#0D1016] border border-slate-800/90 hover:border-sky-400/60 shadow-[0_24px_60px_rgba(0,0,0,0.85)] transition-all duration-300 group cursor-pointer flex flex-col justify-between"
            >
              {/* Visual Banner */}
              <div className="relative h-60 sm:h-72 overflow-hidden bg-[#05070B]">
                <img
                  src={project.coverImage}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D1016] via-[#0D1016]/30 to-transparent" />

                <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                  <span className="px-3 py-1 rounded-full bg-blue-600/90 text-white font-mono text-[10px] font-bold uppercase tracking-widest shadow-lg">
                    {project.episode}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-black/70 backdrop-blur-md border border-slate-700 text-[10px] font-mono text-sky-300">
                    {project.visuals.length} Engineering Visuals
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between gap-5">
                <div className="space-y-2.5">
                  <p className="text-[11px] font-mono uppercase tracking-widest text-sky-400 font-semibold">
                    {project.category}
                  </p>
                  <h3 className="text-xl sm:text-2xl font-black text-white leading-snug group-hover:text-sky-300 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                    {project.description}
                  </p>
                </div>

                <div className="space-y-4 pt-4 border-t border-slate-800/80">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[11px] font-mono text-slate-300 bg-slate-900 border border-slate-800 px-2.5 py-1 rounded-lg"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between text-xs font-mono text-sky-400 font-semibold">
                    <span>Open Full Technical Breakdown</span>
                    <span className="group-hover:translate-x-1 transition-transform">&rarr;</span>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Full Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label={selectedProject.title}
            className="fixed inset-0 z-[100] bg-black/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
            onClick={closeProjectModal}
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.97 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[#0B0E14] border border-slate-800 shadow-[0_30px_90px_rgba(0,0,0,0.95)] p-5 sm:p-8 space-y-7 text-slate-100"
            >
              {/* Modal Top Bar */}
              <div className="flex items-start justify-between gap-4 border-b border-slate-800 pb-5">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2.5 py-1 rounded bg-blue-600 text-white font-mono text-[10px] font-bold uppercase tracking-widest">
                      {selectedProject.episode}
                    </span>
                    <span className="text-xs font-mono uppercase tracking-wider text-sky-400">
                      {selectedProject.category}
                    </span>
                  </div>
                  <h3 className="text-xl sm:text-3xl font-black text-white leading-tight">
                    {selectedProject.title}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={closeProjectModal}
                  aria-label="Close project details"
                  className="shrink-0 p-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 hover:text-white transition-colors cursor-pointer"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {/* Project Visuals Gallery Switcher */}
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h4 className="text-xs font-mono uppercase tracking-widest text-sky-400 font-bold">
                    Project Visuals
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.visuals.map((visual, idx) => (
                      <button
                        key={visual.id}
                        type="button"
                        onClick={() => setActiveVisualIdx(idx)}
                        className={`px-3.5 py-1.5 rounded-lg text-xs font-mono transition-all cursor-pointer ${
                          activeVisualIdx === idx
                            ? 'bg-blue-600 text-white font-bold shadow-[0_0_16px_rgba(37,99,235,0.45)]'
                            : 'bg-slate-900 text-slate-300 border border-slate-800 hover:border-sky-400/40'
                        }`}
                      >
                        {visual.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl overflow-hidden bg-[#05070B] border border-slate-800">
                  <img
                    src={selectedProject.visuals[activeVisualIdx]?.image}
                    alt={selectedProject.visuals[activeVisualIdx]?.label}
                    className="w-full max-h-[420px] object-cover"
                  />
                  <div className="px-4 py-3 bg-[#090C12] border-t border-slate-800 flex items-center justify-between gap-4">
                    <p className="text-xs text-slate-300">
                      {selectedProject.visuals[activeVisualIdx]?.caption}
                    </p>
                    <span className="shrink-0 text-[11px] font-mono text-sky-400">
                      {activeVisualIdx + 1} / {selectedProject.visuals.length}
                    </span>
                  </div>
                </div>
              </div>

              {/* Technical Sections */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {selectedProject.sections.map((section) => (
                  <div
                    key={section.heading}
                    className="p-5 rounded-2xl bg-[#10141D] border border-slate-800/90 space-y-3"
                  >
                    <h4 className="text-xs font-mono uppercase tracking-widest text-sky-400 font-bold">
                      {section.heading}
                    </h4>
                    {section.content && (
                      <p className="text-sm text-slate-300 font-light leading-relaxed">
                        {section.content}
                      </p>
                    )}
                    {section.bullets && (
                      <ul className="space-y-2 text-sm text-slate-300 font-light">
                        {section.bullets.map((bullet) => (
                          <li key={bullet} className="flex items-start gap-2.5">
                            <span className="text-sky-400 font-bold mt-0.5">&rsaquo;</span>
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>

              {/* Technologies Used */}
              <div className="p-5 rounded-2xl bg-[#10141D] border border-slate-800/90 space-y-3">
                <h4 className="text-xs font-mono uppercase tracking-widest text-sky-400 font-bold">
                  Technologies Used
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1.5 rounded-lg bg-blue-600/10 border border-blue-500/30 text-xs font-mono text-sky-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Projects;
