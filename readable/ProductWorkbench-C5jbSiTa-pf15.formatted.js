import {
  d as ze,
  w as He,
  m as Oe,
  o as Ie,
  b as n,
  c as u,
  n as Te,
  e as t,
  t as o,
  F as v,
  i as f,
  l as J,
  h as B,
  u as p,
  be as _e,
  r as w,
  f as M,
  y as We,
  b8 as Qe,
  q as Ge,
  s as Me,
  v as Ne,
  B as Le,
  D as K,
  p as Xe,
  b6 as Ke,
  bd as je,
  bf as Je
} from "./index-DbioWDwp-pf15.js";
import {
  p as U,
  a as ee,
  b as C,
  c as Ye
} from "./products-yJW7CMWs-pf15.js";
const Ze = {
    key: 0,
    class: "product-legend",
    "aria-label": "图例"
  },
  et = ["aria-label", "aria-pressed", "onClick"],
  tt = {
    "aria-hidden": "true",
    width: "12",
    height: "12"
  },
  lt = ["fill"],
  at = ["aria-label"],
  nt = ["viewBox", "width", "height", "aria-label"],
  ut = {
    key: 0,
    class: "product-chart-highlight",
    "aria-hidden": "true"
  },
  ot = ["x1", "x2"],
  st = ["x", "width"],
  rt = ["x", "y", "width", "height"],
  it = ["x1", "y1", "x2", "y2"],
  dt = ["x", "y"],
  ct = ["x", "y", "width", "height", "fill", "aria-label", "data-row"],
  vt = ["x", "y", "fill"],
  yt = ["x"],
  ht = ["x1", "x2", "y2"],
  mt = ["x", "y"],
  pt = ["x", "y", "width", "fill", "aria-label", "data-row"],
  ft = ["x", "y", "text-anchor"],
  gt = ["x", "y"],
  kt = ["x", "y"],
  bt = ["x1", "y1", "x2", "y2"],
  xt = ["x", "y"],
  Ct = ["x1", "y1", "x2", "y2"],
  Mt = ["points", "stroke"],
  $t = ["cx", "cy", "r", "stroke", "fill", "aria-label", "data-row"],
  wt = ["x"],
  Bt = ["x1", "x2"],
  St = ["cx", "cy", "r", "stroke", "fill", "aria-label", "data-row"],
  _t = ["x", "y"],
  Dt = ["x"],
  Rt = ["x"],
  At = ["x"],
  Ft = ["aria-label", "data-row"],
  Et = ["points", "fill"],
  Tt = ["x", "y"],
  Vt = ["x"],
  Gt = ["x", "y"],
  Nt = ["aria-label", "data-row", "data-column"],
  Lt = ["x", "y", "width", "height", "stroke", "fill", "fill-opacity"],
  Ht = ["x", "y", "fill"],
  Pt = ["width"],
  qt = ["x", "y", "width", "height"],
  Wt = {
    width: "8",
    height: "8",
    "aria-hidden": "true"
  },
  zt = ["fill"],
  Ot = {
    key: 0
  },
  It = {
    class: "product-chart-value",
    "aria-live": "polite"
  },
  Ut = {
    class: "product-chart-data"
  },
  Qt = ["aria-label"],
  Xt = {
    scope: "col"
  },
  Kt = {
    scope: "row"
  },
  jt = {
    scope: "row"
  },
  j = ze({
    __name: "ProductChart",
    props: {
      title: {},
      kind: {},
      labels: {
        default: () => []
      },
      series: {
        default: () => []
      },
      points: {
        default: () => []
      },
      colors: {
        default: void 0
      },
      unit: {
        default: "number"
      },
      xBoundary: {
        default: void 0
      },
      yBoundary: {
        default: void 0
      }
    },
    setup(m) {
      const d = m,
        x = ["#B5651D", "#2F6D62", "#5C7FA3", "#D99A3D", "#B96A63", "#7A6FA0", "#8B5CF6"],
        h = M(() => {
          var e;
          return (e = d.colors) != null && e.length ? d.colors : d.kind === "funnel" ? ["#B5651D", "#C88A52", "#D9AD80", "#E7CBB0"] : x
        }),
        F = e => h.value[e % h.value.length] ?? x[0],
        L = e => d.unit === "rate" ? U(e) : d.unit === "money" ? ee(e) : C(e),
        z = e => d.unit === "money" && !_e() ? `${(e/R.value).toLocaleString("zh-CN",{maximumFractionDigits:2})}${R.value===1e4?"万":"元"}` : L(e),
        ve = M(() => {
          const e = [...d.labels, ...d.series.map(s => s.name)].filter(s => /^\d{4}-\d{2}$/.test(s));
          return new Set(e.map(s => s.slice(0, 4))).size === 1
        }),
        Q = e => ve.value && /^\d{4}-\d{2}$/.test(e) ? `${Number(e.slice(5))}月` : e,
        ue = e => e.length > 10 ? e.slice(0, 9) + "…" : e,
        V = w(""),
        $e = w(),
        ye = w(),
        A = w(-1),
        oe = w(0),
        O = w(!1),
        D = w([]),
        he = w(""),
        de = w([]),
        we = w({
          left: 8,
          top: 40
        });
      let G = !1;

      function q() {
        V.value = "", A.value = -1, O.value = !1, G = !1
      }
      He(() => JSON.stringify([d.labels, d.series, d.points, d.kind, d.unit]), () => {
        q(), D.value = []
      });
      const S = w(),
        me = w(800);
      let pe;
      Oe(() => {
        if (document.addEventListener("pointerdown", i), !S.value) return;
        const e = s => {
          s > 0 && (me.value = Math.floor(s))
        };
        e(S.value.clientWidth), typeof ResizeObserver < "u" && (pe = new ResizeObserver(s => {
          const l = s[0];
          l && e(l.contentRect.width)
        }), pe.observe(S.value))
      }), Ie(() => {
        pe == null || pe.disconnect(), document.removeEventListener("pointerdown", i)
      });
      const De = M(() => d.kind === "scatter" ? d.points.flatMap(e => e.y === null ? [] : [e.y]) : d.series.filter(e => !D.value.includes(e.name)).flatMap(e => e.values.filter(s => s !== null))),
        Y = M(() => Math.min(0, ...De.value)),
        E = M(() => Math.max(d.unit === "rate" ? .28 : 1, d.yBoundary ?? 0, ...De.value)),
        R = M(() => Math.max(Math.abs(E.value), Math.abs(Y.value)) >= 1e4 ? 1e4 : 1),
        k = M(() => d.kind === "bar" || d.kind === "heatmap" ? Math.min(140, Math.max(80, ...d.labels.map(e => ue(e).length * 12 + 12))) : d.unit === "money" ? 78 : 60),
        _ = M(() => d.kind === "bar" ? 76 : 28),
        fe = M(() => d.kind === "line" ? k.value + _.value + d.labels.length * 56 : d.kind === "column" ? k.value + _.value + d.labels.length * Math.max(52, d.series.length * 16 + 20) : d.kind === "heatmap" ? k.value + _.value + d.series.length * 48 : d.kind === "scatter" ? 460 : 360),
        N = M(() => Math.max(me.value, fe.value)),
        ge = M(() => Math.max(24, d.series.length * 11 + 7)),
        T = M(() => d.kind === "bar" ? Math.max(260, 64 + d.labels.length * ge.value) : d.kind === "heatmap" ? Math.max(260, 70 + d.labels.length * 26) : 330),
        H = e => 260 - (e - Y.value) / (E.value - Y.value || 1) * 220,
        W = M(() => N.value - k.value - _.value),
        se = e => d.labels.length === 1 ? k.value + W.value / 2 : k.value + e * W.value / Math.max(1, d.labels.length - 1),
        I = e => k.value + (e - Y.value) / (E.value - Y.value || 1) * W.value,
        ke = e => 28 + e * ge.value,
        te = M(() => Math.max(.28, ...d.points.flatMap(e => e.x === null ? [] : [e.x]))),
        P = e => k.value + e / te.value * W.value,
        Re = e => {
          const s = [];
          let l = "";
          return e.values.forEach((r, c) => {
            r === null ? (l && s.push(l), l = "") : l += `${l?" ":""}${se(c)},${H(r)}`
          }), l && s.push(l), s
        },
        Z = M(() => W.value / Math.max(1, d.series.length)),
        re = M(() => Math.min(32, (T.value - 70) / Math.max(1, d.labels.length))),
        X = M(() => W.value / Math.max(1, d.labels.length)),
        xe = M(() => Math.min(26, (X.value - 12) / Math.max(1, d.series.length) - 3)),
        Ae = (e, s) => k.value + e * X.value + (X.value - d.series.length * (xe.value + 3)) / 2 + s * (xe.value + 3);

      function Ve(e) {
        var ce, Se;
        const s = Math.max(0, ((ce = d.series[0]) == null ? void 0 : ce.values[e]) ?? 0),
          l = Math.max(0, ((Se = d.series[0]) == null ? void 0 : Se.values[e + 1]) ?? s * .6),
          r = W.value * .42,
          c = Math.max(r * .2, r * s / E.value),
          g = Math.max(r * .2, r * l / E.value),
          $ = k.value + W.value / 2,
          ae = 280 / Math.max(1, d.labels.length),
          ne = 18 + e * ae;
        return `${$-c},${ne} ${$+c},${ne} ${$+g},${ne+ae-4} ${$-g},${ne+ae-4}`
      }
      const ie = M(() => d.points.filter(e => e.x !== null && e.y !== null));

      function be(e, s) {
        var ne, ce;
        const l = (ne = $e.value) == null ? void 0 : ne.getBoundingClientRect();
        if (!l) return;
        const r = (ce = ye.value) == null ? void 0 : ce.getBoundingClientRect(),
          c = (r == null ? void 0 : r.width) || 240,
          g = (r == null ? void 0 : r.height) || 100,
          $ = Math.min(l.width, window.innerWidth - l.left) - c - 8,
          ae = s + g + 16 > window.innerHeight ? s - l.top - g - 12 : s - l.top + 16;
        we.value = {
          left: Math.max(8, Math.min($, e - l.left + 16)),
          top: Math.max(0, ae)
        }
      }

      function Ce(e, s = 0) {
        if (A.value = e, oe.value = s, d.kind === "scatter") {
          const l = ie.value[e];
          if (!l) {
            q();
            return
          }
          he.value = l.name, de.value = [{
            name: "选中率",
            value: U(l.x),
            color: F(e)
          }, {
            name: "区间 GMV",
            value: ee(l.y),
            color: F(e)
          }]
        } else he.value = d.labels[e] ?? "", de.value = d.series.flatMap((l, r) => D.value.includes(l.name) || d.kind === "heatmap" && r !== s ? [] : [{
          name: l.name,
          value: L(l.values[e] ?? null),
          color: F(r)
        }]);
        V.value = de.value.length ? `${he.value} · ${de.value.map(l=>`${l.name}：${l.value}`).join("；")}` : ""
      }

      function Fe(e, s = !1) {
        var ce;
        if (!s && ("pointerType" in e && e.pointerType === "touch" || O.value)) return;
        const l = (ce = S.value) == null ? void 0 : ce.querySelector("svg");
        if (!l) return;
        const r = l.getBoundingClientRect();
        if (!r.width || !r.height) return;
        const c = (e.clientX - r.left) * N.value / r.width,
          g = (e.clientY - r.top) * T.value / r.height;
        if (d.kind !== "scatter" && (c < k.value - 12 || c > N.value - _.value + 12)) {
          q();
          return
        }
        let $ = -1,
          ae = 0;
        if (d.kind === "scatter") {
          let Se = 784;
          ie.value.forEach((Pe, Ue) => {
            const qe = (P(Pe.x) - c) ** 2 + (H(Pe.y) - g) ** 2;
            qe <= Se && ($ = Ue, Se = qe)
          })
        } else d.kind === "bar" && g >= 24 && g < 28 + d.labels.length * ge.value ? $ = Math.floor((g - 24) / ge.value) : d.kind === "heatmap" && g >= 38 && g < 38 + d.labels.length * re.value ? ($ = Math.floor((g - 38) / re.value), ae = Math.max(0, Math.min(d.series.length - 1, Math.floor((c - k.value) / Z.value)))) : d.kind === "funnel" && g >= 18 && g < 298 ? $ = Math.floor((g - 18) / (280 / Math.max(1, d.labels.length))) : (d.kind === "line" || d.kind === "column") && g >= 32 && g <= 268 && ($ = d.kind === "line" ? Math.round((c - k.value) / W.value * Math.max(0, d.labels.length - 1)) : Math.floor((c - k.value) / X.value));
        if ($ < 0 || $ >= (d.kind === "scatter" ? ie.value.length : d.labels.length)) {
          q();
          return
        }
        if (s && O.value && $ === A.value && ae === oe.value) {
          q();
          return
        }
        const ne = $ !== A.value || ae !== oe.value || !V.value;
        G = !1, O.value = s, ne && Ce($, ae), be(e.clientX, e.clientY), (ne || s) && We(() => be(e.clientX, e.clientY))
      }

      function le(e) {
        const s = e.target,
          l = Number(s.dataset.row),
          r = Number(s.dataset.column || 0);
        G = !0, O.value = !1, Ce(l, r);
        const c = s.getBoundingClientRect();
        be(c.left + c.width / 2, c.top), We(() => be(c.left + c.width / 2, c.top))
      }

      function Be() {
        !O.value && !G && q()
      }

      function Ee() {
        G || q()
      }

      function i(e) {
        var s;
        e.target instanceof Node && !((s = $e.value) != null && s.contains(e.target)) && q()
      }

      function a(e) {
        D.value = D.value.includes(e) ? D.value.filter(s => s !== e) : [...D.value, e], q()
      }

      function y(e) {
        if (e.key === "Escape") {
          q();
          return
        }
        if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"].includes(e.key)) return;
        const s = d.kind === "scatter" ? ie.value.length : d.labels.length;
        if (!s) return;
        e.preventDefault();
        let l = A.value,
          r = oe.value;
        if (d.kind === "heatmap" && l >= 0 && (e.key === "ArrowLeft" || e.key === "ArrowRight") ? r = Math.max(0, Math.min(d.series.length - 1, r + (e.key === "ArrowRight" ? 1 : -1))) : l = e.key === "Home" ? 0 : e.key === "End" ? s - 1 : Math.max(0, Math.min(s - 1, l < 0 ? 0 : l + (e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : -1))), G = !0, O.value = !1, Ce(l, r), !S.value) return;
        const c = d.kind === "line" ? se(l) : d.kind === "column" ? k.value + (l + .5) * X.value : d.kind === "heatmap" ? k.value + (r + .5) * Z.value : k.value;
        S.value.scrollLeft = Math.max(0, c - S.value.clientWidth / 2), (d.kind === "bar" || d.kind === "heatmap") && (S.value.scrollTop = Math.max(0, (d.kind === "bar" ? ke(l) : 38 + l * re.value) - S.value.clientHeight / 2));
        const g = S.value.getBoundingClientRect();
        be(g.left + 20, g.top + 20)
      }

      function b(e) {
        var s;
        !O.value && (!(e.relatedTarget instanceof Node) || !((s = S.value) != null && s.contains(e.relatedTarget))) && q()
      }
      return (e, s) => (n(), u("figure", {
        ref_key: "figure",
        ref: $e,
        class: Te(["product-chart", "product-chart-" + m.kind])
      }, [t("figcaption", null, o(m.title), 1), m.kind !== "scatter" && m.kind !== "heatmap" && m.kind !== "funnel" ? (n(), u("ul", Ze, [(n(!0), u(v, null, f(m.series, (l, r) => (n(), u("li", {
        key: l.name
      }, [t("button", {
        type: "button",
        "aria-label": "显示或隐藏" + l.name,
        "aria-pressed": !D.value.includes(l.name),
        onClick: c => a(l.name)
      }, [(n(), u("svg", tt, [t("rect", {
        width: "12",
        height: "12",
        fill: F(r)
      }, null, 8, lt)])), J(o(l.name), 1)], 8, et)]))), 128))])) : B("", !0), t("div", {
        ref_key: "container",
        ref: S,
        class: "product-chart-scroll",
        tabindex: "0",
        "aria-label": m.title + "，方向键查看数据，可横向滚动",
        onPointerleave: Be,
        onMouseleave: Be,
        onFocusout: b,
        onKeydown: y,
        onScroll: Ee
      }, [(n(), u("svg", {
        class: "product-chart-canvas",
        viewBox: `0 0 ${N.value} ${T.value}`,
        width: N.value,
        height: T.value,
        role: "img",
        "aria-label": m.title,
        onPointermove: s[6] || (s[6] = l => Fe(l)),
        onClick: s[7] || (s[7] = l => Fe(l, !0))
      }, [t("title", null, o(m.title), 1), s[8] || (s[8] = t("desc", null, "移动鼠标查看同一维度的数据，点击固定提示，再次点击或按 Esc 关闭；方向键切换数据，完整数值见下方数据表。空值不绘制为零。", -1)), V.value ? (n(), u("g", ut, [m.kind === "line" ? (n(), u("line", {
        key: 0,
        x1: se(A.value),
        y1: "32",
        x2: se(A.value),
        y2: "268",
        stroke: "#BCA58B",
        "stroke-dasharray": "4 3"
      }, null, 8, ot)) : m.kind === "column" ? (n(), u("rect", {
        key: 1,
        x: k.value + A.value * X.value,
        y: "32",
        width: X.value,
        height: "236",
        fill: "#B5651D",
        "fill-opacity": ".06"
      }, null, 8, st)) : m.kind === "bar" ? (n(), u("rect", {
        key: 2,
        x: k.value,
        y: ke(A.value) - 4,
        width: W.value,
        height: ge.value,
        fill: "#B5651D",
        "fill-opacity": ".06"
      }, null, 8, rt)) : B("", !0)])) : B("", !0), m.kind === "column" ? (n(), u(v, {
        key: 1
      }, [(n(), u(v, null, f([0, 1, 2, 3, 4], l => t("g", {
        key: l
      }, [t("line", {
        x1: k.value,
        y1: 40 + l * 55,
        x2: N.value - _.value,
        y2: 40 + l * 55,
        stroke: "#EBEEF2"
      }, null, 8, it), t("text", {
        x: k.value - 10,
        y: 44 + l * 55,
        "text-anchor": "end"
      }, o(z(E.value - l * (E.value - Y.value) / 4)), 9, dt)])), 64)), (n(!0), u(v, null, f(m.labels, (l, r) => (n(), u("g", {
        key: l
      }, [(n(!0), u(v, null, f(m.series, (c, g) => (n(), u(v, {
        key: c.name
      }, [c.values[r] != null && !D.value.includes(c.name) ? (n(), u(v, {
        key: 0
      }, [t("rect", {
        x: Ae(r, g),
        y: Math.min(H(0), H(c.values[r])),
        width: xe.value,
        height: Math.abs(H(c.values[r]) - H(0)),
        rx: "3",
        fill: F(g),
        tabindex: "0",
        "aria-label": `${l} · ${c.name}：${L(c.values[r])}`,
        "data-row": r,
        onFocus: s[0] || (s[0] = $ => le($))
      }, null, 40, ct), t("text", {
        class: "product-mark-label",
        x: Ae(r, g) + xe.value / 2,
        y: H(c.values[r]) + (c.values[r] < 0 ? 14 : -6),
        "text-anchor": "middle",
        fill: F(g)
      }, o(z(c.values[r])), 9, vt)], 64)) : B("", !0)], 64))), 128)), t("text", {
        x: k.value + (r + .5) * X.value,
        y: "286",
        "text-anchor": "middle"
      }, o(Q(l)), 9, yt)]))), 128))], 64)) : m.kind === "bar" ? (n(), u(v, {
        key: 2
      }, [t("line", {
        x1: I(0),
        y1: "20",
        x2: I(0),
        y2: T.value - 40,
        stroke: "#C8B6A3"
      }, null, 8, ht), (n(!0), u(v, null, f(m.labels, (l, r) => (n(), u("g", {
        key: l
      }, [t("text", {
        x: k.value - 10,
        y: ke(r) + m.series.length * 5 + 4,
        "text-anchor": "end"
      }, [J(o(ue(l)), 1), t("title", null, o(l), 1)], 8, mt), (n(!0), u(v, null, f(m.series, (c, g) => (n(), u("g", {
        key: c.name
      }, [c.values[r] != null && !D.value.includes(c.name) ? (n(), u(v, {
        key: 0
      }, [t("rect", {
        x: Math.min(I(0), I(c.values[r])),
        y: ke(r) + g * 11,
        width: Math.abs(I(c.values[r]) - I(0)),
        height: "9",
        rx: "2",
        fill: F(g),
        tabindex: "0",
        "aria-label": `${l} · ${c.name}：${L(c.values[r])}`,
        "data-row": r,
        onFocus: s[1] || (s[1] = $ => le($))
      }, null, 40, pt), t("text", {
        class: "product-mark-label",
        x: I(c.values[r]) + (c.values[r] < 0 ? -5 : 5),
        y: ke(r) + g * 11 + 9,
        "text-anchor": c.values[r] < 0 ? "end" : "start"
      }, o(z(c.values[r])), 9, ft)], 64)) : B("", !0)]))), 128))]))), 128)), t("text", {
        x: I(Y.value),
        y: T.value - 12
      }, o(z(Y.value)), 9, gt), t("text", {
        x: I(E.value),
        y: T.value - 12,
        "text-anchor": "end"
      }, o(z(E.value)), 9, kt)], 64)) : m.kind === "line" || m.kind === "scatter" ? (n(), u(v, {
        key: 3
      }, [(n(), u(v, null, f([0, 1, 2, 3, 4], l => t("g", {
        key: l
      }, [t("line", {
        x1: k.value,
        y1: 40 + l * 55,
        x2: N.value - _.value,
        y2: 40 + l * 55,
        stroke: "#EBEEF2"
      }, null, 8, bt), t("text", {
        x: k.value - 10,
        y: 44 + l * 55,
        "text-anchor": "end"
      }, o(z(E.value - l * (E.value - Y.value) / 4)), 9, xt)])), 64)), m.yBoundary != null ? (n(), u("line", {
        key: 0,
        x1: k.value,
        y1: H(m.yBoundary),
        x2: N.value - _.value,
        y2: H(m.yBoundary),
        stroke: "#C0473B",
        "stroke-dasharray": "5 4"
      }, null, 8, Ct)) : B("", !0), m.kind === "line" ? (n(), u(v, {
        key: 1
      }, [(n(!0), u(v, null, f(m.series, (l, r) => (n(), u("g", {
        key: l.name,
        class: Te({
          "product-series-hidden": D.value.includes(l.name)
        })
      }, [(n(!0), u(v, null, f(Re(l), (c, g) => (n(), u("polyline", {
        key: g,
        points: c,
        fill: "none",
        stroke: F(r),
        "stroke-width": "2"
      }, null, 8, Mt))), 128)), (n(!0), u(v, null, f(l.values, (c, g) => (n(), u(v, {
        key: g
      }, [c != null && !D.value.includes(l.name) ? (n(), u("circle", {
        key: 0,
        cx: se(g),
        cy: H(c),
        r: V.value && A.value === g ? 6 : 4,
        stroke: V.value && A.value === g ? "#fff" : "none",
        "stroke-width": "2",
        fill: F(r),
        tabindex: "0",
        "aria-label": `${m.labels[g]} · ${l.name}：${L(c)}`,
        "data-row": g,
        onFocus: s[2] || (s[2] = $ => le($))
      }, null, 40, $t)) : B("", !0)], 64))), 128))], 2))), 128)), (n(!0), u(v, null, f(m.labels, (l, r) => (n(), u("text", {
        key: l,
        x: se(r),
        y: "286",
        "text-anchor": "middle"
      }, o(Q(l)), 9, wt))), 128))], 64)) : (n(), u(v, {
        key: 2
      }, [m.xBoundary != null ? (n(), u("line", {
        key: 0,
        x1: P(m.xBoundary),
        y1: "40",
        x2: P(m.xBoundary),
        y2: "260",
        stroke: "#C0473B",
        "stroke-dasharray": "5 4"
      }, null, 8, Bt)) : B("", !0), (n(!0), u(v, null, f(ie.value, (l, r) => (n(), u("g", {
        key: l.name
      }, [t("circle", {
        cx: P(l.x),
        cy: H(l.y),
        r: V.value && A.value === r ? 10 : 7,
        stroke: V.value && A.value === r ? "#30251D" : "none",
        "stroke-width": "2",
        fill: F(r),
        tabindex: "0",
        "aria-label": `${l.name}：${p(U)(l.x)} / ${p(ee)(l.y)}`,
        "data-row": r,
        onFocus: s[3] || (s[3] = c => le(c))
      }, null, 40, St), t("text", {
        x: P(l.x),
        y: H(l.y) - 12,
        "text-anchor": "middle"
      }, o(l.name), 9, _t)]))), 128)), t("text", {
        x: k.value,
        y: "286"
      }, "0%", 8, Dt), t("text", {
        x: N.value - _.value,
        y: "286",
        "text-anchor": "end"
      }, o(p(U)(te.value)), 9, Rt), t("text", {
        x: k.value + W.value / 2,
        y: "318",
        "text-anchor": "middle"
      }, "选中率（虚线 28%） · GMV", 8, At)], 64))], 64)) : m.kind === "funnel" ? (n(!0), u(v, {
        key: 4
      }, f(m.labels, (l, r) => {
        var c, g;
        return n(), u("g", {
          key: l,
          tabindex: "0",
          "aria-label": `${l}：${L(((c=m.series[0])==null?void 0:c.values[r])??null)}`,
          "data-row": r,
          onFocus: s[4] || (s[4] = $ => le($))
        }, [t("polygon", {
          points: Ve(r),
          fill: F(r)
        }, null, 8, Et), t("text", {
          x: k.value + W.value / 2,
          y: 21 + (r + .5) * 280 / Math.max(1, m.labels.length),
          "text-anchor": "middle",
          fill: "#fff"
        }, o(l) + " " + o(L(((g = m.series[0]) == null ? void 0 : g.values[r]) ?? null)), 9, Tt)], 40, Ft)
      }), 128)) : (n(), u(v, {
        key: 5
      }, [(n(!0), u(v, null, f(m.series, (l, r) => (n(), u("text", {
        key: l.name,
        x: k.value + r * Z.value + Z.value / 2,
        y: "24",
        "text-anchor": "middle"
      }, [J(o(Q(l.name)), 1), t("title", null, o(l.name), 1)], 8, Vt))), 128)), (n(!0), u(v, null, f(m.labels, (l, r) => (n(), u("g", {
        key: l
      }, [t("text", {
        x: k.value - 10,
        y: 38 + (r + .5) * re.value + 4,
        "text-anchor": "end"
      }, [J(o(ue(l)), 1), t("title", null, o(l), 1)], 8, Gt), (n(!0), u(v, null, f(m.series, (c, g) => (n(), u("g", {
        key: c.name,
        tabindex: "0",
        "aria-label": `${l} · ${c.name}：${L(c.values[r]??null)}`,
        "data-row": r,
        "data-column": g,
        onFocus: s[5] || (s[5] = $ => le($))
      }, [t("rect", {
        x: k.value + g * Z.value,
        y: 38 + r * re.value,
        width: Z.value - 2,
        height: re.value - 2,
        stroke: V.value && A.value === r && oe.value === g ? "#88501E" : "none",
        "stroke-width": "2",
        fill: F(0),
        "fill-opacity": c.values[r] == null ? 0 : .08 + .85 * (c.values[r] / E.value)
      }, null, 8, Lt), t("text", {
        x: k.value + g * Z.value + Z.value / 2,
        y: 38 + (r + .5) * re.value + 4,
        "text-anchor": "middle",
        fill: (c.values[r] ?? 0) / E.value > .55 ? "#fff" : "#30251D"
      }, o(L(c.values[r] ?? null)), 9, Ht)], 40, Nt))), 128))]))), 128))], 64))], 40, nt))], 40, at), V.value ? (n(), u("svg", {
        key: 1,
        class: "product-chart-tooltip-layer",
        width: me.value,
        height: "1"
      }, [(n(), u("foreignObject", {
        x: we.value.left,
        y: we.value.top,
        width: Math.max(1, me.value - 16),
        height: de.value.length * 26 + 80
      }, [t("div", {
        ref_key: "tooltip",
        ref: ye,
        class: "product-chart-tooltip",
        role: "tooltip"
      }, [t("strong", null, o(he.value), 1), (n(!0), u(v, null, f(de.value, l => (n(), u("span", {
        key: l.name
      }, [(n(), u("svg", Wt, [t("rect", {
        width: "8",
        height: "8",
        rx: "2",
        fill: l.color
      }, null, 8, zt)])), J(o(l.name) + "：" + o(l.value), 1)]))), 128)), O.value ? (n(), u("small", Ot, "已固定 · 再次点击或 Esc 关闭")) : B("", !0)], 512)], 8, qt))], 8, Pt)) : B("", !0), t("p", It, o(V.value), 1), t("details", Ut, [t("summary", null, o(m.title) + " · 数据表", 1), t("div", {
        class: "product-table-scroll",
        tabindex: "0",
        "aria-label": m.title + "数据表，可横向滚动"
      }, [t("table", null, [t("caption", null, o(m.title), 1), t("thead", null, [t("tr", null, [t("th", Xt, o(m.kind === "scatter" ? "设计师" : "维度"), 1), m.kind === "scatter" ? (n(), u(v, {
        key: 0
      }, [s[9] || (s[9] = t("th", {
        scope: "col"
      }, "选中率", -1)), s[10] || (s[10] = t("th", {
        scope: "col"
      }, "区间 GMV", -1))], 64)) : (n(!0), u(v, {
        key: 1
      }, f(m.series, l => (n(), u("th", {
        key: l.name,
        scope: "col"
      }, o(l.name), 1))), 128))])]), t("tbody", null, [m.kind === "scatter" ? (n(!0), u(v, {
        key: 0
      }, f(m.points, l => (n(), u("tr", {
        key: l.name
      }, [t("th", Kt, o(l.name), 1), t("td", null, o(p(U)(l.x)), 1), t("td", null, o(p(ee)(l.y)), 1)]))), 128)) : (n(!0), u(v, {
        key: 1
      }, f(m.labels, (l, r) => (n(), u("tr", {
        key: l
      }, [t("th", jt, o(l), 1), (n(!0), u(v, null, f(m.series, c => (n(), u("td", {
        key: c.name
      }, o(L(c.values[r] ?? null)), 1))), 128))]))), 128))])])], 8, Qt)])], 2))
    }
  }),
  Jt = ["aria-busy"],
  Yt = {
    class: "product-directory-header"
  },
  Zt = ["aria-expanded", "aria-pressed", "aria-label", "title"],
  el = {
    id: "product-directory-items",
    class: "product-directory-items"
  },
  tl = ["href", "aria-label", "title", "aria-current", "onClick"],
  ll = {
    class: "product-section-icon",
    "aria-hidden": "true",
    viewBox: "0 0 24 24"
  },
  al = ["d"],
  nl = {
    class: "product-report"
  },
  ul = ["max"],
  ol = ["min"],
  sl = ["value"],
  rl = ["value"],
  il = ["value"],
  dl = {
    key: 0,
    role: "status",
    class: "product-message"
  },
  cl = {
    key: 1,
    role: "alert",
    class: "product-error"
  },
  vl = {
    class: "product-applied"
  },
  yl = {
    class: "product-kpis"
  },
  hl = ["data-kpi"],
  ml = {
    key: 0,
    role: "status",
    class: "product-message"
  },
  pl = ["id", "aria-labelledby"],
  fl = ["id"],
  gl = {
    class: "product-caption"
  },
  kl = {
    class: "product-supplier-toolbar"
  },
  bl = ["onKeydown"],
  xl = {
    class: "product-supplier-options"
  },
  Cl = ["aria-pressed"],
  Ml = ["aria-pressed"],
  $l = {
    class: "product-supplier-matches"
  },
  wl = ["data-supplier-name", "aria-pressed", "onClick"],
  Bl = {
    key: 0,
    role: "status"
  },
  Sl = {
    class: "product-caption",
    "aria-live": "polite"
  },
  _l = {
    key: 0,
    role: "status",
    class: "product-caption"
  },
  Dl = {
    class: "product-table-scroll",
    tabindex: "0",
    "aria-label": "供应商汇总，可横向滚动"
  },
  Rl = {
    "data-supplier-summary": ""
  },
  Al = {
    scope: "row"
  },
  Fl = {
    class: "product-total"
  },
  El = {
    class: "product-table-scroll",
    tabindex: "0",
    "aria-label": "供应商月度下单明细，可横向滚动"
  },
  Tl = {
    "data-supplier-months": "",
    class: "product-month-table"
  },
  Vl = {
    scope: "row"
  },
  Gl = {
    class: "product-caption"
  },
  Nl = {
    class: "product-table-scroll",
    tabindex: "0",
    "aria-label": "设计师汇总表，可横向滚动"
  },
  Ll = ["data-designer"],
  Hl = {
    scope: "row"
  },
  Pl = {
    key: 0
  },
  ql = {
    class: "product-total"
  },
  Wl = {
    colspan: "4"
  },
  zl = {
    class: "product-table-scroll",
    tabindex: "0",
    "aria-label": "设计师月度开发明细，可横向滚动"
  },
  Ol = {
    "data-designer-months": "",
    class: "product-month-table"
  },
  Il = {
    key: 0,
    scope: "rowgroup",
    rowspan: "3"
  },
  Ul = {
    scope: "row"
  },
  Ql = {
    class: "product-table-scroll",
    tabindex: "0",
    "aria-label": "设计师月度 GMV 明细，可横向滚动"
  },
  Xl = {
    class: "product-month-table"
  },
  Kl = {
    scope: "row"
  },
  jl = {
    class: "product-total"
  },
  Jl = {
    class: "product-table-scroll",
    tabindex: "0",
    "aria-label": "品类季节明细，可横向滚动"
  },
  Yl = {
    scope: "row"
  },
  Zl = {
    class: "product-table-scroll",
    tabindex: "0",
    "aria-label": "设计师品类交叉明细，可横向滚动"
  },
  ea = {
    scope: "row"
  },
  ta = {
    key: 6,
    class: "product-note"
  },
  la = ["for"],
  aa = ["id", "value", "onInput"],
  na = {
    key: 7,
    class: "product-note"
  },
  ua = {
    class: "product-quality"
  },
  oa = {
    key: 3,
    role: "alert",
    class: "product-error"
  },
  ia = ze({
    __name: "ProductWorkbench",
    props: {
      userId: {}
    },
    setup(m) {
      const d = m,
        x = Qe({
          ...Ye(),
          designer: "",
          supplier: "",
          category: ""
        }),
        h = w(null),
        F = w(!1),
        L = w(""),
        z = w(""),
        ve = w([]);
      let Q, ue = 0;
      const V = ["一、月度开发趋势分析", "二、开发链路转化漏斗", "三、供应商维度分析", "四、设计师个人表现分析", "五、品类维度分析", "六、交叉分析：设计师 × 品类热力图"],
        $e = ["M3 17l6-6 4 3 8-10M3 3v18h18", "M3 4h18l-7 8v7l-4 2v-9z", "M3 21V7l9-4 9 4v14M3 10h18M7 14h2m6 0h2M10 21v-4h4v4", "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8M20 8v6m-3-3h6", "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z", "M3 3h18v18H3zM3 9h18M3 15h18M9 3v18M15 3v18"],
        ye = w(null),
        A = w(0),
        oe = w(!1),
        O = w(!1),
        D = w(!1),
        he = M(() => oe.value || O.value || D.value);

      function de(i) {
        D.value = !D.value, D.value || i.currentTarget.blur()
      }

      function we(i) {
        (!(i.relatedTarget instanceof Node) || !i.currentTarget.contains(i.relatedTarget)) && (O.value = !1)
      }
      let G;

      function q() {
        var e;
        const i = G instanceof HTMLElement ? G.getBoundingClientRect().top : 0,
          a = (e = ye.value) == null ? void 0 : e.querySelectorAll("[data-analysis]");
        if (!(a != null && a.length)) return;
        let y = 0;
        a.forEach((s, l) => {
          s.getBoundingClientRect().top <= i + 80 && (y = l)
        });
        const b = G instanceof HTMLElement ? G : document.documentElement;
        b.scrollTop > 0 && b.scrollTop + b.clientHeight >= b.scrollHeight - 2 && (y = a.length - 1), A.value = y
      }
      Oe(() => {
        var i;
        G = ((i = ye.value) == null ? void 0 : i.closest(".platform-content")) ?? window, G.addEventListener("scroll", q, {
          passive: !0
        })
      });
      const S = w({
          designers: [],
          suppliers: [],
          categories: []
        }),
        me = () => "product-notes:" + encodeURIComponent(d.userId);

      function pe() {
        z.value = "";
        try {
          const i = JSON.parse(localStorage.getItem(me()) ?? "[]");
          ve.value = V.map((a, y) => Array.isArray(i) && typeof i[y] == "string" ? i[y] : "")
        } catch {
          ve.value = V.map(() => ""), z.value = "无法读取浏览器备注，请检查浏览器存储设置。"
        }
      }

      function De(i, a) {
        ve.value[i] = a.target.value;
        try {
          localStorage.setItem(me(), JSON.stringify(ve.value)), z.value = ""
        } catch {
          z.value = "备注未能保存，请检查浏览器存储空间或权限。"
        }
      }

      function Y(i) {
        var y;
        const a = (y = ye.value) == null ? void 0 : y.querySelector("#product-section-" + i);
        a && (a.scrollIntoView({
          block: "start",
          behavior: "auto"
        }), a.focus({
          preventScroll: !0
        }), A.value = i)
      }
      async function E() {
        Q == null || Q.abort(), Q = new AbortController;
        const i = ++ue;
        h.value = null, F.value = !0, L.value = "";
        try {
          const a = await Ke.productOverview({
            dateFrom: x.dateFrom,
            dateTo: x.dateTo,
            ...x.designer ? {
              designer: x.designer
            } : {},
            ...x.supplier ? {
              supplier: x.supplier
            } : {},
            ...x.category ? {
              category: x.category
            } : {}
          }, Q.signal);
          if (i !== ue) return;
          h.value = a, S.value = a.filterOptions
        } catch (a) {
          i === ue && !je(a) && (L.value = a instanceof Error ? a.message : "数据加载失败，请重试")
        } finally {
          i === ue && (F.value = !1)
        }
      }
      He(() => d.userId, () => {
        pe(), S.value = {
          designers: [],
          suppliers: [],
          categories: []
        }, E()
      }, {
        immediate: !0
      }), Ie(() => {
        ++ue, Q == null || Q.abort(), G == null || G.removeEventListener("scroll", q)
      });
      const R = M(() => {
          var i;
          return ((i = h.value) == null ? void 0 : i.months) ?? []
        }),
        k = M(() => {
          var i;
          return [...((i = h.value) == null ? void 0 : i.suppliers) ?? []].sort((a, y) => y.totals.orderedCount - a.totals.orderedCount)
        }),
        _ = w(null),
        fe = w(""),
        N = w(null);

      function ge(i) {
        N.value = i
      }
      const T = M(() => _.value === null ? k.value.slice(0, 10) : _.value === "" ? k.value : k.value.filter(i => i.name === _.value)),
        H = M(() => k.value.filter(i => i.name.toLocaleLowerCase().includes(fe.value.trim().toLocaleLowerCase()))),
        W = M(() => _.value === null ? "下单前 10 家" : _.value === "" ? "全部供应商" : _.value);
      He(() => d.userId, () => {
        _.value = null, fe.value = ""
      });

      function se() {
        var i;
        N.value && (N.value.open = !1, (i = N.value.querySelector("summary")) == null || i.focus())
      }

      function I(i) {
        _.value = i, fe.value = "", se()
      }

      function ke(i) {
        !i.currentTarget.contains(i.relatedTarget) && N.value && (N.value.open = !1)
      }
      const te = M(() => {
          var i;
          return ((i = h.value) == null ? void 0 : i.designers) ?? []
        }),
        P = M(() => {
          var i;
          return ((i = h.value) == null ? void 0 : i.categories) ?? []
        }),
        Re = M(() => te.value.filter(i => !i.gmvOnly)),
        Z = i => [{
          name: "开发款数",
          values: i.map(a => a.totals.developmentCount)
        }, {
          name: "下单款数",
          values: i.map(a => a.totals.orderedCount)
        }],
        re = (i, a) => a.map(y => ({
          name: y.name,
          values: R.value.map(b => {
            var e;
            return ((e = y.monthly.find(s => s.month === b)) == null ? void 0 : e[i]) ?? null
          })
        })),
        X = M(() => {
          var i;
          return [...new Set(((i = h.value) == null ? void 0 : i.crossing.map(a => a.designer)) ?? [])]
        }),
        xe = M(() => P.value.map(i => ({
          name: i.name,
          values: X.value.map(a => {
            var y, b;
            return ((b = (y = h.value) == null ? void 0 : y.crossing.find(e => e.designer === a && e.category === i.name)) == null ? void 0 : b.orderedCount) ?? 0
          })
        }))),
        Ae = M(() => R.value.map(i => ({
          name: i,
          values: T.value.map(a => {
            var y;
            return ((y = a.monthly.find(b => b.month === i)) == null ? void 0 : y.orderedCount) ?? 0
          })
        }))),
        Ve = M(() => {
          const i = {
            draftCount: 0,
            developmentCount: 0,
            orderedCount: 0,
            selectionRate: null,
            averageCycleDays: null,
            validCycleCount: 0,
            excludedCycleCount: 0
          };
          let a = 0;
          for (const y of T.value) {
            for (const b of ["draftCount", "developmentCount", "orderedCount", "validCycleCount", "excludedCycleCount"]) i[b] += y.totals[b];
            a += (y.totals.averageCycleDays ?? 0) * y.totals.validCycleCount
          }
          return i.selectionRate = i.developmentCount ? i.orderedCount / i.developmentCount : null, i.averageCycleDays = i.validCycleCount ? a / i.validCycleCount : null, i
        }),
        ie = i => R.value.every(a => a.slice(0, 4) === i.slice(0, 4)) ? `${Number(i.slice(5))}月` : `${i.slice(0,4)}年${Number(i.slice(5))}月`,
        be = [{
          key: "developmentCount",
          label: "开发款数"
        }, {
          key: "orderedCount",
          label: "下单款数"
        }, {
          key: "selectionRate",
          label: "选中率"
        }],
        Ce = (i, a, y) => {
          var e;
          const b = ((e = i.monthly.find(s => s.month === a)) == null ? void 0 : e[y]) ?? null;
          return y === "selectionRate" ? U(b) : C(b)
        },
        Fe = M(() => h.value ? [{
          key: "draft",
          label: "总下稿数",
          value: C(h.value.summary.draftCount),
          unit: "条记录"
        }, {
          key: "development",
          label: "总开发款数",
          value: C(h.value.summary.developmentCount),
          unit: "款 · 汇总开发量"
        }, {
          key: "ordered",
          label: "总下单款数",
          value: C(h.value.summary.orderedCount),
          unit: "条已下单记录"
        }, {
          key: "selection",
          label: "整体选中率",
          value: U(h.value.summary.selectionRate),
          unit: "下单款数 / 开发款数"
        }, {
          key: "cycle",
          label: "平均开发周期",
          value: C(h.value.summary.averageCycleDays),
          unit: "天 · 有效出样日期 − 下稿日期"
        }] : []),
        le = [{
          key: "developmentCount",
          label: "开发款数"
        }, {
          key: "orderedCount",
          label: "下单款数"
        }, {
          key: "selectionRate",
          label: "选中率"
        }, {
          key: "averageCycleDays",
          label: "周期（天）"
        }],
        Be = (i, a) => a === "selectionRate" ? U(i[a]) : C(i[a]),
        Ee = i => i === null ? "未匹配" : Je(i / 1e4) ?? (i / 1e4).toLocaleString("zh-CN", {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2
        });
      return (i, a) => (n(), u("main", {
        ref_key: "workbench",
        ref: ye,
        class: "product-workbench",
        "aria-busy": F.value
      }, [h.value ? (n(), u("nav", {
        key: 0,
        class: Te(["product-section-links", {
          "is-expanded": he.value
        }]),
        "aria-label": "分析章节",
        onPointerenter: a[0] || (a[0] = y => oe.value = y.pointerType === "mouse"),
        onPointerleave: a[1] || (a[1] = y => oe.value = !1),
        onFocusin: a[2] || (a[2] = y => O.value = !0),
        onFocusout: we
      }, [t("div", Yt, [a[12] || (a[12] = t("p", {
        class: "product-directory-title"
      }, "分析目录", -1)), t("button", {
        class: "product-directory-toggle",
        type: "button",
        "aria-controls": "product-directory-items",
        "aria-expanded": he.value,
        "aria-pressed": D.value,
        "aria-label": D.value ? "取消固定目录" : "展开并固定目录",
        title: D.value ? "取消固定，移开后收起" : "展开并固定目录",
        onClick: de
      }, [...a[11] || (a[11] = [t("svg", {
        class: "product-section-icon",
        "aria-hidden": "true",
        viewBox: "0 0 24 24"
      }, [t("path", {
        d: "M3 4h18v16H3zM9 4v16M13 9l3 3-3 3"
      })], -1)])], 8, Zt)]), t("div", el, [(n(), u(v, null, f(V, (y, b) => t("a", {
        key: y,
        href: "#product-section-" + b,
        "aria-label": y.split("、")[1],
        title: y.split("、")[1],
        "aria-current": A.value === b ? "location" : void 0,
        onClick: Ge(e => Y(b), ["prevent"])
      }, [(n(), u("svg", ll, [t("path", {
        d: $e[b]
      }, null, 8, al)])), t("span", null, o(y.split("、")[1]), 1)], 8, tl)), 64))])], 34)) : B("", !0), t("div", nl, [t("header", {
        class: "product-header"
      }, [a[13] || (a[13] = t("h1", null, "开发选中率看板", -1)), t("button", {
        type: "button",
        "data-refresh": "",
        onClick: E
      }, "刷新数据")]), t("form", {
        class: "product-filters",
        onSubmit: Ge(E, ["prevent"])
      }, [t("label", null, [a[14] || (a[14] = J("开始日期", -1)), Me(t("input", {
        "onUpdate:modelValue": a[3] || (a[3] = y => x.dateFrom = y),
        name: "dateFrom",
        type: "date",
        required: "",
        max: x.dateTo
      }, null, 8, ul), [
        [Ne, x.dateFrom]
      ])]), t("label", null, [a[15] || (a[15] = J("结束日期", -1)), Me(t("input", {
        "onUpdate:modelValue": a[4] || (a[4] = y => x.dateTo = y),
        name: "dateTo",
        type: "date",
        required: "",
        min: x.dateFrom
      }, null, 8, ol), [
        [Ne, x.dateTo]
      ])]), t("label", null, [a[17] || (a[17] = J("设计师", -1)), Me(t("select", {
        "onUpdate:modelValue": a[5] || (a[5] = y => x.designer = y),
        name: "designer"
      }, [a[16] || (a[16] = t("option", {
        value: ""
      }, "全部设计师", -1)), x.designer && !S.value.designers.includes(x.designer) ? (n(), u("option", {
        key: 0,
        value: x.designer
      }, o(x.designer) + "（当前区间无记录）", 9, sl)) : B("", !0), (n(!0), u(v, null, f(S.value.designers, y => (n(), u("option", {
        key: y
      }, o(y), 1))), 128))], 512), [
        [Le, x.designer]
      ])]), t("label", null, [a[19] || (a[19] = J("打样供应商", -1)), Me(t("select", {
        "onUpdate:modelValue": a[6] || (a[6] = y => x.supplier = y),
        name: "supplier"
      }, [a[18] || (a[18] = t("option", {
        value: ""
      }, "全部打样供应商", -1)), x.supplier && !S.value.suppliers.includes(x.supplier) ? (n(), u("option", {
        key: 0,
        value: x.supplier
      }, o(x.supplier) + "（当前区间无记录）", 9, rl)) : B("", !0), (n(!0), u(v, null, f(S.value.suppliers, y => (n(), u("option", {
        key: y
      }, o(y), 1))), 128))], 512), [
        [Le, x.supplier]
      ])]), t("label", null, [a[21] || (a[21] = J("产品大类", -1)), Me(t("select", {
        "onUpdate:modelValue": a[7] || (a[7] = y => x.category = y),
        name: "category"
      }, [a[20] || (a[20] = t("option", {
        value: ""
      }, "全部产品大类", -1)), x.category && !S.value.categories.includes(x.category) ? (n(), u("option", {
        key: 0,
        value: x.category
      }, o(x.category) + "（当前区间无记录）", 9, il)) : B("", !0), (n(!0), u(v, null, f(S.value.categories, y => (n(), u("option", {
        key: y
      }, o(y), 1))), 128))], 512), [
        [Le, x.category]
      ])]), a[22] || (a[22] = t("button", {
        type: "submit"
      }, "应用筛选", -1))], 32), F.value ? (n(), u("p", dl, "正在读取产品与销售数据…")) : B("", !0), L.value ? (n(), u("p", cl, o(L.value) + "。请刷新重试。", 1)) : B("", !0), h.value ? (n(), u(v, {
        key: 2
      }, [t("p", vl, "当前统计范围：" + o(h.value.query.dateFrom) + " 至 " + o(h.value.query.dateTo) + " · " + o(h.value.query.designer || "全部设计师") + " · " + o(h.value.query.supplier || "全部打样供应商") + " · " + o(h.value.query.category || "全部产品大类"), 1), t("div", yl, [(n(!0), u(v, null, f(Fe.value, y => (n(), u("article", {
        key: y.key,
        "data-kpi": y.key
      }, [t("h2", null, o(y.label), 1), t("strong", null, o(y.value), 1), t("span", null, o(y.unit), 1)], 8, hl))), 128))]), !p(_e)() && h.value.summary.draftCount === 0 ? (n(), u("p", ml, "当前筛选暂无开发记录。若存在销售归属数据，仍在设计师区展示。")) : B("", !0), (n(), u(v, null, f(V, (y, b) => t("section", {
        id: "product-section-" + b,
        key: y,
        "data-analysis": "",
        tabindex: "-1",
        "aria-labelledby": "product-title-" + b
      }, [t("h2", {
        id: "product-title-" + b,
        class: "product-section-title"
      }, o(y), 9, fl), b === 0 ? (n(), u(v, {
        key: 0
      }, [K(j, {
        title: "月度开发与下单款数",
        kind: "column",
        colors: ["#E8C9A6", "#B5651D"],
        labels: R.value,
        series: [{
          name: "开发款数",
          values: h.value.monthly.map(e => e.developmentCount)
        }, {
          name: "下单款数",
          values: h.value.monthly.map(e => e.orderedCount)
        }]
      }, null, 8, ["labels", "series"]), K(j, {
        title: "月度选中率",
        kind: "line",
        unit: "rate",
        colors: ["#2F6D62"],
        labels: R.value,
        series: [{
          name: "选中率",
          values: h.value.monthly.map(e => e.selectionRate)
        }],
        "y-boundary": .28
      }, null, 8, ["labels", "series"])], 64)) : b === 1 ? (n(), u(v, {
        key: 1
      }, [K(j, {
        title: "下稿 → 开发 → 下单",
        kind: "funnel",
        labels: ["下稿", "开发", "下单"],
        series: [{
          name: "数量",
          values: [h.value.summary.draftCount, h.value.summary.developmentCount, h.value.summary.orderedCount]
        }]
      }, null, 8, ["series"]), t("p", gl, "下稿到开发 " + o(p(U)(h.value.summary.draftCount ? h.value.summary.developmentCount / h.value.summary.draftCount : null)) + " · 开发到下单 " + o(p(U)(h.value.summary.selectionRate)), 1)], 64)) : b === 2 ? (n(), u(v, {
        key: 2
      }, [t("div", kl, [t("details", {
        ref_for: !0,
        ref: ge,
        class: "product-supplier-picker",
        onKeydown: Xe(Ge(se, ["stop"]), ["esc"]),
        onFocusout: ke
      }, [t("summary", null, [J("供应商筛选：" + o(W.value), 1), a[23] || (a[23] = t("span", {
        "aria-hidden": "true"
      }, "⌄", -1))]), t("div", xl, [a[24] || (a[24] = t("label", {
        for: "product-supplier-search"
      }, "搜索供应商", -1)), Me(t("input", {
        id: "product-supplier-search",
        "onUpdate:modelValue": a[8] || (a[8] = e => fe.value = e),
        type: "search",
        autocomplete: "off",
        placeholder: "输入供应商名称"
      }, null, 512), [
        [Ne, fe.value]
      ]), t("button", {
        type: "button",
        "data-supplier-mode": "top",
        "aria-pressed": _.value === null,
        onClick: a[9] || (a[9] = e => I(null))
      }, "下单前 10 家", 8, Cl), t("button", {
        type: "button",
        "data-supplier-mode": "all",
        "aria-pressed": _.value === "",
        onClick: a[10] || (a[10] = e => I(""))
      }, "全部供应商（" + o(p(C)(k.value.length)) + " 家）", 9, Ml), t("div", $l, [(n(!0), u(v, null, f(H.value, e => (n(), u("button", {
        key: e.name,
        type: "button",
        "data-supplier-name": e.name,
        "aria-pressed": _.value === e.name,
        onClick: s => I(e.name)
      }, o(e.name), 9, wl))), 128)), H.value.length ? B("", !0) : (n(), u("p", Bl, "没有匹配的供应商"))])])], 40, bl), t("p", Sl, "显示 " + o(p(C)(T.value.length)) + " / " + o(p(C)(k.value.length)) + " 家 · 按下单款数排序", 1)]), T.value.length ? B("", !0) : (n(), u("p", _l, "当前区间没有该供应商的记录，请切换供应商。")), K(j, {
        title: "供应商开发 / 下单排行（按下单款数）",
        kind: "bar",
        colors: ["#E8C9A6", "#B5651D"],
        labels: T.value.map(e => e.name),
        series: Z(T.value)
      }, null, 8, ["labels", "series"]), K(j, {
        title: "供应商 × 月度下单款数热力图",
        kind: "heatmap",
        labels: T.value.map(e => e.name),
        series: Ae.value
      }, null, 8, ["labels", "series"]), t("div", Dl, [t("table", Rl, [a[27] || (a[27] = t("caption", null, "供应商汇总", -1)), t("thead", null, [t("tr", null, [a[25] || (a[25] = t("th", {
        scope: "col"
      }, "供应商", -1)), (n(), u(v, null, f(le, e => t("th", {
        key: e.key,
        scope: "col"
      }, o(e.label), 1)), 64))])]), t("tbody", null, [(n(!0), u(v, null, f(T.value, e => (n(), u("tr", {
        key: e.name
      }, [t("th", Al, o(e.name), 1), (n(), u(v, null, f(le, s => t("td", {
        key: s.key
      }, o(Be(e.totals, s.key)), 1)), 64))]))), 128)), t("tr", Fl, [a[26] || (a[26] = t("th", {
        scope: "row"
      }, "所示供应商合计", -1)), (n(), u(v, null, f(le, e => t("td", {
        key: e.key
      }, o(Be(Ve.value, e.key)), 1)), 64))])])])]), t("div", El, [t("table", Tl, [a[29] || (a[29] = t("caption", null, "供应商月度下单明细", -1)), t("thead", null, [t("tr", null, [a[28] || (a[28] = t("th", {
        scope: "col"
      }, "供应商", -1)), (n(!0), u(v, null, f(R.value, e => (n(), u("th", {
        key: e,
        scope: "col"
      }, o(ie(e)), 1))), 128))])]), t("tbody", null, [(n(!0), u(v, null, f(T.value, e => (n(), u("tr", {
        key: e.name
      }, [t("th", Vl, o(e.name), 1), (n(!0), u(v, null, f(R.value, s => (n(), u("td", {
        key: s
      }, o(Ce(e, s, "orderedCount")), 1))), 128))]))), 128))])])])], 64)) : b === 3 ? (n(), u(v, {
        key: 3
      }, [K(j, {
        title: "设计师月度选中率",
        kind: "line",
        unit: "rate",
        labels: R.value,
        series: re("selectionRate", Re.value),
        "y-boundary": .28
      }, null, 8, ["labels", "series"]), K(j, {
        title: "设计师开发 / 下单对比",
        kind: "bar",
        colors: ["#E8C9A6", "#B5651D"],
        labels: te.value.map(e => e.name),
        series: Z(te.value)
      }, null, 8, ["labels", "series"]), K(j, {
        title: "设计师月度 GMV（按销售月份）",
        kind: "line",
        unit: "money",
        labels: R.value,
        series: te.value.map(e => ({
          name: e.name,
          values: R.value.map(s => {
            var l;
            return ((l = e.monthlyGmv.find(r => r.month === s)) == null ? void 0 : l.gmv) ?? null
          })
        }))
      }, null, 8, ["labels", "series"]), K(j, {
        title: "选中率 × 区间 GMV 定位",
        kind: "scatter",
        unit: "money",
        points: te.value.map(e => ({
          name: e.name,
          x: e.totals.selectionRate,
          y: e.gmv
        })),
        "x-boundary": .28,
        "y-boundary": h.value.designerGmvBoundary
      }, null, 8, ["points", "y-boundary"]), t("p", Gl, "定位分界：选中率 " + o(p(_e)() ? "**%" : "28%") + " · 设计师区间 GMV 均值 " + o(p(ee)(h.value.designerGmvBoundary)) + "。完整计算说明见页面底部。", 1), t("div", Nl, [t("table", null, [a[31] || (a[31] = t("caption", null, "设计师汇总", -1)), a[32] || (a[32] = t("thead", null, [t("tr", null, [t("th", {
        scope: "col"
      }, "设计师"), t("th", {
        scope: "col"
      }, "开发款数"), t("th", {
        scope: "col"
      }, "下单款数"), t("th", {
        scope: "col"
      }, "选中率"), t("th", {
        scope: "col"
      }, "区间 GMV"), t("th", {
        scope: "col"
      }, "月均 GMV"), t("th", {
        scope: "col"
      }, "单款 GMV"), t("th", {
        scope: "col"
      }, "达标状态"), t("th", {
        scope: "col"
      }, "匹配 / 未匹配款号")])], -1)), t("tbody", null, [(n(!0), u(v, null, f(te.value, e => (n(), u("tr", {
        key: e.name,
        "data-designer": e.name
      }, [t("th", Hl, [J(o(e.name), 1), e.gmvOnly ? (n(), u("small", Pl, "仅销售归属")) : B("", !0)]), t("td", null, o(p(C)(e.totals.developmentCount)), 1), t("td", null, o(p(C)(e.totals.orderedCount)), 1), t("td", null, o(p(U)(e.totals.selectionRate)), 1), t("td", null, o(p(ee)(e.gmv)), 1), t("td", null, o(p(ee)(e.monthlyAverageGmv)), 1), t("td", null, o(e.gmvPerOrdered === null ? "—" : p(ee)(e.gmvPerOrdered)), 1), t("td", null, o(e.selectionStatus === "no-development" ? "暂无开发" : e.selectionStatus === "met" ? "已达标" : "未达标"), 1), t("td", null, o(p(C)(e.matchedStyleCount)) + " / " + o(p(C)(e.unmatchedStyleCount)), 1)], 8, Ll))), 128)), t("tr", ql, [a[30] || (a[30] = t("th", {
        scope: "row"
      }, "区间 GMV 合计（含未分配）", -1)), t("td", null, o(p(C)(h.value.summary.developmentCount)), 1), t("td", null, o(p(C)(h.value.summary.orderedCount)), 1), t("td", null, o(p(U)(h.value.summary.selectionRate)), 1), t("td", null, o(p(ee)(h.value.gmvCoverage.totalGmv)), 1), t("td", Wl, "已分配 " + o(p(ee)(h.value.gmvCoverage.assignedGmv)) + " · 未分配 " + o(p(ee)(h.value.gmvCoverage.unassignedGmv)), 1)])])])]), t("div", zl, [t("table", Ol, [a[35] || (a[35] = t("caption", null, "设计师月度开发明细（按下稿月份）", -1)), t("thead", null, [t("tr", null, [a[33] || (a[33] = t("th", {
        scope: "col"
      }, "设计师", -1)), a[34] || (a[34] = t("th", {
        scope: "col"
      }, "指标", -1)), (n(!0), u(v, null, f(R.value, e => (n(), u("th", {
        key: e,
        scope: "col"
      }, o(ie(e)), 1))), 128))])]), t("tbody", null, [(n(!0), u(v, null, f(Re.value, e => (n(), u(v, {
        key: e.name
      }, [(n(), u(v, null, f(be, (s, l) => t("tr", {
        key: s.key
      }, [l === 0 ? (n(), u("th", Il, o(e.name), 1)) : B("", !0), t("th", Ul, o(s.label), 1), (n(!0), u(v, null, f(R.value, r => (n(), u("td", {
        key: r,
        class: Te({
          "product-rate-cell": s.key === "selectionRate"
        })
      }, o(Ce(e, r, s.key)), 3))), 128))])), 64))], 64))), 128))])])]), t("div", Ql, [t("table", Xl, [a[38] || (a[38] = t("caption", null, "设计师月度 GMV 明细（销售月份，单位：万元）", -1)), t("thead", null, [t("tr", null, [a[36] || (a[36] = t("th", {
        scope: "col"
      }, "设计师", -1)), (n(!0), u(v, null, f(R.value, e => (n(), u("th", {
        key: e,
        scope: "col"
      }, o(ie(e)), 1))), 128))])]), t("tbody", null, [(n(!0), u(v, null, f(te.value, e => (n(), u("tr", {
        key: e.name
      }, [t("th", Kl, o(e.name), 1), (n(!0), u(v, null, f(R.value, s => {
        var l;
        return n(), u("td", {
          key: s
        }, o(Ee(((l = e.monthlyGmv.find(r => r.month === s)) == null ? void 0 : l.gmv) ?? null)), 1)
      }), 128))]))), 128)), t("tr", jl, [a[37] || (a[37] = t("th", {
        scope: "row"
      }, "合计（含未分配）", -1)), (n(!0), u(v, null, f(R.value, e => {
        var s;
        return n(), u("td", {
          key: e
        }, o(Ee(((s = h.value.gmvCoverage.monthly.find(l => l.month === e)) == null ? void 0 : s.totalGmv) ?? null)), 1)
      }), 128))])])])])], 64)) : b === 4 ? (n(), u(v, {
        key: 4
      }, [K(j, {
        title: "品类春夏 / 秋冬开发占比",
        kind: "bar",
        unit: "rate",
        colors: ["#7AB0A5", "#B5651D"],
        labels: P.value.map(e => e.name),
        series: [{
          name: "春夏",
          values: P.value.map(e => e.springSummer.developmentShare)
        }, {
          name: "秋冬",
          values: P.value.map(e => e.autumnWinter.developmentShare)
        }]
      }, null, 8, ["labels", "series"]), K(j, {
        title: "品类选中率",
        kind: "bar",
        unit: "rate",
        colors: ["#B96A63"],
        labels: P.value.map(e => e.name),
        series: [{
          name: "选中率",
          values: P.value.map(e => e.totals.selectionRate)
        }]
      }, null, 8, ["labels", "series"]), t("div", Jl, [t("table", null, [a[39] || (a[39] = t("caption", null, "品类汇总", -1)), a[40] || (a[40] = t("thead", null, [t("tr", null, [t("th", {
        scope: "col"
      }, "品类"), t("th", {
        scope: "col"
      }, "开发款数"), t("th", {
        scope: "col"
      }, "下单款数"), t("th", {
        scope: "col"
      }, "选中率"), t("th", {
        scope: "col"
      }, "春夏开发"), t("th", {
        scope: "col"
      }, "秋冬开发")])], -1)), t("tbody", null, [(n(!0), u(v, null, f(P.value, e => (n(), u("tr", {
        key: e.name
      }, [t("th", Yl, o(e.name), 1), t("td", null, o(p(C)(e.totals.developmentCount)), 1), t("td", null, o(p(C)(e.totals.orderedCount)), 1), t("td", null, o(p(U)(e.totals.selectionRate)), 1), t("td", null, o(p(C)(e.springSummer.developmentCount)), 1), t("td", null, o(p(C)(e.autumnWinter.developmentCount)), 1)]))), 128))])])]), a[41] || (a[41] = t("p", {
        class: "product-caption"
      }, "春夏按下稿月份 1–6 月，秋冬按 7–12 月；占比为该品类开发量 / 同季全部开发量。", -1))], 64)) : (n(), u(v, {
        key: 5
      }, [K(j, {
        title: "设计师 × 产品大类下单款数",
        kind: "heatmap",
        labels: X.value,
        series: xe.value
      }, null, 8, ["labels", "series"]), t("div", Zl, [t("table", null, [a[43] || (a[43] = t("caption", null, "设计师 × 品类下单明细", -1)), t("thead", null, [t("tr", null, [a[42] || (a[42] = t("th", {
        scope: "col"
      }, "设计师 / 品类", -1)), (n(!0), u(v, null, f(P.value, e => (n(), u("th", {
        key: e.name,
        scope: "col"
      }, o(e.name), 1))), 128))])]), t("tbody", null, [(n(!0), u(v, null, f(X.value, e => (n(), u("tr", {
        key: e
      }, [t("th", ea, o(e), 1), (n(!0), u(v, null, f(P.value, s => {
        var l;
        return n(), u("td", {
          key: s.name
        }, o(p(C)(((l = h.value.crossing.find(r => r.designer === e && r.category === s.name)) == null ? void 0 : l.orderedCount) ?? 0)), 1)
      }), 128))]))), 128))])])])], 64)), p(_e)() ? (n(), u("div", na, "本节分析备注 · 暂无权限")) : (n(), u("div", ta, [t("label", {
        for: "product-note-" + b
      }, "本节分析备注 · 仅保存在当前浏览器", 8, la), t("textarea", {
        id: "product-note-" + b,
        value: ve.value[b],
        rows: "2",
        placeholder: "记录分析结论、异常原因和下一步动作…",
        onInput: e => De(b, e)
      }, null, 40, aa)]))], 8, pl)), 64)), t("details", ua, [a[44] || (a[44] = t("summary", null, "统计口径、数据质量与销售覆盖", -1)), t("p", null, "按下稿日期筛选开发记录；月度下单按下稿月份归属，采购状态为当前快照。日期含首尾两天，默认按北京时间（Asia/Shanghai）。下稿为开发记录数，开发为开发量字段合计，下单按款号关联ERP 采购单（purchase_orders），仅统计已确认 / 已完成且采购数量大于 0 的匹配记录；作废、删除、待审核不计入。每条开发记录最多计 1 次，多颜色尺码和补单不重复累计；无款号或未匹配不计下单。选中率目标 " + o(p(_e)() ? "**%" : "28%") + "，零开发量显示“—”。", 1), t("p", null, "周期有效样本 " + o(p(C)(h.value.summary.validCycleCount)) + " 条，排除 " + o(p(C)(h.value.summary.excludedCycleCount)) + " 条（缺失 " + o(p(C)(h.value.dataQuality.missingCycleCount)) + "，负周期 " + o(p(C)(h.value.dataQuality.negativeCycleCount)) + "）。", 1), t("p", null, "GMV 使用筛选开发款号对应的同区间销售，月度归销售月份；月均除以覆盖的 " + o(R.value.length) + " 个日历月，单款 GMV 除以下单款数。每款仅分配一次，归属冲突或无设计师的款式单列未分配；仅销售归属表示没有当前筛选的开发记录。", 1), t("p", null, "款号匹配 " + o(p(C)(h.value.gmvCoverage.matchedStyleCount)) + " / " + o(p(C)(h.value.gmvCoverage.styleCount)) + "；未匹配 " + o(p(C)(h.value.gmvCoverage.unmatchedStyleCount)) + "，归属冲突 " + o(p(C)(h.value.gmvCoverage.conflictingStyleCount)) + "，无设计师归属 " + o(p(C)(h.value.gmvCoverage.unownedStyleCount)) + "。未匹配 GMV 显示“未匹配”，匹配后无区间销售可为 ¥0.00。", 1), t("p", null, "缺失设计师 " + o(p(C)(h.value.dataQuality.missingDesignerCount)) + "，打样供应商 " + o(p(C)(h.value.dataQuality.missingSupplierCount)) + "，品类 " + o(p(C)(h.value.dataQuality.missingCategoryCount)) + "，款号 " + o(p(C)(h.value.dataQuality.missingStyleCount)) + "；重复款号 " + o(p(C)(h.value.dataQuality.duplicateStyleCount)) + "。产品大类优先用新分类，空值回退原分类；缺失维度归入“未填写 / 未分类”。", 1)])], 64)) : B("", !0), z.value ? (n(), u("p", oa, o(z.value), 1)) : B("", !0)])], 8, Jt))
    }
  });
export {
  ia as
  default
};