import {
  d as ye,
  w as L,
  o as fe,
  b as l,
  c as n,
  e as t,
  h as g,
  F as N,
  t as d,
  u as P,
  l as ke,
  i as W,
  n as te,
  s as E,
  v as z,
  B as me,
  f as H,
  r as y,
  _ as be
} from "./index-DbioWDwp-pf15.js";
import {
  a as f
} from "./WorkspaceView-DC9t9OnG-pf15.js";
import {
  b as T,
  d as x
} from "./skillLabels-BodClAdD-pf15.js"; /* empty css                       */
const ge = {
    class: "desktop-panel desktop-git",
    "aria-labelledby": "desktop-git-title"
  },
  we = {
    class: "desktop-panel-header"
  },
  _e = {
    key: 0,
    class: "desktop-busy",
    role: "status"
  },
  Ce = {
    key: 0,
    class: "desktop-state"
  },
  Pe = {
    key: 1,
    class: "desktop-state"
  },
  $e = {
    class: "desktop-pathbar"
  },
  Re = ["disabled"],
  Be = ["disabled"],
  Ge = {
    key: 0,
    class: "desktop-error",
    role: "alert"
  },
  Te = {
    key: 1,
    class: "desktop-notice",
    role: "status"
  },
  xe = {
    key: 2,
    class: "desktop-git-summary"
  },
  De = {
    class: "desktop-diff-count"
  },
  Oe = {
    key: 3,
    class: "desktop-state"
  },
  Se = {
    key: 4,
    class: "desktop-git-layout"
  },
  Ue = {
    class: "desktop-changes",
    "aria-label": "已更改文件"
  },
  qe = {
    class: "desktop-section-title"
  },
  Me = {
    key: 0,
    class: "desktop-state"
  },
  Ve = ["data-git-file", "onClick"],
  Fe = ["title"],
  Ne = {
    class: "desktop-change-path"
  },
  Ee = {
    class: "desktop-lines"
  },
  He = {
    class: "desktop-diff-pane"
  },
  Ae = {
    key: 0,
    class: "desktop-preview-head"
  },
  Ie = {
    class: "desktop-actions"
  },
  Le = ["disabled"],
  We = ["disabled"],
  ze = ["disabled"],
  je = {
    key: 1,
    "data-git-diff": "",
    class: "desktop-code desktop-diff"
  },
  Je = {
    key: 2,
    class: "desktop-state"
  },
  Ke = {
    key: 5,
    class: "desktop-git-tools"
  },
  Qe = {
    class: "desktop-tool-section"
  },
  Xe = {
    class: "desktop-actions"
  },
  Ye = ["disabled"],
  Ze = ["disabled"],
  et = ["disabled"],
  tt = ["href"],
  at = {
    class: "desktop-tool-section"
  },
  st = {
    class: "desktop-inline-form"
  },
  lt = ["value"],
  nt = ["disabled"],
  ot = {
    class: "desktop-tool-section"
  },
  it = {
    class: "desktop-inline-form desktop-worktree-form"
  },
  ut = ["disabled"],
  dt = {
    class: "desktop-worktrees"
  },
  rt = ["disabled", "onClick"],
  vt = {
    key: 1
  },
  ct = {
    key: 2
  },
  pt = ["disabled", "onClick"],
  ht = ye({
    __name: "DesktopGit",
    props: {
      identity: {},
      active: {
        type: Boolean,
        default: !0
      }
    },
    emits: ["dirty", "busy"],
    setup(A, {
      emit: ae
    }) {
      const w = A,
        j = ae,
        J = H(() => w.identity.user.is_admin && w.identity.permissions.includes("settings.connections.manage")),
        r = y(""),
        O = y(""),
        c = y(null),
        S = y([]),
        K = y([]),
        Q = y([]),
        v = y(null),
        D = y(""),
        $ = y(""),
        m = y(""),
        R = y(""),
        B = y(""),
        U = y(""),
        o = y(""),
        p = y(""),
        I = y(0);
      let u = 0,
        q = 0;
      const i = H(() => I.value > 0),
        M = H(() => !!($.value || R.value || B.value)),
        V = H(() => K.value.filter(a => {
          var e;
          return !a.isRemote && (!a.checkedOut || a.name === ((e = c.value) == null ? void 0 : e.branch))
        }));
      L(i, a => j("busy", a), {
        immediate: !0
      }), L(M, a => j("dirty", a), {
        immediate: !0
      }), L(() => [w.active, J.value], ([a, e]) => {
        a && e && !r.value && se()
      }, {
        immediate: !0
      }), fe(() => {
        u += 1, q += 1
      });
      async function b(a) {
        I.value += 1;
        try {
          return await a()
        } finally {
          I.value -= 1
        }
      }

      function _(a, e) {
        return a instanceof Error && a.message ? x(a.message) : e
      }
      async function se() {
        const a = ++u;
        o.value = "", await b(async () => {
          try {
            const e = await f("/api/fs/default-cwd");
            if (a !== u) return;
            r.value = e.cwd, O.value = e.cwd, await C(a)
          } catch (e) {
            a === u && (o.value = _(e, "Git 工作目录读取失败"))
          }
        })
      }
      async function X(a) {
        if (i.value || M.value || !a) return;
        const e = ++u;
        q += 1, r.value = a, c.value = null, m.value = "", U.value = "", v.value = null, D.value = "", o.value = "", p.value = "", await b(() => C(e))
      }
      async function C(a = u) {
        var s, h;
        if (!r.value) return;
        const e = encodeURIComponent(r.value);
        try {
          const [k, F, ce, pe] = await Promise.all([f(`/api/git/status?path=${e}`), f(`/api/git/review/list?path=${e}&scope=uncommitted`), f(`/api/git/branches?path=${e}`), f(`/api/git/worktrees?path=${e}`)]);
          if (a !== u) return;
          if (c.value = k, S.value = F.files, K.value = ce.branches, Q.value = pe.worktrees, (!m.value || !V.value.some(G => G.name === m.value)) && (m.value = ((s = V.value.find(G => G.checkedOut)) == null ? void 0 : s.name) ?? (k == null ? void 0 : k.branch) ?? ((h = V.value[0]) == null ? void 0 : h.name) ?? ""), v.value) {
            const G = S.value.find(he => {
              var ee;
              return he.path === ((ee = v.value) == null ? void 0 : ee.path)
            }) ?? null;
            v.value = G, G ? await Y(G) : D.value = ""
          }
        } catch (k) {
          a === u && (o.value = _(k, "Git 状态读取失败"))
        }
      }
      async function le() {
        const a = ++u;
        o.value = "", p.value = "", await b(() => C(a))
      }
      async function Y(a) {
        v.value = a;
        const e = ++q;
        D.value = "", o.value = "";
        const s = new URLSearchParams({
          path: r.value,
          file: a.path,
          scope: "uncommitted"
        });
        a.staged && s.set("staged", "true"), await b(async () => {
          var h;
          try {
            const k = await f(`/api/git/review/diff?${s}`);
            if (e === q && ((h = v.value) == null ? void 0 : h.path) === a.path) {
              const F = k.diff.search(/^@@+ /m);
              D.value = F >= 0 ? k.diff.slice(F) : k.diff.replace(/^(?:diff --git |--- |\+\+\+ |(?:rename|copy) (?:from|to) |Binary files ).*\n?/gm, "")
            }
          } catch (k) {
            e === q && (o.value = _(k, "差异读取失败"))
          }
        })
      }
      async function Z(a) {
        if (i.value || !v.value) return;
        const e = v.value.path,
          s = u;
        o.value = "", p.value = "", await b(async () => {
          try {
            if (await f(`/api/git/review/${a}`, w.identity.csrf_token, "POST", {
                path: r.value,
                file: e
              }), s !== u) return;
            p.value = a === "stage" ? "文件已暂存" : "文件已取消暂存", await C(s)
          } catch (h) {
            s === u && (o.value = _(h, a === "stage" ? "暂存失败" : "取消暂存失败"))
          }
        })
      }
      async function ne() {
        if (i.value || !v.value || !window.confirm(`确定丢弃 ${T(v.value.path)} 的本地修改吗？此操作无法撤销。`)) return;
        const a = v.value.path,
          e = u;
        o.value = "", await b(async () => {
          try {
            if (await f("/api/git/review/revert", w.identity.csrf_token, "POST", {
                path: r.value,
                file: a
              }), e !== u) return;
            v.value = null, D.value = "", p.value = "本地修改已丢弃", await C(e)
          } catch (s) {
            e === u && (o.value = _(s, "丢弃修改失败"))
          }
        })
      }
      async function oe() {
        const a = $.value.trim();
        if (i.value || !a) return;
        const e = u;
        o.value = "", p.value = "", await b(async () => {
          try {
            if (await f("/api/git/review/commit", w.identity.csrf_token, "POST", {
                path: r.value,
                message: a,
                push: !1
              }), e !== u) return;
            $.value.trim() === a && ($.value = ""), p.value = "提交已创建", await C(e)
          } catch (s) {
            e === u && (o.value = _(s, "提交失败"))
          }
        })
      }
      async function ie() {
        var a;
        i.value || !window.confirm(`确定将 ${x(((a=c.value)==null?void 0:a.branch)??"当前分支")} 推送到远程仓库吗？`) || (o.value = "", p.value = "", await b(async () => {
          try {
            await f("/api/git/review/push", w.identity.csrf_token, "POST", {
              path: r.value
            }), p.value = "分支已推送", await C(u)
          } catch (e) {
            o.value = _(e, "推送失败")
          }
        }))
      }
      async function ue() {
        i.value || !window.confirm("确定推送当前分支并在 GitHub 创建 Pull Request 吗？") || (o.value = "", U.value = "", await b(async () => {
          try {
            const a = await f("/api/git/review/create-pr", w.identity.csrf_token, "POST", {
              path: r.value
            });
            U.value = a.url, p.value = "Pull Request 已创建"
          } catch (a) {
            o.value = _(a, "Pull Request 创建失败")
          }
        }))
      }
      async function de() {
        var a;
        i.value || !m.value || m.value === ((a = c.value) == null ? void 0 : a.branch) || (o.value = "", p.value = "", await b(async () => {
          try {
            await f("/api/git/branch/switch", w.identity.csrf_token, "POST", {
              path: r.value,
              branch: m.value
            }), p.value = `已切换到 ${x(m.value)}`, await C(u)
          } catch (e) {
            o.value = _(e, "分支切换失败")
          }
        }))
      }
      async function re() {
        const a = R.value.trim(),
          e = B.value.trim();
        if (i.value || !a && !e) return;
        const s = {
          path: r.value,
          ...a ? {
            name: a
          } : {},
          ...e ? {
            branch: e
          } : {}
        };
        o.value = "", await b(async () => {
          try {
            const h = await f("/api/git/worktree/add", w.identity.csrf_token, "POST", s);
            R.value.trim() === a && (R.value = ""), B.value.trim() === e && (B.value = ""), p.value = `工作树已创建：${T(h.path)}`, await C(u)
          } catch (h) {
            o.value = _(h, "工作树创建失败")
          }
        })
      }
      async function ve(a) {
        i.value || a.isMain || a.locked || !window.confirm(`确定移除工作树 ${T(a.path)} 吗？`) || (o.value = "", await b(async () => {
          try {
            await f("/api/git/worktree/remove", w.identity.csrf_token, "POST", {
              path: r.value,
              worktreePath: a.path,
              force: !1
            }), p.value = "工作树已移除", await C(u)
          } catch (e) {
            o.value = _(e, "工作树移除失败")
          }
        }))
      }
      return (a, e) => (l(), n("section", ge, [t("header", we, [e[7] || (e[7] = t("div", null, [t("h2", {
        id: "desktop-git-title"
      }, "Git 变更"), t("p", null, "查看文件差异，暂存并提交当前仓库的修改。")], -1)), i.value ? (l(), n("span", _e, "正在处理")) : g("", !0)]), A.identity.permissions.includes("showcase.view") ? (l(), n("div", Ce, "当前账号未关联代码仓库。共享代码仓库：暂无权限。")) : J.value ? A.active ? (l(), n(N, {
        key: 2
      }, [t("div", $e, [t("strong", null, d(r.value === O.value ? "工作区" : P(T)(r.value)), 1), O.value && r.value !== O.value ? (l(), n("button", {
        key: 0,
        class: "button",
        type: "button",
        disabled: i.value || M.value,
        onClick: e[0] || (e[0] = s => X(O.value))
      }, "返回工作区", 8, Re)) : g("", !0), t("button", {
        class: "button desktop-icon-button",
        type: "button",
        title: "刷新 Git 状态",
        "aria-label": "刷新 Git 状态",
        disabled: i.value || !r.value,
        onClick: le
      }, [...e[8] || (e[8] = [t("svg", {
        viewBox: "0 0 24 24",
        "aria-hidden": "true"
      }, [t("path", {
        d: "M20 11a8 8 0 1 0-2.3 5.7M20 5v6h-6"
      })], -1)])], 8, Be)]), o.value ? (l(), n("p", Ge, d(o.value), 1)) : g("", !0), p.value ? (l(), n("p", Te, d(p.value), 1)) : g("", !0), c.value ? (l(), n("div", xe, [t("div", null, [e[9] || (e[9] = t("span", null, "分支", -1)), t("strong", null, d(c.value.detached ? "Detached HEAD" : P(x)(c.value.branch || "未知")), 1)]), t("div", null, [e[10] || (e[10] = t("span", null, "变更", -1)), t("strong", null, d(c.value.changed), 1)]), t("div", null, [e[12] || (e[12] = t("span", null, "新增 / 删除", -1)), t("strong", De, [t("b", null, "+" + d(c.value.added), 1), e[11] || (e[11] = ke(" / ", -1)), t("i", null, "-" + d(c.value.removed), 1)])]), t("div", null, [e[13] || (e[13] = t("span", null, "远程", -1)), t("strong", null, "↑" + d(c.value.ahead) + " ↓" + d(c.value.behind), 1)])])) : r.value && !i.value ? (l(), n("div", Oe, "当前文件夹没有可读取的 Git 仓库。")) : g("", !0), c.value ? (l(), n("div", Se, [t("aside", Ue, [t("div", qe, [e[14] || (e[14] = t("h3", null, "已更改文件", -1)), t("span", null, d(S.value.length), 1)]), S.value.length ? g("", !0) : (l(), n("div", Me, "工作区没有未提交修改。")), (l(!0), n(N, null, W(S.value, s => {
        var h;
        return l(), n("button", {
          key: s.path,
          class: te(["desktop-change", {
            selected: ((h = v.value) == null ? void 0 : h.path) === s.path
          }]),
          type: "button",
          "data-git-file": s.path,
          onClick: k => Y(s)
        }, [t("span", {
          class: "desktop-status-code",
          title: P(x)(s.status)
        }, d(s.status.slice(0, 1).toUpperCase()), 9, Fe), t("span", Ne, d(P(T)(s.path)), 1), t("small", {
          class: te({
            staged: s.staged
          })
        }, d(s.staged ? "已暂存" : "未暂存"), 3), t("span", Ee, [t("b", null, "+" + d(s.added), 1), t("i", null, "-" + d(s.removed), 1)])], 10, Ve)
      }), 128))]), t("main", He, [v.value ? (l(), n("div", Ae, [t("div", null, [t("strong", null, d(P(T)(v.value.path)), 1), t("small", null, d(v.value.staged ? "暂存区差异" : "工作区差异"), 1)]), t("div", Ie, [v.value.staged ? (l(), n("button", {
        key: 1,
        class: "button",
        "data-unstage-file": "",
        type: "button",
        disabled: i.value,
        onClick: e[2] || (e[2] = s => Z("unstage"))
      }, "取消暂存", 8, We)) : (l(), n("button", {
        key: 0,
        class: "button primary",
        "data-stage-file": "",
        type: "button",
        disabled: i.value,
        onClick: e[1] || (e[1] = s => Z("stage"))
      }, "暂存", 8, Le)), t("button", {
        class: "button desktop-danger",
        type: "button",
        disabled: i.value,
        onClick: ne
      }, "丢弃修改", 8, ze)])])) : g("", !0), v.value ? (l(), n("pre", je, d(D.value || "这个文件没有可显示的文本差异。"), 1)) : (l(), n("div", Je, "选择文件后查看差异。"))])])) : g("", !0), c.value ? (l(), n("div", Ke, [t("section", Qe, [e[16] || (e[16] = t("h3", null, "创建提交", -1)), t("label", null, [e[15] || (e[15] = t("span", null, "提交说明", -1)), E(t("textarea", {
        "onUpdate:modelValue": e[3] || (e[3] = s => $.value = s),
        "data-commit-message": "",
        rows: "3",
        placeholder: "说明本次修改"
      }, null, 512), [
        [z, $.value]
      ])]), t("div", Xe, [t("button", {
        class: "button primary",
        "data-commit": "",
        type: "button",
        disabled: i.value || !$.value.trim() || !c.value.changed,
        onClick: oe
      }, "提交", 8, Ye), t("button", {
        class: "button",
        type: "button",
        disabled: i.value,
        onClick: ie
      }, "推送", 8, Ze), t("button", {
        class: "button",
        type: "button",
        disabled: i.value,
        onClick: ue
      }, "创建 Pull Request", 8, et), U.value ? (l(), n("a", {
        key: 0,
        class: "desktop-link",
        href: U.value,
        target: "_blank",
        rel: "noopener noreferrer"
      }, "打开 Pull Request", 8, tt)) : g("", !0)])]), t("section", at, [e[18] || (e[18] = t("h3", null, "分支", -1)), t("div", st, [t("label", null, [e[17] || (e[17] = t("span", null, "目标分支", -1)), E(t("select", {
        "onUpdate:modelValue": e[4] || (e[4] = s => m.value = s)
      }, [(l(!0), n(N, null, W(V.value, s => (l(), n("option", {
        key: s.name,
        value: s.name
      }, d(P(x)(s.name)), 9, lt))), 128))], 512), [
        [me, m.value]
      ])]), t("button", {
        class: "button",
        type: "button",
        disabled: i.value || !m.value || m.value === c.value.branch,
        onClick: de
      }, "切换", 8, nt)])]), t("section", ot, [e[21] || (e[21] = t("h3", null, "工作树", -1)), t("div", it, [t("label", null, [e[19] || (e[19] = t("span", null, "目录名称", -1)), E(t("input", {
        "onUpdate:modelValue": e[5] || (e[5] = s => R.value = s),
        type: "text",
        placeholder: "review"
      }, null, 512), [
        [z, R.value]
      ])]), t("label", null, [e[20] || (e[20] = t("span", null, "新分支", -1)), E(t("input", {
        "onUpdate:modelValue": e[6] || (e[6] = s => B.value = s),
        type: "text",
        placeholder: "weekly-review"
      }, null, 512), [
        [z, B.value]
      ])]), t("button", {
        class: "button",
        type: "button",
        disabled: i.value || !R.value.trim() && !B.value.trim(),
        onClick: re
      }, "创建", 8, ut)]), t("ul", dt, [(l(!0), n(N, null, W(Q.value, s => (l(), n("li", {
        key: s.path
      }, [t("div", null, [t("strong", null, d(P(x)(s.branch || "Detached HEAD")), 1), t("small", null, d(P(T)(s.path)), 1)]), s.path !== r.value ? (l(), n("button", {
        key: 0,
        class: "button",
        type: "button",
        disabled: i.value || M.value,
        onClick: h => X(s.path)
      }, "打开", 8, rt)) : g("", !0), s.isMain ? (l(), n("span", vt, "主工作树")) : s.locked ? (l(), n("span", ct, "已锁定")) : (l(), n("button", {
        key: 3,
        class: "button desktop-danger",
        type: "button",
        disabled: i.value,
        onClick: h => ve(s)
      }, "移除", 8, pt))]))), 128))])])])) : g("", !0)], 64)) : g("", !0) : (l(), n("div", Pe, "需要管理员权限和共享连接管理权限。"))]))
    }
  }),
  bt = be(ht, [
    ["__scopeId", "data-v-13159145"]
  ]);
export {
  bt as
  default
};