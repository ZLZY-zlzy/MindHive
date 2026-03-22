<div align="center">

# 🐝 MindHive

**AI驱动的个人知识管理网页应用**

*让知识从"存储"到"激活"*

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![GitHub stars](https://img.shields.io/github/stars/yourusername/mindhive.svg?style=social)](https://github.com/yourusername/mindhive/stargazers)
[![GitHub issues](https://img.shields.io/github/issues/yourusername/mindhive.svg)](https://github.com/yourusername/mindhive/issues)

[English](./README_EN.md) | 简体中文

</div>

---

## 🎯 项目简介

MindHive（智巢）是一款基于**端侧AI**的个人知识库**网页应用**，旨在解决知识工作者"**收藏即遗忘**"的核心痛点。

### 核心问题

你是否也有这样的困扰？

- 📚 收藏了100篇深度好文，其实一篇也没看完
- 🔍 找不到以前收藏的内容，搜索功能太弱
- 🏝️ 知识成为孤岛，无法建立连接
- ⏰ 管理成本太高，标签、分类耗费大量时间

### 我们的解决方案

| 痛点 | 解决方案 | 技术实现 |
|------|---------|---------|
| 收藏即遗忘 | 智能回顾系统 | SM-2间隔重复算法 |
| 知识孤岛 | 知识图谱 | 实体关系自动提取 |
| 检索困难 | 语义搜索 | 向量嵌入 + RAG |
| 管理成本高 | AI自动化 | 本地LLM（Ollama）|

---

## ✨ 核心特性

### 🔒 本地优先，隐私保护
- 所有数据存储在**浏览器本地**（IndexedDB）
- AI处理可在本地完成，数据不出设备
- 支持完全离线使用

### 🤖 端侧AI能力
- **智能摘要**：一键生成文档摘要
- **自动标签**：AI自动推荐标签
- **知识问答**：基于知识库的RAG问答
- **内容续写**：AI辅助写作
- **知识图谱**：自动提取实体关系

### 🔍 强大的搜索
- **语义搜索**：理解你的意图，而非关键词匹配
- **多维度筛选**：标签、时间、类型
- **相关度排序**：智能排序搜索结果

### 📊 知识图谱
- 可视化知识网络
- 发现隐藏的连接
- 支持大规模图谱渲染

### 🎨 精美的设计
- 心理学驱动设计
- 暗色模式优先
- 渐进式复杂度
- 流畅的动画

---

## 🏗️ 技术架构

### 技术栈

| 层级 | 技术选型 | 说明 |
|------|---------|------|
| 前端框架 | **React 18** + TypeScript | 现代化前端开发 |
| 构建工具 | **Vite** | 极速开发体验 |
| UI库 | **Tailwind CSS** | 原子化CSS，高度可定制 |
| 状态管理 | **Zustand** | 轻量级状态管理 |
| 编辑器 | **TipTap 2** | 基于ProseMirror，扩展性强 |
| 本地存储 | **IndexedDB (Dexie)** | 浏览器端数据库 |
| 图谱可视化 | **Cytoscape.js** | 高性能图谱渲染 |

### 架构图

```
┌─────────────────────────────────────────────────┐
│                  用户界面层                      │
│  React Components + Tailwind CSS + TipTap      │
└─────────────────┬───────────────────────────────┘
                  │
┌─────────────────┴───────────────────────────────┐
│                  业务逻辑层                      │
│  文档管理 | 搜索服务 | AI调用 | 图谱服务        │
└─────────────────┬───────────────────────────────┘
                  │
┌─────────────────┴───────────────────────────────┐
│                  数据存储层                      │
│  IndexedDB (Dexie) | LocalStorage | Cache API   │
└─────────────────────────────────────────────────┘
                  │
┌─────────────────┴───────────────────────────────┐
│                  AI 引擎层 (可选)                │
│  Ollama API (本地) | OpenAI API (云端)          │
└─────────────────────────────────────────────────┘
```

---

## 🚀 快速开始

### 在线访问

直接访问部署好的网页应用：**[https://mindhive.vercel.app](https://mindhive.vercel.app)**

### 本地开发

#### 前置要求

- **Node.js** >= 18.0.0
- **npm** >= 9.0.0

#### 安装步骤

```bash
# 1. 克隆仓库
git clone https://github.com/yourusername/mindhive.git
cd mindhive

# 2. 安装依赖
npm install

# 3. 启动开发服务器
npm run dev
```

打开浏览器访问 `http://localhost:5173`

### 构建生产版本

```bash
npm run build
```

构建产物将生成在 `dist/` 目录。

---

## 🌐 部署

### Vercel（推荐）

1. Fork 本仓库
2. 在 [Vercel](https://vercel.com) 导入项目
3. 点击 Deploy，完成！

### Netlify

1. Fork 本仓库
2. 在 [Netlify](https://netlify.com) 导入项目
3. 构建命令：`npm run build`
4. 发布目录：`dist`
5. 点击 Deploy

### GitHub Pages

```bash
# 安装 gh-pages
npm install -D gh-pages

# 在 package.json 添加
# "homepage": "https://yourusername.github.io/mindhive"
# "scripts": { "predeploy": "npm run build", "deploy": "gh-pages -d dist" }

npm run deploy
```

---

## 📖 使用指南

### 基础功能

#### 创建文档
1. 点击左侧导航的"新建文档"
2. 输入标题和内容
3. 使用富文本编辑器格式化
4. 添加标签进行分类

#### AI功能
1. **生成摘要**：点击右上角"生成摘要"按钮
2. **推荐标签**：AI自动分析内容推荐标签
3. **知识问答**：在AI助手页面提问
4. **内容续写**：选中文字后右键选择"续写"

#### 知识图谱
1. 文档保存时自动提取实体关系
2. 点击"知识图谱"查看可视化
3. 拖拽节点探索连接
4. 点击节点跳转到原文

---

## 🛣️ 开发路线图

### ✅ v0.1.0 - MVP (当前版本)

- [x] 基础文档管理（CRUD）
- [x] 富文本编辑器（Markdown支持）
- [x] 标签系统
- [x] 关键词搜索
- [x] AI摘要生成
- [x] AI标签推荐
- [x] 基础知识图谱

### 🚧 v0.2.0 - 增强版（计划中）

- [ ] 语义搜索引擎
- [ ] RAG问答系统
- [ ] 知识图谱高级可视化
- [ ] 网页剪藏功能
- [ ] PWA 离线支持

### 📅 v0.3.0 - 协作版（未来）

- [ ] 多知识库支持
- [ ] 文档分享
- [ ] 云同步（可选）
- [ ] 多设备同步

详细路线图请查看 [开发计划](./docs/ROADMAP.md)

---

## 🤝 贡献指南

我们欢迎所有形式的贡献！

### 如何贡献

1. Fork 本仓库
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 创建 Pull Request

详细贡献指南请查看 [CONTRIBUTING.md](./CONTRIBUTING.md)

---

## 📄 许可证

本项目采用 MIT 许可证 - 详见 [LICENSE](./LICENSE) 文件

---

## 🙏 致谢

### 开源项目

MindHive 的诞生离不开以下开源项目：

- [React](https://react.dev/) - 用户界面库
- [Vite](https://vitejs.dev/) - 下一代前端构建工具
- [TipTap](https://tiptap.dev/) - 富文本编辑器
- [Cytoscape.js](https://js.cytoscape.org/) - 图谱可视化
- [Dexie.js](https://dexie.org/) - IndexedDB 封装

---

## 📞 联系方式

- **项目主页**: https://github.com/yourusername/mindhive
- **问题反馈**: https://github.com/yourusername/mindhive/issues
- **在线体验**: https://mindhive.vercel.app

---

<div align="center">

**Made with ❤️ by the MindHive Team**

[⬆ 返回顶部](#-mindhive)

</div>
