const PHRASES = [
  'Premium Research Formulations',
  'Fast WhatsApp Support',
  'Trusted by Thousands',
  'Customer-Focused Service',
  'Easy WhatsApp Ordering',
  'Precision in Every Product',
]

export default function MarqueeSection() {
  const text = PHRASES.join('  /  ')
  const doubled = `${text}  /  ${text}`

  return (
    <div className="relative py-5 overflow-hidden bg-cyan/5 border-y border-cyan/10">
      {/* Edge fades */}
      <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-[#05050F] to-transparent z-10 pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-[#05050F] to-transparent z-10 pointer-events-none" />

      <div
        className="whitespace-nowrap font-mono text-[0.72rem] tracking-[0.22em] text-cyan uppercase"
        style={{ animation: 'marquee 28s linear infinite', display: 'inline-block' }}
      >
        {doubled}&nbsp;&nbsp;&nbsp;{doubled}
      </div>
    </div>
  )
}
