/**
 * ============================================================
 * Tutorial - React 渐进式学习教程主组件
 *
 * 包含 7 个学习步骤，每个步骤含概念讲解、代码示例、交互演示
 * ============================================================
 */

import { useState, useEffect, useRef } from 'react'
import TutorialStep from './TutorialStep'

// ==================== 步骤 1 演示：React 声明式 UI ====================

function Step1Demo() {
  return (
    <div className="demo-card">
      <div className="demo-row">
        <div className="demo-box">
          <h4>命令式（原生 JS）</h4>
          <code>document.querySelector('#app').innerHTML = '&lt;h1&gt;你好&lt;/h1&gt;'</code>
          <p className="demo-note">需要手动操作 DOM，步骤繁琐</p>
        </div>
        <div className="demo-arrow">→</div>
        <div className="demo-box demo-box-active">
          <h4>声明式（React）</h4>
          <code>&lt;h1&gt;你好&lt;/h1&gt;</code>
          <p className="demo-note">描述 UI 长什么样，React 自动更新 DOM</p>
        </div>
      </div>
      <div className="demo-result">
        <p>React 核心思想：<strong>UI = f(state)</strong> — 界面是状态的函数</p>
      </div>
    </div>
  )
}

// ==================== 步骤 2 演示：JSX 语法 ====================

function Step2Demo() {
  const [name, setName] = useState('')
  const [showGreeting, setShowGreeting] = useState(false)

  return (
    <div className="demo-card">
      <div className="demo-form">
        <input
          type="text"
          placeholder="输入你的名字"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="demo-input"
        />
        <button
          className="demo-btn"
          onClick={() => setShowGreeting(!showGreeting)}
        >
          {showGreeting ? '隐藏问候' : '显示问候'}
        </button>
      </div>
      {showGreeting && name && (
        <div className="demo-result greeting">
          你好，<span className="highlight">{name}</span>！欢迎学习 React 🎉
        </div>
      )}
      {showGreeting && !name && (
        <div className="demo-result muted">请先输入你的名字</div>
      )}
    </div>
  )
}

// ==================== 步骤 3 演示：组件嵌套 ====================

function Card({ title, children }) {
  return (
    <div className="mini-card">
      <h4>{title}</h4>
      <div>{children}</div>
    </div>
  )
}

function Step3Demo() {
  return (
    <div className="demo-card">
      <div className="demo-components">
        <Card title="头部组件">
          <p>这是嵌套在 Card 里的内容</p>
        </Card>
        <Card title="侧边栏组件">
          <ul>
            <li>导航项 1</li>
            <li>导航项 2</li>
          </ul>
        </Card>
        <Card title="内容组件">
          <p>每个 Card 都是可复用的独立组件</p>
        </Card>
      </div>
    </div>
  )
}

// ==================== 步骤 4 演示：useState 计数器 ====================

function Step4Demo() {
  const [count, setCount] = useState(0)
  const [step, setStep] = useState(1)

  return (
    <div className="demo-card">
      <div className="demo-counter">
        <div className="counter-display">
          <span className="counter-value">{count}</span>
          <span className="counter-label">当前计数</span>
        </div>
        <div className="counter-controls">
          <button className="demo-btn" onClick={() => setCount(count - step)}>-{step}</button>
          <button className="demo-btn reset" onClick={() => setCount(0)}>归零</button>
          <button className="demo-btn" onClick={() => setCount(count + step)}>+{step}</button>
        </div>
        <div className="counter-step">
          步长：
          <input
            type="range"
            min="1" max="10"
            value={step}
            onChange={(e) => setStep(Number(e.target.value))}
          />
          <span className="step-value">{step}</span>
        </div>
      </div>
    </div>
  )
}

// ==================== 步骤 5 演示：Props 传参 ====================

function UserCard({ name, role, avatar }) {
  return (
    <div className="user-card">
      <div className="user-avatar">{avatar}</div>
      <div className="user-info">
        <strong>{name}</strong>
        <span className="user-role">{role}</span>
      </div>
    </div>
  )
}

function Step5Demo() {
  const users = [
    { name: '张三', role: '前端工程师', avatar: '👨‍💻' },
    { name: '李四', role: 'UI 设计师', avatar: '🎨' },
    { name: '王五', role: '后端工程师', avatar: '⚙️' },
  ]

  return (
    <div className="demo-card">
      <p className="demo-note">父组件通过 Props 传递数据给子组件：</p>
      <div className="user-list">
        {users.map((user, i) => (
          <UserCard key={i} name={user.name} role={user.role} avatar={user.avatar} />
        ))}
      </div>
    </div>
  )
}

