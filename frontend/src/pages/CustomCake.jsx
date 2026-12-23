import { useState } from 'react'
import { ShoppingBag, Sparkles } from 'lucide-react'
import Hero3D from '../components/Hero3D'
import { useCart } from '../context/CartContext'
import { formatPrice } from '../data/products'
import weddingImg from '../assets/images/cat-wedding.jpg'

const tierOptions = [
  { id: 1, label: '1 Tier', serves: 'Serves 8–10', price: 1499 },
  { id: 2, label: '2 Tiers', serves: 'Serves 18–24', price: 2999 },
  { id: 3, label: '3 Tiers', serves: 'Serves 35–45', price: 5499 },
]

const flavourOptions = [
  { id: 'Belgian Truffle', price: 300 },
  { id: 'Red Velvet', price: 250 },
  { id: 'Madagascar Vanilla', price: 0 },
  { id: 'Lotus Biscoff', price: 450 },
  { id: 'Strawberry Chantilly', price: 200 },
]

const frostingOptions = [
  { id: 'Warm Ivory', color: '#F7ECE0' },
  { id: 'Dusty Rose', color: '#DFA9A0' },
  { id: 'Deep Chocolate', color: '#3B2118' },
  { id: 'Champagne Cream', color: '#E8D5B5' },
]

const dripOptions = [
  { id: 'Dark Ganache', color: '#2E1810' },
  { id: 'Caramel Gold', color: '#C68B3C' },
  { id: 'White Velvet', color: '#F5EFE6' },
]

export default function CustomCake() {
  const [tiers, setTiers] = useState(3)
  const [flavour, setFlavour] = useState('Belgian Truffle')
  const [frosting, setFrosting] = useState(frostingOptions[0])
  const [drip, setDrip] = useState(dripOptions[0])
  const [strawberries, setStrawberries] = useState(true)
  const [inscription, setInscription] = useState('')
  const { addToCart } = useCart()

  const tierObj = tierOptions.find((t) => t.id === tiers)
  const flavourObj = flavourOptions.find((f) => f.id === flavour)
  const totalPrice = tierObj.price + flavourObj.price + (strawberries ? 250 : 0)

  const handleAddCustom = () => {
    addToCart(
      {
        id: `custom-${tiers}-${flavour.toLowerCase().replace(/\s+/g, '-')}`,
        name: `Bespoke ${tiers}-Tier Cake`,
        image: weddingImg,
        price: totalPrice,
      },
      {
        size: tierObj.label,
        flavour: `${flavour} · ${frosting.id}`,
        message: inscription || `${drip.id} drip`,
        price: totalPrice,
        openDrawer: true,
      }
    )
  }

  return (
    <div>
      <section className="page-hero">
        <div className="container">
          <span className="section-eyebrow">Bespoke Studio</span>
          <h1 className="section-title">Design Your Custom Cake</h1>
          <p className="section-subtitle">
            Craft a one-of-a-kind centerpiece with live interactive 3D preview and instant
            transparent pricing.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="custom-builder-grid">
            {/* Live 3D Preview */}
            <div className="custom-preview-card">
              <div className="custom-preview-canvas">
                <Hero3D
                  tiers={tiers}
                  frostingColor={frosting.color}
                  secondaryColor={drip.color}
                  accentColor="#D6AD72"
                  showStrawberries={strawberries}
                  showFloating={false}
                  cameraPosition={[0, 1.05, 5.2]}
                />
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: '1rem' }}>
                <div>
                  <div style={{ fontSize: '0.7rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--color-gold)' }}>
                    Estimated Total
                  </div>
                  <div style={{ fontFamily: 'var(--font-serif)', fontSize: '2.4rem', color: 'var(--color-cream)' }}>
                    {formatPrice(totalPrice)}
                  </div>
                </div>
                <span style={{ fontSize: '0.8rem', color: 'rgba(255,245,233,0.68)' }}>
                  {tierObj.serves}
                </span>
              </div>
            </div>

            {/* Customization Controls */}
            <div className="custom-options-panel">
              <div>
                <span className="pd-field-label">1. Select Tiers</span>
                <div className="option-grid">
                  {tierOptions.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      className={`option-card ${tiers === opt.id ? 'active' : ''}`}
                      onClick={() => setTiers(opt.id)}
                    >
                      <strong style={{ display: 'block', fontFamily: 'var(--font-serif)', fontSize: '1.2rem' }}>
                        {opt.label}
                      </strong>
                      <span style={{ fontSize: '0.75rem', color: 'var(--color-text-light)' }}>
                        {formatPrice(opt.price)}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <span className="pd-field-label">2. Sponge Flavour</span>
                <div className="option-grid">
                  {flavourOptions.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      className={`option-card ${flavour === opt.id ? 'active' : ''}`}
                      onClick={() => setFlavour(opt.id)}
                    >
                      <strong style={{ display: 'block', fontSize: '0.86rem' }}>{opt.id}</strong>
                      <span style={{ fontSize: '0.74rem', color: 'var(--color-text-light)' }}>
                        {opt.price > 0 ? `+${formatPrice(opt.price)}` : 'Included'}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <span className="pd-field-label">3. Frosting Palette</span>
                <div className="option-grid">
                  {frostingOptions.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      className={`option-card ${frosting.id === opt.id ? 'active' : ''}`}
                      onClick={() => setFrosting(opt)}
                    >
                      <div className="option-swatch" style={{ backgroundColor: opt.color }} />
                      <span style={{ fontSize: '0.82rem' }}>{opt.id}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <span className="pd-field-label">4. Ganache Drip & Glaze</span>
                <div className="option-grid">
                  {dripOptions.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      className={`option-card ${drip.id === opt.id ? 'active' : ''}`}
                      onClick={() => setDrip(opt)}
                    >
                      <div className="option-swatch" style={{ backgroundColor: opt.color }} />
                      <span style={{ fontSize: '0.82rem' }}>{opt.id}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1rem', background: 'var(--color-cream)', borderRadius: 'var(--radius-sm)' }}>
                <div>
                  <strong style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.9rem' }}>
                    <Sparkles size={15} color="#B98E52" /> Fresh Strawberry Crown
                  </strong>
                  <span style={{ fontSize: '0.78rem', color: 'var(--color-text-muted)' }}>
                    Hand-glazed seasonal strawberries (+₹250)
                  </span>
                </div>
                <input
                  type="checkbox"
                  checked={strawberries}
                  onChange={(e) => setStrawberries(e.target.checked)}
                  style={{ width: 18, height: 18, accentColor: 'var(--color-chocolate)' }}
                />
              </div>

              <div>
                <span className="pd-field-label">5. Celebration Inscription</span>
                <input
                  type="text"
                  maxLength={40}
                  className="pd-input"
                  placeholder="e.g., Happy Anniversary Aarav & Priya"
                  value={inscription}
                  onChange={(e) => setInscription(e.target.value)}
                />
              </div>

              <button
                type="button"
                className="btn btn-primary btn-full"
                onClick={handleAddCustom}
              >
                <ShoppingBag size={16} /> Add Custom Cake To Bag — {formatPrice(totalPrice)}
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
