# ima 高保真交互原型

基于 `参考图片/` 中 17 张截图还原的 **腾讯 ima 桌面客户端**前端交互原型。使用 React + TypeScript + Vite 构建，界面数据全部为本地 mock，无需后端即可运行。

## 功能概览

- **笔记**：笔记列表（今天 / 过去7天 / 过去30天分组）、富文本编辑器工具栏、右侧「AI 帮写」面板
- **知识库**：知识库树、文件卡片区、「添加文件」下拉菜单、右侧「基于知识库提问」（含共享/个人知识库对比表格）
- **发现**：知识库 / Skills / MCP / 发现内容 四个 Tab，精选 Banner、分类筛选、卡片网格、搜索
- **对话**：问问 ima 对话、会话历史、创建任务（小熊助手 + 快捷任务）、头像下拉菜单
- **浏览**：标签页 + 地址栏 + 快捷入口
- **设置**：通用设置 / AI 工具 / 关于，含开关、下拉、滑块等控件

## 技术栈

- React 18 + TypeScript
- Vite 6
- lucide-react（图标）
- 原生 CSS（设计系统变量集中在 `src/ima/ima.css`）

## 环境要求

- Node.js **18+**（推荐 20 或更高）
- npm（随 Node 安装）

检查版本：

```bash
node -v
npm -v
```

## 快速开始

```bash
# 1. 安装依赖
npm install

# 2. 启动开发服务器
npm run dev
```

启动后打开终端提示的地址，默认是：

```
http://localhost:5173/
```

## 构建与预览

```bash
# 生产构建（先做 TS 类型检查，再打包到 dist/）
npm run build

# 本地预览构建产物
npm run preview
```

## 可用脚本

| 命令 | 说明 |
| --- | --- |
| `npm run dev` | 启动开发服务器（热更新） |
| `npm run build` | 类型检查 + 生产构建，输出到 `dist/` |
| `npm run preview` | 本地预览 `dist/` 构建结果 |

## 页面直达（深链接）

通过 URL 参数 `?s=` 可直接打开某个模块：

```
http://localhost:5173/?s=notes      # 笔记
http://localhost:5173/?s=kb         # 知识库
http://localhost:5173/?s=discover   # 发现
http://localhost:5173/?s=chat       # 对话
http://localhost:5173/?s=browser    # 浏览
http://localhost:5173/?s=settings   # 设置
```

## 目录结构

```
.
├─ index.html
├─ package.json
├─ vite.config.ts
├─ tsconfig.json
├─ README.md
├─ 参考图片/              # 设计参考截图
└─ src/
   ├─ main.tsx            # 入口，渲染 ima 原型
   └─ ima/
      ├─ ImaApp.tsx       # 应用外壳：左侧图标栏 + 模块路由
      ├─ data.ts          # 全部 mock 数据（笔记 / 知识库 / 发现卡片 / 设置等）
      ├─ ui.tsx           # 通用组件：Toggle / SearchBox / Logo / Chip
      ├─ ima.css          # 设计系统与全部样式
      └─ views/
         ├─ NotesView.tsx      # 笔记 + 编辑器 + AI 帮写
         ├─ KbView.tsx         # 知识库 + 文件 + 提问
         ├─ DiscoverView.tsx   # 知识库 / Skills / MCP / 内容
         ├─ ChatView.tsx       # 对话 + 创建任务
         ├─ BrowserView.tsx    # 浏览
         └─ SettingsView.tsx   # 设置
```

## 页面与参考截图对照

| 模块 | 参考截图 | 关键交互 |
| --- | --- | --- |
| 笔记 | 笔记、新建笔记、AI帮写笔记 | 新建/编辑笔记、搜索、打开 AI 帮写并发送消息 |
| 知识库 | 我的个人知识库、共享知识库、订阅知识库、我发布的、添加文件 | 切换知识库、展开添加文件菜单、基于知识库提问 |
| 发现 | 广场知识库、skill、mcp页面 | 切换 Tab、切换分类、搜索过滤卡片 |
| 对话 | ima对话框、创建任务、头像 | 发送对话、创建任务、打开头像菜单 |
| 浏览 | 浏览 | 新建/关闭标签页、地址栏输入、快捷入口 |
| 设置 | 设置、设置2 | 开关切换、下拉选择、字号滑块 |

## 开发说明

- **数据为纯前端 mock**：所有内容来自 `src/ima/data.ts`，刷新页面会重置为初始状态，不写入后端或本地存储。
- **配色**：主区白色、二级面板 `#fafafa`、图标栏 `#e7e8e6`、品牌绿松石强调色，均依据参考截图采样得到。
- **关于 `package.json` 里的 `overrides`**：其中把 `rollup` 指向 `@rollup/wasm-node`，用于规避某些 macOS 环境对原生 `.node` 模块的代码签名限制。若你的环境构建正常，可忽略；如不需要可移除该字段后重新 `npm install`。

## 常见问题

**端口被占用？** 指定其它端口启动：

```bash
npm run dev -- --port 5174
```

**`npm install` 后构建报原生模块签名错误？** 项目已内置 WASM 版 rollup 覆盖；若仍有问题，可尝试：

```bash
npm install
npm run build
```

**页面空白 / 白屏？** 确认开发服务器已启动且访问的是终端打印的地址；按 `Ctrl+C` 后重新 `npm run dev`。
