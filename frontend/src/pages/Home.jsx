import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  ArrowLeft,
  ArrowRight,
  Award,
  ChefHat,
  Heart,
  Instagram,
  Sparkles,
  Star,
  Truck,
  Wheat,
} from 'lucide-react'
import Hero3D from '../components/Hero3D'
import CategoryCard from '../components/CategoryCard'
import ProductCard from '../components/ProductCard'
import QuickViewModal from '../components/QuickViewModal'
import { categories } from '../data/categories'
import { products } from '../data/products'
import { testimonials } from '../data/testimonials'
import { useCart } from '../context/CartContext'
import weddingImg from '../assets/images/cat-wedding.jpg'

gsap.registerPlugin(ScrollTrigger)

const features = [
  {
    icon: Wheat,
    title: 'Premium Ingredients',
    desc: 'Single-origin Belgian couverture, cultured French butter, and fresh seasonal berries.',
  },
  {
    icon: Sparkles,
    title: 'Freshly Baked Daily',
    desc: 'Every sponge is whisked, baked, and frosted in small batches each morning.',
  },
  {
    icon: ChefHat,
    title: 'Crafted By Experts',
    desc: 'Master patissiers combining classical European technique with modern artistry.',
  },
  {
    icon: Award,
    title: 'Unique Designs',
    desc: 'Architectural silhouettes, delicate florals, and subtle champagne gold leaf finishes.',
  },
  {
    icon: Heart,
    title: 'Made With Love',
    desc: 'Thoughtfully balanced sweetness crafted for moments worth remembering forever.',
  },
  {
    icon: Truck,
    title: 'Delivered With Care',
    desc: 'Temperature-controlled luxury courier boxes arriving impeccably chilled.',
  },
]

