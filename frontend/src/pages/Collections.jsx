import CategoryCard from '../components/CategoryCard'
import { categories } from '../data/categories'

export default function Collections() {
  return (
    <div>
      <section className="page-hero">
        <div className="container">
          <span className="section-eyebrow">Curated Edits</span>
          <h1 className="section-title">Our Collections</h1>
          <p className="section-subtitle">
            From sculptural three-tier wedding centerpieces to intimate evening cheesecakes, each
            collection carries the Sweet Cravings signature.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="category-grid">
            {categories.map((cat) => (
              <CategoryCard key={cat.id} category={cat} />
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
