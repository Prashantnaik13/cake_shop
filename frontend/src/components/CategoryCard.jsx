import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

export default function CategoryCard({ category }) {
  return (
    <Link
      to={`/shop?category=${encodeURIComponent(category.name)}`}
      className="category-card"
    >
      <img src={category.image} alt={category.name} loading="lazy" />
      <div className="category-card-overlay">
        <div
          style={{
            fontSize: '0.66rem',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            color: 'rgba(255,245,233,0.72)',
            marginBottom: '0.35rem',
          }}
        >
          {category.count}
        </div>
        <h3 className="category-card-title">{category.name}</h3>
        <p className="category-card-desc">{category.description}</p>
        <span className="category-card-link">
          View Collection <ArrowRight size={14} />
        </span>
      </div>
    </Link>
  )
}
