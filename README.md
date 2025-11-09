# 🛒 商城项目 - React 学习项目

> 一个适合 React 初学者的电商商城项目，从零开始学习 React 开发

## 📖 项目简介

这是一个基于 React 构建的电商商城项目，主要用于学习和实践 React 开发技术。项目包含商品展示、分类浏览、用户登录等基础功能，采用现代化的前端开发技术栈。

**适合人群：**
- React 初学者
- 想要实践 React 基础知识的开发者
- 学习前端组件化开发的同学

**学习目标：**
- 掌握 React 基础语法和 Hooks
- 理解组件化开发思想
- 学会使用 React Router 进行路由管理
- 实践响应式布局设计

---

## 🎯 项目主题

本项目是一个**电商商城系统**，包含以下核心功能：

- **商品展示**：首页展示推荐商品，支持商品列表浏览
- **分类浏览**：按商品分类进行筛选和浏览
- **用户登录**：简单的登录功能，使用 localStorage 保存状态
- **响应式设计**：适配移动端和桌面端，最小宽度 390px

---

## 🛠️ 技术栈详解

### 核心框架

#### React `^19.1.1`
- **作用**：用于构建用户界面的 JavaScript 库
- **为什么选择**：React 是目前最流行的前端框架之一，学习资源丰富
- **核心概念**：组件、JSX、状态管理、生命周期

#### React DOM `^19.1.1`
- **作用**：React 的 DOM 渲染器，负责将 React 组件渲染到浏览器
- **关系**：React 负责逻辑，React DOM 负责渲染

#### React Router DOM `^7.9.5`
- **作用**：实现单页应用（SPA）的路由管理
- **功能**：页面跳转、路由守卫、动态路由
- **使用场景**：首页、分类页、登录页之间的切换

### 构建工具

#### Vite `7.1.14`
- **作用**：快速的前端构建工具
- **优势**：启动速度快，热更新迅速
- **对比**：比 Webpack 更快，配置更简单

#### Babel React Compiler
- **作用**：将 JSX 语法转换为浏览器可识别的 JavaScript
- **功能**：代码转换、优化

### 开发工具

#### ESLint `^9.36.0`
- **作用**：代码质量检查工具
- **功能**：发现代码错误、统一代码风格
- **使用**：运行 `npm run lint` 检查代码

---

## 📁 项目结构详解

```
my-react-app/
├── src/                          # 源代码目录
│   ├── components/               # 公共组件（可复用的组件）
│   │   ├── Layout/              # 布局组件
│   │   │   ├── index.jsx        # 组件主文件
│   │   │   └── Layout.css       # 组件样式
│   │   ├── Navbar/              # 导航栏组件
│   │   │   ├── index.jsx
│   │   │   └── Navbar.css
│   │   └── ProductCard/         # 商品卡片组件
│   │       ├── index.jsx
│   │       └── ProductCard.css
│   ├── pages/                   # 页面组件（路由对应的页面）
│   │   ├── Home/                # 首页
│   │   │   ├── index.jsx
│   │   │   └── Home.css
│   │   ├── Category/            # 分类页
│   │   │   ├── index.jsx
│   │   │   └── Category.css
│   │   └── Login/               # 登录页
│   │       ├── index.jsx
│   │       └── Login.css
│   ├── router/                  # 路由配置
│   │   └── index.jsx           # 定义所有路由规则
│   ├── data/                    # 模拟数据
│   │   └── mockData.js          # 商品和分类数据
│   ├── hooks/                   # 自定义 Hooks（暂未使用）
│   ├── utils/                   # 工具函数（暂未使用）
│   ├── styles/                  # 全局样式（暂未使用）
│   ├── App.jsx                  # 根组件（应用入口组件）
│   ├── main.jsx                 # 应用入口文件（程序启动点）
│   └── index.css                # 全局样式文件
├── public/                       # 静态资源目录
│   └── vite.svg                 # 网站图标
├── docs/                         # 文档目录
│   ├── Jsx开始与Vue不同点.md    # JSX 学习文档
│   └── 开发注意事项.md          # 开发注意事项
├── package.json                  # 项目配置文件（依赖和脚本）
├── vite.config.js               # Vite 配置文件
├── eslint.config.js             # ESLint 配置文件
└── README.md                    # 项目说明文档（本文件）
```

