import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Search } from 'lucide-react'
import ProductCard from '../components/ProductCard'
import QuickViewModal from '../components/QuickViewModal'
import { products } from '../data/products'
import { categories } from '../data/categories'

const flavours = ['All', 'Chocolate', 'Red Velvet', 'Strawberry', 'Caramel', 'Berry']

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams()
  const initialCat = searchParams.get('category') || 'All'

  const [category, setCategory] = useState(initialCat)
  const [flavour, setFlavour] = useState('All')
  const [maxPrice, setMaxPrice] = useState(1500)
  const [sortBy, setSortBy] = useState('featured')
  const [query, setQuery] = useState('')
  const [quickViewProduct, setQuickViewProduct] = useState(null)

  const handleCategoryChange = (cat) => {
    setCategory(cat)
    if (cat === 'All') {
      searchParams.delete('category')
      setSearchParams(searchParams)
    } else {
      setSearchParams({ category: cat })
    }
  }

  const filtered = useMemo(() => {
    let list = [...products]
    if (category !== 'All') {
      list = list.filter((p) => p.category === category)
    }
    if (flavour !== 'All') {
      list = list.filter((p) => p.flavour === flavour)
    }
    list = list.filter((p) => p.price <= maxPrice)
    if (query.trim()) {
      const q = query.toLowerCase()
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.flavour.toLowerCase().includes(q)
      )
    }
    if (sortBy === 'price-asc') list.sort((a, b) => a.price - b.price)
    if (sortBy === 'price-desc') list.sort((a, b) => b.price - a.price)
    if (sortBy === 'rating') list.sort((a, b) => b.rating - a.rating)
    return list
  }, [category, flavour, maxPrice, query, sortBy])

  return (
    <div>
      <section className="page-hero">
        <div className="container">
          <span className="section-eyebrow">The Patisserie Menu</span>
          <h1 className="section-title">Shop Our Creations</h1>
          <p className="section-subtitle">
            Handcrafted daily with Belgian couverture, cultured butter, and fresh seasonal fruit.
          </p>
        </div>
      </section>

      <section className="section-sm" style={{ paddingBottom: '6rem' }}>
        <div className="container">
          {/* Category Chips */}
          <div className="filter-chips">
            {['All', ...categories.map((c) => c.name)].map((cat) => (
              <button
                key={cat}
                type="button"
                className={`filter-chip ${category === cat ? 'active' : ''}`}
                onClick={() => handleCategoryChange(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search & Filters Toolbar */}
          <div className="shop-toolbar">
            <div className="shop-search">
              <Search size={16} className="shop-search-icon" />
              <input
                type="text"
                placeholder="Search cakes or flavours..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem', alignItems: 'center' }}>
              <select
                className="filter-select"
                value={flavour}
                onChange={(e) => setFlavour(e.target.value)}
                aria-label="Filter by flavour"
              >
                {flavours.map((f) => (
                  <option key={f} value={f}>
                    {f === 'All' ? 'All Flavours' : f}
                  </option>
                ))}
              </select>

              <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.82rem', color: 'var(--color-text-muted)' }}>
                Max ₹{maxPrice}
                <input
                  type="range"
                  min={700}
                  max={1500}
                  step={50}
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  style={{ accentColor: 'var(--color-chocolate)' }}
                />
              </label>

              <select
                className="filter-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                aria-label="Sort products"
              >
                <option value="featured">Sort: Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Top Rated</option>
              </select>
            </div>
          </div>

          {filtered.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '4rem 1rem', color: 'var(--color-text-muted)' }}>
              <h3 style={{ fontSize: '1.8rem', color: 'var(--color-chocolate)', marginBottom: '0.5rem' }}>
                No cakes match your filters
              </h3>
              <p style={{ marginBottom: '1.5rem' }}>Try clearing a filter to browse all creations.</p>
              <button
                className="btn btn-outline btn-sm"
                onClick={() => {
                  handleCategoryChange('All')
                  setFlavour('All')
                  setMaxPrice(1500)
                  setQuery('')
                }}
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="product-grid">
              {filtered.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onQuickView={setQuickViewProduct}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </div>
  )
}
