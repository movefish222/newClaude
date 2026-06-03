# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Repository Overview

This is a dual-purpose repository containing:
1. **Markdown Tutorial** (`docs/`) - 16 Markdown files covering Claude Code features (12 chapters + 4 appendices)
2. **Website Project** (`website/`) - A VitePress-based static site that renders the tutorial as a modern web application

## Website Development (website/)

### Quick Start Commands

```bash
cd website
npm install           # Install dependencies
npm run dev          # Start dev server at http://localhost:5173/
npm run build        # Build for production (.vitepress/dist/)
npm run preview      # Preview production build
```

### Architecture

**VitePress Configuration (`website/.vitepress/`)**
- `config.mts` - Site configuration with navigation, sidebar, and search settings. Written in ESM format (`.mts` extension required).
- `theme/index.ts` - Theme entry point extending VitePress default theme
- `theme/custom.css` - Flat design CSS with custom variables for colors, spacing, and component styles
- `public/logo.svg` - Site logo

**Content Structure**
- `website/index.md` - Home page with Hero section, feature cards, learning paths (uses VitePress frontmatter + inline styles)
- `website/docs/*.md` - 16 tutorial documents (copied from parent `docs/` directory)

**Design System**
- Primary color: `#6366F1` (blue-purple)
- Flat design: minimal shadows, pure colors, rounded corners
- Responsive: mobile-first with breakpoints at 768px
- Dark mode: automatic theme switching supported

### Important Implementation Details

**Link Format in Markdown**
- Internal links use absolute paths: `/docs/01-第一个项目` (no `.md` extension)
- VitePress automatically resolves these to HTML pages
- When migrating docs, run `fix-links.sh` to convert relative paths

**Configuration Notes**
- Config file must be `.mts` (not `.ts`) for ESM compatibility
- Navigation is hierarchical with dropdown menus for each section
- Sidebar is auto-collapsible with emoji icons for visual hierarchy
- Search uses VitePress built-in local search (Chinese localized)

**Styling Approach**
- Global styles in `custom.css` override VitePress defaults via CSS variables
- Component-specific styles embedded in `index.md` using scoped `<style>` tags
- Hover effects and transitions defined per-component for flat design aesthetics

### Adding New Tutorial Content

1. Create `.md` file in `website/docs/`
2. Add entry to both `nav` and `sidebar` in `.vitepress/config.mts`
3. Use `/docs/` prefix for all internal links
4. Verify with `npm run build` (checks for dead links)

### Customization

**Change Theme Colors**: Edit CSS variables in `.vitepress/theme/custom.css`
```css
:root {
  --vp-c-brand-1: #6366F1;  /* Primary */
  --vp-c-brand-2: #818CF8;  /* Light */
  --vp-c-brand-3: #4F46E5;  /* Dark */
}
```

**Modify Navigation**: Edit `themeConfig.nav` and `themeConfig.sidebar` in `config.mts`

**Change Port**: Add to `config.mts`:
```typescript
vite: { server: { port: 3000 } }
```

## Tutorial Content (docs/)

The source Markdown files are organized into:
- **01-03**: Beginner (file ops, search, task management)
- **04-06**: Intermediate (agents, workflows, worktrees)
- **07-09**: API development (Claude API, tool calling, MCP)
- **10-12**: Advanced (automation, extensions, enterprise)
- **Appendices A-D**: Reference materials

Content is in Chinese and totals ~50,000 words with 81 code examples.

## Build Output

Production build generates static HTML in `website/.vitepress/dist/`:
- All pages pre-rendered with content
- JavaScript for client-side navigation
- Optimized assets with cache headers
- Ready for deployment to any static host (Vercel, Netlify, GitHub Pages)

## Deployment

See `website/DEPLOYMENT.md` for detailed instructions. Key points:
- Build command: `npm run build`
- Output directory: `.vitepress/dist`
- Base path defaults to `/` (configure via `base` option if deploying to subdirectory)
- Requires Node.js >= 18.0.0
