// Eagerly import every file under src/images/**
// Key shape: "/src/images/<folder>/<name>.<ext>"
const modules = import.meta.glob(
  '/src/images/**/*.{png,jpg,jpeg,webp,avif,svg,mp4,webm,mov}',
  { eager: true, import: 'default' }
) as Record<string, string>

/**
 * Resolve an image/video by its slot key.
 * @param key  e.g. "hero/home-hero-product-image"  (folder/name, no extension)
 * @returns the resolved URL string, or null when not found
 */
export function resolveImage(key: string): string | null {
  const lower = key.toLowerCase()
  for (const path in modules) {
    // strip /src/images/ prefix and extension
    const stripped = path
      .replace(/^\/src\/images\//, '')
      .replace(/\.[^.]+$/, '')
      .toLowerCase()
    if (stripped === lower) return modules[path] as string
  }
  return null
}

/** Returns true when the resolved asset is a video file */
export function isVideo(url: string): boolean {
  return /\.(mp4|webm|mov)(\?.*)?$/i.test(url)
}
