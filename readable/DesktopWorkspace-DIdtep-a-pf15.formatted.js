const __vite__mapDeps = (i, m = __vite__mapDeps, d = (m.f || (m.f = ["assets/DesktopFiles-CCg0GKLH-pf15.js", "assets/index-DbioWDwp-pf15.js", "assets/WorkspaceView-DC9t9OnG-pf15.js", "assets/skillLabels-BodClAdD-pf15.js", "assets/DesktopGit-Cj8zr4Vb-pf15.js", "assets/WorkbenchConsole-D0b9GqsR-pf15.js", "assets/console-B0vE6A1w-pf15.js"]))) => i.map(i => d[i]);
import {
  d as z,
  r as r,
  w as S,
  m as J,
  o as K,
  b as a,
  c as t,
  F as g,
  e as i,
  l as D,
  t as C,
  h as E,
  s as Q,
  C as X,
  f as P,
  _ as Y,
  A as ee,
  D as ae,
  b7 as se,
  i as U,
  g as M,
  u as _,
  bb as te,
  j as R,
  k as A,
  a as le
} from "./index-DbioWDwp-pf15.js";
import {
  d as ie
} from "./skillLabels-BodClAdD-pf15.js";
import {
  W as oe
} from "./WorkspaceView-DC9t9OnG-pf15.js";
const ne = ["aria-label"],
  ue = {
    key: 0,
    role: "status"
  },
  re = {
    key: 0,
    class: "native-surface-status",
    role: "status"
  },
  de = {
    key: 1,
    class: "native-surface-status",
    role: "alert"
  },
  ce = ["src", "title", "aria-busy"],
  ve = "/business-ai/api/hermes/desktop/native",
  pe = z({
    __name: "NativeSurface",
    props: {
      identity: {},
      page: {},
      label: {}
    },
    setup(d) {
      const k = d,
        B = P(() => k.identity.user.is_admin && k.identity.permissions.includes("settings.connections.manage")),
        w = r(null),
        o = r(!1),
        p = r(!1),
        h = r(0),
        T = new Set(["/chat", "/sessions", "/files", "/analytics", "/models", "/logs", "/cron", "/skills", "/plugins", "/mcp", "/pairing", "/channels", "/webhooks", "/system", "/profiles", "/config", "/env", "/docs"]),
        v = P(() => T.has(k.page) ? k.page : "/files"),
        $ = r(v.value);
      let b;

      function f() {
        clearTimeout(b), o.value = !1, p.value = !1, b = setTimeout(() => {
          o.value || (p.value = !0)
        }, 25e3)
      }

      function L() {
        var c, n;
        o.value && ((n = (c = w.value) == null ? void 0 : c.contentWindow) == null || n.postMessage({
          source: "hermes-workspace",
          type: "navigate",
          path: v.value
        }, location.origin))
      }

      function s(c) {
        var n, m;
        c.origin !== location.origin || c.source !== ((n = w.value) == null ? void 0 : n.contentWindow) || ((m = c.data) == null ? void 0 : m.source) !== "hermes-native" || c.data.type === "ready" && (clearTimeout(b), o.value = !0, p.value = !1, L())
      }

      function y() {
        $.value = v.value, h.value += 1, f()
      }
      return S(v, L), J(() => {
        window.addEventListener("message", s), B.value && f()
      }), K(() => {
        clearTimeout(b), window.removeEventListener("message", s)
      }), (c, n) => (a(), t("section", {
        class: "native-surface",
        "aria-label": d.label
      }, [B.value ? (a(), t(g, {
        key: 1
      }, [!o.value && !p.value ? (a(), t("div", re, [n[0] || (n[0] = i("span", {
        class: "hermes-spinner",
        "aria-hidden": "true"
      }, null, -1)), D("正在打开" + C(d.label) + "…", 1)])) : E("", !0), p.value ? (a(), t("div", de, [n[1] || (n[1] = i("p", null, "工作区尚未响应，请检查连接后重试。", -1)), i("button", {
        class: "button",
        type: "button",
        onClick: y
      }, "重新加载")])) : E("", !0), Q((a(), t("iframe", {
        key: h.value,
        ref_key: "frame",
        ref: w,
        src: `${ve}${$.value}?embedded=1`,
        title: d.label,
        class: "native-surface-frame",
        "aria-busy": !o.value,
        allow: "microphone; clipboard-write; fullscreen",
        sandbox: "allow-scripts allow-same-origin allow-forms allow-downloads allow-popups allow-modals",
        referrerpolicy: "same-origin"
      }, null, 8, ce)), [
        [X, !p.value]
      ])], 64)) : (a(), t("p", ue, "此功能需要管理员及连接管理权限。"))], 8, ne))
    }
  }),
  fe = Y(pe, [
    ["__scopeId", "data-v-66f577ec"]
  ]),
  ye = {
    class: "workspace-page desktop-workspace",
    "aria-label": "桌面工作区"
  },
  me = {
    key: 0,
    class: "desktop-connected"
  },
  be = {
    class: "workspace-page-body"
  },
  ge = {
    key: 0,
    class: "desktop-workspace-empty",
    role: "status"
  },
  ke = {
    class: "desktop-feature-toolbar",
    role: "group",
    "aria-label": "工作区功能"
  },
  we = ["aria-pressed", "disabled", "onClick"],
  he = {
    viewBox: "0 0 24 24",
    "aria-hidden": "true"
  },
  _e = ["d"],
  De = {
    class: "desktop-more-features"
  },
  Ce = ["value", "disabled"],
  Ee = ["value"],
  Be = {
    key: 3,
    class: "desktop-workspace-empty",
    role: "status"
  },
  xe = {
    key: 4,
    class: "desktop-workspace-empty",
    role: "status"
  },
  Me = {
    key: 5,
    class: "desktop-workspace-empty",
    role: "alert"
  },
  Pe = {
    key: 0,
    class: "desktop-workspace-panel"
  },
  Te = z({
    __name: "DesktopWorkspace",
    props: {
      identity: {},
      feature: {
        default: "files"
      },
      active: {
        type: Boolean,
        default: !0
      }
    },
    emits: ["dirty", "busy"],
    setup(d, {
      emit: k
    }) {
      const B = R(() => A(() => import("./DesktopFiles-CCg0GKLH-pf15.js"), __vite__mapDeps([0, 1, 2, 3]))),
        w = R(() => A(() => import("./DesktopGit-Cj8zr4Vb-pf15.js"), __vite__mapDeps([4, 1, 2, 3]))),
        o = d,
        p = k,
        h = ee(),
        T = P(() => o.identity.user.is_admin && o.identity.permissions.includes("settings.connections.manage")),
        v = P(() => o.identity.permissions.includes("showcase.view")),
        $ = R(() => A(() => import("./WorkbenchConsole-D0b9GqsR-pf15.js"), __vite__mapDeps([5, 6, 1, 3, 2]))),
        b = {
          skills: "resources",
          mcp: "resources",
          cron: "automation",
          profiles: "memory",
          models: "settings",
          analytics: "overview"
        },
        f = [{
          id: "files",
          label: "文件与成果",
          icon: "M3 6h7l2 2h9v11H3z"
        }, {
          id: "terminal",
          label: "终端",
          icon: "m5 6 6 6-6 6m8 0h6",
          page: "/chat"
        }, {
          id: "git",
          label: "版本管理",
          icon: "M6 6v12m0-9h6a6 6 0 0 0 6-6m-2 0a2 2 0 1 0 4 0 2 2 0 0 0-4 0ZM4 4a2 2 0 1 0 4 0 2 2 0 0 0-4 0Zm0 16a2 2 0 1 0 4 0 2 2 0 0 0-4 0Z"
        }, {
          id: "managed-files",
          label: "文件上传与管理",
          page: "/files"
        }, {
          id: "sessions",
          label: "会话管理",
          page: "/sessions"
        }, {
          id: "models",
          label: "模型与推理",
          page: "/models"
        }, {
          id: "profiles",
          label: "配置档案",
          page: "/profiles"
        }, {
          id: "skills",
          label: "技能与市场",
          page: "/skills"
        }, {
          id: "mcp",
          label: "MCP 连接",
          page: "/mcp"
        }, {
          id: "plugins",
          label: "插件",
          page: "/plugins"
        }, {
          id: "cron",
          label: "完整计划任务",
          page: "/cron"
        }, {
          id: "channels",
          label: "消息频道",
          page: "/channels"
        }, {
          id: "pairing",
          label: "频道授权",
          page: "/pairing"
        }, {
          id: "webhooks",
          label: "Webhook",
          page: "/webhooks"
        }, {
          id: "analytics",
          label: "用量分析",
          page: "/analytics"
        }, {
          id: "env",
          label: "环境与凭据",
          page: "/env"
        }, {
          id: "logs",
          label: "运行日志",
          page: "/logs"
        }, {
          id: "system",
          label: "系统状态",
          page: "/system"
        }],
        L = {
          terminal: "在服务器上执行命令",
          plugins: "安装和管理扩展插件",
          channels: "管理外部消息频道",
          pairing: "批准设备或频道配对",
          webhooks: "配置外部事件回调",
          env: "查看和修改环境变量及密钥",
          logs: "读取共享服务的原始日志",
          system: "查看服务器运行细节"
        },
        s = r(f.some(e => e.id === o.feature) ? o.feature : "files"),
        y = P(() => f.find(e => e.id === s.value)),
        c = r(!1),
        n = r(!1),
        m = r(""),
        V = r(!1),
        x = r(!1),
        q = r(""),
        H = r(!1),
        O = r(0);
      let W = !1;

      function F(e) {
        V.value = e, p("dirty", e)
      }

      function I(e) {
        x.value = e, p("busy", e)
      }
      async function Z() {
        if (!(v.value || !T.value || n.value)) {
          n.value = !0, m.value = "";
          try {
            const e = await (await le("/business-ai/api/hermes/desktop/status")).json();
            if (W) return;
            c.value = e.available, e.available || (m.value = e.message || "原生服务暂时不可用，请稍后重试。")
          } catch (e) {
            W || (c.value = !1, m.value = e instanceof Error ? e.message : "工作区连接失败，请稍后重试。")
          } finally {
            W || (n.value = !1)
          }
        }
      }

      function N(e) {
        e !== s.value && F(!1), s.value = f.some(u => u.id === e) ? e : "files";
        const l = y.value.page;
        l && (q.value = l, H.value = !0)
      }
      async function j(e) {
        if (!(e === s.value || x.value)) {
          if (h) {
            await h.push({
              path: "/business-ai/workspace/desktop/",
              query: {
                ...h.currentRoute.value.query,
                tool: e
              }
            });
            return
          }
          V.value && !window.confirm("当前内容尚未保存，是否放弃草稿并切换？") || (F(!1), N(e))
        }
      }
      S(() => o.feature, e => {
        e && N(e)
      }), S(() => o.active, e => {
        !e && V.value && (O.value += 1, F(!1))
      });

      function G(e) {
        (V.value || x.value) && (e.preventDefault(), e.returnValue = "")
      }
      return J(() => {
        N(s.value), Z(), window.addEventListener("beforeunload", G)
      }), K(() => {
        W = !0, window.removeEventListener("beforeunload", G)
      }), (e, l) => (a(), t("section", ye, [ae(oe, {
        section: "desktop",
        title: y.value.page ? y.value.label : void 0
      }, {
        default: se(() => [c.value ? (a(), t("span", me, [...l[1] || (l[1] = [i("i", {
          "aria-hidden": "true"
        }, null, -1), D("已连接", -1)])])) : E("", !0)]),
        _: 1
      }, 8, ["title"]), i("div", be, [!T.value && !v.value ? (a(), t("p", ge, "此共享工作区需要管理员及连接管理权限。")) : (a(), t(g, {
        key: 1
      }, [i("div", ke, [(a(!0), t(g, null, U(f.slice(0, 3), u => (a(), t("button", {
        key: u.id,
        type: "button",
        "aria-pressed": s.value === u.id,
        disabled: x.value,
        onClick: $e => j(u.id)
      }, [(a(), t("svg", he, [i("path", {
        d: u.icon
      }, null, 8, _e)])), D(C(u.label), 1)], 8, we))), 128)), i("label", De, [l[3] || (l[3] = i("span", {
        class: "visually-hidden"
      }, "更多工作区功能", -1)), i("select", {
        value: f.slice(3).some(u => u.id === s.value) ? s.value : "",
        disabled: x.value,
        onChange: l[0] || (l[0] = u => j(u.target.value))
      }, [l[2] || (l[2] = i("option", {
        value: "",
        disabled: ""
      }, "更多工作区功能", -1)), (a(!0), t(g, null, U(f.slice(3), u => (a(), t("option", {
        key: u.id,
        value: u.id
      }, C(u.label), 9, Ee))), 128))], 40, Ce)])]), v.value && ["files", "managed-files"].includes(s.value) ? (a(), M(_(B), {
        key: 0,
        identity: d.identity,
        active: d.active
      }, null, 8, ["identity", "active"])) : v.value && s.value === "git" ? (a(), M(_(w), {
        key: 1,
        identity: d.identity,
        active: d.active
      }, null, 8, ["identity", "active"])) : v.value && b[s.value] ? (a(), M(_($), {
        key: s.value,
        identity: d.identity,
        section: b[s.value],
        "initial-tab": s.value === "mcp" ? "mcp" : void 0,
        embedded: ""
      }, null, 8, ["identity", "section", "initial-tab"])) : v.value ? (a(), t("div", Be, [s.value === "sessions" ? (a(), t(g, {
        key: 0
      }, [l[4] || (l[4] = D("此处只显示当前账号的对话。 ", -1)), l[5] || (l[5] = i("a", {
        href: "/business-ai/workspace/"
      }, "打开我的对话", -1))], 64)) : (a(), t(g, {
        key: 1
      }, [i("h3", null, C(y.value.label), 1), i("p", null, [D(C(L[s.value]) + "：", 1), l[6] || (l[6] = i("strong", null, "暂无权限", -1)), l[7] || (l[7] = D("。", -1))])], 64))])) : n.value ? (a(), t("p", xe, "正在连接工作区…")) : m.value ? (a(), t("div", Me, [i("p", null, C(_(ie)(m.value)), 1), i("button", {
        class: "button",
        type: "button",
        onClick: Z
      }, "重新连接")])) : c.value ? (a(), t(g, {
        key: 6
      }, [s.value === "files" || s.value === "git" ? (a(), t("div", Pe, [(a(), M(te(s.value === "files" ? _(B) : _(w)), {
        key: O.value,
        identity: d.identity,
        active: o.active,
        onDirty: F,
        onBusy: I
      }, null, 40, ["identity", "active"]))])) : E("", !0), H.value ? Q((a(), M(fe, {
        key: 1,
        identity: d.identity,
        page: q.value,
        label: y.value.page ? y.value.label : "原生功能"
      }, null, 8, ["identity", "page", "label"])), [
        [X, !!y.value.page]
      ]) : E("", !0), l[8] || (l[8] = i("footer", {
        class: "desktop-workspace-footnote"
      }, "文件与指令在服务器工作空间中运行。", -1))], 64)) : E("", !0)], 64))])]))
    }
  }),
  Fe = Y(Te, [
    ["__scopeId", "data-v-1fdbeeab"]
  ]);
export {
  Fe as
  default
};