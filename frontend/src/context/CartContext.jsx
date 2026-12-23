import { createContext, useContext, useEffect, useState, useCallback } from 'react'

const CartContext = createContext(null)

const CART_STORAGE_KEY = 'sweet_cravings_cart_v1'

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY)
      return saved ? JSON.parse(saved) : []
    } catch {
      return []
    }
  })

  const [isDrawerOpen, setIsDrawerOpen] = useState(false)
  const [toasts, setToasts] = useState([])

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items))
    } catch {
      // ignore storage errors
    }
  }, [items])

  const showToast = useCallback((message) => {
    const id = Date.now() + Math.random()
    setToasts((prev) => [...prev, { id, message }])
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id))
    }, 3000)
  }, [])

  const addToCart = useCallback(
    (product, options = {}) => {
      const size = options.size || (product.sizes ? product.sizes[0] : '1 kg')
      const flavour = options.flavour || (product.flavours ? product.flavours[0] : product.flavour || 'Signature')
      const message = options.message || ''
      const quantity = options.quantity || 1
      const unitPrice = options.price || product.price
      const key = `${product.id}__${size}__${flavour}__${message}`

      setItems((prev) => {
        const existing = prev.find((item) => item.key === key)
        if (existing) {
          return prev.map((item) =>
            item.key === key ? { ...item, quantity: item.quantity + quantity } : item
          )
        }
        return [
          ...prev,
          {
            key,
            id: product.id,
            name: product.name,
            image: product.image,
            size,
            flavour,
            message,
            unitPrice,
            quantity,
          },
        ]
      })

      showToast(`${product.name} added to your bag`)
      if (options.openDrawer) {
        setIsDrawerOpen(true)
      }
    },
    [showToast]
  )

  const removeFromCart = useCallback((key) => {
    setItems((prev) => prev.filter((item) => item.key !== key))
  }, [])

  const updateQuantity = useCallback((key, delta) => {
    setItems((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, quantity: Math.max(0, item.quantity + delta) } : item
        )
        .filter((item) => item.quantity > 0)
    )
  }, [])

  const clearCart = useCallback(() => {
    setItems([])
  }, [])

  const cartCount = items.reduce((sum, item) => sum + item.quantity, 0)
  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0)

  return (
    <CartContext.Provider
      value={{
        items,
        cartCount,
        subtotal,
        isDrawerOpen,
        setIsDrawerOpen,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        toasts,
        showToast,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}
