/**
 * ============================================================
 * TutorialStep - 单个教程步骤渲染组件
 *
 * 每个步骤包含：
 *   1. 📖 概念讲解（标题 + 要点列表）
 *   2. 💻 代码示例（语法高亮代码块）
 *   3. 🎮 交互演示（可操作 Demo）
 * ============================================================
 */

import { useState } from 'react'

// ==================== 语法高亮工具函数 ====================

/**
 * 将代码字符串拆分为带颜色的 token 片段
 * 支持 JSX/JavaScript 的基础高亮
 */
function highlightCode(code) {
  const keywords = [
    'import', 'export', 'from', 'default', 'const', 'let', 'var',
    'function', 'return', 'if', 'else', 'for', 'while', 'do',
    'switch', 'case', 'break', 'continue', 'new', 'class',
    'extends', 'super', 'this', 'typeof', 'instanceof',
    'try', 'catch', 'finally', 'throw', 'async', 'await',
  ]

  const reactHooks = ['useState', 'useEffect', 'useRef', 'useMemo', 'useCallback']

  // 转义 HTML 实体
  let escaped = code
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')

  // 按优先级高亮：字符串 → 注释 → 关键字 → JSX 标签 → 数字
  const patterns = [
    // 模板字符串
    { regex: /(`[^`]*`)/g, className: 'hl-string' },
    // 单/双引号字符串
    { regex: /("(?:[^"\\]|\\.)*")/g, className: 'hl-string' },
    { regex: /('(?:[^'\\]|\\.)*')/g, className: 'hl-string' },
    // 单行注释
    { regex: /(\/\/.*)/g, className: 'hl-comment' },
    // JSX 标签
    { regex: /(&lt;\/?\w+[^&]*\/?&gt;)/g, className: 'hl-tag' },
    // React Hooks
    { regex: new RegExp(`\\b(${reactHooks.join('|')})\\b`, 'g'), className: 'hl-hook' },
    // JS 关键字
    { regex: new RegExp(`\\b(${keywords.join('|')})\\b`, 'g'), className: 'hl-keyword' },
    // 数字
    { regex: /\b(\d+\.?\d*)\b/g, className: 'hl-number' },
    // 大括号
    { regex: /(\{|\})/g, className: 'hl-bracket' },
  ]

  patterns.forEach(({ regex, className }) => {
    escaped = escaped.replace(regex, (match) => {
      // 跳过已被高亮的片段
      if (match.includes('class="hl-')) return match
      return `<span class="${className}">${match}</span>`
    })
  })

  return escaped
}

// ==================== 概念讲解子组件 ====================

function ConceptSection({ data }) {
  return (
    <div className="concept-section">
      <h2 className="step-title">
        <span className="step-num">{`第 ${data.id} 步`}</span>
        {data.title}
      </h2>
      <p className="step-intro">{data.intro}</p>
      <ul className="key-points">
        {data.points.map((point, i) => (
          <li key={i}>{point}</li>
        ))}
      </ul>
    </div>
  )
}

// ==================== 代码示例子组件 ====================

function CodeSection({ code }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    navigator.clipboard.writeText(code).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }

  return (
    <div className="code-section">
      <div className="code-header">
        <span className="code-dots">
          <span className="dot red" />
          <span className="dot yellow" />
          <span className="dot green" />
        </span>
        <span className="code-label">{code.split('\n')[0].includes('import') ? 'App.jsx' : '代码示例'}</span>
        <button className="copy-btn" onClick={handleCopy}>
          {copied ? '已复制' : '复制'}
        </button>
      </div>
      <pre className="code-block">
        <code dangerouslySetInnerHTML={{ __html: highlightCode(code) }} />
      </pre>
    </div>
  )
}

// ==================== 主组件 ====================

/**
 * TutorialStep 组件
 * @param {Object} props
 * @param {Object} props.data - 步骤数据（id, title, intro, points, code, demo, DemoComponent）
 */
export default function TutorialStep({ data }) {
  return (
    <div className="tutorial-step">
      <ConceptSection data={data} />
      <CodeSection code={data.code} />
      {data.DemoComponent && (
        <div className="demo-section">
          <h3 className="demo-title">🎮 在线演示</h3>
          <data.DemoComponent />
        </div>
      )}
    </div>
  )
}
