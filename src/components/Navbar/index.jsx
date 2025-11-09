import { Link, useNavigate } from 'react-router-dom'
import './Navbar.css'

function Navbar() {
  const navigate = useNavigate()

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          商城
        </Link>
        <ul className="navbar-menu">
          <li>
            <Link to="/">首页</Link>
          </li>
          <li>
            <Link to="/category">分类</Link>
          </li>
          <li>
            <Link to="/cart">购物车</Link>
          </li>
          <li>
            <Link to="/profile">个人中心</Link>
          </li>
          <li>
            <Link to="/logout">退出</Link>
          </li>
          <li>
            <Link to="/register">注册</Link>
          </li>
          <li>
            <Link to="/settings">设置</Link>
          </li>
          <li>
            <Link to="/help">帮助</Link>
          </li>
          <li>
            <Link to="/feedback">反馈</Link>
          </li>
 
        </ul>
      </div>
    </nav>
  )
}

export default Navbar