# 09 - MCP 集成：集成外部服务

## 项目目标

使用 MCP (Model Context Protocol) 集成外部服务，学习：
- MCP 服务器概念
- 配置和使用 MCP
- 常用 MCP 服务器
- 创建自定义 MCP 服务器

## MCP 介绍

### 什么是 MCP？

MCP (Model Context Protocol) 是一个标准化协议，让 AI 能够访问外部工具和数据源：

```
Claude Code
    ↓ MCP
GitHub 服务器 → 访问仓库、PR、Issues
    ↓ MCP
数据库服务器 → 查询数据
    ↓ MCP
文件系统服务器 → 读写文件
```

### MCP vs 直接 Tool Use

| 特性 | Tool Use | MCP |
|------|----------|-----|
| 标准化 | 自定义 | 标准协议 |
| 复用性 | 项目专用 | 跨项目复用 |
| 生态系统 | 无 | 社区 MCP 服务器 |
| 配置 | 代码中定义 | 配置文件 |

## 配置 MCP 服务器

### settings.json 配置

在 `.claude/settings.json` 中配置 MCP 服务器：

```json
{
  "mcpServers": {
    "filesystem": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-filesystem", "/path/to/allowed/files"]
    },
    "github": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-github"],
      "env": {
        "GITHUB_TOKEN": "your_token_here"
      }
    },
    "postgres": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-postgres"],
      "env": {
        "DATABASE_URL": "postgresql://user:pass@localhost/db"
      }
    }
  }
}
```

## 常用 MCP 服务器

### 1. 文件系统服务器

**功能：**
- 读写指定目录的文件
- 列出目录内容
- 创建、删除文件

**配置：**
```json
{
  "filesystem": {
    "command": "npx",
    "args": ["-y", "@modelcontextprotocol/server-filesystem", "/home/user/projects"]
  }
}
```

**使用：**
```
读取 /home/user/projects/app.js 的内容
在 projects 目录创建一个新的配置文件
```

### 2. GitHub 服务器

**功能：**
- 查询仓库、PR、Issues
- 创建和更新 Issues
- 搜索代码
- 获取文件内容

**配置：**
```json
{
  "github": {
    "command": "npx",
    "args": ["-y", "@modelcontextprotocol/server-github"],
    "env": {
      "GITHUB_TOKEN": "ghp_..."
    }
  }
}
```

**使用：**
```
列出 myrepo 的所有开放 Issues
创建一个新 Issue：标题是"添加用户认证"
搜索仓库中所有包含 TODO 的代码
```

### 3. 数据库服务器（PostgreSQL）

**功能：**
- 执行 SQL 查询
- 列出表和结构
- 查看表数据

**配置：**
```json
{
  "postgres": {
    "command": "npx",
    "args": ["-y", "@modelcontextprotocol/server-postgres"],
    "env": {
      "DATABASE_URL": "postgresql://localhost/mydb"
    }
  }
}
```

**使用：**
```
查询用户表中所有活跃用户
显示 orders 表的结构
统计今天创建的订单数量
```

### 4. Web 搜索服务器

**功能：**
- 搜索网页
- 获取页面内容

**配置：**
```json
{
  "brave-search": {
    "command": "npx",
    "args": ["-y", "@modelcontextprotocol/server-brave-search"],
    "env": {
      "BRAVE_API_KEY": "your_api_key"
    }
  }
}
```

**使用：**
```
搜索最新的 React 18 特性
获取 TypeScript 官方文档
```

## 实战应用

### 示例：GitHub 工作流自动化

**您的输入：**
```
配置 GitHub MCP 服务器，然后：
1. 列出所有标记为 "bug" 的 Issues
2. 为每个 bug 创建修复分支
3. 生成修复计划
```

Claude 会：
1. 通过 MCP 连接 GitHub
2. 查询 Issues
3. 使用 Git 命令创建分支
4. 生成修复计划文档

### 示例：数据库报表生成

**您的输入：**
```
连接 PostgreSQL 数据库，生成月度报表：
1. 统计新用户数
2. 统计订单总额
3. 列出热门商品
4. 生成 Markdown 报表
```

Claude 会：
1. 通过 MCP 查询数据库
2. 计算统计数据
3. 格式化为 Markdown
4. 保存报表文件

### 示例：跨服务协作

**您的输入：**
```
从数据库查询待办任务，为每个任务在 GitHub 创建 Issue
```

Claude 会：
1. 通过 PostgreSQL MCP 查询任务
2. 通过 GitHub MCP 创建 Issues
3. 更新数据库记录 Issue 编号

## 创建自定义 MCP 服务器

### 基本结构

```javascript
// my-mcp-server.js
import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';

const server = new Server({
  name: 'my-service',
  version: '1.0.0'
});

// 定义工具
server.tool('my_tool', 'Tool description', {
  type: 'object',
  properties: {
    param: { type: 'string' }
  }
}, async (params) => {
  // 工具实现
  return { result: 'success' };
});

// 启动服务器
const transport = new StdioServerTransport();
await server.connect(transport);
```

### 配置自定义服务器

```json
{
  "mcpServers": {
    "my-service": {
      "command": "node",
      "args": ["/path/to/my-mcp-server.js"]
    }
  }
}
```

## 实践练习

### 练习 1：邮件服务集成

**任务**：创建邮件 MCP 服务器

**提示词：**
```
创建一个 MCP 服务器，集成邮件服务：
1. 发送邮件工具
2. 查询收件箱工具
3. 配置到 Claude Code
4. 测试自然语言发邮件
```

### 练习 2：Slack 集成

**任务**：通过 MCP 操作 Slack

**提示词：**
```
创建 Slack MCP 服务器：
1. 发送消息
2. 创建频道
3. 查询消息历史
4. 用自然语言管理 Slack
```

### 练习 3：监控系统

**任务**：集成服务器监控

**提示词：**
```
创建监控 MCP 服务器：
1. 查询服务器状态
2. 查看日志
3. 重启服务
4. 通过对话进行运维操作
```

## 下一步

- [10-自动化工作流.md](/docs/10-自动化工作流) - 高级 Workflow
- [11-自定义扩展.md](/docs/11-自定义扩展) - 钩子和自定义
