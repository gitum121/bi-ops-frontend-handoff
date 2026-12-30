# 前端路由与后端 API 契约总览（已脱敏）

本文档整理了当前线上前端（`pf15` / `pf17`）依赖的全部前端路由、权限标识与后端接口路径，便于二开/改版团队直接基于原接口重写 UI 或定制样式，**无需修改后端即可无缝上线替换**。

---

## 1. 前端路由与页面清单

| 模块 | 路由路径 | 所需权限 | 对应入口 Chunk |
|---|---|---|---|
| 登录页（服务端模板） | `/login` | 无 | `login/login.html` + `login/login.css` |
| 款式经营（主看板） | `/` | `cockpit.view` | `index-DbioWDwp-pf15.js` |
| 进销存分析 | `/inventory/` | `inventory.view` | `InventoryView-DDwsFNdl-pf17.js` |
| 竞对追踪 | `/competitors/` | `competitors.view` | `index-DbioWDwp-pf15.js` |
| 直播单场商品 | `/competitors/live-products` | `competitors.view` | `index-DbioWDwp-pf15.js` |
| 类目趋势 | `/market/` | `market.view` | `index-DbioWDwp-pf15.js` |
| 产品工作台 / 团队 | `/products/` | `products.view` | `ProductWorkspace-BbGgnwwM-pf15.js` |
| AI 工作台 | `/business-ai/workspace/`（及 `desktop/`、`resources/`、`automation/`、`memory/`、`overview/`、`settings/`） | `business_ai.view` | `WorkspaceView-DC9t9OnG-pf15.js` |
| 平台设置 | `/business-ai/settings` | 任意管理权限 / 本人账号 | `SettingsView-BiZp8mky-pf15.js` |
| 成员与权限 | `/business-ai/accounts` | `accounts.manage` | `AccountsView-BEbn6s-4-pf15.js` |

---

## 2. 认证与平台公共接口

- `GET /api/v1/auth/methods` — 查询已启用的登录方式（`platform`, `password`, `feishu`）
- `GET /api/v1/platform/session` — 获取当前用户信息（`user`, `permissions`, `csrf_token`, `security_policy`）
- `GET /api/v1/platform/modules` — 获取顶部导航栏可见模块列表
- `POST /api/v1/platform/activity/page` — 页面访问埋点（带 `X-CSRF-Token`）
- `POST /api/v1/platform/account/password` — 修改当前账号密码

---

## 3. 各业务模块核心 API

### 款式经营（Cockpit）
- `POST /api/v1/cockpit/query` — 分页/筛选/排序查询款式列表与 4 项核心 KPI（`gmv`、`estimatedAmount`/`gmvForecast`、`estimatedProfit`、`paidQuantity` 及 `completion` 履约进度）
- `POST /api/v1/cockpit/trend` — 日度趋势、渠道占比与环比数据
- `GET / POST /api/v1/cockpit/refresh` — 查询与触发数据刷新（支持轮询进度）
- `POST /api/v1/cockpit/export` — 导出当前筛选条件 CSV（需 `cockpit.export` 权限）
- `GET /api/v1/styles/:id` — 款式详情抽屉（日度销售 + 10 仓分项库存及 SKU 明细）
- `GET /api/v1/styles/:id/production` — 生产跟进节点与采购单（含 13 列 SKU 收货/质检明细）
- `GET /api/v1/styles/:id/development` — 款式开发资料档案

### 进销存（Inventory）
- `GET /api/v1/inventory/report?section=overview|transit&warehouse=all|self|external|sample|auxiliary` — 5 项概览卡片、品类/供应商在途分布（注意未分类在途单列提示）
- `GET /api/v1/inventory/analysis?section=metadata|movement|sales|purchase|stock|waiting|ledger` — 日期范围元数据、库存货值变动折叠透视表（万元）、销售走势组合图与 4 类业务明细表

### 竞对追踪（Competitors）
- `GET /api/v1/competitors/overview` — 品牌周度概览、多品牌对比趋势、Top 10 与四象限矩阵、类目/渠道/价格带构成
- `GET /api/v1/competitors/products` & `GET /api/v1/competitors/products/:brandId/:productId` — 竞品商品排行与单品周趋势/渠道详情抽屉
- `GET /api/v1/competitors/live/overview` — 达人直播概览与同比叠加走势
- `GET /api/v1/competitors/live/records` & `GET /api/v1/competitors/live/records/:roomId/products` — 直播场次列表与单场带货商品清单

### 类目趋势（Market）
- `GET /api/v1/market/overview` — 行业整体与细分类目日/周/月指数、同比叠加趋势与子行业排行

### 产品工作台与团队（Products）
- `GET /api/v1/products/overview` — 6 大研发分析板块（月度走势、漏斗、供应商排行与热力图、设计师产效、季节品类结构、设计师×品类矩阵）
- `GET /api/v1/products/team` — 产品团队按周成员产出表与供应商×类目矩阵
- `GET / PUT /api/v1/products/groups` — 设计师分组查询与保存（需 `x-csrf-token`）

### AI 工作台与控制台（Workspace & Console）
- `GET /business-ai/api/hermes/status`、`GET /models`、`GET /tools/catalog`
- `GET / POST /business-ai/api/hermes/sessions`、`PATCH / DELETE /sessions/:id`、`POST /sessions/:id/fork`
- `GET /sessions/:id/messages`、`GET / PUT /sessions/:id/model`、`GET / PUT /sessions/:id/tools`
- `POST /sessions/:id/runs` + `GET /runs/:runId/events`（SSE 流式输出）
- `/business-ai/api/hermes/manage/*` — 技能（Skills）、MCP、工具集（Toolsets）、`AGENTS.md`、长期记忆（Memory）、计划任务（Cron）、用量统计（Usage）
- `/business-ai/api/hermes/desktop/*` — 工作区文件浏览/编辑、Git 状态与提交记录

### 平台设置与成员权限（Settings & Accounts）
- `GET / PUT /api/v1/platform/configuration`、`GET / PUT /api/v1/platform/system-settings`、`GET / POST /api/v1/platform/system-settings/bootstrap`
- `GET /api/v1/platform/activity` — 审计日志查询
- `GET /api/v1/platform/permission-catalog`、`GET / POST / PUT /api/v1/platform/members`
- `GET /api/v1/platform/feishu/requests`、`GET /api/v1/platform/feishu/directory` — 组织单点登录审批与通讯录授权

---

## 4. 改版上线替换约定

1. **只改视觉/样式（最快）**：直接基于 `readable/style-DofphLKY-pf12.formatted.css` 调整样式并重新输出替换 `public/assets/wb-77b34d0ad56f/style-DofphLKY-pf12.css`（及 `login/login.css`）。
2. **完整重构 Vue / React 前端**：只要保留上述路由、请求路径、字段名及 `X-CSRF-Token` 请求头，构建出的静态产物（`index.html` + `assets/*`）可直接部署替换线上 `public/` 目录。
3. **演示模式（Showcase Mode）兼容**：若后端开启演示脱敏模式，部分金额字段可能返回含 `*` 的脱敏字符串，前端格式化时需保留原脱敏文本。
