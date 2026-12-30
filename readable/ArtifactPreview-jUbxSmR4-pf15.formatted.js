import {
  d as A,
  m as M,
  o as $,
  b as s,
  c as l,
  e as t,
  t as y,
  u as w,
  h as g,
  q as D,
  r as n,
  a as R,
  bd as q,
  _ as L
} from "./index-DbioWDwp-pf15.js";
import {
  d as _
} from "./skillLabels-BodClAdD-pf15.js";
import {
  f as N,
  n as P
} from "./WorkspaceView-DC9t9OnG-pf15.js";
const S = {
    id: "artifact-preview-title"
  },
  T = ["aria-busy"],
  U = {
    key: 0,
    class: "preview-state",
    role: "status"
  },
  V = {
    key: 1,
    class: "preview-state"
  },
  H = {
    role: "alert"
  },
  I = ["src", "title"],
  j = {
    key: 0,
    role: "alert"
  },
  z = {
    key: 1
  },
  F = ["disabled"],
  G = ["disabled"],
  J = A({
    __name: "ArtifactPreview",
    props: {
      file: {},
      canRefine: {
        type: Boolean
      }
    },
    emits: ["close", "refine"],
    setup(u, {
      emit: E
    }) {
      const h = u,
        x = E,
        c = n(),
        d = n(""),
        i = n(!0),
        f = n(""),
        v = n(""),
        r = n(!1);
      let o;
      const p = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      async function k() {
        var m;
        o == null || o.abort();
        const e = new AbortController;
        o = e, i.value = !0, f.value = "", d.value = "";
        const a = N(h.file.path, "preview", Date.now());
        try {
          await ((m = (await R(a, {
            signal: e.signal,
            headers: {
              Accept: "text/html"
            }
          })).body) == null ? void 0 : m.cancel()), e.signal.aborted || (d.value = a)
        } catch (b) {
          !q(b) && !e.signal.aborted && (f.value = b instanceof Error ? b.message : "报告读取失败，请重试。", i.value = !1)
        }
      }
      async function B() {
        if (!r.value) {
          r.value = !0, v.value = "";
          try {
            await P(h.file.path, h.file.name)
          } catch (e) {
            v.value = e instanceof Error ? e.message : "下载未完成，请重试。"
          } finally {
            r.value = !1
          }
        }
      }

      function C() {
        var e;
        (e = c.value) == null || e.close(), x("close")
      }
      return M(() => {
        var e;
        (e = c.value) == null || e.showModal(), k()
      }), $(() => {
        var e;
        o == null || o.abort(), (e = c.value) == null || e.close(), p != null && p.isConnected && p.focus({
          preventScroll: !0
        })
      }), (e, a) => (s(), l("dialog", {
        ref_key: "dialog",
        ref: c,
        class: "artifact-preview",
        "aria-labelledby": "artifact-preview-title",
        onCancel: D(C, ["prevent"])
      }, [t("header", null, [t("div", null, [a[2] || (a[2] = t("span", null, "报告预览", -1)), t("h2", S, y(w(_)(u.file.name)), 1)]), t("button", {
        class: "preview-close",
        type: "button",
        "aria-label": "关闭报告预览",
        autofocus: "",
        onClick: C
      }, [...a[3] || (a[3] = [t("svg", {
        viewBox: "0 0 24 24",
        "aria-hidden": "true"
      }, [t("path", {
        d: "m6 6 12 12M6 18 18 6"
      })], -1)])])]), t("div", {
        class: "preview-body",
        "aria-busy": i.value
      }, [i.value ? (s(), l("p", U, "正在打开报告…")) : g("", !0), f.value ? (s(), l("div", V, [t("p", H, y(w(_)(f.value)), 1), t("button", {
        "data-preview-retry": "",
        type: "button",
        onClick: k
      }, "重新读取")])) : g("", !0), d.value ? (s(), l("iframe", {
        key: 2,
        src: d.value,
        sandbox: "allow-scripts",
        referrerpolicy: "no-referrer",
        title: `${w(_)(u.file.name)} 交互预览`,
        onLoad: a[0] || (a[0] = m => i.value = !1)
      }, null, 40, I)) : g("", !0)], 8, T), t("footer", null, [t("div", null, [v.value ? (s(), l("p", j, y(w(_)(v.value)), 1)) : (s(), l("span", z, "在报告内筛选、切换图表；需要调整时可继续对话。"))]), t("button", {
        type: "button",
        disabled: r.value,
        onClick: B
      }, y(r.value ? "下载中…" : "下载文件"), 9, F), t("button", {
        class: "preview-primary",
        type: "button",
        disabled: !u.canRefine,
        onClick: a[1] || (a[1] = m => e.$emit("refine"))
      }, "继续修改", 8, G)])], 544))
    }
  }),
  W = L(J, [
    ["__scopeId", "data-v-7e73606f"]
  ]);
export {
  W as
  default
};