/**
 * ============================================================
 * Vite 构建配置文件
 *
 * Vite（法语"快"）是下一代前端构建工具，特点：
 *   - 开发环境下利用浏览器原生 ES Module 实现极速冷启动
 *   - 生产环境使用 Rollup 进行打包优化
 *   - 内置 HMR（热模块替换），修改代码后页面无需完全刷新
 * ============================================================
 */

import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  // 插件列表
  plugins: [
    // @vitejs/plugin-react 提供 React Fast Refresh 支持
    react(),
  ],
})