### 目录说明

- **components/**：存放可复用的组件，如按钮、卡片等
- **pages/**：存放页面级组件，对应路由中的页面
- **router/**：定义应用的路由规则
- **data/**：存放模拟数据，实际项目中会从后端 API 获取

---

## 🚀 快速开始（详细步骤）

### 第一步：检查环境

在开始之前，确保你的电脑已安装 Node.js。

#### 如何检查 Node.js 是否已安装？

1. **打开命令行工具**：
   - Windows：按 `Win + R`，输入 `cmd`，回车
   - Mac：打开"终端"应用
   - Linux：打开终端

2. **输入命令检查版本**：
   ```bash
   node -v
   npm -v
   ```

3. **如果显示版本号**（如 `v18.17.0`），说明已安装 ✅
4. **如果显示"不是内部或外部命令"**，需要先安装 Node.js ❌

#### 如何安装 Node.js？

1. 访问 [Node.js 官网](https://nodejs.org/)
2. 下载 LTS 版本（推荐，更稳定）
3. 运行安装程序，一路点击"下一步"
4. 安装完成后，重新打开命令行，再次检查版本

**要求版本：**
- Node.js >= 16.0.0
- npm >= 7.0.0（npm 会随 Node.js 自动安装）

### 第二步：获取项目代码

如果你还没有项目代码，可以通过以下方式获取：

```bash
# 方式1：如果项目在 Git 仓库中
git clone <项目地址>

# 方式2：如果已有项目文件夹，进入项目目录
cd my-react-app
```

### 第三步：安装依赖

依赖是指项目运行所需的第三方库（如 React、React Router 等）。

```bash
# 使用 npm（推荐）
npm install

# 或使用 yarn（如果已安装 yarn）
yarn install
```

**这个过程会做什么？**
- 读取 `package.json` 文件
- 下载所有依赖包到 `node_modules` 文件夹
- 可能需要几分钟时间，请耐心等待

**常见问题：**
- **下载很慢？** 可以使用国内镜像：
  ```bash
  npm config set registry https://registry.npmmirror.com
  ```
- **报错？** 尝试删除 `node_modules` 文件夹和 `package-lock.json`，然后重新运行 `npm install`

### 第四步：启动开发服务器

```bash
# 使用 npm
npm run dev

# 或使用 yarn
yarn dev
```

**启动成功后会看到：**
```
  VITE v7.x.x  ready in xxx ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

**接下来：**
1. 打开浏览器
2. 访问 `http://localhost:5173`
3. 你应该能看到商城首页了！🎉

**热更新功能：**
- 修改代码后，浏览器会自动刷新
- 无需手动刷新页面

### 第五步：停止开发服务器

在命令行中按 `Ctrl + C`（Mac 和 Linux）或 `Ctrl + C`（Windows）停止服务器。

---

## 📝 常用命令说明

### 开发相关

```bash
# 启动开发服务器（开发时使用）
npm run dev

# 构建生产版本（部署前使用）
npm run build

# 预览生产构建（测试构建结果）
npm run preview

# 代码检查（检查代码质量）
npm run lint
```

### 命令详解

#### `npm run dev`
- **作用**：启动开发服务器
- **特点**：支持热更新，修改代码立即生效
- **使用场景**：日常开发

#### `npm run build`
- **作用**：将代码打包成生产版本
- **输出**：生成 `dist/` 文件夹
- **特点**：代码被压缩和优化，体积更小
- **使用场景**：部署到服务器前

#### `npm run preview`
- **作用**：预览构建后的生产版本
- **使用场景**：测试生产构建是否正确

#### `npm run lint`
- **作用**：检查代码是否符合规范
- **使用场景**：提交代码前检查

---

## 🎨 核心功能详解

### 1. 首页（Home）

**文件位置：** `src/pages/Home/index.jsx`

**功能说明：**
- 展示欢迎信息和推荐商品
- 使用 `useState` 和 `useEffect` 管理商品数据
- 展示前 6 个商品作为推荐

**核心代码解析：**

```jsx
import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import ProductCard from '../../components/ProductCard'
import { products } from '../../data/mockData'
import './Home.css'

function Home() {
  // useState：用于管理组件状态
  // featuredProducts：状态变量名
  // setFeaturedProducts：更新状态的函数
  // []：初始值（空数组）
  const [featuredProducts, setFeaturedProducts] = useState([])

  // useEffect：在组件挂载后执行
  // []：依赖数组，空数组表示只在组件挂载时执行一次
  useEffect(() => {
    // 从商品数据中取前 6 个作为推荐商品
    setFeaturedProducts(products.slice(0, 6))
  }, [])

  return (
    <div className="home">
      {/* 英雄区域：欢迎信息 */}
      <section className="hero">
        <h1>欢迎来到商城</h1>
        <p>发现优质商品，享受购物乐趣</p>
      </section>

      {/* 推荐商品区域 */}
      <section className="featured-products">
        <h2>推荐商品</h2>
        <div className="products-grid">
          {/* map 方法：遍历数组，为每个商品创建一个 ProductCard 组件 */}
          {featuredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 快速链接 */}
      <section className="quick-links">
        <Link to="/category" className="link-button">
          浏览所有分类
        </Link>
      </section>
    </div>
  )
}

