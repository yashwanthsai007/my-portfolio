import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { SKILLS_DATA } from '../data/portfolioData';

const SKILL_TABS = ['All', 'Technical', 'Software', 'Co-Curricular'];

const SkillIcon = ({ type }) => {
  const baseClass = 'w-6 h-6 text-sky-400';

  switch (type) {
    case 'gear':
      return (
        <svg className={baseClass} fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      );
    case 'chassis':
      return (
        <svg className={baseClass} fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l1.5-4.5A2 2 0 018.4 7h7.2a2 2 0 011.9 1.5L19 13m-14 0h14m-14 0v4a1 1 0 001 1h1m12-5v4a1 1 0 01-1 1h-1M7 18a2 2 0 11-4 0 2 2 0 014 0zm14 0a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      );
    case 'lathe':
      return (
        <svg className={baseClass} fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 17h18M5 17V9a2 2 0 012-2h4l2 3h4a2 2 0 012 2v5M9 12h2m4 0h2" />
        </svg>
      );
    case 'blueprint':
      return (
        <svg className={baseClass} fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 10a2 2 0 002 2h2a2 2 0 002-2M9 7a2 2 0 012-2h2a2 2 0 012 2m0 10V7m0 10a2 2 0 002 2h2a2 2 0 002-2V7a2 2 0 00-2-2h-2a2 2 0 00-2 2" />
        </svg>
      );
    case 'crystal':
      return (
        <svg className={baseClass} fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 3l7 4v10l-7 4-7-4V7l7-4zm0 0v18m7-14l-7 4-7-4" />
        </svg>
      );
    case 'compass':
      return (
        <svg className={baseClass} fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9 9 0 100-18 9 9 0 000 18z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M14.8 9.2l-1.6 4.4-4.4 1.6 1.6-4.4 4.4-1.6z" />
        </svg>
      );
    case 'prototype':
      return (
        <svg className={baseClass} fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M14 10l-2 1m0 0l-2-1m2 1v2.5M20 7l-2 1m2-1l-2-1m2 1v2.5M14 4l-2-1-2 1M4 7l2-1M4 7l2 1M4 7v2.5M12 21l-2-1m2 1l2-1m-2 1v-2.5M6 18l-2-1v-2.5M18 18l2-1v-2.5" />
        </svg>
      );
    case 'drafting':
      return (
        <svg className={baseClass} fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 20h16M4 20V4l16 16M8 16h4m-4-4v4" />
        </svg>
      );
    case 'cube':
      return (
        <svg className={baseClass} fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M3.27 6.96L12 12.01l8.73-5.05M12 22.08V12" />
        </svg>
      );
    case 'grid':
      return (
        <svg className={baseClass} fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 10h18M3 14h18M10 3v18M5 3h14a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2z" />
        </svg>
      );
    case 'signal':
      return (
        <svg className={baseClass} fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
        </svg>
      );
    case 'workflow':
    default:
      return (
        <svg className={baseClass} fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
        </svg>
      );
  }
};

const Skills = () => {
  const [activeTab, setActiveTab] = useState('All');

  const filteredSkills = useMemo(() => {
    if (activeTab === 'All') return SKILLS_DATA;
    return SKILLS_DATA.filter((skill) => skill.categories.includes(activeTab));
  }, [activeTab]);

  return (
    <section
      id="skills"
      className="relative w-full bg-[#050505] text-white py-24 sm:py-28 px-5 sm:px-8 md:px-12 border-t border-slate-900 overflow-hidden"
    >
      <div
        className="absolute top-20 right-10 w-[440px] h-[440px] rounded-full blur-[160px] pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(56,189,248,0.1), transparent 70%)' }}
      />

      <div className="relative z-10 max-w-7xl mx-auto space-y-10">
        {/* Header & Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0C1017] border border-blue-500/35 text-[11px] font-mono uppercase tracking-widest text-slate-200">
              <span className="w-2 h-2 rounded-full bg-sky-400" />
              <span className="text-sky-400 font-bold">03 // CAPABILITIES</span>
              <span className="text-slate-600">|</span>
              <span>SKILLS MATRIX</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-white">
              Engineering{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-300 via-blue-400 to-blue-600">
                Skills &amp; Tools.
              </span>
            </h2>
          </div>

          {/* Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="inline-flex flex-wrap gap-2 p-1.5 rounded-2xl bg-[#0D1016] border border-slate-800"
          >
            {SKILL_TABS.map((tab) => {
              const count =
                tab === 'All'
                  ? SKILLS_DATA.length
                  : SKILLS_DATA.filter((item) => item.categories.includes(tab)).length;
              const isActive = activeTab === tab;

              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-2 rounded-xl text-xs font-mono uppercase tracking-wider transition-all duration-200 cursor-pointer flex items-center gap-2 ${
                    isActive
                      ? 'bg-blue-600 text-white font-bold shadow-[0_0_20px_rgba(37,99,235,0.45)]'
                      : 'text-slate-400 hover:text-white hover:bg-slate-800/70'
                  }`}
                >
                  <span>{tab}</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded ${
                      isActive ? 'bg-white/20 text-white' : 'bg-slate-800 text-slate-400'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Skills Card Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredSkills.map((skill, idx) => (
            <motion.article
              key={`${activeTab}-${skill.id}`}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: idx * 0.03 }}
              className="group p-6 rounded-2xl bg-[#0D1016]/95 border border-slate-800/90 hover:border-blue-500/60 transition-all duration-300 flex flex-col justify-between gap-5 shadow-xl"
            >
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="w-11 h-11 rounded-xl bg-blue-600/15 border border-blue-500/30 flex items-center justify-center group-hover:scale-105 transition-transform">
                    <SkillIcon type={skill.icon} />
                  </div>

                  <div className="flex flex-wrap justify-end gap-1.5">
                    {skill.categories.map((cat) => (
                      <span
                        key={cat}
                        className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-slate-900 border border-slate-700/80 text-slate-300"
                      >
                        {cat}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-white group-hover:text-sky-300 transition-colors">
                    {skill.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-400 font-light leading-relaxed mt-1.5">
                    {skill.summary}
                  </p>
                </div>
              </div>

              {/* Qualitative Segmented Domain Indicator (no numeric percentages) */}
              <div className="pt-4 border-t border-slate-800/90 space-y-2">
                <div className="flex items-center justify-between text-[11px] font-mono">
                  <span className="text-slate-400 uppercase tracking-wider">Domain Focus</span>
                  <span className="text-sky-400 font-semibold">{skill.levelLabel}</span>
                </div>
                <div className="grid grid-cols-5 gap-1.5" aria-label={`Qualitative domain indicator: ${skill.levelLabel}`}>
                  {Array.from({ length: 5 }).map((_, segIdx) => (
                    <span
                      key={segIdx}
                      className={`h-1.5 rounded-full transition-colors ${
                        segIdx < skill.segments
                          ? 'bg-gradient-to-r from-blue-600 to-sky-400'
                          : 'bg-slate-800'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
