import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ChevronDown,
  Heart,
  Menu,
  Search,
  ShoppingBag,
  User,
  X,
} from 'lucide-react'
import { useCart } from '../context/CartContext'
import { useWishlist } from '../context/WishlistContext'
import { categories } from '../data/categories'
import { products, formatPrice } from '../data/products'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const { cartCount, setIsDrawerOpen } = useCart()
  const { wishlistCount } = useWishlist()
  const location = useLocation()
  const navigate = useNavigate()

  const isHome = location.pathname === '/'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
    setSearchOpen(false)
  }, [location.pathname])

  const filteredSearch = searchQuery.trim()
    ? products.filter(
        (p) =>
          p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.flavour.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : products.slice(0, 4)

  const navClass = `navbar ${
    scrolled ? 'navbar--scrolled' : isHome ? 'navbar--transparent' : 'navbar--solid'
  }`

  return (
    <>
      <header className={navClass}>
        <div className="navbar-inner">
          {/* Left: Logo */}
          <Link to="/" className="nav-logo" aria-label="Sweet Cravings Home">
            <span className="nav-logo-text">Sweet Cravings</span>
            <span className="nav-logo-sub">Luxury Patisserie</span>
          </Link>

          {/* Center: Links */}
          <nav className="nav-links" aria-label="Main navigation">
            <NavLink to="/" className="nav-link" end>
              Home
            </NavLink>
            <div className="nav-item">
              <NavLink to="/shop" className="nav-link">
                Shop <ChevronDown size={13} />
              </NavLink>
              <div className="nav-dropdown">
                <Link to="/shop" className="nav-dropdown-link">
                  All Creations
                </Link>
                {categories.map((cat) => (
                  <Link
                    key={cat.id}
                    to={`/shop?category=${encodeURIComponent(cat.name)}`}
                    className="nav-dropdown-link"
                  >
                    {cat.name}
                  </Link>
                ))}
              </div>
            </div>
            <NavLink to="/collections" className="nav-link">
              Collections
            </NavLink>
            <NavLink to="/custom-cake" className="nav-link">
              Custom Cakes
            </NavLink>
            <NavLink to="/about" className="nav-link">
              Our Story
            </NavLink>
            <NavLink to="/contact" className="nav-link">
              Contact
            </NavLink>
          </nav>

          {/* Right: Icons */}
          <div className="nav-actions">
            <button
              className="nav-icon-btn"
              onClick={() => setSearchOpen(true)}
              aria-label="Search cakes"
            >
              <Search size={19} strokeWidth={1.6} />
            </button>
            <button
              className="nav-icon-btn"
              onClick={() => navigate('/about')}
              aria-label="Account"
              title="Member accounts coming in Stage 2"
            >
              <User size={19} strokeWidth={1.6} />
            </button>
            <Link to="/wishlist" className="nav-icon-btn" aria-label="Wishlist">
              <Heart size={19} strokeWidth={1.6} />
              {wishlistCount > 0 && <span className="nav-badge">{wishlistCount}</span>}
            </Link>
            <button
              className="nav-icon-btn"
              onClick={() => setIsDrawerOpen(true)}
              aria-label="Shopping bag"
            >
              <ShoppingBag size={19} strokeWidth={1.6} />
              {cartCount > 0 && <span className="nav-badge">{cartCount}</span>}
            </button>
            <button
              className="nav-icon-btn nav-mobile-toggle"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
            >
              <Menu size={22} strokeWidth={1.6} />
            </button>
          </div>
        </div>
      </header>

      {/* Search Overlay */}
      <AnimatePresence>
        {searchOpen && (
          <>
            <motion.div
              className="drawer-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSearchOpen(false)}
            />
            <motion.div
              className="search-overlay"
              initial={{ y: -40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -40, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="container">
                <div className="search-overlay-bar">
                  <Search size={22} color="#6C5850" />
                  <input
                    autoFocus
                    className="search-overlay-input"
                    placeholder="Search Belgian truffle, red velvet, cheesecake..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                  <button
                    className="nav-icon-btn"
                    onClick={() => setSearchOpen(false)}
                    aria-label="Close search"
                  >
                    <X size={22} />
                  </button>
                </div>
                <div className="search-results-grid">
                  {filteredSearch.map((product) => (
                    <Link
                      key={product.id}
                      to={`/product/${product.id}`}
                      className="search-result-card"
                      onClick={() => setSearchOpen(false)}
                    >
                      <img src={product.image} alt={product.name} />
                      <div>
                        <div style={{ fontFamily: 'var(--font-serif)', fontSize: '1.05rem', color: 'var(--color-chocolate)' }}>
                          {product.name}
                        </div>
                        <div style={{ fontSize: '0.78rem', color: 'var(--color-gold-dark)' }}>
                          {formatPrice(product.price)}
                        </div>
                      </div>
                    </Link>
                  ))}
                  {filteredSearch.length === 0 && (
                    <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>
                      No cakes found matching "{searchQuery}".
                    </p>
                  )}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              className="drawer-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
            />
            <motion.aside
              className="mobile-drawer"
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div className="nav-logo">
                    <span className="nav-logo-text" style={{ color: 'var(--color-chocolate)' }}>
                      Sweet Cravings
                    </span>
                    <span className="nav-logo-sub">Luxury Patisserie</span>
                  </div>
                  <button className="nav-icon-btn" onClick={() => setMobileOpen(false)} aria-label="Close menu">
                    <X size={22} />
                  </button>
                </div>
                <div className="mobile-drawer-links">
                  <Link to="/" className="mobile-drawer-link">Home</Link>
                  <Link to="/shop" className="mobile-drawer-link">Shop</Link>
                  <Link to="/collections" className="mobile-drawer-link">Collections</Link>
                  <Link to="/custom-cake" className="mobile-drawer-link">Custom Cakes</Link>
                  <Link to="/about" className="mobile-drawer-link">Our Story</Link>
                  <Link to="/contact" className="mobile-drawer-link">Contact</Link>
                  <Link to="/wishlist" className="mobile-drawer-link">Wishlist ({wishlistCount})</Link>
                  <Link to="/cart" className="mobile-drawer-link">Bag ({cartCount})</Link>
                </div>
              </div>
              <div style={{ fontSize: '0.78rem', color: 'var(--color-text-light)', fontStyle: 'italic' }}>
                "Made With Love, Baked For Memories."
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