export default function Home() {
  const [quickViewProduct, setQuickViewProduct] = useState(null)
  const [activeTestimonial, setActiveTestimonial] = useState(0)
  const [email, setEmail] = useState('')
  const [newsletterError, setNewsletterError] = useState('')
  const [newsletterSuccess, setNewsletterSuccess] = useState(false)
  const { showToast } = useCart()
  const pageRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.gsap-reveal').forEach((el) => {
        gsap.fromTo(
          el,
          { y: 36, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 86%',
              once: true,
            },
          }
        )
      })
    }, pageRef)
    return () => ctx.revert()
  }, [])

  const handleNewsletter = (e) => {
    e.preventDefault()
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
    if (!valid) {
      setNewsletterError('Please enter a valid email address.')
      setNewsletterSuccess(false)
      return
    }
    setNewsletterError('')
    setNewsletterSuccess(true)
    setEmail('')
    showToast('Welcome to the Sweet Cravings journal!')
  }

  const nextTestimonial = () =>
    setActiveTestimonial((i) => (i + 1) % testimonials.length)
  const prevTestimonial = () =>
    setActiveTestimonial((i) => (i - 1 + testimonials.length) % testimonials.length)

  const currentT = testimonials[activeTestimonial]

  return (
    <div ref={pageRef}>
      {/* B. CINEMATIC 3D HERO SECTION */}
      <section className="hero">
        <div className="hero-grain" />
        <div className="container">
          <div className="hero-grid">
            <motion.div
              className="hero-content"
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="hero-eyebrow">Artisanal Luxury Patisserie</span>
              <h1 className="hero-title">
                Life Is Better With A <em>Little</em> Cake.
              </h1>
              <p className="hero-subtitle">
                Artfully crafted cakes, delicate flavours, and unforgettable moments. Experience
                sweetness in its finest form.
              </p>
              <div className="hero-actions">
                <Link to="/shop" className="btn btn-gold">
                  Explore Our Cakes <ArrowRight size={15} />
                </Link>
                <Link to="/custom-cake" className="btn btn-outline-light">
                  Create Your Cake
                </Link>
              </div>
            </motion.div>

            <motion.div
              className="hero-canvas-wrap"
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.1, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="hero-glow" />
              <Hero3D />
            </motion.div>
          </div>
        </div>

        <div className="hero-stats">
          <div>
            <strong>12+</strong> Years Of Craft
          </div>
          <div>
            <strong>50k+</strong> Celebrations
          </div>
          <div>
            <strong>100%</strong> Artisanal
          </div>
        </div>

        <div className="hero-scroll-hint">
          <span>Scroll</span>
          <div className="hero-scroll-line" />
        </div>
      </section>

      {/* C. BRAND INTRODUCTION */}
      <section className="section section-white">
        <div className="container">
          <div className="editorial-split gsap-reveal">
            <div className="editorial-image-wrap">
              <div className="editorial-image-frame">
                <img src={weddingImg} alt="Three-tier ivory luxury wedding cake" />
              </div>
              <div className="editorial-float-card">
                <span>4.9 ★</span>
                <p>Loved by over 50,000 families & hosts</p>
              </div>
            </div>

            <div>
              <span className="section-eyebrow">Our Philosophy</span>
              <h2 className="section-title">An Art Of Making Every Moment Sweeter.</h2>
              <p className="section-subtitle" style={{ marginBottom: '1.25rem' }}>
                From timeless classics to extraordinary creations, every cake is thoughtfully
                crafted using premium ingredients and a passion for perfection.
              </p>
              <p style={{ fontSize: '0.94rem', color: 'var(--color-text-muted)', lineHeight: 1.8, marginBottom: '2rem', maxWidth: 520 }}>
                Inside our Kala Ghoda atelier, slow-tempered Belgian chocolate, organic dairy, and
                hand-picked botanicals come together in small batches. Because the finest memories
                deserve more than dessert — they deserve artistry.
              </p>
              <Link to="/about" className="btn btn-primary">
                Explore Our Story <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* D. CAKE CATEGORIES */}
      <section className="section section-cream">
        <div className="container">
          <div className="section-header-center gsap-reveal">
            <span className="section-eyebrow">Curated Collections</span>
            <h2 className="section-title">Explore Our Creations</h2>
            <p className="section-subtitle">
              Discover handcrafted collections tailored for intimate evenings, milestone birthdays,
              and grand wedding celebrations.
            </p>
          </div>
          <div className="category-grid gsap-reveal">
            {categories.map((cat) => (
              <CategoryCard key={cat.id} category={cat} />
            ))}
          </div>
        </div>
      </section>

      {/* E. BESTSELLING CAKES */}
      <section className="section section-white">
        <div className="container">
          <div className="section-header-row gsap-reveal">
            <div>
              <span className="section-eyebrow">Signature Menu</span>
              <h2 className="section-title" style={{ marginBottom: 0 }}>
                Our Most Loved Creations
              </h2>
            </div>
            <Link to="/shop" className="link-editorial">
              View All Cakes <ArrowRight size={14} />
            </Link>
          </div>
          <div className="product-grid gsap-reveal">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onQuickView={setQuickViewProduct}
              />
            ))}
          </div>
        </div>
      </section>

      {/* F. SIGNATURE CUSTOM CAKE SECTION */}
      <section className="section section-dark">
        <div className="container">
          <div className="editorial-split gsap-reveal">
            <div>
              <span className="section-eyebrow">Bespoke Studio</span>
              <h2 className="section-title">Your Imagination, Our Creation.</h2>
              <p className="section-subtitle" style={{ marginBottom: '2rem' }}>
                Make your celebrations personal with a cake designed especially for you. Choose
                your tiers, sponge flavour, silk frosting hue, chocolate drip, and custom
                inscription with live 3D preview.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
                <Link to="/custom-cake" className="btn btn-gold">
                  Customize Your Cake <ArrowRight size={15} />
                </Link>
                <Link to="/custom-cake" className="btn btn-outline-light">
                  Choose Flavour
                </Link>
              </div>
            </div>

            <div style={{ height: '420px', width: '100%', position: 'relative' }}>
              <div className="hero-glow" />
              <Hero3D
                frostingColor="#DFA9A0"
                secondaryColor="#3B2118"
                accentColor="#D6AD72"
                tiers={3}
                showFloating={false}
                cameraPosition={[0, 1.0, 5.2]}
              />
            </div>
          </div>
        </div>
      </section>

      {/* G. WHY CHOOSE SWEET CRAVINGS */}
      <section className="section section-cream">
        <div className="container">
          <div className="section-header-center gsap-reveal">
            <span className="section-eyebrow">The Atelier Promise</span>
            <h2 className="section-title">Why Choose Sweet Cravings?</h2>
            <p className="section-subtitle">
              Every detail — from ingredient provenance to ribboned delivery — is executed with
              uncompromising care.
            </p>
          </div>
          <div className="features-grid gsap-reveal">
            {features.map((item) => {
              const Icon = item.icon
              return (
                <div className="feature-card" key={item.title}>
                  <div className="feature-icon">
                    <Icon size={22} strokeWidth={1.6} />
                  </div>
                  <h3 className="feature-title">{item.title}</h3>
                  <p className="feature-desc">{item.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* H. TESTIMONIALS CAROUSEL */}
      <section className="section section-white">
        <div className="container">
          <div className="section-header-center gsap-reveal">
            <span className="section-eyebrow">Guest Reflections</span>
            <h2 className="section-title">Sweet Words From Our Customers</h2>
          </div>

          <div className="testimonial-wrap">
            <div style={{ display: 'flex', justifyContent: 'center', gap: '0.25rem' }}>
              {[...Array(currentT.rating)].map((_, i) => (
                <Star key={i} size={17} fill="#D6AD72" color="#D6AD72" />
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={currentT.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.35 }}
              >
                <p className="testimonial-quote">“{currentT.quote}”</p>
                <div className="testimonial-author">
                  <div className="testimonial-avatar">{currentT.initials}</div>
                  <div>
                    <div className="testimonial-name">{currentT.name}</div>
                    <div className="testimonial-role">{currentT.role}</div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="testimonial-controls">
              <button
                className="circle-arrow-btn"
                onClick={prevTestimonial}
                aria-label="Previous testimonial"
              >
                <ArrowLeft size={17} />
              </button>
              <span style={{ fontSize: '0.78rem', letterSpacing: '0.16em', color: 'var(--color-text-light)' }}>
                0{activeTestimonial + 1} / 0{testimonials.length}
              </span>
              <button
                className="circle-arrow-btn"
                onClick={nextTestimonial}
                aria-label="Next testimonial"
              >
                <ArrowRight size={17} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* I. INSTAGRAM GALLERY */}
      <section className="section section-cream">
        <div className="container">
          <div className="section-header-row gsap-reveal">
            <div>
              <span className="section-eyebrow">@sweetcravings.in</span>
              <h2 className="section-title" style={{ marginBottom: 0 }}>
                A Little Sweetness On Your Feed
              </h2>
            </div>
            <a href="#instagram" className="btn btn-outline">
              <Instagram size={16} /> Follow Us
            </a>
          </div>
          <div className="insta-grid gsap-reveal">
            {products.slice(0, 8).map((item) => (
              <Link to={`/product/${item.id}`} className="insta-tile" key={item.id}>
                <img src={item.image} alt={item.name} loading="lazy" />
                <div className="insta-tile-overlay">
                  <Instagram size={22} />
                  <span>{item.name}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* J. NEWSLETTER */}
      <section className="section section-dark">
        <div className="container">
          <div className="newsletter-box gsap-reveal">
            <span className="section-eyebrow">The Patisserie Journal</span>
            <h2 className="section-title">A Sweet Note In Your Inbox.</h2>
            <p className="section-subtitle" style={{ margin: '0 auto' }}>
              Get updates on new creations, seasonal collections, and exclusive offers.
            </p>
            <form className="newsletter-form" onSubmit={handleNewsletter} noValidate>
              <input
                type="email"
                className="newsletter-input"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <button type="submit" className="btn btn-gold">
                Subscribe
              </button>
            </form>
            {newsletterError && (
              <p style={{ color: '#F2B8B5', fontSize: '0.84rem', marginTop: '0.75rem' }}>
                {newsletterError}
              </p>
            )}
            {newsletterSuccess && (
              <p style={{ color: 'var(--color-gold)', fontSize: '0.86rem', marginTop: '0.75rem' }}>
                Thank you for subscribing. Watch your inbox for our next seasonal reveal.
              </p>
            )}
          </div>
        </div>
      </section>

      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </div>
  )
}
