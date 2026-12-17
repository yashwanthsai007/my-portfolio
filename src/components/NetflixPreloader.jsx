import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

const NetflixPreloader = ({ onComplete }) => {
  const preloaderRef = useRef(null);
  const contentRef = useRef(null);
  const timelineRef = useRef(null);
  const completedRef = useRef(false);

  const finishIntro = () => {
    if (completedRef.current) return;
    completedRef.current = true;
    if (onComplete) onComplete();
  };

  useEffect(() => {
    const preloader = preloaderRef.current;
    const content = contentRef.current;
    if (!preloader || !content) return;

    const tl = gsap.timeline({
      onComplete: finishIntro,
    });
    timelineRef.current = tl;

    tl.set(preloader, { autoAlpha: 1 })
      .fromTo(
        content,
        { scale: 0.94, opacity: 0, filter: 'blur(8px)' },
        { scale: 1, opacity: 1, filter: 'blur(0px)', duration: 0.75, ease: 'power3.out' }
      )
      .to(content, {
        scale: 1.04,
        opacity: 0,
        filter: 'blur(10px)',
        duration: 0.4,
        ease: 'power2.in',
        delay: 0.7,
      })
      .to(preloader, {
        opacity: 0,
        duration: 0.45,
        ease: 'power2.inOut',
      });

    return () => {
      tl.kill();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSkip = () => {
    if (timelineRef.current) {
      timelineRef.current.kill();
    }
    if (preloaderRef.current) {
      gsap.to(preloaderRef.current, {
        opacity: 0,
        duration: 0.25,
        ease: 'power2.out',
        onComplete: finishIntro,
      });
    } else {
      finishIntro();
    }
  };

  return (
    <div
      ref={preloaderRef}
      role="dialog"
      aria-label="Portfolio intro screen"
      className="fixed inset-0 z-[9999] bg-[#050505] flex items-center justify-center select-none overflow-hidden px-6"
    >
      {/* Subtle blueprint radial backdrop */}
      <div
        className="absolute inset-0 pointer-events-none opacity-40"
        style={{
          background:
            'radial-gradient(circle at center, rgba(37,99,235,0.18) 0%, rgba(56,189,248,0.05) 35%, transparent 70%)',
        }}
      />

      <div ref={contentRef} className="relative z-10 flex flex-col items-center gap-5 text-center">
        <div className="flex items-center gap-2.5 px-3.5 py-1 rounded-full bg-slate-900/90 border border-sky-500/30 text-[11px] font-mono uppercase tracking-[0.25em] text-sky-400">
          <span className="w-2 h-2 rounded-full bg-sky-400 animate-ping" />
          <span>Mechanical Engineering Portfolio</span>
        </div>

        <h1
          className="text-4xl sm:text-6xl md:text-7xl font-black uppercase tracking-[0.24em] text-white drop-shadow-[0_0_30px_rgba(56,189,248,0.28)]"
          style={{ fontFamily: "'Bebas Neue', 'Impact', sans-serif" }}
        >
          SAI YASWANTH
        </h1>

        <p className="text-xs font-mono uppercase tracking-[0.3em] text-slate-400">
          Engineering Ideas Into Reality
        </p>
      </div>

      <button
        type="button"
        onClick={handleSkip}
        className="absolute bottom-8 right-8 z-20 px-4 py-2 rounded-lg bg-slate-900/90 hover:bg-blue-600 text-slate-200 hover:text-white border border-slate-700/80 hover:border-sky-400/60 text-xs font-mono uppercase tracking-widest transition-all duration-200 cursor-pointer"
      >
        Skip Intro &rarr;
      </button>
    </div>
  );
};

export default NetflixPreloader;
