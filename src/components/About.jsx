import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROFILE } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const sectionRef = useRef(null);
  const cardRefs = useRef([]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        cardRefs.current,
        { y: 50, opacity: 0, scale: 0.97 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.85,
          stagger: 0.14,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 78%',
            once: true,
          },
        }
      );
    }, sectionRef);

    const cards = cardRefs.current;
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
      id="about"
      ref={sectionRef}
      className="relative w-full bg-[#050505] text-white py-24 sm:py-28 px-5 sm:px-8 md:px-12 overflow-hidden border-t border-slate-900"
    >
      <div
        className="absolute top-1/4 left-10 w-[420px] h-[420px] rounded-full blur-[160px] pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(37,99,235,0.12), transparent 70%)' }}
      />

      <div className="relative z-10 max-w-7xl mx-auto w-full space-y-12">
        {/* Section Header */}
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0C1017] border border-blue-500/35 text-[11px] font-mono uppercase tracking-widest text-slate-200">
            <span className="w-2 h-2 rounded-full bg-sky-400 animate-pulse" />
            <span className="text-sky-400 font-bold">01 // PROFILE</span>
            <span className="text-slate-600">|</span>
            <span>ABOUT ME</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-white">
            Origin, Mindset &amp;{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-300 via-blue-400 to-blue-600">
              Engineering Focus.
            </span>
          </h2>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Card 1: Professional Summary */}
          <div
            ref={addToRefs}
            className="md:col-span-7 p-7 sm:p-10 bg-[#0D1016]/95 backdrop-blur-xl border border-slate-800/90 rounded-3xl shadow-2xl flex flex-col justify-between relative group hover:border-blue-500/50 transition-all duration-300 overflow-hidden"
          >
            <div
              className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{
                background:
                  'radial-gradient(380px circle at var(--mouse-x) var(--mouse-y), rgba(56,189,248,0.12), transparent 70%)',
              }}
            />
            <div className="absolute top-3 right-6 text-slate-800 font-mono text-6xl font-black pointer-events-none">
              01
            </div>

            <div className="space-y-4 relative z-10">
              <h3 className="text-xs font-mono uppercase tracking-widest text-sky-400 font-bold">
                Professional Summary
              </h3>
              <p className="text-lg sm:text-xl font-semibold text-white leading-relaxed">
                {PROFILE.name} — {PROFILE.degree} ({PROFILE.expectedGraduation})
              </p>
              <p className="text-sm sm:text-base text-slate-300 font-light leading-relaxed">
                {PROFILE.summary}
              </p>
            </div>

            <div className="pt-7 flex flex-wrap gap-2 relative z-10">
              {PROFILE.interests.map((interest) => (
                <span
                  key={interest}
                  className="px-3 py-1.5 rounded-lg bg-slate-900/90 border border-slate-700/80 text-xs font-mono text-slate-200 hover:border-sky-400/50 transition-colors"
                >
                  {interest}
                </span>
              ))}
            </div>
          </div>

          {/* Card 2: Home & University Details */}
          <div
            ref={addToRefs}
            className="md:col-span-5 p-7 sm:p-10 bg-[#0D1016]/95 backdrop-blur-xl border border-slate-800/90 rounded-3xl shadow-2xl flex flex-col justify-between relative group hover:border-blue-500/50 transition-all duration-300 overflow-hidden"
          >
            <div
              className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{
                background:
                  'radial-gradient(380px circle at var(--mouse-x) var(--mouse-y), rgba(37,99,235,0.14), transparent 70%)',
              }}
            />
            <div className="absolute top-3 right-6 text-slate-800 font-mono text-6xl font-black pointer-events-none">
              02
            </div>

            <div className="space-y-5 relative z-10">
              <h3 className="text-xs font-mono uppercase tracking-widest text-sky-400 font-bold">
                Academic &amp; Home Base
              </h3>

              <div className="space-y-4">
                <div className="p-4 rounded-2xl bg-slate-900/70 border border-slate-800">
                  <p className="text-[11px] font-mono uppercase tracking-wider text-sky-400 mb-1">
                    Home Location
                  </p>
                  <p className="text-sm font-medium text-white">{PROFILE.homeLocation}</p>
                </div>

                <div className="p-4 rounded-2xl bg-slate-900/70 border border-slate-800">
                  <p className="text-[11px] font-mono uppercase tracking-wider text-sky-400 mb-1">
                    Current University
                  </p>
                  <p className="text-sm font-medium text-white">{PROFILE.university}</p>
                  <p className="text-xs font-mono text-slate-400 mt-1">
                    Expected Graduation: {PROFILE.expectedGraduation}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Card 3: Career Goals & Engineering Toolkit */}
          <div
            ref={addToRefs}
            className="md:col-span-12 p-7 sm:p-10 bg-[#0D1016]/95 backdrop-blur-xl border border-slate-800/90 rounded-3xl shadow-2xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative group hover:border-blue-500/50 transition-all duration-300 overflow-hidden"
          >
            <div
              className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{
                background:
                  'radial-gradient(500px circle at var(--mouse-x) var(--mouse-y), rgba(56,189,248,0.12), transparent 70%)',
              }}
            />

            <div className="lg:col-span-5 space-y-2 relative z-10">
              <h3 className="text-xs font-mono uppercase tracking-widest text-sky-400 font-bold">
                Career Goals &amp; Core Toolkit
              </h3>
              <p className="text-base sm:text-lg font-semibold text-white">
                Focused on practical design, CAD workflows, and real-world mechanical engineering impact.
              </p>
            </div>

            <div className="lg:col-span-7 flex flex-wrap gap-2.5 relative z-10">
              {PROFILE.careerGoals.map((goal) => (
                <span
                  key={goal}
                  className="px-3.5 py-2 rounded-xl bg-blue-600/10 border border-blue-500/30 text-xs font-mono text-sky-200"
                >
                  {goal}
                </span>
              ))}
              {['SolidWorks', 'AutoCAD', 'MS Excel', 'Mechanical Design', 'Material Science'].map(
                (tag) => (
                  <span
                    key={tag}
                    className="px-3.5 py-2 rounded-xl bg-slate-900/90 border border-slate-700/80 text-xs font-mono text-slate-300"
                  >
                    {tag}
                  </span>
                )
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