export default Home
```

**学习要点：**
- `useState`：管理组件内部状态
- `useEffect`：处理副作用（如数据获取）
- `map`：遍历数组并渲染组件
- `key` 属性：帮助 React 识别列表项

### 2. 商品卡片组件（ProductCard）

**文件位置：** `src/components/ProductCard/index.jsx`

**功能说明：**
- 展示单个商品的信息
- 可复用的组件，在多个页面使用

**核心代码解析：**

```jsx
import './ProductCard.css'

// 函数组件：接收 props（属性）作为参数
// { product }：解构赋值，从 props 中提取 product
function ProductCard({ product }) {
  return (
    <div className="product-card">
      {/* 商品图片 */}
      <div className="product-image">
        <img src={product.image} alt={product.name} />
      </div>
      
      {/* 商品信息 */}
      <div className="product-info">
        <h3 className="product-name">{product.name}</h3>
        <p className="product-description">{product.description}</p>
        
        {/* 价格和按钮 */}
        <div className="product-footer">
          <span className="product-price">¥{product.price}</span>
          <button className="add-to-cart-btn">加入购物车</button>
        </div>
      </div>
    </div>
  )
}

export default ProductCard
```

**学习要点：**
- **Props（属性）**：父组件向子组件传递数据的方式
- **组件复用**：一个组件可以在多处使用
- **JSX 语法**：在 JavaScript 中写类似 HTML 的代码

**使用示例：**
```jsx
// 在 Home 组件中使用
<ProductCard product={product} />
```

### 3. 分类页（Category）

**文件位置：** `src/pages/Category/index.jsx`

**功能说明：**
- 展示所有商品分类
- 点击分类可以跳转到对应页面（功能待完善）

**核心代码解析：**

```jsx
import { Link } from 'react-router-dom'
import { categories } from '../../data/mockData'
import './Category.css'

