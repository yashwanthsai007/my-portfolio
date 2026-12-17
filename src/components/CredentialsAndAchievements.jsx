import {
  ACHIEVEMENTS_PLACEHOLDERS,
  CERTIFICATIONS_PLACEHOLDERS,
} from '../data/portfolioData';

const CredentialsAndAchievements = () => {
  return (
    <section
      id="credentials"
      className="relative w-full bg-[#080808] text-white py-24 sm:py-28 px-5 sm:px-8 md:px-12 border-t border-slate-900 overflow-hidden"
    >
      <div className="relative z-10 max-w-7xl mx-auto space-y-16">
        {/* Certifications & Internships (Honest Placeholders) */}
        <div className="space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0C1017] border border-blue-500/35 text-[11px] font-mono uppercase tracking-widest text-slate-200">
                <span className="w-2 h-2 rounded-full bg-sky-400" />
                <span className="text-sky-400 font-bold">06 // CREDENTIALS</span>
                <span className="text-slate-600">|</span>
                <span>CERTIFICATIONS &amp; INTERNSHIPS</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-white">
                Certifications &amp;{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-300 via-blue-400 to-blue-600">
                  Industrial Training.
                </span>
              </h2>
            </div>
            <p className="text-xs font-mono text-slate-400 max-w-sm">
              Structured slots reserved exclusively for verified credentials and upcoming core internships.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {CERTIFICATIONS_PLACEHOLDERS.map((item) => (
              <article
                key={item.id}
                className="p-6 sm:p-7 rounded-3xl bg-[#0D1016]/90 border border-dashed border-slate-700/90 hover:border-blue-500/50 transition-colors flex flex-col justify-between gap-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-sky-400 font-semibold">
                      {item.slot}
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-slate-900 border border-slate-700 text-[10px] font-mono text-slate-300">
                      {item.status}
                    </span>
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-white">{item.title}</h3>
                  <p className="text-xs font-mono text-slate-400">{item.issuer}</p>
                </div>
                <p className="text-xs sm:text-sm text-slate-400 font-light leading-relaxed pt-4 border-t border-slate-800/80">
                  {item.note}
                </p>
              </article>
            ))}
          </div>
        </div>

        {/* Achievements (Editable Placeholders) */}
        <div id="achievements" className="space-y-8 pt-4 border-t border-slate-900">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0C1017] border border-blue-500/35 text-[11px] font-mono uppercase tracking-widest text-slate-200">
                <span className="w-2 h-2 rounded-full bg-sky-400" />
                <span className="text-sky-400 font-bold">07 // MILESTONES</span>
                <span className="text-slate-600">|</span>
                <span>ACHIEVEMENTS</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-white">
                Future{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-300 via-blue-400 to-blue-600">
                  Achievements Archive.
                </span>
              </h2>
            </div>
            <p className="text-xs font-mono text-slate-400 max-w-sm">
              Editable portfolio cards ready to record verified awards, symposium honors, and competitions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {ACHIEVEMENTS_PLACEHOLDERS.map((item) => (
              <article
                key={item.id}
                className="p-6 rounded-3xl bg-[#0D1016]/90 border border-dashed border-slate-700/90 hover:border-sky-400/50 transition-colors flex flex-col justify-between gap-4"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-sky-400">
                      {item.slot}
                    </span>
                    <span className="px-2 py-0.5 rounded bg-blue-600/10 border border-blue-500/30 text-[10px] font-mono text-sky-300">
                      {item.tag}
                    </span>
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-white">{item.title}</h3>
                </div>
                <p className="text-xs sm:text-sm text-slate-400 font-light leading-relaxed pt-3 border-t border-slate-800/80">
                  {item.detail}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CredentialsAndAchievements;
