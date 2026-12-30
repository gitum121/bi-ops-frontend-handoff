function _aiHref(ctx, prompt) {
  const p = new URLSearchParams({
    new: "1",
    aiPrompt: prompt
  });
  if (ctx) p.set("aiContext", ctx);
  return "/business-ai/workspace/?" + p.toString()
}

function _aiBtn(h, href, label) {
  return h("a", {
    class: "ai-diagnose-link",
    href,
    title: label
  }, [h("svg", {
    viewBox: "0 0 24 24",
    "aria-hidden": "true"
  }, [h("path", {
    d: "M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3Z"
  })]), h("span", null, label)])
}
import {
  K as St,
  L as Xe,
  M as qt,
  N as Zt,
  O as st,
  S as Ye,
  P as ie,
  Q as ce,
  R as oe,
  U as Gt,
  V as ta,
  W as ve,
  X as Ge,
  Y as de,
  Z as ea,
  $ as Oe,
  a0 as pe,
  a1 as aa,
  a2 as Xt,
  a3 as he,
  a4 as At,
  a5 as fe,
  a6 as ge,
  a7 as Re,
  a8 as jt,
  a9 as me,
  aa as Ot,
  ab as Bt,
  ac as Ne,
  ad as na,
  ae as ra,
  af as la,
  ag as ia,
  ah as oa,
  ai as Yt,
  aj as bt,
  ak as sa,
  al as ua,
  am as ca,
  an as va,
  ao as da,
  ap as ye,
  aq as be,
  ar as pa,
  as as _e,
  at as ha,
  au as fa,
  av as ga,
  aw as se,
  ax as ze,
  ay as ma,
  az as Vt,
  aA as ya,
  aB as Be,
  aC as ba,
  aD as _a,
  aE as ka,
  aF as Sa,
  aG as Ca,
  aH as ke,
  aI as wa,
  aJ as Se,
  aK as Da,
  aL as Ce,
  aM as xa,
  aN as $a,
  aO as Rt,
  aP as La,
  aQ as Tt,
  aR as Pa,
  aS as Ta,
  aT as Ia,
  aU as Aa,
  aV as Fa,
  aW as Ea,
  aX as Ga,
  aY as Oa,
  aZ as Ra,
  a_ as Wt,
  a as Ve,
  d as Ht,
  a$ as Na,
  b0 as za,
  b1 as Ba,
  b2 as Va,
  b3 as Wa,
  m as ue,
  w as kt,
  o as We,
  b as C,
  c as w,
  n as yt,
  e as s,
  t as G,
  r as M,
  f as nt,
  b4 as qa,
  _ as Ut,
  l as vt,
  F as q,
  i as Y,
  h as lt,
  q as Nt,
  s as gt,
  v as mt,
  g as qe,
  D as It,
  b5 as Ha,
  H as we,
  b6 as Ua
} from "./index-DbioWDwp-pf15.js";
var ja = (function(l) {
  St(e, l);

  function e() {
    var t = l !== null && l.apply(this, arguments) || this;
    return t.type = e.type, t.hasSymbolVisual = !0, t
  }
  return e.prototype.getInitialData = function(t) {
    return Xe(null, this, {
      useEncodeDefaulter: !0
    })
  }, e.prototype.getLegendIcon = function(t) {
    var a = new qt,
      r = Zt("line", 0, t.itemHeight / 2, t.itemWidth, 0, t.lineStyle.stroke, !1);
    a.add(r), r.setStyle(t.lineStyle);
    var n = this.getData().getVisual("symbol"),
      i = this.getData().getVisual("symbolRotate"),
      v = n === "none" ? "circle" : n,
      c = t.itemHeight * .8,
      o = Zt(v, (t.itemWidth - c) / 2, (t.itemHeight - c) / 2, c, c, t.itemStyle.fill);
    a.add(o), o.setStyle(t.itemStyle);
    var d = t.iconRotate === "inherit" ? i : t.iconRotate || 0;
    return o.rotation = d * Math.PI / 180, o.setOrigin([t.itemWidth / 2, t.itemHeight / 2]), v.indexOf("empty") > -1 && (o.style.stroke = o.style.fill, o.style.fill = st.color.neutral00, o.style.lineWidth = 2), a
  }, e.type = "series.line", e.dependencies = ["grid", "polar"], e.defaultOption = {
    z: 3,
    coordinateSystem: "cartesian2d",
    legendHoverLink: !0,
    clip: !0,
    label: {
      position: "top"
    },
    endLabel: {
      show: !1,
      valueAnimation: !0,
      distance: 8
    },
    lineStyle: {
      width: 2,
      type: "solid"
    },
    emphasis: {
      scale: !0
    },
    step: !1,
    smooth: !1,
    smoothMonotone: null,
    symbol: "emptyCircle",
    symbolSize: 6,
    symbolRotate: null,
    showSymbol: !0,
    showAllSymbol: "auto",
    connectNulls: !1,
    sampling: "none",
    animationEasing: "linear",
    progressive: 0,
    hoverLayerThreshold: 1 / 0,
    universalTransition: {
      divideShape: "clone"
    },
    triggerLineEvent: !1,
    triggerEvent: !1
  }, e
})(Ye);

function He(l, e, t) {
  var a = l.getBaseAxis(),
    r = l.getOtherAxis(a),
    n = Ma(r, t),
    i = a.dim,
    v = r.dim,
    c = e.mapDimension(v),
    o = e.mapDimension(i),
    d = v === "x" || v === "radius" ? 1 : 0,
    g = ie(l.dimensions, function(f) {
      return e.mapDimension(f)
    }),
    m = !1,
    y = e.getCalculationInfo("stackResultDimension");
  return ce(e, g[0]) && (m = !0, g[0] = y), ce(e, g[1]) && (m = !0, g[1] = y), {
    dataDimsForPoint: g,
    valueStart: n,
    valueAxisDim: v,
    baseAxisDim: i,
    stacked: !!m,
    valueDim: c,
    baseDim: o,
    baseDataOffset: d,
    stackedOverDimension: e.getCalculationInfo("stackedOverDimension")
  }
}

function Ma(l, e) {
  var t = 0,
    a = l.scale.getExtent();
  return e === "start" ? t = a[0] : e === "end" ? t = a[1] : oe(e) && !isNaN(e) ? t = e : a[0] > 0 ? t = a[0] : a[1] < 0 && (t = a[1]), t
}

function Ue(l, e, t, a) {
  var r = NaN;
  l.stacked && (r = t.get(t.getCalculationInfo("stackedOverDimension"), a)), isNaN(r) && (r = l.valueStart);
  var n = l.baseDataOffset,
    i = [];
  return i[n] = t.get(l.baseDim, a), i[1 - n] = r, e.dataToPoint(i)
}

function dt(l, e) {
  return !isFinite(l) || !isFinite(e)
}

function Ka(l, e) {
  var t = [];
  return e.diff(l).add(function(a) {
    t.push({
      cmd: "+",
      idx: a
    })
  }).update(function(a, r) {
    t.push({
      cmd: "=",
      idx: r,
      idx1: a
    })
  }).remove(function(a) {
    t.push({
      cmd: "-",
      idx: a
    })
  }).execute(), t
}

function Qa(l, e, t, a, r, n, i, v) {
  for (var c = Ka(l, e), o = [], d = [], g = [], m = [], y = [], f = [], h = [], b = He(r, e, i), u = l.getLayout("points") || [], p = e.getLayout("points") || [], _ = 0; _ < c.length; _++) {
    var E = c[_],
      L = !0,
      F = void 0,
      I = void 0;
    switch (E.cmd) {
      case "=":
        F = E.idx * 2, I = E.idx1 * 2;
        var N = u[F],
          k = u[F + 1],
          x = p[I],
          S = p[I + 1];
        (isNaN(N) || isNaN(k)) && (N = x, k = S), o.push(N, k), d.push(x, S), g.push(t[F], t[F + 1]), m.push(a[I], a[I + 1]), h.push(e.getRawIndex(E.idx1));
        break;
      case "+":
        var $ = E.idx,
          B = b.dataDimsForPoint,
          H = r.dataToPoint([e.get(B[0], $), e.get(B[1], $)]);
        I = $ * 2, o.push(H[0], H[1]), d.push(p[I], p[I + 1]);
        var V = Ue(b, r, e, $);
        g.push(V[0], V[1]), m.push(a[I], a[I + 1]), h.push(e.getRawIndex($));
        break;
      case "-":
        L = !1
    }
    L && (y.push(E), f.push(f.length))
  }
  f.sort(function(tt, et) {
    return h[tt] - h[et]
  });
  for (var W = o.length, K = Gt(W), z = Gt(W), Q = Gt(W), rt = Gt(W), j = [], _ = 0; _ < f.length; _++) {
    var ot = f[_],
      R = _ * 2,
      O = ot * 2;
    K[R] = o[O], K[R + 1] = o[O + 1], z[R] = d[O], z[R + 1] = d[O + 1], Q[R] = g[O], Q[R + 1] = g[O + 1], rt[R] = m[O], rt[R + 1] = m[O + 1], j[_] = y[ot]
  }
  return {
    current: K,
    next: z,
    stackedOnCurrent: Q,
    stackedOnNext: rt,
    status: j
  }
}
var Ct = Math.min,
  wt = Math.max;

function te(l, e, t, a, r, n, i, v, c) {
  for (var o, d, g, m, y, f, h = t, b = 0; b < a; b++) {
    var u = e[h * 2],
      p = e[h * 2 + 1];
    if (h >= r || h < 0) break;
    if (dt(u, p)) {
      if (c) {
        h += n;
        continue
      }
      break
    }
    if (h === t) l[n > 0 ? "moveTo" : "lineTo"](u, p), g = u, m = p;
    else {
      var _ = u - o,
        E = p - d;
      if (_ * _ + E * E < .5) {
        h += n;
        continue
      }
      if (i > 0) {
        for (var L = h + n, F = e[L * 2], I = e[L * 2 + 1]; F === u && I === p && b < a;) b++, L += n, h += n, F = e[L * 2], I = e[L * 2 + 1], u = e[h * 2], p = e[h * 2 + 1], _ = u - o, E = p - d;
        var N = b + 1;
        if (c)
          for (; dt(F, I) && N < a;) N++, L += n, F = e[L * 2], I = e[L * 2 + 1];
        var k = .5,
          x = 0,
          S = 0,
          $ = void 0,
          B = void 0;
        if (N >= a || dt(F, I)) y = u, f = p;
        else {
          x = F - o, S = I - d;
          var H = u - o,
            V = F - u,
            W = p - d,
            K = I - p,
            z = void 0,
            Q = void 0;
          if (v === "x") {
            z = Math.abs(H), Q = Math.abs(V);
            var rt = x > 0 ? 1 : -1;
            y = u - rt * z * i, f = p, $ = u + rt * Q * i, B = p
          } else if (v === "y") {
            z = Math.abs(W), Q = Math.abs(K);
            var j = S > 0 ? 1 : -1;
            y = u, f = p - j * z * i, $ = u, B = p + j * Q * i
          } else z = Math.sqrt(H * H + W * W), Q = Math.sqrt(V * V + K * K), k = Q / (Q + z), y = u - x * i * (1 - k), f = p - S * i * (1 - k), $ = u + x * i * k, B = p + S * i * k, $ = Ct($, wt(F, u)), B = Ct(B, wt(I, p)), $ = wt($, Ct(F, u)), B = wt(B, Ct(I, p)), x = $ - u, S = B - p, y = u - x * z / Q, f = p - S * z / Q, y = Ct(y, wt(o, u)), f = Ct(f, wt(d, p)), y = wt(y, Ct(o, u)), f = wt(f, Ct(d, p)), x = u - y, S = p - f, $ = u + x * Q / z, B = p + S * Q / z
        }
        l.bezierCurveTo(g, m, y, f, u, p), g = $, m = B
      } else l.lineTo(u, p)
    }
    o = u, d = p, h += n
  }
  return b
}
var je = (function() {
    function l() {
      this.smooth = 0, this.smoothConstraint = !0
    }
    return l
  })(),
  Ja = (function(l) {
    St(e, l);

    function e(t) {
      var a = l.call(this, t) || this;
      return a.type = "ec-polyline", a
    }
    return e.prototype.getDefaultStyle = function() {
      return {
        stroke: st.color.neutral99,
        fill: null
      }
    }, e.prototype.getDefaultShape = function() {
      return new je
    }, e.prototype.buildPath = function(t, a) {
      var r = a.points,
        n = 0,
        i = r.length / 2;
      if (a.connectNulls) {
        for (; i > 0 && dt(r[i * 2 - 2], r[i * 2 - 1]); i--);
        for (; n < i && dt(r[n * 2], r[n * 2 + 1]); n++);
      }
      for (; n < i;) n += te(t, r, n, i, i, 1, a.smooth, a.smoothMonotone, a.connectNulls) + 1
    }, e.prototype.getPointOn = function(t, a) {
      this.path || (this.createPathProxy(), this.buildPath(this.path, this.shape));
      for (var r = this.path, n = r.data, i = ta.CMD, v, c, o = a === "x", d = [], g = 0; g < n.length;) {
        var m = n[g++],
          y = void 0,
          f = void 0,
          h = void 0,
          b = void 0,
          u = void 0,
          p = void 0,
          _ = void 0;
        switch (m) {
          case i.M:
            v = n[g++], c = n[g++];
            break;
          case i.L:
            if (y = n[g++], f = n[g++], _ = o ? (t - v) / (y - v) : (t - c) / (f - c), _ <= 1 && _ >= 0) {
              var E = o ? (f - c) * _ + c : (y - v) * _ + v;
              return o ? [t, E] : [E, t]
            }
            v = y, c = f;
            break;
          case i.C:
            y = n[g++], f = n[g++], h = n[g++], b = n[g++], u = n[g++], p = n[g++];
            var L = o ? ve(v, y, h, u, t, d) : ve(c, f, b, p, t, d);
            if (L > 0)
              for (var F = 0; F < L; F++) {
                var I = d[F];
                if (I <= 1 && I >= 0) {
                  var E = o ? de(c, f, b, p, I) : de(v, y, h, u, I);
                  return o ? [t, E] : [E, t]
                }
              }
            v = u, c = p;
            break
        }
      }
    }, e
  })(Ge),
  Za = (function(l) {
    St(e, l);

    function e() {
      return l !== null && l.apply(this, arguments) || this
    }
    return e
  })(je),
  Xa = (function(l) {
    St(e, l);

    function e(t) {
      var a = l.call(this, t) || this;
      return a.type = "ec-polygon", a
    }
    return e.prototype.getDefaultShape = function() {
      return new Za
    }, e.prototype.buildPath = function(t, a) {
      var r = a.points,
        n = a.stackedOnPoints,
        i = 0,
        v = r.length / 2,
        c = a.smoothMonotone;
      if (a.connectNulls) {
        for (; v > 0 && dt(r[v * 2 - 2], r[v * 2 - 1]); v--);
        for (; i < v && dt(r[i * 2], r[i * 2 + 1]); i++);
      }
      for (; i < v;) {
        var o = te(t, r, i, v, v, 1, a.smooth, c, a.connectNulls);
        te(t, n, i + o - 1, o, v, -1, a.stackedOnSmooth, c, a.connectNulls), i += o + 1, t.closePath()
      }
    }, e
  })(Ge);

function De(l, e) {
  if (l.length === e.length) {
    for (var t = 0; t < l.length; t++)
      if (l[t] !== e[t]) return;
    return !0
  }
}

function xe(l) {
  for (var e = _e(), t = _e(), a = 0; a < l.length;) {
    var r = l[a++],
      n = l[a++];
    dt(r, n) || (be(e, r), be(t, n))
  }
  return [e, t]
}

function $e(l, e) {
  var t = xe(l),
    a = t[0],
    r = t[1],
    n = xe(e),
    i = n[0],
    v = n[1];
  return Math.max(Math.abs(a[0] - i[0]), Math.abs(r[0] - v[0]), Math.abs(a[1] - i[1]), Math.abs(r[1] - v[1]))
}

function Le(l) {
  return oe(l) ? l : l ? .5 : 0
}

function Ya(l, e, t) {
  if (t.valueDim == null) return [];
  for (var a = e.count(), r = Gt(a * 2), n = 0; n < a; n++) {
    var i = Ue(t, l, e, n);
    r[n * 2] = i[0], r[n * 2 + 1] = i[1]
  }
  return r
}

function Dt(l, e, t, a, r) {
  var n = t.getBaseAxis(),
    i = n.dim === "x" || n.dim === "radius" ? 0 : 1,
    v = [],
    c = 0,
    o = [],
    d = [],
    g = [],
    m = [];
  if (r) {
    for (c = 0; c < l.length; c += 2) {
      var y = e || l;
      dt(y[c], y[c + 1]) || m.push(l[c], l[c + 1])
    }
    l = m
  }
  for (c = 0; c < l.length - 2; c += 2) switch (g[0] = l[c + 2], g[1] = l[c + 3], d[0] = l[c], d[1] = l[c + 1], v.push(d[0], d[1]), a) {
    case "end":
      o[i] = g[i], o[1 - i] = d[1 - i], v.push(o[0], o[1]);
      break;
    case "middle":
      var f = (d[i] + g[i]) / 2,
        h = [];
      o[i] = h[i] = f, o[1 - i] = d[1 - i], h[1 - i] = g[1 - i], v.push(o[0], o[1]), v.push(h[0], h[1]);
      break;
    default:
      o[i] = d[i], o[1 - i] = g[1 - i], v.push(o[0], o[1])
  }
  return v.push(l[c++], l[c++]), v
}

