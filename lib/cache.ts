interface CacheItem<T> {
  data: T
  timestamp: number
  expiry: number
}

class MemoryCache {
  private cache = new Map<string, CacheItem<any>>()
  private maxSize = 100

  set<T>(key: string, data: T, ttl = 300000): void {
    // 5 minutes default
    // Remove oldest items if cache is full
    if (this.cache.size >= this.maxSize) {
      const firstKey = this.cache.keys().next().value
      this.cache.delete(firstKey)
    }

    this.cache.set(key, {
      data,
      timestamp: Date.now(),
      expiry: Date.now() + ttl,
    })
  }

  get<T>(key: string): T | null {
    const item = this.cache.get(key)

    if (!item) {
      return null
    }

    if (Date.now() > item.expiry) {
      this.cache.delete(key)
      return null
    }

    return item.data
  }

  delete(key: string): boolean {
    return this.cache.delete(key)
  }

  clear(): void {
    this.cache.clear()
  }

  size(): number {
    return this.cache.size
  }
}

class StorageCache {
  private prefix = "app_cache_"

  set<T>(key: string, data: T, ttl = 300000): void {
    if (typeof window === "undefined") return

    try {
      const item = {
        data,
        timestamp: Date.now(),
        expiry: Date.now() + ttl,
      }
      localStorage.setItem(this.prefix + key, JSON.stringify(item))
    } catch (error) {
      console.warn("Failed to set localStorage cache:", error)
    }
  }

  get<T>(key: string): T | null {
    if (typeof window === "undefined") return null

    try {
      const itemStr = localStorage.getItem(this.prefix + key)
      if (!itemStr) return null

      const item = JSON.parse(itemStr)

      if (Date.now() > item.expiry) {
        localStorage.removeItem(this.prefix + key)
        return null
      }

      return item.data
    } catch (error) {
      console.warn("Failed to get localStorage cache:", error)
      return null
    }
  }

  delete(key: string): void {
    if (typeof window === "undefined") return
    localStorage.removeItem(this.prefix + key)
  }

  clear(): void {
    if (typeof window === "undefined") return

    const keys = Object.keys(localStorage)
    keys.forEach((key) => {
      if (key.startsWith(this.prefix)) {
        localStorage.removeItem(key)
      }
    })
  }
}

export const memoryCache = new MemoryCache()
export const storageCache = new StorageCache()

// Utility function for caching API responses
export async function cachedFetch<T>(url: string, options: RequestInit = {}, ttl = 300000): Promise<T> {
  const cacheKey = `fetch_${url}_${JSON.stringify(options)}`

  // Try memory cache first
  let cached = memoryCache.get<T>(cacheKey)
  if (cached) {
    return cached
  }

  // Try storage cache
  cached = storageCache.get<T>(cacheKey)
  if (cached) {
    // Also store in memory cache for faster access
    memoryCache.set(cacheKey, cached, ttl)
    return cached
  }

  // Fetch from network
  try {
    const response = await fetch(url, options)
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }

    const data = await response.json()

    // Cache the result
    memoryCache.set(cacheKey, data, ttl)
    storageCache.set(cacheKey, data, ttl)

    return data
  } catch (error) {
    console.error("Fetch error:", error)
    throw error
  }
}
