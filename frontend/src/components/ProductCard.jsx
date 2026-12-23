import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Heart, Star, ShoppingBag } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { useWishlist } from '../context/WishlistContext'
import { SIZE_MULTIPLIERS, formatPrice } from '../data/products'

export default function ProductCard({ product, onQuickView }) {
  const [selectedSize, setSelectedSize] = useState(product.sizes[0])
  const { addToCart } = useCart()
  const { isWishlisted, toggleWishlist } = useWishlist()

  const wishlisted = isWishlisted(product.id)
  const displayPrice = Math.round(product.price * (SIZE_MULTIPLIERS[selectedSize] || 1))

  return (
    <article className="product-card">
      <div className="product-card-media">
        <Link to={`/product/${product.id}`}>
          <img
            src={product.image}
            alt={product.name}
            className="product-card-img"
            loading="lazy"
          />
        </Link>
        {product.badge && <span className="product-card-badge">{product.badge}</span>}
        <button
          type="button"
          className={`product-card-wishlist ${wishlisted ? 'active' : ''}`}
          onClick={() => toggleWishlist(product.id)}
          aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          <Heart size={16} fill={wishlisted ? 'currentColor' : 'none'} />
        </button>
        {onQuickView && (
          <button
            type="button"
            className="product-card-quickview"
            onClick={() => onQuickView(product)}
          >
            Quick View
          </button>
        )}
      </div>

      <div className="product-card-body">
        <div className="product-card-meta">
          <span className="product-card-category">{product.category}</span>
          <span className="product-card-rating">
            <Star size={12} fill="#D6AD72" color="#D6AD72" /> {product.rating.toFixed(1)}
          </span>
        </div>

        <Link to={`/product/${product.id}`} className="product-card-title">
          {product.name}
        </Link>

        <div className="product-card-sizes">
          {product.sizes.map((size) => (
            <button
              key={size}
              type="button"
              className={`size-pill ${selectedSize === size ? 'active' : ''}`}
              onClick={() => setSelectedSize(size)}
            >
              {size}
            </button>
          ))}
        </div>

        <div className="product-card-footer">
          <span className="product-card-price">{formatPrice(displayPrice)}</span>
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={() =>
              addToCart(product, {
                size: selectedSize,
                price: displayPrice,
              })
            }
          >
            <ShoppingBag size={13} /> Add
          </button>
        </div>
      </div>
    </article>
  )
}
