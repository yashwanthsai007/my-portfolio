import { motion } from 'framer-motion';
import { EDUCATION_TIMELINE } from '../data/portfolioData';

const Education = () => {
  return (
    <section
      id="education"
      className="relative w-full bg-[#050505] text-white py-24 sm:py-28 px-5 sm:px-8 md:px-12 border-t border-slate-900 overflow-hidden"
    >
      <div
        className="absolute bottom-10 left-10 w-[400px] h-[400px] rounded-full blur-[160px] pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(37,99,235,0.12), transparent 70%)' }}
      />

      <div className="relative z-10 max-w-5xl mx-auto space-y-12">
        {/* Header */}
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0C1017] border border-blue-500/35 text-[11px] font-mono uppercase tracking-widest text-slate-200">
            <span className="w-2 h-2 rounded-full bg-sky-400" />
            <span className="text-sky-400 font-bold">05 // ACADEMIC PATH</span>
            <span className="text-slate-600">|</span>
            <span>EDUCATION TIMELINE</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-white">
            Academic{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-300 via-blue-400 to-blue-600">
              Milestones.
            </span>
          </h2>
        </div>

        {/* Vertical Timeline */}
        <div className="relative pl-6 sm:pl-10 space-y-8 before:content-[''] before:absolute before:left-[9px] sm:before:left-[15px] before:top-3 before:bottom-3 before:w-[2px] before:bg-gradient-to-b before:from-sky-400 before:via-blue-600/60 before:to-slate-800">
          {EDUCATION_TIMELINE.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="relative p-6 sm:p-8 rounded-3xl bg-[#0D1016]/95 border border-slate-800/90 hover:border-blue-500/50 transition-colors shadow-xl"
            >
              {/* Timeline Node */}
              <span
                className={`absolute -left-[22px] sm:-left-[32px] top-8 w-4 h-4 rounded-full border-2 border-[#050505] ${
                  idx === 0
                    ? 'bg-sky-400 shadow-[0_0_16px_#38BDF8]'
                    : 'bg-blue-600'
                }`}
              />

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                <span className="inline-flex w-fit items-center gap-2 px-3 py-1 rounded-full bg-blue-600/15 border border-blue-500/30 text-[11px] font-mono font-semibold text-sky-300">
                  {item.period}
                </span>
                <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                  {item.status}
                </span>
              </div>

              <h3 className="text-lg sm:text-2xl font-bold text-white leading-snug">
                {item.degree}
              </h3>
              <p className="text-sm font-medium text-sky-400/90 mt-1">{item.institution}</p>

              <ul className="mt-4 pt-4 border-t border-slate-800/80 space-y-2 text-xs sm:text-sm text-slate-300 font-light">
                {item.highlights.map((hl) => (
                  <li key={hl} className="flex items-start gap-2.5">
                    <span className="text-sky-400 font-bold">&rsaquo;</span>
                    <span>{hl}</span>
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