function tn(l, e) {
  var t = [],
    a = l.length,
    r, n;

  function i(d, g, m) {
    var y = d.coord,
      f = (m - y) / (g.coord - y),
      h = pa(f, [d.color, g.color]);
    return {
      coord: m,
      color: h
    }
  }
  for (var v = 0; v < a; v++) {
    var c = l[v],
      o = c.coord;
    if (o < 0) r = c;
    else if (o > e) {
      n ? t.push(i(n, c, e)) : r && t.push(i(r, c, 0), i(r, c, e));
      break
    } else r && (t.push(i(r, c, 0)), r = null), t.push(c), n = c
  }
  return t
}

function en(l, e, t) {
  var a = l.getVisual("visualMeta");
  if (!(!a || !a.length || !l.count()) && e.type === "cartesian2d") {
    for (var r, n, i = a.length - 1; i >= 0; i--) {
      var v = l.getDimensionInfo(a[i].dimension);
      if (r = v && v.coordDim, r === "x" || r === "y") {
        n = a[i];
        break
      }
    }
    if (n) {
      var c = e.getAxis(r),
        o = ie(n.stops, function(_) {
          return {
            coord: c.toGlobalCoord(c.dataToCoord(_.value)),
            color: _.color
          }
        }),
        d = o.length,
        g = n.outerColors.slice();
      d && o[0].coord > o[d - 1].coord && (o.reverse(), g.reverse());
      var m = tn(o, r === "x" ? t.getWidth() : t.getHeight()),
        y = m.length;
      if (!y && d) return o[0].coord < 0 ? g[1] ? g[1] : o[d - 1].color : g[0] ? g[0] : o[0].color;
      var f = 10,
        h = m[0].coord - f,
        b = m[y - 1].coord + f,
        u = b - h;
      if (u < .001) return "transparent";
      bt(m, function(_) {
        _.offset = (_.coord - h) / u
      }), m.push({
        offset: y ? m[y - 1].offset : .5,
        color: g[1] || "transparent"
      }), m.unshift({
        offset: y ? m[0].offset : .5,
        color: g[0] || "transparent"
      });
      var p = new ua(0, 0, 0, 0, m, !0);
      return p[r] = h, p[r + "2"] = b, p
    }
  }
}

function an(l, e, t) {
  var a = l.get("showAllSymbol"),
    r = a === "auto";
  if (!(a && !r)) {
    var n = t.getAxesByScale("ordinal")[0];
    if (n && !(r && nn(n, e))) {
      var i = e.mapDimension(n.dim),
        v = {};
      return bt(n.getViewLabels(), function(c) {
          c.tick.offInterval || (v[sa(n.scale, c.tick)] = 1)
        }),
        function(c) {
          return !v.hasOwnProperty(e.get(i, c))
        }
    }
  }
}

function nn(l, e) {
  var t = l.getExtent(),
    a = Math.abs(t[1] - t[0]) / l.scale.count();
  isNaN(a) && (a = 0);
  for (var r = e.count(), n = Math.max(1, Math.round(r / 5)), i = 0; i < r; i += n)
    if (Re.getSymbolSize(e, i)[l.isHorizontal() ? 1 : 0] * 1.5 > a) return !1;
  return !0
}

function rn(l) {
  for (var e = l.length / 2; e > 0 && dt(l[e * 2 - 2], l[e * 2 - 1]); e--);
  return e - 1
}

function Pe(l, e) {
  return [l[e * 2], l[e * 2 + 1]]
}

function ln(l, e, t) {
  for (var a = l.length / 2, r = t === "x" ? 0 : 1, n, i, v = 0, c = -1, o = 0; o < a; o++)
    if (i = l[o * 2 + r], !dt(i, l[o * 2 + 1 - r])) {
      if (o === 0) {
        n = i;
        continue
      }
      if (n <= e && i >= e || n >= e && i <= e) {
        c = o;
        break
      }
      v = o, n = i
    } return {
    range: [v, c],
    t: (e - n) / (i - n)
  }
}

function Me(l) {
  if (l.get(["endLabel", "show"])) return !0;
  for (var e = 0; e < ye.length; e++)
    if (l.get([ye[e], "endLabel", "show"])) return !0;
  return !1
}

function Mt(l, e, t, a) {
  if (ca(e, "cartesian2d")) {
    var r = a.getModel("endLabel"),
      n = r.get("valueAnimation"),
      i = a.getData(),
      v = {
        lastFrameIndex: 0
      },
      c = Me(a) ? function(y, f) {
        l._endLabelOnDuring(y, f, i, v, n, r, e)
      } : null,
      o = e.getBaseAxis().isHorizontal(),
      d = va(e, t, a, function() {
        var y = l._endLabel;
        y && t && v.originalX != null && y.attr({
          x: v.originalX,
          y: v.originalY
        })
      }, c);
    if (!a.get("clip", !0)) {
      var g = d.shape,
        m = Math.max(g.width, g.height);
      o ? (g.y -= m, g.height += m * 2) : (g.x -= m, g.width += m * 2)
    }
    return c && c(1, d), d
  } else return da(e, t, a)
}

function on(l, e) {
  var t = e.getBaseAxis(),
    a = t.isHorizontal(),
    r = t.inverse,
    n = a ? r ? "right" : "left" : "center",
    i = a ? "middle" : r ? "top" : "bottom";
  return {
    normal: {
      align: l.get("align") || n,
      verticalAlign: l.get("verticalAlign") || i
    }
  }
}
var sn = (function(l) {
  St(e, l);

  function e() {
    return l !== null && l.apply(this, arguments) || this
  }
  return e.prototype.init = function() {
    var t = new qt,
      a = new ea;
    this.group.add(a.group), this._symbolDraw = a, this._lineGroup = t, this._changePolyState = Oe(this._changePolyState, this)
  }, e.prototype.render = function(t, a, r) {
    var n = t.coordinateSystem,
      i = this.group,
      v = t.getData(),
      c = t.getModel("lineStyle"),
      o = t.getModel("areaStyle"),
      d = v.getLayout("points") || [],
      g = n.type === "polar",
      m = this._coordSys,
      y = this._symbolDraw,
      f = this._polyline,
      h = this._polygon,
      b = this._lineGroup,
      u = !a.ssr && t.get("animation"),
      p = !o.isEmpty(),
      _ = o.get("origin"),
      E = He(n, v, _),
      L = p && Ya(n, v, E),
      F = t.get("showSymbol"),
      I = t.get("connectNulls"),
      N = F && !g && an(t, v, n),
      k = this._data;
    k && k.eachItemGraphicEl(function(U, J) {
      U.__temp && (i.remove(U), k.setItemGraphicEl(J, null))
    }), F || y.remove(), i.add(b);
    var x = g ? !1 : t.get("step"),
      S;
    n && n.getArea && t.get("clip", !0) && (S = n.getArea(), S.width != null ? (S.x -= .1, S.y -= .1, S.width += .2, S.height += .2) : S.r0 && (S.r0 -= .5, S.r += .5)), this._clipShapeForSymbol = S;
    var $ = en(v, n, r) || v.getVisual("style")[v.getVisual("drawType")];
    if (!(f && m.type === n.type && x === this._step)) F && y.updateData(v, {
      isIgnore: N,
      clipShape: S,
      disableAnimation: !0,
      getSymbolPoint: function(U) {
        return [d[U * 2], d[U * 2 + 1]]
      }
    }), u && this._initSymbolLabelAnimation(v, n, S), x && (L && (L = Dt(L, d, n, x, I)), d = Dt(d, null, n, x, I)), f = this._newPolyline(d), p ? h = this._newPolygon(d, L) : h && (b.remove(h), h = this._polygon = null), g || this._initOrUpdateEndLabel(t, n, pe($)), b.setClipPath(Mt(this, n, !0, t));
    else {
      p && !h ? h = this._newPolygon(d, L) : h && !p && (b.remove(h), h = this._polygon = null), g || this._initOrUpdateEndLabel(t, n, pe($));
      var B = b.getClipPath();
      if (B) {
        var H = Mt(this, n, !1, t);
        aa(B, {
          shape: H.shape
        }, t)
      } else b.setClipPath(Mt(this, n, !0, t));
      F && y.updateData(v, {
        isIgnore: N,
        clipShape: S,
        disableAnimation: !0,
        getSymbolPoint: function(U) {
          return [d[U * 2], d[U * 2 + 1]]
        }
      }), (!De(this._stackedOnPoints, L) || !De(this._points, d)) && (u ? this._doUpdateAnimation(v, L, n, r, x, _, I) : (x && (L && (L = Dt(L, d, n, x, I)), d = Dt(d, null, n, x, I)), f.setShape({
        points: d
      }), h && h.setShape({
        points: d,
        stackedOnPoints: L
      })))
    }
    var V = t.getModel("emphasis"),
      W = V.get("focus"),
      K = V.get("blurScope"),
      z = V.get("disabled");
    if (f.useStyle(Xt(c.getLineStyle(), {
        fill: "none",
        stroke: $,
        lineJoin: "bevel"
      })), he(f, t, "lineStyle"), f.style.lineWidth > 0 && t.get(["emphasis", "lineStyle", "width"]) === "bolder") {
      var Q = f.getState("emphasis").style;
      Q.lineWidth = +f.style.lineWidth + 1
    }
    At(f).seriesIndex = t.seriesIndex, fe(f, W, K, z);
    var rt = Le(t.get("smooth")),
      j = t.get("smoothMonotone");
    if (f.setShape({
        smooth: rt,
        smoothMonotone: j,
        connectNulls: I
      }), h) {
      var ot = v.getCalculationInfo("stackedOnSeries"),
        R = 0;
      h.useStyle(Xt(o.getAreaStyle(), {
        fill: $,
        opacity: .7,
        lineJoin: "bevel",
        decal: v.getVisual("style").decal
      })), ot && (R = Le(ot.get("smooth"))), h.setShape({
        smooth: rt,
        stackedOnSmooth: R,
        smoothMonotone: j,
        connectNulls: I
      }), he(h, t, "areaStyle"), At(h).seriesIndex = t.seriesIndex, fe(h, W, K, z)
    }
    var O = this._changePolyState;
    v.eachItemGraphicEl(function(U) {
      U && (U.onHoverStateChange = O)
    }), this._polyline.onHoverStateChange = O, this._data = v, this._coordSys = n, this._stackedOnPoints = L, this._points = d, this._step = x, this._valueOrigin = _;
    var tt = t.get("triggerEvent"),
      et = t.get("triggerLineEvent"),
      pt = et === !0 || tt === !0 || tt === "line",
      ut = et === !0 || tt === !0 || tt === "area";
    this.packEventData(t, f, pt), h && this.packEventData(t, h, ut)
  }, e.prototype.packEventData = function(t, a, r) {
    At(a).eventData = r ? {
      componentType: "series",
      componentSubType: "line",
      componentIndex: t.componentIndex,
      seriesIndex: t.seriesIndex,
      seriesName: t.name,
      seriesType: "line",
      selfType: a === this._polygon ? "area" : "line"
    } : null
  }, e.prototype.highlight = function(t, a, r, n) {
    var i = t.getData(),
      v = ge(i, n);
    if (this._changePolyState("emphasis"), !(v instanceof Array) && v != null && v >= 0) {
      var c = i.getLayout("points"),
        o = i.getItemGraphicEl(v);
      if (!o) {
        var d = c[v * 2],
          g = c[v * 2 + 1];
        if (dt(d, g) || this._clipShapeForSymbol && !this._clipShapeForSymbol.contain(d, g)) return;
        var m = t.get("zlevel") || 0,
          y = t.get("z") || 0;
        o = new Re(i, v), o.x = d, o.y = g, o.setZ(m, y);
        var f = o.getSymbolPath().getTextContent();
        f && (f.zlevel = m, f.z = y, f.z2 = this._polyline.z2 + 1), o.__temp = !0, i.setItemGraphicEl(v, o), o.stopSymbolAnimation(!0), this.group.add(o)
      }
      o.highlight()
    } else jt.prototype.highlight.call(this, t, a, r, n)
  }, e.prototype.downplay = function(t, a, r, n) {
    var i = t.getData(),
      v = ge(i, n);
    if (this._changePolyState("normal"), v != null && v >= 0) {
      var c = i.getItemGraphicEl(v);
      c && (c.__temp ? (i.setItemGraphicEl(v, null), this.group.remove(c)) : c.downplay())
    } else jt.prototype.downplay.call(this, t, a, r, n)
  }, e.prototype._changePolyState = function(t) {
    var a = this._polygon;
    me(this._polyline, t), a && me(a, t)
  }, e.prototype._newPolyline = function(t) {
    var a = this._polyline;
    return a && this._lineGroup.remove(a), a = new Ja({
      shape: {
        points: t
      },
      segmentIgnoreThreshold: 2,
      z2: 10
    }), this._lineGroup.add(a), this._polyline = a, a
  }, e.prototype._newPolygon = function(t, a) {
    var r = this._polygon;
    return r && this._lineGroup.remove(r), r = new Xa({
      shape: {
        points: t,
        stackedOnPoints: a
      },
      segmentIgnoreThreshold: 2
    }), this._lineGroup.add(r), this._polygon = r, r
  }, e.prototype._initSymbolLabelAnimation = function(t, a, r) {
    var n, i, v = a.getBaseAxis(),
      c = v.inverse;
    a.type === "cartesian2d" ? (n = v.isHorizontal(), i = !1) : a.type === "polar" && (n = v.dim === "angle", i = !0);
    var o = t.hostModel,
      d = o.get("animationDuration");
    Ot(d) && (d = d(null));
    var g = o.get("animationDelay") || 0,
      m = Ot(g) ? g(null) : g;
    t.eachItemGraphicEl(function(y, f) {
      var h = y;
      if (h) {
        var b = [y.x, y.y],
          u = void 0,
          p = void 0,
          _ = void 0;
        if (r)
          if (i) {
            var E = r,
              L = a.pointToCoord(b);
            n ? (u = E.startAngle, p = E.endAngle, _ = -L[1] / 180 * Math.PI) : (u = E.r0, p = E.r, _ = L[0])
          } else {
            var F = r;
            n ? (u = F.x, p = F.x + F.width, _ = y.x) : (u = F.y + F.height, p = F.y, _ = y.y)
          } var I = p === u ? 0 : (_ - u) / (p - u);
        c && (I = 1 - I);
        var N = Ot(g) ? g(f) : d * I + m,
          k = h.getSymbolPath(),
          x = k.getTextContent();
        h.attr({
          scaleX: 0,
          scaleY: 0
        }), h.animateTo({
          scaleX: 1,
          scaleY: 1
        }, {
          duration: 200,
          setToFinal: !0,
          delay: N
        }), x && x.animateFrom({
          style: {
            opacity: 0
          }
        }, {
          duration: 300,
          delay: N
        }), k.disableLabelAnimation = !0
      }
    })
  }, e.prototype._initOrUpdateEndLabel = function(t, a, r) {
    var n = t.getModel("endLabel");
    if (Me(t)) {
      var i = t.getData(),
        v = this._polyline,
        c = i.getLayout("points");
      if (!c) {
        v.removeTextContent(), this._endLabel = null;
        return
      }
      var o = this._endLabel;
      o || (o = this._endLabel = new Bt({
        z2: 200
      }), o.ignoreClip = !0, v.setTextContent(this._endLabel), v.disableLabelAnimation = !0);
      var d = rn(c);
      d >= 0 && (Ne(v, la(t, "endLabel"), {
        inheritColor: r,
        labelFetcher: t,
        labelDataIndex: d,
        defaultText: function(g, m, y) {
          return y != null ? na(i, y) : ra(i, g)
        },
        enableTextSetter: !0
      }, on(n, a)), v.textConfig.position = null)
    } else this._endLabel && (this._polyline.removeTextContent(), this._endLabel = null)
  }, e.prototype._endLabelOnDuring = function(t, a, r, n, i, v, c) {
    var o = this._endLabel,
      d = this._polyline;
    if (o) {
      t < 1 && n.originalX == null && (n.originalX = o.x, n.originalY = o.y);
      var g = r.getLayout("points"),
        m = r.hostModel,
        y = m.get("connectNulls"),
        f = v.get("precision"),
        h = v.get("distance") || 0,
        b = c.getBaseAxis(),
        u = b.isHorizontal(),
        p = b.inverse,
        _ = a.shape,
        E = p ? u ? _.x : _.y + _.height : u ? _.x + _.width : _.y,
        L = (u ? h : 0) * (p ? -1 : 1),
        F = (u ? 0 : -h) * (p ? -1 : 1),
        I = u ? "x" : "y",
        N = ln(g, E, I),
        k = N.range,
        x = k[1] - k[0],
        S = void 0;
      if (x >= 1) {
        if (x > 1 && !y) {
          var $ = Pe(g, k[0]);
          o.attr({
            x: $[0] + L,
            y: $[1] + F
          }), i && (S = m.getRawValue(k[0]))
        } else {
          var $ = d.getPointOn(E, I);
          $ && o.attr({
            x: $[0] + L,
            y: $[1] + F
          });
          var B = m.getRawValue(k[0]),
            H = m.getRawValue(k[1]);
          i && (S = ia(r, f, B, H, N.t))
        }
        n.lastFrameIndex = k[0]
      } else {
        var V = t === 1 || n.lastFrameIndex > 0 ? k[0] : 0,
          $ = Pe(g, V);
        i && (S = m.getRawValue(V)), o.attr({
          x: $[0] + L,
          y: $[1] + F
        })
      }
      if (i) {
        var W = oa(o);
        typeof W.setLabelText == "function" && W.setLabelText(S)
      }
    }
  }, e.prototype._doUpdateAnimation = function(t, a, r, n, i, v, c) {
    var o = this._polyline,
      d = this._polygon,
      g = t.hostModel,
      m = Qa(this._data, t, this._stackedOnPoints, a, this._coordSys, r, this._valueOrigin),
      y = m.current,
      f = m.stackedOnCurrent,
      h = m.next,
      b = m.stackedOnNext;
    if (i && (f = Dt(m.stackedOnCurrent, m.current, r, i, c), y = Dt(m.current, null, r, i, c), b = Dt(m.stackedOnNext, m.next, r, i, c), h = Dt(m.next, null, r, i, c)), $e(y, h) > 3e3 || d && $e(f, b) > 3e3) {
      o.stopAnimation(), o.setShape({
        points: h
      }), d && (d.stopAnimation(), d.setShape({
        points: h,
        stackedOnPoints: b
      }));
      return
    }
    o.shape.__points = m.current, o.shape.points = y;
    var u = {
      shape: {
        points: h
      }
    };
    m.current !== y && (u.shape.__points = m.next), o.stopAnimation(), Yt(o, u, g), d && (d.setShape({
      points: y,
      stackedOnPoints: f
    }), d.stopAnimation(), Yt(d, {
      shape: {
        stackedOnPoints: b
      }
    }, g), o.shape.points !== d.shape.points && (d.shape.points = o.shape.points));
    for (var p = [], _ = m.status, E = 0; E < _.length; E++) {
      var L = _[E].cmd;
      if (L === "=") {
        var F = t.getItemGraphicEl(_[E].idx1);
        F && p.push({
          el: F,
          ptIdx: E
        })
      }
    }
    o.animators && o.animators.length && o.animators[0].during(function() {
      d && d.dirtyShape();
      for (var I = o.shape.__points, N = 0; N < p.length; N++) {
        var k = p[N].el,
          x = p[N].ptIdx * 2;
        k.x = I[x], k.y = I[x + 1], k.markRedraw()
      }
    })
  }, e.prototype.remove = function(t) {
    var a = this.group,
      r = this._data;
    this._lineGroup.removeAll(), this._symbolDraw.remove(!0), r && r.eachItemGraphicEl(function(n, i) {
      n.__temp && (a.remove(n), r.setItemGraphicEl(i, null))
    }), this._polyline = this._polygon = this._coordSys = this._points = this._stackedOnPoints = this._endLabel = this._data = null
  }, e.type = "line", e
})(jt);

