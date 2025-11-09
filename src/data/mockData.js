// 模拟商品数据
export const products = [
    {
      id: 1,
      name: 'iPhone 15 Pro',
      price: 7999,
      image: 'https://via.placeholder.com/300x300?text=iPhone',
      category: '手机',
      description: '最新款iPhone，性能强劲'
    },
    {
      id: 2,
      name: 'MacBook Pro',
      price: 12999,
      image: 'https://via.placeholder.com/300x300?text=MacBook',
      category: '电脑',
      description: '专业级笔记本电脑'
    },
    {
      id: 3,
      name: 'AirPods Pro',
      price: 1899,
      image: 'https://via.placeholder.com/300x300?text=AirPods',
      category: '耳机',
      description: '降噪无线耳机'
    },
    {
      id: 4,
      name: 'iPad Air',
      price: 4399,
      image: 'https://via.placeholder.com/300x300?text=iPad',
      category: '平板',
      description: '轻薄便携平板电脑'
    },
    {
      id: 5,
      name: 'Apple Watch',
      price: 2999,
      image: 'https://via.placeholder.com/300x300?text=Watch',
      category: '手表',
      description: '智能健康手表'
    },
    {
      id: 6,
      name: 'Magic Keyboard',
      price: 799,
      image: 'https://via.placeholder.com/300x300?text=Keyboard',
      category: '配件',
      description: '无线键盘'
    }
  ]
  
  // 分类数据
  export const categories = [
    { id: 1, name: '手机', icon: '📱' },
    { id: 2, name: '电脑', icon: '💻' },
    { id: 3, name: '耳机', icon: '🎧' },
    { id: 4, name: '平板', icon: '📱' },
    { id: 5, name: '手表', icon: '⌚' },
    { id: 6, name: '配件', icon: '🔌' }
  ]
  
  // 根据分类ID获取商品
  export const getProductsByCategory = (categoryId) => {
    const categoryMap = {
      1: '手机',
      2: '电脑',
      3: '耳机',
      4: '平板',
      5: '手表',
      6: '配件'
    }
    const categoryName = categoryMap[categoryId]
    return products.filter(product => product.category === categoryName)
  }