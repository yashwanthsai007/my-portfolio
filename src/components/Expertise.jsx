import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CORE_DOMAINS, PROFILE } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

const Expertise = () => {
  const containerRef = useRef(null);
  const cardRefs = useRef([]);

  useEffect(() => {
    const cards = cardRefs.current;
    if (!cards.length) return undefined;

    const ctx = gsap.context(() => {
      cards.forEach((card, index) => {
        if (!card || index === cards.length - 1) return;

        gsap.to(card, {
          scale: 0.94 - index * 0.02,
          y: -12 - index * 6,
          opacity: 0.45,
          scrollTrigger: {
            trigger: card,
            start: `top ${96 + index * 18}px`,
            end: 'bottom top',
            scrub: true,
          },
        });
      });
    }, containerRef);

    const cleanups = [];
    cards.forEach((card) => {
      if (!card) return;
      const listener = (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
        card.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
      };
      card.addEventListener('mousemove', listener);
      cleanups.push(() => card.removeEventListener('mousemove', listener));
    });

    return () => {
      ctx.revert();
      cleanups.forEach((fn) => fn());
    };
  }, []);

  const addToRefs = (el) => {
    if (el && !cardRefs.current.includes(el)) {
      cardRefs.current.push(el);
    }
  };

  return (
    <section
      id="domains"
      ref={containerRef}
      className="relative w-full bg-[#080808] text-white py-24 px-5 sm:px-8 md:px-12 border-t border-slate-900 overflow-x-clip"
    >
      <div
        className="absolute top-1/3 left-1/4 w-[450px] h-[450px] rounded-full blur-[150px] pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(37,99,235,0.12), transparent 70%)' }}
      />

      <div className="relative z-10 max-w-6xl mx-auto w-full space-y-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0C1017] border border-blue-500/35 text-[11px] font-mono uppercase tracking-widest text-slate-200">
              <span className="w-1.5 h-1.5 rounded-full bg-sky-400 animate-ping" />
              <span className="text-sky-400 font-bold">02 // CORE FOCUS DOMAINS</span>
              <span className="text-slate-600">|</span>
              <span>DIRECTOR&apos;S CUT</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
              Engineering Pillars &amp;{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-300 via-blue-400 to-blue-600">
                Technical Domains.
              </span>
            </h2>
          </div>
          <p className="text-slate-400 text-xs sm:text-sm font-light leading-relaxed max-w-xs">
            Bridging mechanical fundamentals, 3D CAD design, drivetrain mechanization, and biocomposite materials research.
          </p>
        </div>

        {/* Stacked Director's-Cut Cards */}
        <div className="relative flex flex-col gap-7 pb-10">
          {CORE_DOMAINS.map((item, index) => (
            <div
              key={item.number}
              ref={addToRefs}
              className="sticky w-full p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-[#0F141E] via-[#0C0F16] to-[#080A0F] backdrop-blur-2xl border border-slate-800/90 shadow-[0_20px_45px_rgba(0,0,0,0.85)] flex flex-col justify-between min-h-[220px] transform-gpu transition-colors overflow-hidden group hover:border-sky-400/50"
              style={{
                zIndex: index + 1,
                top: `${96 + index * 16}px`,
              }}
            >
              <div
                className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-0"
                style={{
                  background:
                    'radial-gradient(350px circle at var(--mouse-x) var(--mouse-y), rgba(56,189,248,0.14), transparent 70%)',
                }}
              />

              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-[2px] bg-gradient-to-r from-transparent via-sky-400 to-transparent z-10" />

              <div className="flex items-center justify-between w-full mb-4 relative z-10">
                <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-sky-400 px-2.5 py-1 rounded bg-blue-600/15 border border-blue-500/30">
                  {item.tag}
                </span>
                <span className="text-2xl sm:text-3xl font-mono font-black text-slate-700">
                  {item.number}
                </span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center my-auto relative z-10">
                <div className="lg:col-span-5 space-y-3">
                  <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight group-hover:text-sky-300 transition-colors duration-300">
                    {item.title}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {item.highlights.map((hl) => (
                      <span
                        key={hl}
                        className="text-[10px] font-mono text-slate-300 bg-slate-900/90 border border-slate-700/80 px-2.5 py-1 rounded"
                      >
                        {hl}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="lg:col-span-7">
                  <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                    {item.text}
                  </p>
                </div>
              </div>

              <div className="absolute bottom-4 right-4 w-2 h-2 rounded-full bg-sky-400/70 group-hover:bg-sky-400 group-hover:shadow-[0_0_12px_#38BDF8] z-10 transition-all" />
            </div>
          ))}
        </div>

        {/* Career Objective Mission Briefing Card */}
        <div
          id="objective"
          className="relative rounded-3xl p-7 sm:p-10 bg-gradient-to-r from-[#0E1729] via-[#0B111E] to-[#0B0E14] border border-blue-500/40 shadow-[0_24px_60px_rgba(37,99,235,0.16)] overflow-hidden"
        >
          <div className="absolute top-0 left-0 w-1.5 h-full bg-gradient-to-b from-sky-400 to-blue-600" />
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pl-3">
            <div className="space-y-3 max-w-3xl">
              <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.22em] text-sky-400 font-bold">
                <span className="w-2 h-2 rounded-full bg-sky-400" />
                <span>Career Objective // Mission Briefing</span>
              </div>
              <p className="text-base sm:text-xl font-medium text-white leading-relaxed">
                {PROFILE.careerObjective}
              </p>
            </div>
            <div className="shrink-0 flex flex-col sm:flex-row lg:flex-col gap-2 text-xs font-mono text-slate-300 bg-slate-900/80 border border-slate-800 rounded-2xl p-4">
              <span className="text-sky-400 uppercase tracking-wider font-bold">Target Roles</span>
              <span>Design Engineer &bull; CAD</span>
              <span>Automotive &amp; Manufacturing</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Expertise;