function un(l) {
  l.registerChartView(sn), l.registerSeriesModel(ja), l.registerLayout(ha("line", !0)), l.registerVisual({
    seriesType: "line",
    reset: function(e) {
      var t = e.getData(),
        a = e.getModel("lineStyle").getLineStyle();
      a && !a.stroke && (a.stroke = t.getVisual("style").fill), t.setVisual("legendLineStyle", a)
    }
  }), l.registerProcessor(l.PRIORITY.PROCESSOR.STATISTIC, fa("line"))
}

function cn(l, e) {
  var t = ga(e.get("padding")),
    a = e.getItemStyle(["color", "opacity"]);
  a.fill = e.get("backgroundColor");
  var r = new se({
    shape: {
      x: l.x - t[3],
      y: l.y - t[0],
      width: l.width + t[1] + t[3],
      height: l.height + t[0] + t[2],
      r: e.get("borderRadius")
    },
    style: a,
    silent: !0,
    z2: -1
  });
  return r
}
var vn = function(l, e) {
    if (e === "all") return {
      type: "all",
      title: l.getLocaleModel().get(["legend", "selector", "all"])
    };
    if (e === "inverse") return {
      type: "inverse",
      title: l.getLocaleModel().get(["legend", "selector", "inverse"])
    }
  },
  ee = (function(l) {
    St(e, l);

    function e() {
      var t = l !== null && l.apply(this, arguments) || this;
      return t.type = e.type, t.layoutMode = {
        type: "box",
        ignoreSize: !0
      }, t
    }
    return e.prototype.init = function(t, a, r) {
      this.mergeDefaultAndTheme(t, r), t.selected = t.selected || {}, this._updateSelector(t)
    }, e.prototype.mergeOption = function(t, a) {
      l.prototype.mergeOption.call(this, t, a), this._updateSelector(t)
    }, e.prototype._updateSelector = function(t) {
      var a = t.selector,
        r = this.ecModel;
      a === !0 && (a = t.selector = ["all", "inverse"]), ze(a) && bt(a, function(n, i) {
        Vt(n) && (n = {
          type: n
        }), a[i] = ma(n, vn(r, n.type))
      })
    }, e.prototype.optionUpdated = function() {
      this._updateData(this.ecModel);
      var t = this._data;
      if (t[0] && this.get("selectedMode") === "single") {
        for (var a = !1, r = 0; r < t.length; r++) {
          var n = t[r].get("name");
          if (this.isSelected(n)) {
            this.select(n), a = !0;
            break
          }
        }!a && this.select(t[0].get("name"))
      }
    }, e.prototype._updateData = function(t) {
      var a = [],
        r = [];
      t.eachRawSeries(function(c) {
        var o = c.name;
        r.push(o);
        var d;
        if (c.legendVisualProvider) {
          var g = c.legendVisualProvider,
            m = g.getAllNames();
          t.isSeriesFiltered(c) || (r = r.concat(m)), m.length ? a = a.concat(m) : d = !0
        } else d = !0;
        d && ya(c) && a.push(c.name)
      }), this._availableNames = r;
      var n = this.get("data") || a,
        i = Be(),
        v = ie(n, function(c) {
          return (Vt(c) || oe(c)) && (c = {
            name: c
          }), i.get(c.name) ? null : (i.set(c.name, !0), new ba(c, this, this.ecModel))
        }, this);
      this._data = _a(v, function(c) {
        return !!c
      })
    }, e.prototype.getData = function() {
      return this._data
    }, e.prototype.select = function(t) {
      var a = this.option.selected,
        r = this.get("selectedMode");
      if (r === "single") {
        var n = this._data;
        bt(n, function(i) {
          a[i.get("name")] = !1
        })
      }
      a[t] = !0
    }, e.prototype.unSelect = function(t) {
      this.get("selectedMode") !== "single" && (this.option.selected[t] = !1)
    }, e.prototype.toggleSelected = function(t) {
      var a = this.option.selected;
      a.hasOwnProperty(t) || (a[t] = !0), this[a[t] ? "unSelect" : "select"](t)
    }, e.prototype.allSelect = function() {
      var t = this._data,
        a = this.option.selected;
      bt(t, function(r) {
        a[r.get("name", !0)] = !0
      })
    }, e.prototype.inverseSelect = function() {
      var t = this._data,
        a = this.option.selected;
      bt(t, function(r) {
        var n = r.get("name", !0);
        a.hasOwnProperty(n) || (a[n] = !0), a[n] = !a[n]
      })
    }, e.prototype.isSelected = function(t) {
      var a = this.option.selected;
      return !(a.hasOwnProperty(t) && !a[t]) && ka(this._availableNames, t) >= 0
    }, e.prototype.getOrient = function() {
      return this.get("orient") === "vertical" ? {
        index: 1,
        name: "vertical"
      } : {
        index: 0,
        name: "horizontal"
      }
    }, e.type = "legend.plain", e.dependencies = ["series"], e.defaultOption = {
      z: 4,
      show: !0,
      orient: "horizontal",
      left: "center",
      bottom: st.size.m,
      align: "auto",
      backgroundColor: st.color.transparent,
      borderColor: st.color.border,
      borderRadius: 0,
      borderWidth: 0,
      padding: 5,
      itemGap: 8,
      itemWidth: 25,
      itemHeight: 14,
      symbolRotate: "inherit",
      symbolKeepAspect: !0,
      inactiveColor: st.color.disabled,
      inactiveBorderColor: st.color.disabled,
      inactiveBorderWidth: "auto",
      itemStyle: {
        color: "inherit",
        opacity: "inherit",
        borderColor: "inherit",
        borderWidth: "auto",
        borderCap: "inherit",
        borderJoin: "inherit",
        borderDashOffset: "inherit",
        borderMiterLimit: "inherit"
      },
      lineStyle: {
        width: "auto",
        color: "inherit",
        inactiveColor: st.color.disabled,
        inactiveWidth: 2,
        opacity: "inherit",
        type: "inherit",
        cap: "inherit",
        join: "inherit",
        dashOffset: "inherit",
        miterLimit: "inherit"
      },
      textStyle: {
        color: st.color.secondary
      },
      selectedMode: !0,
      selector: !1,
      selectorLabel: {
        show: !0,
        borderRadius: 10,
        padding: [3, 5, 3, 5],
        fontSize: 12,
        fontFamily: "sans-serif",
        color: st.color.tertiary,
        borderWidth: 1,
        borderColor: st.color.border
      },
      emphasis: {
        selectorLabel: {
          show: !0,
          color: st.color.quaternary
        }
      },
      selectorPosition: "auto",
      selectorItemGap: 7,
      selectorButtonGap: 10,
      tooltip: {
        show: !1
      },
      triggerEvent: !1
    }, e
  })(Sa),
  Pt = Tt,
  ae = bt,
  zt = qt,
  Ke = (function(l) {
    St(e, l);

    function e() {
      var t = l !== null && l.apply(this, arguments) || this;
      return t.type = e.type, t.newlineDisabled = !1, t
    }
    return e.prototype.init = function() {
      this.group.add(this._contentGroup = new zt), this.group.add(this._selectorGroup = new zt), this._isFirstRender = !0
    }, e.prototype.getContentGroup = function() {
      return this._contentGroup
    }, e.prototype.getSelectorGroup = function() {
      return this._selectorGroup
    }, e.prototype.render = function(t, a, r) {
      var n = this._isFirstRender;
      if (this._isFirstRender = !1, this.resetInner(), !!t.get("show", !0)) {
        var i = t.get("align"),
          v = t.get("orient");
        (!i || i === "auto") && (i = t.get("left") === "right" && v === "vertical" ? "right" : "left");
        var c = t.get("selector", !0),
          o = t.get("selectorPosition", !0);
        c && (!o || o === "auto") && (o = v === "horizontal" ? "end" : "start"), this.renderInner(i, t, a, r, c, v, o);
        var d = Ca(t, r).refContainer,
          g = t.getBoxLayoutParams(),
          m = t.get("padding"),
          y = ke(g, d, m),
          f = this.layoutInner(t, i, y, n, c, o),
          h = ke(Xt({
            width: f.width,
            height: f.height
          }, g), d, m);
        this.group.x = h.x - f.x, this.group.y = h.y - f.y, this.group.markRedraw(), this.group.add(this._backgroundEl = cn(f, t))
      }
    }, e.prototype.resetInner = function() {
      this.getContentGroup().removeAll(), this._backgroundEl && this.group.remove(this._backgroundEl), this.getSelectorGroup().removeAll()
    }, e.prototype.renderInner = function(t, a, r, n, i, v, c) {
      var o = this.getContentGroup(),
        d = Be(),
        g = a.get("selectedMode"),
        m = a.get("triggerEvent"),
        y = [];
      r.eachRawSeries(function(f) {
        !f.get("legendHoverLink") && y.push(f.id)
      }), ae(a.getData(), function(f, h) {
        var b = this,
          u = f.get("name");
        if (!this.newlineDisabled && (u === "" || u === `
`)) {
          var p = new zt;
          p.newline = !0, o.add(p);
          return
        }
        var _ = r.getSeriesByName(u)[0];
        if (!d.get(u))
          if (_) {
            var E = _.getData(),
              L = E.getVisual("legendLineStyle") || {},
              F = E.getVisual("legendIcon"),
              I = E.getVisual("style"),
              N = this._createItem(_, u, h, f, a, t, L, I, F, g, n);
            N.on("click", Pt(Te, u, null, n, y)).on("mouseover", Pt(ne, _.name, null, n, y)).on("mouseout", Pt(re, _.name, null, n, y)), r.ssr && N.eachChild(function(k) {
              var x = At(k);
              x.seriesIndex = _.seriesIndex, x.dataIndex = h, x.ssrType = "legend"
            }), m && N.eachChild(function(k) {
              b.packEventData(k, a, _, h, u)
            }), d.set(u, !0)
          } else r.eachRawSeries(function(k) {
            var x = this;
            if (!d.get(u) && k.legendVisualProvider) {
              var S = k.legendVisualProvider;
              if (!S.containName(u)) return;
              var $ = S.indexOfName(u),
                B = S.getItemVisual($, "style"),
                H = S.getItemVisual($, "legendIcon"),
                V = wa(B.fill);
              V && V[3] === 0 && (V[3] = .2, B = Se(Se({}, B), {
                fill: Da(V, "rgba")
              }));
              var W = this._createItem(k, u, h, f, a, t, {}, B, H, g, n);
              W.on("click", Pt(Te, null, u, n, y)).on("mouseover", Pt(ne, null, u, n, y)).on("mouseout", Pt(re, null, u, n, y)), r.ssr && W.eachChild(function(K) {
                var z = At(K);
                z.seriesIndex = k.seriesIndex, z.dataIndex = h, z.ssrType = "legend"
              }), m && W.eachChild(function(K) {
                x.packEventData(K, a, k, h, u)
              }), d.set(u, !0)
            }
          }, this)
      }, this), i && this._createSelector(i, a, n, v, c)
    }, e.prototype.packEventData = function(t, a, r, n, i) {
      var v = {
        componentType: "legend",
        componentIndex: a.componentIndex,
        dataIndex: n,
        value: i,
        seriesIndex: r.seriesIndex
      };
      At(t).eventData = v
    }, e.prototype._createSelector = function(t, a, r, n, i) {
      var v = this.getSelectorGroup();
      ae(t, function(o) {
        var d = o.type,
          g = new Bt({
            style: {
              x: 0,
              y: 0,
              align: "center",
              verticalAlign: "middle"
            },
            onclick: function() {
              r.dispatchAction({
                type: d === "all" ? "legendAllSelect" : "legendInverseSelect",
                legendId: a.id
              })
            }
          });
        v.add(g);
        var m = a.getModel("selectorLabel"),
          y = a.getModel(["emphasis", "selectorLabel"]);
        Ne(g, {
          normal: m,
          emphasis: y
        }, {
          defaultText: o.title
        }), Ce(g)
      })
    }, e.prototype._createItem = function(t, a, r, n, i, v, c, o, d, g, m) {
      var y = t.visualDrawType,
        f = i.get("itemWidth"),
        h = i.get("itemHeight"),
        b = i.isSelected(a),
        u = n.get("symbolRotate"),
        p = n.get("symbolKeepAspect"),
        _ = n.get("icon");
      d = _ || d || "roundRect";
      var E = dn(d, n, c, o, y, b, m),
        L = new zt,
        F = n.getModel("textStyle");
      if (Ot(t.getLegendIcon) && (!_ || _ === "inherit")) L.add(t.getLegendIcon({
        itemWidth: f,
        itemHeight: h,
        icon: d,
        iconRotate: u,
        itemStyle: E.itemStyle,
        lineStyle: E.lineStyle,
        symbolKeepAspect: p
      }));
      else {
        var I = _ === "inherit" && t.getData().getVisual("symbol") ? u === "inherit" ? t.getData().getVisual("symbolRotate") : u : 0;
        L.add(pn({
          itemWidth: f,
          itemHeight: h,
          icon: d,
          iconRotate: I,
          itemStyle: E.itemStyle,
          symbolKeepAspect: p
        }))
      }
      var N = v === "left" ? f + 5 : -5,
        k = v,
        x = i.get("formatter"),
        S = a;
      Vt(x) && x ? S = x.replace("{name}", a ?? "") : Ot(x) && (S = x(a));
      var $ = b ? F.getTextColor() : n.get("inactiveColor");
      L.add(new Bt({
        style: xa(F, {
          text: S,
          x: N,
          y: h / 2,
          fill: $,
          align: k,
          verticalAlign: "middle"
        }, {
          inheritColor: $
        })
      }));
      var B = new se({
          shape: L.getBoundingRect(),
          style: {
            fill: "transparent"
          }
        }),
        H = n.getModel("tooltip");
      return H.get("show") && $a({
        el: B,
        componentModel: i,
        itemName: a,
        itemTooltipOption: H.option
      }), L.add(B), L.eachChild(function(V) {
        V.silent = !0
      }), B.silent = !g, this.getContentGroup().add(L), Ce(L), L.__legendDataIndex = r, L
    }, e.prototype.layoutInner = function(t, a, r, n, i, v) {
      var c = this.getContentGroup(),
        o = this.getSelectorGroup();
      Rt(t.get("orient"), c, t.get("itemGap"), r.width, r.height);
      var d = c.getBoundingRect(),
        g = [-d.x, -d.y];
      if (o.markRedraw(), c.markRedraw(), i) {
        Rt("horizontal", o, t.get("selectorItemGap", !0));
        var m = o.getBoundingRect(),
          y = [-m.x, -m.y],
          f = t.get("selectorButtonGap", !0),
          h = t.getOrient().index,
          b = h === 0 ? "width" : "height",
          u = h === 0 ? "height" : "width",
          p = h === 0 ? "y" : "x";
        v === "end" ? y[h] += d[b] + f : g[h] += m[b] + f, y[1 - h] += d[u] / 2 - m[u] / 2, o.x = y[0], o.y = y[1], c.x = g[0], c.y = g[1];
        var _ = {
          x: 0,
          y: 0
        };
        return _[b] = d[b] + f + m[b], _[u] = Math.max(d[u], m[u]), _[p] = Math.min(0, m[p] + y[1 - h]), _
      } else return c.x = g[0], c.y = g[1], this.group.getBoundingRect()
    }, e.prototype.remove = function() {
      this.getContentGroup().removeAll(), this._isFirstRender = !0
    }, e.type = "legend.plain", e
  })(La);

