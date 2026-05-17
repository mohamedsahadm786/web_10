import { motion } from 'motion/react';
import { Star } from 'lucide-react';
import Img from '../components/Img';

const REVIEWS = [
  {
    name: 'Michael Reed',
    role: 'Research Assistant',
    quote:
      'Consistent products, clear guidance, and quick replies made the whole process simple and genuinely reassuring from start to finish.',
    img: 'testimonials/home-testimonial-michael-reed',
  },
  {
    name: 'Emily Carter',
    role: 'Wellness Consultant',
    quote:
      'Fast support and reliable formulations every time — ordering with Alluvi has been smooth, dependable, and refreshingly straightforward.',
    img: 'testimonials/home-testimonial-emily-carter',
  },
  {
    name: 'Sofia Bennett',
    role: 'Fitness Coordinator',
    quote:
      'Everything arrived securely sealed, communication was excellent, and the overall service felt exactly like a premium brand should.',
    img: 'testimonials/home-testimonial-sofia-bennett',
  },
];

const WhatsAppIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/>
  </svg>
);

export default function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      className="relative overflow-hidden py-32"
      style={{ background: 'linear-gradient(135deg, #1a3a5c 0%, #6b35a0 100%)' }}
    >
      {/* Section number */}
      <div className="absolute top-8 right-8 lg:right-16">
        <span className="section-label text-white/30">[05]</span>
      </div>

      <div className="max-w-[1400px] mx-auto px-8 lg:px-16">
        {/* Label */}
        <span className="section-label text-white/50 block mb-8">TESTIMONIALS</span>

        {/* Giant heading */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="mb-6"
        >
          <h2
            className="font-extrabold text-white no-select leading-none"
            style={{
              fontSize: 'clamp(2.5rem, 8vw, 9rem)',
              fontWeight: 800,
              letterSpacing: '-0.03em',
              lineHeight: 0.9,
            }}
          >
            TRUSTED ✦ BY THOUSANDS
          </h2>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="text-white/60 text-lg mb-16 max-w-lg"
        >
          What Our Customers Say
        </motion.p>

        {/* Three text columns */}
        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {[
            { label: 'Researchers', text: 'Scientists and lab professionals rely on Alluvi for precise, consistent peptide formulations.' },
            { label: 'Health Professionals', text: 'Practitioners trust our strict purity standards and verified supplier documentation.' },
            { label: 'Wellness Enthusiasts', text: 'Individuals seeking quality research-grade compounds find Alluvi dependable every time.' },
          ].map((col, i) => (
            <motion.div
              key={col.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.1 }}
            >
              <p className="section-label text-white/40 mb-3">{col.label}</p>
              <p className="text-white/70 text-base leading-relaxed">{col.text}</p>
            </motion.div>
          ))}
        </div>

        {/* WhatsApp CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mb-20"
        >
          <a
            href="https://wa.me/971543800625"
            target="_blank"
            rel="noopener noreferrer"
            className="pill-btn pill-btn-outline-white inline-flex items-center gap-2"
          >
            <WhatsAppIcon /> Chat on WhatsApp →
          </a>
        </motion.div>

        {/* Testimonial cards — horizontal scroll */}
        <div className="flex gap-6 overflow-x-auto hide-scrollbar pb-4">
          {REVIEWS.map((r, i) => (
            <motion.div
              key={r.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.12 }}
              className="testimonial-card flex-shrink-0"
              style={{ minWidth: '320px', maxWidth: '360px' }}
            >
              <div className="flex items-center gap-4 mb-5">
                <div className="w-14 h-14 rounded-full overflow-hidden border border-white/20 shrink-0">
                  <Img name={r.img} alt={r.name} rounded />
                </div>
                <div>
                  <p className="font-bold text-white text-sm">{r.name}</p>
                  <p className="text-white/50 text-xs mt-0.5">{r.role}</p>
                </div>
              </div>

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: 5 }).map((_, si) => (
                  <Star key={si} size={13} className="text-yellow-400 fill-yellow-400" />
                ))}
              </div>

              <p className="text-white/70 text-sm leading-relaxed italic">"{r.quote}"</p>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-20 text-center">
          <p className="text-white/60 text-xl mb-6">Ready to order? Let's talk.</p>
          <a
            href="https://wa.me/971543800625"
            target="_blank"
            rel="noopener noreferrer"
            className="pill-btn pill-btn-whatsapp inline-flex items-center gap-2"
          >
            <WhatsAppIcon /> Start Your Order →
          </a>
        </div>
      </div>
    </section>
  );
}
