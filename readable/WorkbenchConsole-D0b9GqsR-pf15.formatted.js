import {
  _ as N,
  a as V,
  b as A,
  C as S,
  c as W,
  H as F,
  e as K,
  d as z
} from "./console-B0vE6A1w-pf15.js";
import {
  W as G,
  s as _
} from "./WorkspaceView-DC9t9OnG-pf15.js";
import {
  d as I,
  w as P,
  m as R,
  o as U,
  b as a,
  c as i,
  g as D,
  b7 as j,
  l as q,
  t as h,
  e as w,
  h as u,
  F as E,
  u as H,
  i as J,
  bb as O,
  n as Q,
  r as g,
  f as m,
  y as X
} from "./index-DbioWDwp-pf15.js";
import "./skillLabels-BodClAdD-pf15.js";
const Y = ["aria-label"],
  Z = ["disabled"],
  ee = {
    class: "workspace-page-body"
  },
  te = {
    key: 0,
    class: "hermes-shared"
  },
  ne = {
    key: 1,
    class: "hermes-shared"
  },
  oe = ["aria-label"],
  ae = ["id", "aria-selected", "aria-controls", "tabindex", "disabled", "onClick", "onKeydown"],
  se = ["id", "role", "aria-labelledby"],
  ie = {
    key: 1,
    role: "status"
  },
  ue = I({
    __name: "WorkbenchConsole",
    props: {
      identity: {},
      section: {},
      initialTab: {},
      embedded: {
        type: Boolean
      }
    },
    emits: ["dirty", "busy", "native"],
    setup(t, {
      emit: L
    }) {
      const s = t,
        b = L,
        p = {
          resources: {
            tool: "skills",
            label: "技能市场"
          },
          automation: {
            tool: "cron",
            label: "打开完整计划任务"
          },
          memory: {
            tool: "profiles",
            label: "配置档案"
          },
          overview: {
            tool: "analytics",
            label: "用量分析"
          },
          settings: {
            tool: "models",
            label: "模型与推理"
          }
        },
        y = g(!1),
        d = g(!1),
        l = g("skills"),
        v = m(() => {
          var e;
          return ((e = s.identity.user) == null ? void 0 : e.is_admin) && s.identity.permissions.includes("settings.connections.manage")
        }),
        f = m(() => s.identity.permissions.includes("showcase.view")),
        c = m(() => s.section === "resources" ? [{
          id: "skills",
          label: "技能",
          component: N
        }, {
          id: "mcp",
          label: "MCP",
          component: V
        }, {
          id: "toolsets",
          label: "工具能力",
          component: A
        }] : s.section === "memory" ? [{
          id: "memory",
          label: "长期记忆",
          component: S
        }, {
          id: "agents",
          label: "AGENTS.md",
          component: W
        }] : []),
        M = m(() => {
          var e;
          return ((e = c.value.find(o => o.id === l.value)) == null ? void 0 : e.component) ?? {
            automation: z,
            overview: K,
            settings: F
          } [s.section]
        });

      function k(e) {
        y.value = e, b("dirty", e)
      }

      function $(e) {
        d.value = e, b("busy", e)
      }
      P(() => s.section, () => {
        l.value = s.section === "memory" ? "memory" : s.initialTab ?? "skills", k(!1), $(!1)
      }, {
        immediate: !0
      });
      async function C(e, o = !1) {
        var n;
        l.value === e || d.value || y.value && !window.confirm("丢弃未保存的更改并切换？") || (k(!1), l.value = e, o && (await X(), (n = document.getElementById(`console-tab-${e}`)) == null || n.focus()))
      }

      function T(e, o) {
        const n = c.value.length,
          r = e.key === "ArrowRight" ? (o + 1) % n : e.key === "ArrowLeft" ? (o + n - 1) % n : e.key === "Home" ? 0 : e.key === "End" ? n - 1 : -1;
        r >= 0 && (e.preventDefault(), C(c.value[r].id, !0))
      }

      function B(e) {
        (y.value || d.value) && (e.preventDefault(), e.returnValue = "")
      }
      return R(() => window.addEventListener("beforeunload", B)), U(() => window.removeEventListener("beforeunload", B)), (e, o) => (a(), i("section", {
        class: Q(["workbench-console hermes-management", {
          "workspace-page": !t.embedded
        }]),
        "aria-label": H(_)[t.section].label
      }, [t.embedded ? u("", !0) : (a(), D(G, {
        key: 0,
        section: t.section
      }, {
        default: j(() => [v.value || f.value ? (a(), i("button", {
          key: 0,
          class: "button console-native-open",
          type: "button",
          disabled: d.value,
          onClick: o[0] || (o[0] = n => b("native", p[t.section].tool))
        }, [q(h(p[t.section].label), 1), o[1] || (o[1] = w("span", {
          "aria-hidden": "true"
        }, " ↗", -1))], 8, Z)) : u("", !0)]),
        _: 1
      }, 8, ["section"])), w("div", ee, [v.value || f.value ? (a(), i(E, {
        key: 0
      }, [f.value ? (a(), i("p", te, h(t.section === "resources" || t.section === "automation" ? "可查看工作台已配置的资源与任务。修改配置或执行任务：暂无权限。" : "以下显示当前账号的内容。修改共享配置：暂无权限。"), 1)) : v.value && t.section !== "memory" ? (a(), i("p", ne, "共享环境的配置、计划任务和用量对所有使用该环境的账号生效。")) : u("", !0), c.value.length ? (a(), i("div", {
        key: 2,
        class: "hermes-settings-tabs",
        role: "tablist",
        "aria-label": H(_)[t.section].label
      }, [(a(!0), i(E, null, J(c.value, (n, r) => (a(), i("button", {
        id: `console-tab-${n.id}`,
        key: n.id,
        type: "button",
        role: "tab",
        "aria-selected": l.value === n.id,
        "aria-controls": `console-panel-${t.section}`,
        tabindex: l.value === n.id ? 0 : -1,
        disabled: d.value,
        onClick: x => C(n.id),
        onKeydown: x => T(x, r)
      }, h(n.label), 41, ae))), 128))], 8, oe)) : u("", !0), w("div", {
        id: `console-panel-${t.section}`,
        class: "console-panel",
        role: c.value.length ? "tabpanel" : void 0,
        "aria-labelledby": c.value.length ? `console-tab-${l.value}` : void 0
      }, [(a(), D(O(M.value), {
        key: `${t.section}-${l.value}`,
        identity: t.identity,
        onDirty: k,
        onBusy: $
      }, null, 40, ["identity"]))], 8, se)], 64)) : (a(), i("p", ie, "此共享管理功能仅向具有连接管理权限的管理员开放。"))])], 10, Y))
    }
  });
export {
  ue as
  default
};