function dn(l, e, t, a, r, n, i) {
  function v(b, u) {
    b.lineWidth === "auto" && (b.lineWidth = u.lineWidth > 0 ? 2 : 0), ae(b, function(p, _) {
      b[_] === "inherit" && (b[_] = u[_])
    })
  }
  var c = e.getModel("itemStyle"),
    o = c.getItemStyle(),
    d = l.lastIndexOf("empty", 0) === 0 ? "fill" : "stroke",
    g = c.getShallow("decal");
  o.decal = !g || g === "inherit" ? a.decal : Pa(g, i), o.fill === "inherit" && (o.fill = a[r]), o.stroke === "inherit" && (o.stroke = a[d]), o.opacity === "inherit" && (o.opacity = (r === "fill" ? a : t).opacity), v(o, a);
  var m = e.getModel("lineStyle"),
    y = m.getLineStyle();
  if (v(y, t), o.fill === "auto" && (o.fill = a.fill), o.stroke === "auto" && (o.stroke = a.fill), y.stroke === "auto" && (y.stroke = a.fill), !n) {
    var f = e.get("inactiveBorderWidth"),
      h = o[d];
    o.lineWidth = f === "auto" ? a.lineWidth > 0 && h ? 2 : 0 : o.lineWidth, o.fill = e.get("inactiveColor"), o.stroke = e.get("inactiveBorderColor"), y.stroke = m.get("inactiveColor"), y.lineWidth = m.get("inactiveWidth")
  }
  return {
    itemStyle: o,
    lineStyle: y
  }
}

function pn(l) {
  var e = l.icon || "roundRect",
    t = Zt(e, 0, 0, l.itemWidth, l.itemHeight, l.itemStyle.fill, l.symbolKeepAspect);
  return t.setStyle(l.itemStyle), t.rotation = (l.iconRotate || 0) * Math.PI / 180, t.setOrigin([l.itemWidth / 2, l.itemHeight / 2]), e.indexOf("empty") > -1 && (t.style.stroke = t.style.fill, t.style.fill = st.color.neutral00, t.style.lineWidth = 2), t
}

function Te(l, e, t, a) {
  re(l, e, t, a), t.dispatchAction({
    type: "legendToggleSelect",
    name: l ?? e
  }), ne(l, e, t, a)
}

function ne(l, e, t, a) {
  t.usingTHL() || t.dispatchAction({
    type: "highlight",
    seriesName: l,
    name: e,
    excludeSeriesId: a
  })
}

function re(l, e, t, a) {
  t.usingTHL() || t.dispatchAction({
    type: "downplay",
    seriesName: l,
    name: e,
    excludeSeriesId: a
  })
}

function Ft(l, e, t) {
  var a = l === "allSelect" || l === "inverseSelect",
    r = {},
    n = [];
  t.eachComponent({
    mainType: "legend",
    query: e
  }, function(v) {
    a ? v[l]() : v[l](e.name), Ie(v, r), n.push(v.componentIndex)
  });
  var i = {};
  return t.eachComponent("legend", function(v) {
    bt(r, function(c, o) {
      v[c ? "select" : "unSelect"](o)
    }), Ie(v, i)
  }), a ? {
    selected: i,
    legendIndex: n
  } : {
    name: e.name,
    selected: i
  }
}

function Ie(l, e) {
  var t = e || {};
  return bt(l.getData(), function(a) {
    var r = a.get("name");
    if (!(r === `
` || r === "")) {
      var n = l.isSelected(r);
      Ta(t, r) ? t[r] = t[r] && n : t[r] = n
    }
  }), t
}

function hn(l) {
  l.registerAction("legendToggleSelect", "legendselectchanged", Tt(Ft, "toggleSelected")), l.registerAction("legendAllSelect", "legendselectall", Tt(Ft, "allSelect")), l.registerAction("legendInverseSelect", "legendinverseselect", Tt(Ft, "inverseSelect")), l.registerAction("legendSelect", "legendselected", Tt(Ft, "select")), l.registerAction("legendUnSelect", "legendunselected", Tt(Ft, "unSelect"))
}
var fn = Ia(gn);

function gn(l) {
  var e = l.findComponents({
    mainType: "legend"
  });
  e && e.length && l.filterSeries(function(t) {
    for (var a = 0; a < e.length; a++)
      if (!e[a].isSelected(t.name)) return !1;
    return !0
  })
}

function Qe(l) {
  l.registerComponentModel(ee), l.registerComponentView(Ke), l.registerProcessor(l.PRIORITY.PROCESSOR.SERIES_FILTER, fn), l.registerSubTypeDefaulter("legend", function() {
    return "plain"
  }), hn(l)
}
var mn = (function(l) {
  St(e, l);

  function e() {
    var t = l !== null && l.apply(this, arguments) || this;
    return t.type = e.type, t
  }
  return e.prototype.setScrollDataIndex = function(t) {
    this.option.scrollDataIndex = t
  }, e.prototype.init = function(t, a, r) {
    var n = Aa(t);
    l.prototype.init.call(this, t, a, r), Ae(this, t, n)
  }, e.prototype.mergeOption = function(t, a) {
    l.prototype.mergeOption.call(this, t, a), Ae(this, this.option, t)
  }, e.type = "legend.scroll", e.defaultOption = Fa(ee.defaultOption, {
    scrollDataIndex: 0,
    pageButtonItemGap: 5,
    pageButtonGap: null,
    pageButtonPosition: "end",
    pageFormatter: "{current}/{total}",
    pageIcons: {
      horizontal: ["M0,0L12,-10L12,10z", "M0,0L-12,-10L-12,10z"],
      vertical: ["M0,0L20,0L10,-20z", "M0,0L20,0L10,20z"]
    },
    pageIconColor: st.color.accent50,
    pageIconInactiveColor: st.color.accent10,
    pageIconSize: 15,
    pageTextStyle: {
      color: st.color.tertiary
    },
    animationDurationUpdate: 800
  }), e
})(ee);

function Ae(l, e, t) {
  var a = l.getOrient(),
    r = [1, 1];
  r[a.index] = 0, Ea(e, t, {
    type: "box",
    ignoreSize: !!r
  })
}
var Fe = qt,
  Kt = ["width", "height"],
  Qt = ["x", "y"],
  yn = (function(l) {
    St(e, l);

    function e() {
      var t = l !== null && l.apply(this, arguments) || this;
      return t.type = e.type, t.newlineDisabled = !0, t._currentIndex = 0, t
    }
    return e.prototype.init = function() {
      l.prototype.init.call(this), this.group.add(this._containerGroup = new Fe), this._containerGroup.add(this.getContentGroup()), this.group.add(this._controllerGroup = new Fe)
    }, e.prototype.resetInner = function() {
      l.prototype.resetInner.call(this), this._controllerGroup.removeAll(), this._containerGroup.removeClipPath(), this._containerGroup.__rectSize = null
    }, e.prototype.renderInner = function(t, a, r, n, i, v, c) {
      var o = this;
      l.prototype.renderInner.call(this, t, a, r, n, i, v, c);
      var d = this._controllerGroup,
        g = a.get("pageIconSize", !0),
        m = ze(g) ? g : [g, g];
      f("pagePrev", 0);
      var y = a.getModel("pageTextStyle");
      d.add(new Bt({
        name: "pageText",
        style: {
          text: "xx/xx",
          fill: y.getTextColor(),
          font: y.getFont(),
          verticalAlign: "middle",
          align: "center"
        },
        silent: !0
      })), f("pageNext", 1);

      function f(h, b) {
        var u = h + "DataIndex",
          p = Ga(a.get("pageIcons", !0)[a.getOrient().name][b], {
            onclick: Oe(o._pageGo, o, u, a, n)
          }, {
            x: -m[0] / 2,
            y: -m[1] / 2,
            width: m[0],
            height: m[1]
          });
        p.name = h, d.add(p)
      }
    }, e.prototype.layoutInner = function(t, a, r, n, i, v) {
      var c = this.getSelectorGroup(),
        o = t.getOrient().index,
        d = Kt[o],
        g = Qt[o],
        m = Kt[1 - o],
        y = Qt[1 - o];
      i && Rt("horizontal", c, t.get("selectorItemGap", !0));
      var f = t.get("selectorButtonGap", !0),
        h = c.getBoundingRect(),
        b = [-h.x, -h.y],
        u = Oa(r);
      i && (u[d] = r[d] - h[d] - f);
      var p = this._layoutContentAndController(t, n, u, o, d, m, y, g);
      if (i) {
        if (v === "end") b[o] += p[d] + f;
        else {
          var _ = h[d] + f;
          b[o] -= _, p[g] -= _
        }
        p[d] += h[d] + f, b[1 - o] += p[y] + p[m] / 2 - h[m] / 2, p[m] = Math.max(p[m], h[m]), p[y] = Math.min(p[y], h[y] + b[1 - o]), c.x = b[0], c.y = b[1], c.markRedraw()
      }
      return p
    }, e.prototype._layoutContentAndController = function(t, a, r, n, i, v, c, o) {
      var d = this.getContentGroup(),
        g = this._containerGroup,
        m = this._controllerGroup;
      Rt(t.get("orient"), d, t.get("itemGap"), n ? r.width : null, n ? null : r.height), Rt("horizontal", m, t.get("pageButtonItemGap", !0));
      var y = d.getBoundingRect(),
        f = m.getBoundingRect(),
        h = this._showController = y[i] > r[i],
        b = [-y.x, -y.y];
      a || (b[n] = d[o]);
      var u = [0, 0],
        p = [-f.x, -f.y],
        _ = Ra(t.get("pageButtonGap", !0), t.get("itemGap", !0));
      if (h) {
        var E = t.get("pageButtonPosition", !0);
        E === "end" ? p[n] += r[i] - f[i] : u[n] += f[i] + _
      }
      p[1 - n] += y[v] / 2 - f[v] / 2, d.setPosition(b), g.setPosition(u), m.setPosition(p);
      var L = {
        x: 0,
        y: 0
      };
      if (L[i] = h ? r[i] : y[i], L[v] = Math.max(y[v], f[v]), L[c] = Math.min(0, f[c] + p[1 - n]), g.__rectSize = r[i], h) {
        var F = {
          x: 0,
          y: 0
        };
        F[i] = Math.max(r[i] - f[i] - _, 0), F[v] = L[v], g.setClipPath(new se({
          shape: F
        })), g.__rectSize = F[i]
      } else m.eachChild(function(N) {
        N.attr({
          invisible: !0,
          silent: !0
        })
      });
      var I = this._getPageInfo(t);
      return I.pageIndex != null && Yt(d, {
        x: I.contentPosition[0],
        y: I.contentPosition[1]
      }, h ? t : null), this._updatePageInfoView(t, I), L
    }, e.prototype._pageGo = function(t, a, r) {
      var n = this._getPageInfo(a)[t];
      n != null && r.dispatchAction({
        type: "legendScroll",
        scrollDataIndex: n,
        legendId: a.id
      })
    }, e.prototype._updatePageInfoView = function(t, a) {
      var r = this._controllerGroup;
      bt(["pagePrev", "pageNext"], function(d) {
        var g = d + "DataIndex",
          m = a[g] != null,
          y = r.childOfName(d);
        y && (y.setStyle("fill", m ? t.get("pageIconColor", !0) : t.get("pageIconInactiveColor", !0)), y.cursor = m ? "pointer" : "default")
      });
      var n = r.childOfName("pageText"),
        i = t.get("pageFormatter"),
        v = a.pageIndex,
        c = v != null ? v + 1 : 0,
        o = a.pageCount;
      n && i && n.setStyle("text", Vt(i) ? i.replace("{current}", c == null ? "" : c + "").replace("{total}", o == null ? "" : o + "") : i({
        current: c,
        total: o
      }))
    }, e.prototype._getPageInfo = function(t) {
      var a = t.get("scrollDataIndex", !0),
        r = this.getContentGroup(),
        n = this._containerGroup.__rectSize,
        i = t.getOrient().index,
        v = Kt[i],
        c = Qt[i],
        o = this._findTargetItemIndex(a),
        d = r.children(),
        g = d[o],
        m = d.length,
        y = m ? 1 : 0,
        f = {
          contentPosition: [r.x, r.y],
          pageCount: y,
          pageIndex: y - 1,
          pagePrevDataIndex: null,
          pageNextDataIndex: null
        };
      if (!g) return f;
      var h = E(g);
      f.contentPosition[i] = -h.s;
      for (var b = o + 1, u = h, p = h, _ = null; b <= m; ++b) _ = E(d[b]), (!_ && p.e > u.s + n || _ && !L(_, u.s)) && (p.i > u.i ? u = p : u = _, u && (f.pageNextDataIndex == null && (f.pageNextDataIndex = u.i), ++f.pageCount)), p = _;
      for (var b = o - 1, u = h, p = h, _ = null; b >= -1; --b) _ = E(d[b]), (!_ || !L(p, _.s)) && u.i < p.i && (p = u, f.pagePrevDataIndex == null && (f.pagePrevDataIndex = u.i), ++f.pageCount, ++f.pageIndex), u = _;
      return f;

      function E(F) {
        if (F) {
          var I = F.getBoundingRect(),
            N = I[c] + F[c];
          return {
            s: N,
            e: N + I[v],
            i: F.__legendDataIndex
          }
        }
      }

      function L(F, I) {
        return F.e >= I && F.s <= I + n
      }
    }, e.prototype._findTargetItemIndex = function(t) {
      if (!this._showController) return 0;
      var a, r = this.getContentGroup(),
        n;
      return r.eachChild(function(i, v) {
        var c = i.__legendDataIndex;
        n == null && c != null && (n = v), c === t && (a = v)
      }), a ?? n
    }, e.type = "legend.scroll", e
  })(Ke);

function bn(l) {
  l.registerAction("legendScroll", "legendscroll", function(e, t) {
    var a = e.scrollDataIndex;
    a != null && t.eachComponent({
      mainType: "legend",
      subType: "scroll",
      query: e
    }, function(r) {
      r.setScrollDataIndex(a)
    })
  })
}

function _n(l) {
  Wt(Qe), l.registerComponentModel(mn), l.registerComponentView(yn), bn(l)
}

function kn(l) {
  Wt(Qe), Wt(_n)
}

