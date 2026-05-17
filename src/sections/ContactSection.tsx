import { motion } from 'motion/react';
import { MapPin, Phone, Mail } from 'lucide-react';

const WhatsAppIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/>
  </svg>
);

export default function ContactSection() {
  return (
    <section id="contact" className="relative bg-white py-32 overflow-hidden">
      {/* Section number */}
      <div className="absolute top-8 right-8 lg:right-16">
        <span className="section-label text-[#0a3d5c]/30">[06]</span>
      </div>

      <div className="max-w-[1400px] mx-auto px-8 lg:px-16">
        {/* Label */}
        <span className="section-label text-[#229ada] block mb-8">CONTACT US</span>

        <div className="grid lg:grid-cols-2 gap-20 items-start">
          {/* Left: heading */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            <h2
              className="font-extrabold text-[#0a3d5c] leading-tight mb-8"
              style={{
                fontSize: 'clamp(2.5rem, 5vw, 5rem)',
                fontWeight: 800,
                lineHeight: 1.05,
              }}
            >
              Talk to Us
            </h2>
            <p className="text-[#0a3d5c]/60 text-lg leading-relaxed max-w-md">
              Reach out anytime for product details, order help, or personalised assistance — we are here to support you.
            </p>
          </motion.div>

          {/* Right: contact info + WhatsApp */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-8"
          >
            {/* Contact details */}
            <div className="flex flex-col gap-5">
              <div className="flex items-center gap-4">
                <div
                  className="w-11 h-11 rounded-full flex items-center justify-center shrink-0"
                  style={{ background: 'rgba(34,154,218,0.1)' }}
                >
                  <MapPin size={16} className="text-[#229ada]" />
                </div>
                <span className="text-[#0a3d5c] text-base">Level 5, Dubai, UAE</span>
              </div>

              <a
                href="mailto:sales@lumauae.com"
                className="flex items-center gap-4 group cursor-pointer"
              >
                <div
                  className="w-11 h-11 rounded-full flex items-center justify-center shrink-0 group-hover:bg-[#229ada] transition-colors duration-200"
                  style={{ background: 'rgba(34,154,218,0.1)' }}
                >
                  <Mail size={16} className="text-[#229ada] group-hover:text-white transition-colors" />
                </div>
                <span className="text-[#0a3d5c] text-base group-hover:text-[#229ada] transition-colors duration-200">
                  sales@lumauae.com
                </span>
              </a>

              <a
                href="tel:+971543800625"
                className="flex items-center gap-4 group cursor-pointer"
              >
                <div
                  className="w-11 h-11 rounded-full flex items-center justify-center shrink-0 group-hover:bg-[#229ada] transition-colors duration-200"
                  style={{ background: 'rgba(34,154,218,0.1)' }}
                >
                  <Phone size={16} className="text-[#229ada] group-hover:text-white transition-colors" />
                </div>
                <span className="text-[#0a3d5c] text-base group-hover:text-[#229ada] transition-colors duration-200">
                  +971 54 380 0625
                </span>
              </a>
            </div>

            {/* WhatsApp CTA block */}
            <div
              className="rounded-2xl p-8"
              style={{ background: 'rgba(34,154,218,0.06)', border: '1px solid rgba(34,154,218,0.15)' }}
            >
              <p className="font-bold text-[#0a3d5c] text-lg mb-2" style={{ fontWeight: 700 }}>
                Ready to Order?
              </p>
              <p className="text-[#0a3d5c]/60 text-sm leading-relaxed mb-6">
                Chat with us directly on WhatsApp for the fastest response. Our team is available to assist with any product or order queries.
              </p>
              <a
                href="https://wa.me/971543800625"
                target="_blank"
                rel="noopener noreferrer"
                className="pill-btn pill-btn-whatsapp inline-flex items-center gap-2"
              >
                <WhatsAppIcon />
                Chat on WhatsApp
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
