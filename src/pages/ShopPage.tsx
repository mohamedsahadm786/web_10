import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { products } from '../lib/products';
import Img from '../components/Img';

export default function ShopPage() {
  return (
    <main className="min-h-screen bg-[#f5f9fc] pt-28 pb-24">
      {/* Top gradient */}
      <div
        className="absolute top-0 inset-x-0 h-64 pointer-events-none"
        style={{ background: 'linear-gradient(to bottom, #e8f4fb, #f5f9fc)' }}
      />

      <div className="max-w-[1400px] mx-auto px-8 lg:px-16 relative">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-[0.72rem] tracking-widest text-[#0a3d5c]/40 uppercase mb-10 font-semibold">
          <Link to="/" className="hover:text-[#229ada] transition-colors duration-200">Home</Link>
          <span>/</span>
          <span className="text-[#0a3d5c]/70">Shop</span>
        </div>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mb-16"
        >
          <span className="section-label text-[#229ada] block mb-4">ALL PRODUCTS</span>
          <h1
            className="font-extrabold text-[#0a3d5c] mb-4"
            style={{ fontSize: 'clamp(2.5rem, 5vw, 5rem)', fontWeight: 800, lineHeight: 1.05 }}
          >
            Our Research Formulations
          </h1>
          <p className="text-[#0a3d5c]/60 text-base">
            {products.length} high-purity peptides — sourced from verified suppliers and packed with precision.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((p, i) => (
            <motion.div
              key={p.slug}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] }}
              className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300"
            >
              {/* Image */}
              <div className="relative aspect-[4/3] overflow-hidden bg-[#f5f9fc]">
                <Img
                  name={`products/${p.slug}`}
                  alt={p.name}
                  fit="cover"
                  className="group-hover:scale-105 transition-transform duration-700"
                />
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-[#0a3d5c]/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <Link
                    to={`/product/${p.slug}`}
                    className="pill-btn pill-btn-outline-white text-[0.78rem]"
                    style={{ padding: '0.5rem 1.5rem' }}
                  >
                    View Details
                  </Link>
                </div>
                {/* Price badge */}
                {p.price ? (
                  <div
                    className="absolute top-3 right-3 px-3 py-1 rounded-full text-[0.68rem] font-bold"
                    style={{ background: '#229ada', color: '#fff' }}
                  >
                    {p.price}
                  </div>
                ) : (
                  <div
                    className="absolute top-3 right-3 px-3 py-1 rounded-full text-[0.68rem] font-bold"
                    style={{ background: 'rgba(10,61,92,0.15)', color: '#0a3d5c' }}
                  >
                    Enquire
                  </div>
                )}
              </div>
              {/* Info */}
              <div className="p-5">
                <h3
                  className="font-bold text-[#0a3d5c] text-sm mb-1 group-hover:text-[#229ada] transition-colors duration-200"
                  style={{ fontWeight: 700 }}
                >
                  {p.name}
                </h3>
                <p className="text-[#0a3d5c]/50 text-xs leading-relaxed line-clamp-2">{p.blurb}</p>

                <div className="mt-4 flex items-center justify-between">
                  <Link
                    to={`/product/${p.slug}`}
                    className="text-[0.75rem] font-semibold text-[#229ada] hover:underline"
                  >
                    View Details →
                  </Link>
                  <a
                    href="https://wa.me/971543800625"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[0.75rem] font-semibold text-[#0a3d5c]/50 hover:text-[#229ada] transition-colors"
                  >
                    Enquire
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </main>
  );
}
