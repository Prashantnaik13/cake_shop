import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { formatPrice } from '../data/products'

export default function CartDrawer() {
  const { items, subtotal, isDrawerOpen, setIsDrawerOpen, updateQuantity, removeFromCart } =
    useCart()

  return (
    <AnimatePresence>
      {isDrawerOpen && (
        <>
          <motion.div
            className="drawer-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsDrawerOpen(false)}
          />
          <motion.aside
            className="cart-drawer"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
            aria-label="Shopping bag drawer"
          >
            <div className="cart-drawer-header">
              <h3 className="cart-drawer-title">Your Bag</h3>
              <button
                className="nav-icon-btn"
                onClick={() => setIsDrawerOpen(false)}
                aria-label="Close bag"
              >
                <X size={20} />
              </button>
            </div>

            <div className="cart-drawer-body">
              {items.length === 0 ? (
                <div style={{ textAlign: 'center', margin: 'auto 0', color: 'var(--color-text-muted)' }}>
                  <ShoppingBag size={42} strokeWidth={1.2} style={{ margin: '0 auto 1rem', opacity: 0.4 }} />
                  <p style={{ fontFamily: 'var(--font-serif)', fontSize: '1.35rem', color: 'var(--color-chocolate)' }}>
                    Your bag is empty
                  </p>
                  <p style={{ fontSize: '0.86rem', margin: '0.5rem 0 1.5rem' }}>
                    Explore our artisanal cakes crafted fresh every day.
                  </p>
                  <Link
                    to="/shop"
                    className="btn btn-primary btn-sm"
                    onClick={() => setIsDrawerOpen(false)}
                  >
                    Explore Our Cakes
                  </Link>
                </div>
              ) : (
                items.map((item) => (
                  <div className="cart-item" key={item.key}>
                    <img src={item.image} alt={item.name} className="cart-item-img" />
                    <div className="cart-item-info">
                      <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.5rem' }}>
                        <span className="cart-item-name">{item.name}</span>
                        <button
                          onClick={() => removeFromCart(item.key)}
                          aria-label={`Remove ${item.name}`}
                          style={{ color: 'var(--color-text-light)' }}
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                      <span className="cart-item-meta">
                        {item.size} · {item.flavour}
                      </span>
                      {item.message && (
                        <span className="cart-item-meta" style={{ fontStyle: 'italic' }}>
                          "{item.message}"
                        </span>
                      )}
                      <div className="cart-item-controls">
                        <div className="qty-stepper">
                          <button onClick={() => updateQuantity(item.key, -1)} aria-label="Decrease quantity">
                            <Minus size={12} />
                          </button>
                          <span>{item.quantity}</span>
                          <button onClick={() => updateQuantity(item.key, 1)} aria-label="Increase quantity">
                            <Plus size={12} />
                          </button>
                        </div>
                        <strong style={{ fontFamily: 'var(--font-serif)', fontSize: '1.15rem', color: 'var(--color-chocolate)' }}>
                          {formatPrice(item.unitPrice * item.quantity)}
                        </strong>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {items.length > 0 && (
              <div className="cart-drawer-footer">
                <div className="cart-subtotal-row">
                  <span className="cart-subtotal-label">Subtotal</span>
                  <span className="cart-subtotal-value">{formatPrice(subtotal)}</span>
                </div>
                <Link
                  to="/cart"
                  className="btn btn-primary btn-full"
                  onClick={() => setIsDrawerOpen(false)}
                >
                  View Bag & Checkout
                </Link>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}
