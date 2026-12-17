import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  CONTACT,
  EDUCATION_TIMELINE,
  PROFILE,
  SKILLS_DATA,
} from '../data/portfolioData';
import { PROJECTS_DATA } from '../data/projectsData';

const ResumeModal = ({ isOpen, onClose, onDownloadPdf }) => {
  const [downloading, setDownloading] = useState(false);

  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const technicalSkills = SKILLS_DATA.filter((s) => s.categories.includes('Technical')).map(
    (s) => s.name
  );
  const softwareSkills = SKILLS_DATA.filter((s) => s.categories.includes('Software')).map(
    (s) => s.name
  );
  const coCurricularSkills = SKILLS_DATA.filter((s) => s.categories.includes('Co-Curricular')).map(
    (s) => s.name
  );

  const handleDownload = async () => {
    setDownloading(true);
    try {
      await onDownloadPdf();
    } finally {
      setDownloading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-label="Resume Preview"
          className="fixed inset-0 z-[110] bg-black/85 backdrop-blur-md flex items-start justify-center p-3 sm:p-6 overflow-y-auto"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl space-y-4 my-4"
          >
            {/* Modal Action Bar (Hidden in Print) */}
            <div className="no-print flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 rounded-2xl bg-[#0D1016] border border-slate-800 shadow-xl">
              <div className="flex items-center gap-2.5">
                <span className="w-2.5 h-2.5 rounded-full bg-sky-400" />
                <span className="text-xs font-mono uppercase tracking-widest text-slate-200 font-semibold">
                  CV Preview &bull; Single-Page A4
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-100 text-xs font-mono uppercase tracking-wider border border-slate-700 transition-colors cursor-pointer"
                >
                  Print / Save
                </button>
                <button
                  type="button"
                  onClick={handleDownload}
                  disabled={downloading}
                  className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:opacity-70 text-white font-bold text-xs font-mono uppercase tracking-wider shadow-[0_0_16px_rgba(37,99,235,0.45)] transition-colors cursor-pointer"
                >
                  {downloading ? 'Generating...' : 'Download PDF'}
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume preview"
                  className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 hover:text-white transition-colors cursor-pointer"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Clean Printable Resume Sheet */}
            <div
              id="printable-resume-sheet"
              className="bg-white text-slate-900 rounded-2xl shadow-2xl border border-slate-200 overflow-hidden"
            >
              <div className="h-2 bg-gradient-to-r from-blue-700 via-blue-600 to-sky-500" />
              <div className="p-6 sm:p-10 space-y-6">
                {/* Header */}
                <header className="border-b border-slate-200 pb-5 flex flex-col md:flex-row md:items-end justify-between gap-4">
                  <div className="space-y-1">
                    <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-950">
                      {PROFILE.name}
                    </h2>
                    <p className="text-sm font-semibold text-blue-700">{PROFILE.subtitle}</p>
                    <p className="text-xs text-slate-600">
                      Home: {PROFILE.homeLocation} &bull; University: {PROFILE.university}
                    </p>
                  </div>

                  <div className="text-xs text-slate-700 space-y-1 md:text-right font-mono">
                    <div>
                      <a
                        href={CONTACT.gmailComposeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-700 hover:underline font-medium"
                      >
                        {CONTACT.email}
                      </a>
                    </div>
                    <div>
                      <a href={CONTACT.phoneHref} className="hover:underline">
                        {CONTACT.phone}
                      </a>
                    </div>
                    <div className="flex flex-wrap md:justify-end gap-3 pt-0.5">
                      <a
                        href={CONTACT.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-700 hover:underline"
                      >
                        LinkedIn
                      </a>
                      <a
                        href={CONTACT.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-700 hover:underline"
                      >
                        GitHub
                      </a>
                    </div>
                  </div>
                </header>

                {/* Summary & Objective */}
                <section className="space-y-2">
                  <h3 className="text-xs font-bold uppercase tracking-widest text-blue-700 border-b border-slate-200 pb-1">
                    Professional Summary &amp; Career Objective
                  </h3>
                  <p className="text-xs sm:text-[13px] text-slate-700 leading-relaxed">
                    {PROFILE.summary}
                  </p>
                  <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                    <strong className="text-slate-900">Career Objective:</strong>{' '}
                    {PROFILE.careerObjective}
                  </p>
                </section>

                {/* Education */}
                <section className="space-y-3">
                  <h3 className="text-xs font-bold uppercase tracking-widest text-blue-700 border-b border-slate-200 pb-1">
                    Education
                  </h3>
                  <div className="space-y-2.5">
                    {EDUCATION_TIMELINE.map((edu) => (
                      <div
                        key={edu.id}
                        className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1"
                      >
                        <div>
                          <p className="text-xs sm:text-[13px] font-bold text-slate-900">
                            {edu.degree}
                          </p>
                          <p className="text-xs text-slate-600">{edu.institution}</p>
                        </div>
                        <span className="text-xs font-mono font-semibold text-blue-700 shrink-0">
                          {edu.period}
                        </span>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Skills */}
                <section className="space-y-2">
                  <h3 className="text-xs font-bold uppercase tracking-widest text-blue-700 border-b border-slate-200 pb-1">
                    Skills
                  </h3>
                  <div className="space-y-1.5 text-xs sm:text-[13px] text-slate-700">
                    <p>
                      <strong className="text-slate-900">Technical:</strong>{' '}
                      {technicalSkills.join(' • ')}
                    </p>
                    <p>
                      <strong className="text-slate-900">Software:</strong>{' '}
                      {softwareSkills.join(' • ')}
                    </p>
                    <p>
                      <strong className="text-slate-900">Co-Curricular:</strong>{' '}
                      {coCurricularSkills.join(' • ')}
                    </p>
                  </div>
                </section>

                {/* Projects */}
                <section className="space-y-3">
                  <h3 className="text-xs font-bold uppercase tracking-widest text-blue-700 border-b border-slate-200 pb-1">
                    Academic Projects
                  </h3>
                  <div className="space-y-3">
                    {PROJECTS_DATA.map((project) => (
                      <div key={project.id} className="space-y-1">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <h4 className="text-xs sm:text-[13px] font-bold text-slate-900">
                            {project.title}
                          </h4>
                        </div>
                        <p className="text-xs text-blue-700 font-medium">{project.category}</p>
                        <p className="text-xs text-slate-700 leading-relaxed">
                          {project.description}
                        </p>
                        <p className="text-[11px] text-slate-600 font-mono">
                          Focus Areas: {project.technologies.join(', ')}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ResumeModal;
