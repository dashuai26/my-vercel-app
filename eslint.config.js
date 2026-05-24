/**
 * ============================================================
 * ESLint 配置文件（Flat Config 格式）
 *
 * ESLint v10 使用的 flat config 格式，替代传统的 .eslintrc。
 * 本配置包含：
 *   - JavaScript 推荐规则
 *   - React Hooks 规则（检查 Hook 使用规范）
 *   - React Refresh 规则（确保组件可被 HMR 正确替换）
 * ============================================================
 */

import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
  // 忽略 dist 构建输出目录
  globalIgnores(['dist']),

  // JS / JSX 文件的检查规则
  {
    files: ['**/*.{js,jsx}'],

    // 继承预设配置
    extends: [
      js.configs.recommended,            // ESLint 推荐规则
      reactHooks.configs.flat.recommended, // React Hooks 使用规范
      reactRefresh.configs.vite,          // Vite React Refresh 兼容性检查
    ],

    // 语言选项
    languageOptions: {
      globals: globals.browser,          // 浏览器全局变量（window, document 等）
      parserOptions: {
        ecmaFeatures: { jsx: true },     // 启用 JSX 语法支持
      },
    },
  },
])
