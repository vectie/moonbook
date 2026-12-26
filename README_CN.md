<img align="right" src="assets/moonbook.svg" width="88" height="88" alt="MoonBook" />

# MoonBook

[English](README.md)

> **平台级产品 · 本地 Alpha 阶段。** 书籍归属边界、Bookkeeper Three-Gap 契约、能力状态和发布门禁详见[产品契约](docs/PRODUCT_CONTRACT.md)。

MoonBook 是用 MoonBit 编写的可执行书籍与持久化 Wiki 工作区。它管着原始资料、静态页面、审阅队列以及书籍自带的工具，全部落盘在本地目录里。

在 MoonSuite 的分工中，MoonBook 就是“可执行书籍”本体。MoonWiki 改书里的文字，MoonCode 改书里的工具能力，MoonClaw 跑有边界的后台任务。具体边界见[可执行书籍边界说明](docs/EXECUTABLE_BOOK_BOUNDARY.md)，文档地图与测试要求见 [docs/README.md](docs/README.md)。

## 定位与产品边界

传统文档工具常将静态建站、知识库和脚本拆成几套东西。MoonBook 则让原始资料、Wiki 知识页、可执行声明、审阅记录和生成站点待在同一个文件工作区里，方便长期维护和审计。

### MoonBook 管什么

- 书籍和工作区的生命周期，包含 `SUMMARY.md` 以及 Markdown 章节结构。
- 持久化目录：`raw/`、`wiki/`、`skills/`、`schemas/`、`tools/`、`apps/`，加上生成的静态站点。
- Wiki 日常操作：`ingest`、`query`、`review`、`lint`、`state`、`bundle`、`graph`，还有定期巡检（standing-watch）的决策记录。
- 可执行书籍事件、已采纳产物记录、Keeper 记忆文件、Bookkeeper Three-Gap 学习记录。
- 随仓库一起分发的静态 `SKILL.md` 模板，加上可选扩展包。

### MoonBook 不管什么

- 不内置 Agent 执行引擎，也不保存模型供应商凭证、跨书定时调度或桌面端投影逻辑。
- 外部协作各有归属：MoonClaw 跑任务并写原始研究信封到 `raw/bootstrap/`，MoonTown 管定时和跨书编排，MoonDesk 管桌面展示和编辑，MoonFlow 导入版本化工作声明并试跑能力提案，MoonGate 管观测，MoonLib 定义共享目录布局。
- MoonWiki 和 Bookkeeper 都是 MoonBook 内部的功能模块，不是单独运行的 Agent 应用。
- 系统禁止自动晋升能力。外部结果通过 `moonbook/bookkeeper.outcome.submit@0.1.0` 进入审阅队列后，必须由具名审阅人手工确认，才会变成已采纳事实。

### 当前状态与局限

MoonBook 已经打通本地主流程，日常 Bookkeeper 审阅和重放恢复达到本地可用（L2）。因为仍在本地 Alpha 阶段，还有几块空缺：

- 渲染器暂时没有完整的主题切换、内置全文检索导出、WebSocket 热更新，也还没接入原生文件监听后端和外部预处理器。
- Wiki 的声明归一和综合规划还是启发式规则，离完整的声明图谱维护差一步。
- 多用户托管服务还在规划阶段。

普通 MoonBook 工作区默认完全独立，不装 MoonClaw 或 MoonTown 也能本地构建和预览。

## 工作流程

```text
Markdown / SUMMARY.md / Wiki / 站点工作区
  -> 解析目录结构并规范化路径
  -> 渲染静态 HTML 与衍生页面
  -> 本地预览（serve）或轮询监听（watch）
  -> 导入原始资料，刷新实体、概念、综合页和审阅队列
  -> 导出知识包、图谱与站点视图
```

Wiki 工作区走“原始资料优先”的启动路线：

