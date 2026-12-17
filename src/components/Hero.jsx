import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import portraitImg from '../assets/profile/sai-yashwanth.jpg';
import { PROFILE } from '../data/portfolioData';

const Hero = ({ onDownloadResume, onPreviewResume }) => {
  const sectionRef = useRef(null);
  const cardRef = useRef(null);
  const glareRef = useRef(null);
  const contentRef = useRef(null);
  const [downloading, setDownloading] = useState(false);

  const engineeringMarquee = [
    'MECHANICAL DESIGN // CAD MODELING',
    'AUTOMOBILE SYSTEMS // DRIVETRAIN ENGINEERING',
    'ADVANCED MATERIALS // BIOCOMPOSITES',
    'PRODUCT DEVELOPMENT // MANUFACTURING',
  ];

  useEffect(() => {
    const section = sectionRef.current;
    const card = cardRef.current;
    const content = contentRef.current;
    if (!section || !card || !content) return undefined;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

      tl.fromTo(
        content.querySelectorAll('.hero-anim-item'),
        { y: 36, opacity: 0, filter: 'blur(8px)' },
        { y: 0, opacity: 1, filter: 'blur(0px)', duration: 0.95, stagger: 0.1 }
      ).fromTo(
        card,
        { scale: 0.85, opacity: 0, rotationY: 22, rotationX: -10 },
        { scale: 1, opacity: 1, rotationY: 0, rotationX: 0, duration: 1.15, ease: 'back.out(1.2)' },
        '-=0.75'
      );
    }, sectionRef);

    const finePointer = window.matchMedia('(pointer: fine) and (min-width: 1024px)').matches;
    if (!finePointer) {
      return () => ctx.revert();
    }

    const xTilt = gsap.quickTo(card, 'rotationY', { duration: 0.4, ease: 'power3.out' });
    const yTilt = gsap.quickTo(card, 'rotationX', { duration: 0.4, ease: 'power3.out' });
    const glareX = gsap.quickTo(glareRef.current, 'x', { duration: 0.3, ease: 'power2.out' });
    const glareY = gsap.quickTo(glareRef.current, 'y', { duration: 0.3, ease: 'power2.out' });

    const handleMouseMove = (e) => {
      const rect = section.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const cardRect = card.getBoundingClientRect();
      const cardCenterX = cardRect.left + cardRect.width / 2 - rect.left;
      const cardCenterY = cardRect.top + cardRect.height / 2 - rect.top;

      const rotateX = -((y - cardCenterY) / (cardRect.height / 2)) * 13;
      const rotateY = ((x - cardCenterX) / (cardRect.width / 2)) * 13;

      xTilt(rotateY);
      yTilt(rotateX);
      glareX(e.clientX - cardRect.left - cardRect.width / 2);
      glareY(e.clientY - cardRect.top - cardRect.height / 2);
    };

    const handleMouseLeave = () => {
      xTilt(0);
      yTilt(0);
    };

    section.addEventListener('mousemove', handleMouseMove);
    section.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      ctx.revert();
      section.removeEventListener('mousemove', handleMouseMove);
      section.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  const handleDownloadClick = async () => {
    setDownloading(true);
    try {
      await onDownloadResume();
    } finally {
      setDownloading(false);
    }
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative w-full min-h-screen bg-[#050505] bg-engineering-grid overflow-hidden flex flex-col justify-between pt-24 pb-10 select-none"
    >
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          display: flex;
          width: max-content;
          animation: marquee 38s linear infinite;
        }
      `}</style>

      {/* Dark Engineering Gear & Precision Ring Backdrop */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        <div
          className="absolute -top-32 -left-32 w-[560px] h-[560px] rounded-full blur-[160px]"
          style={{ background: 'radial-gradient(circle, rgba(37,99,235,0.18), transparent 70%)' }}
        />
        <div
          className="absolute -bottom-32 -right-24 w-[520px] h-[520px] rounded-full blur-[160px]"
          style={{ background: 'radial-gradient(circle, rgba(56,189,248,0.14), transparent 70%)' }}
        />

        {/* Rotating Mechanical Gear SVG Backdrop */}
        <svg
          className="absolute -right-40 top-1/2 -translate-y-1/2 w-[680px] h-[680px] text-sky-400/[0.06] animate-[spinSlow_50s_linear_infinite]"
          viewBox="0 0 200 200"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
        >
          <circle cx="100" cy="100" r="78" strokeDasharray="6 6" />
          <circle cx="100" cy="100" r="56" />
          <circle cx="100" cy="100" r="24" />
          {Array.from({ length: 16 }).map((_, idx) => {
            const angle = (idx * 360) / 16;
            return (
              <g key={idx} transform={`rotate(${angle} 100 100)`}>
                <rect x="95" y="10" width="10" height="14" rx="2" />
                <line x1="100" y1="32" x2="100" y2="56" />
              </g>
            );
          })}
        </svg>

        <svg
          className="hidden md:block absolute -left-28 bottom-10 w-[380px] h-[380px] text-blue-500/[0.06] animate-[spinReverse_65s_linear_infinite]"
          viewBox="0 0 200 200"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.3"
        >
          <circle cx="100" cy="100" r="74" />
          <circle cx="100" cy="100" r="44" strokeDasharray="4 4" />
          {Array.from({ length: 12 }).map((_, idx) => {
            const angle = (idx * 360) / 12;
            return (
              <g key={idx} transform={`rotate(${angle} 100 100)`}>
                <rect x="94" y="14" width="12" height="14" rx="2" />
              </g>
            );
          })}
        </svg>

        {/* Background Marquee */}
        <div className="absolute inset-0 flex items-center justify-center opacity-[0.04]">
          <div className="flex whitespace-nowrap animate-marquee">
            {[...engineeringMarquee, ...engineeringMarquee].map((item, idx) => (
              <span key={idx} className="text-[11vw] font-black text-sky-400 mx-8 uppercase tracking-tighter">
                {item} &bull;
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div
        ref={contentRef}
        className="relative z-20 w-full max-w-7xl mx-auto px-5 sm:px-8 md:px-12 flex-1 flex flex-col justify-between gap-10"
      >
        {/* Top Metadata Strip */}
        <div className="hero-anim-item flex flex-wrap items-center justify-between gap-3 pt-4">
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#0C1017]/90 backdrop-blur-xl border border-blue-500/35 text-[11px] font-mono uppercase tracking-widest text-slate-200 shadow-lg">
            <span className="w-2 h-2 rounded-full bg-sky-400 animate-ping" />
            <span className="text-sky-400 font-bold">MECHANICAL PORTFOLIO</span>
            <span className="text-slate-600">|</span>
            <span>B.TECH 2023 – {PROFILE.expectedGraduation}</span>
          </div>

          <div className="hidden md:flex items-center gap-2 text-[11px] font-mono text-slate-400 tracking-wider">
            <span className="px-2.5 py-1 border border-slate-800 rounded bg-[#0C1017]/80">
              SOLIDWORKS &bull; AUTOCAD
            </span>
            <span className="px-2.5 py-1 border border-slate-800 rounded bg-[#0C1017]/80">
              NELLORE &bull; TIRUPATI
            </span>
          </div>
        </div>

        {/* Center Stage Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-8 my-auto py-4">
          {/* Left Column: Identity, Headline, Actions */}
          <div className="lg:col-span-6 flex flex-col items-start space-y-5 text-left">
            <div className="hero-anim-item inline-flex items-center gap-2.5">
              <span className="px-2.5 py-1 bg-blue-600 text-white font-mono font-bold text-[11px] rounded tracking-widest shadow-[0_0_20px_rgba(37,99,235,0.55)]">
                B.TECH MECH
              </span>
              <span className="text-slate-300 text-xs font-mono tracking-widest uppercase">
                {PROFILE.profession}
              </span>
            </div>

            <div className="hero-anim-item space-y-2">
              <p className="text-sm sm:text-base font-mono uppercase tracking-[0.25em] text-sky-400 font-semibold">
                {PROFILE.name}
              </p>
              <h1 className="text-4xl sm:text-6xl xl:text-7xl font-black tracking-tight text-white leading-[1.02]">
                Engineering Ideas{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-300 via-blue-400 to-blue-600">
                  Into Reality.
                </span>
              </h1>
            </div>

            <p className="hero-anim-item text-sm sm:text-base font-mono text-slate-300 tracking-wide">
              {PROFILE.subtitle}
            </p>

            <p className="hero-anim-item text-sm sm:text-base text-slate-400 font-light leading-relaxed max-w-xl">
              {PROFILE.summary}
            </p>

            {/* Primary & Resume CTA Buttons */}
            <div className="hero-anim-item flex flex-wrap items-center gap-3.5 pt-2">
              <a
                href="#projects"
                className="px-6 py-3.5 bg-white text-slate-950 font-bold text-xs uppercase tracking-widest rounded-xl hover:bg-sky-400 hover:text-slate-950 transition-all duration-300 shadow-[0_10px_30px_rgba(56,189,248,0.22)] flex items-center gap-2 hover:scale-[1.03] active:scale-95"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
                <span>Explore My Work</span>
              </a>

              <button
                type="button"
                onClick={handleDownloadClick}
                disabled={downloading}
                className="px-6 py-3.5 bg-blue-600 hover:bg-blue-500 disabled:opacity-70 text-white font-bold text-xs uppercase tracking-widest rounded-xl transition-all duration-300 shadow-[0_0_24px_rgba(37,99,235,0.45)] flex items-center gap-2 hover:scale-[1.03] active:scale-95 cursor-pointer"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                <span>{downloading ? 'Generating PDF...' : 'Download Resume'}</span>
              </button>

              <button
                type="button"
                onClick={onPreviewResume}
                className="px-5 py-3.5 bg-[#121212] hover:bg-slate-800 text-slate-100 border border-slate-700/80 hover:border-sky-400/50 font-bold text-xs uppercase tracking-widest rounded-xl transition-all duration-300 flex items-center gap-2 hover:scale-[1.03] active:scale-95 cursor-pointer"
              >
                <svg className="w-4 h-4 text-sky-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
                <span>Preview CV</span>
              </button>
            </div>
          </div>

          {/* Right/Center Column: 3D Tilt Portrait Poster + Academic Specs */}
          <div className="lg:col-span-6 flex flex-col sm:flex-row lg:flex-row items-center justify-center lg:justify-end gap-6 perspective-[1200px]">
            <div
              ref={cardRef}
              className="relative group transform-gpu transition-transform duration-100 ease-out will-change-transform"
            >
              {/* Steel-Blue Glow Behind Portrait Frame */}
              <div className="absolute -inset-3 bg-gradient-to-tr from-blue-600/50 via-sky-400/25 to-slate-500/20 rounded-3xl blur-2xl opacity-75 group-hover:opacity-100 transition-opacity duration-500" />

              {/* Portrait Frame */}
              <div className="relative w-[270px] sm:w-[300px] md:w-[320px] p-3 bg-[#101319]/95 backdrop-blur-2xl rounded-2xl border border-blue-500/40 shadow-[0_35px_75px_rgba(0,0,0,0.92)] overflow-hidden">
                <div
                  ref={glareRef}
                  className="absolute inset-[-50%] w-[200%] h-[200%] bg-gradient-to-tr from-transparent via-sky-200/15 to-transparent pointer-events-none transform-gpu z-30"
                />

                <div className="absolute top-5 left-5 z-20 px-3 py-1 bg-blue-600/95 text-white font-mono text-[10px] font-bold tracking-widest rounded shadow-lg">
                  MECH ENGINEER // 2027
                </div>

                <img
                  src={portraitImg}
                  alt="Portrait of Sai Yashwanth, Mechanical Engineering student"
                  className="w-full h-[330px] sm:h-[370px] object-cover object-top rounded-xl contrast-105 brightness-100 group-hover:scale-[1.02] transition-transform duration-500"
                />

                <div className="pt-3 pb-1 px-1 flex items-center justify-between text-[11px] font-mono text-slate-300">
                  <span className="font-semibold text-white">{PROFILE.name}</span>
                  <span className="text-sky-400">Nellore, AP</span>
                </div>
              </div>
            </div>

            {/* Compact Spec Card */}
            <div className="hero-anim-item w-full max-w-[270px] p-5 bg-[#0B0E14]/90 backdrop-blur-xl border border-slate-800 rounded-2xl shadow-2xl space-y-4">
              <div>
                <p className="text-[10px] font-mono uppercase tracking-widest text-sky-400 font-bold mb-1">
                  University
                </p>
                <p className="text-xs text-slate-200 font-medium leading-relaxed">
                  {PROFILE.university}
                </p>
              </div>
              <div className="pt-3 border-t border-slate-800">
                <p className="text-[10px] font-mono uppercase tracking-widest text-sky-400 font-bold mb-1">
                  Home Location
                </p>
                <p className="text-xs text-slate-300 font-light">{PROFILE.homeLocation}</p>
              </div>
              <div className="pt-3 border-t border-slate-800">
                <p className="text-[10px] font-mono uppercase tracking-widest text-sky-400 font-bold mb-1">
                  Degree Track
                </p>
                <p className="text-xs text-slate-300 font-light">
                  {PROFILE.degree} ({PROFILE.expectedGraduation})
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Status Ticker */}
        <div className="hero-anim-item flex flex-wrap items-center justify-between gap-2 pt-4 border-t border-slate-800/70 text-[11px] font-mono text-slate-400 tracking-widest uppercase">
          <span>DESIGN &bull; MECHANIZATION &bull; MATERIALS</span>
          <span className="text-sky-400/90">[ PORTFOLIO // CLASS OF 2027 ]</span>
        </div>
      </div>
    </section>
  );
};

export default Hero;