function Category() {
  return (
    <div className="category-page">
      <h1>商品分类</h1>
      <div className="categories-grid">
        {/* 遍历分类数组，为每个分类创建一个链接卡片 */}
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
```

**学习要点：**
- `Link` 组件：React Router 提供的导航组件，不会刷新页面
- 模板字符串：使用反引号和 `${}` 插入变量

### 4. 登录页（Login）

**文件位置：** `src/pages/Login/index.jsx`

**功能说明：**
- 用户登录表单
- 使用 `localStorage` 保存登录状态
- 登录成功后跳转到首页

**核心代码解析：**

```jsx
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './Login.css'

function Login() {
  // 获取导航函数
  const navigate = useNavigate()
  
  // 管理表单数据
  const [formData, setFormData] = useState({
    username: '',
    password: ''
  })

  // 处理输入框变化
  const handleChange = (e) => {
    // 更新表单数据
    // ...formData：保留原有数据
    // [e.target.name]：动态获取字段名（username 或 password）
    // e.target.value：获取输入的值
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  // 处理表单提交
  const handleSubmit = (e) => {
    e.preventDefault() // 阻止表单默认提交行为
    
    // 简单的验证
    if (formData.username && formData.password) {
      alert(`登录成功！欢迎 ${formData.username}`)
      
      // 保存登录状态到本地存储
      localStorage.setItem('isLoggedIn', 'true')
      localStorage.setItem('username', formData.username)
      
      // 跳转到首页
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
```

**学习要点：**
- **受控组件**：表单值由 React 状态控制
- **事件处理**：`onChange`、`onSubmit`
- **localStorage**：浏览器本地存储，刷新页面后数据不丢失
- **useNavigate**：React Router 提供的导航 Hook

### 5. 路由配置（Router）

**文件位置：** `src/router/index.jsx`

**功能说明：**
- 定义应用的所有路由规则
- 配置页面之间的导航关系

**核心代码解析：**

```jsx
import { createBrowserRouter } from 'react-router-dom'
import Layout from '../components/Layout'
import Home from '../pages/Home'
import Category from '../pages/Category'
import Login from '../pages/Login'

// 创建路由配置
const router = createBrowserRouter([
  {
    path: '/',              // 路径
    element: <Layout />,    // 对应的组件
    children: [             // 子路由（嵌套路由）
      {
        index: true,        // index: true 表示默认路由
        element: <Home />   // 访问 / 时显示 Home 组件
      },
      {
        path: 'category',   // 完整路径是 /category
        element: <Category />
      },
      {
        path: 'login',      // 完整路径是 /login
        element: <Login />
      }
    ]
  }
])

export default router
```

**路由说明：**
- `/`：首页，显示 Home 组件
- `/category`：分类页，显示 Category 组件
- `/login`：登录页，显示 Login 组件

**学习要点：**
- **嵌套路由**：Layout 作为父路由，包含子路由
- **index 路由**：默认路由，访问父路径时显示

---

## 🎓 React 核心概念学习

### 1. 组件（Component）

**什么是组件？**
组件是 React 应用的基本构建块，类似于积木。每个组件负责渲染一部分 UI。

**函数组件示例：**
```jsx
function Welcome() {
  return <h1>欢迎使用 React！</h1>
}
```

**组件特点：**
- 可复用：一个组件可以在多处使用
- 独立：每个组件管理自己的状态和逻辑
- 组合：小组件可以组合成大组件

### 2. JSX 语法

**什么是 JSX？**
JSX 是 JavaScript 的扩展语法，允许在 JavaScript 中写类似 HTML 的代码。

**JSX 规则：**
- 必须有一个根元素
- 使用 `className` 而不是 `class`
- 使用 `{}` 插入 JavaScript 表达式
- 标签必须闭合

**示例：**
```jsx
const name = "React"
const element = <h1>Hello, {name}!</h1>
```

### 3. Props（属性）

**什么是 Props？**
Props 是父组件向子组件传递数据的方式，类似于函数的参数。

**示例：**
```jsx
// 父组件
function App() {
  return <ProductCard name="iPhone" price={7999} />
}

// 子组件
function ProductCard({ name, price }) {
  return (
    <div>
      <h3>{name}</h3>
      <p>¥{price}</p>
    </div>
  )
}
```

### 4. State（状态）

**什么是 State？**
State 是组件内部的数据，当状态改变时，组件会重新渲染。

**useState Hook：**
```jsx
import { useState } from 'react'

function Counter() {
  // count 是状态值，setCount 是更新函数
  const [count, setCount] = useState(0)

  return (
    <div>
      <p>计数：{count}</p>
      <button onClick={() => setCount(count + 1)}>
        点击 +1
      </button>
    </div>
  )
}
```

### 5. useEffect Hook

**什么是 useEffect？**
useEffect 用于处理副作用，如数据获取、订阅、手动修改 DOM 等。

**示例：**
```jsx
import { useState, useEffect } from 'react'

function DataFetcher() {
  const [data, setData] = useState(null)

  useEffect(() => {
    // 组件挂载后执行
    fetchData().then(setData)
  }, []) // 空数组表示只执行一次

  return <div>{data ? data : '加载中...'}</div>
}
```

### 6. 事件处理

**React 事件处理：**
```jsx
function Button() {
  const handleClick = () => {
    alert('按钮被点击了！')
  }

  return <button onClick={handleClick}>点击我</button>
}
```

**常见事件：**
- `onClick`：点击事件
- `onChange`：输入框变化事件
- `onSubmit`：表单提交事件

---

## 🐛 常见问题解答（FAQ）

### 1. 安装依赖时出错

**问题：** `npm install` 报错

**解决方案：**
```bash
# 清除 npm 缓存
npm cache clean --force

# 删除 node_modules 和 package-lock.json
rm -rf node_modules package-lock.json  # Mac/Linux
# 或手动删除这两个文件（Windows）

# 重新安装
npm install
```

### 2. 端口被占用

**问题：** `npm run dev` 提示端口 5173 已被占用

**解决方案：**
```bash
# 方式1：使用其他端口
npm run dev -- --port 3000

# 方式2：关闭占用端口的程序
# Windows
netstat -ano | findstr :5173
taskkill /PID <进程ID> /F

# Mac/Linux
lsof -ti:5173 | xargs kill
```

### 3. 页面显示空白

**问题：** 浏览器打开后显示空白页面

**检查清单：**
1. 查看浏览器控制台是否有错误（按 F12）
2. 检查 `main.jsx` 是否正确引入 App 组件
3. 检查路由配置是否正确
4. 确认所有组件都正确导出（`export default`）

### 4. 样式不生效

**问题：** CSS 样式没有应用

**检查清单：**
1. 确认 CSS 文件已正确导入：`import './Component.css'`
2. 检查 className 拼写是否正确
3. 查看浏览器开发者工具，检查样式是否被覆盖

### 5. 路由跳转不工作

**问题：** 点击链接后页面没有跳转

**检查清单：**
1. 确认使用了 `Link` 组件而不是 `<a>` 标签
2. 检查路由路径是否正确
3. 确认路由配置中包含该路径

### 6. 热更新不工作

**问题：** 修改代码后浏览器不自动刷新

**解决方案：**
1. 检查文件是否已保存（Ctrl + S）
2. 尝试手动刷新浏览器（F5）
3. 重启开发服务器（Ctrl + C 后重新运行 `npm run dev`）

---

## 📚 学习路径建议

### 第一阶段：基础入门（1-2 周）

1. **了解 React 基础**
   - 什么是 React？为什么使用 React？
   - JSX 语法
   - 组件和 Props

2. **运行本项目**
   - 按照"快速开始"步骤运行项目
   - 浏览各个页面，了解项目结构

3. **阅读核心代码**
   - 从 `main.jsx` 开始
   - 理解 `App.jsx` 的作用
   - 查看 `Home` 组件的实现

### 第二阶段：深入学习（2-3 周）

1. **学习 React Hooks**
   - `useState`：状态管理
   - `useEffect`：副作用处理
   - 其他常用 Hooks

2. **学习 React Router**
   - 路由配置
   - 页面跳转
   - 嵌套路由

3. **实践项目功能**
   - 尝试修改商品数据
   - 添加新的页面
   - 修改样式

### 第三阶段：进阶提升（3-4 周）

1. **组件化开发**
   - 创建新的组件
   - 组件复用
   - 组件通信

2. **状态管理**
   - 理解状态提升
   - 使用 Context API（可选）

3. **优化和调试**
   - 性能优化
   - 调试技巧
   - 代码规范

---

## 🔍 调试技巧

### 1. 使用浏览器开发者工具

**打开方式：**
- Windows/Linux：按 `F12` 或 `Ctrl + Shift + I`
- Mac：按 `Cmd + Option + I`

**常用功能：**
- **Console（控制台）**：查看错误信息和日志
- **Elements（元素）**：查看 DOM 结构
- **Network（网络）**：查看网络请求

### 2. 使用 console.log 调试

```jsx
function Component() {
  const [count, setCount] = useState(0)

  console.log('组件渲染，count 值为：', count)

  const handleClick = () => {
    console.log('按钮被点击')
    setCount(count + 1)
  }

  return <button onClick={handleClick}>点击</button>
}
```

### 3. React Developer Tools

**安装：**
- Chrome/Edge：在 Chrome 网上应用店搜索 "React Developer Tools"
- Firefox：在 Firefox 附加组件中搜索

**使用：**
- 安装后，浏览器开发者工具中会多出 "Components" 和 "Profiler" 标签
- 可以查看组件树、Props、State 等信息

---

## 🎨 样式设计说明

### 设计理念

- **移动端优先**：先设计移动端，再适配桌面端
- **最小宽度 390px**：确保在小屏设备上正常显示
- **禁止横向滚动**：内容自适应换行

### 颜色方案

```css
/* 主背景色 */
background-color: #d5dc71;

/* 导航栏 */
background-color: #2c3e50;

/* 主题色 */
color: #3498db;
```

### 布局特点

- **Flexbox**：用于一维布局（横向或纵向）
- **Grid**：用于二维布局（网格）
- **响应式**：使用媒体查询适配不同屏幕

---

## 📝 开发规范

### 代码风格

1. **使用 ESLint**
   - 运行 `npm run lint` 检查代码
   - 修复所有警告和错误

2. **组件命名**
   - 使用 PascalCase：`ProductCard.jsx`
   - 组件名与文件名一致

3. **函数命名**
   - 使用 camelCase：`handleClick`
   - 事件处理函数以 `handle` 开头

### 文件组织

```
ComponentName/
├── index.jsx      # 组件主文件
└── ComponentName.css  # 组件样式
```

### 组件结构模板

```jsx
// 1. 导入依赖
import { useState } from 'react'
import './Component.css'

// 2. 组件定义
function Component() {
  // 3. Hooks（状态、副作用等）
  const [state, setState] = useState(initialValue)

  // 4. 事件处理函数
  const handleClick = () => {
    // 处理逻辑
  }

  // 5. 渲染
  return (
    <div className="component">
      {/* JSX 内容 */}
    </div>
  )
}

// 6. 导出组件
export default Component
```

---

## 🚧 待实现功能

以下功能可以作为学习练习：

- [ ] 商品详情页
- [ ] 购物车功能
- [ ] 商品搜索
- [ ] 用户注册
- [ ] 商品筛选和排序
- [ ] 图片懒加载
- [ ] 加载状态提示
- [ ] 错误处理

---

## 📖 推荐学习资源

### 官方文档

- [React 官方文档](https://react.dev/)
- [React Router 文档](https://reactrouter.com/)
- [Vite 文档](https://vite.dev/)

### 中文教程

- [React 中文文档](https://zh-hans.react.dev/)
- [菜鸟教程 - React](https://www.runoob.com/react/react-tutorial.html)

### 视频教程

- B站搜索 "React 教程"
- 推荐：尚硅谷、coderwhy 等

---

## 🤝 贡献指南

这是一个学习项目，欢迎：

1. **提出问题**：发现 Bug 或有疑问，欢迎提 Issue
2. **改进建议**：有任何改进建议，欢迎讨论
3. **代码贡献**：提交 Pull Request（需要先 Fork 项目）

---

## 📄 许可证

本项目仅用于学习目的。

---

## 💡 学习提示

1. **多动手**：不要只看代码，要自己写一遍
2. **多调试**：遇到问题先自己调试，再看答案
3. **多思考**：理解为什么这样写，而不是死记硬背
4. **多实践**：尝试修改代码，看看会发生什么
5. **多总结**：学完一个知识点后，用自己的话总结

---

## 🎯 下一步

完成本项目学习后，可以尝试：

1. **添加新功能**：实现购物车、搜索等功能
2. **优化代码**：重构组件，提高代码质量
3. **学习新技术**：TypeScript、状态管理库（Redux、Zustand）
4. **构建真实项目**：使用学到的知识构建自己的项目

---

**祝你学习愉快！如有问题，欢迎提问。** 🚀
