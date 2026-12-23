import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Heart, ShoppingBag, Star, X } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { useWishlist } from '../context/WishlistContext'
import { SIZE_MULTIPLIERS, formatPrice } from '../data/products'

export default function QuickViewModal({ product, onClose }) {
  const [size, setSize] = useState(product?.sizes?.[0] || '500g')
  const [flavour, setFlavour] = useState(product?.flavours?.[0] || '')
  const { addToCart } = useCart()
  const { isWishlisted, toggleWishlist } = useWishlist()

  if (!product) return null

  const price = Math.round(product.price * (SIZE_MULTIPLIERS[size] || 1))
  const wishlisted = isWishlisted(product.id)

  return (
    <AnimatePresence>
      <motion.div
        className="modal-backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          className="modal-card"
          initial={{ scale: 0.94, opacity: 0, y: 18 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.94, opacity: 0, y: 18 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          onClick={(e) => e.stopPropagation()}
        >
          <button className="modal-close" onClick={onClose} aria-label="Close quick view">
            <X size={18} />
          </button>

          <div className="modal-media">
            <img src={product.image} alt={product.name} />
          </div>

          <div className="modal-content">
            <span className="section-eyebrow" style={{ marginBottom: 0 }}>
              {product.category}
            </span>
            <h2 style={{ fontSize: '2rem', color: 'var(--color-chocolate)' }}>{product.name}</h2>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.85rem' }}>
              <Star size={14} fill="#D6AD72" color="#D6AD72" />
              <strong>{product.rating.toFixed(1)}</strong>
              <span style={{ color: 'var(--color-text-light)' }}>({product.reviews} reviews)</span>
            </div>
            <div style={{ fontFamily: 'var(--font-serif)', fontSize: '1.9rem', fontWeight: 600, color: 'var(--color-espresso)' }}>
              {formatPrice(price)}
            </div>
            <p style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)', lineHeight: 1.7 }}>
              {product.description}
            </p>

            <div>
              <span className="pd-field-label">Select Size</span>
              <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
                {product.sizes.map((s) => (
                  <button
                    key={s}
                    type="button"
                    className={`size-pill ${size === s ? 'active' : ''}`}
                    style={{ padding: '0.45rem 0.9rem', fontSize: '0.76rem' }}
                    onClick={() => setSize(s)}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="pd-field-label">Select Flavour</span>
              <select
                className="pd-input"
                value={flavour}
                onChange={(e) => setFlavour(e.target.value)}
              >
                {product.flavours.map((f) => (
                  <option key={f} value={f}>
                    {f}
                  </option>
                ))}
              </select>
            </div>

            <div style={{ display: 'flex', gap: '0.75rem', marginTop: '0.5rem' }}>
              <button
                type="button"
                className="btn btn-primary"
                style={{ flex: 1 }}
                onClick={() => {
                  addToCart(product, { size, flavour, price, openDrawer: true })
                  onClose()
                }}
              >
                <ShoppingBag size={15} /> Add to Bag
              </button>
              <button
                type="button"
                className="btn btn-outline"
                style={{ padding: '0.9rem' }}
                onClick={() => toggleWishlist(product.id)}
                aria-label="Toggle wishlist"
              >
                <Heart size={18} fill={wishlisted ? 'currentColor' : 'none'} />
              </button>
            </div>

            <Link
              to={`/product/${product.id}`}
              className="link-editorial"
              style={{ alignSelf: 'flex-start', marginTop: '0.25rem' }}
              onClick={onClose}
            >
              View Full Details
            </Link>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
