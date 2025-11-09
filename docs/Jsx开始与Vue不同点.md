# JSX/React 与 Vue 的 200 个不同点

> 本文档从 Vue 开发者的角度，详细对比 JSX/React 与 Vue 的差异，帮助你快速从 Vue 迁移到 React。

---

## 目录

1. [基础语法差异](#1-基础语法差异)
2. [组件定义](#2-组件定义)
3. [数据绑定](#3-数据绑定)
4. [事件处理](#4-事件处理)
5. [条件渲染](#5-条件渲染)
6. [列表渲染](#6-列表渲染)
7. [组件通信](#7-组件通信)
8. [生命周期与 Hooks](#8-生命周期与-hooks)
9. [样式处理](#9-样式处理)
10. [指令对比](#10-指令对比)
11. [表单处理](#11-表单处理)
12. [性能优化](#12-性能优化)
13. [路由](#13-路由)
14. [状态管理](#14-状态管理)
15. [其他重要差异](#15-其他重要差异)

---

## 1. 基础语法差异

### 1.1 模板语法

**Vue:**
```vue
<template>
  <div>{{ message }}</div>
</template>
```

**React:**
```jsx
<div>{message}</div>
```

**差异：** React 使用单花括号 `{}`，Vue 使用双花括号 `{{}}`

---

### 1.2 属性绑定

**Vue:**
```vue
<img :src="imageSrc" :alt="imageAlt" />
```

**React:**
```jsx
<img src={imageSrc} alt={imageAlt} />
```

**差异：** React 不需要 `:` 前缀，直接使用 `{}`

---

### 1.3 类名绑定

**Vue:**
```vue
<div :class="{ active: isActive }"></div>
<div :class="['foo', { bar: isBar }]"></div>
```

**React:**
```jsx
<div className={isActive ? 'active' : ''}></div>
<div className={`foo ${isBar ? 'bar' : ''}`}></div>
// 或使用库
<div className={classNames('foo', { bar: isBar })}></div>
```

**差异：** React 使用 `className` 而不是 `class`，需要手动处理类名逻辑

---

### 1.4 内联样式

**Vue:**
```vue
<div :style="{ color: textColor, fontSize: '14px' }"></div>
```

**React:**
```jsx
<div style={{ color: textColor, fontSize: '14px' }}></div>
```

**差异：** React 样式属性必须是驼峰命名（fontSize），且必须是对象

---

### 1.5 注释

**Vue:**
```vue
<!-- 这是注释 -->
```

**React:**
```jsx
{/* 这是注释 */}
```

**差异：** React 注释必须包裹在 `{/* */}` 中

---

### 1.6 原始 HTML

**Vue:**
```vue
<div v-html="rawHtml"></div>
```

**React:**
```jsx
<div dangerouslySetInnerHTML={{ __html: rawHtml }}></div>
```

**差异：** React 使用 `dangerouslySetInnerHTML`，名称暗示了安全风险

---

### 1.7 布尔属性

**Vue:**
```vue
<button :disabled="isDisabled">按钮</button>
```

**React:**
```jsx
<button disabled={isDisabled}>按钮</button>
```

**差异：** React 布尔属性直接使用 `{}`，不需要 `:`

---

### 1.8 多个根元素

**Vue 3:**
```vue
<template>
  <div>元素1</div>
  <div>元素2</div>
</template>
```

**React:**
```jsx
<>
  <div>元素1</div>
  <div>元素2</div>
</>
// 或
<React.Fragment>
  <div>元素1</div>
  <div>元素2</div>
</React.Fragment>
```

**差异：** React 需要 Fragment 包裹多个根元素（Vue 3 已支持多根）

---

### 1.9 自闭合标签

**Vue:**
```vue
<img src="..." />
<input type="text" />
```

**React:**
```jsx
<img src="..." />
<input type="text" />
```

**差异：** 两者都要求自闭合标签必须有 `/`

---

### 1.10 表达式语法

**Vue:**
```vue
<div>{{ count + 1 }}</div>
<div>{{ message.split('').reverse().join('') }}</div>
```

**React:**
```jsx
<div>{count + 1}</div>
<div>{message.split('').reverse().join('')}</div>
```

**差异：** React 使用单花括号，语法更简洁

---

## 2. 组件定义

### 2.1 单文件组件结构

**Vue:**
```vue
<template>
  <div>{{ message }}</div>
</template>
<script>
export default {
  data() {
    return { message: 'Hello' }
  }
}
</script>
<style scoped>
div { color: red; }
</style>
```

**React:**
```jsx
import './Component.css';

function Component() {
  const [message, setMessage] = useState('Hello');
  return <div>{message}</div>;
}

export default Component;
```

**差异：** React 没有单文件组件，需要分离文件

---

### 2.2 函数组件（推荐）

**Vue:**
```vue
<script setup>
defineProps(['title'])
</script>
```

**React:**
```jsx
function Component({ title }) {
  return <div>{title}</div>;
}
```

**差异：** React 函数组件是标准写法，Vue 3 也有类似语法

---

### 2.3 类组件

**Vue:**
```vue
<script>
export default {
  name: 'MyComponent',
  data() { return {} },
  methods: {},
  mounted() {}
}
</script>
```

**React:**
```jsx
class MyComponent extends React.Component {
  constructor(props) {
    super(props);
    this.state = {};
  }
  render() {
    return <div></div>;
  }
}
```

**差异：** React 类组件需要继承和 render 方法

---

### 2.4 组件命名

**Vue:**
```vue
<!-- 文件名：MyComponent.vue -->
<script>
export default {
  name: 'MyComponent' // 可选
}
</script>
```

**React:**
```jsx
// 文件名：MyComponent.jsx
function MyComponent() { // 必须大写开头
  return <div></div>;
}
```

**差异：** React 组件名必须大写开头

---

### 2.5 Props 定义

**Vue:**
```vue
<script>
export default {
  props: {
    title: String,
    count: { type: Number, default: 0 }
  }
}
</script>
```

**React:**
```jsx
import PropTypes from 'prop-types';

function Component({ title, count = 0 }) {
  return <div>{title} - {count}</div>;
}

Component.propTypes = {
  title: PropTypes.string.isRequired,
  count: PropTypes.number
};
```

**差异：** React 需要单独定义 PropTypes（或使用 TypeScript）

---

### 2.6 默认 Props

**Vue:**
```vue
props: {
  name: { type: String, default: 'Guest' }
}
```

**React:**
```jsx
function Component({ name = 'Guest' }) {
  return <div>{name}</div>;
}
```

**差异：** React 使用 ES6 默认参数

---

### 2.7 组件注册

**Vue:**
```vue
<script>
import Child from './Child.vue';
export default {
  components: { Child }
}
</script>
```

**React:**
```jsx
import Child from './Child';

function Parent() {
  return <Child />;
}
```

**差异：** React 不需要显式注册，导入即可使用

---

### 2.8 动态组件

**Vue:**
```vue
<component :is="currentComponent" />
```

**React:**
```jsx
const components = { A: ComponentA, B: ComponentB };
const CurrentComponent = components[current];
return <CurrentComponent />;
```

**差异：** React 需要将组件存储在变量中

---

### 2.9 异步组件

**Vue:**
```vue
const AsyncComponent = defineAsyncComponent(() => import('./Component.vue'));
```

**React:**
```jsx
const AsyncComponent = React.lazy(() => import('./Component'));
// 需要配合 Suspense
<Suspense fallback={<div>Loading...</div>}>
  <AsyncComponent />
</Suspense>
```

**差异：** React 需要 Suspense 包裹

---

### 2.10 组件引用

**Vue:**
```vue
<template>
  <input ref="inputRef" />
</template>
<script>
export default {
  mounted() {
    this.$refs.inputRef.focus();
  }
}
</script>
```

**React:**
```jsx
function Component() {
  const inputRef = useRef(null);
  useEffect(() => {
    inputRef.current?.focus();
  }, []);
  return <input ref={inputRef} />;
}
```

**差异：** React 使用 `useRef` Hook

---

## 3. 数据绑定

### 3.1 响应式数据

**Vue:**
```vue
<script>
export default {
  data() {
    return {
      count: 0,
      message: 'Hello'
    };
  }
}
</script>
```

**React:**
```jsx
function Component() {
  const [count, setCount] = useState(0);
  const [message, setMessage] = useState('Hello');
  return <div>{count} - {message}</div>;
}
```

**差异：** React 使用 `useState` Hook，需要解构获取值和设置函数

---

### 3.2 双向绑定

**Vue:**
```vue
<input v-model="text" />
```

**React:**
```jsx
const [text, setText] = useState('');
<input value={text} onChange={(e) => setText(e.target.value)} />
```

**差异：** React 需要手动实现双向绑定

---

### 3.3 计算属性

**Vue:**
```vue
<script>
export default {
  computed: {
    doubleCount() {
      return this.count * 2;
    }
  }
}
</script>
```

**React:**
```jsx
const doubleCount = useMemo(() => count * 2, [count]);
```

**差异：** React 使用 `useMemo` Hook

---

### 3.4 监听器

**Vue:**
```vue
<script>
export default {
  watch: {
    count(newVal, oldVal) {
      console.log(newVal, oldVal);
    }
  }
}
</script>
```

**React:**
```jsx
useEffect(() => {
  console.log(count);
}, [count]);
```

**差异：** React 使用 `useEffect` 监听变化

---

### 3.5 深度监听

**Vue:**
```vue
watch: {
  obj: {
    handler(newVal) {},
    deep: true
  }
}
```

**React:**
```jsx
useEffect(() => {
  // 需要手动比较或使用库
}, [JSON.stringify(obj)]); // 不推荐，仅示例
```

**差异：** React 需要手动处理深度监听

---

### 3.6 立即执行监听

**Vue:**
```vue
watch: {
  count: {
    handler() {},
    immediate: true
  }
}
```

**React:**
```jsx
useEffect(() => {
  // 立即执行
}, [count]); // 首次渲染也会执行
```

**差异：** React 的 `useEffect` 默认首次渲染执行

---

### 3.7 对象响应式

**Vue:**
```vue
data() {
  return {
    user: { name: 'John', age: 30 }
  };
}
// 直接修改即可响应
this.user.name = 'Jane';
```

**React:**
```jsx
const [user, setUser] = useState({ name: 'John', age: 30 });
// 需要创建新对象
setUser({ ...user, name: 'Jane' });
```

**差异：** React 状态不可变，需要创建新对象

---

### 3.8 数组响应式

**Vue:**
```vue
this.items.push(newItem);
this.items[0] = newValue;
```

**React:**
```jsx
setItems([...items, newItem]);
setItems(items.map((item, i) => i === 0 ? newValue : item));
```

**差异：** React 需要创建新数组

---

### 3.9 嵌套对象更新

**Vue:**
```vue
this.user.profile.email = 'new@email.com';
```

**React:**
```jsx
setUser({
  ...user,
  profile: {
    ...user.profile,
    email: 'new@email.com'
  }
});
```

**差异：** React 需要展开所有层级

---

### 3.10 多个状态更新

**Vue:**
```vue
this.count = 1;
this.name = 'John';
// 自动批量更新
```

**React:**
```jsx
setCount(1);
setName('John');
// React 18+ 自动批量更新
```

**差异：** React 18+ 已支持自动批量更新

---

## 4. 事件处理

### 4.1 事件绑定

**Vue:**
```vue
<button @click="handleClick">点击</button>
```

**React:**
```jsx
<button onClick={handleClick}>点击</button>
```

**差异：** React 使用 `onClick`（驼峰），Vue 使用 `@click`

---

### 4.2 事件传参

**Vue:**
```vue
<button @click="handleClick(id, $event)">点击</button>
```

**React:**
```jsx
<button onClick={(e) => handleClick(id, e)}>点击</button>
```

**差异：** React 需要箭头函数或 bind

---

### 4.3 事件修饰符

**Vue:**
```vue
<button @click.stop.prevent="handleClick">点击</button>
<form @submit.prevent="handleSubmit"></form>
```

**React:**
```jsx
<button onClick={(e) => { e.stopPropagation(); e.preventDefault(); handleClick(); }}>
  点击
</button>
<form onSubmit={(e) => { e.preventDefault(); handleSubmit(); }}></form>
```

**差异：** React 需要手动调用事件方法

---

### 4.4 按键修饰符

**Vue:**
```vue
<input @keyup.enter="submit" />
<input @keyup.esc="cancel" />
```

**React:**
```jsx
<input onKeyUp={(e) => e.key === 'Enter' && submit()} />
<input onKeyUp={(e) => e.key === 'Escape' && cancel()} />
```

**差异：** React 需要手动判断按键

---

### 4.5 鼠标修饰符

**Vue:**
```vue
<button @click.left="leftClick">左键</button>
<button @click.right.prevent="rightClick">右键</button>
```

**React:**
```jsx
<button onClick={leftClick}>左键</button>
<button onContextMenu={(e) => { e.preventDefault(); rightClick(); }}>
  右键
</button>
```

**差异：** React 右键使用 `onContextMenu`

---

### 4.6 事件对象

**Vue:**
```vue
<button @click="handleClick($event)">点击</button>
```

**React:**
```jsx
<button onClick={handleClick}>点击</button>
// handleClick 自动接收 event
function handleClick(e) {
  e.preventDefault();
}
```

**差异：** React 事件对象自动传递

---

### 4.7 原生事件

**Vue:**
```vue
<button @click.native="handleClick">点击</button>
```

**React:**
```jsx
<button onClick={handleClick}>点击</button>
// React 所有事件都是原生事件
```

**差异：** React 不需要 `.native` 修饰符

---

### 4.8 事件委托

**Vue:**
```vue
<!-- Vue 自动使用事件委托 -->
<div @click="handleClick">
  <button>按钮</button>
</div>
```

**React:**
```jsx
// React 也自动使用事件委托（合成事件）
<div onClick={handleClick}>
  <button>按钮</button>
</div>
```

**差异：** 两者都使用事件委托

---

### 4.9 自定义事件

**Vue:**
```vue
<!-- 子组件 -->
<button @click="$emit('custom-event', data)">触发</button>

<!-- 父组件 -->
<Child @custom-event="handleCustom" />
```

**React:**
```jsx
// 子组件
<button onClick={() => onCustom(data)}>触发</button>

// 父组件
<Child onCustom={handleCustom} />
```

**差异：** React 通过 props 传递函数

---

### 4.10 事件命名

**Vue:**
```vue
<!-- kebab-case -->
<Child @my-event="handle" />
```

**React:**
```jsx
// camelCase
<Child onMyEvent={handle} />
```

**差异：** React 事件名必须是 camelCase

---

## 5. 条件渲染

### 5.1 v-if 对比

**Vue:**
```vue
<div v-if="isVisible">显示</div>
```

**React:**
```jsx
{isVisible && <div>显示</div>}
```

**差异：** React 使用 `&&` 运算符

---

### 5.2 v-else

**Vue:**
```vue
<div v-if="isVisible">显示</div>
<div v-else>隐藏</div>
```

**React:**
```jsx
{isVisible ? <div>显示</div> : <div>隐藏</div>}
```

**差异：** React 使用三元运算符

---

### 5.3 v-else-if

**Vue:**
```vue
<div v-if="type === 'A'">A</div>
<div v-else-if="type === 'B'">B</div>
<div v-else>C</div>
```

**React:**
```jsx
{type === 'A' ? <div>A</div> 
 : type === 'B' ? <div>B</div> 
 : <div>C</div>}
```

**差异：** React 使用嵌套三元运算符

---

### 5.4 v-show

**Vue:**
```vue
<div v-show="isVisible">显示/隐藏</div>
```

**React:**
```jsx
<div style={{ display: isVisible ? 'block' : 'none' }}>显示/隐藏</div>
```

**差异：** React 需要手动控制 display

---

### 5.5 条件渲染组件

**Vue:**
```vue
<ComponentA v-if="type === 'A'" />
<ComponentB v-else />
```

**React:**
```jsx
{type === 'A' ? <ComponentA /> : <ComponentB />}
```

**差异：** React 使用三元运算符

---

### 5.6 多条件判断

**Vue:**
```vue
<div v-if="a && b && c">显示</div>
```

**React:**
```jsx
{a && b && c && <div>显示</div>}
```

**差异：** 两者都支持逻辑运算符

---

### 5.7 条件渲染优化

**Vue:**
```vue
<!-- v-if 会销毁/创建元素 -->
<div v-if="show">内容</div>
```

**React:**
```jsx
// && 也会条件渲染
{show && <div>内容</div>}
```

**差异：** React 的 `&&` 类似 Vue 的 `v-if`

---

### 5.8 早期返回

**Vue:**
```vue
<template>
  <div v-if="!isLoading">
    <!-- 内容 -->
  </div>
</template>
```

**React:**
```jsx
if (!isLoading) return null;
return <div>内容</div>;
```

**差异：** React 可以在函数中早期返回

---

### 5.9 条件类名

**Vue:**
```vue
<div :class="{ active: isActive }"></div>
```

**React:**
```jsx
<div className={isActive ? 'active' : ''}></div>
```

**差异：** React 需要手动处理

---

### 5.10 条件属性

**Vue:**
```vue
<input :disabled="!isEnabled" />
```

**React:**
```jsx
<input disabled={!isEnabled} />
```

**差异：** React 直接使用表达式

---

## 6. 列表渲染

### 6.1 v-for 基础

**Vue:**
```vue
<div v-for="item in items" :key="item.id">
  {{ item.name }}
</div>
```

**React:**
```jsx
{items.map(item => (
  <div key={item.id}>{item.name}</div>
))}
```

**差异：** React 使用 `map` 方法

---

### 6.2 索引

**Vue:**
```vue
<div v-for="(item, index) in items" :key="index">
  {{ index }} - {{ item }}
</div>
```

**React:**
```jsx
{items.map((item, index) => (
  <div key={index}>{index} - {item}</div>
))}
```

**差异：** React `map` 第二个参数是索引

---

### 6.3 对象遍历

**Vue:**
```vue
<div v-for="(value, key) in obj" :key="key">
  {{ key }}: {{ value }}
</div>
```

**React:**
```jsx
{Object.entries(obj).map(([key, value]) => (
  <div key={key}>{key}: {value}</div>
))}
```

**差异：** React 需要使用 `Object.entries`

---

### 6.4 数字遍历

**Vue:**
```vue
<div v-for="n in 10" :key="n">{{ n }}</div>
```

**React:**
```jsx
{Array.from({ length: 10 }, (_, i) => i + 1).map(n => (
  <div key={n}>{n}</div>
))}
```

**差异：** React 需要创建数组

---

### 6.5 嵌套循环

**Vue:**
```vue
<div v-for="group in groups" :key="group.id">
  <div v-for="item in group.items" :key="item.id">
    {{ item.name }}
  </div>
</div>
```

**React:**
```jsx
{groups.map(group => (
  <div key={group.id}>
    {group.items.map(item => (
      <div key={item.id}>{item.name}</div>
    ))}
  </div>
))}
```

**差异：** React 嵌套使用多个 `map`

---

### 6.6 Key 的重要性

**Vue:**
```vue
<!-- key 用于优化列表更新 -->
<div v-for="item in items" :key="item.id"></div>
```

**React:**
```jsx
{/* key 用于优化列表更新，必须提供 */}
{items.map(item => (
  <div key={item.id}></div>
))}
```

**差异：** React 的 key 是必需的（会警告）

---

### 6.7 列表过滤

**Vue:**
```vue
<div v-for="item in filteredItems" :key="item.id">
  {{ item.name }}
</div>
```

**React:**
```jsx
{items.filter(item => item.visible).map(item => (
  <div key={item.id}>{item.name}</div>
))}
```

**差异：** React 可以链式调用 `filter` 和 `map`

---

### 6.8 列表排序

**Vue:**
```vue
<div v-for="item in sortedItems" :key="item.id">
  {{ item.name }}
</div>
```

**React:**
```jsx
{[...items].sort((a, b) => a.name.localeCompare(b.name)).map(item => (
  <div key={item.id}>{item.name}</div>
))}
```

**差异：** React 需要先复制数组再排序

---

### 6.9 空列表处理

**Vue:**
```vue
<div v-for="item in items" :key="item.id">{{ item }}</div>
<div v-if="items.length === 0">暂无数据</div>
```

**React:**
```jsx
{items.length === 0 ? (
  <div>暂无数据</div>
) : (
  items.map(item => <div key={item.id}>{item}</div>)
)}
```

**差异：** React 使用三元运算符处理空列表

---

### 6.10 列表更新

**Vue:**
```vue
this.items.push(newItem);
this.items.splice(index, 1);
```

**React:**
```jsx
setItems([...items, newItem]);
setItems(items.filter((_, i) => i !== index));
```

**差异：** React 需要创建新数组

---

## 7. 组件通信

### 7.1 父传子（Props）

**Vue:**
```vue
<!-- 父组件 -->
<Child :title="title" :count="count" />

<!-- 子组件 -->
<script>
export default {
  props: ['title', 'count']
}
</script>
```

**React:**
```jsx
// 父组件
<Child title={title} count={count} />

// 子组件
function Child({ title, count }) {
  return <div>{title} - {count}</div>;
}
```

**差异：** React 直接通过函数参数接收 props

---

### 7.2 子传父（事件）

**Vue:**
```vue
<!-- 子组件 -->
<button @click="$emit('update', data)">发送</button>

<!-- 父组件 -->
<Child @update="handleUpdate" />
```

**React:**
```jsx
// 子组件
<button onClick={() => onUpdate(data)}>发送</button>

// 父组件
<Child onUpdate={handleUpdate} />
```

**差异：** React 通过 props 传递回调函数

---

### 7.3 兄弟组件通信

**Vue:**
```vue
<!-- 使用事件总线或 Vuex -->
// EventBus
EventBus.$emit('event', data);
EventBus.$on('event', handler);
```

**React:**
```jsx
// 提升状态到父组件，或使用 Context/状态管理
const [sharedState, setSharedState] = useState();
```

**差异：** React 通常提升状态或使用 Context

---

### 7.4 跨级组件通信

**Vue:**
```vue
<!-- provide/inject -->
// 祖先
provide() {
  return { theme: 'dark' };
}

// 后代
inject: ['theme']
```

**React:**
```jsx
// Context
const ThemeContext = createContext();
// 提供者
<ThemeContext.Provider value={theme}>
  <Child />
</ThemeContext.Provider>
// 消费者
const theme = useContext(ThemeContext);
```

**差异：** React 使用 Context API

---

### 7.5 插槽（Slots）

**Vue:**
```vue
<!-- 父组件 -->
<Child>
  <template #header>头部</template>
  <template #default>内容</template>
  <template #footer>底部</template>
</Child>

<!-- 子组件 -->
<slot name="header"></slot>
<slot></slot>
<slot name="footer"></slot>
```

**React:**
```jsx
// 父组件
<Child header={<div>头部</div>} footer={<div>底部</div>}>
  内容
</Child>

// 子组件
function Child({ header, children, footer }) {
  return (
    <>
      {header}
      {children}
      {footer}
    </>
  );
}
```

**差异：** React 通过 props 传递 JSX

---

### 7.6 作用域插槽

**Vue:**
```vue
<!-- 父组件 -->
<Child>
  <template #item="{ item }">
    {{ item.name }}
  </template>
</Child>

<!-- 子组件 -->
<slot name="item" :item="item"></slot>
```

**React:**
```jsx
// 父组件
<Child item={item => <div>{item.name}</div>} />

// 子组件
function Child({ item }) {
  return <div>{item(itemData)}</div>;
}
```

**差异：** React 通过 props 传递渲染函数

---

### 7.7 Props 验证

**Vue:**
```vue
props: {
  title: {
    type: String,
    required: true,
    validator(value) {
      return value.length > 0;
    }
  }
}
```

**React:**
```jsx
import PropTypes from 'prop-types';

Component.propTypes = {
  title: PropTypes.string.isRequired
};
```

**差异：** React 使用 PropTypes 库（或 TypeScript）

---

### 7.8 Props 默认值

**Vue:**
```vue
props: {
  count: { type: Number, default: 0 }
}
```

**React:**
```jsx
function Component({ count = 0 }) {
  return <div>{count}</div>;
}
```

**差异：** React 使用 ES6 默认参数

---

### 7.9 非 Props 属性

**Vue:**
```vue
<!-- $attrs 包含非 props 属性 -->
<div v-bind="$attrs"></div>
```

**React:**
```jsx
// 需要手动传递
function Component({ className, ...rest }) {
  return <div className={className} {...rest}></div>;
}
```

**差异：** React 使用展开运算符

---

### 7.10 组件引用

**Vue:**
```vue
<Child ref="childRef" />
// this.$refs.childRef.method();
```

**React:**
```jsx
const childRef = useRef(null);
<Child ref={childRef} />
// childRef.current.method();
```

**差异：** React 使用 `useRef` 和 `forwardRef`

---

## 8. 生命周期与 Hooks

### 8.1 组件挂载

**Vue:**
```vue
mounted() {
  console.log('组件已挂载');
}
```

**React:**
```jsx
useEffect(() => {
  console.log('组件已挂载');
}, []); // 空依赖数组
```

**差异：** React 使用 `useEffect` 模拟生命周期

---

### 8.2 组件更新

**Vue:**
```vue
updated() {
  console.log('组件已更新');
}
```

**React:**
```jsx
useEffect(() => {
  console.log('组件已更新');
}); // 无依赖数组
```

**差异：** React 无依赖数组时每次渲染都执行

---

### 8.3 组件卸载

**Vue:**
```vue
beforeUnmount() {
  console.log('组件即将卸载');
}
```

**React:**
```jsx
useEffect(() => {
  return () => {
    console.log('组件即将卸载');
  };
}, []);
```

**差异：** React 返回清理函数

---

### 8.4 数据变化监听

**Vue:**
```vue
watch: {
  count(newVal, oldVal) {
    console.log(newVal, oldVal);
  }
}
```

**React:**
```jsx
useEffect(() => {
  console.log(count);
}, [count]);
```

**差异：** React 使用依赖数组

---

### 8.5 初始化数据

**Vue:**
```vue
created() {
  this.fetchData();
}
```

**React:**
```jsx
useEffect(() => {
  fetchData();
}, []);
```

**差异：** React 在 `useEffect` 中初始化

---

### 8.6 清理副作用

**Vue:**
```vue
mounted() {
  this.timer = setInterval(() => {}, 1000);
},
beforeUnmount() {
  clearInterval(this.timer);
}
```

**React:**
```jsx
useEffect(() => {
  const timer = setInterval(() => {}, 1000);
  return () => clearInterval(timer);
}, []);
```

**差异：** React 在 `useEffect` 返回函数中清理

---

### 8.7 多个生命周期

**Vue:**
```vue
created() {},
mounted() {},
updated() {},
beforeUnmount() {}
```

**React:**
```jsx
// 所有逻辑都在 useEffect 中
useEffect(() => {
  // mounted
  return () => {
    // unmount
  };
}, [deps]); // updated when deps change
```

**差异：** React 统一使用 `useEffect`

---

### 8.8 计算属性

**Vue:**
```vue
computed: {
  doubleCount() {
    return this.count * 2;
  }
}
```

**React:**
```jsx
const doubleCount = useMemo(() => count * 2, [count]);
```

**差异：** React 使用 `useMemo`

---

### 8.9 方法缓存

**Vue:**
```vue
methods: {
  handleClick() {
    // 自动缓存
  }
}
```

**React:**
```jsx
const handleClick = useCallback(() => {
  // 需要手动缓存
}, [deps]);
```

**差异：** React 需要 `useCallback` 缓存函数

---

### 8.10 获取 DOM

**Vue:**
```vue
mounted() {
  this.$refs.input.focus();
}
```

**React:**
```jsx
const inputRef = useRef(null);
useEffect(() => {
  inputRef.current?.focus();
}, []);
```

**差异：** React 使用 `useRef` 和 `useEffect`

---

## 9. 样式处理

### 9.1 作用域样式

**Vue:**
```vue
<style scoped>
.button { color: red; }
</style>
```

**React:**
```jsx
// CSS Modules
import styles from './Button.module.css';
<button className={styles.button}>按钮</button>
```

**差异：** React 使用 CSS Modules

---

### 9.2 全局样式

**Vue:**
```vue
<style>
.global { color: blue; }
</style>
```

**React:**
```jsx
import './global.css';
```

**差异：** React 需要单独导入

---

### 9.3 内联样式

**Vue:**
```vue
<div :style="{ color: textColor, fontSize: '14px' }"></div>
```

**React:**
```jsx
<div style={{ color: textColor, fontSize: '14px' }}></div>
```

**差异：** React 样式属性驼峰命名

---

### 9.4 动态类名

**Vue:**
```vue
<div :class="{ active: isActive, disabled: isDisabled }"></div>
```

**React:**
```jsx
<div className={`base ${isActive ? 'active' : ''} ${isDisabled ? 'disabled' : ''}`}></div>
// 或使用库
import classNames from 'classnames';
<div className={classNames('base', { active: isActive, disabled: isDisabled })}></div>
```

**差异：** React 需要手动处理或使用库

---

### 9.5 CSS-in-JS

**Vue:**
```vue
<!-- 需要安装插件 -->
```

**React:**
```jsx
// styled-components
const Button = styled.button`
  color: ${props => props.primary ? 'blue' : 'gray'};
`;
```

**差异：** React 有丰富的 CSS-in-JS 库

---

### 9.6 样式变量

**Vue:**
```vue
<div :style="{ '--color': themeColor }"></div>
```

**React:**
```jsx
<div style={{ '--color': themeColor } as React.CSSProperties}></div>
```

**差异：** React 需要类型断言

---

### 9.7 条件样式

**Vue:**
```vue
<div :class="isActive ? 'active' : 'inactive'"></div>
```

**React:**
```jsx
<div className={isActive ? 'active' : 'inactive'}></div>
```

**差异：** 两者都支持三元运算符

---

### 9.8 样式继承

**Vue:**
```vue
<!-- 子组件继承父组件样式 -->
```

**React:**
```jsx
// 通过 props 传递 className
function Child({ className }) {
  return <div className={className}>内容</div>;
}
```

**差异：** React 需要手动传递

---

### 9.9 动画样式

**Vue:**
```vue
<transition name="fade">
  <div v-if="show">内容</div>
</transition>
```

**React:**
```jsx
// 需要动画库，如 react-transition-group
import { CSSTransition } from 'react-transition-group';
<CSSTransition in={show} timeout={300} classNames="fade">
  <div>内容</div>
</CSSTransition>
```

**差异：** React 需要第三方库

---

### 9.10 主题切换

**Vue:**
```vue
<div :class="theme"></div>
```

**React:**
```jsx
// 使用 Context
const theme = useContext(ThemeContext);
<div className={theme}>内容</div>
```

**差异：** React 通常使用 Context

---

## 10. 指令对比

### 10.1 v-if vs 条件渲染

**Vue:**
```vue
<div v-if="show">显示</div>
```

**React:**
```jsx
{show && <div>显示</div>}
```

**差异：** React 使用逻辑运算符

---

### 10.2 v-show vs display

**Vue:**
```vue
<div v-show="show">显示/隐藏</div>
```

**React:**
```jsx
<div style={{ display: show ? 'block' : 'none' }}>显示/隐藏</div>
```

**差异：** React 手动控制 display

---

### 10.3 v-for vs map

**Vue:**
```vue
<div v-for="item in items" :key="item.id">{{ item }}</div>
```

**React:**
```jsx
{items.map(item => <div key={item.id}>{item}</div>)}
```

**差异：** React 使用数组方法

---

### 10.4 v-model vs 受控组件

**Vue:**
```vue
<input v-model="text" />
```

**React:**
```jsx
<input value={text} onChange={(e) => setText(e.target.value)} />
```

**差异：** React 需要手动实现双向绑定

---

### 10.5 v-bind vs props

**Vue:**
```vue
<img :src="imageSrc" />
```

**React:**
```jsx
<img src={imageSrc} />
```

**差异：** React 不需要 `:` 前缀

---

### 10.6 v-on vs 事件处理

**Vue:**
```vue
<button @click="handleClick">点击</button>
```

**React:**
```jsx
<button onClick={handleClick}>点击</button>
```

**差异：** React 使用 `on` 前缀

---

### 10.7 v-html vs dangerouslySetInnerHTML

**Vue:**
```vue
<div v-html="rawHtml"></div>
```

**React:**
```jsx
<div dangerouslySetInnerHTML={{ __html: rawHtml }}></div>
```

**差异：** React 名称更明确警告风险

---

### 10.8 v-text vs 文本插值

**Vue:**
```vue
<div v-text="message"></div>
```

**React:**
```jsx
<div>{message}</div>
```

**差异：** React 直接使用插值

---

### 10.9 v-once vs useMemo

**Vue:**
```vue
<div v-once>{{ expensiveValue }}</div>
```

**React:**
```jsx
const memoized = useMemo(() => expensiveValue, []);
<div>{memoized}</div>
```

**差异：** React 使用 `useMemo`

---

### 10.10 v-pre vs 无对应

**Vue:**
```vue
<div v-pre>{{ 不会被编译 }}</div>
```

**React:**
```jsx
// React 没有对应指令，需要转义或使用字符串
<div>{'{{ 不会被编译 }}'}</div>
```

**差异：** React 没有类似指令

---

## 11. 表单处理

### 11.1 文本输入

**Vue:**
```vue
<input v-model="text" />
```

**React:**
```jsx
const [text, setText] = useState('');
<input value={text} onChange={(e) => setText(e.target.value)} />
```

**差异：** React 需要手动处理

---

### 11.2 文本域

**Vue:**
```vue
<textarea v-model="content"></textarea>
```

**React:**
```jsx
const [content, setContent] = useState('');
<textarea value={content} onChange={(e) => setContent(e.target.value)} />
```

**差异：** React 同样需要手动处理

---

### 11.3 复选框

**Vue:**
```vue
<input type="checkbox" v-model="checked" />
```

**React:**
```jsx
const [checked, setChecked] = useState(false);
<input type="checkbox" checked={checked} onChange={(e) => setChecked(e.target.checked)} />
```

**差异：** React 使用 `checked` 属性

---

### 11.4 多选框

**Vue:**
```vue
<input type="checkbox" v-model="items" value="A" />
<input type="checkbox" v-model="items" value="B" />
```

**React:**
```jsx
const [items, setItems] = useState([]);
<input type="checkbox" checked={items.includes('A')} 
  onChange={(e) => {
    if (e.target.checked) {
      setItems([...items, 'A']);
    } else {
      setItems(items.filter(i => i !== 'A'));
    }
  }} />
```

**差异：** React 需要手动管理数组

---

### 11.5 单选框

**Vue:**
```vue
<input type="radio" v-model="selected" value="A" />
<input type="radio" v-model="selected" value="B" />
```

**React:**
```jsx
const [selected, setSelected] = useState('');
<input type="radio" checked={selected === 'A'} 
  onChange={(e) => setSelected(e.target.value)} value="A" />
```

**差异：** React 需要手动比较

---

### 11.6 下拉选择

**Vue:**
```vue
<select v-model="selected">
  <option value="A">选项A</option>
  <option value="B">选项B</option>
</select>
```

**React:**
```jsx
const [selected, setSelected] = useState('');
<select value={selected} onChange={(e) => setSelected(e.target.value)}>
  <option value="A">选项A</option>
  <option value="B">选项B</option>
</select>
```

**差异：** React 需要手动处理

---

### 11.7 表单提交

**Vue:**
```vue
<form @submit.prevent="handleSubmit">
  <input v-model="text" />
  <button type="submit">提交</button>
</form>
```

**React:**
```jsx
const handleSubmit = (e) => {
  e.preventDefault();
  // 处理提交
};
<form onSubmit={handleSubmit}>
  <input value={text} onChange={(e) => setText(e.target.value)} />
  <button type="submit">提交</button>
</form>
```

**差异：** React 需要手动阻止默认行为

---

### 11.8 表单验证

**Vue:**
```vue
<!-- 可以使用 Vuelidate 等库 -->
```

**React:**
```jsx
// 可以使用 React Hook Form 等库
const { register, handleSubmit, errors } = useForm();
```

**差异：** 两者都需要库支持

---

### 11.9 非受控组件

**Vue:**
```vue
<!-- Vue 主要使用 v-model（受控） -->
```

**React:**
```jsx
const inputRef = useRef(null);
<input ref={inputRef} defaultValue="初始值" />
// 通过 inputRef.current.value 获取值
```

**差异：** React 支持非受控组件

---

### 11.10 表单重置

**Vue:**
```vue
this.text = '';
this.checked = false;
```

**React:**
```jsx
setText('');
setChecked(false);
// 或使用表单 ref
formRef.current.reset();
```

**差异：** React 可以重置状态或使用 ref

---

## 12. 性能优化

### 12.1 组件缓存

**Vue:**
```vue
<keep-alive>
  <component :is="currentComponent" />
</keep-alive>
```

**React:**
```jsx
// 需要手动实现或使用库
const [cached, setCached] = useState(new Map());
```

**差异：** React 没有内置缓存组件

---

### 12.2 计算属性缓存

**Vue:**
```vue
computed: {
  expensiveValue() {
    return heavyCalculation();
  }
}
```

**React:**
```jsx
const expensiveValue = useMemo(() => heavyCalculation(), [deps]);
```

**差异：** React 使用 `useMemo`

---

### 12.3 方法缓存

**Vue:**
```vue
methods: {
  handleClick() {
    // 自动优化
  }
}
```

**React:**
```jsx
const handleClick = useCallback(() => {
  // 需要手动缓存
}, [deps]);
```

**差异：** React 需要 `useCallback`

---

### 12.4 组件优化

**Vue:**
```vue
export default {
  name: 'Component',
  // 自动优化
}
```

**React:**
```jsx
export default React.memo(Component);
```

**差异：** React 需要 `React.memo`

---

### 12.5 列表优化

**Vue:**
```vue
<div v-for="item in items" :key="item.id">
  {{ item.name }}
</div>
```

**React:**
```jsx
// 可以使用 react-window 等虚拟滚动库
{items.map(item => (
  <div key={item.id}>{item.name}</div>
))}
```

**差异：** React 需要第三方库实现虚拟滚动

---

### 12.6 懒加载

**Vue:**
```vue
const AsyncComponent = defineAsyncComponent(() => import('./Component.vue'));
```

**React:**
```jsx
const AsyncComponent = React.lazy(() => import('./Component'));
<Suspense fallback={<div>Loading...</div>}>
  <AsyncComponent />
</Suspense>
```

**差异：** React 需要 Suspense

---

### 12.7 防抖节流

**Vue:**
```vue
// 可以使用 lodash
import { debounce } from 'lodash';
methods: {
  handleInput: debounce(function() {}, 300)
}
```

**React:**
```jsx
import { debounce } from 'lodash';
const handleInput = useMemo(
  () => debounce(() => {}, 300),
  []
);
```

**差异：** React 需要在 `useMemo` 中使用

---

### 12.8 状态更新优化

**Vue:**
```vue
// 自动批量更新
this.count = 1;
this.name = 'John';
```

**React:**
```jsx
// React 18+ 自动批量更新
setCount(1);
setName('John');
```

**差异：** React 18+ 已支持自动批量

---

### 12.9 避免不必要的渲染

**Vue:**
```vue
// 自动优化
```

**React:**
```jsx
// 需要 React.memo 或 useMemo
const Memoized = React.memo(Child);
```

**差异：** React 需要手动优化

---

### 12.10 代码分割

**Vue:**
```vue
// 路由级别自动分割
```

**React:**
```jsx
// 需要 React.lazy 或动态 import
const Component = React.lazy(() => import('./Component'));
```

**差异：** React 需要手动实现

---

## 13. 路由

### 13.1 路由定义

**Vue:**
```vue
// Vue Router
const routes = [
  { path: '/', component: Home },
  { path: '/about', component: About }
];
```

**React:**
```jsx
// React Router
<Routes>
  <Route path="/" element={<Home />} />
  <Route path="/about" element={<About />} />
</Routes>
```

**差异：** React Router v6 使用 `element` 属性

---

### 13.2 路由跳转

**Vue:**
```vue
this.$router.push('/about');
this.$router.replace('/about');
```

**React:**
```jsx
const navigate = useNavigate();
navigate('/about');
navigate('/about', { replace: true });
```

**差异：** React 使用 `useNavigate` Hook

---

### 13.3 路由参数

**Vue:**
```vue
// 路由定义
{ path: '/user/:id', component: User }

// 获取参数
this.$route.params.id
```

**React:**
```jsx
// 路由定义
<Route path="/user/:id" element={<User />} />

// 获取参数
const { id } = useParams();
```

**差异：** React 使用 `useParams` Hook

---

### 13.4 查询参数

**Vue:**
```vue
this.$route.query.search
```

**React:**
```jsx
const [searchParams] = useSearchParams();
searchParams.get('search');
```

**差异：** React 使用 `useSearchParams` Hook

---

### 13.5 路由守卫

**Vue:**
```vue
router.beforeEach((to, from, next) => {
  if (needsAuth) {
    next('/login');
  } else {
    next();
  }
});
```

**React:**
```jsx
function ProtectedRoute({ children }) {
  const isAuth = useAuth();
  return isAuth ? children : <Navigate to="/login" />;
}
```

**差异：** React 使用组件实现守卫

---

### 13.6 嵌套路由

**Vue:**
```vue
{ path: '/user', component: User, children: [
  { path: 'profile', component: Profile }
]}
```

**React:**
```jsx
<Route path="/user" element={<User />}>
  <Route path="profile" element={<Profile />} />
</Route>
```

**差异：** React 使用嵌套 Route

---

### 13.7 路由视图

**Vue:**
```vue
<router-view />
```

**React:**
```jsx
<Outlet />
```

**差异：** React 使用 `Outlet`

---

### 13.8 激活链接

**Vue:**
```vue
<router-link to="/about" active-class="active">关于</router-link>
```

**React:**
```jsx
<NavLink to="/about" className={({ isActive }) => isActive ? 'active' : ''}>
  关于
</NavLink>
```

**差异：** React 使用 `NavLink` 和函数

---

### 13.9 编程式导航

**Vue:**
```vue
this.$router.push({ name: 'user', params: { id: 1 } });
```

**React:**
```jsx
navigate('/user/1');
// 或
navigate({ pathname: '/user', search: '?id=1' });
```

**差异：** React 使用路径字符串

---

### 13.10 路由模式

**Vue:**
```vue
const router = createRouter({
  history: createWebHistory(), // 或 createWebHashHistory()
});
```

**React:**
```jsx
<BrowserRouter> {/* 或 <HashRouter> */}
  <App />
</BrowserRouter>
```

**差异：** React 使用不同的 Router 组件

---

## 14. 状态管理

### 14.1 本地状态

**Vue:**
```vue
data() {
  return { count: 0 };
}
```

**React:**
```jsx
const [count, setCount] = useState(0);
```

**差异：** React 使用 `useState` Hook

---

### 14.2 全局状态（Vuex vs Redux）

**Vue:**
```vue
// Vuex
this.$store.state.count
this.$store.commit('increment');
```

**React:**
```jsx
// Redux
const count = useSelector(state => state.count);
const dispatch = useDispatch();
dispatch(increment());
```

**差异：** React 使用 Hooks API

---

### 14.3 状态模块化

**Vue:**
```vue
// Vuex modules
const store = new Vuex.Store({
  modules: { user, product }
});
```

**React:**
```jsx
// Redux slices
const store = configureStore({
  reducer: { user: userReducer, product: productReducer }
});
```

**差异：** React 使用 reducer 组合

---

### 14.4 异步操作

**Vue:**
```vue
// Vuex actions
actions: {
  async fetchData({ commit }) {
    const data = await api.getData();
    commit('setData', data);
  }
}
```

**React:**
```jsx
// Redux thunk
const fetchData = () => async (dispatch) => {
  const data = await api.getData();
  dispatch(setData(data));
};
```

**差异：** React 使用 thunk 或 saga

---

### 14.5 状态持久化

**Vue:**
```vue
// vuex-persistedstate
```

**React:**
```jsx
// redux-persist
```

**差异：** 两者都需要插件

---

### 14.6 Context API

**Vue:**
```vue
// provide/inject
provide() {
  return { theme: 'dark' };
}
```

**React:**
```jsx
const ThemeContext = createContext();
<ThemeContext.Provider value={theme}>
  <App />
</ThemeContext.Provider>
```

**差异：** React 的 Context 更灵活

---

### 14.7 状态提升

**Vue:**
```vue
<!-- 通过 props 和 events -->
```

**React:**
```jsx
// 同样通过 props 和回调
```

**差异：** 两者都支持状态提升

---

### 14.8 状态派生

**Vue:**
```vue
computed: {
  filteredItems() {
    return this.items.filter(i => i.visible);
  }
}
```

**React:**
```jsx
const filteredItems = useMemo(
  () => items.filter(i => i.visible),
  [items]
);
```

**差异：** React 使用 `useMemo`

---

### 14.9 状态同步

**Vue:**
```vue
watch: {
  count(newVal) {
    localStorage.setItem('count', newVal);
  }
}
```

**React:**
```jsx
useEffect(() => {
  localStorage.setItem('count', count);
}, [count]);
```

**差异：** React 使用 `useEffect`

---

### 14.10 状态重置

**Vue:**
```vue
this.$store.commit('reset');
```

**React:**
```jsx
dispatch(reset());
```

**差异：** 两者都支持重置操作

---

## 15. 其他重要差异

### 15.1 错误处理

**Vue:**
```vue
errorCaptured(err, instance, info) {
  console.error(err);
  return false;
}
```

**React:**
```jsx
class ErrorBoundary extends React.Component {
  componentDidCatch(error, errorInfo) {
    console.error(error);
  }
  render() {
    if (this.state.hasError) {
      return <div>出错了</div>;
    }
    return this.props.children;
  }
}
```

**差异：** React 使用错误边界组件

---

### 15.2 类型检查

**Vue:**
```vue
// 使用 TypeScript 或 PropTypes
```

**React:**
```jsx
// 使用 TypeScript 或 PropTypes
import PropTypes from 'prop-types';
```

**差异：** 两者都支持类型检查

---

### 15.3 开发工具

**Vue:**
```vue
// Vue DevTools
```

**React:**
```jsx
// React DevTools
```

**差异：** 两者都有开发工具

---

### 15.4 服务端渲染

**Vue:**
```vue
// Nuxt.js
```

**React:**
```jsx
// Next.js
```

**差异：** 两者都有 SSR 框架

---

### 15.5 移动端

**Vue:**
```vue
// Quasar, Vant
```

**React:**
```jsx
// React Native
```

**差异：** React 有原生移动端框架

---

### 15.6 测试

**Vue:**
```vue
// Vue Test Utils
```

**React:**
```jsx
// React Testing Library
```

**差异：** 两者都有测试工具

---

### 15.7 构建工具

**Vue:**
```vue
// Vite, Webpack
```

**React:**
```jsx
// Create React App, Vite, Webpack
```

**差异：** 两者都支持多种构建工具

---

### 15.8 生态

**Vue:**
```vue
// Vue 生态相对集中
```

**React:**
```jsx
// React 生态更庞大，选择更多
```

**差异：** React 生态更丰富

---

### 15.9 学习曲线

**Vue:**
```vue
// 模板语法更接近 HTML，学习曲线平缓
```

**React:**
```jsx
// JSX 需要理解 JavaScript，学习曲线稍陡
```

**差异：** Vue 对新手更友好

---

### 15.10 性能

**Vue:**
```vue
// 自动优化，性能优秀
```

**React:**
```jsx
// 需要手动优化，但灵活性更高
```

**差异：** Vue 自动优化，React 更灵活

---

## 总结

### 核心差异总结

1. **模板语法**：Vue 使用模板，React 使用 JSX
2. **数据绑定**：Vue 自动响应式，React 需要手动管理状态
3. **组件通信**：Vue 使用事件，React 使用 props 回调
4. **生命周期**：Vue 有明确的生命周期钩子，React 使用 Hooks
5. **样式处理**：Vue 有 scoped CSS，React 使用 CSS Modules 或 CSS-in-JS
6. **指令系统**：Vue 有丰富的指令，React 使用 JavaScript 表达式
7. **状态管理**：Vue 使用 Vuex，React 使用 Redux
8. **路由**：Vue 使用 Vue Router，React 使用 React Router
9. **性能优化**：Vue 自动优化，React 需要手动优化
10. **学习曲线**：Vue 更易上手，React 更灵活

### 迁移建议

1. **从模板到 JSX**：理解 JSX 是 JavaScript 的语法糖
2. **从指令到表达式**：用 JavaScript 逻辑替代指令
3. **从选项式到函数式**：使用 Hooks 替代选项式 API
4. **从自动到手动**：需要手动管理状态和优化
5. **从事件到回调**：通过 props 传递函数实现通信

### 快速参考

| Vue | React |
|-----|-------|
| `v-if` | `{condition && <div>}` |
| `v-for` | `{items.map(item => ...)}` |
| `v-model` | `value + onChange` |
| `@click` | `onClick` |
| `:class` | `className` |
| `computed` | `useMemo` |
| `watch` | `useEffect` |
| `mounted` | `useEffect(() => {}, [])` |
| `$emit` | `props.callback()` |
| `provide/inject` | `Context` |

---

**记住**：React 更接近原生 JavaScript，Vue 更像增强的 HTML。选择哪个取决于你的项目需求和个人偏好！

