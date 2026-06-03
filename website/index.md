---
layout: home

hero:
  name: "Claude Code"
  text: "实战教程"
  tagline: 通过真实项目案例，边做边学 Claude Code 的各种功能
  image:
    src: /logo2.jpg
    alt: Claude Code
  actions:
    - theme: brand
      text: 开始学习 →
      link: /docs/01-第一个项目
    - theme: alt
      text: 查看附录
      link: /docs/附录A-常用技能

features:
  - icon: 🎯
    title: 实战优先
    details: 每一章都是一个完整的项目案例，跟着教程动手操作，在实践中掌握真实技能。
  - icon: 📈
    title: 循序渐进
    details: 从创建第一个 API 到构建企业级应用，难度逐步提升，零基础也能轻松上手。
  - icon: 🧩
    title: 功能穿插
    details: 在解决实际问题的过程中，自然地学习文件操作、代码搜索、工作流编排等核心功能。
  - icon: ⚡
    title: 并行处理
    details: 学习使用子代理和 Workflow 编排，同时开发多个模块，大幅提升开发效率。
  - icon: 🔌
    title: API 集成
    details: 掌握 Claude API 开发，包括流式响应、工具调用（Function Calling）和 MCP 集成。
  - icon: 🛠️
    title: 深度定制
    details: 学习开发自定义钩子和技能，打造专属于你的工作流和扩展。
---

<div class="home-content">

## 📊 教程数据

<div class="stats-grid">
  <div class="stat-card">
    <div class="stat-number">12</div>
    <div class="stat-label">章节教程</div>
  </div>
  <div class="stat-card">
    <div class="stat-number">81</div>
    <div class="stat-label">代码示例</div>
  </div>
  <div class="stat-card">
    <div class="stat-number">45</div>
    <div class="stat-label">实践练习</div>
  </div>
  <div class="stat-card">
    <div class="stat-number">50K+</div>
    <div class="stat-label">教程字数</div>
  </div>
</div>

## 🗺️ 学习路径

<div class="path-grid">
  <a href="/docs/01-第一个项目" class="path-card">
    <div class="path-badge">入门</div>
    <h3>零基础入门</h3>
    <p>第 1-3 章 · 约 3 天</p>
    <ul>
      <li>创建 Todo API</li>
      <li>重构遗留代码</li>
      <li>添加新功能</li>
    </ul>
    <div class="path-tags">
      <span>文件操作</span>
      <span>代码搜索</span>
      <span>任务管理</span>
    </div>
  </a>

  <a href="/docs/04-多模块项目" class="path-card">
    <div class="path-badge">进阶</div>
    <h3>进阶提升</h3>
    <p>第 4-6 章 · 约 4 天</p>
    <ul>
      <li>微服务开发</li>
      <li>自动化代码审查</li>
      <li>大型重构</li>
    </ul>
    <div class="path-tags">
      <span>子代理</span>
      <span>Workflow</span>
      <span>Worktree</span>
    </div>
  </a>

  <a href="/docs/07-构建聊天机器人" class="path-card">
    <div class="path-badge">API</div>
    <h3>API 开发</h3>
    <p>第 7-9 章 · 约 3 天</p>
    <ul>
      <li>构建聊天机器人</li>
      <li>工具调用应用</li>
      <li>MCP 集成</li>
    </ul>
    <div class="path-tags">
      <span>Claude API</span>
      <span>Tool Use</span>
      <span>MCP</span>
    </div>
  </a>

  <a href="/docs/10-自动化工作流" class="path-card">
    <div class="path-badge">高级</div>
    <h3>高级应用</h3>
    <p>第 10-12 章 · 约 4 天</p>
    <ul>
      <li>自动化工作流</li>
      <li>自定义扩展</li>
      <li>企业级项目</li>
    </ul>
    <div class="path-tags">
      <span>编排</span>
      <span>钩子</span>
      <span>综合应用</span>
    </div>
  </a>
</div>

## 🎓 学完你将掌握

<div class="skills-grid">
  <div class="skill-item">✅ 使用 Claude Code 快速开发完整项目</div>
  <div class="skill-item">✅ 掌握文件操作、代码搜索、命令执行等核心功能</div>
  <div class="skill-item">✅ 运用子代理、工作流等高级特性</div>
  <div class="skill-item">✅ 集成 Claude API 开发 AI 应用</div>
  <div class="skill-item">✅ 定制自己的工作流和扩展</div>
  <div class="skill-item">✅ 构建企业级应用</div>
</div>

<div class="cta-section">
  <h2>准备好了吗？</h2>
  <p>从第一个项目开始，开启你的 Claude Code 学习之旅</p>
  <a href="/docs/01-第一个项目" class="cta-button">立即开始 →</a>
</div>

</div>

