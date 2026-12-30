import {
  d as st,
  b as l,
  c as a,
  F as _,
  e as t,
  i as x,
  t as i,
  l as C,
  h,
  n as lt,
  f as q,
  m as pt,
  o as ct,
  bg as vt,
  s as R,
  B as mt,
  bh as bt,
  u as g,
  q as H,
  D as Y,
  v as ft,
  r as k,
  b6 as I,
  bd as gt,
  y as tt
} from "./index-DbioWDwp-pf15.js";
import {
  b as m
} from "./products-yJW7CMWs-pf15.js";
const ht = ["aria-label"],
  _t = ["aria-label"],
  yt = {
    key: 0,
    class: "pt-internal"
  },
  kt = {
    class: "pt-total"
  },
  et = st({
    __name: "ProductTeamMatrix",
    props: {
      member: {}
    },
    setup(V) {
      const M = V,
        c = ["套装", "上衣", "针织", "长裤", "短裤", "连衣裙", "半裙"],
        v = q(() => {
          const r = [...new Set(M.member.details.map(n => n.category))];
          return [...c.filter(n => r.includes(n)), ...r.filter(n => !c.includes(n))]
        }),
        $ = q(() => [...new Set(M.member.details.map(r => r.supplier))].sort((r, n) => {
          const u = p => M.member.details.filter(y => y.supplier === p).reduce((y, S) => y + S.drafts + S.samples + S.selected, 0);
          return u(n) - u(r)
        }));

      function N(r, n) {
        return M.member.details.filter(u => (!r || u.supplier === r) && (!n || u.category === n)).reduce((u, p) => ({
          drafts: u.drafts + p.drafts,
          samples: u.samples + p.samples,
          selected: u.selected + p.selected,
          workshopDrafts: u.workshopDrafts + p.workshopDrafts
        }), {
          drafts: 0,
          samples: 0,
          selected: 0,
          workshopDrafts: 0
        })
      }
      const w = (r, n) => {
          if (r && n && !M.member.details.some(p => p.supplier === r && p.category === n)) return "·/·/·";
          const u = N(r, n);
          return [u.drafts, u.samples, u.selected].map(p => r && !p ? "·" : m(p)).join("/")
        },
        T = r => {
          const n = N(r);
          return m(n.drafts + n.samples + n.selected)
        };
      return (r, n) => (l(), a(_, null, [n[5] || (n[5] = t("div", {
        class: "pt-matrix-legend"
      }, "每格：下稿 / 出样 / 下单（款）· “·”表示该项未发生", -1)), t("div", {
        class: "pt-table-scroll pt-matrix-scroll",
        tabindex: "0",
        "aria-label": V.member.name + "供应商与类目明细，可横向滚动"
      }, [t("table", {
        class: "pt-matrix",
        "aria-label": V.member.name + "供应商与类目明细"
      }, [t("colgroup", null, [n[0] || (n[0] = t("col", {
        class: "pt-col-supplier"
      }, null, -1)), (l(!0), a(_, null, x(v.value, u => (l(), a("col", {
        key: u
      }))), 128)), n[1] || (n[1] = t("col", {
        class: "pt-col-subtotal"
      }, null, -1))]), t("thead", null, [t("tr", null, [n[2] || (n[2] = t("th", {
        scope: "col"
      }, "供应商", -1)), (l(!0), a(_, null, x(v.value, u => (l(), a("th", {
        key: u,
        scope: "col"
      }, i(u), 1))), 128)), n[3] || (n[3] = t("th", {
        scope: "col",
        title: "下稿、出样、下单发生次数合计，同款可重复计入"
      }, "小计", -1))])]), t("tbody", null, [(l(!0), a(_, null, x($.value, u => (l(), a("tr", {
        key: u
      }, [t("td", null, [C(i(u), 1), /^(内部)?版房/.test(u) ? (l(), a("span", yt, "内部")) : h("", !0)]), (l(!0), a(_, null, x(v.value, p => (l(), a("td", {
        key: p,
        class: lt({
          "pt-matrix-empty": !V.member.details.some(y => y.supplier === u && y.category === p && (y.drafts || y.samples || y.selected))
        })
      }, i(w(u, p)), 3))), 128)), t("td", null, i(T(u)), 1)]))), 128)), t("tr", kt, [n[4] || (n[4] = t("td", null, "合计", -1)), (l(!0), a(_, null, x(v.value, u => (l(), a("td", {
        key: u
      }, i(w(void 0, u)), 1))), 128)), t("td", null, i(T()), 1)])])], 8, _t)], 8, ht)], 64))
    }
  }),
  wt = ["aria-busy"],
  xt = {
    class: "pt-topbar"
  },
  Ct = {
    class: "pt-topbar-inner"
  },
  Dt = {
    class: "pt-topbar-row"
  },
  $t = {
    class: "pt-week"
  },
  St = ["disabled"],
  Et = {
    key: 0,
    value: ""
  },
  Nt = ["value"],
  Tt = ["disabled"],
  Mt = {
    class: "pt-wrap"
  },
  Gt = {
    key: 0,
    class: "pt-message",
    role: "status"
  },
  Vt = {
    key: 1,
    class: "pt-error",
    role: "alert"
  },
  Bt = {
    key: 2,
    class: "pt-saved",
    role: "status"
  },
  qt = {
    class: "pt-panel",
    "aria-labelledby": "pt-members-title"
  },
  Kt = {
    class: "pt-panel-header"
  },
  Ot = {
    class: "pt-sub"
  },
  Pt = {
    class: "pt-chips",
    role: "group",
    "aria-label": "按组筛选"
  },
  Ut = ["data-group", "aria-pressed", "onClick"],
  At = {
    class: "pt-count"
  },
  Ft = {
    class: "pt-panel-body pt-flush"
  },
  Lt = {
    class: "pt-table-scroll",
    tabindex: "0",
    "aria-label": "成员产出表，可横向滚动"
  },
  jt = {
    class: "pt-member-table",
    "aria-label": "所选周期成员产出明细"
  },
  It = {
    key: 0,
    class: "pt-group-row"
  },
  zt = {
    colspan: "8"
  },
  Ht = ["onClick"],
  Wt = {
    class: "pt-muted"
  },
  Xt = {
    class: "pt-num pt-strong"
  },
  Zt = {
    class: "pt-num"
  },
  Jt = {
    class: "pt-num"
  },
  Qt = {
    class: "pt-num"
  },
  Rt = ["data-open-member", "aria-label", "onClick"],
  Yt = {
    key: 0
  },
  te = {
    class: "pt-panel",
    "aria-labelledby": "pt-designers-title"
  },
  ee = {
    class: "pt-panel-header"
  },
  se = {
    class: "pt-sub"
  },
  le = {
    class: "pt-panel-body"
  },
  ae = {
    class: "pt-modules"
  },
  oe = ["data-tone", "data-member-card"],
  ne = {
    class: "pt-module-header"
  },
  ue = {
    class: "pt-module-name"
  },
  ie = {
    class: "pt-module-group"
  },
  re = {
    class: "pt-member-stats"
  },
  de = {
    key: 0,
    class: "pt-empty"
  },
  pe = {
    key: 0,
    class: "pt-foot"
  },
  ce = {
    class: "pt-dialog-header"
  },
  ve = {
    id: "pt-dialog-title",
    class: "pt-dialog-title"
  },
  me = {
    class: "pt-dialog-subtitle"
  },
  be = ["disabled"],
  fe = {
    class: "pt-editor-body"
  },
  ge = {
    id: "pt-group-options"
  },
  he = ["value"],
  _e = ["onUpdate:modelValue", "data-group-designer", "disabled"],
  ye = {
    key: 0,
    class: "pt-empty"
  },
  ke = {
    key: 1,
    role: "alert",
    class: "pt-error"
  },
  we = {
    class: "pt-dialog-footer"
  },
  xe = ["disabled"],
  Ce = ["disabled"],
  De = {
    key: 1,
    class: "pt-detail-body"
  },
  $e = {
    class: "pt-detail-section"
  },
  Se = {
    class: "pt-detail-stats"
  },
  Ee = {
    class: "pt-mini-stat"
  },
  Ne = {
    class: "pt-stat-value"
  },
  Te = {
    class: "pt-mini-stat"
  },
  Me = {
    class: "pt-stat-value"
  },
  Ge = {
    class: "pt-mini-stat"
  },
  Ve = {
    class: "pt-stat-value"
  },
  Be = {
    class: "pt-mini-stat"
  },
  qe = {
    class: "pt-stat-value"
  },
  Ke = {
    class: "pt-detail-section"
  },
  Ue = st({
    __name: "ProductTeam",
    props: {
      csrfToken: {}
    },
    setup(V) {
      const M = V,
        c = k(null),
        v = k(null),
        $ = k(!1),
        N = k(""),
        w = k("全部"),
        T = k(""),
        r = k(null),
        n = k(!1),
        u = k(!1),
        p = k(""),
        y = k(""),
        S = k([]),
        z = k(null);
      let E, K = 0,
        P = !0,
        U = null;
      const D = s => {
          var e, d;
          return ((d = (e = v.value) == null ? void 0 : e.assignments.find(f => f.designer === s)) == null ? void 0 : d.group) || "未分组"
        },
        A = q(() => {
          var s;
          return [...new Set((((s = v.value) == null ? void 0 : s.assignments) ?? []).map(e => e.group))]
        }),
        F = s => {
          const e = A.value.indexOf(s);
          return e < 0 ? A.value.length : e
        },
        W = q(() => {
          var s;
          return [...new Set((((s = c.value) == null ? void 0 : s.members) ?? []).map(e => D(e.name)))].sort((e, d) => F(e) - F(d))
        }),
        B = q(() => {
          var s;
          return (((s = c.value) == null ? void 0 : s.members) ?? []).filter(e => w.value === "全部" || D(e.name) === w.value).sort((e, d) => F(D(e.name)) - F(D(d.name)))
        }),
        at = q(() => [...new Set(B.value.map(s => D(s.name)))].map(s => ({
          group: s,
          members: B.value.filter(e => D(e.name) === s)
        }))),
        ot = s => s === "未分组" ? "neutral" : ["green", "gold", "purple", "blue"][Math.max(0, A.value.indexOf(s)) % 4],
        L = s => {
          const e = new Date(Date.parse(s + "T00:00:00Z") + 5184e5).toISOString().slice(0, 10),
            d = f => `${Number(f.slice(5,7))}月${Number(f.slice(8,10))}日`;
          return `${d(s)}~${d(e)}`
        },
        nt = s => s.details.reduce((e, d) => e + +(d.drafts > 0) + +(d.samples > 0) + +(d.selected > 0), 0);
      async function j(s = T.value) {
        E == null || E.abort(), E = new AbortController;
        const e = ++K;
        $.value = !0, N.value = "", c.value = null, r.value = null;
        try {
          const [d, f] = await Promise.all([I.productTeam(s || void 0, E.signal), I.productGroups(E.signal)]);
          if (e !== K) return;
          c.value = d, v.value = f, T.value = d.week ?? "", w.value !== "全部" && !W.value.includes(w.value) && (w.value = "全部")
        } catch (d) {
          e === K && !gt(d) && (N.value = d instanceof Error ? d.message : "读取失败，请重试")
        } finally {
          e === K && ($.value = !1)
        }
      }

      function X() {
        U = document.activeElement instanceof HTMLElement ? document.activeElement : null, tt(() => {
          var s, e;
          return (e = (s = z.value) == null ? void 0 : s.querySelector("button, input")) == null ? void 0 : e.focus()
        })
      }

      function Z(s) {
        r.value = s, X()
      }
      async function ut() {
        var s;
        p.value = "", y.value = "";
        try {
          if (v.value = await I.productGroups(), !P || !v.value.canEdit) return;
          S.value = (((s = c.value) == null ? void 0 : s.designers) ?? []).map(e => {
            var d, f;
            return {
              designer: e,
              group: ((f = (d = v.value) == null ? void 0 : d.assignments.find(G => G.designer === e)) == null ? void 0 : f.group) ?? ""
            }
          }), n.value = !0, X()
        } catch (e) {
          N.value = e instanceof Error ? e.message : "分组读取失败"
        }
      }

      function O() {
        u.value || (n.value = !1, r.value = null, tt(() => U == null ? void 0 : U.focus()))
      }

      function it(s) {
        var G;
        if (s.key === "Escape" && (s.preventDefault(), O()), s.key !== "Tab") return;
        const e = (G = z.value) == null ? void 0 : G.querySelectorAll('button:not(:disabled), input:not(:disabled), [tabindex="0"]');
        if (!(e != null && e.length)) return;
        const d = e[0],
          f = e[e.length - 1];
        s.shiftKey && document.activeElement === d ? (s.preventDefault(), f.focus()) : !s.shiftKey && document.activeElement === f && (s.preventDefault(), d.focus())
      }
      async function rt() {
        if (v.value) {
          u.value = !0, p.value = "";
          try {
            const s = await I.saveProductGroups({
              revision: v.value.revision,
              assignments: S.value.map(e => ({
                designer: e.designer,
                group: e.group.trim()
              })).filter(e => e.group)
            }, M.csrfToken);
            if (!P) return;
            v.value = s, w.value = "全部", u.value = !1, O(), y.value = "分组已保存"
          } catch (s) {
            P && (p.value = s instanceof Error ? s.message : "保存失败，请重试")
          } finally {
            u.value = !1
          }
        }
      }
      return pt(() => void j()), ct(() => {
        P = !1, ++K, E == null || E.abort()
      }), (s, e) => {
        var d, f, G, J, Q;
        return l(), a("main", {
          class: "product-team",
          "aria-busy": $.value
        }, [t("header", xt, [t("div", Ct, [t("div", Dt, [e[6] || (e[6] = vt('<div class="pt-brand"><svg width="26" height="26" aria-hidden="true" viewBox="0 0 32 32"><rect width="32" height="32" rx="7" fill="#2c3336"></rect><rect x="7" y="17" width="4" height="8" fill="#a8732e"></rect><rect x="14" y="12" width="4" height="13" fill="#e8e9e4"></rect><rect x="21" y="7" width="4" height="18" fill="#7fb8a4"></rect></svg><div><h1 class="pt-brand-title">周报数据看板</h1><p class="pt-brand-subtitle">产品研发中心 · 选款 / 到样 / 出样</p></div></div><div class="pt-spacer"></div>', 2)), t("div", $t, [e[4] || (e[4] = t("label", {
          for: "pt-week"
        }, "周期", -1)), R(t("select", {
          id: "pt-week",
          "onUpdate:modelValue": e[0] || (e[0] = o => T.value = o),
          name: "week",
          disabled: $.value || !((d = c.value) != null && d.weeks.length),
          onChange: e[1] || (e[1] = o => j(T.value))
        }, [(f = c.value) != null && f.weeks.length ? h("", !0) : (l(), a("option", Et, "暂无周期")), (l(!0), a(_, null, x(((G = c.value) == null ? void 0 : G.weeks) ?? [], o => (l(), a("option", {
          key: o,
          value: o
        }, i(L(o)), 9, Nt))), 128))], 40, St), [
          [mt, T.value]
        ])]), t("button", {
          class: "pt-source pt-live",
          type: "button",
          "data-team-refresh": "",
          disabled: $.value,
          "aria-label": "刷新数据",
          title: "实时关联数据，点击刷新",
          onClick: e[2] || (e[2] = o => j())
        }, [e[5] || (e[5] = t("span", {
          class: "pt-source-dot",
          "aria-hidden": "true"
        }, null, -1)), t("span", null, i($.value ? "正在读取数据" : "实时关联数据"), 1)], 8, Tt)]), bt(s.$slots, "navigation")])]), t("div", Mt, [$.value ? (l(), a("p", Gt, "正在读取成员产出与供应商明细…")) : h("", !0), N.value ? (l(), a("p", Vt, [C(i(N.value) + " ", 1), t("button", {
          type: "button",
          onClick: e[3] || (e[3] = o => j())
        }, "重新读取")])) : h("", !0), y.value ? (l(), a("p", Bt, i(y.value), 1)) : h("", !0), c.value && v.value ? (l(), a(_, {
          key: 3
        }, [t("section", qt, [t("div", Kt, [e[7] || (e[7] = t("h2", {
          id: "pt-members-title",
          class: "pt-panel-title"
        }, "成员产出明细", -1)), t("span", Ot, i(c.value.week ? L(c.value.week) : "暂无周期"), 1), e[8] || (e[8] = t("div", {
          class: "pt-spacer"
        }, null, -1)), t("div", Pt, [(l(!0), a(_, null, x(["全部", ...W.value], o => (l(), a("button", {
          key: o,
          class: "pt-chip",
          type: "button",
          "data-group": o,
          "aria-pressed": w.value === o,
          onClick: b => w.value = o
        }, [C(i(o), 1), t("span", At, i(g(m)(o === "全部" ? c.value.members.length : c.value.members.filter(b => D(b.name) === o).length)), 1)], 8, Ut))), 128))])]), t("div", Ft, [t("div", Lt, [t("table", jt, [e[11] || (e[11] = t("colgroup", null, [t("col", {
          class: "pt-col-group"
        }), t("col", {
          class: "pt-col-member"
        }), t("col", {
          class: "pt-col-role"
        }), t("col", {
          class: "pt-col-selected"
        }), t("col", {
          class: "pt-col-samples"
        }), t("col", {
          class: "pt-col-drafts"
        }), t("col", {
          class: "pt-col-workshop"
        }), t("col", {
          class: "pt-col-details"
        })], -1)), e[12] || (e[12] = t("thead", null, [t("tr", null, [t("th", {
          scope: "col"
        }, "组"), t("th", {
          scope: "col"
        }, "成员"), t("th", {
          scope: "col"
        }, "角色"), t("th", {
          scope: "col",
          class: "pt-num"
        }, "选中"), t("th", {
          scope: "col",
          class: "pt-num"
        }, "到样 / 出样"), t("th", {
          scope: "col",
          class: "pt-num"
        }, "下稿"), t("th", {
          scope: "col",
          class: "pt-num"
        }, "版房下稿"), t("th", {
          scope: "col"
        }, "供应商明细")])], -1)), t("tbody", null, [(l(!0), a(_, null, x(at.value, o => (l(), a(_, {
          key: o.group
        }, [w.value === "全部" ? (l(), a("tr", It, [t("td", zt, i(o.group), 1)])) : h("", !0), (l(!0), a(_, null, x(o.members, b => (l(), a("tr", {
          key: b.name,
          class: "pt-clickable",
          "data-member-row": "",
          onClick: dt => Z(b)
        }, [t("td", Wt, i(o.group), 1), t("td", null, i(b.name), 1), e[9] || (e[9] = t("td", null, [t("span", {
          class: "pt-role pt-role-design"
        }, "设计")], -1)), t("td", Xt, i(g(m)(b.totals.selected)), 1), t("td", Zt, i(g(m)(b.totals.samples)), 1), t("td", Jt, i(g(m)(b.totals.drafts)), 1), t("td", Qt, i(g(m)(b.totals.workshopDrafts)), 1), t("td", null, [t("button", {
          class: "pt-link",
          type: "button",
          "data-open-member": b.name,
          "aria-label": "查看" + b.name + "供应商明细",
          onClick: H(dt => Z(b), ["stop"])
        }, i(g(m)(nt(b))) + " 项 · 查看矩阵", 9, Rt)])], 8, Ht))), 128))], 64))), 128)), B.value.length ? h("", !0) : (l(), a("tr", Yt, [...e[10] || (e[10] = [t("td", {
          colspan: "8",
          class: "pt-empty"
        }, "该组本周期无数据", -1)])]))])])])])]), t("section", te, [t("div", ee, [e[13] || (e[13] = t("h2", {
          id: "pt-designers-title",
          class: "pt-panel-title"
        }, "设计师 · 供应商明细（循环模板）", -1)), t("span", se, i(c.value.week ? L(c.value.week) + " · " : "") + i(g(m)(B.value.length)) + " 位设计师 · 明细自动循环渲染", 1), e[14] || (e[14] = t("div", {
          class: "pt-spacer"
        }, null, -1)), v.value.canEdit ? (l(), a("button", {
          key: 0,
          class: "pt-button pt-ghost pt-small",
          type: "button",
          "data-edit-groups": "",
          onClick: ut
        }, "编辑分组")) : h("", !0)]), t("div", le, [t("div", ae, [(l(!0), a(_, null, x(B.value, o => (l(), a("article", {
          key: o.name,
          class: "pt-module",
          "data-tone": ot(D(o.name)),
          "data-member-card": o.name
        }, [t("header", ne, [e[22] || (e[22] = t("span", {
          class: "pt-dot"
        }, null, -1)), t("h3", ue, i(o.name), 1), e[23] || (e[23] = t("span", {
          class: "pt-role pt-role-design"
        }, "设计", -1)), t("span", ie, i(D(o.name)), 1), e[24] || (e[24] = t("span", {
          class: "pt-spacer"
        }, null, -1)), t("p", re, [t("span", null, [e[15] || (e[15] = C("选中 ", -1)), t("b", null, i(g(m)(o.totals.selected)), 1)]), e[19] || (e[19] = C(" · ", -1)), t("span", null, [e[16] || (e[16] = C("出样 ", -1)), t("b", null, i(g(m)(o.totals.samples)), 1)]), e[20] || (e[20] = C(" · ", -1)), t("span", null, [e[17] || (e[17] = C("下稿 ", -1)), t("b", null, i(g(m)(o.totals.drafts)), 1)]), e[21] || (e[21] = C(" · ", -1)), t("span", null, [e[18] || (e[18] = C("版房下稿 ", -1)), t("b", null, i(g(m)(o.totals.workshopDrafts)), 1)])])]), Y(et, {
          member: o
        }, null, 8, ["member"])], 8, oe))), 128)), B.value.length ? h("", !0) : (l(), a("p", de, "当前周期 / 分组下暂无设计师明细"))])])]), e[25] || (e[25] = t("div", {
          class: "pt-note"
        }, [t("b", null, "循环模板"), C("：每周按同一数据契约读取明细，本页即自动循环渲染该周每位设计师的「供应商 × 类目」矩阵与个人汇总，无需每周另做看板。")], -1))], 64)) : h("", !0)]), c.value && v.value ? (l(), a("footer", pe, [...e[26] || (e[26] = [t("details", {
          class: "pt-method"
        }, [t("summary", null, "统计口径"), t("p", null, "按下稿日期所属自然周（周一至周日）统计；下稿为记录数，出样为已出样记录数，选中按款号关联ERP 采购单（purchase_orders），仅计已确认 / 已完成且采购数量大于 0 的匹配记录，归属下稿周。作废、删除、待审核不计入；每条开发记录最多计 1 次，多颜色尺码和补单不重复累计，无款号或未匹配不计下单。版房下稿按供应商名称以“版房 / 内部版房”开头识别。矩阵小计沿用原型，为下稿、出样、下单发生次数之和，同款可重复计入，不代表去重款数。未设置分组显示“未分组”。")], -1)])])) : h("", !0), n.value || r.value ? (l(), a("div", {
          key: 1,
          class: "pt-overlay pt-on",
          onClick: H(O, ["self"])
        }, [t("section", {
          ref_key: "dialog",
          ref: z,
          class: lt(["pt-dialog pt-on", {
            "pt-group-editor": n.value
          }]),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "pt-dialog-title",
          onKeydown: it
        }, [t("header", ce, [t("div", null, [t("h2", ve, i(n.value ? "编辑分组" : (J = r.value) == null ? void 0 : J.name), 1), t("p", me, i(n.value ? "为设计师设置组名，留空即未分组；保存后全员可见。" : ((Q = c.value) != null && Q.week ? L(c.value.week) : "") + (r.value ? " · " + D(r.value.name) : "")), 1)]), t("button", {
          class: "pt-close",
          type: "button",
          "aria-label": "关闭明细",
          disabled: u.value,
          onClick: O
        }, "✕", 8, be)]), n.value ? (l(), a("form", {
          key: 0,
          onSubmit: H(rt, ["prevent"])
        }, [t("div", fe, [t("datalist", ge, [(l(!0), a(_, null, x(A.value, o => (l(), a("option", {
          key: o,
          value: o
        }, null, 8, he))), 128))]), (l(!0), a(_, null, x(S.value, o => (l(), a("label", {
          key: o.designer,
          class: "pt-group-input"
        }, [t("span", null, i(o.designer), 1), R(t("input", {
          "onUpdate:modelValue": b => o.group = b,
          "data-group-designer": o.designer,
          list: "pt-group-options",
          maxlength: "64",
          placeholder: "未分组",
          disabled: u.value
        }, null, 8, _e), [
          [ft, o.group]
        ])]))), 128)), S.value.length ? h("", !0) : (l(), a("p", ye, "暂无可分组的设计师")), p.value ? (l(), a("p", ke, i(p.value), 1)) : h("", !0)]), t("footer", we, [t("button", {
          class: "pt-button pt-ghost",
          type: "button",
          "data-cancel-groups": "",
          disabled: u.value,
          onClick: O
        }, "取消", 8, xe), t("button", {
          class: "pt-primary",
          type: "submit",
          "data-save-groups": "",
          disabled: u.value || !S.value.length
        }, i(u.value ? "保存中…" : "保存分组"), 9, Ce)])], 32)) : r.value ? (l(), a("div", De, [t("section", $e, [e[31] || (e[31] = t("h4", null, "周度汇总", -1)), t("dl", Se, [t("div", Ee, [e[27] || (e[27] = t("dt", {
          class: "pt-stat-label"
        }, "选中", -1)), t("dd", Ne, i(g(m)(r.value.totals.selected)), 1)]), t("div", Te, [e[28] || (e[28] = t("dt", {
          class: "pt-stat-label"
        }, "出样", -1)), t("dd", Me, i(g(m)(r.value.totals.samples)), 1)]), t("div", Ge, [e[29] || (e[29] = t("dt", {
          class: "pt-stat-label"
        }, "下稿合计", -1)), t("dd", Ve, i(g(m)(r.value.totals.drafts)), 1)]), t("div", Be, [e[30] || (e[30] = t("dt", {
          class: "pt-stat-label"
        }, "版房下稿", -1)), t("dd", qe, i(g(m)(r.value.totals.workshopDrafts)), 1)])])]), t("section", Ke, [e[32] || (e[32] = t("h4", null, "供应商 × 类目 · 下稿 / 出样 / 下单", -1)), Y(et, {
          member: r.value
        }, null, 8, ["member"])])])) : h("", !0)], 34)])) : h("", !0)], 8, wt)
      }
    }
  });
export {
  Ue as
  default
};