import { Link } from 'react-router-dom'
import { categories } from '../../data/mockData'
import './Category.css'

function Category() {
  return (
    <div className="category-page">
      <h1>商品分类</h1>
      <div className="categories-grid">
        {categories.map(category => (
          <Link
            key={category.id}
            to={`/category/${category.id}`}
            className="category-card"
          >
            <div className="category-icon">{category.icon}</div>
            <h3>{category.name}</h3>
          </Link>
        ))}
      </div>
    </div>
  )
}

export default Category
