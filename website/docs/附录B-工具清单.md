# 附录B - 工具清单

## 文件操作工具

### Read - 读取文件
```javascript
Read({
  file_path: "/absolute/path/to/file.js",
  offset: 0,      // 可选：从第几行开始
  limit: 100      // 可选：读取多少行
})
```

**用途：**
- 查看文件内容
- 分析现有代码
- 检查配置文件

**示例：**
```
显示 app.js 的内容
读取 config.json 的前 50 行
```

### Write - 创建文件
```javascript
Write({
  file_path: "/absolute/path/to/newfile.js",
  content: "const express = require('express');"
})
```

**用途：**
- 创建新文件
- 完全覆盖现有文件（需先 Read）

**注意：**
- 超过 50 行的内容会自动分块
- 使用绝对路径

### Edit - 修改文件
```javascript
Edit({
  file_path: "/absolute/path/to/file.js",
  old_string: "const port = 3000;",
  new_string: "const port = process.env.PORT || 3000;",
  replace_all: false  // 可选：替换所有匹配
})
```

**用途：**
- 精确修改代码
- 添加、删除、更新内容

**要求：**
- 必须先 Read 文件
- old_string 必须精确匹配（包括空格、缩进）

## 搜索工具

### Grep - 搜索文件内容
```javascript
Grep({
  pattern: "function\\s+\\w+",     // 正则表达式
  path: "src/",                     // 可选：搜索路径
  type: "js",                       // 可选：文件类型
  glob: "**/*.js",                  // 可选：glob 模式
  output_mode: "content",           // content | files_with_matches | count
  context: 3,                       // 可选：显示前后几行
  multiline: false                  // 可选：多行匹配
})
```

**output_mode 说明：**
- `files_with_matches` - 只显示文件名（默认）
- `content` - 显示匹配的具体行
- `count` - 显示每个文件的匹配次数

**常用模式：**
```
查找所有 TODO 注释：pattern: "TODO|FIXME"
查找函数定义：pattern: "function\\s+\\w+"
查找导入语句：pattern: "import.*from"
查找 console.log：pattern: "console\\.log"
```

### Glob - 查找文件
```javascript
Glob({
  pattern: "**/*.js",    // glob 模式
  path: "."              // 可选：搜索路径
})
```

**常用模式：**
```
所有 JS 文件：**/*.js
所有测试文件：**/*.{test,spec}.js
特定目录：src/**/*.ts
配置文件：**/*.{json,yml,yaml}
```

## 命令执行工具

### Bash - 执行命令
```javascript
Bash({
  command: "npm install",
  description: "安装项目依赖",
  timeout: 120000,              // 可选：超时（毫秒）
  run_in_background: false      // 可选：后台运行
})
```

**使用场景：**
- 安装依赖：`npm install`
- 运行测试：`npm test`
- 编译代码：`npm run build`
- Git 操作：`git status`
- 启动服务：`node app.js`（后台）

**后台运行：**
```javascript
// 长时间运行的任务
Bash({
  command: "npm run dev",
  run_in_background: true
})
```

返回 task_id，可以用 TaskStop 停止。

## 代理工具

### Agent - 创建子代理
```javascript
Agent({
  description: "创建用户服务",
  prompt: "创建完整的用户服务，包括注册、登录...",
  isolation: "worktree",        // 可选：worktree 隔离
  model: "sonnet",              // 可选：指定模型
  subagent_type: "Explore",     // 可选：代理类型
  run_in_background: true       // 可选：后台运行
})
```

**代理类型：**
- 默认 - 通用代理
- `Explore` - 只读探索代理
- `Plan` - 计划模式代理

### Workflow - 多代理编排
```javascript
Workflow({
  scriptPath: ".claude/workflows/code-review.js",
  name: "code-review",          // 或使用已保存的 workflow
  args: { files: ["app.js"] }   // 可选：传递参数
})
```

**Workflow 脚本结构：**
```javascript
export const meta = {
  name: 'workflow-name',
  description: '描述',
  phases: [
    { title: '阶段1', detail: '详情' }
  ]
}

phase('阶段1')
const result = await agent('任务描述', { schema: {...} })
return result
```

## 任务管理工具

### TaskCreate - 创建任务
```javascript
TaskCreate({
  subject: "实现用户认证",
  description: "创建注册、登录、JWT 认证",
  activeForm: "实现用户认证"  // 可选
})
```

### TaskUpdate - 更新任务
```javascript
TaskUpdate({
  taskId: "1",
  status: "completed"  // pending | in_progress | completed | deleted
})
```

### TaskList - 列出任务
```javascript
TaskList()
```

### TaskGet - 获取任务详情
```javascript
TaskGet({
  taskId: "1"
})
```

## 计划模式工具

### EnterPlanMode - 进入计划模式
```javascript
EnterPlanMode()
```

Claude 会探索代码并制定计划。

### ExitPlanMode - 退出计划模式
```javascript
ExitPlanMode({
  allowedPrompts: [
    { tool: "Bash", prompt: "run tests" }
  ]
})
```

提交计划等待审批。

## Worktree 工具

### EnterWorktree - 创建/进入 Worktree
```javascript
// 创建新 worktree
EnterWorktree({
  name: "feature-auth"
})

// 进入已有 worktree
EnterWorktree({
  path: ".claude/worktrees/feature-auth"
})
```

### ExitWorktree - 退出 Worktree
```javascript
// 保留 worktree
ExitWorktree({
  action: "keep"
})

// 删除 worktree
ExitWorktree({
  action: "remove",
  discard_changes: true  // 如有未提交改动
})
```

## 工具使用原则

### 优先使用专用工具
```
❌ 不好：Bash({ command: "cat app.js" })
✅ 好的：Read({ file_path: "app.js" })

❌ 不好：Bash({ command: "grep TODO *.js" })
✅ 好的：Grep({ pattern: "TODO" })
```

### 并行执行独立操作
```javascript
// Claude 可以同时调用多个工具
Read({ file_path: "app.js" })
Read({ file_path: "utils.js" })
Glob({ pattern: "**/*.test.js" })
```

### 选择合适的工具
| 需求 | 工具 |
|------|------|
| 查看文件 | Read |
| 创建文件 | Write |
| 修改文件 | Edit |
| 搜索内容 | Grep |
| 查找文件 | Glob |
| 运行命令 | Bash |
| 独立任务 | Agent |
| 复杂流程 | Workflow |

## 常见工具组合

### 代码重构
```
1. Grep - 搜索需要修改的代码
2. Read - 读取相关文件
3. Edit - 修改代码
4. Bash - 运行测试验证
```

### 创建新功能
```
1. Glob - 查看现有结构
2. Read - 读取相关文件了解模式
3. Write - 创建新文件
4. Edit - 更新现有文件集成新功能
5. Bash - 测试
```

### 并行开发
```
1. Agent - 启动多个子代理
2. (每个代理使用 Read、Write、Edit)
3. 汇总结果
```

## 下一步

查看更多：
- [附录C-最佳实践.md](/docs/附录C-最佳实践) - 使用技巧和建议
- [附录D-FAQ.md](/docs/附录D-FAQ) - 常见问题解答
