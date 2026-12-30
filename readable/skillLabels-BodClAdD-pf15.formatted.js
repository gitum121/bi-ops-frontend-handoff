import {
  a as R,
  bc as y
} from "./index-DbioWDwp-pf15.js";

function C(e) {
  return (e.replace(/[\\/]+$/, "").split(/[\\/]/).pop() || "工作区").replace(/hermes/gi, "epoch")
}
const x = new RegExp(`https?:\\/\\/[^\\s<>"'‘’“”，。；]+|(?:file:\\/\\/|sandbox:)?(?:[a-z]:[\\\\/]|\\\\\\\\|(?:~|\\.{1,2})\\/|(?<![\\w/<*])\\/)[^\\s<>"'\\x60()[\\]{},;:：，。；！？、（）“”‘’]+|(?<![\\w.\\-\\p{Script=Han}])(?:[\\w.\\-\\p{Script=Han}]+[\\\\/])+[\\w.\\-\\p{Script=Han}]+\\.[a-z][a-z0-9]{0,9}\\b`, "giu");

function b(e) {
  if (!/[\\/]/.test(e)) return e.replace(/hermes/gi, "epoch");
  const s = e.replace(/(["'\x60“])((?:[a-z]:[\\/]|\\\\|(?:~|\.{1,2})?\/)[^"'\x60“”\r\n]+)(["'\x60”])/gi, (o, t, i, p) => t + C(i) + p);
  return s.replace(x, (o, t) => /^https?:/i.test(o) || o.startsWith("/") && t && /[\p{Script=Han}]/u.test(s[t - 1]) && !/[/.]/.test(o.slice(1)) ? o : C(o)).replace(/hermes/gi, "epoch")
}
const T = "/business-ai/api/hermes";
async function n(e, s = {}) {
  return (await R(`${y()?"/business-ai/api/showcase-chat":T}${e}`, s)).json()
}
const j = {
  showcaseTurn: (e, s, o, t, i) => n("/turns", {
    method: "POST",
    headers: {
      "X-CSRF-Token": e
    },
    json: {
      session_id: s,
      input: o,
      model: t,
      tools: i
    }
  }),
  models: () => n("/models"),
  sessionModel: e => n(`/sessions/${encodeURIComponent(e)}/model`),
  switchModel: (e, s, o) => n(`/sessions/${encodeURIComponent(s)}/model`, {
    method: "PUT",
    headers: {
      "X-CSRF-Token": e
    },
    json: o
  }),
  toolCatalog: () => n("/tools/catalog"),
  tools: e => n(`/sessions/${encodeURIComponent(e)}/tools`),
  saveTools: (e, s, o) => n(`/sessions/${encodeURIComponent(s)}/tools`, {
    method: "PUT",
    headers: {
      "X-CSRF-Token": e
    },
    json: o
  }),
  status: () => n("/status"),
  sessions: () => n("/sessions"),
  sessionPage: (e = 0, s = !1, o = "", t) => {
    const i = new URLSearchParams({
      offset: String(e),
      archived: s ? "only" : "exclude"
    });
    return o.trim() && i.set("q", o.trim()), n(`/sessions?${i}`, {
      signal: t
    })
  },
  updateSession: (e, s, o) => n(`/sessions/${encodeURIComponent(s)}`, {
    method: "PATCH",
    headers: {
      "X-CSRF-Token": e
    },
    json: o
  }),
  deleteSession: (e, s) => n(`/sessions/${encodeURIComponent(s)}`, {
    method: "DELETE",
    headers: {
      "X-CSRF-Token": e
    }
  }),
  forkSession: (e, s) => n(`/sessions/${encodeURIComponent(s)}/fork`, {
    method: "POST",
    headers: {
      "X-CSRF-Token": e
    },
    json: {}
  }),
  async createSession(e, s, o) {
    const t = await n("/sessions", {
      method: "POST",
      headers: {
        "X-CSRF-Token": e
      },
      json: {
        ...s ? {
          title: s
        } : {},
        ...o
      }
    });
    return "session" in t ? t.session : t
  },
  messages: e => n(`/sessions/${encodeURIComponent(e)}/messages`),
  messagePage: (e, s) => n(`/sessions/${encodeURIComponent(e)}/messages?limit=100&offset=${s}&order=latest`),
  historyPage: (e, s, o) => n(`/sessions/${encodeURIComponent(e)}/messages?limit=100&offset=${s}&order=oldest`, {
    signal: o
  }),
  steer: (e, s, o) => n(`/runs/${encodeURIComponent(s)}/steer`, {
    method: "POST",
    headers: {
      "X-CSRF-Token": e
    },
    json: {
      input: o
    }
  }),
  createRun: (e, s, o, t) => n("/runs", {
    method: "POST",
    headers: {
      "X-CSRF-Token": e
    },
    json: {
      session_id: s,
      input: o,
      ...t ? {
        request_key: t
      } : {}
    }
  }),
  run: e => n(`/runs/${encodeURIComponent(e)}`),
  stop: (e, s) => n(`/runs/${encodeURIComponent(s)}/stop`, {
    method: "POST",
    headers: {
      "X-CSRF-Token": e
    }
  }),
  approve: (e, s, o) => n(`/runs/${encodeURIComponent(s)}/approval`, {
    method: "POST",
    headers: {
      "X-CSRF-Token": e
    },
    json: o
  }),
  clarify: (e, s, o) => n(`/runs/${encodeURIComponent(s)}/clarify`, {
    method: "POST",
    headers: {
      "X-CSRF-Token": e
    },
    json: o
  }),
  settings: () => n("/settings"),
  testSettings: (e, s) => n("/settings/test", {
    method: "POST",
    headers: {
      "X-CSRF-Token": e
    },
    json: s
  }),
  saveSettings: (e, s) => n("/settings", {
    method: "PUT",
    headers: {
      "X-CSRF-Token": e
    },
    json: s
  })
};
async function P(e, s, o, t) {
  var h, g;
  const i = await R(`${T}/runs/${encodeURIComponent(e)}/events`, {
    signal: s,
    headers: {
      Accept: "text/event-stream",
      ...t == null ? {} : {
        "Last-Event-ID": String(t)
      }
    }
  });
  if (!i.body) throw new Error("事件流不可用");
  const p = i.body.getReader(),
    w = new TextDecoder;
  let r = "";
  for (;;) {
    const {
      done: k,
      value: $
    } = await p.read();
    if (k) break;
    r = (r + w.decode($, {
      stream: !0
    })).replace(/\r\n/g, `
`);
    let d = r.indexOf(`

`);
    for (; d >= 0;) {
      const l = r.slice(0, d);
      r = r.slice(d + 2);
      const f = l.split(`
`).filter(a => a.startsWith("data:")).map(a => a.slice(5).trim()).join(`
`);
      if (f) {
        const a = JSON.parse(f),
          S = (h = l.split(`
`).find(u => u.startsWith("event:"))) == null ? void 0 : h.slice(6).trim(),
          m = (g = l.split(`
`).find(u => u.startsWith("id:"))) == null ? void 0 : g.slice(3).trim();
        o({
          ...S ? {
            event: S
          } : {},
          ...m && /^\d+$/.test(m) ? {
            seq: Number(m)
          } : {},
          ...a
        })
      }
      d = r.indexOf(`

`)
    }
  }
}
const c = {
  "requesting-code-review": "请求代码审查",
  "node-inspect-debugger": "Node.js 调试",
  "python-debugpy": "Python 调试",
  dogfood: "产品体验测试",
  "systematic-debugging": "系统化排错",
  github: "GitHub 仓库协作",
  spike: "方案验证实验",
  "weekly-business-review": "经营周报",
  "analytics-db": "分析数据库只读查询",
  "simplify-code": "代码精简",
  "test-driven-development": "测试驱动开发",
  "inspecting-hermes-desktop-dom": "epoch 桌面界面检查",
  "hermes-agent-skill-authoring": "epoch 技能编写",
  "codebase-inspection": "代码库分析",
  "sdlc-review": "软件开发流程审查",
  "email-inbox-triage": "邮件收件箱整理",
  himalaya: "命令行邮件管理",
  "gif-search": "动图搜索",
  "youtube-content": "YouTube 内容处理",
  songsee: "音频频谱分析",
  obsidian: "Obsidian 笔记管理",
  "claude-code": "Claude 编程助手",
  codex: "Codex 编程助手",
  "computer-use": "电脑操作",
  opencode: "OpenCode 编程助手",
  "hermes-agent": "epoch 智能助手",
  xurl: "X 平台操作",
  "weekly-review-planning": "每周复盘与计划",
  pdf: "PDF 文档处理",
  "document-to-action-items": "文档转待办事项",
  powerpoint: "演示文稿制作",
  maps: "地图与地点查询",
  xlsx: "Excel 表格处理",
  notion: "Notion 工作空间管理",
  box: "Box 云文件管理",
  "teams-meeting-pipeline": "Teams 会议处理",
  "meeting-action-items": "会议待办提取",
  airtable: "Airtable 数据表管理",
  "product-price-monitor": "商品价格监测",
  docx: "Word 文档处理",
  "google-workspace": "Google 办公协作",
  "grounded-citations": "可靠来源引用",
  arxiv: "学术论文检索",
  "competitor-news-monitor": "竞对新闻监测",
  "llm-wiki": "知识库构建与查询",
  findmy: "Apple 设备查找",
  "apple-notes": "Apple 备忘录",
  imessage: "Apple 信息",
  "apple-reminders": "Apple 提醒事项",
  "blocked-page-recovery": "受限网页访问恢复",
  p5js: "创意编程与交互绘图",
  "baoyu-infographic": "信息图制作",
  "popular-web-designs": "网页设计参考",
  "claude-design": "Claude 设计助手",
  "design-md": "设计规范文档",
  "manim-video": "数学动画制作",
  "songwriting-and-ai-music": "歌曲创作与 AI 音乐",
  "ascii-video": "字符动画制作",
  humanizer: "文案自然化润色",
  "architecture-diagram": "架构图绘制"
};

function I(e) {
  return /hermes/i.test(e) ? v(e) : Object.hasOwn(c, e) ? `${e}（${c[e]}）` : b(e)
}

function v(e) {
  return Object.hasOwn(c, e) ? c[e] : b(e)
}
export {
  v as a, C as b, P as c, b as d, j as h, I as s
};