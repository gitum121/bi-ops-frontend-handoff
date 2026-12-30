#!/usr/bin/env python3
"""
Local zero-dependency preview server for the sanitized production frontend (pf15/pf17).

Usage:
    python preview_server.py            # starts on http://127.0.0.1:8080
    python preview_server.py --port 3000

All data returned by this server is 100% synthetic placeholder data for UI/UX development.
"""

import argparse
import http.server
import json
import os
import pathlib
import re
import socketserver
import time
import urllib.parse

ROOT = pathlib.Path(__file__).resolve().parent
PUBLIC_DIR = ROOT / "public"
LOGIN_DIR = ROOT / "login"

STATE = {
    "groups_revision": 1,
    "group_assignments": [
        {"designer": "设计师 A", "group": "研发一组"},
        {"designer": "设计师 B", "group": "研发一组"},
        {"designer": "设计师 C", "group": "研发二组"},
        {"designer": "设计师 D", "group": "研发三组"},
    ],
    "sessions": [
        {
            "id": "demo-s1",
            "title": "第 52 周高退货商品归因与补单建议（示例）",
            "pinned": True,
            "archived": False,
            "model": "demo-model-pro",
            "provider": "openai",
            "skills": ["weekly-business-review", "analytics-db"],
            "mcp": ["demo-db-mcp"],
        },
        {
            "id": "demo-s2",
            "title": "DEMO-001 核心单品毛利与渠道转化复盘（示例）",
            "pinned": False,
            "archived": False,
            "model": "demo-model-fast",
            "provider": "openai",
            "skills": ["analytics-db"],
            "mcp": ["demo-db-mcp"],
        },
    ],
    "messages": {
        "demo-s1": [
            {
                "id": "m1",
                "role": "user",
                "content": "请汇总本周退货率偏高的核心商品，并结合主仓库存与采购在途给出补货建议。",
            },
            {
                "id": "m2",
                "role": "assistant",
                "content": (
                    "已完成本周（`2026-12-23` ~ `2026-12-29`）脱敏示例数据诊断，核心结论如下：\n\n"
                    "### 1. 重点异常商品\n"
                    "- **DEMO-002（示例商品 B）**：支付 GMV **¥39.24万**，退货率 **34.1%**（发前退 10.3% / 发后退 23.8%），建议优化详情页规格说明。\n"
                    "- **DEMO-004（示例商品 D）**：支付 GMV **¥24.89万**，退货率 **36.4%**，预售交期较长导致发前退偏高。\n\n"
                    "### 2. 示例查询语句\n"
                    "```sql\n"
                    "SELECT style_code, available_stock, in_transit_qty, ROUND(refund_rate * 100, 1) AS refund_pct\n"
                    "FROM demo_style_weekly\n"
                    "WHERE week_key = '2026-W52'\n"
                    "ORDER BY gmv DESC LIMIT 5;\n"
                    "```\n\n"
                    "完整示例报告已写入：`/workspace/reports/demo_weekly_review.html`"
                ),
            },
        ],
        "demo-s2": [
            {"id": "m21", "role": "user", "content": "复盘 DEMO-001 近 7 日在各渠道的毛利表现。"},
            {
                "id": "m22",
                "role": "assistant",
                "content": (
                    "**DEMO-001（示例商品 A）** 近 7 日经营指标概览：\n\n"
                    "- **支付 GMV**：¥486,200（412 件）\n"
                    "- **有效 GSV**：¥328,400（履约完成度 79.0%）\n"
                    "- **预测毛利**：¥152,400（成本覆盖 100%）"
                ),
            },
        ],
    },
    "runs": {},
    "skills": [
        {
            "name": "weekly-business-review",
            "description": "生成结构化经营周报与异常波动归因（示例技能）",
            "enabled": True,
            "provenance": "workspace",
            "content": "---\nname: weekly-business-review\ndescription: 示例经营周报技能\n---\n\n1. 汇总 GMV / GSV / 毛利 / 退货率\n2. 识别异常波动项\n",
        },
        {
            "name": "analytics-db",
            "description": "只读查询分析数据库与指标表（示例技能）",
            "enabled": True,
            "provenance": "builtin",
            "content": "---\nname: analytics-db\ndescription: 示例只读数据库技能\n---\n\n仅允许执行只读 SELECT 查询。\n",
        },
        {
            "name": "xlsx",
            "description": "生成结构化 Excel 分析报表（示例技能）",
            "enabled": True,
            "provenance": "builtin",
            "content": "---\nname: xlsx\ndescription: 示例表格导出技能\n---\n",
        },
    ],
    "mcps": [
        {
            "name": "demo-db-mcp",
            "transport": "stdio",
            "enabled": True,
            "auth": "none",
            "env_keys": ["DB_HOST", "DB_USER"],
        },
        {
            "name": "demo-docs-mcp",
            "transport": "http",
            "enabled": True,
            "auth": "header",
            "env_keys": [],
            "plugin": "docs-connector",
        },
    ],
    "toolsets": [
        {"name": "filesystem", "description": "读写工作区分析文件与 HTML 报告", "enabled": True},
        {"name": "python-analytics", "description": "在沙箱中运行数据分析脚本", "enabled": True},
        {"name": "sql-readonly", "description": "只读查询分析数据表", "enabled": True},
    ],
    "agents_md": "# AI 工作台全局指令（示例）\n\n- 默认使用中文输出结构化结论。\n- 区分支付 GMV、有效 GSV 与商品毛利口径。\n",
    "agents_rev": "rev-1",
    "memory_user": "每周一上午输出上周核心品类的退货率与补单优先级摘要（示例）。\n§\n金额汇总优先保留万元口径（示例）。",
    "memory_agent": "主仓库存与采购在途、销退在途必须分项列示，不可直接相加（示例）。",
    "crons": [
        {
            "id": "c1",
            "name": "周一经营周报自动汇总（示例）",
            "schedule": "0 9 * * 1",
            "prompt": "汇总过去 7 天销售与库存变动，输出示例周报。",
            "paused": False,
            "editable": True,
            "state": "scheduled",
            "skills": ["weekly-business-review"],
            "last_run_at": "2026-12-28 09:00",
            "next_run_at": "2027-01-04 09:00",
        }
    ],
    "model_settings": {
        "provider": "openai",
        "model": "demo-model-pro",
        "base_url": "https://api.example.com/v1",
        "api_key_configured": True,
    },
    "workspace_files": {
        "reports/demo_weekly_review.html": (
            "<!doctype html><html lang='zh-CN'><head><meta charset='utf-8'><title>示例经营周报</title>"
            "<style>body{font-family:system-ui,sans-serif;padding:28px;color:#111927;max-width:820px;margin:auto}"
            "table{width:100%;border-collapse:collapse;margin-top:16px}th,td{padding:10px;border-bottom:1px solid #e5e9f0;text-align:left}</style></head>"
            "<body><h1>第 52 周经营分析示例报告</h1><p>以下均为本地脱敏虚拟数据，仅用于 UI 预览。</p>"
            "<table><thead><tr><th>编号</th><th>商品名称</th><th>支付 GMV</th><th>退货率</th></tr></thead>"
            "<tbody><tr><td>DEMO-001</td><td>示例商品 A</td><td>¥486,200</td><td>28.5%</td></tr>"
            "<tr><td>DEMO-002</td><td>示例商品 B</td><td>¥392,400</td><td>34.1%</td></tr></tbody></table></body></html>"
        ),
        "notes/demo_notes.md": "# 示例工作区笔记\n\n- 仅用于前端界面和交互调试。\n",
    },
}

