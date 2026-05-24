/**
 * ============================================================
 * App - 应用根组件
 *
 * 搭载 React 渐进式学习教程，科技风主题中文界面
 * ============================================================
 */

import Tutorial from './components/Tutorial'
import './App.css'

function App() {
  return (
    <div className="app">
      <Tutorial />
      {/* 底部版权 */}
      <footer className="app-footer">
        <p>React + Vite 搭建 · 科技风学习平台</p>
      </footer>
    </div>
  )
}

export default App
