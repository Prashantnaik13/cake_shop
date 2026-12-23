import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { Heart, Minus, Plus, ShoppingBag, Star } from 'lucide-react'
import ProductCard from '../components/ProductCard'
import { products, SIZE_MULTIPLIERS, formatPrice } from '../data/products'
import { useCart } from '../context/CartContext'
import { useWishlist } from '../context/WishlistContext'

export default function ProductDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const product = products.find((p) => p.id === id) || products[0]

  const [activeImage, setActiveImage] = useState(product.image)
  const [size, setSize] = useState(product.sizes[0])
  const [flavour, setFlavour] = useState(product.flavours[0])
  const [quantity, setQuantity] = useState(1)
  const [message, setMessage] = useState('')

  const { addToCart } = useCart()
  const { isWishlisted, toggleWishlist } = useWishlist()

  useEffect(() => {
    setActiveImage(product.image)
    setSize(product.sizes[0])
    setFlavour(product.flavours[0])
    setQuantity(1)
    setMessage('')
    window.scrollTo(0, 0)
  }, [product])

  const unitPrice = Math.round(product.price * (SIZE_MULTIPLIERS[size] || 1))
  const wishlisted = isWishlisted(product.id)
  const related = products.filter((p) => p.id !== product.id).slice(0, 4)

  const handleAdd = (openDrawer = false) => {
    addToCart(product, {
      size,
      flavour,
      quantity,
      message,
      price: unitPrice,
      openDrawer,
    })
  }

  return (
    <div style={{ paddingTop: 'calc(var(--nav-height) + 3rem)' }}>
      <section className="section-sm">
        <div className="container">
          <div style={{ fontSize: '0.76rem', color: 'var(--color-text-light)', marginBottom: '2rem', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
            <Link to="/">Home</Link> / <Link to="/shop">Shop</Link> /{' '}
            <span style={{ color: 'var(--color-chocolate)' }}>{product.name}</span>
          </div>

          <div className="pd-grid">
            <div>
              <div className="pd-main-image">
                <img src={activeImage} alt={product.name} />
              </div>
              <div className="pd-thumbs">
                {product.gallery.map((img, i) => (
                  <button
                    key={i}
                    type="button"
                    className={`pd-thumb ${activeImage === img ? 'active' : ''}`}
                    onClick={() => setActiveImage(img)}
                  >
                    <img src={img} alt={`${product.name} view ${i + 1}`} />
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="section-eyebrow">{product.category}</span>
              <h1 style={{ fontSize: 'clamp(2.2rem, 3.8vw, 3.2rem)', color: 'var(--color-chocolate)' }}>
                {product.name}
              </h1>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.6rem', fontSize: '0.9rem' }}>
                <Star size={15} fill="#D6AD72" color="#D6AD72" />
                <strong>{product.rating.toFixed(1)}</strong>
                <span style={{ color: 'var(--color-text-light)' }}>({product.reviews} customer reviews)</span>
              </div>

              <div className="pd-price">{formatPrice(unitPrice * quantity)}</div>

              <p style={{ color: 'var(--color-text-muted)', lineHeight: 1.8, marginBottom: '1.75rem' }}>
                {product.description}
              </p>

              <div style={{ marginBottom: '1.4rem' }}>
                <span className="pd-field-label">Select Size</span>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.55rem' }}>
                  {product.sizes.map((s) => (
                    <button
                      key={s}
                      type="button"
                      className={`size-pill ${size === s ? 'active' : ''}`}
                      style={{ padding: '0.55rem 1.15rem', fontSize: '0.8rem' }}
                      onClick={() => setSize(s)}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <div style={{ marginBottom: '1.4rem' }}>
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

              <div style={{ marginBottom: '1.5rem' }}>
                <span className="pd-field-label">Custom Message on Cake (Optional)</span>
                <input
                  type="text"
                  maxLength={40}
                  className="pd-input"
                  placeholder="e.g., Happy Birthday Ananya"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem', alignItems: 'center' }}>
                <div className="qty-stepper" style={{ height: 48 }}>
                  <button
                    style={{ width: 40, height: '100%' }}
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                  >
                    <Minus size={14} />
                  </button>
                  <span style={{ minWidth: 36 }}>{quantity}</span>
                  <button
                    style={{ width: 40, height: '100%' }}
                    onClick={() => setQuantity((q) => q + 1)}
                    aria-label="Increase quantity"
                  >
                    <Plus size={14} />
                  </button>
                </div>

                <button
                  type="button"
                  className="btn btn-primary"
                  style={{ flex: 1, minWidth: 180 }}
                  onClick={() => handleAdd(true)}
                >
                  <ShoppingBag size={15} /> Add to Bag
                </button>

                <button
                  type="button"
                  className="btn btn-gold"
                  onClick={() => {
                    handleAdd(false)
                    navigate('/cart')
                  }}
                >
                  Buy Now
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
            </div>
          </div>
        </div>
      </section>

      <section className="section section-cream">
        <div className="container">
          <div className="section-header-center">
            <span className="section-eyebrow">You May Also Love</span>
            <h2 className="section-title">Related Creations</h2>
          </div>
          <div className="product-grid">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
