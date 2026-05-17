import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, ScrollTrigger } from '../lib/gsap';
import Img from '../components/Img';

export default function CinematicSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const imgRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!imgRef.current || !sectionRef.current) return;
    gsap.to(imgRef.current, {
      yPercent: 10,
      ease: 'none',
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
      },
    });
    return () => { ScrollTrigger.getAll().forEach(t => t.kill()); };
  }, { scope: sectionRef });

  return (
    <section id="purity" ref={sectionRef} className="relative overflow-hidden bg-white">
      {/* Full-width cinematic image */}
      <div className="cinematic-img-wrap" style={{ height: '75vh' }}>
        <div ref={imgRef} className="absolute inset-0 scale-110">
          <Img
            name="about/home-about-stat-image"
            alt="Luma research quality"
            className="absolute inset-0 w-full h-full"
            style={{ objectFit: 'cover', objectPosition: 'center' }}
          />
          {/* Overlay */}
          <div
            className="absolute inset-0"
            style={{ background: 'linear-gradient(to right, rgba(245,249,252,0.25) 0%, transparent 40%, transparent 60%, rgba(245,249,252,0.25) 100%)' }}
          />
        </div>

      </div>
    </section>
  );
}
