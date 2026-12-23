import { Link } from 'react-router-dom'
import { Heart } from 'lucide-react'
import ProductCard from '../components/ProductCard'
import { products } from '../data/products'
import { useWishlist } from '../context/WishlistContext'

export default function Wishlist() {
  const { ids } = useWishlist()
  const savedProducts = products.filter((p) => ids.includes(p.id))

  return (
    <div>
      <section className="page-hero">
        <div className="container">
          <span className="section-eyebrow">Saved Favourites</span>
          <h1 className="section-title">Your Wishlist</h1>
          <p className="section-subtitle">
            Keep track of the cakes you love for upcoming birthdays, anniversaries, and celebrations.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {savedProducts.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '3rem 1rem', color: 'var(--color-text-muted)' }}>
              <Heart size={46} strokeWidth={1.2} style={{ margin: '0 auto 1rem', opacity: 0.4 }} />
              <h3 style={{ fontSize: '1.9rem', color: 'var(--color-chocolate)', marginBottom: '0.5rem' }}>
                Your wishlist is empty
              </h3>
              <p style={{ marginBottom: '1.75rem' }}>
                Tap the heart icon on any creation to save it here.
              </p>
              <Link to="/shop" className="btn btn-primary">
                Explore Our Cakes
              </Link>
            </div>
          ) : (
            <div className="product-grid">
              {savedProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
