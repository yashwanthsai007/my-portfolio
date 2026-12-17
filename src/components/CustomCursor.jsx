import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';

const CustomCursor = () => {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const spotlightRef = useRef(null);
  const [isDesktopPointer, setIsDesktopPointer] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(pointer: fine) and (min-width: 1024px)');

    const syncPointerMode = () => {
      const enabled = mediaQuery.matches;
      setIsDesktopPointer(enabled);
      document.documentElement.classList.toggle('desktop-custom-cursor', enabled);
    };

    syncPointerMode();
    mediaQuery.addEventListener('change', syncPointerMode);

    return () => {
      mediaQuery.removeEventListener('change', syncPointerMode);
      document.documentElement.classList.remove('desktop-custom-cursor');
    };
  }, []);

  useEffect(() => {
    if (!isDesktopPointer) return undefined;

    const dot = dotRef.current;
    const ring = ringRef.current;
    const spotlight = spotlightRef.current;
    if (!dot || !ring) return undefined;

    gsap.set([dot, ring], { scale: 0.5, opacity: 0, transformOrigin: '50% 50%' });

    const xToDot = gsap.quickTo(dot, 'x', { duration: 0.05, ease: 'power2.out' });
    const yToDot = gsap.quickTo(dot, 'y', { duration: 0.05, ease: 'power2.out' });
    const xToRing = gsap.quickTo(ring, 'x', { duration: 0.16, ease: 'power3.out' });
    const yToRing = gsap.quickTo(ring, 'y', { duration: 0.16, ease: 'power3.out' });

    const handleMouseMove = (e) => {
      const x = e.clientX;
      const y = e.clientY;
      const target = e.target;
      const isFormField =
        target instanceof HTMLElement &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable);

      xToDot(x - 5);
      yToDot(y - 5);
      xToRing(x - 20);
      yToRing(y - 20);

      if (spotlight) {
        spotlight.style.transform = `translate3d(${x - 320}px, ${y - 320}px, 0)`;
      }

      gsap.to([dot, ring], {
        opacity: isFormField ? 0 : 1,
        scale: isFormField ? 0.5 : 1,
        duration: 0.15,
        overwrite: 'auto',
      });
    };

    const handleMouseLeave = () => {
      gsap.to([dot, ring], { opacity: 0, scale: 0.5, duration: 0.25, ease: 'power2.inOut' });
      if (spotlight) gsap.to(spotlight, { opacity: 0, duration: 0.25 });
    };

    const handleMouseEnter = () => {
      if (spotlight) gsap.to(spotlight, { opacity: 1, duration: 0.25 });
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseenter', handleMouseEnter);
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseenter', handleMouseEnter);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [isDesktopPointer]);

  if (!isDesktopPointer) return null;

  return (
    <>
      <div
        ref={spotlightRef}
        className="fixed top-0 left-0 w-[640px] h-[640px] rounded-full pointer-events-none z-[9990] opacity-0 blur-[100px] transition-opacity duration-300 no-print"
        style={{
          background:
            'radial-gradient(circle, rgba(37,99,235,0.16) 0%, rgba(56,189,248,0.06) 45%, transparent 75%)',
        }}
      />
      <div
        ref={dotRef}
        className="fixed top-0 left-0 z-[9998] pointer-events-none w-2.5 h-2.5 bg-sky-400 rounded-full shadow-[0_0_12px_#38BDF8] no-print"
      />
      <div
        ref={ringRef}
        className="fixed top-0 left-0 z-[9998] pointer-events-none w-10 h-10 border border-blue-500/60 rounded-full backdrop-blur-[1px] no-print"
      />
    </>
  );
};

export default CustomCursor;
