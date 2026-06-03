# 🎨 图标和颜色修改快速指南

本指南帮助你快速掌握网站的视觉定制能力。所有关键代码已添加详细中文注释。

## 📁 关键文件位置

| 文件 | 作用 | 主要修改内容 |
|------|------|-------------|
| `website/public/logo.svg` | Logo 图标源文件 | 更换 Logo、修改图标颜色 |
| `website/.vitepress/config.mts` | VitePress 配置 | Logo 引用路径、浏览器主题色 |
| `website/.vitepress/theme/custom.css` | 全局样式 | 主题色、背景色、Hero 渐变 |
| `website/index.md` | 首页内容和样式 | 统计卡片渐变、CTA 区域渐变 |

---

## 🎯 快速修改导航

### 1️⃣ 更换 Logo 图标

**步骤：**
1. 替换 `website/public/logo.svg` 文件
2. 如果改了文件名，需同步修改 3 个位置：
   - `config.mts` 第 13 行（favicon）
   - `config.mts` 第 20 行（导航栏）
   - `index.md` 第 8 行（首页）

**代码位置：**
- 📄 `logo.svg` - 查看文件顶部注释

**尺寸要求：**
- 推荐：48×48 像素
- viewBox 保持 "0 0 48 48"

---

### 2️⃣ 修改主题色/品牌色

**效果范围：** 按钮、链接、Logo 渐变、高亮显示

**步骤：**
1. 打开 `custom.css`
2. 找到第 4-20 行的 `:root` 颜色变量区
3. 修改以下三个变量：

```css
--vp-c-brand-1: #6366F1;   /* 主品牌色 */
--vp-c-brand-2: #818CF8;   /* 品牌辅助色 */
--vp-c-brand-3: #4F46E5;   /* 品牌深色 */
```

**同步修改（保持一致性）：**
- `logo.svg` 第 8-9 行的渐变色
- `config.mts` 第 14 行的 theme-color

**代码位置：**
- 📄 `custom.css` 第 4-20 行 - 查看详细注释

**推荐配色方案：**
| 风格 | brand-1 | brand-2 | brand-3 |
|------|---------|---------|---------|
| 蓝紫（当前）| #6366F1 | #818CF8 | #4F46E5 |
| 绿色 | #10B981 | #34D399 | #059669 |
| 橙色 | #F59E0B | #FBBF24 | #D97706 |
| 粉色 | #EC4899 | #F472B6 | #DB2777 |
| 青色 | #06B6D4 | #22D3EE | #0891B2 |

---

### 3️⃣ 修改背景色

#### 浅色模式背景

**步骤：**
1. 打开 `custom.css`
2. 找到第 23-27 行的背景色变量
3. 修改以下变量：

```css
--vp-c-bg: #FFFFFF;        /* 主背景 */
--vp-c-bg-soft: #F9FAFB;   /* 卡片背景 */
--vp-c-bg-mute: #F3F4F6;   /* 静音背景 */
```

**代码位置：**
- 📄 `custom.css` 第 23-27 行 - 查看详细注释

**常见风格：**
| 风格 | bg | bg-soft | bg-mute |
|------|------------|----------|---------|
| 纯白（简洁）| #FFFFFF | #FFFFFF | #FFFFFF |
| 浅灰（当前）| #FFFFFF | #F9FAFB | #F3F4F6 |
| 米色（温暖）| #FFFBF0 | #FFF4E6 | #FFEEDD |
| 浅蓝（清爽）| #F0F9FF | #E0F2FE | #BAE6FD |

#### 深色模式背景

**步骤：**
1. 打开 `custom.css`
2. 找到第 53-58 行的 `.dark` 区域
3. 修改以下变量：

```css
--vp-c-bg: #0F172A;        /* 主背景 */
--vp-c-bg-soft: #1E293B;   /* 卡片背景 */
--vp-c-bg-mute: #334155;   /* 静音背景 */
```

**代码位置：**
- 📄 `custom.css` 第 53-58 行 - 查看详细注释

**常见风格：**
| 风格 | bg | bg-soft | bg-mute |
|------|------------|----------|---------|
| 深蓝（当前）| #0F172A | #1E293B | #334155 |
| 纯黑 | #000000 | #0A0A0A | #1A1A1A |
| 深灰 | #1A1A1A | #2A2A2A | #3A3A3A |

---

### 4️⃣ 修改首页渐变效果

首页有 3 个主要渐变效果：

#### A. Hero 区域背景渐变

**效果位置：** 首页顶部 Hero 区域的淡淡背景渐变

**步骤：**
1. 打开 `custom.css`
2. 找到第 132-140 行的 `.VPHero`
3. 修改 `background` 属性

```css
background: linear-gradient(135deg, var(--vp-c-bg) 0%, var(--vp-c-bg-soft) 100%);
```

