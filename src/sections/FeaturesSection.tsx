import { useRef } from 'react';
import { motion } from 'motion/react';
import { FlaskConical, Repeat2, Package } from 'lucide-react';
import { useGSAP } from '@gsap/react';
import { gsap, ScrollTrigger } from '../lib/gsap';
import Img from '../components/Img';

const FEATURES = [
  {
    icon: FlaskConical,
    index: '01',
    title: 'Purity First',
    text: 'Each product is checked thoroughly to maintain clean, high-quality formulations you can rely on.',
  },
  {
    icon: Repeat2,
    index: '02',
    title: 'Reliable Consistency',
    text: 'Our controlled processes ensure every unit is produced with uniform standards for a dependable experience.',
  },
  {
    icon: Package,
    index: '03',
    title: 'Secure Packaging',
    text: 'Every product is sealed and protected to preserve freshness, stability, and overall product integrity.',
  },
];

export default function FeaturesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  useGSAP(() => {
    if (!headingRef.current) return;
    gsap.from(headingRef.current, {
      y: 40,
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
    <section id="features" ref={sectionRef} className="relative py-28 bg-[#f5f9fc]">
      <div className="max-w-[1400px] mx-auto px-8 lg:px-16">
        <div className="grid lg:grid-cols-[1fr_360px] gap-10 items-stretch">
          {/* Cards */}
          <div className="grid md:grid-cols-3 gap-6">
            {FEATURES.map((f, i) => {
              const Icon = f.icon;
              return (
                <motion.div
                  key={f.index}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                  className="group relative bg-white rounded-2xl p-8 flex flex-col justify-between min-h-[280px] overflow-hidden cursor-default shadow-sm hover:shadow-md transition-shadow duration-300"
                >
                  <div>
                    <div className="w-11 h-11 rounded-full bg-[#229ada]/10 flex items-center justify-center mb-6 group-hover:bg-[#229ada]/20 transition-colors duration-300">
                      <Icon size={20} className="text-[#229ada]" />
                    </div>
                    <h3 className="font-bold text-lg text-[#0a3d5c] mb-3" style={{ fontWeight: 700 }}>{f.title}</h3>
                    <p className="text-[#0a3d5c]/60 text-sm leading-relaxed">{f.text}</p>
                  </div>
                  <div className="mt-6 flex items-center justify-between">
                    <span className="text-[0.65rem] tracking-widest text-[#0a3d5c]/30 font-semibold uppercase">{f.index} / 03</span>
                    <div className="w-8 h-px bg-[#229ada]/20 group-hover:w-16 group-hover:bg-[#229ada]/60 transition-all duration-500" />
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Image tile */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="relative overflow-hidden min-h-[280px] rounded-2xl"
          >
            <Img name="extra/E_1" alt="" className="absolute inset-0 w-full h-full" style={{ objectFit: 'cover' }} />
            <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(10,61,92,0.5) 0%, transparent 50%)' }} />
            <div className="absolute bottom-6 left-6">
              <span className="section-label text-white">Research Grade</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