- MoonClaw worker 先在 `raw/bootstrap/` 放好采集到的原始资料。
- MoonBook 读取这些原始信封，生成持久化的 `wiki/*` 页面。
- `SKILL.md` 直接从仓库里的 `seed/` 模板复制，运行时不会临时编造。
- `standing-watch` 巡检在书内比对当前基线和新证据，记录 `update | no_change | needs_review | failed`，定时触发留给 MoonTown。
- `document-reverse-engineer` 用来拆解成熟文档，在同一个工作区流程里产出结构分析、论证脉络、风格笔记、修改建议和重写草稿。

## 核心能力

### 书籍渲染与本地预览

- 原生 MoonBit 书籍配置模型，解析 `SUMMARY.md` 的章节编号、嵌套层级、分部、分隔线、草稿章、重名检查，并自动处理 README 到 index 的映射。
- 完整命令行流程：`init`、`build`、`serve`、`watch`、`load`、`test`、`clean`、`version`。
- 静态 HTML 自带侧边栏导航、面包屑、上下章跳转、本地资源复制、代码块、表格、脚注、原始 HTML 透传，以及章节内大纲（见[章节大纲](docs/CHAPTER_OUTLINE.md)）。
- 本地 HTTP 预览支持轮询重建、`.gitignore` 过滤、`--open`、`--dest-dir`、以及 `--watcher poll|native`。
- 支持离线 EPUB 导出（见[离线 EPUB 导出](docs/EPUB_EXPORT.md)），也能借 MoonLeaf 读取 DOCX 里的标题、段落和表格并保留原附件（见[DOCX 资料说明](docs/DOCX_SOURCES.md)）。

### 持久化 Wiki 与证据审阅

- `wiki init` 会建好整套目录：`raw/`、`keeper/`、`site/`、`wiki/`、`wiki/history/`、`index.md`、`log.md`、`AGENTS.md`，同时预置 `entities/`、`concepts/`、`synthesis/`、`queries/`、`reviews/`、`sources/`。
- `wiki ingest` 导入资料并生成来源页，顺带更新实体页、概念页、关系段落，以及 `synthesis/overview.md`、`synthesis/claims.md`、`synthesis/map.md`、`synthesis/maintenance-plan.md`。置信度偏低或有争议的条目会自动进入 `reviews/pending.md`。
- `wiki query` 在已维护页面里检索并附带引用作答，可按需保存成查询页，顺手更新 `synthesis/query-insights.md` 和 `keeper/MEMORY.md`，并在被引用页面留下查询信号。
- `wiki review` 查看待审条目并批准或驳回。批准后的条目会移到 `reviews/approved.md`，同步推进综合页和声明页，刷新 Keeper 洞察。
- `wiki lint` 检查孤立页面、缺失索引、占位内容、过时措辞、简单矛盾、未入队的低置信度声明，以及积压的审阅项。
- 额外工具包括整页逐行比对（`wiki compare-pages`，见[页面比对指南](docs/PAGE_COMPARISON.md)）、段落跨版本追踪（见[段落审阅](docs/PASSAGE_REVIEW.md)），以及新证据到达后复核旧答案（见[复核已审答案](docs/REVISITING_ANSWERS_PLAN.md)）。

### 站点视图、知识包与技能中心

- 如果工作区里有 `site/` 源码目录，构建时会复制到 `book/site/`。动态生成的营销页、日志页、课程页、技能管理页都落在 `book/site/generated/`。
- `wiki state`、`wiki bundle`、`wiki graph` 分别生成 `state/state.json`、`book/knowledge/` 知识包、以及图谱 JSON。其他套件应用直接读这些契约文件，不用去刮 Markdown 原文。
- 面向读者的 `Learn`、`Apply`、`Research` 三种视图共享同一份已采纳书籍版本，并输出强类型的 `moonbook.reader_projection.v1` 状态文件（见[读者投影](docs/READER_PROJECTIONS.md)）。
- 仓库自带 `wiki-course`、`research-report`、`book-pet-query`、`document-reverse-engineer`、`standing-watch` 等种子技能。
- `skill` 子命令覆盖列表、对比、同步、安装、脚手架、自检。配套的 `skill hub` 还能起一个本地网页服务，在浏览器里直接改技能、自动打快照、回滚，并通过 SSE 实时刷新。