DEMO_STYLES = [
    {"canonicalStyleId": "d1", "styleCode": "DEMO-001", "styleName": "示例核心商品 A（经典款）", "productCategory": "品类 A", "platformCategory": "主类目 A", "fabricCategory": "材质 A", "fabricSubcategory": "子材质 A1", "gmv": 486200, "estimatedGmv": 342800, "estimatedAmount": 328400, "paidQuantity": 412, "refundRate": 0.285, "forecastProfit": 152400, "estimatedProfit": 146200, "shippedAmount": 398000, "pendingAmount": 42000, "confirmedAmount": 310200, "preShipRefundAmount": 46200, "postShipRefundAmount": 69600, "returnInTransitAmount": 14800, "shippedQuantity": 338, "pendingQuantity": 36, "confirmedQuantity": 264, "netSalesQuantity": 278, "salesCostAmount": 176000, "salesCostCoverage": 1.0, "completion": {"gmvCompleted": 384000, "gmvPending": 102200, "gsvCompleted": 298000, "gsvPending": 44800}},
    {"canonicalStyleId": "d2", "styleCode": "DEMO-002", "styleName": "示例核心商品 B（主推款）", "productCategory": "品类 B", "platformCategory": "主类目 B", "fabricCategory": "材质 B", "fabricSubcategory": "子材质 B1", "gmv": 392400, "estimatedGmv": 268400, "estimatedAmount": 254100, "paidQuantity": 518, "refundRate": 0.341, "forecastProfit": 108200, "estimatedProfit": 102400, "shippedAmount": 318000, "pendingAmount": 34000, "confirmedAmount": 241000, "preShipRefundAmount": 40400, "postShipRefundAmount": 63900, "returnInTransitAmount": 19200, "shippedQuantity": 420, "pendingQuantity": 45, "confirmedQuantity": 318, "netSalesQuantity": 336, "salesCostAmount": 145900, "salesCostCoverage": 1.0, "completion": {"gmvCompleted": 312000, "gmvPending": 80400, "gsvCompleted": 236000, "gsvPending": 32400}},
    {"canonicalStyleId": "d3", "styleCode": "DEMO-003", "styleName": "示例核心商品 C（基础款）", "productCategory": "品类 C", "platformCategory": "主类目 C", "fabricCategory": "材质 A", "fabricSubcategory": "子材质 A2", "gmv": 284600, "estimatedGmv": 212000, "estimatedAmount": 204800, "paidQuantity": 962, "refundRate": 0.242, "forecastProfit": 96400, "estimatedProfit": 92100, "shippedAmount": 246000, "pendingAmount": 18000, "confirmedAmount": 196400, "preShipRefundAmount": 20600, "postShipRefundAmount": 41200, "returnInTransitAmount": 8400, "shippedQuantity": 830, "pendingQuantity": 62, "confirmedQuantity": 664, "netSalesQuantity": 692, "salesCostAmount": 108400, "salesCostCoverage": 1.0, "completion": {"gmvCompleted": 240000, "gmvPending": 44600, "gsvCompleted": 189000, "gsvPending": 23000}},
    {"canonicalStyleId": "d4", "styleCode": "DEMO-004", "styleName": "示例核心商品 D（季节款）", "productCategory": "品类 B", "platformCategory": "主类目 B", "fabricCategory": "材质 B", "fabricSubcategory": "子材质 B1", "gmv": 248900, "estimatedGmv": 161200, "estimatedAmount": 152800, "paidQuantity": 194, "refundRate": 0.364, "forecastProfit": 68400, "estimatedProfit": 64200, "shippedAmount": 196000, "pendingAmount": 24800, "confirmedAmount": 144000, "preShipRefundAmount": 28100, "postShipRefundAmount": 43200, "returnInTransitAmount": 11600, "shippedQuantity": 153, "pendingQuantity": 19, "confirmedQuantity": 112, "netSalesQuantity": 119, "salesCostAmount": 84400, "salesCostCoverage": 1.0, "completion": {"gmvCompleted": 192000, "gmvPending": 56900, "gsvCompleted": 138000, "gsvPending": 23200}},
    {"canonicalStyleId": "d5", "styleCode": "DEMO-005", "styleName": "示例核心商品 E（常青款）", "productCategory": "品类 D", "platformCategory": "主类目 D", "fabricCategory": "材质 C", "fabricSubcategory": "子材质 C1", "gmv": 196400, "estimatedGmv": 146800, "estimatedAmount": 141200, "paidQuantity": 496, "refundRate": 0.258, "forecastProfit": 64800, "estimatedProfit": 61900, "shippedAmount": 172000, "pendingAmount": 11200, "confirmedAmount": 134000, "preShipRefundAmount": 13200, "postShipRefundAmount": 30800, "returnInTransitAmount": 5600, "shippedQuantity": 434, "pendingQuantity": 28, "confirmedQuantity": 338, "netSalesQuantity": 356, "salesCostAmount": 76400, "salesCostCoverage": 1.0, "completion": {"gmvCompleted": 166000, "gmvPending": 30400, "gsvCompleted": 129000, "gsvPending": 17800}},
]


class ReusableThreadingServer(socketserver.ThreadingTCPServer):
    allow_reuse_address = True
    daemon_threads = True


def render_login_html() -> bytes:
    raw = (LOGIN_DIR / "login.html").read_text("utf-8")
    try:
        from jinja2 import Template  # type: ignore

        html = Template(raw).render(
            platform_enabled=True,
            feishu_configured=True,
            feishu_app_id="demo_sso_app",
            base_path="/business-ai",
            return_to="/",
            logged_out=False,
            feishu_unbound=False,
            pending_feishu=None,
            error="",
            csrf_token="demo-csrf",
            feishu_bind_token="",
        )
        return html.encode("utf-8")
    except Exception:
        repls = {
            "{{ '经营数据平台' if platform_enabled else 'BI Insight' }}": "经营数据平台",
            "{{ base_path }}": "/business-ai",
            "{{ 'true' if platform_enabled else 'false' }}": "true",
            "{{ 'true' if feishu_configured else 'false' }}": "true",
            "{{ feishu_app_id or '' }}": "demo_sso_app",
            "{{ return_to or '/' }}": "/",
            "{{ 'true' if logged_out else 'false' }}": "false",
            "{{ 'true' if feishu_unbound else 'false' }}": "false",
            "{{ 'true' if error else 'false' }}": "false",
            "{{ '/' if platform_enabled else base_path + '/' }}": "/",
            "{{ '看板 · 分析 · 团队协作' if platform_enabled else '多 Agent 经营分析' }}": "看板 · 分析 · 团队协作",
            "{{ '面向商品与经营团队' if platform_enabled else '专为多渠道经营分析打造' }}": "面向商品与经营团队",
            "{{ '企业 SSO 免登 · 统一权限管控' if platform_enabled else '证据可追溯 · 人工最终审核' }}": "企业 SSO 免登 · 统一权限管控",
            "{{ '欢迎回到 经营数据平台' if platform_enabled else '欢迎回到工作台' }}": "欢迎回到 经营数据平台",
            "{{ '使用企业 SSO 或平台账号，进入已授权的业务板块。' if platform_enabled else '登录账号，和你的 Agent 团队开始协作。' }}": "使用企业 SSO 或平台账号，进入已授权的业务板块。",
            "{{ '/login' if platform_enabled else base_path + '/login' }}": "/login",
            "{{ csrf_token }}": "demo-csrf",
            "{{ return_to }}": "/",
            "{{ feishu_bind_token or '' }}": "",
            "{{ '输入你的平台账号' if platform_enabled else '输入你的工作台账号' }}": "输入你的平台账号",
            "{{ '验证账号密码并绑定企业 SSO' if pending_feishu else ('登录平台' if platform_enabled else '登录工作台') }}": "登录平台",
            "{{ '如需开通账号或调整权限，请联系管理员。' if platform_enabled else '账号由管理员提供，所有审核操作均记录操作人。' }}": "如需开通账号或调整权限，请联系管理员。",
        }
        html = raw
        for k, v in repls.items():
            html = html.replace(k, v)
        html = re.sub(r"\{%\s*else\s*%\}.*?\{%\s*endif\s*%\}", "", html, count=1, flags=re.S)
        html = re.sub(r"\{%\s*if logged_out\s*%\}.*?\{%\s*endif\s*%\}", "", html, flags=re.S)
        html = re.sub(r"\{%\s*if error\s*%\}.*?\{%\s*endif\s*%\}", "", html, flags=re.S)
        html = html.replace("{% if not pending_feishu %}hidden{% endif %}", "hidden")
        html = re.sub(r"\{%.*?%\}", "", html)
        html = re.sub(r"\{\{.*?\}\}", "", html)
        return html.encode("utf-8")


