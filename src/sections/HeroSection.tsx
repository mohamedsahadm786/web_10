import { useRef } from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { useGSAP } from '@gsap/react';
import { gsap, ScrollTrigger } from '../lib/gsap';
import Img from '../components/Img';

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!bgRef.current || !sectionRef.current) return;
    gsap.to(bgRef.current, {
      yPercent: 20,
      ease: 'none',
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      },
    });
    return () => { ScrollTrigger.getAll().forEach(t => t.kill()); };
  }, { scope: sectionRef });

  return (
    <section
      id="first"
      ref={sectionRef}
      className="relative min-h-screen overflow-hidden flex flex-col"
      style={{ background: 'linear-gradient(160deg, #e8f4fb 0%, #f5f9fc 40%, #ffffff 100%)' }}
    >
      {/* Background hero image */}
      <div ref={bgRef} className="absolute inset-0 scale-110 pointer-events-none">
        <Img
          name="hero/home-hero-background-image"
          alt=""
          className="absolute inset-0 w-full h-full"
          style={{ objectFit: 'cover', objectPosition: 'center', opacity: 0.18 }}
        />
      </div>

      {/* Top section label */}
      <div className="relative z-10 pt-32 px-8 lg:px-16">
        <span className="section-label text-[#229ada]">HIGH-PURITY RESEARCH PEPTIDES</span>
      </div>

      {/* Floating product images — right half */}
      <div className="absolute inset-0 pointer-events-none z-10">
        {/* Main product */}
        <div
          className="absolute bob-1"
          style={{ right: '8%', top: '12%', width: 'clamp(220px, 28vw, 420px)' }}
        >
          <Img
            name="hero/home-hero-product-image"
            alt="Luma peptide product"
            fit="contain"
            className="w-full drop-shadow-2xl"
          />
        </div>
      </div>

      {/* Bottom-left massive text */}
      <div className="relative z-10 mt-auto px-8 lg:px-16 pb-0">
        <motion.h1
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
          className="font-extrabold uppercase text-white leading-none no-select"
          style={{
            fontSize: 'clamp(3rem, 7vw, 7.5rem)',
            fontWeight: 800,
            lineHeight: 0.9,
            letterSpacing: '-0.02em',
            textShadow: '0 2px 40px rgba(10,61,92,0.18)',
            color: '#0a3d5c',
            maxWidth: '60%',
          }}
        >
          YOUR WEIGHT-LOSS JOURNEY REINVENTED BY SCIENCE&nbsp;↗
        </motion.h1>
      </div>

      {/* Bottom bar */}
      <div
        className="relative z-10 mt-6 px-8 lg:px-16 py-5 flex items-center justify-between border-t border-[#229ada]/20"
        style={{ background: 'rgba(34,154,218,0.04)' }}
      >
        <span className="section-label text-[#229ada] hidden md:block">
          HIGH-PURITY RESEARCH PEPTIDES / THE FUTURE
        </span>
        <div className="flex items-center gap-2">
          <span className="section-label text-[#0a3d5c]/60">↓ SCROLL DOWN AND ENTER</span>
        </div>
        <div className="hidden lg:flex items-center gap-3">
          {['01', '02', '03', '04'].map((n, i) => (
            <span
              key={n}
              className={`text-[0.68rem] font-semibold ${i === 0 ? 'text-[#229ada]' : 'text-[#0a3d5c]/30'}`}
            >
              {n}
            </span>
          ))}
        </div>
        <Link to="/shop" className="pill-btn pill-btn-outline-blue hidden lg:inline-flex" style={{ padding: '0.5rem 1.5rem', fontSize: '0.78rem' }}>
          SHOP NOW
        </Link>
      </div>
    </section>
  );
}
