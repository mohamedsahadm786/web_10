import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Star, ChevronDown } from 'lucide-react';
import { products } from '../lib/products';
import Img from '../components/Img';

const DETAILS = [
  { row: 'Form',     val: 'Lyophilised powder' },
  { row: 'Purity',   val: 'Verified — third-party tested' },
  { row: 'Storage',  val: 'Cool, dry, away from light' },
  { row: 'Handling', val: 'Sealed & protected packaging' },
];

const WhatsAppIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/>
  </svg>
);

export default function ProductPage() {
  const { slug } = useParams<{ slug: string }>();
  const product = products.find((p) => p.slug === slug);

  const [activeThumb, setActiveThumb] = useState(0);
  const [openDetail, setOpenDetail] = useState(false);

  if (!product) {
    return (
      <main className="min-h-screen flex flex-col items-center justify-center gap-6 bg-[#f5f9fc] pt-20">
        <p className="font-bold text-2xl text-[#0a3d5c]">Product not found</p>
        <Link to="/shop" className="pill-btn pill-btn-filled-blue">Back to Shop</Link>
      </main>
    );
  }

  const thumbs = [1, 2, 3, 4].map((n) => `product-gallery/${product.slug}_${n}`);
  const mainImage = thumbs[activeThumb];

  const related = products.filter((p) => p.slug !== product.slug).slice(0, 4);

  return (
    <main className="min-h-screen pt-28 pb-24 bg-white">
      <div className="max-w-[1400px] mx-auto px-8 lg:px-16">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-[0.72rem] tracking-widest text-[#0a3d5c]/40 uppercase mb-12 font-semibold">
          <Link to="/" className="hover:text-[#229ada] transition-colors cursor-pointer">Home</Link>
          <span>/</span>
          <Link to="/shop" className="hover:text-[#229ada] transition-colors cursor-pointer">Shop</Link>
          <span>/</span>
          <span className="text-[#0a3d5c]/70">{product.name}</span>
        </div>

        {/* Main grid */}
        <div className="grid lg:grid-cols-2 gap-16 mb-24">
          {/* Images */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Main image */}
            <div
              className="relative aspect-[3/2] overflow-hidden rounded-2xl mb-4"
              style={{ background: '#f5f9fc' }}
            >
              <Img name={mainImage} alt={product.name} fit="contain" className="p-8" />
            </div>
            {/* Thumbnails */}
            <div className="grid grid-cols-4 gap-3">
              {thumbs.map((t, i) => (
                <button
                  key={i}
                  onClick={() => setActiveThumb(i)}
                  className={`relative aspect-[3/2] overflow-hidden rounded-lg transition-all duration-200 cursor-pointer ${
                    i === activeThumb
                      ? 'ring-2 ring-[#229ada]'
                      : 'ring-1 ring-[#0a3d5c]/10 hover:ring-[#229ada]/40'
                  }`}
                  style={{ background: '#f5f9fc' }}
                >
                  <Img name={t} alt="" fit="cover" />
                </button>
              ))}
            </div>
          </motion.div>

          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col"
          >
            <span className="section-label text-[#229ada] mb-4">Research Formulation</span>
            <h1
              className="font-extrabold text-[#0a3d5c] mb-4 leading-tight"
              style={{ fontSize: 'clamp(1.8rem, 3vw, 3rem)', fontWeight: 800 }}
            >
              {product.name}
            </h1>

            {/* Price */}
            <div className="mb-4">
              {product.price ? (
                <span className="font-bold text-2xl text-[#229ada]" style={{ fontWeight: 700 }}>
                  {product.price}
                </span>
              ) : (
                <span className="text-[#0a3d5c]/50 text-base">Price on enquiry</span>
              )}
            </div>

            {/* Stars */}
            <div className="flex items-center gap-2 mb-8">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={14} className="text-yellow-400 fill-yellow-400" />
              ))}
              <span className="text-[0.72rem] text-[#0a3d5c]/40 font-semibold">(5.0)</span>
            </div>

            <p className="text-[#0a3d5c]/70 text-base leading-relaxed mb-10">{product.blurb}</p>

            {/* CTA */}
            <a
              href="https://wa.me/971543800625"
              target="_blank"
              rel="noopener noreferrer"
              className="pill-btn pill-btn-whatsapp flex items-center gap-2 w-fit mb-6"
            >
              <WhatsAppIcon />
              {product.price ? 'Order on WhatsApp' : 'Enquire on WhatsApp'}
            </a>

            {/* Details accordion */}
            <div className="border-t border-[#0a3d5c]/10 mt-4">
              <button
                onClick={() => setOpenDetail(!openDetail)}
                className="w-full flex items-center justify-between py-4 text-[0.78rem] font-semibold tracking-widest text-[#0a3d5c] uppercase hover:text-[#229ada] transition-colors cursor-pointer"
              >
                Product Details
                <ChevronDown
                  size={15}
                  className={`transition-transform duration-300 ${openDetail ? 'rotate-180' : ''}`}
                />
              </button>
              {openDetail && (
                <div className="pb-4 border-t border-[#0a3d5c]/06">
                  {DETAILS.map((d) => (
                    <div
                      key={d.row}
                      className="flex items-center justify-between py-3 border-b border-[#0a3d5c]/06 last:border-0"
                    >
                      <span className="text-[0.72rem] tracking-widest text-[#0a3d5c]/40 uppercase font-semibold">
                        {d.row}
                      </span>
                      <span className="text-[0.78rem] text-[#0a3d5c]">{d.val}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </div>

        {/* Related products */}
        <div>
          <h2 className="font-bold text-xl text-[#0a3d5c] mb-8" style={{ fontWeight: 700 }}>
            You May Also Like
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            {related.map((p, i) => (
              <motion.div
                key={p.slug}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300"
              >
                <Link to={`/product/${p.slug}`} className="block cursor-pointer">
                  <div className="relative aspect-[3/2] overflow-hidden" style={{ background: '#f5f9fc' }}>
                    <Img
                      name={`products/${p.slug}`}
                      alt={p.name}
                      fit="cover"
                      className="group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  <div className="p-4">
                    <p
                      className="font-bold text-xs text-[#0a3d5c] group-hover:text-[#229ada] transition-colors duration-200"
                      style={{ fontWeight: 700 }}
                    >
                      {p.name}
                    </p>
                    {p.price && (
                      <p className="text-[0.68rem] text-[#229ada] mt-1 font-semibold">{p.price}</p>
                    )}
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
