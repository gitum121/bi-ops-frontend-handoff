# BI Operations Platform — Frontend Handoff Package（脱敏线上版）

本仓库为当前**线上生产环境原版前端（`pf15` / `pf17` + `pf12.css` + 登录页模板）**的**完全脱敏交接包**，附带格式化可读代码、全模块接口契约文档以及零依赖本地 Mock 预览服务器，供外部 UI/前端设计师及工程师直接运行体验并开展界面改版。

> **关于源码的重要说明**
> 当前生产服务器上仅存留 Vite 构建后的生产产物（`public/assets/wb-77b34d0ad56f/*-pf15.js` / `pf17.js` / `style-DofphLKY-pf12.css`）以及服务端登录模板（`login/`），**服务器上没有保留原版未编译的 `.vue` 源码工程**。
> 为最大程度方便改版，本仓库同步提供了：
> - `public/`：脱敏后的线上原版可运行构建产物（与线上 UI 和交互逻辑一致）
> - `readable/`：全部 16 个 JS 分片及完整样式表 `style-DofphLKY-pf12.css` 的格式化可读版
> - `login/`：脱敏后的原版登录页模板、样式与脚本
> - `docs/API_CONTRACTS.md`：全部 9 个业务模块的路由、权限与后端 API 契约汇总
> - `preview_server.py`：一键本地预览与全模块 Mock 数据服务

---

## 一键启动本地预览

环境要求：**仅需 Python 3.8+**（零第三方依赖，无需安装 Node/数据库/VPN）。

```bash
python preview_server.py
```

启动后在浏览器访问 `http://127.0.0.1:8080/`（可用 `--port 3000` 指定端口）：

| 页面 | 本地预览地址 |
|---|---|
| 款式经营（主看板） | http://127.0.0.1:8080/ |
| 进销存分析 | http://127.0.0.1:8080/inventory/ |
| 竞对追踪 | http://127.0.0.1:8080/competitors/ |
| 类目趋势 | http://127.0.0.1:8080/market/ |
| 产品工作台 / 团队 | http://127.0.0.1:8080/products/ |
| AI 工作台 | http://127.0.0.1:8080/business-ai/workspace/ |
| 平台设置 | http://127.0.0.1:8080/business-ai/settings |
| 成员与权限 | http://127.0.0.1:8080/business-ai/accounts |
| 登录页（原版模板） | http://127.0.0.1:8080/login |

---

## 目录结构

```text
.
├── README.md                  # 本说明文档
├── preview_server.py          # 本地全模块 Mock 预览服务（100% 虚拟脱敏数据）
├── public/                    # 脱敏后的线上原版可运行前端产物
│   ├── index.html
│   ├── favicon.svg
│   └── assets/
│       ├── fonts/             # 自托管 IBM Plex Sans 字体
│       └── wb-77b34d0ad56f/   # 线上活跃的 16 个 JS chunk + pf12 CSS
├── login/                     # 脱敏后的原版登录页模板、CSS 与登录脚本
│   ├── login.html
│   ├── login.css
│   └── feishu-login.js
├── readable/                  # 格式化后的可读 JS/CSS（便于查阅 DOM 结构、类名和接口）
└── docs/
    └── API_CONTRACTS.md       # 路由、权限与后端 API 契约文档
```

---

## 改版协作建议

1. **视觉翻新 / CSS 主题重做**：参考 `readable/style-DofphLKY-pf12.formatted.css` 和 `login/login.css`，通过浏览器访问 `preview_server.py` 实时验证全部 9 个页面及抽屉/弹窗效果。
2. **现代工程化重写（推荐长期方案）**：使用 Vue 3 / React + Vite 重建干净的源码仓库，严格对齐 `docs/API_CONTRACTS.md` 中的路由、参数、字段与 `X-CSRF-Token` 规范，即可通过 `preview_server.py` 本地联调并无缝替换线上静态目录。

---

## 脱敏声明

- 已彻底移除真实业务域名、公司与品牌名称、内部数据库表名与字段来源注释、第三方数据源与 ERP 品牌标识、内部服务器路径及外部 SDK 链接。
- `preview_server.py` 中所有数据（品牌、品类、款号、金额、供应商、设计师、对话内容、成员账号）均为纯虚构通用示例数据，不含任何真实经营信息或凭据。
