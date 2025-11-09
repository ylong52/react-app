import { Outlet } from 'react-router-dom'
import Navbar from '../Navbar'
import './Layout.css'

function Layout() {
  return (
    <div className="layout">
      <Navbar />
      <main className="main-content">
        <Outlet />
      </main>
      <footer className="footer">
        <p>&copy; 2024 商城项目 - React学习项目</p>
      </footer>
    </div>
  )
}

export default Layout
