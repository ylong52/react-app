import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import ProductCard from '../../components/ProductCard'
import { products } from '../../data/mockData'
import './Home.css'

function Home() {
  const [featuredProducts, setFeaturedProducts] = useState([])

  useEffect(() => {
    // 展示前6个商品作为推荐
    setFeaturedProducts(products.slice(0, 6))
  }, [])

  return (
    <div className="home">
      <section className="hero">
        <h1>欢迎来到商城</h1>
        <p>发现优质商品，享受购物乐趣</p>
      </section>

      <section className="featured-products">
        <h2>推荐商品</h2>
        <div className="products-grid">
          {featuredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section className="quick-links">
        <Link to="/category" className="link-button">
          浏览所有分类
        </Link>
      </section>
    </div>
  )
}

export default Home