### Bookkeeper、Keeper 与便携 Agent 包

- Keeper 用 `keeper/MEMORY.md`、`keeper/USER.md`、`keeper/WORKING.md`、`keeper/POLICY.md`、`keeper/INSIGHTS.md` 存有界工作记忆和健康度快照。
- Bookkeeper 按三类缺口记录偏差：意图缺口（intent gap）、执行缺口（execution gap）、结果缺口（outcome gap）。跨产品结果通过 `bookkeeper.outcome.submit` 和 `bookkeeper.outcome.close` 接入，提案由 MoonFlow 在灰度或影子模式下验证，绝不允许自批准（见[结果闭环说明](docs/BOOKKEEPER_OUTCOME_CLOSURE.md)）。
- `moonbook agent` 支持导出内容寻址的 `.moonbook-agent` 便携包（`moonbook.agent_bundle.v1`）。包里只装已采纳的书籍身份、偏好、知识、技能、成熟流程，去掉运行时状态和敏感凭证，支持校验、差异对比、暂存合并、导入、升级、回滚（见[便携演化 Agent](docs/PORTABLE_EVOLVING_AGENT.md)）。
- `ui/` 里是 Rabbita 写的本地操作台，连着 `moonbook-ui-state.json`，每次重建后自动刷新。

## 命令行分组与代码结构

顶层 CLI 分成六个入口：

- `moonbook book ...`：书籍和工作区生命周期管理。
- `moonbook wiki ...`：Wiki 初始化、导入、查询、审阅、检查、导出、页面比对。
- `moonbook skill ...`：技能清单、诊断、同步，以及 `skill hub` 本地服务。
- `moonbook pack ...`：可选扩展包安装和管理（如 `moonclaw`、`moontown`）。
- `moonbook agent ...`：便携 Agent 打包、校验、比对、合并、导入、升级、回滚。
- `moonbook doctor ...`：工作区健康自检。

主要源码目录分工如下：

| 目录 | 职责 |
| --- | --- |
| `core` | MoonBook 核心数据模型和配置解码 |
| `summary` | `SUMMARY.md` 解析和章节编号逻辑 |
| `driver` | 书籍初始化、加载、预处理、清单写入、构建编排 |
| `html` | 静态 HTML 外壳和 Markdown 渲染层 |
| `cmd/main` | 原生命令行入口 |
| `wiki` | Wiki 工作区初始化、扩展包、导入、查询、审阅、检查、维护辅助 |
| `reader_projection` | `Learn`、`Apply`、`Research` 视图的公开契约、JSON 往返、发布就绪检查 |
| `bookkeeper` / `bookkeeper_store` | Bookkeeper Three-Gap 评估、结果接入、持久化存储 |
| `keeper` | Keeper 记忆维护和健康快照 |
| `agent` | 便携 `.moonbook-agent` 打包、验证、升级回滚 |
| `internal` | 文件系统、路径、本地 HTTP 服务辅助模块 |
| `ui` | Rabbita 前端操作台 |

## 快速开始与验证

下面这些命令都在仓库根目录执行。

### 新建并预览普通书籍

```bash
moon run cmd/main -- book init ./book-example
moon run cmd/main -- build ./book-example
moon run cmd/main -- serve ./book-example -n 127.0.0.1 -p 3000 -o
```

### 初始化并跑通 Wiki 工作区

