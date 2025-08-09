interface ImageOptimizationOptions {
  quality?: number
  format?: "webp" | "avif" | "jpeg" | "png"
  width?: number
  height?: number
  fit?: "cover" | "contain" | "fill" | "inside" | "outside"
}

export function optimizeImageUrl(src: string, options: ImageOptimizationOptions = {}): string {
  const { quality = 85, format = "webp", width, height, fit = "cover" } = options

  // If it's already a placeholder or external URL, return as is
  if (src.includes("placeholder.svg") || src.startsWith("http")) {
    return src
  }

  // Build optimization parameters
  const params = new URLSearchParams()

  if (quality !== 85) params.set("q", quality.toString())
  if (format !== "webp") params.set("f", format)
  if (width) params.set("w", width.toString())
  if (height) params.set("h", height.toString())
  if (fit !== "cover") params.set("fit", fit)

  const queryString = params.toString()
  return queryString ? `${src}?${queryString}` : src
}

export function generateSrcSet(
  src: string,
  widths: number[] = [640, 768, 1024, 1280, 1536],
  options: Omit<ImageOptimizationOptions, "width"> = {},
): string {
  return widths
    .map((width) => {
      const optimizedUrl = optimizeImageUrl(src, { ...options, width })
      return `${optimizedUrl} ${width}w`
    })
    .join(", ")
}

export function generateSizes(
  breakpoints: Record<string, string> = {
    "(max-width: 640px)": "100vw",
    "(max-width: 768px)": "100vw",
    "(max-width: 1024px)": "50vw",
    "(max-width: 1280px)": "33vw",
    default: "25vw",
  },
): string {
  const entries = Object.entries(breakpoints)
  const mediaQueries = entries.slice(0, -1).map(([query, size]) => `${query} ${size}`)
  const defaultSize = entries[entries.length - 1][1]

  return [...mediaQueries, defaultSize].join(", ")
}

// Preload critical images
export function preloadImage(src: string, options: ImageOptimizationOptions = {}): void {
  if (typeof window === "undefined") return

  const link = document.createElement("link")
  link.rel = "preload"
  link.as = "image"
  link.href = optimizeImageUrl(src, options)

  if (options.width && options.height) {
    link.setAttribute("imagesrcset", generateSrcSet(src, undefined, options))
    link.setAttribute("imagesizes", generateSizes())
  }

  document.head.appendChild(link)
}

// Lazy load images with Intersection Observer
export function createImageObserver(
  callback: (entry: IntersectionObserverEntry) => void,
  options: IntersectionObserverInit = {},
): IntersectionObserver {
  const defaultOptions: IntersectionObserverInit = {
    root: null,
    rootMargin: "50px",
    threshold: 0.1,
    ...options,
  }

  return new IntersectionObserver((entries) => {
    entries.forEach(callback)
  }, defaultOptions)
}
