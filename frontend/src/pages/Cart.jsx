import { Link } from 'react-router-dom'
import { Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { formatPrice } from '../data/products'

export default function Cart() {
  const { items, subtotal, updateQuantity, removeFromCart, clearCart, showToast } = useCart()
  const delivery = items.length > 0 ? (subtotal >= 1500 ? 0 : 99) : 0
  const total = subtotal + delivery

  return (
    <div>
      <section className="page-hero">
        <div className="container">
          <span className="section-eyebrow">Your Order</span>
          <h1 className="section-title">Shopping Bag</h1>
          <p className="section-subtitle">
            Complimentary chilled courier delivery on orders above ₹1,500.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {items.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '3rem 1rem', color: 'var(--color-text-muted)' }}>
              <ShoppingBag size={46} strokeWidth={1.2} style={{ margin: '0 auto 1rem', opacity: 0.4 }} />
              <h3 style={{ fontSize: '1.9rem', color: 'var(--color-chocolate)', marginBottom: '0.5rem' }}>
                Your bag is currently empty
              </h3>
              <p style={{ marginBottom: '1.75rem' }}>
                Discover our freshly baked artisanal cakes and custom creations.
              </p>
              <Link to="/shop" className="btn btn-primary">
                Browse Our Cakes
              </Link>
            </div>
          ) : (
            <div className="cart-page-grid">
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                {items.map((item) => (
                  <div
                    key={item.key}
                    style={{
                      display: 'flex',
                      gap: '1.25rem',
                      padding: '1.25rem',
                      background: 'var(--color-white)',
                      border: '1px solid var(--color-border)',
                      borderRadius: 'var(--radius-md)',
                      alignItems: 'center',
                      flexWrap: 'wrap',
                    }}
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      style={{ width: 96, height: 104, objectFit: 'cover', borderRadius: 'var(--radius-sm)' }}
                    />
                    <div style={{ flex: 1, minWidth: 180 }}>
                      <h3 style={{ fontSize: '1.35rem', color: 'var(--color-chocolate)' }}>{item.name}</h3>
                      <p style={{ fontSize: '0.82rem', color: 'var(--color-text-light)' }}>
                        {item.size} · {item.flavour}
                      </p>
                      {item.message && (
                        <p style={{ fontSize: '0.8rem', fontStyle: 'italic', color: 'var(--color-text-muted)', marginTop: 2 }}>
                          Note: “{item.message}”
                        </p>
                      )}
                    </div>
                    <div className="qty-stepper">
                      <button onClick={() => updateQuantity(item.key, -1)} aria-label="Decrease quantity">
                        <Minus size={13} />
                      </button>
                      <span>{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.key, 1)} aria-label="Increase quantity">
                        <Plus size={13} />
                      </button>
                    </div>
                    <div style={{ fontFamily: 'var(--font-serif)', fontSize: '1.35rem', fontWeight: 600, minWidth: 90, textAlign: 'right' }}>
                      {formatPrice(item.unitPrice * item.quantity)}
                    </div>
                    <button
                      onClick={() => removeFromCart(item.key)}
                      aria-label={`Remove ${item.name}`}
                      style={{ color: 'var(--color-text-light)' }}
                    >
                      <Trash2 size={17} />
                    </button>
                  </div>
                ))}
                <button
                  onClick={clearCart}
                  className="btn btn-outline btn-sm"
                  style={{ alignSelf: 'flex-start' }}
                >
                  Clear Bag
                </button>
              </div>

              <div className="cart-summary-card">
                <h3 style={{ fontSize: '1.7rem', color: 'var(--color-chocolate)', marginBottom: '1.25rem' }}>
                  Order Summary
                </h3>
                <div className="summary-row">
                  <span>Subtotal</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                <div className="summary-row">
                  <span>Chilled Delivery</span>
                  <span>{delivery === 0 ? 'Complimentary' : formatPrice(delivery)}</span>
                </div>
                <div className="summary-row total">
                  <span>Total</span>
                  <span>{formatPrice(total)}</span>
                </div>
                <button
                  type="button"
                  className="btn btn-primary btn-full"
                  style={{ marginTop: '1.5rem' }}
                  onClick={() => showToast('Checkout integration arrives in Stage 2!')}
                >
                  Proceed to Checkout (Stage 1 Demo)
                </button>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