```bash
moon run cmd/main -- wiki init ./research-wiki
moon run cmd/main -- wiki enable moonclaw ./research-wiki
moon run cmd/main -- wiki enable moontown ./research-wiki
moon run cmd/main -- wiki ingest ./research-wiki ./raw/article.md
moon run cmd/main -- wiki query ./research-wiki "retrieval synthesis" --save
moon run cmd/main -- wiki state ./research-wiki
moon run cmd/main -- wiki bundle ./research-wiki
moon run cmd/main -- wiki graph ./research-wiki
moon run cmd/main -- wiki review list ./research-wiki
moon run cmd/main -- wiki review approve ./research-wiki <review-id>
moon run cmd/main -- wiki lint ./research-wiki
moon run cmd/main -- build ./research-wiki
moon run cmd/main -- skill hub ./research-wiki -n 127.0.0.1 -p 3456
```

构建完成后，可以直接打开对应的产物文件：

- `./research-wiki/book/site/index.html`：工作区站点入口。
- `./research-wiki/book/site/generated/index.html`：动态生成的营销投影。
- `./research-wiki/book/site/generated/journal.html`：运行日志时间线。
- `./research-wiki/book/site/generated/course.html`：读者课程和练习视图。
- `./research-wiki/book/site/generated/skills.html`：静态技能管理页。
- `./research-wiki/state/state.json`：独立书籍状态快照。

### 代码检查与测试

```bash
moon check
moon test
moon info
moon fmt
```

改单个包时，可以先跑定向测试：

```bash
moon test summary
moon test driver
moon test html
moon test wiki
```

## 延伸文档

- [产品契约（docs/PRODUCT_CONTRACT.md）](docs/PRODUCT_CONTRACT.md)：产品定位、归属边界、Bookkeeper Three-Gap 契约、能力清单、发布门禁。
- [文档总览（docs/README.md）](docs/README.md)：阅读顺序、工程约束、后续计划。
- [可执行书籍边界（docs/EXECUTABLE_BOOK_BOUNDARY.md）](docs/EXECUTABLE_BOOK_BOUNDARY.md)：书籍事实边界和可执行事件契约。
- [系统架构（docs/SYSTEM_ARCHITECTURE.md）](docs/SYSTEM_ARCHITECTURE.md)：书籍和 Wiki 的包级划分、扩展解耦设计。
- [CLI 与目录布局（docs/CLI_AND_LAYOUT.md）](docs/CLI_AND_LAYOUT.md)：命令参考、产物路径、工作区目录。
- [Wiki 工作流（docs/WIKI_WORKFLOW.md）](docs/WIKI_WORKFLOW.md)：初始化、导入、查询、审阅、检查、正反向例程。
- [功能矩阵（docs/FEATURE_MATRIX.md）](docs/FEATURE_MATRIX.md)：已落地用例和当前行为。
- [Bookkeeper 结果闭环（docs/BOOKKEEPER_OUTCOME_CLOSURE.md）](docs/BOOKKEEPER_OUTCOME_CLOSURE.md)：跨产品结果接入、Three-Gap 评估、审阅提案移交。
- [读者投影（docs/READER_PROJECTIONS.md）](docs/READER_PROJECTIONS.md)：`Learn`、`Apply`、`Research` 视图契约和质量门禁。
- [便携演化 Agent（docs/PORTABLE_EVOLVING_AGENT.md）](docs/PORTABLE_EVOLVING_AGENT.md)：`moonbook.agent_bundle.v1` 导出、校验、合并、回滚流程。
- [扩展包说明（docs/EXTENSION_PACKS.md）](docs/EXTENSION_PACKS.md)：可选扩展包模型和 MoonClaw 集成边界。
- [渲染器现状（docs/RENDERER_STATUS.md）](docs/RENDERER_STATUS.md)：渲染器进度和待补齐项。
- [书内搜索（docs/SEARCH_THIS_BOOK.md）](docs/SEARCH_THIS_BOOK.md)：已维护页面检索、引用导出、只读边界。
- [页面比对（docs/PAGE_COMPARISON.md）](docs/PAGE_COMPARISON.md)：引用页面逐行差异和机器可读输出。
