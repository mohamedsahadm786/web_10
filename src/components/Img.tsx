import { resolveImage, isVideo } from '../lib/images'
import Placeholder from './Placeholder'

interface ImgProps {
  name: string
  alt?: string
  fit?: 'cover' | 'contain'
  rounded?: boolean
  className?: string
  style?: React.CSSProperties
}

export default function Img({
  name,
  alt = '',
  fit = 'cover',
  rounded = false,
  className = '',
  style,
}: ImgProps) {
  const url = resolveImage(name)
  const base = `w-full h-full ${rounded ? 'rounded-full' : ''} ${className}`
  const objFit: React.CSSProperties = { objectFit: fit }

  if (!url) return <Placeholder className={base} rounded={rounded} />

  if (isVideo(url)) {
    return (
      <video
        src={url}
        autoPlay
        muted
        loop
        playsInline
        className={base}
        style={{ ...objFit, ...style }}
      />
    )
  }

  return (
    <img
      src={url}
      alt={alt}
      className={base}
      style={{ ...objFit, ...style }}
      loading="lazy"
      decoding="async"
    />
  )
}
