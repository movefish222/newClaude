# 部署指南

本指南介绍如何将 Claude Code 教程网站部署到各种平台。

## 📦 构建网站

在部署前，先构建生产版本：

```bash
cd website
npm install
npm run build
```

构建产物位于 `.vitepress/dist` 目录。

## 🌐 部署选项

### 1. GitHub Pages（免费）

#### 方法 A：手动部署

```bash
# 1. 构建网站
npm run build

# 2. 进入构建目录
cd .vitepress/dist

# 3. 初始化 git 仓库
git init
git add -A
git commit -m 'deploy'

# 4. 推送到 GitHub Pages 分支
git push -f git@github.com:用户名/仓库名.git main:gh-pages

cd -
```

#### 方法 B：GitHub Actions 自动部署

创建 `.github/workflows/deploy.yml`：

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node
        uses: actions/setup-node@v3
        with:
          node-version: 18
      
      - name: Install dependencies
        run: |
          cd website
          npm install
      
      - name: Build
        run: |
          cd website
          npm run build
      
      - name: Deploy
        uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: website/.vitepress/dist
```

在 GitHub 仓库设置中启用 GitHub Pages，选择 `gh-pages` 分支。

---

### 2. Vercel（推荐）

#### 快速部署

1. 访问 [vercel.com](https://vercel.com)
2. 导入你的 GitHub 仓库
3. 设置构建配置：
   - **Framework Preset**: VitePress
   - **Root Directory**: `website`
   - **Build Command**: `npm run build`
   - **Output Directory**: `.vitepress/dist`
4. 点击 "Deploy"

#### 使用 Vercel CLI

```bash
# 安装 Vercel CLI
npm i -g vercel

# 在 website 目录下
cd website
vercel

# 生产环境部署
vercel --prod
```

优势：
- ✅ 自动 HTTPS
- ✅ 全球 CDN
- ✅ 自动预览部署
- ✅ 零配置

---

### 3. Netlify

#### 通过 UI 部署

1. 访问 [netlify.com](https://netlify.com)
2. 点击 "Add new site" → "Import an existing project"
3. 连接你的 Git 仓库
4. 配置构建设置：
   - **Base directory**: `website`
   - **Build command**: `npm run build`
   - **Publish directory**: `website/.vitepress/dist`
5. 点击 "Deploy"

#### 使用 Netlify CLI

```bash
# 安装 Netlify CLI
npm i -g netlify-cli

# 在 website 目录下
cd website
npm run build

# 部署
netlify deploy --prod --dir=.vitepress/dist
```

#### 创建 netlify.toml

在项目根目录创建 `netlify.toml`：

```toml
[build]
  base = "website"
  command = "npm run build"
  publish = ".vitepress/dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

---

### 4. Cloudflare Pages

1. 登录 [Cloudflare Dashboard](https://dash.cloudflare.com)
2. 进入 "Pages" → "Create a project"
3. 连接 Git 仓库
4. 配置构建：
   - **Framework preset**: VitePress
   - **Build command**: `cd website && npm run build`
   - **Build output directory**: `website/.vitepress/dist`
5. 保存并部署

优势：
- ✅ 免费无限带宽
- ✅ 全球 CDN
- ✅ 自动 HTTPS

---

### 5. 静态服务器（自托管）

如果你有自己的服务器：

```bash
# 1. 构建网站
npm run build

# 2. 复制构建产物到服务器
scp -r .vitepress/dist/* user@server:/var/www/html/

# 3. 配置 Nginx
```

**Nginx 配置示例**：

```nginx
server {
    listen 80;
    server_name your-domain.com;

    root /var/www/html;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    # 启用 gzip 压缩
    gzip on;
    gzip_types text/plain text/css application/json application/javascript text/xml application/xml application/xml+rss text/javascript;
}
```

---

## 🔧 配置自定义域名

### GitHub Pages

1. 在 `website/.vitepress/public` 目录下创建 `CNAME` 文件
2. 文件内容：你的域名（如 `docs.example.com`）
3. 在域名 DNS 设置中添加 CNAME 记录指向 `用户名.github.io`

### Vercel / Netlify

1. 在平台的项目设置中找到 "Domains"
2. 添加你的自定义域名
3. 按照提示配置 DNS 记录

---

## 📊 性能优化

### 启用 gzip/Brotli 压缩

大多数托管平台默认启用，如果自托管：

**Nginx**:
```nginx
gzip on;
gzip_types text/plain text/css application/json application/javascript text/xml application/xml;
```

### 使用 CDN

- Cloudflare（免费）
- AWS CloudFront
- 阿里云 CDN

### 优化图片

如果添加了图片，使用 WebP 格式并压缩：

```bash
npm install -D vite-plugin-imagemin
```

---

## 🔍 SEO 优化

### 添加 sitemap

在 `.vitepress/config.mts` 中：

```typescript
export default defineConfig({
  sitemap: {
    hostname: 'https://your-domain.com'
  }
})
```

### 添加 robots.txt

在 `.vitepress/public/robots.txt`：

```
User-agent: *
Allow: /

Sitemap: https://your-domain.com/sitemap.xml
```

---

## 📈 添加分析

### Google Analytics

在 `.vitepress/config.mts` 中：

```typescript
export default defineConfig({
  head: [
    ['script', { async: '', src: 'https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX' }],
    ['script', {}, `
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());
      gtag('config', 'G-XXXXXXXXXX');
    `]
  ]
})
```

### Plausible（隐私友好）

```typescript
export default defineConfig({
  head: [
    ['script', { defer: '', 'data-domain': 'your-domain.com', src: 'https://plausible.io/js/script.js' }]
  ]
})
```

---

## ✅ 部署检查清单

部署前确认：

- [ ] 运行 `npm run build` 无错误
- [ ] 运行 `npm run preview` 预览构建产物
- [ ] 检查所有页面链接正常
- [ ] 检查移动端显示
- [ ] 测试搜索功能
- [ ] 检查深色模式
- [ ] 配置自定义域名（可选）
- [ ] 添加 Google Analytics（可选）

---

## 🆘 常见问题

### Q: 部署后页面空白

**A**: 检查 `base` 配置是否正确：

```typescript
// 如果部署到子目录
export default defineConfig({
  base: '/your-repo-name/'
})
```

### Q: 404 错误

**A**: 确保服务器配置了 SPA 路由回退到 index.html

### Q: 样式不显示

**A**: 检查构建产物是否完整，清除浏览器缓存重试

---

**推荐部署方案**: Vercel 或 Netlify，零配置，自动 HTTPS 和 CDN。