**代码位置：**
- 📄 `custom.css` 第 132-140 行 - 查看详细注释

**修改示例：**
- 纯色背景：`background: var(--vp-c-bg);`
- 改角度：`linear-gradient(90deg, ...)`（90deg=从左到右）
- 品牌色渐变：`linear-gradient(135deg, rgba(99, 102, 241, 0.05), rgba(129, 140, 248, 0.05));`

---

#### B. Hero 标题文字渐变

**效果位置：** 首页大标题 "Claude Code" 的渐变文字

**步骤：**
1. 打开 `custom.css`
2. 找到第 142-153 行的 `.VPHero .name`
3. 修改 `background` 属性

```css
background: linear-gradient(120deg, var(--vp-c-brand-1) 30%, var(--vp-c-brand-2));
```

**代码位置：**
- 📄 `custom.css` 第 142-153 行 - 查看详细注释

**修改示例：**
- 纯色文字：删除渐变代码，改用 `color: var(--vp-c-brand-1);`
- 三色渐变：`linear-gradient(120deg, #6366F1, #818CF8, #A78BFA)`

---

#### C. 统计数据数字渐变

**效果位置：** "12章节"、"81个代码示例" 等大数字

**步骤：**
1. 打开 `index.md`
2. 找到第 185-203 行的 `.stat-number`
3. 修改 `background` 属性

```css
background: linear-gradient(120deg, #6366F1, #818CF8);
```

**代码位置：**
- 📄 `index.md` 第 185-203 行 - 查看详细注释

---

#### D. CTA 区域背景渐变

**效果位置：** 首页底部 "准备好了吗？" 区域的浅色渐变背景

**步骤：**
1. 打开 `index.md`
2. 找到第 304-320 行的 `.cta-section`
3. 修改 `background` 属性

```css
background: linear-gradient(135deg, rgba(99, 102, 241, 0.1), rgba(129, 140, 248, 0.1));
```

**代码位置：**
- 📄 `index.md` 第 304-320 行 - 查看详细注释

**修改示例：**
- 加深背景：把 `0.1` 改为 `0.2` 或 `0.3`
- 纯色背景：`background: var(--vp-c-bg-soft);`
- 品牌色背景：`background: var(--vp-c-brand-1);`（文字需改为白色）

---

## 🔄 修改后如何生效

### 开发模式（实时预览）
```bash
cd website
npm run dev
```
访问 http://localhost:5174/  
保存文件后会自动刷新浏览器

### 生产构建
```bash
cd website
npm run build
npm run preview
```
查看最终效果

---

## 💡 实用技巧

### 技巧 1：使用浏览器开发者工具

1. 在浏览器按 `F12` 打开开发者工具
2. 点击"元素"选择器（或按 `Ctrl+Shift+C`）
3. 点击想修改的元素
4. 在右侧样式面板可以实时修改颜色预览效果
5. 满意后再复制到代码中

### 技巧 2：颜色转换工具

- RGB 转 Hex：https://www.rapidtables.com/convert/color/rgb-to-hex.html
- Hex 转 RGBA：https://rgbacolorpicker.com/

### 技巧 3：查找配色灵感

- Coolors：https://coolors.co/
- Adobe Color：https://color.adobe.com/
- Tailwind Colors：https://tailwindcss.com/docs/customizing-colors

### 技巧 4：保持一致性

修改主题色时，建议同时修改：
1. ✅ CSS 变量（`custom.css`）
2. ✅ Logo 渐变（`logo.svg`）
3. ✅ 浏览器主题色（`config.mts`）
4. ✅ 首页渐变效果（`index.md`）

这样能保证整个网站的视觉一致性。

---

## 📝 注释说明

所有关键代码已添加 `💡` 开头的中文注释，包含：
- **效果说明**：这段代码控制什么效果
- **修改方式**：如何修改、有哪些选项
- **代码示例**：常见的修改示例

直接打开文件查看注释即可！

---

## ❓ 常见问题

**Q: 修改后没有生效？**
- 确保保存了文件
- 开发服务器会自动刷新，等待 1-2 秒
- 如果还是没效果，手动刷新浏览器（Ctrl+R）
- 清除浏览器缓存（Ctrl+Shift+R）

**Q: 可以只改深色模式的颜色吗？**
- 可以！在 `custom.css` 的 `.dark` 区域单独修改

**Q: 颜色代码格式有什么区别？**
- `#6366F1` - Hex 格式（6位16进制）
- `rgb(99, 102, 241)` - RGB 格式
- `rgba(99, 102, 241, 0.1)` - RGBA 格式（带透明度）
- 效果相同，但 RGBA 可以控制透明度

**Q: 如何恢复默认配色？**
- 查看此文档中的"蓝紫（当前）"配色值
- 或从 Git 历史中恢复文件

---

**祝你定制愉快！** 🎨

如有疑问，查看代码中的详细注释，或参考本文档。
