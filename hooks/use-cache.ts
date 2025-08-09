"use client"

import { useState, useEffect, useCallback } from "react"
import { memoryCache, storageCache } from "@/lib/cache"

interface UseCacheOptions {
  ttl?: number
  useStorage?: boolean
}

export function useCache<T>(key: string, fetcher: () => Promise<T>, options: UseCacheOptions = {}) {
  const { ttl = 300000, useStorage = true } = options
  const [data, setData] = useState<T | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)

  const cache = useStorage ? storageCache : memoryCache

  const fetchData = useCallback(
    async (force = false) => {
      if (!force) {
        // Try to get from cache first
        const cached = cache.get<T>(key)
        if (cached) {
          setData(cached)
          setLoading(false)
          return cached
        }
      }

      setLoading(true)
      setError(null)

      try {
        const result = await fetcher()
        cache.set(key, result, ttl)
        setData(result)
        return result
      } catch (err) {
        const error = err instanceof Error ? err : new Error("Unknown error")
        setError(error)
        throw error
      } finally {
        setLoading(false)
      }
    },
    [key, fetcher, ttl, cache],
  )

  const invalidate = useCallback(() => {
    cache.delete(key)
    setData(null)
  }, [key, cache])

  const refresh = useCallback(() => {
    return fetchData(true)
  }, [fetchData])

  useEffect(() => {
    fetchData()
  }, [fetchData])

  return {
    data,
    loading,
    error,
    refresh,
    invalidate,
  }
}

// Hook for caching API calls
export function useApiCache<T>(url: string | null, options: RequestInit & UseCacheOptions = {}) {
  const { ttl, useStorage, ...fetchOptions } = options

  const fetcher = useCallback(async (): Promise<T> => {
    if (!url) throw new Error("URL is required")

    const response = await fetch(url, fetchOptions)
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }
    return response.json()
  }, [url])

  const cacheKey = url ? `api_${url}_${JSON.stringify(options)}` : ""

  return useCache(cacheKey, fetcher, { ttl, useStorage })
}