// ==================== 步骤 6 演示：useEffect ====================

function Step6Demo() {
  const [seconds, setSeconds] = useState(0)
  const [running, setRunning] = useState(false)

  useEffect(() => {
    if (!running) return

    const timer = setInterval(() => {
      setSeconds((s) => s + 1)
    }, 1000)

    // 清理函数：组件卸载或 running 变化时清除定时器
    return () => clearInterval(timer)
  }, [running])

  return (
    <div className="demo-card">
      <div className="demo-counter">
        <div className="counter-display">
          <span className="counter-value">{seconds}</span>
          <span className="counter-label">秒</span>
        </div>
        <div className="counter-controls">
          <button className="demo-btn" onClick={() => setRunning(!running)}>
            {running ? '暂停' : '开始'}
          </button>
          <button className="demo-btn reset" onClick={() => { setRunning(false); setSeconds(0) }}>
            重置
          </button>
        </div>
        <p className="demo-note">
          useEffect 在 <code>running</code> 变化时重新执行，清除旧的定时器
        </p>
      </div>
    </div>
  )
}

// ==================== 步骤 7 演示：TodoList 综合练习 ====================

function Step7Demo() {
  const [todos, setTodos] = useState([])
  const [text, setText] = useState('')
  const inputRef = useRef(null)

  const addTodo = () => {
    if (!text.trim()) return
    setTodos([...todos, { id: Date.now(), text: text.trim(), done: false }])
    setText('')
    inputRef.current?.focus()
  }

  const toggleTodo = (id) => {
    setTodos(todos.map((t) => t.id === id ? { ...t, done: !t.done } : t))
  }

  const removeTodo = (id) => {
    setTodos(todos.filter((t) => t.id !== id))
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') addTodo()
  }

  const doneCount = todos.filter((t) => t.done).length

  return (
    <div className="demo-card">
      <div className="todo-app">
        <div className="todo-input-row">
          <input
            ref={inputRef}
            type="text"
            placeholder="输入待办事项..."
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={handleKeyDown}
            className="demo-input"
          />
          <button className="demo-btn add" onClick={addTodo}>添加</button>
        </div>

        <div className="todo-stats">
          已完成 {doneCount} / 共 {todos.length} 项
        </div>

        {todos.length === 0 && (
          <p className="demo-note">还没有待办事项，赶紧添加一个吧！</p>
        )}

        <ul className="todo-list">
          {todos.map((todo) => (
            <li key={todo.id} className={`todo-item ${todo.done ? 'done' : ''}`}>
              <span className="todo-check" onClick={() => toggleTodo(todo.id)}>
                {todo.done ? '✅' : '⬜'}
              </span>
              <span className="todo-text">{todo.text}</span>
              <button className="todo-remove" onClick={() => removeTodo(todo.id)}>
                删除
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

// ==================== 教程步骤数据 ====================

const steps = [
  {
    id: 1,
    title: '初识 React',
    intro: 'React 是 Facebook 开源的用于构建用户界面的 JavaScript 库。它采用声明式编程，让 UI 开发变得简单高效。',
    points: [
      '声明式 UI：只需描述界面应该长什么样，React 自动帮你更新 DOM',
      '组件化开发：将页面拆分为独立、可复用的小组件，像搭积木一样构建应用',
      '虚拟 DOM：React 在内存中维护一份虚拟 DOM 树，通过高效比对减少真实 DOM 操作',
      '单向数据流：数据从父组件流向子组件，逻辑清晰，易于调试',
      '庞大的生态：React Router、Redux、Next.js 等工具让开发更强大',
    ],
    code: `// React 声明式 UI 示例
function Welcome() {
  return (
    <div>
      <h1>你好，世界！</h1>
      <p>React 通过 JSX 描述界面结构</p>
    </div>
  );
}`,
    DemoComponent: Step1Demo,
  },
  {
    id: 2,
    title: 'JSX 语法',
    intro: 'JSX 是 JavaScript 的语法扩展，看起来像 HTML，让你在 JS 中直接编写界面结构。',
    points: [
      'JSX 中嵌入 JS 表达式需用花括号包裹：{expression}',
      'class 改为 className（因为 class 是 JS 保留字）',
      '所有标签必须闭合，包括自闭合标签如 <img />、<br />',
      '条件渲染可用三元表达式 {condition ? A : B} 或 && 短路',
      '列表渲染用 .map() 方法，每个元素需要唯一的 key 属性',
    ],
    code: `import { useState } from 'react';

function Greeting() {
  const [name, setName] = useState('');

  return (
    <div>
      {/* JSX 中的注释写法 */}
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="输入你的名字"
      />

      {/* 条件渲染：有名字就显示问候 */}
      {name ? (
        <h2>你好，{name}！</h2>
      ) : (
        <p>请先输入名字</p>
      )}
    </div>
  );
}`,
    DemoComponent: Step2Demo,
  },
  {
    id: 3,
    title: '组件基础',
    intro: '组件是 React 应用的基石。每个组件是一个返回 JSX 的 JavaScript 函数。',
    points: [
      '函数组件：以大写字母开头的函数，返回 JSX',
      '组件嵌套：一个组件内部可以引用其他组件',
      '导出与导入：用 export 导出组件，import 引入使用',
      '组件就像自定义 HTML 标签，可以无限复用',
      '每个组件文件只负责一个组件，保持代码清晰',
    ],
    code: `// Card.jsx - 可复用的卡片组件
function Card({ title, children }) {
  return (
    <div className="card">
      <h3>{title}</h3>
      {/* children 是组件标签之间的内容 */}
      <div>{children}</div>
    </div>
  );
}

export default Card;

// App.jsx - 使用 Card 组件
import Card from './Card';

function App() {
  return (
    <div>
      <Card title="新闻">
        <p>今天天气真好</p>
      </Card>
      <Card title="公告">
        <p>系统维护通知</p>
      </Card>
    </div>
  );
}`,
    DemoComponent: Step3Demo,
  },
  {
    id: 4,
    title: 'useState 状态管理',
    intro: 'useState 是 React 最核心的 Hook，让你在函数组件中管理"会变化的数据"—即状态。',
    points: [
      '语法：const [value, setValue] = useState(初始值)',
      'value 是当前状态值（只读）；setValue 是更新状态的函数',
      '状态更新是异步的，多次调用会批量处理以提高性能',
      '状态不可直接修改，必须通过 set 函数更新才能触发重新渲染',
      '状态更新可使用回调函数：setCount(prev => prev + 1) 避免闭包陷阱',
    ],
    code: `import { useState } from 'react';

function Counter() {
  // 声明一个 count 状态，初始值为 0
  const [count, setCount] = useState(0);
  const [step, setStep] = useState(1);

  return (
    <div>
      <h2>当前计数：{count}</h2>

      <button onClick={() => setCount(count - step)}>
        -{step}
      </button>
      <button onClick={() => setCount(count + step)}>
        +{step}
      </button>

      {/* 使用回调式更新，避免闭包问题 */}
      <button onClick={() => setCount(0)}>
        归零
      </button>
    </div>
  );
}`,
    DemoComponent: Step4Demo,
  },
  {
    id: 5,
    title: 'Props 属性传递',
    intro: 'Props（属性）是父组件向子组件传递数据的通道，让组件变得灵活可配置。',
    points: [
      'Props 是只读的，子组件不能修改收到的 Props',
      '可以传递任何类型：字符串、数字、对象、函数、甚至其他组件',
      '使用解构语法简化接收：function Card({ title, content })',
      '可为 Props 设置默认值：function Card({ title = "默认标题" })',
      'children 是特殊的 Prop，表示组件标签之间的内容',
    ],
    code: `// 定义子组件，通过 Props 接收数据
function UserCard({ name, role, avatar }) {
  return (
    <div className="user-card">
      <span>{avatar}</span>
      <div>
        <strong>{name}</strong>
        <p>{role}</p>
      </div>
    </div>
  );
}

// 父组件传递不同 Props
function TeamList() {
  const members = [
    { name: '张三', role: '前端', avatar: '👨‍💻' },
    { name: '李四', role: '设计', avatar: '🎨' },
  ];

  return (
    <div>
      {members.map(user => (
        <UserCard
          key={user.name}
          name={user.name}
          role={user.role}
          avatar={user.avatar}
        />
      ))}
    </div>
  );
}`,
    DemoComponent: Step5Demo,
  },
  {
    id: 6,
    title: 'useEffect 副作用',
    intro: 'useEffect 让你在组件渲染后执行"副作用"——如数据请求、定时器、DOM 操作等。',
    points: [
      '语法：useEffect(() => { ... }, [依赖数组])',
      '依赖数组为空 []：只在组件挂载时执行一次（类似 componentDidMount）',
      '依赖数组有值 [a, b]：当 a 或 b 变化时重新执行',
      '不传依赖数组：每次渲染后都执行（慎用！）',
      '返回清理函数：组件卸载或依赖变化前执行，用于清除定时器/订阅',
      '常见用途：获取 API 数据、设置事件监听、操作 DOM 元素',
    ],
    code: `import { useState, useEffect } from 'react';

function Timer() {
  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    // 如果不在运行状态，不创建定时器
    if (!running) return;

    // 创建定时器（副作用）
    const id = setInterval(() => {
      setSeconds(s => s + 1);
    }, 1000);

    // 清理函数：组件卸载或 running 变化时清除
    return () => clearInterval(id);
  }, [running]);  // 依赖 running，变化时重新执行

  return (
    <div>
      <h2>⏱ {seconds} 秒</h2>
      <button onClick={() => setRunning(!running)}>
        {running ? '暂停' : '开始'}
      </button>
    </div>
  );
}`,
    DemoComponent: Step6Demo,
  },
  {
    id: 7,
    title: '综合练习：待办事项',
    intro: '将前面学到的所有知识综合运用，实现一个完整的待办事项（Todo List）应用。',
    points: [
      'useState 管理待办列表和输入框状态',
      'useEffect 用于自动聚焦输入框（演示副作用）',
      'Props 和组件化：TodoItem 作为独立组件',
      '列表渲染：用 .map() 遍历 todos 数组',
      '事件处理：onChange、onClick、onKeyDown',
      '状态不可变性：用展开运算符 ... 创建新数组而非修改原数组',
    ],
    code: `import { useState, useEffect, useRef } from 'react';

function TodoApp() {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState('');
  const inputRef = useRef(null);

  // 组件挂载后自动聚焦输入框
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const addTodo = () => {
    if (!text.trim()) return;
    // 创建新数组而非修改原数组（不可变性）
    setTodos([...todos, {
      id: Date.now(),
      text: text.trim(),
      done: false,
    }]);
    setText('');
  };

  const toggleTodo = (id) => {
    setTodos(todos.map(t =>
      t.id === id ? { ...t, done: !t.done } : t
    ));
  };

  const removeTodo = (id) => {
    setTodos(todos.filter(t => t.id !== id));
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') addTodo();
  };

  return (
    <div>
      <input ref={inputRef} value={text}
        onChange={e => setText(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="输入待办事项..." />
      <button onClick={addTodo}>添加</button>

      <p>已完成 {todos.filter(t => t.done).length}
         / 共 {todos.length} 项</p>

      <ul>
        {todos.map(todo => (
          <li key={todo.id}>
            <span onClick={() => toggleTodo(todo.id)}>
              {todo.done ? '✅' : '⬜'}
            </span>
            {todo.text}
            <button onClick={() => removeTodo(todo.id)}>
              删除
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}`,
    DemoComponent: Step7Demo,
  },
]

// ==================== 主组件 ====================

/**
 * Tutorial 主组件
 * 管理当前步骤状态，渲染步骤导航栏和步骤内容
 */
export default function Tutorial() {
  const [currentStep, setCurrentStep] = useState(0)
  const stepData = steps[currentStep]
  const progress = ((currentStep + 1) / steps.length) * 100

  const goToStep = (index) => {
    if (index >= 0 && index < steps.length) {
      setCurrentStep(index)
      // 切换步骤后滚动到顶部
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  return (
    <div className="tutorial-container">
      {/* 标题栏 & 进度 */}
      <header className="tutorial-header">
        <h1 className="tutorial-title">React 渐进式学习教程</h1>
        <p className="tutorial-subtitle">从零开始，一步一步掌握 React 核心概念</p>
        <div className="progress-bar-wrap">
          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{ width: `${progress}%` }}
            />
          </div>
          <span className="progress-text">
            {currentStep + 1} / {steps.length} 步
          </span>
        </div>
      </header>

      {/* 步骤导航 */}
      <nav className="step-nav">
        {steps.map((step, i) => (
          <button
            key={step.id}
            className={`step-nav-btn ${i === currentStep ? 'active' : ''} ${i < currentStep ? 'done' : ''}`}
            onClick={() => goToStep(i)}
          >
            {i < currentStep ? '✓' : step.id}
            <span>{step.title}</span>
          </button>
        ))}
      </nav>

      {/* 步骤内容 */}
      <TutorialStep data={stepData} />

      {/* 底部导航按钮 */}
      <div className="step-footer">
        <button
          className="nav-btn prev"
          disabled={currentStep === 0}
          onClick={() => goToStep(currentStep - 1)}
        >
          ← 上一步
        </button>
        <span className="step-indicator">
          {currentStep + 1} / {steps.length}
        </span>
        <button
          className="nav-btn next"
          disabled={currentStep === steps.length - 1}
          onClick={() => goToStep(currentStep + 1)}
        >
          下一步 →
        </button>
      </div>
    </div>
  )
}
