/**
 * ============================================================
 * React 应用入口文件
 *
 * 职责：
 *   1. 创建 React 根节点并挂载到 #root DOM 元素
 *   2. 使用 StrictMode 进行开发期严格检查
 *   3. 引入全局样式和根组件
 * ============================================================
 */

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

// 全局样式
import './index.css'

// 根组件
import App from './App.jsx'

// 创建 React 根节点并渲染应用到 DOM
createRoot(document.getElementById('root')).render(
  // StrictMode 仅在开发环境下生效，用于检测潜在问题（如副作用、过时 API 等）
  <StrictMode>
    <App />
  </StrictMode>,
)
