import {
  d as Ce,
  w as te,
  o as $e,
  b as t,
  c as a,
  e as l,
  h as d,
  F as f,
  t as r,
  u as k,
  l as Be,
  i as P,
  n as ae,
  s as se,
  v as ce,
  C as De,
  f as B,
  r as i,
  a as Ue,
  _ as Se
} from "./index-DbioWDwp-pf15.js";
import {
  f as Te,
  a as R,
  n as Ee
} from "./WorkspaceView-DC9t9OnG-pf15.js";
import {
  b as z,
  d as C
} from "./skillLabels-BodClAdD-pf15.js"; /* empty css                       */
const Ie = {
    class: "desktop-panel desktop-files",
    "aria-labelledby": "desktop-files-title"
  },
  Me = {
    class: "desktop-panel-header"
  },
  Pe = {
    key: 0
  },
  Re = {
    key: 1
  },
  ze = {
    key: 0,
    class: "desktop-busy",
    role: "status"
  },
  Fe = {
    key: 0,
    class: "desktop-state"
  },
  He = {
    key: 0,
    class: "desktop-pathbar"
  },
  Ne = ["disabled"],
  Ve = ["disabled"],
  Le = ["disabled"],
  je = {
    key: 1,
    class: "desktop-error",
    role: "alert"
  },
  Ae = {
    key: 2,
    class: "desktop-notice",
    role: "status"
  },
  qe = {
    class: "desktop-file-browser",
    "aria-label": "目录内容"
  },
  Ge = {
    key: 0,
    role: "alert"
  },
  Ke = {
    key: 1,
    class: "desktop-state"
  },
  Oe = ["aria-pressed", "onClick"],
  We = {
    key: 0,
    class: "desktop-state"
  },
  Ze = {
    key: 1,
    class: "desktop-state"
  },
  Je = ["data-entry", "onClick"],
  Qe = {
    key: 0,
    viewBox: "0 0 24 24",
    "aria-hidden": "true"
  },
  Xe = {
    key: 1,
    viewBox: "0 0 24 24",
    "aria-hidden": "true"
  },
  Ye = {
    class: "desktop-preview"
  },
  et = {
    key: 0,
    class: "published-report",
    "aria-label": "报告预览"
  },
  tt = {
    class: "admin-badge"
  },
  at = {
    key: 0,
    class: "report-table"
  },
  st = {
    key: 1
  },
  lt = {
    key: 2
  },
  nt = {
    key: 3
  },
  ot = {
    key: 0,
    class: "desktop-preview-head"
  },
  it = {
    class: "desktop-actions"
  },
  ut = ["aria-pressed"],
  rt = ["disabled"],
  dt = ["disabled"],
  vt = ["disabled"],
  ct = {
    key: 1,
    class: "desktop-state"
  },
  pt = {
    key: 2,
    class: "desktop-state"
  },
  yt = {
    key: 0,
    class: "desktop-warning"
  },
  ht = ["aria-label"],
  ft = {
    key: 2,
    class: "desktop-code"
  },
  kt = {
    key: 0,
    class: "desktop-warning"
  },
  _t = {
    class: "desktop-html-toolbar",
    role: "group",
    "aria-label": "报告显示方式"
  },
  bt = ["aria-pressed"],
  mt = ["aria-pressed"],
  wt = {
    key: 1
  },
  gt = {
    class: "desktop-html-layout"
  },
  xt = ["aria-label"],
  Ct = ["src"],
  $t = ["src", "alt"],
  Bt = {
    key: 6,
    class: "desktop-state"
  },
  Dt = {
    key: 7,
    class: "desktop-state"
  },
  Ut = Ce({
    __name: "DesktopFiles",
    props: {
      identity: {},
      active: {
        type: Boolean,
        default: !0
      }
    },
    emits: ["dirty", "busy"],
    setup(le, {
      emit: pe
    }) {
      const F = le,
        ne = pe,
        D = B(() => F.identity.permissions.includes("showcase.view")),
        H = i([]),
        q = i(0),
        G = i(!1),
        K = i("");
      async function oe() {
        G.value = !0, K.value = "";
        try {
          const s = await Ue("/business-ai/api/showcase-chat/manage/reports");
          H.value = (await s.json()).items
        } catch {
          K.value = "周报读取失败，请重试。"
        } finally {
          G.value = !1
        }
      }
      const O = B(() => H.value[q.value]),
        ie = B(() => F.identity.user.is_admin && F.identity.permissions.includes("settings.connections.manage")),
        b = i(""),
        N = i(""),
        V = B(() => fe(b.value)),
        L = i([]),
        p = i(""),
        $ = i(""),
        y = i("none"),
        h = i(null),
        W = i(""),
        U = i(""),
        m = i(""),
        g = i(!1),
        S = i(!1),
        Q = i(0),
        ye = B(() => Te(p.value, "preview", Q.value)),
        v = i(""),
        T = i(""),
        X = i(0);
      let x = 0,
        _ = 0;
      const j = B(() => !!(p.value && h.value && m.value !== U.value)),
        A = B(() => !!(h.value && !h.value.binary && !h.value.truncated)),
        w = B(() => X.value > 0);
      te(j, s => ne("dirty", s), {
        immediate: !0
      }), te(w, s => ne("busy", s), {
        immediate: !0
      }), te(() => [F.active, ie.value, D.value], ([s, e, o]) => {
        if (s && o) {
          !H.value.length && !G.value && oe();
          return
        }
        s && e && !b.value && ue()
      }, {
        immediate: !0
      }), $e(() => {
        x += 1, _ += 1
      });
      async function E(s) {
        X.value += 1;
        try {
          return await s()
        } finally {
          X.value -= 1
        }
      }

      function I(s, e) {
        return s instanceof Error && s.message ? C(s.message) : e
      }
      async function ue() {
        const s = ++x;
        v.value = "", await E(async () => {
          try {
            const e = await R("/api/fs/default-cwd");
            if (s !== x) return;
            N.value = e.cwd, await Z(e.cwd, !1)
          } catch (e) {
            s === x && (v.value = I(e, "工作目录读取失败"))
          }
        })
      }
      async function re(s, e) {
        const o = await R(`/api/fs/list?path=${encodeURIComponent(s)}`);
        if (e === x) {
          if (o.error) throw new Error(`目录读取失败：${o.error}`);
          L.value = o.entries
        }
      }

      function Y() {
        return !j.value || window.confirm("当前文件有未保存修改，确定放弃这些修改吗？")
      }
      async function Z(s, e = !0) {
        if (e && !Y()) return;
        const o = ++x;
        _ += 1, b.value = s, L.value = [], ke(), v.value = "", T.value = "", await E(async () => {
          try {
            await re(s, o)
          } catch (c) {
            o === x && (v.value = I(c, "目录读取失败"))
          }
        })
      }
      async function he() {
        if (!b.value) return ue();
        const s = ++x;
        v.value = "", await E(async () => {
          try {
            await re(b.value, s)
          } catch (e) {
            s === x && (v.value = I(e, "目录读取失败"))
          }
        })
      }

      function fe(s) {
        const e = s.includes("\\"),
          o = s.replaceAll("\\", "/").replace(/\/+$/, ""),
          c = o.lastIndexOf("/");
        let u = c <= 0 ? o.startsWith("/") ? "/" : o : o.slice(0, c);
        return /^[A-Za-z]:$/.test(u) && (u += "/"), e ? u.replaceAll("/", "\\") : u
      }

      function ke() {
        g.value = !1, S.value = !1, p.value = "", $.value = "", y.value = "none", h.value = null, W.value = "", U.value = "", m.value = ""
      }

      function de(s) {
        const e = /\.([^.]+)$/.exec(s.toLowerCase());
        return (e == null ? void 0 : e[1]) ?? ""
      }

      function _e(s) {
        const e = de(s);
        return ["png", "jpg", "jpeg", "gif", "webp", "bmp", "svg"].includes(e) ? "image" : e === "pdf" ? "pdf" : null
      }
      async function ve(s, e = !0) {
        if (s.isDirectory) {
          await Z(s.path, e);
          return
        }
        if (e && !Y()) return;
        const o = ++_;
        g.value = !1, Q.value += 1, p.value = s.path, $.value = s.name, y.value = "loading", h.value = null, W.value = "", U.value = "", m.value = "", v.value = "", T.value = "", await E(async () => {
          try {
            const c = _e(s.name);
            if (c) {
              if (c === "pdf") {
                if (o !== _) return;
                y.value = "pdf";
                return
              }
              const n = await R(`/api/fs/read-data-url?path=${encodeURIComponent(s.path)}`);
              if (o !== _) return;
              W.value = n.dataUrl, y.value = c;
              return
            }
            const u = await R(`/api/fs/read-text?path=${encodeURIComponent(s.path)}`);
            if (o !== _) return;
            h.value = u, U.value = u.text, m.value = u.text, y.value = u.binary ? "binary" : de(s.name) === "html" || u.mimeType === "text/html" ? "html" : "text"
          } catch (c) {
            o === _ && (y.value = "none", v.value = I(c, "文件读取失败"))
          }
        })
      }
      async function be() {
        !p.value || !Y() || await ve({
          name: $.value,
          path: p.value,
          isDirectory: !1
        }, !1)
      }
      async function me() {
        if (w.value || !A.value || !j.value) return;
        const s = _,
          e = p.value,
          o = m.value,
          c = U.value;
        v.value = "", T.value = "", await E(async () => {
          try {
            const u = await R(`/api/fs/read-text?path=${encodeURIComponent(e)}`);
            if (s !== _ || e !== p.value) return;
            if (u.binary || u.truncated || u.text !== c) {
              v.value = "文件已在服务器上发生变化。请重新读取后再保存，以免覆盖其他修改。";
              return
            }
            if (await R("/api/fs/write-text", F.identity.csrf_token, "POST", {
                path: e,
                content: o
              }), s !== _ || e !== p.value) return;
            U.value = o, Q.value += 1, m.value === o && (h.value = h.value ? {
              ...h.value,
              text: o,
              byteSize: new TextEncoder().encode(o).length
            } : null, T.value = "文件已保存")
          } catch (u) {
            s === _ && e === p.value && (v.value = I(u, "文件保存失败"))
          }
        })
      }
      async function we() {
        p.value && (v.value = "", await E(async () => {
          try {
            await Ee(p.value, $.value)
          } catch (s) {
            v.value = I(s, "文件下载失败")
          }
        }))
      }
      return (s, e) => {
        var o, c, u;
        return t(), a("section", Ie, [l("header", Me, [l("div", null, [e[7] || (e[7] = l("h2", {
          id: "desktop-files-title"
        }, "文件与预览", -1)), D.value ? (t(), a("p", Pe, "打开已发布的周报查看分析、表格和行动建议。内部经营数字已脱敏。")) : (t(), a("p", Re, "浏览工作区文件，预览成果或编辑文本。"))]), w.value ? (t(), a("span", ze, "正在处理")) : d("", !0)]), !ie.value && !D.value ? (t(), a("div", Fe, "需要管理员权限和共享连接管理权限。")) : le.active ? (t(), a(f, {
          key: 1
        }, [D.value ? d("", !0) : (t(), a("div", He, [l("button", {
          class: "button desktop-icon-button",
          type: "button",
          title: "上一级",
          "aria-label": "上一级",
          disabled: !V.value || V.value === b.value || w.value,
          onClick: e[0] || (e[0] = n => Z(V.value))
        }, [...e[8] || (e[8] = [l("svg", {
          viewBox: "0 0 24 24",
          "aria-hidden": "true"
        }, [l("path", {
          d: "m7 14 5-5 5 5"
        })], -1)])], 8, Ne), l("strong", null, r(b.value === N.value ? "工作区" : V.value && V.value !== b.value ? k(z)(b.value) : "根目录"), 1), N.value && b.value !== N.value ? (t(), a("button", {
          key: 0,
          class: "button",
          type: "button",
          disabled: w.value,
          onClick: e[1] || (e[1] = n => Z(N.value))
        }, "返回工作区", 8, Ve)) : d("", !0), l("button", {
          class: "button desktop-icon-button",
          type: "button",
          title: "重新加载",
          "aria-label": "重新加载",
          disabled: D.value || w.value,
          onClick: he
        }, [...e[9] || (e[9] = [l("svg", {
          viewBox: "0 0 24 24",
          "aria-hidden": "true"
        }, [l("path", {
          d: "M20 11a8 8 0 1 0-2.3 5.7M20 5v6h-6"
        })], -1)])], 8, Le)])), v.value ? (t(), a("p", je, r(v.value), 1)) : d("", !0), T.value ? (t(), a("p", Ae, r(T.value), 1)) : d("", !0), l("div", {
          class: ae(["desktop-file-layout", {
            "preview-wide": S.value
          }])
        }, [l("aside", qe, [D.value ? (t(), a(f, {
          key: 0
        }, [K.value ? (t(), a("div", Ge, [Be(r(K.value) + " ", 1), l("button", {
          class: "button",
          onClick: oe
        }, "重试")])) : H.value.length ? d("", !0) : (t(), a("div", Ke, r(G.value ? "正在读取周报…" : "尚无已发布成果。"), 1)), (t(!0), a(f, null, P(H.value, (n, M) => (t(), a("button", {
          key: n.title,
          class: ae(["desktop-entry", {
            selected: M === q.value
          }]),
          "aria-pressed": M === q.value,
          onClick: J => q.value = M
        }, r(k(C)(n.title)), 11, Oe))), 128))], 64)) : (t(), a(f, {
          key: 1
        }, [!L.value.length && w.value ? (t(), a("div", We, "正在读取目录…")) : L.value.length ? d("", !0) : (t(), a("div", Ze, "这个目录是空的。")), (t(!0), a(f, null, P(L.value, n => (t(), a("button", {
          key: n.path,
          class: ae(["desktop-entry", {
            selected: n.path === p.value
          }]),
          type: "button",
          "data-entry": n.name,
          onClick: M => ve(n)
        }, [n.isDirectory ? (t(), a("svg", Qe, [...e[10] || (e[10] = [l("path", {
          d: "M3 6h7l2 2h9v10H3z"
        }, null, -1)])])) : (t(), a("svg", Xe, [...e[11] || (e[11] = [l("path", {
          d: "M6 3h8l4 4v14H6zM14 3v5h5"
        }, null, -1)])])), l("span", null, r(k(z)(n.name)), 1)], 10, Je))), 128))], 64))]), l("main", Ye, [D.value ? (t(), a(f, {
          key: 0
        }, [O.value ? (t(), a("article", et, [l("header", null, [l("span", tt, r(k(C)(O.value.kind)), 1), l("h2", null, r(k(C)(O.value.title)), 1)]), (t(!0), a(f, null, P(O.value.blocks, (n, M) => (t(), a(f, {
          key: M
        }, [n.table ? (t(), a("div", at, [l("table", null, [l("thead", null, [l("tr", null, [(t(!0), a(f, null, P(n.table[0], (J, ee) => (t(), a("th", {
          key: ee,
          scope: "col"
        }, r(k(C)(String(J))), 1))), 128))])]), l("tbody", null, [(t(!0), a(f, null, P(n.table.slice(1), (J, ee) => (t(), a("tr", {
          key: ee
        }, [(t(!0), a(f, null, P(J, (ge, xe) => (t(), a("td", {
          key: xe
        }, r(k(C)(String(ge))), 1))), 128))]))), 128))])])])) : n.tag === "h2" ? (t(), a("h3", st, r(k(C)(n.text || "")), 1)) : n.tag === "h3" ? (t(), a("h4", lt, r(k(C)(n.text || "")), 1)) : (t(), a("p", nt, r(k(C)(n.text || "")), 1))], 64))), 128))])) : d("", !0)], 64)) : (t(), a(f, {
          key: 1
        }, [p.value ? (t(), a("div", ot, [l("div", null, [l("strong", null, r(k(z)($.value)), 1)]), l("div", it, [y.value === "html" ? (t(), a("button", {
          key: 0,
          class: "button",
          type: "button",
          "aria-pressed": S.value,
          onClick: e[2] || (e[2] = n => S.value = !S.value)
        }, r(S.value ? "显示目录" : "展开阅读"), 9, ut)) : d("", !0), l("button", {
          class: "button",
          type: "button",
          disabled: w.value,
          onClick: be
        }, "重新读取", 8, rt), l("button", {
          class: "button",
          type: "button",
          disabled: w.value,
          onClick: we
        }, "下载", 8, dt), A.value && (y.value !== "html" || g.value) ? (t(), a("button", {
          key: 1,
          class: "button primary",
          "data-save-file": "",
          type: "button",
          disabled: w.value || !j.value,
          onClick: me
        }, "保存", 8, vt)) : d("", !0)])])) : d("", !0), y.value === "none" ? (t(), a("div", ct, "选择文件后可在这里预览。")) : y.value === "loading" ? (t(), a("div", pt, "正在读取文件…")) : y.value === "text" ? (t(), a(f, {
          key: 3
        }, [(o = h.value) != null && o.truncated ? (t(), a("p", yt, "文件较大，仅显示前 " + r(h.value.text.length) + " 个字符，不能直接保存。", 1)) : d("", !0), A.value ? se((t(), a("textarea", {
          key: 1,
          "onUpdate:modelValue": e[3] || (e[3] = n => m.value = n),
          "data-file-editor": "",
          class: "desktop-editor",
          spellcheck: "false",
          "aria-label": `${k(z)($.value)} 内容`
        }, null, 8, ht)), [
          [ce, m.value]
        ]) : (t(), a("pre", ft, r((c = h.value) == null ? void 0 : c.text), 1))], 64)) : y.value === "html" ? (t(), a(f, {
          key: 4
        }, [(u = h.value) != null && u.truncated ? (t(), a("p", kt, "HTML 文件已截断，预览可能不完整。")) : d("", !0), l("div", _t, [l("button", {
          class: "button",
          type: "button",
          "aria-pressed": !g.value,
          onClick: e[4] || (e[4] = n => g.value = !1)
        }, "阅读报告", 8, bt), A.value ? (t(), a("button", {
          key: 0,
          class: "button",
          "data-edit-html": "",
          type: "button",
          "aria-pressed": g.value,
          onClick: e[5] || (e[5] = n => g.value = !0)
        }, "编辑源码", 8, mt)) : d("", !0), j.value ? (t(), a("span", wt, "保存后更新报告预览")) : d("", !0)]), l("div", gt, [g.value && A.value ? se((t(), a("textarea", {
          key: 0,
          "onUpdate:modelValue": e[6] || (e[6] = n => m.value = n),
          "data-file-editor": "",
          class: "desktop-editor",
          spellcheck: "false",
          "aria-label": `${k(z)($.value)} 内容`
        }, null, 8, xt)), [
          [ce, m.value]
        ]) : d("", !0), se(l("iframe", {
          "data-html-preview": "",
          sandbox: "allow-scripts",
          src: ye.value,
          title: "HTML 报告预览",
          referrerpolicy: "no-referrer"
        }, null, 8, Ct), [
          [De, !g.value]
        ])])], 64)) : y.value === "image" ? (t(), a("img", {
          key: 5,
          class: "desktop-image-preview",
          src: W.value,
          alt: k(z)($.value)
        }, null, 8, $t)) : y.value === "pdf" ? (t(), a("div", Bt, "PDF 文件不能在当前页面中预览，请使用上方的下载按钮打开。")) : (t(), a("div", Dt, "这是二进制文件。可下载后使用本机应用打开。"))], 64))])], 2)], 64)) : d("", !0)])
      }
    }
  }),
  Mt = Se(Ut, [
    ["__scopeId", "data-v-64b6a828"]
  ]);
export {
  Mt as
  default
};