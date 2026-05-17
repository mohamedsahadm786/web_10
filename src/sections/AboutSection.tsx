import { useRef } from 'react';
import { motion } from 'motion/react';
import { useGSAP } from '@gsap/react';
import { gsap, ScrollTrigger } from '../lib/gsap';

const STATS = [
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/></svg>
    ),
    text: '25+ High-Purity Peptides',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M9 12l2 2 4-4"/><circle cx="12" cy="12" r="9"/></svg>
    ),
    text: '100% Purity Verified',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
    ),
    text: 'Fast WhatsApp Support',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
    ),
    text: 'Trusted by Thousands',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
    ),
    text: 'Sealed & Protected',
  },
];

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!headingRef.current) return;
    gsap.from(headingRef.current, {
      y: 50,
      opacity: 0,
      duration: 1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: headingRef.current,
        start: 'top 85%',
        once: true,
      },
    });
    return () => { ScrollTrigger.getAll().forEach(t => t.kill()); };
  }, { scope: sectionRef });

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative overflow-hidden"
      style={{ background: '#229ada' }}
    >
      {/* Section number */}
      <div className="absolute top-8 right-8 lg:right-16">
        <span className="section-label text-white/50">[02]</span>
      </div>

      {/* Main content */}
      <div className="max-w-[1400px] mx-auto px-8 lg:px-16 pt-24 pb-16">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left */}
          <div>
            <span className="section-label text-white/60 block mb-6">WHO WE ARE</span>
            <h2
              ref={headingRef}
              className="font-extrabold text-white leading-tight mb-8"
              style={{
                fontSize: 'clamp(2.2rem, 4.5vw, 4rem)',
                fontWeight: 800,
                lineHeight: 1.1,
              }}
            >
              Advancing Modern Research with Smarter Formulations
            </h2>
          </div>

          {/* Right */}
          <div className="flex flex-col gap-6 lg:pt-8">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="text-white/80 text-base leading-relaxed"
            >
              Alluvi is committed to advancing high-quality peptide and supplement research through clean, reliable, and precisely developed formulations. Every product is sourced from verified suppliers and carefully packed to ensure consistency, purity, and reliability.
            </motion.p>
            <motion.a
              href="/shop"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="pill-btn pill-btn-outline-white self-start"
            >
              Discover Alluvi →
            </motion.a>
          </div>
        </div>
      </div>

      {/* Horizontal scrolling stats */}
      <div
        className="border-t border-white/20 overflow-hidden"
        style={{ background: 'rgba(0,0,0,0.06)' }}
      >
        <div className="flex" ref={trackRef} style={{ width: 'max-content' }}>
          {/* Double for seamless marquee */}
          {[...STATS, ...STATS].map((s, i) => (
            <div
              key={i}
              className="flex items-center gap-4 px-10 py-7 border-r border-white/15 shrink-0"
              style={{ minWidth: '260px' }}
            >
              <span className="text-white/70">{s.icon}</span>
              <span className="section-label text-white whitespace-nowrap">{s.text}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Animated marquee version below */}
      <div className="overflow-hidden border-t border-white/10" style={{ background: 'rgba(0,0,0,0.04)' }}>
        <div className="marquee-track flex" style={{ width: 'max-content' }}>
          {[...STATS, ...STATS, ...STATS].map((s, i) => (
            <div key={i} className="flex items-center gap-4 px-12 py-5 shrink-0">
              <span className="text-white/50">{s.icon}</span>
              <span
                className="font-bold text-white/30 whitespace-nowrap"
                style={{ fontSize: '1.1rem', letterSpacing: '0.08em' }}
              >
                {s.text}
              </span>
              <span className="text-white/20 mx-4" style={{ fontSize: '1.5rem' }}>✦</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
