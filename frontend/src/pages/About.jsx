import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import weddingImg from '../assets/images/cat-wedding.jpg'
import belgianImg from '../assets/images/cake-belgian-truffle.jpg'

export default function About() {
  return (
    <div>
      <section className="page-hero">
        <div className="container">
          <span className="section-eyebrow">Our Story</span>
          <h1 className="section-title">Crafted With Quiet Devotion</h1>
          <p className="section-subtitle">
            "Made With Love, Baked For Memories." — the founding belief behind every creation that
            leaves our patisserie atelier.
          </p>
        </div>
      </section>

      <section className="section section-white">
        <div className="container">
          <div className="editorial-split">
            <div className="editorial-image-frame">
              <img src={weddingImg} alt="Sweet Cravings Atelier Wedding Cake" />
            </div>
            <div>
              <span className="section-eyebrow">Since 2014</span>
              <h2 className="section-title">A Legacy Of Refined Sweetness</h2>
              <p style={{ color: 'var(--color-text-muted)', lineHeight: 1.85, marginBottom: '1.25rem' }}>
                Founded as a small boutique studio in Mumbai, Sweet Cravings was born from a simple
                desire: to elevate celebration cakes into unforgettable culinary and visual art.
              </p>
              <p style={{ color: 'var(--color-text-muted)', lineHeight: 1.85, marginBottom: '2rem' }}>
                We source single-origin 70% Belgian couverture chocolate, cultured French butter,
                pure Madagascar vanilla beans, and farm-fresh seasonal berries — never cutting
                corners, never using artificial premixes.
              </p>
              <Link to="/shop" className="btn btn-primary">
                Explore Our Creations <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-cream">
        <div className="container">
          <div className="editorial-split">
            <div>
              <span className="section-eyebrow">Our Craft</span>
              <h2 className="section-title">Every Layer Tells A Story</h2>
              <p style={{ color: 'var(--color-text-muted)', lineHeight: 1.85, marginBottom: '1.5rem' }}>
                From delicate crumb structure to balanced sugar levels and sculptural buttercream
                finishes, each cake passes through the hands of our master patissiers before being
                sealed inside a signature cream-and-gold keepsake box.
              </p>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem', marginTop: '2rem' }}>
                <div>
                  <div style={{ fontFamily: 'var(--font-serif)', fontSize: '2.5rem', color: 'var(--color-gold-dark)' }}>12+</div>
                  <div style={{ fontSize: '0.78rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--color-text-light)' }}>Years</div>
                </div>
                <div>
                  <div style={{ fontFamily: 'var(--font-serif)', fontSize: '2.5rem', color: 'var(--color-gold-dark)' }}>50k+</div>
                  <div style={{ fontSize: '0.78rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--color-text-light)' }}>Cakes Baked</div>
                </div>
                <div>
                  <div style={{ fontFamily: 'var(--font-serif)', fontSize: '2.5rem', color: 'var(--color-gold-dark)' }}>4.9</div>
                  <div style={{ fontSize: '0.78rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--color-text-light)' }}>Avg Rating</div>
                </div>
              </div>
            </div>
            <div className="editorial-image-frame">
              <img src={belgianImg} alt="Belgian chocolate ganache craftsmanship" />
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
