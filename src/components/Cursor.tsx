import { useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';

export default function Cursor() {
  const mx = useMotionValue(-100);
  const my = useMotionValue(-100);
  const sx = useSpring(mx, { stiffness: 200, damping: 28, mass: 0.5 });
  const sy = useSpring(my, { stiffness: 200, damping: 28, mass: 0.5 });
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const move = (e: MouseEvent) => { mx.set(e.clientX); my.set(e.clientY); };
    const over = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      const isPointer = t.closest('a,button,[role="button"],[data-hover]') !== null;
      if (dotRef.current) {
        dotRef.current.style.transform = isPointer ? 'scale(2.5)' : 'scale(1)';
      }
    };
    window.addEventListener('mousemove', move);
    window.addEventListener('mouseover', over);
    return () => {
      window.removeEventListener('mousemove', move);
      window.removeEventListener('mouseover', over);
    };
  }, [mx, my]);

  if (typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches) return null;

  return (
    <>
      {/* ring */}
      <motion.div
        style={{ x: sx, y: sy, translateX: '-50%', translateY: '-50%' }}
        className="fixed top-0 left-0 z-[9999] pointer-events-none"
      >
        <div className="w-8 h-8 rounded-full border border-[#229ada]/50" />
      </motion.div>
      {/* dot */}
      <motion.div
        style={{ x: mx, y: my, translateX: '-50%', translateY: '-50%' }}
        className="fixed top-0 left-0 z-[9999] pointer-events-none"
      >
        <div
          ref={dotRef}
          className="w-2 h-2 rounded-full bg-[#229ada] transition-transform duration-200"
        />
      </motion.div>
    </>
  );
}