function Sn(l) {
  let e = String(l ?? "");
  return /^[\s]*[=+@\-]/.test(e) && !/^\s*-?\d[\d,]*(\.\d+)?\s*$/.test(e) && (e = "'" + e), '"' + e.replace(/"/g, '""') + '"'
}

function Cn(l) {
  const e = [];
  for (const [t, a] of Array.from(l.rows).entries()) {
    const r = e[t] ?? (e[t] = []);
    let n = 0;
    for (const i of Array.from(a.cells)) {
      for (; r[n] !== void 0;) n++;
      const v = i.cloneNode(!0);
      v.querySelectorAll('[aria-hidden="true"]').forEach(o => o.remove());
      const c = (v.textContent ?? "").trim().replace(/\s+/g, " ");
      for (let o = 0; o < i.rowSpan; o++) {
        const d = e[t + o] ?? (e[t + o] = []);
        for (let g = 0; g < i.colSpan; g++) d[n + g] = g === 0 ? c : ""
      }
      n += i.colSpan
    }
  }
  return e
}

function wn(l, e) {
  const t = "\uFEFF" + l.map(n => n.map(Sn).join(",")).join(`\r
`),
    a = URL.createObjectURL(new Blob([t], {
      type: "text/csv;charset=utf-8;"
    })),
    r = document.createElement("a");
  r.href = a, r.download = e, r.click(), setTimeout(() => URL.revokeObjectURL(a), 1e3)
}
let Et;

function Dn(l = !1) {
  if (!l && Et) return Et;
  const t = Ve(l ? "/api/v1/inventory/analysis?section=metadata&refresh=1" : "/api/v1/inventory/analysis?section=metadata").then(r => r.json());
  if (l) return t;
  const a = t.finally(() => {
    Et === a && (Et = void 0)
  });
  return Et = a, a
}

function xn(l, e) {
  const t = Date.parse(l);
  return Number.isFinite(t) ? new Date(t - e * 864e5).toISOString().slice(0, 10) : l
}

function Ee(l, e) {
  if (!(l != null && l.last)) return "";
  const t = xn(l.last, e);
  return l.first && l.first > t ? l.first : t
}

function $n(l, e, t) {
  const a = l.ranges.sales,
    r = l.ranges.stock,
    n = l.ranges[t],
    i = t === "day" ? 6 : t === "week" ? 90 : 365;
  return {
    date: (r == null ? void 0 : r.last) ?? "",
    start: e === "waiting" ? "" : Ee(a, 29),
    end: e === "waiting" ? "" : (a == null ? void 0 : a.last) ?? "",
    from: e === "movement" ? Ee(n, i) : "",
    to: e === "movement" ? (n == null ? void 0 : n.last) ?? "" : "",
    style: ""
  }
}
const Ln = ["aria-label"],
  Pn = ["aria-label"],
  Tn = {
    key: 1,
    class: "chart-empty"
  },
  In = Ht({
    __name: "InventoryChart",
    props: {
      kind: {},
      rows: {},
      label: {},
      fields: {},
      title: {},
      maxSlices: {},
      otherUnit: {},
      unit: {}
    },
    setup(l) {
      Wt([Na, un, za, Ba, kn, Va, Wa]);
      const e = l,
        t = M(),
        a = M();
      let r, n;

      function i(k, x, S) {
        return (k == null ? void 0 : k.getPropertyValue(x).trim()) || S
      }

      function v() {
        const k = typeof window < "u" && typeof document < "u" && document.documentElement ? window.getComputedStyle(document.documentElement) : null,
          x = i(k, "--chart-1", "#3b76c4"),
          S = i(k, "--chart-2", "#2b8a78"),
          $ = i(k, "--chart-3", "#5b9bd5"),
          B = i(k, "--chart-4", "#c07a32"),
          H = i(k, "--chart-5", "#b84a48"),
          V = i(k, "--chart-6", "#7664c3"),
          W = i(k, "--chart-7", "#94506d"),
          K = i(k, "--chart-8", "#7b8aa0");
        return {
          ink: i(k, "--ink", "#182230"),
          ink2: i(k, "--ink-2", "#4e5d73"),
          ink3: i(k, "--ink-3", "#64748b"),
          surface: i(k, "--surface", "#ffffff"),
          axis: i(k, "--chart-axis", "#d5dfec"),
          grid: i(k, "--chart-grid", "#ebf0f7"),
          indigoWash: i(k, "--indigo-wash", "rgba(46, 100, 184, 0.08)"),
          tooltipBg: i(k, "--tooltip-bg", "rgba(255, 255, 255, 0.96)"),
          tooltipBorder: i(k, "--tooltip-border", "#d5dfec"),
          font: i(k, "--font", '"IBM Plex Sans", "PingFang SC", "Microsoft YaHei", sans-serif'),
          chart1: x,
          chart2: S,
          chart3: $,
          chart4: B,
          chart5: H,
          chart6: V,
          palette: [x, S, $, B, H, V, W, K]
        }
      }

      function c(k) {
        return k.startsWith("发货前退款") || k.startsWith("发货后退款") || k.startsWith("退货在途")
      }

      function o(k, x, S) {
        if (k.startsWith("总商品")) return S.chart1;
        if (k.startsWith("已发货")) return S.chart2;
        if (k.startsWith("待发货")) return S.chart3;
        const $ = [S.chart1, S.chart2, S.chart3];
        return $[x % $.length]
      }

      function d(k, x, S) {
        return k.startsWith("发货前退款") ? S.chart4 : k.startsWith("发货后退款") ? S.chart5 : k.startsWith("退货在途") ? S.chart6 : S.palette[x % S.palette.length]
      }
      const g = nt(() => {
          const k = e.fields[0] ?? "amount",
            x = e.rows.map(S => ({
              name: String(S[e.label] ?? "未分类"),
              value: Math.round(Number(S[k] ?? 0) * 100) / 100,
              qty: S.qty != null ? Number(S.qty) : null
            })).filter(S => Number.isFinite(S.value) && S.value > 0).sort((S, $) => $.value - S.value);
          if (e.maxSlices && x.length > e.maxSlices) {
            const S = x.slice(0, e.maxSlices),
              $ = x.slice(e.maxSlices),
              B = Math.round($.reduce((W, K) => W + K.value, 0) * 100) / 100,
              V = $.some(W => W.qty != null) ? $.reduce((W, K) => W + (K.qty ?? 0), 0) : null;
            return B > 0 && S.push({
              name: `其余 ${$.length} ${e.otherUnit??"项"}`,
              value: B,
              qty: V
            }), S
          }
          return x
        }),
        m = nt(() => e.kind === "pie" ? g.value.length > 0 : e.rows.length > 0);

      function y(k) {
        const x = Math.abs(k);
        return x >= 1e8 ? `${(k/1e8).toFixed(1).replace(/\.0$/,"")}亿` : x >= 1e4 ? `${(k/1e4).toFixed(1).replace(/\.0$/,"")}万` : k.toLocaleString("zh-CN", {
          maximumFractionDigits: 0
        })
      }

      function f(k, x) {
        if (!Number.isFinite(k)) return "—";
        const S = x ? 2 : 0;
        return `${k.toLocaleString("zh-CN",{minimumFractionDigits:S,maximumFractionDigits:S})} ${x?"元":"件"}`
      }

      function h(k) {
        return /^\d{4}-\d{2}-\d{2}$/.test(k) ? k.slice(5) : k
      }

      function b(k) {
        const x = k > 0 && k < 500,
          S = e.unit === "元" || e.fields.some(H => /金额|货值|amount/i.test(H)),
          $ = v();
        if (e.kind === "bars") {
          const H = [...e.rows].sort((z, Q) => String(z[e.label] ?? "").localeCompare(String(Q[e.label] ?? ""))),
            V = H.map(z => String(z[e.label] ?? "")),
            W = V.length <= 6,
            K = !x && V.length <= 12;
          return {
            animationDuration: 320,
            textStyle: {
              fontFamily: $.font,
              color: $.ink2
            },
            tooltip: {
              trigger: "axis",
              axisPointer: {
                type: "shadow",
                shadowStyle: {
                  color: $.indigoWash
                }
              },
              renderMode: "richText",
              confine: !0,
              backgroundColor: $.tooltipBg,
              borderColor: $.tooltipBorder,
              borderWidth: 1,
              padding: [10, 14],
              textStyle: {
                color: $.ink,
                fontSize: 12,
                fontFamily: $.font
              },
              extraCssText: "box-shadow: 0 8px 24px rgba(24, 34, 48, 0.12); border-radius: 8px;",
              valueFormatter: z => f(Number(z), S)
            },
            legend: {
              top: 0,
              left: 0,
              type: x ? "scroll" : "plain",
              icon: "roundRect",
              itemWidth: 10,
              itemHeight: 10,
              itemGap: 16,
              textStyle: {
                color: $.ink2,
                fontSize: 12,
                fontFamily: $.font
              }
            },
            grid: {
              left: 10,
              right: 12,
              top: x ? 46 : 50,
              bottom: 10,
              containLabel: !0
            },
            xAxis: {
              type: "category",
              data: V,
              axisLine: {
                lineStyle: {
                  color: $.axis
                }
              },
              axisTick: {
                show: !1
              },
              axisLabel: {
                color: $.ink3,
                fontSize: 12,
                margin: 10,
                hideOverlap: !0,
                formatter: z => h(z)
              }
            },
            yAxis: {
              type: "value",
              splitNumber: 4,
              axisLabel: {
                color: $.ink3,
                fontSize: 12,
                formatter: z => y(z)
              },
              splitLine: {
                lineStyle: {
                  color: $.grid,
                  type: "dashed"
                }
              }
            },
            series: e.fields.map((z, Q) => {
              const rt = H.map(j => {
                const ot = Number(j[z] ?? 0);
                return Number.isFinite(ot) ? ot : 0
              });
              if (c(z)) {
                const j = d(z, Q, $);
                return {
                  name: z.replace(/_/g, ""),
                  type: "line",
                  smooth: .35,
                  symbol: "circle",
                  symbolSize: 6,
                  lineStyle: {
                    width: 2.2,
                    color: j
                  },
                  itemStyle: {
                    color: j,
                    borderColor: $.surface,
                    borderWidth: 1.5
                  },
                  emphasis: {
                    focus: "series"
                  },
                  z: 4,
                  data: rt
                }
              }
              return {
                name: z.replace(/_/g, ""),
                type: "bar",
                barMaxWidth: W ? 26 : 16,
                barGap: "20%",
                itemStyle: {
                  color: o(z, Q, $),
                  borderRadius: [4, 4, 0, 0]
                },
                label: K && z.startsWith("总商品") ? {
                  show: !0,
                  position: "top",
                  distance: 4,
                  fontSize: 11,
                  color: $.ink2,
                  formatter: ({
                    value: j
                  }) => {
                    const ot = Number(j);
                    return ot > 0 ? y(ot) : ""
                  }
                } : {
                  show: !1
                },
                emphasis: {
                  focus: "series"
                },
                data: rt
              }
            })
          }
        }
        const B = g.value;
        return {
          animationDuration: 320,
          textStyle: {
            fontFamily: $.font,
            color: $.ink2
          },
          tooltip: {
            trigger: "item",
            renderMode: "richText",
            confine: !0,
            backgroundColor: $.tooltipBg,
            borderColor: $.tooltipBorder,
            borderWidth: 1,
            padding: x ? [6, 10] : [10, 14],
            textStyle: {
              color: $.ink,
              fontSize: x ? 11 : 12,
              fontFamily: $.font
            },
            extraCssText: "box-shadow: 0 8px 24px rgba(24, 34, 48, 0.12); border-radius: 8px;",
            formatter: H => {
              const V = H,
                W = B.find(Q => Q.name === V.name),
                K = V.value.toLocaleString("zh-CN", {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2
                });
              if (x) {
                const Q = V.name.length > 14 ? `${V.name.slice(0,13)}…` : V.name,
                  rt = (W == null ? void 0 : W.qty) != null ? ` · ${W.qty.toLocaleString("zh-CN")} 件` : "";
                return `${Q}
${K} 元 (${V.percent.toFixed(1)}%)${rt}`
              }
              const z = (W == null ? void 0 : W.qty) != null ? `
件数：${W.qty.toLocaleString("zh-CN")} 件` : "";
              return `${V.name}
货值：${K} 元 (${V.percent.toFixed(1)}%)${z}`
            }
          },
          legend: x ? {
            type: "scroll",
            bottom: 0,
            left: "center",
            orient: "horizontal",
            icon: "circle",
            itemWidth: 9,
            itemHeight: 9,
            textStyle: {
              color: $.ink2,
              fontSize: 11,
              fontFamily: $.font
            }
          } : {
            type: "scroll",
            right: 4,
            top: "middle",
            orient: "vertical",
            icon: "circle",
            itemWidth: 9,
            itemHeight: 9,
            itemGap: 10,
            textStyle: {
              color: $.ink2,
              fontSize: 12,
              fontFamily: $.font
            },
            formatter: H => H.length > 14 ? `${H.slice(0,13)}…` : H
          },
          series: [{
            name: e.title,
            type: "pie",
            radius: x ? ["44%", "70%"] : ["50%", "76%"],
            center: x ? ["50%", "40%"] : ["34%", "50%"],
            avoidLabelOverlap: !0,
            itemStyle: {
              borderColor: $.surface,
              borderWidth: 2.5,
              borderRadius: 6
            },
            label: {
              show: !1
            },
            emphasis: {
              scaleSize: 6,
              itemStyle: {
                shadowBlur: 12,
                shadowColor: "rgba(24, 34, 48, 0.14)"
              },
              label: {
                show: !0,
                fontSize: 12,
                fontWeight: 600,
                color: $.ink,
                formatter: `{b}
{d}%`
              }
            },
            color: $.palette,
            data: B.map(H => ({
              name: H.name,
              value: H.value
            }))
          }]
        }
      }

      function u() {
        return e.kind === "bars" ? 350 : 280
      }

      function p() {
        const k = t.value;
        return k ? {
          width: Math.max(240, k.clientWidth || 640),
          height: Math.max(200, k.clientHeight || u())
        } : {
          width: 640,
          height: u()
        }
      }

      function _() {
        const k = a.value;
        if (!(!k || typeof k.getContext != "function" || !k.getContext("2d"))) {
          if (!r) {
            const {
              width: x,
              height: S
            } = p();
            r = qa(k, void 0, {
              renderer: "canvas",
              width: x,
              height: S,
              devicePixelRatio: typeof window < "u" && window.devicePixelRatio || 1
            })
          }
          return r
        }
      }
      let E = 0,
        L = 0,
        F;

      function I() {
        if (!m.value) {
          r == null || r.dispose(), r = void 0, E = 0, L = 0, F = void 0;
          return
        }
        const k = _();
        if (!k) return;
        const {
          width: x,
          height: S
        } = p();
        E = x, L = S, F = x < 500, k.resize({
          width: x,
          height: S
        }), k.setOption(b(x), {
          notMerge: !0
        })
      }

      function N(k) {
        n == null || n.disconnect(), n = void 0, !(!k || typeof ResizeObserver > "u") && (n = new ResizeObserver(() => {
          if (!m.value) return;
          const {
            width: x,
            height: S
          } = p();
          if (x <= 0 || S <= 0) return;
          if (!r) {
            I();
            return
          }
          if (x === E && S === L) return;
          E = x, L = S, r.resize({
            width: x,
            height: S
          });
          const $ = x < 500;
          $ !== F && (F = $, r.setOption(b(x)))
        }), n.observe(k))
      }
      return ue(() => {
        I(), N(t.value)
      }), kt(t, k => {
        N(k), k && m.value && !r && I()
      }, {
        flush: "post"
      }), kt(() => [e.kind, e.rows, e.fields, e.title, e.maxSlices, e.otherUnit, e.unit], () => {
        I()
      }, {
        flush: "post"
      }), We(() => {
        n == null || n.disconnect(), n = void 0, r == null || r.dispose(), r = void 0
      }), (k, x) => (C(), w("figure", {
        class: "chart-figure",
        "aria-label": l.title
      }, [m.value ? (C(), w("div", {
        key: 0,
        ref_key: "wrap",
        ref: t,
        class: yt(["chart-wrap", l.kind])
      }, [s("canvas", {
        ref_key: "canvas",
        ref: a,
        class: "chart-canvas",
        role: "img",
        "aria-label": l.title
      }, null, 8, Pn)], 2)) : (C(), w("p", Tn, G(l.kind === "pie" ? "暂无已分类在途数据可绘图，原始值见下方明细表。" : "当前条件下暂无图表数据。"), 1))], 8, Ln))
    }
  }),
  le = Ut(In, [
    ["__scopeId", "data-v-51297518"]
  ]),
  An = {
    class: "movement-wrap"
  },
  Fn = {
    class: "movement-bar"
  },
  En = {
    class: "segmented",
    role: "group",
    "aria-label": "表格视图"
  },
  Gn = ["aria-pressed"],
  On = ["aria-pressed"],
  Rn = {
    class: "pivot-scroll",
    tabindex: "0",
    "aria-label": "库存货值变动表"
  },
  Nn = {
    class: "num"
  },
  zn = {
    class: "sticky"
  },
  Bn = ["aria-label", "title"],
  Vn = {
    key: 0,
    class: "summary-row"
  },
  Wn = {
    colspan: "2",
    class: "period-cell sticky"
  },
  qn = ["aria-label", "title", "onClick"],
  Hn = ["rowspan"],
  Un = ["aria-label", "title", "onClick"],
  jn = {
    scope: "row",
    class: "status-cell"
  },
  Mn = Ht({
    __name: "InventoryMovementTable",
    props: {
      rows: {},
      daily: {
        type: Boolean
      }
    },
    setup(l) {
      const e = l,
        t = M(!0),
        a = {
          采购进仓货值: "采购进仓",
          调拨入货值加其他退货值: "调拨/其他入",
          销售退货货值: "销售退货",
          采购退仓货值: "采购退仓",
          调拨出货值加其他出货值: "调拨/其他出",
          销售出仓货值: "销售出仓"
        },
        r = nt(() => t.value ? ["期初货值", "总进货值", "总出货值", "期末货值", ...e.daily ? ["变动"] : []] : ["期初货值", "总进货值", "采购进仓货值", "调拨入货值加其他退货值", "销售退货货值", "总出货值", "采购退仓货值", "调拨出货值加其他出货值", "销售出仓货值", "期末货值", ...e.daily ? ["变动"] : []]);

      function n(b) {
        return a[b] ?? b
      }

      function i(b, u) {
        return b.some(p => p[u] == null || p[u] === "") ? null : b.reduce((p, _) => p + Math.round(Number(_[u]) * 100), 0) / 100
      }
      const v = nt(() => {
          const b = new Map;
          for (const u of e.rows) {
            const p = String(u.周期结束日期 ?? u.日期);
            b.has(p) || b.set(p, []), b.get(p).push(u)
          }
          return [...b].sort(([u], [p]) => p.localeCompare(u)).map(([u, p]) => {
            var _;
            return {
              date: u,
              rows: p,
              start: String(((_ = p[0]) == null ? void 0 : _.周期开始日期) ?? u),
              totals: Object.fromEntries(r.value.map(E => [E, i(p, E)]))
            }
          })
        }),
        c = nt(() => Object.fromEntries(r.value.map(b => {
          var u, p;
          return [b, b === "期初货值" ? (u = v.value.at(-1)) == null ? void 0 : u.totals[b] : b === "期末货值" ? (p = v.value[0]) == null ? void 0 : p.totals[b] : i(e.rows, b)]
        }))),
        o = M([]);
      kt(() => e.rows, () => {
        o.value = v.value[0] ? [v.value[0].date] : []
      }, {
        immediate: !0
      });
      const d = nt(() => v.value.length > 0 && o.value.length === v.value.length);

      function g(b) {
        o.value = o.value.includes(b) ? o.value.filter(u => u !== b) : [...o.value, b]
      }

      function m() {
        o.value = d.value ? [] : v.value.map(b => b.date)
      }

      function y(b) {
        if (b == null || b === "") return "—";
        const u = Number(b);
        return Number.isFinite(u) ? (u / 1e4).toLocaleString("zh-CN", {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2
        }) : "—"
      }

      function f(b, u) {
        const p = [];
        if (b === "期末货值" && p.push("col-closing"), u == null || u === "") return p;
        const _ = Number(u);
        return Number.isFinite(_) ? Math.abs(_) < .005 ? (p.push("val-zero"), p) : (b === "总进货值" && _ > 0 ? p.push("val-in") : b === "总出货值" && _ < 0 ? p.push("val-out") : b === "变动" && p.push(_ < 0 ? "val-out" : "val-in"), p) : p
      }

      function h(b) {
        const u = String(b ?? "");
        return u === "已上新1.0" ? "pill-indigo" : u === "已上新2.0" ? "pill-emerald" : u.startsWith("未上新") ? "pill-amber" : u === "可退" ? "pill-violet" : "pill-slate"
      }
      return (b, u) => (C(), w("div", An, [s("div", Fn, [s("div", En, [s("button", {
        type: "button",
        "aria-pressed": t.value,
        onClick: u[0] || (u[0] = p => t.value = !0)
      }, "精简视图", 8, Gn), s("button", {
        type: "button",
        "aria-pressed": !t.value,
        onClick: u[1] || (u[1] = p => t.value = !1)
      }, "完整明细", 8, On)])]), s("div", Rn, [s("table", Nn, [u[7] || (u[7] = s("caption", {
        class: "visually-hidden"
      }, " 单位：万元。期初、期末取所选首末周期，不跨期累加。 ", -1)), s("thead", null, [s("tr", null, [s("th", zn, [s("button", {
        type: "button",
        class: "expand-all",
        "aria-label": d.value ? "全部收起" : "全部展开",
        title: d.value ? "全部收起" : "全部展开",
        onClick: m
      }, G(d.value ? "−" : "+"), 9, Bn), u[2] || (u[2] = vt(" 周期结束日期 ", -1))]), u[3] || (u[3] = s("th", {
        class: "status-col"
      }, "状态", -1)), (C(!0), w(q, null, Y(r.value, p => (C(), w("th", {
        key: p,
        class: yt({
          "col-closing": p === "期末货值"
        })
      }, G(n(p)), 3))), 128))])]), s("tbody", null, [(C(!0), w(q, null, Y(v.value, p => (C(), w(q, {
        key: p.date
      }, [o.value.includes(p.date) ? (C(!0), w(q, {
        key: 1
      }, Y(p.rows, (_, E) => (C(), w("tr", {
        key: String(_.状态),
        class: "child"
      }, [E === 0 ? (C(), w("th", {
        key: 0,
        rowspan: p.rows.length,
        scope: "rowgroup",
        class: "period-cell sticky"
      }, [s("button", {
        type: "button",
        "aria-label": p.date,
        "aria-expanded": !0,
        title: `${p.start} 至 ${p.date}`,
        onClick: L => g(p.date)
      }, [u[5] || (u[5] = s("span", {
        "aria-hidden": "true"
      }, "−", -1)), vt(" " + G(p.date), 1)], 8, Un)], 8, Hn)) : lt("", !0), s("th", jn, [s("span", {
        class: yt(["status-pill", h(_.状态)])
      }, G(_.状态), 3)]), (C(!0), w(q, null, Y(r.value, L => (C(), w("td", {
        key: L,
        class: yt(f(L, _[L]))
      }, G(y(_[L])), 3))), 128))]))), 128)) : (C(), w("tr", Vn, [s("th", Wn, [s("button", {
        type: "button",
        "aria-label": p.date,
        "aria-expanded": !1,
        title: `${p.start} 至 ${p.date}`,
        onClick: _ => g(p.date)
      }, [u[4] || (u[4] = s("span", {
        "aria-hidden": "true"
      }, "+", -1)), vt(" " + G(p.date), 1)], 8, qn)]), (C(!0), w(q, null, Y(r.value, _ => (C(), w("td", {
        key: _,
        class: yt(f(_, p.totals[_]))
      }, G(y(p.totals[_])), 3))), 128))]))], 64))), 128))]), s("tfoot", null, [s("tr", null, [u[6] || (u[6] = s("th", {
        colspan: "2",
        class: "sticky"
      }, "所选周期合计", -1)), (C(!0), w(q, null, Y(r.value, p => (C(), w("td", {
        key: p,
        class: yt(f(p, c.value[p]))
      }, G(y(c.value[p])), 3))), 128))])])])])]))
    }
  }),
  Kn = Ut(Mn, [
    ["__scopeId", "data-v-a4443705"]
  ]),
  Qn = ["id"],
  Jn = {
    class: "panel-head"
  },
  Zn = {
    key: 0,
    class: "head-controls"
  },
  Xn = {
    class: "segmented",
    role: "group",
    "aria-label": "统计周期"
  },
  Yn = ["aria-pressed", "onClick"],
  tr = {
    class: "segmented",
    role: "group",
    "aria-label": "销售指标"
  },
  er = ["aria-pressed", "onClick"],
  ar = {
    key: 1,
    class: "segmented",
    role: "group",
    "aria-label": "统计周期"
  },
  nr = ["aria-pressed", "onClick"],
  rr = {
    class: "analysis-tools"
  },
  lr = {
    title: "支付起日"
  },
  ir = ["required", "min", "max"],
  or = {
    title: "支付止日"
  },
  sr = ["required", "min", "max"],
  ur = {
    title: "周期结束日起"
  },
  cr = ["min", "max"],
  vr = {
    title: "周期结束日止"
  },
  dr = ["min", "max"],
  pr = {
    key: 2
  },
  hr = ["min", "max"],
  fr = {
    key: 3,
    class: "style-field"
  },
  gr = {
    key: 0,
    class: "state",
    role: "status"
  },
  mr = {
    key: 1,
    class: "state",
    role: "alert"
  },
  yr = ["title"],
  br = {
    class: "visually-hidden"
  },
  _r = {
    key: 0,
    class: "empty-state"
  },
  kr = {
    key: 0,
    class: "sales-summary num"
  },
  Sr = {
    class: "pill-label"
  },
  Cr = {
    class: "pill-value"
  },
  wr = {
    class: "pill-sub"
  },
  Dr = {
    class: "chart-body"
  },
  xr = {
    class: "chart-data"
  },
  $r = ["aria-label"],
  Lr = {
    class: "num"
  },
  Pr = ["aria-label"],
  Tr = {
    class: "num"
  },
  Ir = ["aria-sort"],
  Ar = ["aria-label", "onClick"],
  Fr = {
    "aria-hidden": "true"
  },
  Er = {
    key: 4,
    class: "pager"
  },
  Gr = {
    class: "total"
  },
  Or = {
    class: "pager-controls"
  },
  Rr = ["disabled"],
  Nr = ["max"],
  zr = ["disabled"],
  Br = {
    class: "visually-hidden"
  },
  Vr = Ht({
    __name: "InventoryAnalysis",
    props: {
      section: {},
      detail: {},
      styleFilter: {},
      refreshKey: {},
      warehouseScope: {}
    },
    setup(l) {
      const e = l,
        t = {
          day: "日",
          week: "周",
          month: "月"
        },
        a = ["销售额", "销量"],
        r = M("week"),
        n = M("销售额"),
        i = M(),
        v = M(!1),
        c = nt(() => e.section === "business" ? e.detail ?? "stock" : e.section),
        o = () => i.value ? $n(i.value, c.value, r.value) : {
          date: "",
          start: "",
          end: "",
          from: "",
          to: "",
          style: ""
        },
        d = M(o()),
        g = M(o()),
        m = M(1),
        y = M(1),
        f = M({
          field: "",
          direction: "desc"
        }),
        h = M(),
        b = M(!0),
        u = M("");
      let p = e.refreshKey ?? 0;
      const _ = nt(() => {
        var O;
        const R = c.value === "movement" ? r.value : c.value === "sales" || c.value === "waiting" ? "sales" : "stock";
        return (O = i.value) == null ? void 0 : O.ranges[R]
      });
      async function E() {
        b.value = !0, u.value = "";
        try {
          i.value = await Dn();
          const R = o();
          d.value = {
            ...R
          }, g.value = {
            ...R
          }, v.value = !0
        } catch (R) {
          u.value = R instanceof Error ? R.message : "无法读取线上数据日期", b.value = !1
        }
      }
      ue(() => {
        E()
      }), kt(r, () => {
        if (c.value !== "movement" || !v.value) return;
        const R = o();
        d.value = {
          ...d.value,
          from: R.from,
          to: R.to
        }, g.value = {
          ...g.value,
          from: R.from,
          to: R.to
        }
      }), kt(c, () => {
        if (m.value = 1, f.value = {
            field: "",
            direction: "desc"
          }, !v.value) return;
        const R = o();
        d.value = {
          ...R
        }, g.value = {
          ...R
        }
      }), kt([r, () => e.styleFilter], () => {
        m.value = 1
      }), kt(m, R => {
        y.value = R
      });
      const L = nt(() => c.value === "sales" || c.value === "waiting"),
        F = {
          purchase: "做货在途明细",
          stock: "主仓库存明细",
          waiting: "按款待发明细"
        },
        I = ["总商品数量", "发货前退款_数量", "待发货_数量", "已发货_数量", "发货后退款_数量"],
        N = ["总商品金额", "发货前退款_金额", "待发货_金额", "已发货_金额", "发货后退款_金额"],
        k = nt(() => n.value === "销售额" ? N : r.value === "day" ? [...I, "退货在途_数量"] : I),
        x = nt(() => {
          switch (c.value) {
            case "sales":
              return ["期间", ...k.value];
            case "stock":
              return ["款号", "平台大类", "数量", "货值"];
            case "waiting":
              return ["款号", "待发件数", "待发货值"];
            default:
              return ["品类", "款号", "供应商", "在途货值", "在途件数"]
          }
        }),
        S = nt(() => c.value === "sales" ? `销售趋势 · ${t[r.value]}度${n.value}` : c.value === "movement" ? "库存货值变动（万元）" : F[c.value]),
        $ = nt(() => h.value ? c.value === "waiting" && h.value.scope === "all" ? "全部待发" : h.value.start && h.value.end ? `${h.value.start} 至 ${h.value.end}` : h.value.date ?? "" : ""),
        B = nt(() => {
          var R;
          return ((R = h.value) == null ? void 0 : R.rows) ?? []
        }),
        H = nt(() => {
          var R;
          return Math.max(1, Math.ceil((((R = h.value) == null ? void 0 : R.total) ?? 0) / 100))
        }),
        V = nt(() => {
          if (c.value !== "sales" || !B.value.length) return null;
          const R = n.value === "销售额",
            O = R ? "金额" : "数量",
            tt = P => B.value.reduce((D, T) => D + (Number(T[`${P}_${O}`] ?? T[`${P}${O}`] ?? 0) || 0), 0),
            et = tt("总商品"),
            pt = tt("已发货"),
            ut = tt("待发货"),
            U = tt("发货前退款") + tt("发货后退款"),
            J = P => R ? `${(P/1e4).toLocaleString("zh-CN",{minimumFractionDigits:2,maximumFractionDigits:2})} 万元` : `${Math.round(P).toLocaleString("zh-CN")} 件`,
            ct = et > 0 ? `${(pt*100/et).toFixed(1)}%` : "0%",
            ht = et > 0 ? `${(U*100/et).toFixed(1)}%` : "0%";
          return [{
            label: R ? "总销售额" : "总销量",
            value: J(et),
            sub: `共 ${B.value.length} 个周期`,
            tone: "indigo"
          }, {
            label: "已发货",
            value: J(pt),
            sub: `占比 ${ct}`,
            tone: "emerald"
          }, {
            label: "待发货",
            value: J(ut),
            sub: "当前未发",
            tone: "sky"
          }, {
            label: "总退款",
            value: J(U),
            sub: `退款率 ${ht}`,
            tone: "rose"
          }]
        });

      function W(R, O) {
        if (R == null || R === "") return "—";
        if (!/货值|金额|数量|件数|变动/.test(O)) return String(R);
        const tt = Number(R);
        if (!Number.isFinite(tt)) return "—";
        const et = /货值|金额|变动/.test(O) ? 2 : 0;
        return tt.toLocaleString("zh-CN", {
          minimumFractionDigits: et,
          maximumFractionDigits: et
        })
      }

      function K(R) {
        return e.section === "business" && /货值|件数|数量/.test(R)
      }

      function z(R) {
        return {
          品类: "类目",
          平台大类: "平台类目",
          在途货值: "货值（元）",
          在途件数: "数量（件）",
          数量: "数量（件）",
          货值: "货值（元）",
          待发件数: "待发（件）",
          待发货值: "货值（元）"
        } [R] ?? R.replace(/_/g, "")
      }

      function Q(R) {
        f.value = {
          field: R,
          direction: f.value.field === R && f.value.direction === "desc" ? "asc" : "desc"
        }, m.value = 1
      }

      function rt() {
        const R = Math.trunc(Number(y.value)) || 1;
        m.value = Math.max(1, Math.min(H.value, R)), y.value = m.value
      }

      function j() {
        if (c.value === "waiting" && !!d.value.start != !!d.value.end) {
          u.value = "支付起日和止日请同时填写或同时留空";
          return
        }
        m.value = 1, g.value = {
          ...d.value,
          style: d.value.style.trim()
        }
      }

      function ot() {
        d.value = {
          ...o()
        }, j()
      }
      return kt([v, c, r, g, m, f, () => e.styleFilter, () => e.refreshKey, () => e.warehouseScope], async (R, O, tt) => {
        if (!v.value) return;
        const et = e.refreshKey ?? 0,
          pt = et !== p;
        p = et;
        const ut = new AbortController;
        tt(() => ut.abort()), b.value = !0, u.value = "", h.value = void 0;
        const U = g.value,
          J = new URLSearchParams({
            section: c.value,
            period: r.value,
            page: String(m.value)
          });
        L.value ? (c.value === "sales" || U.start || U.end) && (U.start && J.set("start", U.start), U.end && J.set("end", U.end)) : c.value === "movement" ? (U.from && J.set("start", U.from), U.to && J.set("end", U.to)) : U.date && J.set("date", U.date);
        const ct = (e.styleFilter ?? U.style).trim();
        c.value !== "movement" && ct && J.set("style", ct), e.warehouseScope && e.warehouseScope !== "all" && J.set("warehouseScope", e.warehouseScope), e.section === "business" && (J.set("match", "contains"), f.value.field && (J.set("sort", f.value.field), J.set("direction", f.value.direction))), pt && J.set("refresh", "1");
        try {
          const P = await (await Ve(`/api/v1/inventory/analysis?${J.toString()}`, {
            signal: ut.signal
          })).json();
          ut.signal.aborted || (h.value = P)
        } catch (ht) {
          ut.signal.aborted || (u.value = ht instanceof Error ? ht.message : "查询失败")
        } finally {
          ut.signal.aborted || (b.value = !1)
        }
      }, {
        immediate: !0
      }), (R, O) => {
        var tt, et, pt, ut, U, J, ct, ht, P, D;
        return C(), w("section", {
          id: c.value,
          class: "panel analysis"
        }, [s("header", Jn, [s("h2", null, G(S.value), 1), O[9] || (O[9] = s("span", {
          class: "spacer"
        }, null, -1)), l.section === "sales" ? (C(), w("div", Zn, [s("div", Xn, [(C(), w(q, null, Y(t, (T, Z) => s("button", {
          key: Z,
          type: "button",
          "aria-pressed": r.value === Z,
          onClick: at => r.value = Z
        }, G(T), 9, Yn)), 64))]), s("div", tr, [(C(), w(q, null, Y(a, T => s("button", {
          key: T,
          type: "button",
          "aria-pressed": n.value === T,
          onClick: Z => n.value = T
        }, G(T), 9, er)), 64))])])) : l.section === "movement" ? (C(), w("div", ar, [(C(), w(q, null, Y(t, (T, Z) => s("button", {
          key: Z,
          type: "button",
          "aria-pressed": r.value === Z,
          onClick: at => r.value = Z
        }, G(T), 9, nr)), 64))])) : lt("", !0)]), s("div", rr, [s("form", {
          class: "filter-form",
          onSubmit: Nt(j, ["prevent"])
        }, [L.value ? (C(), w(q, {
          key: 0
        }, [s("label", lr, [O[10] || (O[10] = s("span", null, "起日", -1)), gt(s("input", {
          "onUpdate:modelValue": O[0] || (O[0] = T => d.value.start = T),
          "aria-label": "支付起日",
          type: "date",
          required: c.value === "sales",
          min: ((tt = _.value) == null ? void 0 : tt.first) || void 0,
          max: ((et = _.value) == null ? void 0 : et.last) || void 0
        }, null, 8, ir), [
          [mt, d.value.start]
        ])]), s("label", or, [O[11] || (O[11] = s("span", null, "止日", -1)), gt(s("input", {
          "onUpdate:modelValue": O[1] || (O[1] = T => d.value.end = T),
          "aria-label": "支付止日",
          type: "date",
          required: c.value === "sales",
          min: d.value.start || ((pt = _.value) == null ? void 0 : pt.first) || void 0,
          max: ((ut = _.value) == null ? void 0 : ut.last) || void 0
        }, null, 8, sr), [
          [mt, d.value.end]
        ])])], 64)) : l.section === "movement" ? (C(), w(q, {
          key: 1
        }, [s("label", ur, [O[12] || (O[12] = s("span", null, "起日", -1)), gt(s("input", {
          "onUpdate:modelValue": O[2] || (O[2] = T => d.value.from = T),
          "aria-label": "周期结束日起",
          type: "date",
          required: "",
          min: ((U = _.value) == null ? void 0 : U.first) || void 0,
          max: d.value.to || ((J = _.value) == null ? void 0 : J.last) || void 0
        }, null, 8, cr), [
          [mt, d.value.from]
        ])]), s("label", vr, [O[13] || (O[13] = s("span", null, "止日", -1)), gt(s("input", {
          "onUpdate:modelValue": O[3] || (O[3] = T => d.value.to = T),
          "aria-label": "周期结束日止",
          type: "date",
          required: "",
          min: d.value.from || ((ct = _.value) == null ? void 0 : ct.first) || void 0,
          max: ((ht = _.value) == null ? void 0 : ht.last) || void 0
        }, null, 8, dr), [
          [mt, d.value.to]
        ])])], 64)) : (C(), w("label", pr, [O[14] || (O[14] = s("span", null, "快照日期", -1)), gt(s("input", {
          "onUpdate:modelValue": O[4] || (O[4] = T => d.value.date = T),
          "aria-label": "快照日期",
          type: "date",
          required: "",
          min: ((P = _.value) == null ? void 0 : P.first) || void 0,
          max: ((D = _.value) == null ? void 0 : D.last) || void 0
        }, null, 8, hr), [
          [mt, d.value.date]
        ])])), l.section === "sales" ? (C(), w("label", fr, [O[15] || (O[15] = s("span", null, "款号", -1)), gt(s("input", {
          "onUpdate:modelValue": O[5] || (O[5] = T => d.value.style = T),
          type: "search",
          maxlength: "64",
          placeholder: "输入完整款号"
        }, null, 512), [
          [mt, d.value.style]
        ])])) : lt("", !0), s("div", {
          class: "query-actions"
        }, [O[16] || (O[16] = s("button", {
          type: "submit",
          class: "button primary"
        }, "查询", -1)), s("button", {
          type: "button",
          class: "button quiet",
          onClick: ot
        }, "重置")])], 32)]), b.value ? (C(), w("div", gr, "正在读取数据…")) : u.value ? (C(), w("div", mr, [s("p", null, G(u.value), 1), v.value ? (C(), w("button", {
          key: 1,
          type: "button",
          class: "button primary",
          onClick: j
        }, "重试查询")) : (C(), w("button", {
          key: 0,
          type: "button",
          class: "button primary",
          onClick: E
        }, "重试连接"))])) : h.value ? (C(), w("article", {
          key: 2,
          title: $.value
        }, [s("h3", br, G(S.value), 1), B.value.length ? l.section === "movement" ? (C(), qe(Kn, {
          key: 1,
          daily: r.value === "day",
          rows: B.value
        }, null, 8, ["daily", "rows"])) : l.section === "sales" ? (C(), w(q, {
          key: 2
        }, [V.value ? (C(), w("div", kr, [(C(!0), w(q, null, Y(V.value, T => (C(), w("div", {
          key: T.label,
          class: yt(["summary-pill", `tone-${T.tone}`])
        }, [s("span", Sr, G(T.label), 1), s("strong", Cr, G(T.value), 1), s("span", wr, G(T.sub), 1)], 2))), 128))])) : lt("", !0), s("div", Dr, [It(le, {
          kind: "bars",
          label: "期间",
          fields: k.value,
          rows: B.value,
          title: S.value,
          unit: n.value === "销售额" ? "元" : "件"
        }, null, 8, ["fields", "rows", "title", "unit"])]), s("details", xr, [O[17] || (O[17] = s("summary", null, "数据明细", -1)), s("div", {
          class: "table-scroll",
          tabindex: "0",
          "aria-label": `${S.value}数据表`
        }, [s("table", Lr, [s("thead", null, [s("tr", null, [(C(!0), w(q, null, Y(x.value, T => (C(), w("th", {
          key: T
        }, G(z(T)), 1))), 128))])]), s("tbody", null, [(C(!0), w(q, null, Y(B.value, (T, Z) => (C(), w("tr", {
          key: Z
        }, [(C(!0), w(q, null, Y(x.value, at => (C(), w("td", {
          key: at
        }, G(W(T[at], at)), 1))), 128))]))), 128))])])], 8, $r)])], 64)) : (C(), w("div", {
          key: 3,
          class: "table-scroll",
          tabindex: "0",
          "aria-label": `${S.value}数据表`
        }, [s("table", Tr, [s("thead", null, [s("tr", null, [(C(!0), w(q, null, Y(x.value, T => (C(), w("th", {
          key: T,
          "aria-sort": K(T) ? f.value.field === T ? f.value.direction === "asc" ? "ascending" : "descending" : "none" : void 0
        }, [K(T) ? (C(), w("button", {
          key: 0,
          type: "button",
          class: "sort-button",
          "aria-label": `${z(T)}排序`,
          onClick: Z => Q(T)
        }, [vt(G(z(T)) + " ", 1), s("span", Fr, G(f.value.field === T ? f.value.direction === "asc" ? "↑" : "↓" : "↕"), 1)], 8, Ar)) : (C(), w(q, {
          key: 1
        }, [vt(G(z(T)), 1)], 64))], 8, Ir))), 128))])]), s("tbody", null, [(C(!0), w(q, null, Y(B.value, (T, Z) => (C(), w("tr", {
          key: Z
        }, [(C(!0), w(q, null, Y(x.value, at => (C(), w("td", {
          key: at,
          class: yt({
            wrap: !K(at)
          })
        }, G(W(T[at], at)), 3))), 128))]))), 128))])])], 8, Pr)) : (C(), w("p", _r, "该筛选条件下没有记录。")), h.value.total !== void 0 ? (C(), w("footer", Er, [s("span", Gr, "共 " + G(h.value.total.toLocaleString("zh-CN")) + " 条", 1), s("div", Or, [s("button", {
          type: "button",
          class: "button",
          disabled: m.value === 1,
          "aria-label": "上一页",
          onClick: O[6] || (O[6] = T => m.value--)
        }, " 上一页 ", 8, Rr), s("form", {
          class: "page-jump",
          onSubmit: Nt(rt, ["prevent"])
        }, [gt(s("input", {
          "onUpdate:modelValue": O[7] || (O[7] = T => y.value = T),
          "aria-label": "页码",
          type: "number",
          min: "1",
          max: H.value,
          onChange: rt
        }, null, 40, Nr), [
          [mt, y.value, void 0, {
            number: !0
          }]
        ]), s("span", null, "/ " + G(H.value), 1)], 32), s("button", {
          type: "button",
          class: "button",
          disabled: !h.value.hasNext,
          "aria-label": "下一页",
          onClick: O[8] || (O[8] = T => m.value++)
        }, " 下一页 ", 8, zr)]), s("span", Br, "第 " + G(m.value) + " 页", 1)])) : lt("", !0)], 8, yr)) : lt("", !0)], 8, Qn)
      }
    }
  }),
  Jt = Ut(Vr, [
    ["__scopeId", "data-v-2b66aa18"]
  ]),
  Wr = {
    class: "topbar"
  },
  qr = {
    class: "topbar-inner"
  },
  Hr = {
    class: "brand"
  },
  Ur = {
    class: "segmented top-tabs",
    "aria-label": "报表视图"
  },
  jr = ["data-section", "aria-pressed", "onClick"],
  Mr = {
    class: "topbar-actions"
  },
  Kr = ["disabled"],
  Qr = {
    class: "page",
    "aria-label": "进销存"
  },
  Jr = {
    key: 0,
    role: "status",
    class: "notice tool-notice"
  },
  Zr = {
    class: "movement-bar"
  },
  Xr = {
    class: "segmented",
    role: "group",
    "aria-label": "仓别筛选"
  },
  Yr = ["aria-pressed", "onClick"],
  tl = {
    key: 0,
    class: "panel failure",
    role: "alert"
  },
  el = {
    class: "failure-title"
  },
  al = {
    key: 0,
    class: "notice",
    role: "alert"
  },
  nl = {
    class: "kpi-head"
  },
  rl = {
    class: "kpi-amount num"
  },
  ll = {
    class: "kpi-qty num"
  },
  il = {
    key: 0,
    class: "kpi-unit"
  },
  ol = ["title"],
  sl = {
    class: "kpi-amount num"
  },
  ul = {
    class: "kpi-qty num"
  },
  cl = {
    key: 0,
    class: "kpi-unit"
  },
  vl = {
    key: 1,
    class: "empty-kpis"
  },
  dl = {
    key: 2,
    class: "panel kpis-skeleton",
    "aria-hidden": "true"
  },
  pl = {
    class: "method panel inventory-rules"
  },
  hl = {
    class: "method-body"
  },
  fl = {
    class: "panel details-bar",
    "aria-label": "明细筛选与切换"
  },
  gl = {
    class: "segmented",
    role: "group",
    "aria-label": "明细类型"
  },
  ml = ["data-detail", "aria-pressed", "onClick"],
  yl = {
    class: "search-box"
  },
  bl = ["placeholder"],
  _l = {
    key: 1,
    class: "panel ledger-panel",
    "aria-labelledby": "ledger-title"
  },
  kl = {
    class: "panel-head"
  },
  Sl = {
    key: 0,
    class: "hint"
  },
  Cl = {
    class: "ledger-tools"
  },
  wl = ["disabled"],
  Dl = {
    key: 0,
    class: "state",
    role: "status"
  },
  xl = {
    key: 1,
    class: "state",
    role: "alert"
  },
  $l = {
    key: 0,
    class: "empty-state"
  },
  Ll = {
    key: 1,
    class: "table-scroll",
    tabindex: "0",
    "aria-label": "进销存流水表"
  },
  Pl = {
    class: "num"
  },
  Tl = {
    class: "pager"
  },
  Il = {
    class: "hint"
  },
  Al = {
    class: "pager-controls"
  },
  Fl = ["disabled"],
  El = ["disabled"],
  Gl = {
    class: "panel transit-bar",
    "aria-label": "在途快照日期筛选"
  },
  Ol = ["disabled"],
  Rl = {
    key: 0,
    class: "hint"
  },
  Nl = {
    key: 0,
    class: "panel state",
    role: "status"
  },
  zl = {
    key: 1,
    class: "panel failure",
    role: "alert"
  },
  Bl = {
    class: "failure-title"
  },
  Vl = {
    class: "panel split-panel"
  },
  Wl = {
    key: 0,
    class: "uncategorized-callout",
    role: "note"
  },
  ql = {
    class: "num"
  },
  Hl = {
    class: "chart-box"
  },
  Ul = {
    key: 1,
    class: "empty-state"
  },
  jl = {
    key: 2,
    class: "table-scroll"
  },
  Ml = {
    class: "num"
  },
  Kl = {
    class: "text-left"
  },
  Ql = {
    class: "share-cell"
  },
  Jl = {
    class: "share-track",
    "aria-hidden": "true"
  },
  Zl = {
    class: "share-num"
  },
  Xl = {
    class: "panel split-panel"
  },
  Yl = {
    class: "chart-box"
  },
  ti = {
    key: 0,
    class: "empty-state"
  },
  ei = {
    key: 1,
    class: "table-scroll"
  },
  ai = {
    class: "num"
  },
  ni = {
    class: "text-left"
  },
  ri = {
    class: "share-cell"
  },
  li = {
    class: "share-track",
    "aria-hidden": "true"
  },
  ii = {
    class: "share-num"
  },
  oi = Ht({
    __name: "InventoryView",
    setup(l) {
      const e = [{
          key: "overview",
          label: "概览"
        }, {
          key: "details",
          label: "业务明细"
        }, {
          key: "transit",
          label: "在途分析"
        }],
        t = [{
          key: "purchase",
          label: "做货在途明细"
        }, {
          key: "stock",
          label: "主仓库存明细"
        }, {
          key: "waiting",
          label: "按款待发明细"
        }, {
          key: "ledger",
          label: "进销存流水"
        }],
        a = {
          style: "款号",
          name: "商品名称",
          spec: "颜色规格",
          supplier: "供应商",
          opening: "期初",
          purchased: "采购入库",
          shipped: "销售出库",
          closing: "期末"
        },
        r = typeof window < "u" ? new URLSearchParams(window.location.search).get("section") : null,
        n = M(r === "details" || r === "transit" ? r : "overview"),
        i = M("purchase"),
        v = M(""),
        c = M("");
      let o;
      const d = M(""),
        g = M(""),
        m = M(""),
        y = M(""),
        f = M(1),
        h = M(!1),
        b = M(""),
        u = M(),
        p = M(""),
        _ = M(0),
        E = M(),
        L = M("all"),
        F = [{
          key: "all",
          label: "全部"
        }, {
          key: "self",
          label: "自营"
        }, {
          key: "external",
          label: "外店"
        }, {
          key: "sample",
          label: "样衣"
        }, {
          key: "auxiliary",
          label: "辅料"
        }];

      function I(P) {
        L.value !== P && (L.value = P, S(!1))
      }
      let N;

      function k() {
        clearTimeout(o);
        const P = v.value.trim(),
          D = P !== c.value;
        c.value = P, D && n.value === "details" && i.value === "ledger" && (f.value = 1, S(!1))
      }

      function x() {
        v.value = "", k()
      }
      kt(v, () => {
        clearTimeout(o), o = setTimeout(k, 250)
      });
      async function S(P = !1) {
        const D = n.value;
        if (!(D === "overview" || D === "transit" || D === "details" && i.value === "ledger")) return;
        N == null || N.abort();
        const Z = N = new AbortController;
        h.value = !0, b.value = "";
        try {
          const ws = L.value !== "all" ? L.value : void 0;
          const at = D === "overview" ? {
              section: "overview",
              warehouseScope: ws,
              refresh: P || void 0
            } : D === "transit" ? {
              section: "transit",
              warehouseScope: ws,
              date: g.value || void 0,
              refresh: P || void 0
            } : {
              section: "details",
              warehouseScope: ws,
              date: y.value || void 0,
              style: c.value || void 0,
              page: f.value,
              refresh: P || void 0
            },
            ft = await Ua.inventory(at, Z.signal);
          Z.signal.aborted || (u.value = ft)
        } catch (at) {
          Z.signal.aborted || (b.value = at instanceof Error ? at.message : "查询失败")
        } finally {
          Z.signal.aborted || (h.value = !1)
        }
      }

      function $() {
        N == null || N.abort(), N = void 0, h.value = !1
      }

      function B(P) {
        n.value !== P && ($(), n.value = P, u.value = void 0, b.value = "", p.value = "", (P === "overview" || P === "transit" || i.value === "ledger") && S(!1))
      }

      function H(P) {
        i.value !== P && ($(), i.value = P, p.value = "", P === "ledger" && (u.value = void 0, b.value = "", f.value = 1, S(!1)))
      }

      function V() {
        if (p.value = "", n.value === "overview") {
          _.value += 1, S(!0);
          return
        }
        if (n.value === "details") {
          i.value === "ledger" ? S(!0) : _.value += 1;
          return
        }
        S(!0)
      }

      function W() {
        g.value = d.value, S(!1)
      }

      function K() {
        d.value = "", g.value = "", S(!1)
      }

      function z() {
        y.value = m.value, c.value = v.value.trim(), f.value = 1, S(!1)
      }

      function Q() {
        m.value = "", y.value = "", v.value = "", c.value = "", f.value = 1, S(!1)
      }

      function rt(P) {
        f.value = Math.max(1, f.value + P), S(!1)
      }

      function j(P, D = 0) {
        if (P == null || P === "") return "—";
        const T = Number(P);
        return Number.isFinite(T) ? T.toLocaleString("zh-CN", {
          minimumFractionDigits: D,
          maximumFractionDigits: D
        }) : "—"
      }

      function ot(P) {
        if (P == null || P === "") return "—";
        const D = Number(P);
        return Number.isFinite(D) ? (D / 1e4).toLocaleString("zh-CN", {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2
        }) : "—"
      }

      function R(P) {
        return P.scope === "all" ? `全部${P.label}` : P.date || "暂无日期"
      }

      function O(P) {
        return `部分货值：仅含已匹配成本的商品，${j(P.missingCostQty??0)} 件成本缺失或不唯一，未计入货值。`
      }
      const tt = nt(() => {
          var P;
          return (((P = u.value) == null ? void 0 : P.categories) ?? []).reduce((D, T) => D + Number(T.amount ?? 0), 0)
        }),
        et = nt(() => {
          var P;
          return (((P = u.value) == null ? void 0 : P.categories) ?? []).find(D => String(D.label ?? "").trim() === "未分类") ?? null
        }),
        pt = nt(() => {
          var P;
          return (((P = u.value) == null ? void 0 : P.categories) ?? []).filter(D => String(D.label ?? "").trim() !== "未分类")
        }),
        ut = nt(() => {
          var P;
          return (((P = u.value) == null ? void 0 : P.suppliers) ?? []).reduce((D, T) => D + Number(T.amount ?? 0), 0)
        }),
        U = nt(() => {
          var P;
          return (((P = u.value) == null ? void 0 : P.cards) ?? []).filter(D => D.label !== "今日发货" && D.label !== "昨日发货")
        }),
        J = nt(() => {
          var $t;
          const P = (($t = u.value) == null ? void 0 : $t.cards) ?? [],
            D = P.find(X => X.label === "今日发货"),
            T = P.find(X => X.label === "昨日发货"),
            Z = [D ? {
              label: "今日",
              card: D
            } : null, T ? {
              label: "昨日",
              card: T
            } : null].filter(X => !!X);
          if (!Z.length) return null;
          const at = Z.map(X => X.card.qty).filter(X => X != null),
            ft = Z.map(X => X.card.amount).filter(X => X != null),
            xt = at.length ? at.reduce((X, it) => X + it, 0) : null,
            A = ft.length ? ft.reduce((X, it) => X + it, 0) : null,
            _t = Z.map(X => `${X.label} ${X.card.amount==null?"—":`${ot(X.card.amount)} 万元`} / ${j(X.card.qty)} 件`).join(" · ");
          return {
            qty: xt,
            amount: A,
            title: _t
          }
        });

      function ct(P, D) {
        if (!D) return 0;
        const T = Number(P ?? 0) * 100 / D;
        return Math.max(0, Math.min(100, T))
      }

      function ht() {
        var Z, at, ft, xt, A, _t, $t, X;
        const P = [
          ["进销存 · 当前已加载数据（非全部分页）"],
          ["货值单位见各表标题；—表示未匹配到唯一成本，不代表0。"]
        ];
        if (n.value === "overview" && u.value) {
          P.push(["经营概览：货值单位元"], ["指标", "数量（件）", "货值（元）", "业务日期 / 范围", "口径", "成本快照日期", "部分货值", "成本缺失或不唯一件数"]);
          for (const it of u.value.cards) P.push([it.label, it.qty ?? "—", it.amount ?? "—", R(it), it.note, it.costDate ?? "—", it.amountPartial ? "部分" : "", it.missingCostQty ?? 0])
        }
        const D = (ft = (at = (Z = E.value) == null ? void 0 : Z.querySelector(".inventory-rules")) == null ? void 0 : at.textContent) == null ? void 0 : ft.trim();
        D && P.push(["口径", D]);
        let T = 0;
        for (const it of ((xt = E.value) == null ? void 0 : xt.querySelectorAll("table")) ?? []) {
          if (!((A = it.tBodies[0]) != null && A.rows.length)) continue;
          const Lt = it.closest(".analysis") ?? it.closest("article") ?? it.closest("section"),
            Je = (($t = (_t = Lt == null ? void 0 : Lt.querySelector("h2, h3")) == null ? void 0 : _t.textContent) == null ? void 0 : $t.trim()) ?? "",
            Ze = ((X = Lt == null ? void 0 : Lt.querySelector("article[title]")) == null ? void 0 : X.getAttribute("title")) ?? "";
          P.push([], [Je, it.closest(".pivot-scroll") ? "单位：万元" : "金额/货值单位：元；数量单位：件"], [Ze]), P.push(...Cn(it)), T += 1
        }
        if (T === 0 && n.value !== "overview") {
          p.value = "当前没有已加载的数据可导出。";
          return
        }
        P.push([], ["明细款号筛选", c.value || "不限"]), wn(P, `进销存-${n.value}-当前已加载数据.csv`), p.value = "已导出当前已加载数据；明细仅包含各表当前页。"
      }
      return ue(() => {
        S(!1)
      }), We(() => {
        N == null || N.abort(), clearTimeout(o)
      }), (P, D) => {
        var T, Z, at, ft, xt;
        return C(), w("div", {
          ref_key: "root",
          ref: E,
          class: "shell"
        }, [s("header", Wr, [s("div", qr, [s("div", Hr, [It(Ha, {
          class: "mark"
        }), D[9] || (D[9] = s("h1", null, "进销存", -1))]), s("nav", Ur, [(C(), w(q, null, Y(e, A => s("button", {
          key: A.key,
          type: "button",
          "data-section": A.key,
          "aria-pressed": n.value === A.key,
          onClick: _t => B(A.key)
        }, G(A.label), 9, jr)), 64))]), D[10] || (D[10] = s("span", {
          class: "spacer"
        }, null, -1)), s("div", Mr, [_aiBtn(s, _aiHref("进销存 · " + ((F.find(A => A.key === L.value) || {}).label || "全部"), `请诊断当前进销存数据（模块：${(e.find(A=>A.key===n.value)||{}).label||"概览"}，仓别筛选：${(F.find(A=>A.key===L.value)||{}).label||"全部"}）：分析当前库存货值结构、近期进出仓变动、做货在途与待发积压风险，识别高风险滞销或断货款并给出补货/清仓建议。`), "AI 诊断库存"), s("button", {
          type: "button",
          class: "button primary",
          disabled: h.value,
          onClick: V
        }, G(h.value ? "刷新中…" : "刷新数据"), 9, Kr), s("button", {
          type: "button",
          class: "button",
          "aria-label": "导出当前已加载数据",
          onClick: ht
        }, " 导出 CSV ")])])]), s("main", Qr, [p.value ? (C(), w("p", Jr, G(p.value), 1)) : lt("", !0), n.value === "overview" ? (C(), w(q, {
          key: 1
        }, [s("div", Zr, [D[11] || (D[11] = s("span", {
          class: "hint"
        }, "仓别筛选", -1)), s("div", Xr, [(C(), w(q, null, Y(F, A => s("button", {
          key: A.key,
          type: "button",
          "aria-pressed": L.value === A.key,
          onClick: _t => I(A.key)
        }, G(A.label), 9, Yr)), 64))]), D[12] || (D[12] = s("span", {
          class: "hint"
        }, "自营/外店按虚拟分类规则全板块联动；样衣/辅料作用于库存货值与变动", -1))]), b.value && !u.value ? (C(), w("div", tl, [s("p", el, G(b.value), 1), s("button", {
          type: "button",
          class: "button primary",
          onClick: D[0] || (D[0] = A => S(!1))
        }, "重试")])) : (C(), w(q, {
          key: 1
        }, [b.value ? (C(), w("p", al, [vt(G(b.value) + " ", 1), s("button", {
          type: "button",
          class: "inline-retry",
          onClick: D[1] || (D[1] = A => S(!1))
        }, "重试")])) : lt("", !0), u.value ? (C(), w("section", {
          key: 1,
          class: yt(["kpis", {
            stale: h.value
          }]),
          "aria-label": "经营概览"
        }, [(C(!0), w(q, null, Y(U.value, A => (C(), w("article", {
          key: A.label,
          class: "kpi-card"
        }, [s("header", nl, [s("h3", null, G(A.label) + "货值", 1)]), s("p", rl, [A.amount == null ? (C(), w(q, {
          key: 0
        }, [vt("—")], 64)) : (C(), w(q, {
          key: 1
        }, [s("b", null, G(ot(A.amount)), 1), D[13] || (D[13] = s("small", {
          class: "kpi-unit"
        }, "万元", -1))], 64))]), s("p", ll, [s("span", null, G(j(A.qty)), 1), A.qty != null ? (C(), w("small", il, "件")) : lt("", !0)])]))), 128)), J.value ? (C(), w("article", {
          key: 0,
          class: "kpi-card kpi-card-ship",
          title: J.value.title
        }, [D[15] || (D[15] = s("header", {
          class: "kpi-head"
        }, [s("h3", null, "近两日发货货值")], -1)), s("p", sl, [J.value.amount == null ? (C(), w(q, {
          key: 0
        }, [vt("—")], 64)) : (C(), w(q, {
          key: 1
        }, [s("b", null, G(ot(J.value.amount)), 1), D[14] || (D[14] = s("small", {
          class: "kpi-unit"
        }, "万元", -1))], 64))]), s("p", ul, [s("span", null, G(j(J.value.qty)), 1), J.value.qty != null ? (C(), w("small", cl, "件")) : lt("", !0)])], 8, ol)) : lt("", !0), u.value.cards.length ? lt("", !0) : (C(), w("p", vl, "暂无可用快照"))], 2)) : (C(), w("div", dl))], 64)), It(Jt, {
          section: "movement",
          "warehouse-scope": L.value,
          "refresh-key": _.value
        }, null, 8, ["warehouse-scope", "refresh-key"]), It(Jt, {
          section: "sales",
          "refresh-key": _.value
        }, null, 8, ["refresh-key"]), s("details", pl, [D[21] || (D[21] = s("summary", null, "统计口径", -1)), s("div", hl, [s("ul", null, [(C(!0), w(q, null, Y(((T = u.value) == null ? void 0 : T.cards) ?? [], A => (C(), w("li", {
          key: A.label
        }, [s("strong", null, G(A.label), 1), vt(" · " + G(R(A)) + " · " + G(A.note) + " ", 1), A.costDate ? (C(), w(q, {
          key: 0
        }, [vt(" · 成本快照 " + G(A.costDate), 1)], 64)) : lt("", !0), A.amountPartial ? (C(), w(q, {
          key: 1
        }, [vt(" · " + G(O(A)), 1)], 64)) : lt("", !0)]))), 128)), D[16] || (D[16] = s("li", null, " 概览库存取台账最新一期期末库存，保留原报表成本规则；采购在途取最新库存快照。待发、销退在途统计全部当前匹配状态订单，不限支付日期；销退在途不含已退入仓的库存。今日、昨日发货按北京时间实际发货日分别统计。 ", -1)), D[17] || (D[17] = s("li", null, " 销售按支付日与当前订单状态统计；已发货包含发货后退款，不可相加。单次最多 93 天，周一开周。 ", -1)), D[18] || (D[18] = s("li", null, " 进销存日表最多 31 天；周、月读取周期汇总表，按周期结束日筛选，最新周期可能未完整。期初、期末取所选首末周期，不跨期累加；日变动＝总进货值＋带符号的总出货值。 ", -1)), D[19] || (D[19] = s("li", null, " 商品状态：其他为面料、包装辅料、虚拟分类含“辅料”或未匹配商品；可退为协议可退货类商品。未上新 1.0/2.0 为周期结束日未上新且周期内无/有采购进仓；已上新 2.0 为周/月周期内上新（日为上周上新），其余已上新为 1.0。 ", -1)), D[20] || (D[20] = s("li", null, " 成本缺失或不唯一时仅汇总已匹配部分；未匹配到唯一成本显示「—」，不作零。导出仅含当前已加载数据及各明细当前页。 ", -1))])])])], 64)) : n.value === "details" ? (C(), w(q, {
          key: 2
        }, [s("section", fl, [s("div", gl, [(C(), w(q, null, Y(t, A => s("button", {
          key: A.key,
          type: "button",
          "data-detail": A.key,
          "aria-pressed": i.value === A.key,
          onClick: _t => H(A.key)
        }, G(A.label), 9, ml)), 64))]), s("form", {
          class: "search-form",
          role: "search",
          onSubmit: Nt(k, ["prevent"])
        }, [D[22] || (D[22] = s("label", {
          for: "inventory-detail-style"
        }, "款号搜索", -1)), s("div", yl, [gt(s("input", {
          id: "inventory-detail-style",
          "onUpdate:modelValue": D[2] || (D[2] = A => v.value = A),
          type: "search",
          maxlength: "64",
          placeholder: i.value === "ledger" ? "输入款号（精确匹配）" : "输入款号（模糊匹配）"
        }, null, 8, bl), [
          [mt, v.value]
        ]), v.value ? (C(), w("button", {
          key: 0,
          type: "button",
          class: "clear-btn",
          "aria-label": "清空款号搜索",
          onClick: x
        }, " × ")) : lt("", !0)]), D[23] || (D[23] = s("button", {
          type: "submit",
          class: "button primary"
        }, "筛选", -1))], 32)]), i.value !== "ledger" ? (C(), qe(Jt, {
          key: 0,
          section: "business",
          detail: i.value,
          "style-filter": c.value,
          "refresh-key": _.value
        }, null, 8, ["detail", "style-filter", "refresh-key"])) : (C(), w("section", _l, [s("header", kl, [D[24] || (D[24] = s("h2", {
          id: "ledger-title"
        }, "进销存流水", -1)), (Z = u.value) != null && Z.date ? (C(), w("span", Sl, "业务日期 " + G(u.value.date), 1)) : lt("", !0)]), s("div", Cl, [s("form", {
          class: "ledger-filter",
          onSubmit: Nt(z, ["prevent"])
        }, [s("label", null, [D[25] || (D[25] = s("span", null, "业务日期", -1)), gt(s("input", {
          "onUpdate:modelValue": D[3] || (D[3] = A => m.value = A),
          type: "date",
          "aria-label": "业务日期"
        }, null, 512), [
          [mt, m.value]
        ])]), s("button", {
          type: "submit",
          class: "button primary",
          disabled: h.value
        }, "查询", 8, wl), s("button", {
          type: "button",
          class: "button quiet",
          onClick: Q
        }, "重置")], 32)]), h.value && !u.value ? (C(), w("div", Dl, "正在读取流水…")) : b.value && !u.value ? (C(), w("div", xl, [s("p", null, G(b.value), 1), s("button", {
          type: "button",
          class: "button primary",
          onClick: D[4] || (D[4] = A => S(!1))
        }, "重试")])) : u.value ? (C(), w(q, {
          key: 2
        }, [u.value.rows.length ? (C(), w("div", Ll, [s("table", Pl, [s("thead", null, [s("tr", null, [(C(), w(q, null, Y(a, A => s("th", {
          key: A
        }, G(A), 1)), 64))])]), s("tbody", null, [(C(!0), w(q, null, Y(u.value.rows, (A, _t) => (C(), w("tr", {
          key: _t
        }, [(C(), w(q, null, Y(a, ($t, X) => s("td", {
          key: X
        }, G(A[X] ?? "—"), 1)), 64))]))), 128))])])])) : (C(), w("p", $l, "没有匹配的流水")), s("footer", Tl, [s("span", Il, "第 " + G(f.value) + " 页", 1), s("div", Al, [s("button", {
          type: "button",
          class: "button",
          disabled: f.value === 1 || h.value,
          onClick: D[5] || (D[5] = A => rt(-1))
        }, " 上一页 ", 8, Fl), s("button", {
          type: "button",
          class: "button",
          disabled: !u.value.hasNext || h.value,
          onClick: D[6] || (D[6] = A => rt(1))
        }, " 下一页 ", 8, El)])])], 64)) : lt("", !0)]))], 64)) : (C(), w(q, {
          key: 3
        }, [s("section", Gl, [s("form", {
          class: "transit-form",
          onSubmit: Nt(W, ["prevent"])
        }, [s("label", null, [D[26] || (D[26] = s("span", null, "快照日期", -1)), gt(s("input", {
          "onUpdate:modelValue": D[7] || (D[7] = A => d.value = A),
          type: "date",
          "aria-label": "在途快照日期"
        }, null, 512), [
          [mt, d.value]
        ])]), s("button", {
          type: "submit",
          class: "button primary",
          disabled: h.value
        }, "查询", 8, Ol), s("button", {
          type: "button",
          class: "button quiet",
          onClick: K
        }, "重置")], 32), (at = u.value) != null && at.date ? (C(), w("span", Rl, "当前快照 " + G(u.value.date), 1)) : lt("", !0)]), h.value && !u.value ? (C(), w("div", Nl, "正在读取在途分析…")) : b.value && !u.value ? (C(), w("div", zl, [s("p", Bl, G(b.value), 1), s("button", {
          type: "button",
          class: "button primary",
          onClick: D[8] || (D[8] = A => S(!1))
        }, "重试")])) : u.value ? (C(), w("div", {
          key: 2,
          class: yt(["splits", {
            stale: h.value
          }])
        }, [s("article", Vl, [D[30] || (D[30] = s("header", {
          class: "panel-head"
        }, [s("h2", null, "品类在途分布"), s("span", {
          class: "hint"
        }, "已分类正货值品类")], -1)), et.value ? (C(), w("div", Wl, [D[27] || (D[27] = s("span", {
          class: "callout-badge"
        }, "未分类在途", -1)), s("span", ql, [s("strong", null, G(ot(et.value.amount)) + " 万元", 1), vt(" （" + G(j(et.value.qty)) + " 件，占全部 " + G(j(ct(et.value.amount, tt.value), 1)) + "%） ", 1)]), D[28] || (D[28] = s("span", {
          class: "callout-note"
        }, "已从饼图排除，完整数据见下方明细表", -1))])) : lt("", !0), s("div", Hl, [It(le, {
          kind: "pie",
          label: "label",
          fields: ["amount"],
          rows: pt.value,
          title: "已分类品类货值占比"
        }, null, 8, ["rows"])]), (ft = u.value.categories) != null && ft.length ? (C(), w("div", jl, [s("table", Ml, [D[29] || (D[29] = s("thead", null, [s("tr", null, [s("th", null, "品类名称"), s("th", null, "占比"), s("th", null, "件数"), s("th", null, "货值（元）")])], -1)), s("tbody", null, [(C(!0), w(q, null, Y(u.value.categories, A => (C(), w("tr", {
          key: String(A.label)
        }, [s("td", Kl, G(A.label), 1), s("td", null, [s("div", Ql, [s("span", Jl, [s("span", {
          class: "share-fill",
          style: we({
            width: `${ct(A.amount,tt.value)}%`
          })
        }, null, 4)]), s("span", Zl, G(j(ct(A.amount, tt.value), 1)) + "%", 1)])]), s("td", null, G(j(A.qty)), 1), s("td", null, G(j(A.amount, 2)), 1)]))), 128))])])])) : (C(), w("p", Ul, "该日无在途记录"))]), s("article", Xl, [D[32] || (D[32] = s("header", {
          class: "panel-head"
        }, [s("h2", null, "供应商 Top 25"), s("span", {
          class: "hint"
        }, "图表展示 Top 8 + 其余汇总")], -1)), s("div", Yl, [It(le, {
          kind: "pie",
          label: "label",
          fields: ["amount"],
          rows: u.value.suppliers ?? [],
          "max-slices": 8,
          "other-unit": "家",
          title: "前 25 名供应商内部占比"
        }, null, 8, ["rows"])]), (xt = u.value.suppliers) != null && xt.length ? (C(), w("div", ei, [s("table", ai, [D[31] || (D[31] = s("thead", null, [s("tr", null, [s("th", null, "供应商名称"), s("th", null, "Top 25 占比"), s("th", null, "件数"), s("th", null, "货值（元）")])], -1)), s("tbody", null, [(C(!0), w(q, null, Y(u.value.suppliers, A => (C(), w("tr", {
          key: String(A.label)
        }, [s("td", ni, G(A.label), 1), s("td", null, [s("div", ri, [s("span", li, [s("span", {
          class: "share-fill",
          style: we({
            width: `${ct(A.amount,ut.value)}%`
          })
        }, null, 4)]), s("span", ii, G(j(ct(A.amount, ut.value), 1)) + "%", 1)])]), s("td", null, G(j(A.qty)), 1), s("td", null, G(j(A.amount, 2)), 1)]))), 128))])])])) : (C(), w("p", ti, "该日无在途记录"))])], 2)) : lt("", !0)], 64))])], 512)
      }
    }
  }),
  ui = Ut(oi, [
    ["__scopeId", "data-v-a23a3eae"]
  ]);
export {
  ui as
  default
};