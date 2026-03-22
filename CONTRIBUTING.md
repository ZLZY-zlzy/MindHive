# 贡献指南

感谢你对 MindHive 项目的关注！我们欢迎所有形式的贡献，无论是代码、文档、设计还是建议。

---

## 📋 目录

- [行为准则](#行为准则)
- [我能如何贡献？](#我能如何贡献)
- [开发流程](#开发流程)
- [代码规范](#代码规范)
- [提交规范](#提交规范)
- [Pull Request 流程](#pull-request-流程)
- [项目结构](#项目结构)
- [开发环境设置](#开发环境设置)

---

## 行为准则

### 我们的承诺

为了营造一个开放和友好的环境，我们作为贡献者和维护者承诺：无论年龄、体型、残疾、种族、性别认同和表达、经验水平、教育程度、社会经济地位、国籍、外貌、种族、宗教或性取向如何，参与我们的项目和社区都将为每个人提供无骚扰的体验。

### 我们的标准

积极行为的示例包括：

- 使用友好和包容的语言
- 尊重不同的观点和经验
- 优雅地接受建设性批评
- 关注对社区最有利的事情
- 对其他社区成员表示同理心

不可接受行为的示例包括：

- 使用性化的语言或图像，以及不受欢迎的性关注或性骚扰
- 捣乱、侮辱/贬损评论以及人身或政治攻击
- 公开或私下骚扰
- 未经明确许可，发布他人的私人信息，例如物理地址或电子地址
- 在专业环境中可能被合理认为不适当的其他行为

---

## 我能如何贡献？

### 报告 Bug

在提交 Bug 报告之前，请先：

1. 检查 [Issues](https://github.com/yourusername/mindhive/issues) 中是否已有相同问题
2. 确认你使用的是最新版本
3. 阅读文档，确认不是使用方式问题

提交 Bug 报告时，请包含：

- **清晰的标题和描述**
- **复现步骤**（越详细越好）
- **预期行为** vs **实际行为**
- **截图或 GIF**（如果适用）
- **环境信息**：
  - 操作系统（Windows/macOS/Linux 及版本）
  - MindHive 版本
  - Node.js 版本
  - Rust 版本
- **错误日志**（如果有）

### 建议新功能

我们欢迎新功能建议！提交建议时，请包含：

- **清晰的功能描述**
- **使用场景**（为什么需要这个功能？）
- **可能的实现方案**（如果有想法）
- **替代方案**（你考虑过的其他方案）

### 改进文档

文档改进包括但不限于：

- 修正拼写错误或语法错误
- 添加缺失的文档
- 改进现有文档的清晰度
- 添加示例代码
- 翻译文档

### 提交代码

详见下方的 [开发流程](#开发流程)

---

## 开发流程

### 1. Fork 并克隆仓库

```bash
# Fork 后克隆你的仓库
git clone https://github.com/your-username/mindhive.git
cd mindhive

# 添加上游仓库
git remote add upstream https://github.com/yourusername/mindhive.git
```

### 2. 创建分支

```bash
# 更新主分支
git checkout main
git pull upstream main

# 创建新分支
git checkout -b feature/your-feature-name
# 或
git checkout -b fix/your-bug-fix
```

分支命名规范：

- `feature/` - 新功能
- `fix/` - Bug 修复
- `docs/` - 文档改进
- `refactor/` - 代码重构
- `test/` - 测试相关
- `chore/` - 其他杂项

### 3. 安装依赖

```bash
npm install
```

### 4. 进行开发

确保遵循 [代码规范](#代码规范)

### 5. 运行测试

```bash
# 运行所有测试
npm test

# 运行特定测试
npm test path/to/test

# 测试覆盖率
npm run test:coverage
```

### 6. 提交更改

遵循 [提交规范](#提交规范)

### 7. 推送并创建 PR

```bash
git push origin feature/your-feature-name
```

然后在 GitHub 上创建 Pull Request

---

## 代码规范

### TypeScript 规范

#### 命名约定

```typescript
// 组件名：PascalCase
export function DocumentEditor() {}

// 函数名：camelCase
function formatDate(date: Date): string {}

// 常量：UPPER_SNAKE_CASE
const MAX_RETRY_COUNT = 3;

// 接口/类型：PascalCase
interface Document {
  id: string;
  title: string;
}

// 文件名：camelCase 或 kebab-case
// DocumentEditor.tsx 或 document-editor.tsx
```

#### 代码风格

```typescript
// ✅ 推荐：使用 interface 定义对象类型
interface User {
  id: string;
  name: string;
}

// ✅ 推荐：使用 const enum 定义常量
const enum Status {
  Pending = 'PENDING',
  Success = 'SUCCESS',
  Error = 'ERROR',
}

// ✅ 推荐：使用可选链和空值合并
const name = user?.profile?.name ?? 'Anonymous';

// ✅ 推荐：使用箭头函数
const filterActive = (items: Item[]) => items.filter(item => item.isActive);

// ✅ 推荐：使用解构赋值
const { id, title, content } = document;

// ✅ 推荐：使用模板字符串
const message = `Document ${id} created at ${timestamp}`;

// ❌ 避免：any 类型
const data: any = {}; // 除非必要

// ❌ 避免：嵌套过深（最多3层）
if (condition1) {
  if (condition2) {
    if (condition3) {
      // 太深了
    }
  }
}
```

### React 规范

#### 组件结构

```typescript
// ✅ 推荐：函数组件 + TypeScript
interface Props {
  title: string;
  onSave: (content: string) => void;
}

export function DocumentEditor({ title, onSave }: Props) {
  // 1. Hooks
  const [content, setContent] = useState('');
  const { user } = useAuth();

  // 2. 计算值
  const wordCount = content.length;

  // 3. 回调函数
  const handleSave = useCallback(() => {
    onSave(content);
  }, [content, onSave]);

  // 4. 副作用
  useEffect(() => {
    // effect logic
  }, []);

  // 5. 渲染
  return (
    <div className="document-editor">
      <h1>{title}</h1>
      <textarea value={content} onChange={e => setContent(e.target.value)} />
      <button onClick={handleSave}>Save</button>
    </div>
  );
}
```

#### 性能优化

```typescript
// ✅ 推荐：使用 memo 避免不必要的重渲染
export const DocumentCard = memo(function DocumentCard({ document }: Props) {
  return <div>{document.title}</div>;
});

// ✅ 推荐：使用 useMemo 缓存计算结果
const sortedDocuments = useMemo(() => {
  return documents.sort((a, b) => a.title.localeCompare(b.title));
}, [documents]);

// ✅ 推荐：使用 useCallback 缓存回调函数
const handleDelete = useCallback((id: string) => {
  deleteDocument(id);
}, [deleteDocument]);
```

### CSS 规范

使用 Tailwind CSS 的原子类：

```tsx
// ✅ 推荐：使用 Tailwind 类名
<div className="flex items-center justify-between p-4 bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-lg transition-shadow">
  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
    {title}
  </h3>
  <button className="px-4 py-2 text-white bg-purple-600 rounded-md hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-purple-500">
    Save
  </button>
</div>

// ✅ 推荐：对于复杂的样式，提取到 CSS 文件
// document-editor.css
.document-editor {
  @apply flex flex-col h-full bg-gray-50 dark:bg-gray-900;
}

.document-editor__toolbar {
  @apply flex items-center gap-2 p-4 border-b border-gray-200 dark:border-gray-700;
}
```

### Rust 规范

遵循 Rust 官方代码风格：

```rust
// 使用 rustfmt 格式化代码
// cargo fmt

// 使用 clippy 检查代码
// cargo clippy

// 命名规范
struct DocumentService { // 类型：PascalCase
    db_path: String,     // 字段：snake_case
}

impl DocumentService {
    // 函数：snake_case
    pub fn create_document(&self, title: &str) -> Result<Document, Error> {
        // 实现
    }
}

// 常量：UPPER_SNAKE_CASE
const MAX_RETRY_COUNT: u32 = 3;
```

---

## 提交规范

我们使用 [Conventional Commits](https://www.conventionalcommits.org/) 规范：

### 提交格式

```
<type>(<scope>): <subject>

<body>

<footer>
```

### Type（必需）

- `feat` - 新功能
- `fix` - Bug 修复
- `docs` - 文档更改
- `style` - 代码格式（不影响代码运行的变动）
- `refactor` - 重构（既不是新增功能，也不是修复bug）
- `perf` - 性能优化
- `test` - 增加测试
- `chore` - 构建过程或辅助工具的变动
- `revert` - 回退
- `ci` - CI 配置文件和脚本的变动

### Scope（可选）

影响范围，例如：

- `editor` - 编辑器相关
- `search` - 搜索功能
- `ai` - AI 功能
- `ui` - UI 组件
- `db` - 数据库相关

### Subject（必需）

简短描述，遵循以下规则：

- 使用现在时态（"change" not "changed" or "changes"）
- 首字母小写
- 结尾不加句号

### 示例

```bash
# 新功能
feat(editor): add markdown preview support

# Bug 修复
fix(search): resolve issue with keyword highlighting

# 文档
docs: update installation guide for Windows

# 重构
refactor(db): optimize document query performance

# 多行提交
feat(ai): add RAG-based Q&A functionality

Implement retrieval-augmented generation for knowledge base Q&A:
- Add vector search for relevant documents
- Implement context assembly
- Add citation support in responses

Closes #123
```

---

## Pull Request 流程

### PR 标题

使用与提交信息相同的格式：

```
feat(editor): add markdown preview support
```

### PR 描述模板

```markdown
## 变更类型
- [ ] 新功能（feat）
- [ ] Bug 修复（fix）
- [ ] 文档更新（docs）
- [ ] 代码重构（refactor）
- [ ] 性能优化（perf）
- [ ] 其他：___

## 变更说明
<!-- 简要描述你的变更 -->

## 相关 Issue
<!-- 例如：Closes #123 -->

## 测试
<!-- 描述你如何测试这些变更 -->

## 截图
<!-- 如果适用，添加截图 -->

## Checklist
- [ ] 代码遵循项目规范
- [ ] 已添加/更新测试
- [ ] 文档已更新
- [ ] 提交信息遵循规范
- [ ] 本地测试通过
```

### 代码审查

所有 PR 都需要至少一位维护者的审查。审查通过后才能合并。

审查标准：

- 代码质量和可读性
- 是否符合项目规范
- 测试覆盖率
- 文档完整性
- 性能影响

### 合并规则

- PR 必须通过所有 CI 检查
- 必须至少有一位维护者的批准
- 必须解决所有审查意见
- 使用 Squash and Merge 保持提交历史整洁

---

## 项目结构

```
mindhive/
├── src/                    # 前端源码
│   ├── components/         # React 组件
│   ├── pages/              # 页面组件
│   ├── hooks/              # 自定义 Hooks
│   ├── stores/             # Zustand stores
│   ├── services/           # API 服务
│   ├── utils/              # 工具函数
│   ├── types/              # TypeScript 类型定义
│   ├── styles/             # 全局样式
│   └── main.tsx            # 入口文件
├── src-tauri/              # Tauri 后端（Rust）
│   ├── src/                # Rust 源码
│   │   ├── commands/       # Tauri 命令
│   │   ├── services/       # 业务服务
│   │   ├── db/             # 数据库操作
│   │   ├── ai/             # AI 集成
│   │   └── lib.rs          # 入口文件
│   ├── Cargo.toml          # Rust 依赖
│   └── tauri.conf.json     # Tauri 配置
├── docs/                   # 文档
│   ├── api/                # API 文档
│   ├── user-guide/         # 用户指南
│   └── dev-guide/          # 开发指南
├── tests/                  # 测试文件
├── .github/                # GitHub 配置
│   ├── workflows/          # CI/CD 工作流
│   └── ISSUE_TEMPLATE/     # Issue 模板
├── public/                 # 静态资源
├── package.json            # npm 配置
├── tsconfig.json           # TypeScript 配置
├── vite.config.ts          # Vite 配置
├── tailwind.config.js      # Tailwind 配置
└── README.md               # 项目说明
```

---

## 开发环境设置

### 必需软件

- **Node.js** >= 18.0.0
- **Rust** >= 1.70.0
- **Git**
- **Ollama**（可选，用于本地 AI）

### 安装步骤

1. **安装 Node.js**

   访问 [nodejs.org](https://nodejs.org/) 下载安装

2. **安装 Rust**

   ```bash
   # macOS/Linux
   curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh

   # Windows
   # 访问 https://rustup.rs/ 下载安装
   ```

3. **安装 Ollama**（可选）

   ```bash
   # macOS/Linux
   curl -fsSL https://ollama.com/install.sh | sh

   # Windows
   # 访问 https://ollama.com/download 下载
   ```

4. **克隆仓库并安装依赖**

   ```bash
   git clone https://github.com/your-username/mindhive.git
   cd mindhive
   npm install
   ```

5. **启动开发服务器**

   ```bash
   npm run tauri:dev
   ```

### 推荐的 VS Code 扩展

- **rust-analyzer** - Rust 语言支持
- **Tauri** - Tauri 开发支持
- **TypeScript Vue Plugin (Volar)** - TypeScript 支持
- **Tailwind CSS IntelliSense** - Tailwind 类名自动补全
- **ESLint** - 代码检查
- **Prettier** - 代码格式化
- **GitLens** - Git 增强

---

## 获取帮助

如果你在贡献过程中遇到任何问题，可以：

- 在 [Discussions](https://github.com/yourusername/mindhive/discussions) 中提问
- 加入我们的 [Discord](https://discord.gg/mindhive)
- 发送邮件至 your.email@example.com

---

## 许可证

通过贡献代码，你同意你的代码将采用 MIT 许可证授权。

---

再次感谢你对 MindHive 的贡献！🙏
