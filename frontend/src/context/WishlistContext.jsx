import { createContext, useContext, useEffect, useState, useCallback } from 'react'

const WishlistContext = createContext(null)
const WISHLIST_STORAGE_KEY = 'sweet_cravings_wishlist_v1'

export function WishlistProvider({ children }) {
  const [ids, setIds] = useState(() => {
    try {
      const saved = localStorage.getItem(WISHLIST_STORAGE_KEY)
      return saved ? JSON.parse(saved) : []
    } catch {
      return []
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(ids))
    } catch {
      // ignore storage errors
    }
  }, [ids])

  const toggleWishlist = useCallback((productId) => {
    setIds((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]
    )
  }, [])

  const isWishlisted = useCallback((productId) => ids.includes(productId), [ids])

  return (
    <WishlistContext.Provider
      value={{
        ids,
        wishlistCount: ids.length,
        toggleWishlist,
        isWishlisted,
      }}
    >
      {children}
    </WishlistContext.Provider>
  )
}

export function useWishlist() {
  const ctx = useContext(WishlistContext)
  if (!ctx) throw new Error('useWishlist must be used within WishlistProvider')
  return ctx
}
