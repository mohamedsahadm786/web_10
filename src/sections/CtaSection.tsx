import { motion } from 'motion/react'
import { MessageCircle } from 'lucide-react'
import Img from '../components/Img'

export default function CtaSection() {
  return (
    <section className="relative min-h-[70vh] flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <Img name="extra/E_2" alt="" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-[#05050F]/80" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#05050F] via-[#05050F]/60 to-[#05050F]/40" />
      </div>

      {/* Glow */}
      <div className="absolute top-1/2 left-1/3 w-[500px] h-[500px] rounded-full bg-cyan/8 blur-[120px] -translate-y-1/2 pointer-events-none" />

      <div className="relative shell">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.22,1,0.36,1] }}
          className="max-w-2xl"
        >
          <p className="eyebrow mb-6">Here to Guide You</p>

          <h2 className="font-heading font-900 text-[clamp(3rem,7vw,7rem)] leading-[0.95] mb-3 text-white" style={{ fontWeight: 900 }}>
            Let's Talk To
          </h2>
          <h2 className="font-heading font-900 text-[clamp(3rem,7vw,7rem)] leading-[0.95] mb-10 text-white/25" style={{ fontWeight: 900 }}>
            Get Instant Help
          </h2>

          <p className="text-body text-base leading-relaxed mb-10 max-w-md">
            Transparent communication, every step of the way.
          </p>

          <a
            href="https://wa.me/971543800625"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp flex w-fit items-center gap-3"
          >
            <MessageCircle size={18} />
            Chat on WhatsApp
          </a>
        </motion.div>
      </div>
    </section>
  )
}