<style>
.home-content {
  max-width: 1152px;
  margin: 0 auto;
  padding: 0 24px 64px;
}

.home-content h2 {
  text-align: center;
  margin-top: 4rem;
  border-bottom: none;
}

/* 统计卡片 */
.stats-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24px;
  margin: 2rem 0;
}

.stat-card {
  text-align: center;
  padding: 32px 24px;
  background: var(--vp-c-bg-soft);
  border-radius: 12px;
  border: 1px solid var(--vp-c-divider);
  transition: all 0.3s ease;
}

.stat-card:hover {
  transform: translateY(-4px);
  border-color: var(--vp-c-brand-1);
}

/* 💡 统计数据的数字渐变效果
   应用位置：首页"12章节"、"81个代码示例"等大数字
   修改方式：
   - 改颜色：修改 #6366F1 和 #818CF8 为其他颜色（建议与主题色保持一致）
   - 改角度：120deg 改为其他值
   - 纯色数字：去掉这4行，改用 color: var(--vp-c-brand-1);
*/
.stat-number {
  font-size: 3rem;
  font-weight: 700;
  background: linear-gradient(120deg, #6366F1, #818CF8);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.stat-label {
  font-size: 1rem;
  color: var(--vp-c-text-2);
  margin-top: 8px;
}

/* 学习路径卡片 */
.path-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 24px;
  margin: 2rem 0;
}

.path-card {
  position: relative;
  padding: 28px;
  background: var(--vp-c-bg);
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  transition: all 0.3s ease;
  text-decoration: none !important;
  color: var(--vp-c-text-1) !important;
}

.path-card:hover {
  border-color: var(--vp-c-brand-1);
  box-shadow: 0 4px 12px rgba(99, 102, 241, 0.15);
  transform: translateY(-4px);
}

.path-badge {
  position: absolute;
  top: 28px;
  right: 28px;
  padding: 4px 12px;
  background: var(--vp-c-brand-1);
  color: white;
  border-radius: 999px;
  font-size: 0.8rem;
  font-weight: 600;
}

.path-card h3 {
  margin: 0 0 8px;
  font-size: 1.4rem;
}

.path-card > p {
  color: var(--vp-c-text-3);
  font-size: 0.9rem;
  margin: 0 0 16px;
}

.path-card ul {
  list-style: none;
  padding: 0;
  margin: 0 0 16px;
}

.path-card ul li {
  padding: 4px 0;
  color: var(--vp-c-text-2);
  font-size: 0.95rem;
}

.path-card ul li::before {
  content: "→ ";
  color: var(--vp-c-brand-1);
  font-weight: bold;
}

.path-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.path-tags span {
  padding: 4px 10px;
  background: var(--vp-c-bg-mute);
  border-radius: 6px;
  font-size: 0.8rem;
  color: var(--vp-c-text-2);
}

/* 技能列表 */
.skills-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
  margin: 2rem 0;
}

.skill-item {
  padding: 16px 20px;
  background: var(--vp-c-bg-soft);
  border-radius: 8px;
  border-left: 3px solid var(--vp-c-brand-1);
  font-size: 1rem;
}

/* 💡 CTA（行动呼吁）区域背景渐变
   应用位置：首页底部"准备好了吗？"区域
   这是一个半透明的品牌色渐变背景（透明度 0.1 = 10%）
   修改方式：
   - 改颜色：修改 rgba 中的前三个数字（99, 102, 241 是 #6366F1 的 RGB 值）
   - 改透明度：0.1 改为其他值（0=完全透明，1=完全不透明）
   - 改角度：135deg 改为其他值
   - 纯色背景：background: var(--vp-c-bg-soft);
   - 品牌色背景：background: var(--vp-c-brand-1); （需同时修改文字颜色为白色）
*/
.cta-section {
  text-align: center;
  margin: 4rem 0 0;
  padding: 48px;
  background: linear-gradient(135deg, rgba(99, 102, 241, 0.1), rgba(129, 140, 248, 0.1));
  border-radius: 16px;
}

.cta-section h2 {
  margin-top: 0;
}

.cta-section p {
  color: var(--vp-c-text-2);
  font-size: 1.1rem;
  margin-bottom: 24px;
}

.cta-button {
  display: inline-block;
  padding: 14px 32px;
  background: var(--vp-c-brand-1);
  color: white !important;
  border-radius: 8px;
  font-weight: 600;
  font-size: 1.1rem;
  transition: all 0.2s ease;
  text-decoration: none !important;
}

.cta-button:hover {
  background: var(--vp-c-brand-3);
  transform: translateY(-2px);
}

/* 移动端适配 */
@media (max-width: 768px) {
  .stats-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .path-grid,
  .skills-grid {
    grid-template-columns: 1fr;
  }

  .cta-section {
    padding: 32px 24px;
  }
}
</style>
