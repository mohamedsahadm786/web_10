import { useRef } from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { useGSAP } from '@gsap/react';
import { gsap, ScrollTrigger } from '../lib/gsap';
import Img from '../components/Img';

const PRODUCT_ROWS = [
  [
    { name: 'BPC-157 & TB-500', slug: 'bpc-157-tb-500-40mg' },
    { name: 'NAD+ 1,000mg', slug: 'nad-1000mg' },
    { name: 'Glow 70mg', slug: 'glow-70mg' },
  ],
  [
    { name: 'Retatrutide 20mg', slug: 'retatrutide-20mg' },
    { name: 'Retatrutide 40mg', slug: 'retatrutide-40mg' },
    { name: 'Tirzepatide', slug: 'tirzepatide-20mg' },
  ],
];

export default function ProductsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const bigTextRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!bigTextRef.current) return;
    gsap.from(bigTextRef.current, {
      opacity: 0,
      y: 80,
      duration: 1.2,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: bigTextRef.current,
        start: 'top 85%',
        once: true,
      },
    });
    return () => { ScrollTrigger.getAll().forEach(t => t.kill()); };
  }, { scope: sectionRef });

  return (
    <section id="products" ref={sectionRef} className="relative bg-white overflow-hidden">
      {/* Header area */}
      <div className="max-w-[1400px] mx-auto px-8 lg:px-16 pt-24 pb-0">
        {/* Section label + number */}
        <div className="flex items-center justify-between mb-12">
          <span className="section-label text-[#229ada]">PRODUCTS</span>
          <span className="section-label text-[#0a3d5c]/40">[03]</span>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Left: heading + floating product */}
          <div className="relative">
            <motion.h2
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="font-extrabold italic text-[#0a3d5c] leading-tight mb-8"
              style={{
                fontSize: 'clamp(2rem, 4vw, 3.5rem)',
                fontWeight: 800,
                lineHeight: 1.1,
              }}
            >
              Research formulations packed with precision and care.
            </motion.h2>

          </div>

          {/* Right: paragraph */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <p className="text-[#0a3d5c]/70 text-lg leading-relaxed mb-6">
              Each Alluvi formulation is developed with a strong focus on purity, consistency, and safe handling practices — giving researchers the confidence to work with products that meet strict quality standards.
            </p>
            <Link to="/shop" className="pill-btn pill-btn-outline-blue">
              Browse All Products →
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Giant OUR PRODUCTS text */}
      <div
        ref={bigTextRef}
        className="overflow-hidden px-8 lg:px-16 pb-8"
        style={{ maxWidth: '1400px', margin: '0 auto' }}
      >
        <div
          className="font-extrabold text-[#229ada] no-select leading-none"
          style={{
            fontSize: 'clamp(4rem, 13vw, 14rem)',
            fontWeight: 800,
            letterSpacing: '-0.04em',
            lineHeight: 0.85,
            opacity: 0.15,
          }}
        >
          OUR PRODUCTS
        </div>
      </div>

      {/* Product category grid */}
      <div
        id="products-grid"
        className="max-w-[1400px] mx-auto px-8 lg:px-16 pb-24"
        style={{ borderTop: '1px solid rgba(10,61,92,0.08)' }}
      >
        {/* Left product image + right paragraph */}
        <div className="grid lg:grid-cols-2 gap-16 items-center py-16">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
            className="relative rounded-2xl overflow-hidden"
            style={{ height: '380px' }}
          >
            <Img
              name="products/retatrutide-40mg"
              alt="Retatrutide 40mg"
              className="absolute inset-0 w-full h-full"
              style={{ objectFit: 'cover', objectPosition: 'center' }}
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.1 }}
          >
            <span className="section-label text-[#229ada] block mb-4">OUR RANGE</span>
            <p className="text-[#0a3d5c]/70 text-lg leading-relaxed">
              Because every peptide has its story. That is why our research formulations range from cutting-edge weight-loss peptides to advanced metabolic support, anti-aging solutions, and cellular regeneration compounds.
            </p>
          </motion.div>
        </div>

        {/* Product name grid with divider lines */}
        <div style={{ borderTop: '1px solid rgba(10,61,92,0.12)' }}>
          {PRODUCT_ROWS.map((row, ri) => (
            <div
              key={ri}
              className="grid grid-cols-1 md:grid-cols-3"
              style={{ borderBottom: '1px solid rgba(10,61,92,0.12)' }}
            >
              {row.map((p, pi) => (
                <Link
                  key={p.slug}
                  to={`/product/${p.slug}`}
                  className="product-link flex items-center justify-between group"
                  style={{
                    borderRight: pi < row.length - 1 ? '1px solid rgba(10,61,92,0.12)' : 'none',
                    paddingLeft: pi > 0 ? '2rem' : '0',
                    paddingRight: '1rem',
                  }}
                >
                  <span>{p.name}</span>
                  <span
                    className="text-[#229ada] opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                    style={{ fontSize: '1rem' }}
                  >
                    →
                  </span>
                </Link>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
