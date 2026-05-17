import { useRef } from 'react';
import { motion } from 'motion/react';
import Img from '../components/Img';

export default function PrecisionSection() {
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <section ref={sectionRef} className="relative bg-white overflow-hidden">
      {/* Full-width image / video */}
      <div className="w-full overflow-hidden" style={{ height: '50vh' }}>
        <Img
          name="about/video"
          alt="Luma precision"
          className="w-full h-full"
          style={{ objectFit: 'cover', objectPosition: 'center' }}
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'linear-gradient(to bottom, transparent 60%, #ffffff 100%)',
          }}
        />
      </div>

      {/* Giant PRECISION text */}
      <div className="relative max-w-[1400px] mx-auto px-8 lg:px-16 py-16">
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        >
          <h2
            className="font-extrabold text-[#229ada] no-select leading-none"
            style={{
              fontSize: 'clamp(4rem, 12vw, 13rem)',
              fontWeight: 800,
              letterSpacing: '-0.04em',
              lineHeight: 0.9,
            }}
          >
            PRECISION
          </h2>
        </motion.div>

        <div className="flex flex-col lg:flex-row items-start lg:items-center gap-12 mt-12">
          {/* E_1 decorative image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-32 h-32 lg:w-48 lg:h-48 rounded-full overflow-hidden shrink-0"
          >
            <Img
              name="extra/E_1"
              alt=""
              className="w-full h-full"
              style={{ objectFit: 'cover' }}
            />
          </motion.div>

          <div className="flex flex-col gap-4">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-[#0a3d5c]/70 text-lg leading-relaxed max-w-xl"
            >
              Every formulation is engineered to exact standards — from sourcing to sealing. Purity is not a promise, it is our process.
            </motion.p>
            <motion.a
              href="/shop"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="pill-btn pill-btn-outline-blue self-start"
            >
              Learn more →
            </motion.a>
          </div>
        </div>
      </div>
    </section>
  );
}
