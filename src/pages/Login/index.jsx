import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './Login.css'

function Login() {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    username: '',
    password: ''
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // 模拟登录逻辑（不使用真实API）
    if (formData.username && formData.password) {
      alert(`登录成功！欢迎 ${formData.username}`)
      // 可以在这里保存登录状态到localStorage
      localStorage.setItem('isLoggedIn', 'true')
      localStorage.setItem('username', formData.username)
      navigate('/')
    } else {
      alert('请输入用户名和密码')
    }
  }

  return (
    <div className="login-page">
      <div className="login-container">
        <h2>用户登录</h2>
        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <label htmlFor="username">用户名</label>
            <input
              type="text"
              id="username"
              name="username"
              value={formData.username}
              onChange={handleChange}
              placeholder="请输入用户名"
            />
          </div>
          <div className="form-group">
            <label htmlFor="password">密码</label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="请输入密码"
            />
          </div>
          <button type="submit" className="login-button">
            登录
          </button>
        </form>
      </div>
    </div>
  )
}

export default Login
