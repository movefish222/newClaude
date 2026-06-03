# Claude Code 实战教程网站

一个简约扁平化设计风格的 Claude Code 学习网站，基于 VitePress 构建。

## 📸 预览

访问 `http://localhost:5173/` 查看网站

## ✨ 特性

- 🎨 **简约扁平化设计** - 现代化的视觉风格，清爽易读
- 📱 **完全响应式** - 支持桌面、平板、手机等多种设备
- 🌓 **深色模式** - 自动适配深色主题
- 🔍 **全文搜索** - 快速查找所需内容
- 📚 **16 个文档** - 完整的 12 章教程 + 4 个附录
- ⚡ **快速加载** - 基于 Vite 的极速构建

## 🚀 快速开始

### 安装依赖

```bash
cd website
npm install
```

### 开发模式

```bash
npm run dev
```

访问 `http://localhost:5173/` 查看网站

### 构建生产版本

```bash
npm run build
```

构建产物在 `.vitepress/dist` 目录

### 预览生产版本

```bash
npm run preview
```

## 📁 项目结构

```
website/
├── .vitepress/
│   ├── config.mts          # VitePress 配置
│   ├── theme/
│   │   ├── index.ts        # 主题入口
│   │   └── custom.css      # 自定义样式（简约扁平化）
│   └── public/
│       └── logo.svg        # Logo
├── docs/                   # 所有教程文档
│   ├── 01-第一个项目.md
│   ├── 02-代码重构.md
│   ├── ...
│   └── 附录D-FAQ.md
├── index.md               # 首页
└── package.json
```

## 🎨 设计风格

### 色彩方案

- **主色调**: 蓝紫色 (#6366F1)
- **背景色**: 白色/浅灰色
- **文字色**: 深灰色系
- **强调色**: 绿色/黄色/红色

### 设计原则

1. **扁平化** - 无阴影、无渐变、纯色背景
2. **简约** - 留白充足、层次清晰
3. **现代** - 圆角、柔和色彩
4. **可读性** - 大字号、高对比度

## 📊 内容统计

- 📖 12 章教程
- 📝 81 个代码示例
- ✏️ 45 个实践练习
- 📚 4 个附录
- 📄 50,000+ 字

## 🗺️ 学习路径

### 入门实战（第 1-3 章）
- 文件操作和基础命令
- 代码搜索工具
- 任务管理和规划

### 进阶实战（第 4-6 章）
- 子代理和并行开发
- Workflow 编排
- Worktree 隔离开发

### API 开发（第 7-9 章）
- Claude API 基础
- 工具调用应用
- MCP 集成

### 高级应用（第 10-12 章）
- 高级工作流
- 系统扩展
- 企业应用

## 🛠️ 技术栈

- **框架**: VitePress 1.6.4
- **构建工具**: Vite
- **UI 框架**: Vue 3
- **代码高亮**: Shiki
- **搜索**: VitePress 内置搜索
- **部署**: 静态文件（可部署到任何静态托管服务）

## 🌐 部署

### GitHub Pages

```bash
npm run build
# 将 .vitepress/dist 目录部署到 GitHub Pages
```

### Vercel

```bash
# 导入项目到 Vercel
# 构建命令: npm run build
# 输出目录: .vitepress/dist
```

### Netlify

```bash
# 导入项目到 Netlify
# 构建命令: npm run build
# 发布目录: .vitepress/dist
```

## 📝 自定义

### 修改主题颜色

编辑 `.vitepress/theme/custom.css` 中的颜色变量：

```css
:root {
  --vp-c-brand-1: #6366F1;  /* 主色 */
  --vp-c-brand-2: #818CF8;  /* 浅色 */
  --vp-c-brand-3: #4F46E5;  /* 深色 */
}
```

### 修改导航和侧边栏

编辑 `.vitepress/config.mts` 中的 `nav` 和 `sidebar` 配置

### 添加新文档

1. 在 `docs/` 目录下创建新的 `.md` 文件
2. 在 `.vitepress/config.mts` 中添加对应的导航项

## 🔧 常见问题

### 端口被占用

修改 `.vitepress/config.mts`，添加：

```typescript
export default defineConfig({
  vite: {
    server: {
      port: 3000  // 改成其他端口
    }
  }
})
```

### 构建失败

确保 Node.js 版本 >= 18.0.0

```bash
node -v
```

## 📄 许可证

MIT License

## 🙏 致谢

- [VitePress](https://vitepress.dev/) - 强大的静态站点生成器
- [Vue.js](https://vuejs.org/) - 渐进式 JavaScript 框架
- Claude Code - 实战教程的内容来源

---

**开始学习**: 访问首页 → 点击"开始学习" → 从第一章开始你的 Claude Code 之旅！