class PreviewHandler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, fmt, *args):
        pass

    def read_json(self):
        try:
            n = int(self.headers.get("Content-Length", "0"))
        except ValueError:
            n = 0
        if n <= 0:
            return {}
        try:
            return json.loads(self.rfile.read(n).decode("utf-8"))
        except Exception:
            return {}

    def send_bytes(self, data: bytes, ctype: str, code: int = 200, extra=None):
        try:
            self.send_response(code)
            self.send_header("Content-Type", ctype)
            self.send_header("Content-Length", str(len(data)))
            self.send_header("Cache-Control", "no-cache")
            if extra:
                for k, v in extra.items():
                    self.send_header(k, v)
            self.end_headers()
            self.wfile.write(data)
        except (BrokenPipeError, ConnectionAbortedError, ConnectionResetError):
            pass

    def send_json(self, obj, code: int = 200):
        self.send_bytes(json.dumps(obj, ensure_ascii=False).encode("utf-8"), "application/json; charset=utf-8", code)

    def do_POST(self):
        if urllib.parse.urlparse(self.path).path == "/login":
            self.send_response(302)
            self.send_header("Location", "/")
            self.end_headers()
            return
        self.handle_api("POST")

    def do_PUT(self):
        self.handle_api("PUT")

    def do_PATCH(self):
        self.handle_api("PATCH")

    def do_DELETE(self):
        self.handle_api("DELETE")

    def do_GET(self):
        p = urllib.parse.urlparse(self.path).path
        if p.startswith("/api/") or p.startswith("/business-ai/api/"):
            return self.handle_api("GET")
        if p == "/login":
            return self.send_bytes(render_login_html(), "text/html; charset=utf-8")
        if p == "/business-ai/static/login.css":
            return self.send_bytes((LOGIN_DIR / "login.css").read_bytes(), "text/css; charset=utf-8")
        if p == "/business-ai/static/feishu-login.js":
            js = b"document.addEventListener('DOMContentLoaded',()=>{const b=document.getElementById('feishu-login-btn');if(b)b.addEventListener('click',()=>{location.href='/';});});"
            return self.send_bytes(js, "application/javascript; charset=utf-8")

        rel = p.lstrip("/")
        target = (PUBLIC_DIR / rel).resolve()
        if rel and target.is_file() and str(target).startswith(str(PUBLIC_DIR.resolve())):
            ext = target.suffix.lower()
            ctype = {
                ".js": "application/javascript; charset=utf-8",
                ".css": "text/css; charset=utf-8",
                ".svg": "image/svg+xml",
                ".woff2": "font/woff2",
                ".html": "text/html; charset=utf-8",
            }.get(ext, "application/octet-stream")
            return self.send_bytes(target.read_bytes(), ctype)
        return self.send_bytes((PUBLIC_DIR / "index.html").read_bytes(), "text/html; charset=utf-8")

    def handle_api(self, method: str):
        parsed = urllib.parse.urlparse(self.path)
        p = parsed.path
        q = urllib.parse.parse_qs(parsed.query)
        body = self.read_json() if method in ("POST", "PUT", "PATCH") else {}

        # Platform & Auth
        if p == "/api/v1/auth/methods":
            return self.send_json({"platform": True, "password": True, "feishu": True})
        if p == "/api/v1/platform/session":
            return self.send_json({
                "csrf_token": "demo-csrf",
                "user": {
                    "id": "demo-u1",
                    "username": "demo_admin",
                    "display_name": "演示管理员",
                    "remark": "本地演示账号",
                    "created_at": "2026-01-01",
                    "is_admin": True,
                },
                "permissions": [
                    "cockpit.view", "cockpit.export", "inventory.view", "market.view",
                    "competitors.view", "products.view", "business_ai.view", "business_ai.run",
                    "accounts.manage", "audit.view", "settings.connections.manage",
                    "settings.operations.manage", "settings.team.manage", "settings.sources.manage",
                ],
                "security_policy": {"password_min_length": 8},
            })
        if p == "/api/v1/platform/modules":
            return self.send_json({"items": [
                {"id": "cockpit", "label": "款式经营", "path": "/", "enabled": True, "accessible": True},
                {"id": "inventory", "label": "进销存", "path": "/inventory/", "enabled": True, "accessible": True},
                {"id": "business_ai", "label": "AI 工作台", "path": "/business-ai/workspace/", "enabled": True, "accessible": True},
                {"id": "competitors", "label": "竞对追踪", "path": "/competitors/", "enabled": True, "accessible": True},
                {"id": "market", "label": "类目趋势", "path": "/market/", "enabled": True, "accessible": True},
                {"id": "products", "label": "产品", "path": "/products/", "enabled": True, "accessible": True},
            ]})
        if p in ("/api/v1/platform/activity/page", "/api/v1/platform/account/password"):
            return self.send_json({"ok": True})

        # Cockpit
        if p == "/api/v1/cockpit/refresh":
            return self.send_json({"canRefresh": True, "stage": "idle", "running": False, "lastFinishedAt": "2026-12-30 08:15"})
        if p == "/api/v1/cockpit/export":
            lines = ["款号,商品名称,主类目,支付GMV,有效GSV,预测毛利,支付件数,退货率"]
            for r in DEMO_STYLES:
                lines.append(f"{r['styleCode']},{r['styleName']},{r['platformCategory']},{r['gmv']},{r['estimatedAmount']},{r['forecastProfit']},{r['paidQuantity']},{r['refundRate']:.3f}")
            return self.send_bytes(("\ufeff" + "\n".join(lines)).encode("utf-8"), "text/csv; charset=utf-8", 200, {"Content-Disposition": 'attachment; filename="demo-cockpit.csv"'})
        if p == "/api/v1/cockpit/query":
            rows = list(DEMO_STYLES)
            kw = (body.get("search") or "").strip().lower()
            if kw:
                rows = [r for r in rows if kw in r["styleCode"].lower() or kw in r["styleName"].lower()]
            if body.get("productCategories"):
                rows = [r for r in rows if r["productCategory"] in body["productCategories"]]
            if body.get("platformCategories"):
                rows = [r for r in rows if r["platformCategory"] in body["platformCategories"]]
            if body.get("fabricCategories"):
                rows = [r for r in rows if r["fabricCategory"] in body["fabricCategories"]]
            sort_by = body.get("sortBy") or "gmv"
            rows.sort(key=lambda x: x.get(sort_by) or 0, reverse=(body.get("sortOrder") or "desc") != "asc")
            return self.send_json({
                "revision": {"publication": {"batchId": "demo-b1", "businessDate": "2026-12-29", "publishedAt": "2026-12-30 08:15", "warnings": {"invalidStyleRows": 0, "missingCostRows": 0, "negativeGsvRows": 0}}},
                "kpis": {
                    "styleCount": 148, "productCount": 312,
                    "gmv": 2846920, "agencyGmv": 195400, "estimatedAmount": 1924580,
                    "estimatedProfit": 792140, "costedEstimatedProfit": 792140, "salesCostAmount": 1132440,
                    "salesCostCoverage": 1.0, "confirmedProfit": 684200, "confirmedCostCoverage": 1.0,
                    "paidQuantity": 4380, "netSalesQuantity": 2840, "shippedQuantity": 3420, "pendingQuantity": 420, "confirmedQuantity": 2710,
                    "shippedAmount": 2210400, "pendingAmount": 318000, "confirmedAmount": 1842000,
                    "refundAmount": 922340, "preShipRefundAmount": 318200, "postShipRefundAmount": 604140, "returnInTransitAmount": 84200, "refundRate": 0.324,
                    "completion": {"gmvCompleted": 2106700, "gmvPending": 740220, "gsvCompleted": 1620400, "gsvPending": 304180, "profitCompleted": 672000, "profitPending": 120140, "salesCompleted": 3320, "salesPending": 1060},
                },
                "gmvForecast": {
                    "estimatedGmv": 2085600, "forecastProfit": 834000,
                    "breakdown": {"pendingShipEstGsv": 182400, "shippedObsEstGsv": 282800, "expectedAdditionalShipAmt": 248000, "shippedObsAmt": 392000},
                    "profitBreakdown": {"completedProfit": 672000, "estimatedPendingProfit": 162000, "completedCost": 948000, "estimatedPendingCost": 184440},
                },
                "filterOptions": {
                    "productCategories": ["品类 A", "品类 B", "品类 C", "品类 D"],
                    "platformCategories": ["主类目 A", "主类目 B", "主类目 C", "主类目 D"],
                    "fabricCategories": ["材质 A", "材质 B", "材质 C"],
                    "fabricSubcategories": ["子材质 A1", "子材质 A2", "子材质 B1", "子材质 C1"],
                    "channels": ["渠道一", "渠道二", "渠道三", "渠道四"],
                    "suppliers": ["供应商甲", "供应商乙", "供应商丙"],
                },
                "total": len(rows),
                "rows": rows,
                "nextCursor": None,
            })
        if p == "/api/v1/cockpit/trend":
            return self.send_json({
                "points": [
                    {"businessDate": f"2026-12-{23+i:02d}", "platformCategory": "主类目 A", "gmv": 360000 + i * 24000, "estimatedAmount": 245000 + i * 16000, "estimatedProfit": 102000 + i * 7000, "paidQuantity": 560 + i * 38}
                    for i in range(7)
                ],
                "channels": [
                    {"channel": "渠道一", "gmv": 1420000}, {"channel": "渠道二", "gmv": 742000},
                    {"channel": "渠道三", "gmv": 468000}, {"channel": "渠道四", "gmv": 216920},
                ],
                "categoryCompare": {"mom": {"dateFrom": "2026-12-16", "dateTo": "2026-12-22", "totals": {"gmv": 2405000, "agencyGmv": 162000, "estimatedAmount": 1685000, "estimatedProfit": 722000, "paidQuantity": 3890}}},
            })

        # Style Detail / Production / Development
        m = re.match(r"^/api/v1/styles/([^/]+)(?:/(production|development))?$", p)
        if m:
            sid, sub = m.group(1), m.group(2)
            base = next((r for r in DEMO_STYLES if r["canonicalStyleId"] == sid), DEMO_STYLES[0])
            if sub == "production":
                return self.send_json({
                    "nodeGroups": [{"productIds": ["SPU-DEMO-01"], "orderDate": "2026-11-18", "marketingSampleDate": "2026-11-24", "midSampleDate": "2026-12-03", "midSampleResult": "通过", "warehouseDate": "2026-12-12", "differenceQuantity": 4, "updatedAt": "2026-12-29 14:20"}],
                    "confirmedTotals": {"quantity": 620, "receivedQuantity": 580, "returnedQuantity": 8},
                    "purchaseOrders": [{
                        "orderNumber": "PO-DEMO-001", "externalNumber": "EXT-001", "status": "部分入库", "receiveStatus": "已收 93%",
                        "supplier": "供应商甲", "purchaser": "采购员 A", "quantity": 620, "receivedQuantity": 580, "returnedQuantity": 8,
                        "orderDate": "2026-11-18", "confirmedAt": "2026-11-19", "updatedAt": "2026-12-29 10:15",
                        "items": [
                            {"skuCode": f"{base['styleCode']}-C1-S", "status": "已审核", "receiveStatus": "全部入库", "quantity": 220, "receivedQuantity": 220, "returnedQuantity": 0, "price": 320.0, "taxRate": 0.13, "deliveryStatus": 2, "deliveryDate": "2026-12-10", "qualityQuantity": 220, "qualityPassedQuantity": 218, "qualityDefectiveQuantity": 2},
                            {"skuCode": f"{base['styleCode']}-C1-M", "status": "已审核", "receiveStatus": "部分入库", "quantity": 400, "receivedQuantity": 360, "returnedQuantity": 8, "price": 320.0, "taxRate": 0.13, "deliveryStatus": 1, "deliveryDate": "2027-01-03", "qualityQuantity": 360, "qualityPassedQuantity": 354, "qualityDefectiveQuantity": 6},
                        ],
                    }],
                })
            if sub == "development":
                return self.send_json({
                    "records": [{
                        "id": "DEV-001", "name": base["styleName"], "styleCode": base["styleCode"], "supplierStyleCode": "SUP-001",
                        "supplier": "供应商甲", "brand": "演示品牌", "buyer": "设计师 A",
                        "fabric": base["fabricSubcategory"], "ingredient": "示例成分说明", "lining": "示例里料", "craft": "标准工艺",
                        "color": "色号 A / 色号 B", "sizes": ["S", "M", "L"], "materialDescription": "脱敏示例材质说明",
                        "auditStatus": "核价通过", "currentStage": "大货交付", "currentStatus": "已首单",
                        "submittedAt": "2026-11-02", "selectedAt": "2026-11-06", "pricedAt": "2026-11-12", "enabled": True,
                        "sampleStatus": "已收齐", "sampleQuantity": 4, "sentSampleQuantity": 4, "sampleColor": "色号 A", "sampleSizes": ["S", "M"],
                        "sampleReceivedAt": "2026-11-10", "originalPrice": 350.0, "costPrice": 320.0, "taxInclusivePrice": 361.6,
                        "processingCost": 100.0, "processingCostWithTax": 113.0,
                        "firstOrderQuantity": 620, "orderedAt": "2026-11-18", "deliveryFrom": "2026-12-10", "deliveryTo": "2026-12-20",
                        "purchaseOrderNumber": "PO-DEMO-001", "deliveryStatus": "部分交货", "orderCancelled": False,
                        "createdAt": "2026-11-02 11:00", "updatedAt": "2026-12-28 16:00", "historical": False,
                    }]
                })
            return self.send_json({
                "style": {k: base[k] for k in ("canonicalStyleId", "styleCode", "styleName", "productCategory", "platformCategory", "fabricCategory", "fabricSubcategory")},
                "sales": [
                    {
                        "businessDate": f"2026-12-{23+i:02d}",
                        "gmv": round(base["gmv"] / 7 * (0.88 + i * 0.04)),
                        "estimatedAmount": round(base["estimatedAmount"] / 7 * (0.88 + i * 0.04)),
                        "estimatedProfit": round(base["estimatedProfit"] / 7 * (0.88 + i * 0.04)),
                        "confirmedProfit": round(base["estimatedProfit"] / 7 * 0.82),
                        "salesCostAmount": round(base["salesCostAmount"] / 7),
                        "salesCostCoverage": 1.0,
                        "paidQuantity": max(10, round(base["paidQuantity"] / 7)),
                        "netSalesQuantity": max(6, round(base["netSalesQuantity"] / 7)),
                        "shippedQuantity": max(8, round(base["shippedQuantity"] / 7)),
                        "pendingQuantity": max(1, round(base["pendingQuantity"] / 7)),
                        "confirmedQuantity": max(6, round(base["confirmedQuantity"] / 7)),
                        "refundQuantity": 15, "preShipRefundQuantity": 4, "postShipRefundQuantity": 11, "returnInTransitQuantity": 3,
                        "shippedAmount": round(base["shippedAmount"] / 7), "pendingAmount": round(base["pendingAmount"] / 7),
                        "confirmedAmount": round(base["confirmedAmount"] / 7), "refundAmount": round((base["preShipRefundAmount"] + base["postShipRefundAmount"]) / 7),
                        "preShipRefundAmount": round(base["preShipRefundAmount"] / 7), "postShipRefundAmount": round(base["postShipRefundAmount"] / 7),
                        "returnInTransitAmount": round(base["returnInTransitAmount"] / 7), "refundRate": base["refundRate"],
                    }
                    for i in range(7)
                ],
                "inventory": {
                    "snapshotDate": "2026-12-29", "skuCount": 3, "warehouseCount": 2,
                    "availableStock": 186, "inventoryValue": 59520,
                    "qualityInspectionQuantity": 18, "qualityInspectionValue": 5760,
                    "salesReturnQuantity": 24, "salesReturnValue": 7680,
                    "defectiveQuantity": 3, "defectiveValue": 960,
                    "incomingQuantity": 40, "incomingValue": 12800,
                    "sampleQuantity": 6, "repairQuantity": 2,
                    "virtualQuantity": 0, "virtualValue": 0,
                    "procurementInTransitQuantity": 260, "procurementInTransitValue": 83200,
                    "returnInTransitQuantity": 19, "returnInTransitValue": 6080,
                    "items": [
                        {"warehouse": "一号主仓", "color": "色号 A", "size": "S", "skuCode": f"{base['styleCode']}-C1-S", "specification": "色号 A/S", "availableStock": 74, "qualityInspectionQuantity": 8, "salesReturnQuantity": 10, "defectiveQuantity": 1, "incomingQuantity": 20, "sampleQuantity": 2, "repairQuantity": 0, "virtualQuantity": 0, "procurementInTransitQuantity": 120, "returnInTransitQuantity": 8},
                        {"warehouse": "一号主仓", "color": "色号 A", "size": "M", "skuCode": f"{base['styleCode']}-C1-M", "specification": "色号 A/M", "availableStock": 92, "qualityInspectionQuantity": 10, "salesReturnQuantity": 12, "defectiveQuantity": 2, "incomingQuantity": 20, "sampleQuantity": 2, "repairQuantity": 2, "virtualQuantity": 0, "procurementInTransitQuantity": 140, "returnInTransitQuantity": 11},
                        {"warehouse": "二号分仓", "color": "色号 B", "size": "L", "skuCode": f"{base['styleCode']}-C2-L", "specification": "色号 B/L", "availableStock": 20, "qualityInspectionQuantity": 0, "salesReturnQuantity": 2, "defectiveQuantity": 0, "incomingQuantity": 0, "sampleQuantity": 2, "repairQuantity": 0, "virtualQuantity": 0, "procurementInTransitQuantity": 0, "returnInTransitQuantity": 0},
                    ],
                },
            })

        # Inventory
        if p == "/api/v1/inventory/report":
            scope = q.get("warehouse", ["all"])[0]
            mul = {"all": 1.0, "self": 0.78, "external": 0.14, "sample": 0.05, "auxiliary": 0.03}.get(scope, 1.0)
            return self.send_json({
                "date": "2026-12-29",
                "cards": [
                    {"label": "主仓库存", "amount": round(4912800 * mul), "qty": round(18420 * mul), "date": "2026-12-29", "note": "最新台账期末"},
                    {"label": "采购在途", "amount": round(1864000 * mul), "qty": round(6850 * mul), "date": "2026-12-29", "note": "最新库存快照"},
                    {"label": "待发订单", "amount": round(742000 * mul), "qty": round(2410 * mul), "scope": "all", "note": "全量待发"},
                    {"label": "今日发货", "amount": round(226000 * mul), "qty": round(750 * mul), "date": "2026-12-30", "note": "北京时间实际发货"},
                    {"label": "昨日发货", "amount": round(205000 * mul), "qty": round(680 * mul), "date": "2026-12-29", "note": "北京时间实际发货"},
                ],
                "categories": [
                    {"label": "主类目 A", "amount": 842000, "qty": 2140},
                    {"label": "主类目 B", "amount": 524000, "qty": 1480},
                    {"label": "主类目 C", "amount": 362000, "qty": 2420},
                    {"label": "未分类", "amount": 136000, "qty": 810},
                ],
                "suppliers": [
                    {"label": "供应商甲", "amount": 612000, "qty": 1820},
                    {"label": "供应商乙", "amount": 484000, "qty": 1610},
                    {"label": "供应商丙", "amount": 398000, "qty": 2180},
                ],
            })
        if p == "/api/v1/inventory/analysis":
            sec = q.get("section", ["metadata"])[0]
            if sec == "metadata":
                return self.send_json({"ranges": {"day": {"first": "2026-12-01", "last": "2026-12-29"}, "week": {"first": "2026-10-01", "last": "2026-12-29"}, "month": {"first": "2026-01-01", "last": "2026-12-29"}, "sales": {"first": "2026-11-01", "last": "2026-12-29"}, "stock": {"first": "2026-12-01", "last": "2026-12-29"}}})
            if sec == "movement":
                return self.send_json({"rows": [
                    {"周期开始日期": "2026-12-23", "周期结束日期": "2026-12-29", "状态": "已上新2.0", "期初货值": 2840000, "总进货值": 920000, "采购进仓货值": 640000, "调拨入货值加其他退货值": 80000, "销售退货货值": 200000, "总出货值": -840000, "采购退仓货值": -60000, "调拨出货值加其他出货值": -40000, "销售出仓货值": -740000, "期末货值": 2920000, "变动": 80000},
                    {"周期开始日期": "2026-12-23", "周期结束日期": "2026-12-29", "状态": "已上新1.0", "期初货值": 1460000, "总进货值": 340000, "采购进仓货值": 220000, "调拨入货值加其他退货值": 30000, "销售退货货值": 90000, "总出货值": -410000, "采购退仓货值": -20000, "调拨出货值加其他出货值": -30000, "销售出仓货值": -360000, "期末货值": 1390000, "变动": -70000},
                    {"周期开始日期": "2026-12-23", "周期结束日期": "2026-12-29", "状态": "未上新", "期初货值": 540000, "总进货值": 180000, "采购进仓货值": 180000, "调拨入货值加其他退货值": 0, "销售退货货值": 0, "总出货值": -117200, "采购退仓货值": 0, "调拨出货值加其他出货值": -117200, "销售出仓货值": 0, "期末货值": 602800, "变动": 62800},
                ]})
            if sec == "sales":
                return self.send_json({"rows": [
                    {"期间": f"2026-W{48+i}", "总商品金额": 2100000 + i * 140000, "已发货_金额": 1620000 + i * 110000, "待发货_金额": 190000, "发货前退款_金额": 210000, "发货后退款_金额": 310000, "总商品数量": 3200 + i * 180, "已发货_数量": 2480 + i * 140, "待发货_数量": 290, "发货前退款_数量": 310, "发货后退款_数量": 460, "退货在途_数量": 120}
                    for i in range(5)
                ]})
            if sec == "purchase":
                return self.send_json({"total": 3, "hasNext": False, "rows": [
                    {"品类": "主类目 A", "款号": "DEMO-001", "供应商": "供应商甲", "在途货值": 100880, "在途件数": 260},
                    {"品类": "主类目 B", "款号": "DEMO-002", "供应商": "供应商乙", "在途货值": 84600, "在途件数": 300},
                    {"品类": "主类目 C", "款号": "DEMO-003", "供应商": "供应商丙", "在途货值": 48200, "在途件数": 400},
                ]})
            if sec == "stock":
                return self.send_json({"total": 3, "hasNext": False, "rows": [
                    {"款号": "DEMO-001", "平台大类": "主类目 A", "数量": 186, "货值": 72168},
                    {"款号": "DEMO-002", "平台大类": "主类目 B", "数量": 420, "货值": 118440},
                    {"款号": "DEMO-003", "平台大类": "主类目 C", "数量": 640, "货值": 76800},
                ]})
            if sec == "waiting":
                return self.send_json({"total": 3, "hasNext": False, "rows": [
                    {"款号": "DEMO-002", "待发件数": 45, "待发货值": 34000},
                    {"款号": "DEMO-001", "待发件数": 36, "待发货值": 42000},
                    {"款号": "DEMO-003", "待发件数": 62, "待发货值": 18000},
                ]})
            if sec == "ledger":
                return self.send_json({"total": 2, "hasNext": False, "rows": [
                    {"style": "DEMO-001", "name": "示例核心商品 A", "spec": "色号 A / M", "supplier": "供应商甲", "opening": 88, "purchased": 40, "shipped": 54, "closing": 74},
                    {"style": "DEMO-002", "name": "示例核心商品 B", "spec": "色号 B / S", "supplier": "供应商乙", "opening": 160, "purchased": 80, "shipped": 64, "closing": 176},
                ]})
            return self.send_json({"rows": [], "total": 0})

        # Competitors
        if p == "/api/v1/competitors/overview":
            return self.send_json({
                "week": "2026-W52", "selectedIds": ["b1", "b2"], "latestDate": "2026-12-29",
                "entities": [{"id": "b1", "name": "竞品品牌 A"}, {"id": "b2", "name": "竞品品牌 B"}, {"id": "b3", "name": "竞品品牌 C"}, {"id": "b4", "name": "竞品品牌 D"}],
                "rows": [
                    {"id": "b1", "name": "竞品品牌 A", "values": {"amount": 4820000, "volume": 12400, "unitPrice": 388.7, "productCount": 642, "authorCount": 48, "liveCount": 64, "videoCount": 142}, "growth": {"amount": 0.142, "volume": 0.118, "unitPrice": 0.021}},
                    {"id": "b2", "name": "竞品品牌 B", "values": {"amount": 3640000, "volume": 4820, "unitPrice": 755.2, "productCount": 284, "authorCount": 22, "liveCount": 31, "videoCount": 86}, "growth": {"amount": 0.214, "volume": 0.192, "unitPrice": 0.018}},
                    {"id": "b3", "name": "竞品品牌 C", "values": {"amount": 2180000, "volume": 5120, "unitPrice": 425.8, "productCount": 318, "authorCount": 19, "liveCount": 28, "videoCount": 64}, "growth": {"amount": -0.046, "volume": -0.032, "unitPrice": -0.014}},
                    {"id": "b4", "name": "竞品品牌 D", "values": {"amount": 2940000, "volume": 2410, "unitPrice": 1219.9, "productCount": 196, "authorCount": 14, "liveCount": 18, "videoCount": 42}, "growth": {"amount": 0.088, "volume": 0.064, "unitPrice": 0.022}},
                ],
                "series": [
                    {"id": "b1", "name": "竞品品牌 A", "points": [{"period": f"W{47+i}", "values": {"amount": 4100000 + i * 140000, "volume": 10800 + i * 320, "unitPrice": 380 + i * 1.8}} for i in range(6)]},
                    {"id": "b2", "name": "竞品品牌 B", "points": [{"period": f"W{47+i}", "values": {"amount": 2900000 + i * 150000, "volume": 4100 + i * 140, "unitPrice": 738 + i * 3.2}} for i in range(6)]},
                ],
                "breakdowns": {
                    "categories": [{"label": "主类目 A", "amount": 1820000, "amountShare": 0.38}, {"label": "主类目 B", "amount": 1440000, "amountShare": 0.30}, {"label": "主类目 C", "amount": 920000, "amountShare": 0.19}],
                    "channels": [{"label": "自营直播", "amount": 2840000, "amountShare": 0.59}, {"label": "合作推广", "amount": 1220000, "amountShare": 0.25}, {"label": "货架商品卡", "amount": 760000, "amountShare": 0.16}],
                    "priceBands": [{"label": "200-400", "amount": 1240000}, {"label": "400-700", "amount": 1980000}, {"label": "700-1200", "amount": 1120000}, {"label": "1200+", "amount": 480000}],
                },
            })
        if p == "/api/v1/competitors/products":
            return self.send_json({
                "total": 3, "categories": ["主类目 A", "主类目 B", "主类目 C"],
                "items": [
                    {"id": "cp1", "brandId": "b1", "title": "竞品示例单品 01", "category": "主类目 A", "shopName": "品牌 A 旗舰店", "price": 799.0, "unitPrice": 742.5, "amount": 864000, "volume": 1164, "growth": 0.284, "url": "https://shop.example.com/item/cp1"},
                    {"id": "cp2", "brandId": "b1", "title": "竞品示例单品 02", "category": "主类目 B", "shopName": "品牌 A 旗舰店", "price": 599.0, "unitPrice": 558.0, "amount": 692000, "volume": 1240, "growth": 0.162, "url": "https://shop.example.com/item/cp2"},
                    {"id": "cp3", "brandId": "b1", "title": "竞品示例单品 03", "category": "主类目 C", "shopName": "品牌 A 官方店", "price": 299.0, "unitPrice": 276.0, "amount": 418000, "volume": 1514, "growth": -0.042, "url": "https://shop.example.com/item/cp3"},
                ],
            })
        if p.startswith("/api/v1/competitors/products/"):
            return self.send_json({
                "product": {"id": "cp1", "title": "竞品示例单品 01", "url": "https://shop.example.com/item/cp1"},
                "trend": [{"period": f"W{47+i}", "amount": 580000 + i * 58000, "volume": 780 + i * 78} for i in range(6)],
                "channels": [
                    {"label": "自营直播", "amount": 518000, "volume": 698, "amountShare": 0.60},
                    {"label": "合作推广", "amount": 216000, "volume": 291, "amountShare": 0.25},
                    {"label": "货架商品卡", "amount": 130000, "volume": 175, "amountShare": 0.15},
                ],
            })
        if p == "/api/v1/competitors/live/overview":
            return self.send_json({
                "dateFrom": "2026-12-01", "dateTo": "2026-12-29", "selectedIds": ["a1", "a2"], "latestDate": "2026-12-29",
                "entities": [{"id": "a1", "name": "示例直播间 A"}, {"id": "a2", "name": "示例直播间 B"}, {"id": "a3", "name": "示例直播间 C"}],
                "rows": [
                    {"id": "a1", "name": "示例直播间 A", "values": {"amount": 3120000, "volume": 8420, "liveCount": 26, "viewers": 1420000, "peak": 12400, "gpm": 2197, "uvValue": 2.20}, "growth": {"amount": 0.168, "volume": 0.142, "viewers": 0.094}},
                    {"id": "a2", "name": "示例直播间 B", "values": {"amount": 2680000, "volume": 3640, "liveCount": 18, "viewers": 980000, "peak": 9600, "gpm": 2734, "uvValue": 2.73}, "growth": {"amount": 0.224, "volume": 0.188, "viewers": 0.122}},
                    {"id": "a3", "name": "示例直播间 C", "values": {"amount": 1480000, "volume": 3120, "liveCount": 12, "viewers": 640000, "peak": 6800, "gpm": 2312, "uvValue": 2.31}, "growth": {"amount": -0.031, "volume": -0.018, "viewers": 0.041}},
                ],
                "series": [
                    {"id": "a1", "name": "示例直播间 A", "points": [{"period": f"2026-12-{20+i:02d}", "values": {"amount": 340000 + i * 22000, "volume": 920 + i * 50}, "previousYear": {"values": {"amount": 280000 + i * 18000}}} for i in range(10)]},
                    {"id": "a2", "name": "示例直播间 B", "points": [{"period": f"2026-12-{20+i:02d}", "values": {"amount": 290000 + i * 26000, "volume": 390 + i * 35}, "previousYear": {"values": {"amount": 230000 + i * 19000}}} for i in range(10)]},
                ],
            })
        if p == "/api/v1/competitors/live/records":
            return self.send_json({
                "total": 2,
                "items": [
                    {"id": "room-001", "date": "2026-12-29", "title": "年末核心品类专场（示例）", "beginTime": "18:00", "finishTime": "23:30", "duration": 19800, "amount": 486000, "volume": 1280, "viewers": 186000, "peak": 11800, "productCount": 68, "residence": 94},
                    {"id": "room-002", "date": "2026-12-28", "title": "新品专题日播（示例）", "beginTime": "19:00", "finishTime": "23:00", "duration": 14400, "amount": 342000, "volume": 960, "viewers": 142000, "peak": 9200, "productCount": 52, "residence": 88},
                ],
            })
        if re.match(r"^/api/v1/competitors/live/records/[^/]+/products$", p):
            return self.send_json({
                "updatedAt": "2026-12-30 07:30", "total": 2,
                "record": {"id": "room-001", "authorName": "示例直播间 A", "date": "2026-12-29", "title": "年末核心品类专场（示例）", "beginTime": "18:00", "finishTime": "23:30", "duration": 19800, "amount": 486000, "volume": 1280, "viewers": 186000, "peak": 11800, "residence": 94},
                "items": [
                    {"id": "lp1", "title": "示例带货单品 01", "brandName": "品牌 A", "shopName": "品牌 A 旗舰店", "sourceFields": {"v11_category": {"first": "全品类", "second": "主类目 A"}}, "amount": 168000, "volume": 224, "introduceDuration": 1440, "speakCount": 6, "url": "https://shop.example.com/item/lp1"},
                    {"id": "lp2", "title": "示例带货单品 02", "brandName": "品牌 A", "shopName": "品牌 A 旗舰店", "sourceFields": {"v11_category": {"first": "全品类", "second": "主类目 B"}}, "amount": 124000, "volume": 238, "introduceDuration": 1080, "speakCount": 5, "predicted": True},
                ],
            })

        # Market
        if p == "/api/v1/market/overview":
            cat = q.get("category", ["全品类"])[0]
            scale = {"全品类": 1.0, "子品类 A": 0.37, "子品类 B": 0.28, "子品类 C": 0.21, "子品类 D": 0.14}.get(cat, 0.5)
            return self.send_json({
                "category": cat, "latestDate": "2026-12-29", "dateFrom": "2026-12-15", "dateTo": "2026-12-29",
                "categories": [
                    {"name": "全品类", "latestDate": "2026-12-29"},
                    {"name": "子品类 A", "latestDate": "2026-12-29"},
                    {"name": "子品类 B", "latestDate": "2026-12-29"},
                    {"name": "子品类 C", "latestDate": "2026-12-29"},
                    {"name": "子品类 D", "latestDate": "2026-12-29"},
                ],
                "snapshot": {
                    "values": {"salesAmount": round(1842600 * scale), "salesQuantity": round(64200 * scale), "avgProductPrice": 287.4, "buyerCount": round(51200 * scale), "purchasesPerBuyer": 1.25, "unitsPerBuyer": 1.42, "productCount": round(14820 * scale)},
                    "growth": {"salesAmount": 0.124, "salesQuantity": 0.098, "avgProductPrice": 0.023, "buyerCount": 0.086, "purchasesPerBuyer": 0.012, "unitsPerBuyer": 0.015, "productCount": 0.032},
                    "salesAmountYoy": 0.186,
                },
                "trend": [
                    {"date": f"2026-12-{15+i:02d}", "values": {"salesAmount": round((1520000 + i * 26000) * scale), "salesQuantity": round((54000 + i * 900) * scale), "avgProductPrice": 282 + i * 0.6}, "previousYear": {"date": f"2025-12-{15+i:02d}", "values": {"salesAmount": round((1290000 + i * 21000) * scale), "salesQuantity": round((48000 + i * 700) * scale), "avgProductPrice": 274 + i * 0.5}}}
                    for i in range(14)
                ],
                "rows": [
                    {"category": "子品类 A", "values": {"salesAmount": 684200, "salesQuantity": 14200, "avgProductPrice": 481.8, "buyerCount": 13100}, "growth": {"salesAmount": 0.184}, "salesAmountYoy": 0.242},
                    {"category": "子品类 B", "values": {"salesAmount": 512400, "salesQuantity": 9820, "avgProductPrice": 521.6, "buyerCount": 9140}, "growth": {"salesAmount": 0.112}, "salesAmountYoy": 0.148},
                    {"category": "子品类 C", "values": {"salesAmount": 394100, "salesQuantity": 21400, "avgProductPrice": 184.2, "buyerCount": 18600}, "growth": {"salesAmount": 0.064}, "salesAmountYoy": 0.092},
                    {"category": "子品类 D", "values": {"salesAmount": 251900, "salesQuantity": 8900, "avgProductPrice": 283.0, "buyerCount": 7820}, "growth": {"salesAmount": -0.028}, "salesAmountYoy": 0.031},
                ],
            })

        # Products Overview & Team & Groups
        if p == "/api/v1/products/overview":
            ms = ["2026-07", "2026-08", "2026-09", "2026-10", "2026-11", "2026-12"]
            return self.send_json({
                "query": {"dateFrom": "2026-07-01", "dateTo": "2026-12-30"},
                "filterOptions": {"designers": ["设计师 A", "设计师 B", "设计师 C"], "suppliers": ["供应商甲", "供应商乙", "供应商丙"], "categories": ["品类 A", "品类 B", "品类 C", "品类 D"]},
                "months": ms,
                "summary": {"draftCount": 640, "developmentCount": 420, "orderedCount": 134, "selectionRate": 0.319, "averageCycleDays": 11.4, "validCycleCount": 396, "excludedCycleCount": 24},
                "monthly": [{"month": m, "developmentCount": 60 + i * 4, "orderedCount": 18 + i * 2, "selectionRate": (18 + i * 2) / (60 + i * 4)} for i, m in enumerate(ms)],
                "suppliers": [
                    {"name": "供应商甲", "totals": {"draftCount": 180, "developmentCount": 140, "orderedCount": 52, "selectionRate": 0.371, "averageCycleDays": 9.8, "validCycleCount": 132}, "monthly": [{"month": m, "orderedCount": 7 + i} for i, m in enumerate(ms)]},
                    {"name": "供应商乙", "totals": {"draftCount": 145, "developmentCount": 112, "orderedCount": 38, "selectionRate": 0.339, "averageCycleDays": 11.2, "validCycleCount": 106}, "monthly": [{"month": m, "orderedCount": 5 + (i % 3)} for i, m in enumerate(ms)]},
                    {"name": "供应商丙", "totals": {"draftCount": 120, "developmentCount": 96, "orderedCount": 26, "selectionRate": 0.271, "averageCycleDays": 12.6, "validCycleCount": 90}, "monthly": [{"month": m, "orderedCount": 4 + (i % 2)} for i, m in enumerate(ms)]},
                ],
                "designers": [
                    {"name": "设计师 A", "gmvOnly": False, "totals": {"developmentCount": 162, "orderedCount": 58, "selectionRate": 0.358}, "monthly": [{"month": m, "developmentCount": 27, "orderedCount": 9 + (i % 2), "selectionRate": 0.35} for i, m in enumerate(ms)], "monthlyGmv": [{"month": m, "gmv": 480000 + i * 60000} for i, m in enumerate(ms)], "gmv": 3620000, "monthlyAverageGmv": 603333, "gmvPerOrdered": 62413, "selectionStatus": "met", "matchedStyleCount": 54, "unmatchedStyleCount": 4},
                    {"name": "设计师 B", "gmvOnly": False, "totals": {"developmentCount": 144, "orderedCount": 46, "selectionRate": 0.319}, "monthly": [{"month": m, "developmentCount": 24, "orderedCount": 7 + (i % 2), "selectionRate": 0.31} for i, m in enumerate(ms)], "monthlyGmv": [{"month": m, "gmv": 390000 + i * 45000} for i, m in enumerate(ms)], "gmv": 2840000, "monthlyAverageGmv": 473333, "gmvPerOrdered": 61739, "selectionStatus": "met", "matchedStyleCount": 42, "unmatchedStyleCount": 4},
                    {"name": "设计师 C", "gmvOnly": False, "totals": {"developmentCount": 114, "orderedCount": 30, "selectionRate": 0.263}, "monthly": [{"month": m, "developmentCount": 19, "orderedCount": 5, "selectionRate": 0.26} for i, m in enumerate(ms)], "monthlyGmv": [{"month": m, "gmv": 260000 + i * 30000} for i, m in enumerate(ms)], "gmv": 1980000, "monthlyAverageGmv": 330000, "gmvPerOrdered": 66000, "selectionStatus": "unmet", "matchedStyleCount": 28, "unmatchedStyleCount": 2},
                ],
                "designerGmvBoundary": 2813333,
                "gmvCoverage": {"totalGmv": 8960000, "assignedGmv": 8440000, "unassignedGmv": 520000, "styleCount": 134, "matchedStyleCount": 124, "unmatchedStyleCount": 10, "conflictingStyleCount": 0, "unownedStyleCount": 6, "monthly": [{"month": m, "totalGmv": 1200000 + i * 140000} for i, m in enumerate(ms)]},
                "categories": [
                    {"name": "品类 A", "totals": {"developmentCount": 132, "orderedCount": 48, "selectionRate": 0.364}, "springSummer": {"developmentCount": 22, "developmentShare": 0.16}, "autumnWinter": {"developmentCount": 110, "developmentShare": 0.39}},
                    {"name": "品类 B", "totals": {"developmentCount": 118, "orderedCount": 41, "selectionRate": 0.347}, "springSummer": {"developmentCount": 14, "developmentShare": 0.10}, "autumnWinter": {"developmentCount": 104, "developmentShare": 0.37}},
                    {"name": "品类 C", "totals": {"developmentCount": 98, "orderedCount": 27, "selectionRate": 0.276}, "springSummer": {"developmentCount": 56, "developmentShare": 0.40}, "autumnWinter": {"developmentCount": 42, "developmentShare": 0.15}},
                    {"name": "品类 D", "totals": {"developmentCount": 72, "orderedCount": 18, "selectionRate": 0.25}, "springSummer": {"developmentCount": 48, "developmentShare": 0.34}, "autumnWinter": {"developmentCount": 24, "developmentShare": 0.09}},
                ],
                "crossing": [
                    {"designer": "设计师 A", "category": "品类 A", "orderedCount": 24}, {"designer": "设计师 A", "category": "品类 B", "orderedCount": 18},
                    {"designer": "设计师 B", "category": "品类 A", "orderedCount": 14}, {"designer": "设计师 B", "category": "品类 B", "orderedCount": 16},
                    {"designer": "设计师 C", "category": "品类 C", "orderedCount": 14}, {"designer": "设计师 C", "category": "品类 A", "orderedCount": 10},
                ],
                "dataQuality": {"missingCycleCount": 12, "negativeCycleCount": 2, "missingDesignerCount": 1, "missingSupplierCount": 2, "missingCategoryCount": 0, "missingStyleCount": 1, "duplicateStyleCount": 0},
            })
        if p == "/api/v1/products/team":
            return self.send_json({
                "week": q.get("week", ["2026-12-21"])[0],
                "weeks": ["2026-12-21", "2026-12-14", "2026-12-07"],
                "members": [
                    {"name": "设计师 A", "totals": {"selected": 9, "samples": 18, "drafts": 26, "workshopDrafts": 8}, "details": [{"supplier": "内部版房 A", "category": "品类 A", "drafts": 8, "samples": 6, "selected": 4}, {"supplier": "供应商甲", "category": "品类 B", "drafts": 10, "samples": 8, "selected": 3}]},
                    {"name": "设计师 B", "totals": {"selected": 7, "samples": 15, "drafts": 22, "workshopDrafts": 6}, "details": [{"supplier": "内部版房 B", "category": "品类 A", "drafts": 6, "samples": 5, "selected": 2}, {"supplier": "供应商乙", "category": "品类 C", "drafts": 9, "samples": 6, "selected": 3}]},
                    {"name": "设计师 C", "totals": {"selected": 6, "samples": 14, "drafts": 19, "workshopDrafts": 4}, "details": [{"supplier": "供应商丙", "category": "品类 C", "drafts": 15, "samples": 11, "selected": 5}]},
                    {"name": "设计师 D", "totals": {"selected": 5, "samples": 11, "drafts": 16, "workshopDrafts": 3}, "details": [{"supplier": "供应商甲", "category": "品类 D", "drafts": 10, "samples": 7, "selected": 3}]},
                ],
            })
        if p == "/api/v1/products/groups":
            if method == "PUT" and isinstance(body.get("assignments"), list):
                STATE["groups_revision"] += 1
                STATE["group_assignments"] = body["assignments"]
            return self.send_json({"revision": STATE["groups_revision"], "canEdit": True, "assignments": STATE["group_assignments"]})

        # Settings & Accounts
        if p == "/api/v1/platform/configuration":
            return self.send_json({"revision": 1, "connection_catalog": [{"id": "primary", "name": "Demo LLM Gateway"}], "sections": {"connections": {"items": [{"id": "primary", "name": "Demo Gateway", "base_url": "https://api.example.com/v1", "api_key": "", "api_key_configured": True}]}, "team": {"roles": {"sales": {"connection_id": "primary", "model": "demo-model-pro", "timeout": 90, "constraints": "", "skills": []}}}, "sources": {"items": {"internal": {"host": "db.example.internal", "port": 3306, "username": "demo_ro", "password": "", "password_configured": True, "database": "demo_bi", "tables": {}}}}}})
        if p == "/api/v1/platform/system-settings":
            return self.send_json({"revision": 1, "connector_published": True, "sections": {"security": {"session_ttl_seconds": 604800, "password_min_length": 8, "login_max_attempts": 10, "login_window_seconds": 900}, "tasks": {"workspace_concurrency": 4, "workspace_poll_seconds": 1.0, "report_poll_seconds": 2.0, "accepting_new_tasks": True}, "connector": {"endpoint_url": "http://127.0.0.1:3100", "datasource_id": "demo_bi", "sales_table": "demo_sales", "secret": "", "secret_configured": True, "inventory_enabled": True}}})
        if p == "/api/v1/platform/system-settings/bootstrap":
            return self.send_json({"available": True, "revision": 1, "status": "applied", "message": "本地演示模式正常", "services": [{"name": "cockpit-api", "status": "active"}, {"name": "ai-workbench-api", "status": "active"}], "active": {"database_host": "db.example.internal", "database_port": 3306, "database_name": "demo_bi", "database_user": "demo_app", "database_password_configured": True, "workspace_node_url": "http://127.0.0.1:3100", "platform_session_url": "http://127.0.0.1:8108"}, "pending": None})
        if p == "/api/v1/platform/activity":
            return self.send_json({"items": [{"id": 1, "created_at": "2026-12-30T02:00:00Z", "actor": "demo_admin", "category": "settings", "action": "settings.update", "target": "security", "status": "success", "request_id": "req-demo-001", "ip": "127.0.0.1", "duration_ms": 24, "details": {"section": "security"}}], "has_more": False})
        if p == "/api/v1/platform/permission-catalog":
            return self.send_json({"groups": [
                {"id": "bi", "label": "经营数据看板", "items": [{"code": "cockpit.view", "label": "款式经营"}, {"code": "cockpit.export", "label": "数据导出"}, {"code": "inventory.view", "label": "进销存"}, {"code": "competitors.view", "label": "竞对追踪"}, {"code": "market.view", "label": "类目趋势"}, {"code": "products.view", "label": "产品工作台"}]},
                {"id": "ai", "label": "AI 与平台管理", "items": [{"code": "business_ai.view", "label": "AI 工作台"}, {"code": "business_ai.run", "label": "执行对话"}, {"code": "accounts.manage", "label": "成员管理"}, {"code": "audit.view", "label": "操作审计"}]},
            ]})
        if p == "/api/v1/platform/members":
            return self.send_json({"items": [
                {"username": "demo_admin", "display_name": "演示管理员", "is_admin": True, "active": True, "enabled": True, "feishu_open_id": "ou_demo_001", "feishu_name": "演示管理员", "permissions": []},
                {"username": "demo_analyst", "display_name": "示例分析师 A", "is_admin": False, "active": True, "enabled": True, "feishu_open_id": "ou_demo_002", "feishu_name": "示例分析师 A", "permissions": ["cockpit.view", "inventory.view", "business_ai.view"]},
            ]})
        if p == "/api/v1/platform/feishu/requests":
            return self.send_json({"items": [{"id": 1, "feishu_name": "示例待审批成员", "feishu_open_id": "ou_demo_pending", "created_at": "2026-12-30 10:00", "status": "pending"}]})
        if p == "/api/v1/platform/feishu/directory":
            return self.send_json({"items": [{"open_id": "ou_demo_003", "name": "示例成员 B", "department": "数据运营部", "bound_username": ""}]})

        # AI Workspace & Console
        if p == "/business-ai/api/hermes/status":
            return self.send_json({"available": True, "configured": True})
        if p == "/business-ai/api/hermes/models":
            return self.send_json({"provider": "openai", "model": "demo-model-pro", "providers": [{"slug": "openai", "name": "Demo Provider", "models": ["demo-model-pro", "demo-model-fast"]}]})
        if p == "/business-ai/api/hermes/tools/catalog":
            return self.send_json({"skills": [{"name": s["name"], "description": s["description"]} for s in STATE["skills"] if s["enabled"]], "mcp": [{"name": m["name"], "transport": m["transport"]} for m in STATE["mcps"] if m["enabled"]]})
        if p == "/business-ai/api/hermes/sessions":
            if method == "POST":
                sid = f"demo-s{int(time.time())}"
                ns = {"id": sid, "title": body.get("title") or "新建示例对话", "pinned": False, "archived": False, "model": "demo-model-pro", "provider": "openai", "skills": [], "mcp": []}
                STATE["sessions"].insert(0, ns)
                STATE["messages"][sid] = []
                return self.send_json({"session": ns, "id": sid})
            arch = q.get("archived", ["exclude"])[0]
            items = [s for s in STATE["sessions"] if (s["archived"] if arch == "only" else not s["archived"])]
            return self.send_json({"data": items})

        ms = re.match(r"^/business-ai/api/hermes/sessions/([^/]+)(?:/(messages|model|tools|fork|runs))?$", p)
        if ms:
            sid, sub = ms.group(1), ms.group(2)
            sess = next((s for s in STATE["sessions"] if s["id"] == sid), None)
            if not sub:
                if method == "PATCH" and sess:
                    for k in ("title", "pinned", "archived"):
                        if k in body:
                            sess[k] = body[k]
                    return self.send_json({"session": sess})
                if method == "DELETE":
                    STATE["sessions"] = [s for s in STATE["sessions"] if s["id"] != sid]
                    return self.send_json({"ok": True})
            if sub == "messages":
                return self.send_json({"data": STATE["messages"].get(sid, []), "files": [{"name": "demo_weekly_review.html", "path": "/workspace/reports/demo_weekly_review.html"}] if sid == "demo-s1" else []})
            if sub == "model":
                return self.send_json({"provider": "openai", "model": sess["model"] if sess else "demo-model-pro"})
            if sub == "tools":
                return self.send_json({"skills": sess["skills"] if sess else [], "mcp": sess["mcp"] if sess else [], "revision": 1})
            if sub == "runs" and method == "POST":
                rid = f"run-{int(time.time()*1000)}"
                prompt = body.get("input", "")
                STATE["messages"].setdefault(sid, []).append({"id": f"u-{rid}", "role": "user", "content": prompt})
                STATE["runs"][rid] = {"sid": sid, "prompt": prompt}
                return self.send_json({"run_id": rid, "id": rid})

        mr = re.match(r"^/business-ai/api/hermes/runs/([^/]+)/events$", p)
        if mr:
            rid = mr.group(1)
            info = STATE["runs"].get(rid, {"sid": "demo-s1", "prompt": ""})
            reply = f"已收到示例请求：「**{info['prompt'][:50]}**」\n\n当前为本地脱敏预览 Mock 流式输出，用于调试 AI 工作台界面与交互。"
            try:
                self.send_response(200)
                self.send_header("Content-Type", "text/event-stream; charset=utf-8")
                self.send_header("Cache-Control", "no-cache")
                self.end_headers()
                for seq, i in enumerate(range(0, len(reply), 16), 1):
                    chunk = f"id: {seq}\nevent: delta\ndata: {json.dumps({'delta': reply[i:i+16]}, ensure_ascii=False)}\n\n".encode("utf-8")
                    self.wfile.write(chunk)
                    self.wfile.flush()
                    time.sleep(0.02)
                self.wfile.write(f"id: 999\nevent: done\ndata: {json.dumps({'content': reply}, ensure_ascii=False)}\n\n".encode("utf-8"))
                self.wfile.flush()
                STATE["messages"].setdefault(info["sid"], []).append({"id": f"a-{rid}", "role": "assistant", "content": reply})
            except (BrokenPipeError, ConnectionAbortedError, ConnectionResetError):
                pass
            return

        if p == "/business-ai/api/hermes/settings":
            return self.send_json(STATE["model_settings"])
        if p == "/business-ai/api/hermes/settings/test":
            return self.send_json({"ok": True, "message": "本地 Mock 联调通过", "models": ["demo-model-pro", "demo-model-fast"]})
        if p == "/business-ai/api/hermes/manage/skills":
            return self.send_json({"items": STATE["skills"]})
        if p == "/business-ai/api/hermes/manage/skills/content":
            name = q.get("name", [""])[0]
            sk = next((s for s in STATE["skills"] if s["name"] == name), None)
            return self.send_json({"name": name, "content": sk["content"] if sk else ""})
        if p == "/business-ai/api/hermes/manage/mcp":
            return self.send_json({"items": STATE["mcps"]})
        if p == "/business-ai/api/hermes/manage/toolsets":
            return self.send_json({"items": STATE["toolsets"]})
        if p == "/business-ai/api/hermes/manage/agents":
            return self.send_json({"content": STATE["agents_md"], "revision": STATE["agents_rev"]})
        if p == "/business-ai/api/hermes/manage/memory":
            return self.send_json({"builtin": {"user_char_limit": 2000, "memory_char_limit": 4000}})
        if p.startswith("/business-ai/api/hermes/manage/memory/documents/"):
            doc = p.rsplit("/", 1)[-1]
            return self.send_json({"content": STATE["memory_user" if doc == "user" else "memory_agent"], "revision": "m-1"})
        if p == "/business-ai/api/hermes/manage/cron":
            return self.send_json({"items": STATE["crons"]})
        if p == "/business-ai/api/hermes/manage/usage":
            return self.send_json({"days": 30, "totals": {"sessions": 46, "messages": 318, "input_tokens": 1248000, "output_tokens": 284000, "total_tokens": 1532000}, "by_model": [{"model": "demo-model-pro", "sessions": 28, "total_tokens": 1084000}]})
        if p == "/business-ai/api/hermes/desktop/status":
            return self.send_json({"available": False, "message": "本地预览模式未连接远程桌面容器。"})
        if p == "/business-ai/api/hermes/desktop/native/api/fs/list":
            rel = q.get("path", [""])[0].strip("/")
            entries = (
                [{"name": "reports", "path": "reports", "is_dir": True}, {"name": "notes", "path": "notes", "is_dir": True}]
                if not rel
                else [{"name": fp[len(rel) + 1:], "path": fp, "is_dir": False, "size": len(c.encode("utf-8"))} for fp, c in STATE["workspace_files"].items() if fp.startswith(rel + "/")]
            )
            return self.send_json({"path": rel, "entries": entries, "items": entries})
        if p == "/business-ai/api/hermes/desktop/native/api/fs/read":
            rel = q.get("path", [""])[0].lstrip("/")
            txt = STATE["workspace_files"].get(rel, "// 示例文件内容")
            return self.send_json({"path": rel, "content": txt, "size": len(txt.encode("utf-8"))})
        if p.startswith("/business-ai/api/epoch/reports/") or p.startswith("/business-ai/api/hermes/desktop/native/api/fs/raw"):
            return self.send_bytes(STATE["workspace_files"]["reports/demo_weekly_review.html"].encode("utf-8"), "text/html; charset=utf-8")
        if p == "/business-ai/api/hermes/desktop/native/api/git/status":
            return self.send_json({"branch": "main", "clean": False, "changes": [{"path": "reports/demo_weekly_review.html", "status": "M"}]})
        if p == "/business-ai/api/hermes/desktop/native/api/git/log":
            return self.send_json({"commits": [{"hash": "a1b2c3d", "message": "docs: add demo weekly report", "author": "demo_admin", "date": "2026-12-30 09:00"}]})

        return self.send_json({"ok": True})


def main():
    parser = argparse.ArgumentParser(description="Local preview server for sanitized BI platform frontend")
    parser.add_argument("--host", default="127.0.0.1")
    parser.add_argument("--port", type=int, default=8080)
    args = parser.parse_args()
    with ReusableThreadingServer((args.host, args.port), PreviewHandler) as httpd:
        print(f"Preview server running at http://{args.host}:{args.port}/", flush=True)
        print("Pages: / | /inventory/ | /competitors/ | /market/ | /products/ | /business-ai/workspace/ | /business-ai/settings | /business-ai/accounts | /login", flush=True)
        httpd.serve_forever()


if __name__ == "__main__":
    main()
