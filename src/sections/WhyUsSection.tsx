import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

const SERVICES = [
  { num: '001', title: 'PURITY FIRST', desc: 'Verified clean, high-quality formulations' },
  { num: '002', title: 'RELIABLE CONSISTENCY', desc: 'Uniform standards every unit' },
  { num: '003', title: 'SECURE PACKAGING', desc: 'Sealed and protected integrity' },
  { num: '004', title: 'VERIFIED SUPPLIERS', desc: 'Strict testing documentation' },
  { num: '005', title: 'FAST SUPPORT', desc: 'WhatsApp assistance always available' },
  { num: '006', title: 'CUSTOMER FOCUSED', desc: 'Smooth dependable experience' },
  { num: '007', title: 'FULL RESEARCH GRADE', desc: 'Single source, complete solution' },
];

export default function WhyUsSection() {
  return (
    <section id="why-us" className="relative overflow-hidden">
      <div className="flex flex-col lg:flex-row min-h-[80vh]">
        {/* LEFT — Blue */}
        <div
          className="flex-1 flex flex-col justify-center px-8 lg:px-16 py-24"
          style={{ background: '#229ada' }}
        >
          {/* Section label */}
          <span className="section-label text-white/60 block mb-8">WHY CHOOSE ALLUVI</span>

          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="font-extrabold text-white leading-tight mb-8"
            style={{
              fontSize: 'clamp(2rem, 4vw, 3.5rem)',
              fontWeight: 800,
              lineHeight: 1.1,
            }}
          >
            The true value of quality research
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-white/80 text-base leading-relaxed mb-4 max-w-md"
          >
            It is our formulations that make the difference, by ensuring each stage meets strict purity and consistency standards.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-white/70 text-base leading-relaxed mb-10 max-w-md"
          >
            An ecosystem designed to take research to its full potential.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            <Link to="/shop" className="pill-btn pill-btn-outline-white self-start">
              Explore our products →
            </Link>
          </motion.div>
        </div>

        {/* RIGHT — White */}
        <div
          className="flex-1 flex flex-col justify-center px-8 lg:px-16 py-24 bg-white"
        >
          {SERVICES.map((s, i) => (
            <motion.div
              key={s.num}
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              className="service-row group cursor-default"
            >
              {/* Number */}
              <span
                className="font-bold text-[#0a3d5c] text-sm"
                style={{ fontWeight: 700 }}
              >
                {s.num}
              </span>

              {/* Icon + Title */}
              <div className="flex items-center gap-3">
                <span
                  className="inline-flex items-center justify-center w-7 h-7 rounded-full border-2 text-[#0a3d5c] group-hover:border-[#229ada] group-hover:text-[#229ada] transition-colors duration-200"
                  style={{ borderColor: 'rgba(10,61,92,0.2)', fontSize: '0.7rem' }}
                >
                  ⊕
                </span>
                <span
                  className="section-label text-[#0a3d5c] group-hover:text-[#229ada] transition-colors duration-200"
                >
                  {s.title}
                </span>
              </div>

              {/* Description */}
              <span
                className="text-[0.78rem] text-[#0a3d5c]/50 text-right"
              >
                {s.desc}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
