const __vite__mapDeps = (i, m = __vite__mapDeps, d = (m.f || (m.f = ["assets/ArtifactPreview-jUbxSmR4-pf15.js", "assets/index-DbioWDwp-pf15.js", "assets/skillLabels-BodClAdD-pf15.js", "assets/WorkbenchConsole-D0b9GqsR-pf15.js", "assets/console-B0vE6A1w-pf15.js", "assets/DesktopWorkspace-DIdtep-a-pf15.js"]))) => i.map(i => d[i]);
var vi = Object.defineProperty;
var pi = (e, t, l) => t in e ? vi(e, t, {
  enumerable: !0,
  configurable: !0,
  writable: !0,
  value: l
}) : e[t] = l;
var ke = (e, t, l) => pi(e, typeof t != "symbol" ? t + "" : t, l);
import {
  a as ps,
  d as it,
  w as Re,
  o as mt,
  b as k,
  c as _,
  e as f,
  t as I,
  f as Y,
  r as x,
  _ as at,
  F as fe,
  g as ze,
  h as J,
  i as _e,
  u as N,
  j as sl,
  k as il,
  n as Ue,
  l as he,
  m as yn,
  y as Fe,
  p as xn,
  q as $t,
  s as Oe,
  v as bn,
  x as ms,
  bh as mi,
  z as gi,
  A as ki,
  T as hn,
  B as bi,
  C as Ol,
  H as _i,
  D as vn,
  b7 as wi,
  E as yi,
  G as xi,
  I as Ri,
  J as Ci
} from "./index-DbioWDwp-pf15.js";
import {
  d as K,
  h as ie,
  s as pn,
  a as al,
  b as Xt,
  c as Di
} from "./skillLabels-BodClAdD-pf15.js";
const Ul = {};

function Ai(e) {
  let t = Ul[e];
  if (t) return t;
  t = Ul[e] = [];
  for (let l = 0; l < 128; l++) {
    const i = String.fromCharCode(l);
    t.push(i)
  }
  for (let l = 0; l < e.length; l++) {
    const i = e.charCodeAt(l);
    t[i] = "%" + ("0" + i.toString(16).toUpperCase()).slice(-2)
  }
  return t
}

function St(e, t) {
  typeof t != "string" && (t = St.defaultChars);
  const l = Ai(t);
  return e.replace(/(%[a-f0-9]{2})+/gi, function(i) {
    let s = "";
    for (let n = 0, o = i.length; n < o; n += 3) {
      const a = parseInt(i.slice(n + 1, n + 3), 16);
      if (a < 128) {
        s += l[a];
        continue
      }
      if ((a & 224) === 192 && n + 3 < o) {
        const r = parseInt(i.slice(n + 4, n + 6), 16);
        if ((r & 192) === 128) {
          const d = a << 6 & 1984 | r & 63;
          d < 128 ? s += "��" : s += String.fromCharCode(d), n += 3;
          continue
        }
      }
      if ((a & 240) === 224 && n + 6 < o) {
        const r = parseInt(i.slice(n + 4, n + 6), 16),
          d = parseInt(i.slice(n + 7, n + 9), 16);
        if ((r & 192) === 128 && (d & 192) === 128) {
          const p = a << 12 & 61440 | r << 6 & 4032 | d & 63;
          p < 2048 || p >= 55296 && p <= 57343 ? s += "���" : s += String.fromCharCode(p), n += 6;
          continue
        }
      }
      if ((a & 248) === 240 && n + 9 < o) {
        const r = parseInt(i.slice(n + 4, n + 6), 16),
          d = parseInt(i.slice(n + 7, n + 9), 16),
          p = parseInt(i.slice(n + 10, n + 12), 16);
        if ((r & 192) === 128 && (d & 192) === 128 && (p & 192) === 128) {
          let v = a << 18 & 1835008 | r << 12 & 258048 | d << 6 & 4032 | p & 63;
          v < 65536 || v > 1114111 ? s += "����" : (v -= 65536, s += String.fromCharCode(55296 + (v >> 10), 56320 + (v & 1023))), n += 9;
          continue
        }
      }
      s += "�"
    }
    return s
  })
}
St.defaultChars = ";/?:@&=+$,#";
St.componentChars = "";
const Wl = {};

function Ei(e) {
  let t = Wl[e];
  if (t) return t;
  t = Wl[e] = [];
  for (let l = 0; l < 128; l++) {
    const i = String.fromCharCode(l);
    /^[0-9a-z]$/i.test(i) ? t.push(i) : t.push("%" + ("0" + l.toString(16).toUpperCase()).slice(-2))
  }
  for (let l = 0; l < e.length; l++) t[e.charCodeAt(l)] = e[l];
  return t
}

function Ye(e, t, l) {
  typeof t != "string" && (l = t, t = Ye.defaultChars), typeof l > "u" && (l = !0);
  const i = Ei(t);
  let s = "";
  for (let n = 0, o = e.length; n < o; n++) {
    const a = e.charCodeAt(n);
    if (l && a === 37 && n + 2 < o && /^[0-9a-f]{2}$/i.test(e.slice(n + 1, n + 3))) {
      s += e.slice(n, n + 3), n += 2;
      continue
    }
    if (a < 128) {
      s += i[a];
      continue
    }
    if (a >= 55296 && a <= 57343) {
      if (a >= 55296 && a <= 56319 && n + 1 < o) {
        const r = e.charCodeAt(n + 1);
        if (r >= 56320 && r <= 57343) {
          s += encodeURIComponent(e[n] + e[n + 1]), n++;
          continue
        }
      }
      s += "%EF%BF%BD";
      continue
    }
    s += encodeURIComponent(e[n])
  }
  return s
}
Ye.defaultChars = ";/?:@&=+$,-_.!~*'()#";
Ye.componentChars = "-_.!~*'()";

function ol(e) {
  let t = "";
  return t += e.protocol || "", t += e.slashes ? "//" : "", t += e.auth ? e.auth + "@" : "", e.hostname && e.hostname.indexOf(":") !== -1 ? t += "[" + e.hostname + "]" : t += e.hostname || "", t += e.port ? ":" + e.port : "", t += e.pathname || "", t += e.search || "", t += e.hash || "", t
}

function Rn() {
  this.protocol = null, this.slashes = null, this.auth = null, this.port = null, this.hostname = null, this.hash = null, this.search = null, this.pathname = null
}
const Fi = /^([a-z0-9.+-]+:)/i,
  Bi = /:[0-9]*$/,
  $i = /^(\/\/?(?!\/)[^\?\s]*)(\?[^\s]*)?$/,
  Si = ["<", ">", '"', "`", " ", "\r", `
`, "	"],
  Ti = ["{", "}", "|", "\\", "^", "`"].concat(Si),
  Mi = ["'"].concat(Ti),
  Zl = ["%", "/", "?", ";", "#"].concat(Mi),
  Hl = ["/", "?", "#"],
  Ii = 255,
  Xl = /^[+a-z0-9A-Z_-]{0,63}$/,
  zi = /^([+a-z0-9A-Z_-]{0,63})(.*)$/,
  Kl = {
    javascript: !0,
    "javascript:": !0
  },
  Vl = {
    http: !0,
    https: !0,
    ftp: !0,
    gopher: !0,
    file: !0,
    "http:": !0,
    "https:": !0,
    "ftp:": !0,
    "gopher:": !0,
    "file:": !0
  };

function rl(e, t) {
  if (e && e instanceof Rn) return e;
  const l = new Rn;
  return l.parse(e, t), l
}
Rn.prototype.parse = function(e, t) {
  let l, i, s, n = e;
  if (n = n.trim(), !t && e.split("#").length === 1) {
    const d = $i.exec(n);
    if (d) return this.pathname = d[1], d[2] && (this.search = d[2]), this
  }
  let o = Fi.exec(n);
  if (o && (o = o[0], l = o.toLowerCase(), this.protocol = o, n = n.substr(o.length)), (t || o || n.match(/^\/\/[^@\/]+@[^@\/]+/)) && (s = n.substr(0, 2) === "//", s && !(o && Kl[o]) && (n = n.substr(2), this.slashes = !0)), !Kl[o] && (s || o && !Vl[o])) {
    let d = -1;
    for (let h = 0; h < Hl.length; h++) i = n.indexOf(Hl[h]), i !== -1 && (d === -1 || i < d) && (d = i);
    let p, v;
    d === -1 ? v = n.lastIndexOf("@") : v = n.lastIndexOf("@", d), v !== -1 && (p = n.slice(0, v), n = n.slice(v + 1), this.auth = p), d = -1;
    for (let h = 0; h < Zl.length; h++) i = n.indexOf(Zl[h]), i !== -1 && (d === -1 || i < d) && (d = i);
    d === -1 && (d = n.length), n[d - 1] === ":" && d--;
    const y = n.slice(0, d);
    n = n.slice(d), this.parseHost(y), this.hostname = this.hostname || "";
    const g = this.hostname[0] === "[" && this.hostname[this.hostname.length - 1] === "]";
    if (!g) {
      const h = this.hostname.split(/\./);
      for (let $ = 0, R = h.length; $ < R; $++) {
        const z = h[$];
        if (z && !z.match(Xl)) {
          let T = "";
          for (let B = 0, D = z.length; B < D; B++) z.charCodeAt(B) > 127 ? T += "x" : T += z[B];
          if (!T.match(Xl)) {
            const B = h.slice(0, $),
              D = h.slice($ + 1),
              A = z.match(zi);
            A && (B.push(A[1]), D.unshift(A[2])), D.length && (n = D.join(".") + n), this.hostname = B.join(".");
            break
          }
        }
      }
    }
    this.hostname.length > Ii && (this.hostname = ""), g && (this.hostname = this.hostname.substr(1, this.hostname.length - 2))
  }
  const a = n.indexOf("#");
  a !== -1 && (this.hash = n.substr(a), n = n.slice(0, a));
  const r = n.indexOf("?");
  return r !== -1 && (this.search = n.substr(r), n = n.slice(0, r)), n && (this.pathname = n), Vl[l] && this.hostname && !this.pathname && (this.pathname = ""), this
};
Rn.prototype.parseHost = function(e) {
  let t = Bi.exec(e);
  t && (t = t[0], t !== ":" && (this.port = t.substr(1)), e = e.substr(0, e.length - t.length)), e && (this.hostname = e)
};
const ji = Object.freeze(Object.defineProperty({
    __proto__: null,
    decode: St,
    encode: Ye,
    format: ol,
    parse: rl
  }, Symbol.toStringTag, {
    value: "Module"
  })),
  gs = /[\0-\uD7FF\uE000-\uFFFF]|[\uD800-\uDBFF][\uDC00-\uDFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF]/,
  ks = /[\0-\x1F\x7F-\x9F]/,
  Ji = /[\xAD\u0600-\u0605\u061C\u06DD\u070F\u0890\u0891\u08E2\u180E\u200B-\u200F\u202A-\u202E\u2060-\u2064\u2066-\u206F\uFEFF\uFFF9-\uFFFB]|\uD804[\uDCBD\uDCCD]|\uD80D[\uDC30-\uDC3F]|\uD82F[\uDCA0-\uDCA3]|\uD834[\uDD73-\uDD7A]|\uDB40[\uDC01\uDC20-\uDC7F]/,
  dl = /[!-#%-\*,-\/:;\?@\[-\]_\{\}\xA1\xA7\xAB\xB6\xB7\xBB\xBF\u037E\u0387\u055A-\u055F\u0589\u058A\u05BE\u05C0\u05C3\u05C6\u05F3\u05F4\u0609\u060A\u060C\u060D\u061B\u061D-\u061F\u066A-\u066D\u06D4\u0700-\u070D\u07F7-\u07F9\u0830-\u083E\u085E\u0964\u0965\u0970\u09FD\u0A76\u0AF0\u0C77\u0C84\u0DF4\u0E4F\u0E5A\u0E5B\u0F04-\u0F12\u0F14\u0F3A-\u0F3D\u0F85\u0FD0-\u0FD4\u0FD9\u0FDA\u104A-\u104F\u10FB\u1360-\u1368\u1400\u166E\u169B\u169C\u16EB-\u16ED\u1735\u1736\u17D4-\u17D6\u17D8-\u17DA\u1800-\u180A\u1944\u1945\u1A1E\u1A1F\u1AA0-\u1AA6\u1AA8-\u1AAD\u1B4E\u1B4F\u1B5A-\u1B60\u1B7D-\u1B7F\u1BFC-\u1BFF\u1C3B-\u1C3F\u1C7E\u1C7F\u1CC0-\u1CC7\u1CD3\u2010-\u2027\u2030-\u2043\u2045-\u2051\u2053-\u205E\u207D\u207E\u208D\u208E\u2308-\u230B\u2329\u232A\u2768-\u2775\u27C5\u27C6\u27E6-\u27EF\u2983-\u2998\u29D8-\u29DB\u29FC\u29FD\u2CF9-\u2CFC\u2CFE\u2CFF\u2D70\u2E00-\u2E2E\u2E30-\u2E4F\u2E52-\u2E5D\u3001-\u3003\u3008-\u3011\u3014-\u301F\u3030\u303D\u30A0\u30FB\uA4FE\uA4FF\uA60D-\uA60F\uA673\uA67E\uA6F2-\uA6F7\uA874-\uA877\uA8CE\uA8CF\uA8F8-\uA8FA\uA8FC\uA92E\uA92F\uA95F\uA9C1-\uA9CD\uA9DE\uA9DF\uAA5C-\uAA5F\uAADE\uAADF\uAAF0\uAAF1\uABEB\uFD3E\uFD3F\uFE10-\uFE19\uFE30-\uFE52\uFE54-\uFE61\uFE63\uFE68\uFE6A\uFE6B\uFF01-\uFF03\uFF05-\uFF0A\uFF0C-\uFF0F\uFF1A\uFF1B\uFF1F\uFF20\uFF3B-\uFF3D\uFF3F\uFF5B\uFF5D\uFF5F-\uFF65]|\uD800[\uDD00-\uDD02\uDF9F\uDFD0]|\uD801\uDD6F|\uD802[\uDC57\uDD1F\uDD3F\uDE50-\uDE58\uDE7F\uDEF0-\uDEF6\uDF39-\uDF3F\uDF99-\uDF9C]|\uD803[\uDD6E\uDEAD\uDED0\uDF55-\uDF59\uDF86-\uDF89]|\uD804[\uDC47-\uDC4D\uDCBB\uDCBC\uDCBE-\uDCC1\uDD40-\uDD43\uDD74\uDD75\uDDC5-\uDDC8\uDDCD\uDDDB\uDDDD-\uDDDF\uDE38-\uDE3D\uDEA9\uDFD4\uDFD5\uDFD7\uDFD8]|\uD805[\uDC4B-\uDC4F\uDC5A\uDC5B\uDC5D\uDCC6\uDDC1-\uDDD7\uDE41-\uDE43\uDE60-\uDE6C\uDEB9\uDF3C-\uDF3E]|\uD806[\uDC3B\uDD44-\uDD46\uDDE2\uDE3F-\uDE46\uDE9A-\uDE9C\uDE9E-\uDEA2\uDF00-\uDF09\uDFE1]|\uD807[\uDC41-\uDC45\uDC70\uDC71\uDEF7\uDEF8\uDF43-\uDF4F\uDFFF]|\uD809[\uDC70-\uDC74]|\uD80B[\uDFF1\uDFF2]|\uD81A[\uDE6E\uDE6F\uDEF5\uDF37-\uDF3B\uDF44]|\uD81B[\uDD6D-\uDD6F\uDE97-\uDE9A\uDFE2]|\uD82F\uDC9F|\uD836[\uDE87-\uDE8B]|\uD839\uDDFF|\uD83A[\uDD5E\uDD5F]/,
  bs = /[\$\+<->\^`\|~\xA2-\xA6\xA8\xA9\xAC\xAE-\xB1\xB4\xB8\xD7\xF7\u02C2-\u02C5\u02D2-\u02DF\u02E5-\u02EB\u02ED\u02EF-\u02FF\u0375\u0384\u0385\u03F6\u0482\u058D-\u058F\u0606-\u0608\u060B\u060E\u060F\u06DE\u06E9\u06FD\u06FE\u07F6\u07FE\u07FF\u0888\u09F2\u09F3\u09FA\u09FB\u0AF1\u0B70\u0BF3-\u0BFA\u0C7F\u0D4F\u0D79\u0E3F\u0F01-\u0F03\u0F13\u0F15-\u0F17\u0F1A-\u0F1F\u0F34\u0F36\u0F38\u0FBE-\u0FC5\u0FC7-\u0FCC\u0FCE\u0FCF\u0FD5-\u0FD8\u109E\u109F\u1390-\u1399\u166D\u17DB\u1940\u19DE-\u19FF\u1B61-\u1B6A\u1B74-\u1B7C\u1FBD\u1FBF-\u1FC1\u1FCD-\u1FCF\u1FDD-\u1FDF\u1FED-\u1FEF\u1FFD\u1FFE\u2044\u2052\u207A-\u207C\u208A-\u208C\u20A0-\u20C1\u2100\u2101\u2103-\u2106\u2108\u2109\u2114\u2116-\u2118\u211E-\u2123\u2125\u2127\u2129\u212E\u213A\u213B\u2140-\u2144\u214A-\u214D\u214F\u218A\u218B\u2190-\u2307\u230C-\u2328\u232B-\u2429\u2440-\u244A\u249C-\u24E9\u2500-\u2767\u2794-\u27C4\u27C7-\u27E5\u27F0-\u2982\u2999-\u29D7\u29DC-\u29FB\u29FE-\u2B73\u2B76-\u2BFF\u2CE5-\u2CEA\u2E50\u2E51\u2E80-\u2E99\u2E9B-\u2EF3\u2F00-\u2FD5\u2FF0-\u2FFF\u3004\u3012\u3013\u3020\u3036\u3037\u303E\u303F\u309B\u309C\u3190\u3191\u3196-\u319F\u31C0-\u31E5\u31EF\u3200-\u321E\u322A-\u3247\u3250\u3260-\u327F\u328A-\u32B0\u32C0-\u33FF\u4DC0-\u4DFF\uA490-\uA4C6\uA700-\uA716\uA720\uA721\uA789\uA78A\uA828-\uA82B\uA836-\uA839\uAA77-\uAA79\uAB5B\uAB6A\uAB6B\uFB29\uFBB2-\uFBD2\uFD40-\uFD4F\uFD90\uFD91\uFDC8-\uFDCF\uFDFC-\uFDFF\uFE62\uFE64-\uFE66\uFE69\uFF04\uFF0B\uFF1C-\uFF1E\uFF3E\uFF40\uFF5C\uFF5E\uFFE0-\uFFE6\uFFE8-\uFFEE\uFFFC\uFFFD]|\uD800[\uDD37-\uDD3F\uDD79-\uDD89\uDD8C-\uDD8E\uDD90-\uDD9C\uDDA0\uDDD0-\uDDFC]|\uD802[\uDC77\uDC78\uDEC8]|\uD803[\uDD8E\uDD8F\uDED1-\uDED8]|\uD805\uDF3F|\uD807[\uDFD5-\uDFF1]|\uD81A[\uDF3C-\uDF3F\uDF45]|\uD82F\uDC9C|\uD833[\uDC00-\uDCEF\uDCFA-\uDCFC\uDD00-\uDEB3\uDEBA-\uDED0\uDEE0-\uDEF0\uDF50-\uDFC3]|\uD834[\uDC00-\uDCF5\uDD00-\uDD26\uDD29-\uDD64\uDD6A-\uDD6C\uDD83\uDD84\uDD8C-\uDDA9\uDDAE-\uDDEA\uDE00-\uDE41\uDE45\uDF00-\uDF56]|\uD835[\uDEC1\uDEDB\uDEFB\uDF15\uDF35\uDF4F\uDF6F\uDF89\uDFA9\uDFC3]|\uD836[\uDC00-\uDDFF\uDE37-\uDE3A\uDE6D-\uDE74\uDE76-\uDE83\uDE85\uDE86]|\uD838[\uDD4F\uDEFF]|\uD83B[\uDCAC\uDCB0\uDD2E\uDEF0\uDEF1]|\uD83C[\uDC00-\uDC2B\uDC30-\uDC93\uDCA0-\uDCAE\uDCB1-\uDCBF\uDCC1-\uDCCF\uDCD1-\uDCF5\uDD0D-\uDDAD\uDDE6-\uDE02\uDE10-\uDE3B\uDE40-\uDE48\uDE50\uDE51\uDE60-\uDE65\uDF00-\uDFFF]|\uD83D[\uDC00-\uDED8\uDEDC-\uDEEC\uDEF0-\uDEFC\uDF00-\uDFD9\uDFE0-\uDFEB\uDFF0]|\uD83E[\uDC00-\uDC0B\uDC10-\uDC47\uDC50-\uDC59\uDC60-\uDC87\uDC90-\uDCAD\uDCB0-\uDCBB\uDCC0\uDCC1\uDCD0-\uDCD8\uDD00-\uDE57\uDE60-\uDE6D\uDE70-\uDE7C\uDE80-\uDE8A\uDE8E-\uDEC6\uDEC8\uDECD-\uDEDC\uDEDF-\uDEEA\uDEEF-\uDEF8\uDF00-\uDF92\uDF94-\uDFEF\uDFFA]/,
  _s = /[ \xA0\u1680\u2000-\u200A\u2028\u2029\u202F\u205F\u3000]/,
  Li = Object.freeze(Object.defineProperty({
    __proto__: null,
    Any: gs,
    Cc: ks,
    Cf: Ji,
    P: dl,
    S: bs,
    Z: _s
  }, Symbol.toStringTag, {
    value: "Module"
  })),
  Pi = [8364, 0, 8218, 402, 8222, 8230, 8224, 8225, 710, 8240, 352, 8249, 338, 0, 381, 0, 0, 8216, 8217, 8220, 8221, 8226, 8211, 8212, 732, 8482, 353, 8250, 339, 0, 382, 376];

function qi(e) {
  return e === 0 || e >= 55296 && e <= 57343 || e > 1114111
}

function Ni(e) {
  return qi(e) ? 65533 : e >= 128 && e <= 159 && Pi[e - 128] || e
}

function Oi(e) {
  return e - 1 >>> 0 < 127 || e - 160 >>> 0 < 55136 ? String.fromCharCode(e) : String.fromCodePoint(Ni(e))
}
const Le = (() => {
  const e = new Uint8Array(127);
  let t = 0;
  for (let l = 33; l <= 126; l++) l !== 34 && l !== 36 && l !== 92 && (e[l] = t++);
  return e
})();

function Ui(e, t, l, i, s, n) {
  const a = e.length,
    r = n * 90;
  let d = 0;
  const p = () => {
      const X = Le[e.charCodeAt(d++)];
      return X < n ? X : X * 91 - r + Le[e.charCodeAt(d++)]
    },
    v = l - i,
    y = l + s,
    g = new Int32Array(y);
  g.fill(-1, i, n), g.fill(-1, n + v, y);
  const h = new Int32Array(y),
    $ = new Int32Array(y);

  function R(X, oe) {
    let ne = 0,
      ee = oe;
    const te = oe + X;
    for (; ee < te;) {
      const se = Le[e.charCodeAt(d++)];
      if (se < 89) ne += se, g[ee++] = ne;
      else if (se === 89) {
        let F = Le[e.charCodeAt(d++)] + 2;
        for (; F--;) g[ee++] = ++ne
      } else {
        const F = Le[e.charCodeAt(d++)];
        ne += 89 + (F < 90 ? F * 91 + Le[e.charCodeAt(d++)] : Le[e.charCodeAt(d++)] * 8281 + Le[e.charCodeAt(d++)] * 91 + Le[e.charCodeAt(d++)]), g[ee++] = ne
      }
    }
  }
  R(i, 0), R(v, n);
  const z = new Int32Array(s * 2);
  let T = 0,
    B = 0;

  function D(X, oe) {
    for (let ne = 0; ne < X; ne++) {
      const ee = oe + ne,
        te = p(),
        se = p();
      z[B * 2] = te, z[B * 2 + 1] = se, B += 1, h[ee] = T;
      const F = (g[te] < 0 ? $[te] : 1) + (g[se] < 0 ? $[se] : 1);
      $[ee] = F, T += F
    }
  }
  D(s - n + i, n + v), D(n - i, i);
  const A = new Uint16Array(T);
  let M = 0;
  for (let X = 0; X < B; X++)
    for (let oe = 0; oe < 2; oe++) {
      const ne = z[X * 2 + oe],
        ee = g[ne];
      if (ee < 0) {
        let te = h[ne];
        const se = te + $[ne];
        for (; te < se;) A[M++] = A[te++]
      } else A[M++] = ee
    }
  const Z = new Uint16Array(t);
  let H = 0;
  for (; d < a;) {
    let X = Le[e.charCodeAt(d++)];
    X >= n && (X = X * 91 - r + Le[e.charCodeAt(d++)]);
    const oe = g[X];
    if (oe < 0) {
      let ne = h[X];
      const ee = ne + $[X];
      for (; ne < ee;) Z[H++] = A[ne++]
    } else Z[H++] = oe
  }
  return Z
}
const Wi = Ui("!}.&u%}'&}*'~!6*)%&,~!J~!J~%L~y<~!R,~~%Lu~~#GD~~#|)1#%}^%}2%+#.##%##%}&%##%'#%##&%#%#'%#&#%#&#'#%%#&#%##%#)%''%&%#%#'%#%%#%%}%%%#%#&(23#%%#&-%0%('1#(##%#'##+%'*.:1}#%#6-+(%'%%#%%%}#L'2351&('%}&/N'(0(/*-%(%%}#'+&T%7.2}#&%&#%#36/5##%&%%#&#%%#))2%%##%&&'0~!#*+&'%1~!%).'3q?&%'1~!.##%6(~!+%%%(Gw'rT~!E#<nA%#jZ~!H%(~!42##~!*31&~!G%U~#)5~#`3~!J~!Z~%]~%Y~%C~!q~!u~#kz~%#~!6'~!D~!U~!?~#T~!c%~!G#'~%7|~!G~!J~!G&~#pb~(Df}#%}*&}#%##%##%##&#-}&'#'&%#.++}%mI,#,@&(}*%}*'%&##&#%##%}&0}#.},U},%}+%}&%}#%##&}B%(}(%}+%)})%##%#&}&%##%&}<%}>%#%&}*%}(%}9%}/%})%}*%}*%}?&}&%}3%}&*#%})%#%#)}#&#-#+*%E%%'%'#%}#*V##&##I}#&&##%&%#&&Qf%%))w/0+&%#(#.%-''''++++7}>%4'',##1,#%#&%##&#'##&#*#9)%&%}#*}%,#+P(%A&%#'&##wSD',9E00#y#@}(+}&%&>~!#~!X}#*}(&&}(&}(,%}%&#+&}#&}I%#%}%)#(},'%#*}4%%#%}(''}#/##(##),%-##%%)#&}(.}&%#&}%%}*&#%},&&}&%}#%*'#%})%}D&}&%}-&}6&#&}-,%}#%})-(~+`~,=?~I9'9%~!,#%})%})%}@%}?%}(~!?~#<~#pP~#BG~#=1#%K+~#?#~%;)~#A~#mF1~#A'~'X%'~#lR~#N~'N~#r~#m#-~#i'?%#'%~#B%##%,%#~#_%#0%~#]732~,w~2+#:&#%&'0%&>%}#>##F+)#%&&#(+_}4&}-%}(&}@&}O7Fdf0@+/v4}&WU##&/0#&'('B#%}.%}'+#%}#%%&#&%#%##+#&#)#6#'#.},%}c%},%#%##%&#&%#&~#>'*-.%##%##%}#%%}%'~#)D1}#%*&~#_%%'(~#S2%'.}#~#=##*'*-%}&'%'##&&~'E%.#&~#M4}%%##&'%#~#O1##%&#'+~#<B%##%%'%+~#;#@%}#&%#&&%#(~#H1}'%'##&&~#?A}&'~#D#%32}'&&&&~#[}'(#%}'~#;C})&}%%#%~#=&%,3}%'(#%%~#^'#&&)#%'~#Y%-~#d-%'~#^%%&#&&&}#~#b~2t*&'~&(~&@~0%~e~3}%*''0})&}+~!9##-}#%-hD*)1fC#%/&/fB#40~!+#)*4~!+~!K'&:~!/*7~!.#~!H~!L':~%x&~!H#~!*~%1~!I#~!+A~#p'~!F~~#-#~,,(~.Z~!V~%;'B'mq-W~!N~%I%#&&#&}#%},%%}'%}+X#%}#&}(%}'%}<%}#%}%%'}'%}:~![)9@~%>~#UA%-%##&~!C%~!-.9:~!1~!-^2/:a~!y,D*J#-5)/4~%23,~#G~!L1~!0X3`~!2+~!!0-~&E~!W~!o,>Y&]~%cZx_&~#O*9#A#'#+I'%#)~!0B*-5A+-((F&*M#)(-7-5+'-3a5Vi~!Y~!?+[)%3),ERHm~!+:D,VG.+)?fB%%*(%)'(#&80%1'8`K8?`+'Z#&O&'H5#*9)A%%5&3))0%39+.*7#()&&*=4@**L)<'_&*+..;(#*+)./&0#3)%')-8(4ixD(&.}%,('aI:,)%,k2231T)I'#/-W7,/'Q#.'Y24+h')37</31&83##&0#),H(?'&?/1##%#&&#%''-%&&&#(&''&#.-'%#%%(,')*'&#&#'##%(%(#%('#&##%%%%('%#%#%%#%#&%##h>w+v<ayvyvcg.uuhKr}g/v|g>u9i[~>g5uI~=RvdwEg;v/g;uk!!TTSx]@RT!U!#!@VBRUU!'UTe-d0c`e&gSdicedFcrdTaqb.kYcAohdYd@a3e+d}dMdtd.aJ#bqcK`dle/e.e'dwdPdodddjbEb}ogd^ofdpduc6j?l%d{drdqc)d7bacOdQ%T#Y)X.sR[yH>6Vyv3[xwLu>vo'!*.[yBacahoj>6Rew3[xqdZa#!a&#^(X-[yG>6Vyu3[xvg3sEr|g.u/Ri9db0T#^(Xa)!-[y;>6Vylg4wKs{JwNZt3@3r=c4Z([xlg;wKt!cpq's@v7A'*a(a+!-a#[y<3Dt?3Dt'>6Vym3[xmg9rxsNJwLZt4~?r?db1T#`-!(Xa,!0[yS>6Vz%NuQs.g4wKtnJwNZtS@3r>c4Z([y%g;wKtrdga8!a(!#&T*Y-Xa#!a0<or[yc3Dtq>6Vz43[y3JwNZtf@3s!Ju}!%Dti:pm3c_%X#tjB5pkd6q!r]u?voC'*-a.a2!0a&a+[yI3DtI3Ds~3DtH>6Vyw3[xx;:s#~<5pKJwNZtE@3r~d`a)!a2T#a.(!+U.X1[yT3Dt`3Dtv>6Vz&3[y&g9rxwzcxstPu.<rAJwLZtT~?r@dZa%!a.&^*Za(/Reu[ya>6Vz23[y1g3sEr}wkg{NuQRg{ci(U#5@b`~,cg#U(2WnH5wugcRh7dX#T(Y,a'Ta!!a,[yZ<]mj>6Vz,3[y+Pv#5ReZKu+=,%!H}7ABwkaS?Rh:BcW(X#<]mrj:ubv/ARekdg%!(!a.*Ta(Y.X1!#sP>Rl*Dt6[y>>6Vyo3Wf*jOvuumvuRgRJuq*!:9<B@bX~3jVv&v@s@5Re[d/rQt{uAvo&a&a*)a2!,0Wf!3Dt0=Bs'>6Re}3[xy~<5s%JwJZt1~Gs)c;&!#2sJkNuXvzq7rxu,Re8dka4!a8(aEZ+a@Y.X1Xa)[yd=Bs(3DtP>6Vz53[y4cX#X&Re:avRe9~<5s&JwJZtQ~Gs*i^rzvdRg+Jv{%!2sbB@bX}kdga,!Za?&^*T1/!a'Dt+[y6>6Vyf3Wf%g/u;s4hGu6?Rh-JvZ,!c%#&RoX54Rivj7uyvf8RgTKvZB%*!2sGh<vu5Rgq<=C::9bb~#dZ#T&Ta6Y.X*Dt>[y93Wf)coZ(T,6VyifluvRgC@95@B@bX~/hFu34cC#T,k/unq8w8Q5RkUklwQuzunq8w8Q5Rk8d/rJu?v8w9)-&!a0a;a&aIWejg3sEr/h1s<DtDJvyZqY5aws3Jvy!&Wei~Hr1:au5@Bag>23E~5c:Z&bX};kKv?w&unuVu5Rjc;>bs)#~@:Rh.=ay<a]C;b`}Vd6s/t{uAvoaxa()!a,a7%-a#a2Dt,[yF2Wo[>6Vyt3[xuNuPRi&NuPwpi#RoWh?vf8Ri%Jv]!%Ri:KvxD!.'2WeAjZu`q9rxu,Re7woeAg-unLq(qA_/*2Wg_g3u5q^9:4E}/jTrxrzv=Wkkd~0UX#^^Xa-a1a5T&a=U1a'*aEa]!a*aPaA-adok[y54Rn>;:p3~Dp5g9rpsFNvZqjg3uJp4~<5p0Pw;5qlJwNZt*@3p1Pw:5p/Ou!5p2JvG'!6Vye=<qnJvh_[xhg3v,Rh3kOwOw-sDuev/Re^dha[a%!%!a+#Ta7)-5TaCaO!aka!a)sf[yb2>Rl!9ARiq5E}Qg=ucRkBE|oJrJ_@Wk~@Wk{JrJ_@Wk|@WkyJrJ_@Wk}@WkzJvO_[y2g-vMRmiKuYC!)&>Ri;>Ri<@3RkNc](X#@9Rk=g5vuRmhKvDB!+'=]meg3u4Rmgd)#Y'Vz3CARmfd`a+!%T'!+#Ta1Ta6TaM-sTDt9[yA9sYd'%Y#s[[xpj:ueunaXRgEjRq,v-vuqdd2'`#6Rev<32@5>:2<E}5xIo9a*X#Y(;5RePJvD_g>vyRgNj8w)v8<wggs:RgXiZt|vjx,hSq3ah!-(~@:Ro/Ou!5RhWj^v(pyw8unRhUdx-UY#^Ua.a3a70!)%UX1TaDa)'omRiRRhE[y:3Dsz=Br,>6Vyj3[xkg6ruwjcqsrPw;5r*Ku]D'Zt-@3r(~?r.i[vwv]dU1a--U#`a4(g/vsRhPOu!5RhLj:rmu9Wo!~@:wdh@g/vsRiTjXuvvNr}:RhBj^v(pyw8unRn]dz1UYa'a+^Y(!aETZalaRY.Ta?a4[yDJw1!#qLsW>6Vyrfzq-pLflpwRe|Js>%!Dt@3Dt&Jvy_[xs~HrnjMuwpsw'RecKu+D#'!t<~Grl~?rjg5u-x,gwp{ah!-(~@:Rg~Ou!5Rh'jXuvvNr}:Rh#cW#X/c;&!#2sLi[v7u7RgpJv)(!iLrxu,Re6j7v@s@5Se[e7d`aW!Za(a`T.a#!a3!&aDa-!9)Dt_=6s+3[x~~DR|h~DS6avhGun5RkZj3w)v-]mkKunB!&*]kb97R|i<ARk<c:Z(6Vy}Juh'!wziMRoS:F|vkLuauJv5vtvQRh1d='T+Y#VyO~DR|jcF#T'7R|g97R|kJv3'!ay<Rj,Jvh&!:ReXcsa6*a+#a#_aIRf9aLRf?c,Z&Rf5Rf7c.Z&Rf;Rf>cQ#%T'p-Rf8Rf=ct#%'(*!,p,Rf4p+Rf6Rf:Rf<d~'Ua%U*^UYa(!a,-!#a4YaTalaEX0a8a<Weo3Dt/3Dsx=Br93Wen~Dr;~<5p<JwNZt2@3p=Pw:5p;Ou!5r3c7&!#:p>3Ds}KvGB)_6Vyk2sM=<r7x'eovA(!hFu1ARf}cV#X&@r5j6rvwQa^Rf3c=Za'wkghJv__g;unRggA53B9=b^}%j6uduo5Jq;!(hIv%2Re`Ou4ARe_e%a#^^^Xa&!a*a2!&a6YaP!*ad!#a:aE/5Rn?[y@>6Vyp;:pE~DrY~<5pBJwNZt8@3pCh=rt3rWPw:5pAJup_[xoNuPpF9c!#'45pD5ARn)d8#X'X*3@rU72s]h>v<<sSjJpqvewOJq/(!hNw'5ReBk0s2u3w/w'5ReE5@Jq.!a+JQ!&WeU23d(#Y&RjG5]jBk!u7w&u0udARjEe#+^^^Ub#!a2/a`Z(agT1!a-a;|@TaG!aS[yV=Re~fow'RguNuPRe?bz#'>RoUWeL>:Cbb|?JwPZtVg6ruRmzJvD'!6Vz(g/vmRh~Jvy_[y(g9voRgyx*cy(#2>Ri2B9b]~9kIw9u7rluJu3Rg]dI#a%UY'@=p%CAx.gQZ&RhwwygtRm{x5g_Z'+ABqR9Woa=Bp&dV#^*Xa'!&@o{g4v]Rk;Jv{!%Rk[wkkiA5RkiwwfUB=x,fUuqC&*!>RfTg8v0RfV~ARfSd;rJsAuAv9wR'ae+/aO!a@aza/a#[yQ@Wg!2Wemg3sEr0JvB_g>uvReWg2v+Re=KupB_+[y!2AbY~-~Hr2AJwD!(h<~El>h<~El?Kun@+_:9b`}Kg-v/Ri3g;vtwyk_9]k_d=&T#*U.6qh@Ab`|K9:H|CJv[!&3Dtex'fDwC%!Rf[9WlMd[(^X,!a%Z06Vz!@WgBg=v~Rgvg,QRe@awd,#Y+jTv|Q~EfWj]uNr|~FRfXdy#Y&^Ua%!aO.!(a)Ua;=!a@aKap!a-,a!Ta]a[rSa]p?[y82sK=Bq~;:p:~<5p8Pw:5p7d'#Y'Wf(;RnRi[u4w&RgJJvG'!6Vyh=<r#ijuuv/sIKuYD'ZtG@3p9~Gr&d2#`(g<vtRgFj`u5w&rqpxRf2CJuY!+:wfnTOu!5Rg}jNs1ucv&RfwJvA!&3@q|BDcC#T,k/unq8w8Q5RkTklwQuzunq8w8Q5Rk9dga#!a'!a=#a0!:+Tb*b@aO.a4!aba8aFJv^}?!VyR~Dr<g;u%Rn.~<5p[x'e`wNZtR@3p]Pw:5pZhNvjBp.woe_g5u-r4JwF!%DtO3:ooc7&!#:p^3DtpLuGw(!+%)Dtk6Vz#2sd=<r8d'#Y([y#<x3gJt`w@!)%}MRiowzikRij=]ilxAf3,U(#B2Rf#g0v-Rm[ck{`U#]giKv3>)!&6Ri154s,KuGB_%@r68r:dJ|t`#X(9<E|u2@H|rx3gJu?w'!+'1Nu7Reg4=H~+9<wxgY95Rm]xLggZ-`(X}U2:Ri4h<uOawRmsJv__5@bb{jbV~3dka#a'a]!,#a+U=a>b6a3b%!/aKa/)!arwve^VyJ;:pR~DpTg3uJpS~<5pOPw;5qmPw:5pNOu!5pQJvG'!6Vyx=<qoJvA!{~Jup!%@qk7Rn/KvyD!}''[xz;>wkh'?Rh,x8gyt`w5D!&),(SgyccRgztJ@3pPB5p#d'(Y#<]mmifubw&RgoJvE&!82s^JvF&!8Rf,ADb]~;x=h'rNu]vK!,%'*0RnORh)4Rh*AqQg-vaRnNg;wHwkh'ba~4cE#Ta*x3gctyw@'!+%RnFRnD<4Rn@hFvK5RnCxWg[#`&a0Ua()`1Rm75Rg[c]%X#qi8Rg^NvdRj>BwzgZauwji7Rm6A4wgg]d1#&(*,.0a#Rm;Rm<Rm=Rm>Rm?Rm@RmARmBe%#^^^Xaea?aC/b+(,!a+a#!a/!>a&Ta<aKbD!2wphBRnk[yPw}hE|.=Br-3Dtm>6Vy~g6urRf.x,hPrNav!%'RnqRo%Ro#Nu;q[Pw;5r+JwNZtM@3r)d'#Y'Weh;xChL#`&RnmRnoKu}>%(!Rne~Bs-;2wjcussJv+'!aYSO}6@B<5?ba~8LrNvj!.%*ROwungw~ng~:9;Ri^>wtnig;wHRnixDh@|(UZ.x1h@|)!#:2<H|*xHn]#-UX'3Ro)z=iT}6ARns=Bwsn_wpnaRncw]aR(#UXa&Ua*a/=]iPd'#Y&Ro'WnXf{QRm2hNvj]nZd`'T~&1`{|`#9b]{}c:'!#Wl{>@=be}]?cl{{U#:5Abb}Jds#^YaF!a*b4a#a3aPa>&Tb!bH!*a_!Eau?/a&RjY<]gj>6Vz*;:pe~DrZg,QRj1JwNZtX@wihspcJvZ&!VyX9WmOJu|!|N2WmHJvh&!]ht~Bpbcn&T(!#RmQ<s7Nu;padH#X'`+WmJ@>RmKCARhnKup=!)&Wf+:RhqNuPpf9c!#'45pd5AwghpARn(Ls@w!%,)!RmP@Wfe<E|IJva!&WmNg8vsRmLd`*.`#Y'Xa!axRn*]hrA8Rhug5s@rXg8u!RmMd8#X'X*3@rV72smdI*#UY&RmICARho~GsgxVgd)Ta'U-Y&Xa!T#RnEWnA@Wffg1uDRi0hFvK5RnBxGnG&#`%owp)@wsf+bX}Ze-*1!a*^^^Ua|!#a.aq&Ya2!a>.a6!a:aO`aJDtL[y`@Wg#>6Vz12@wzoYRoZNuPRi!NuPRhzg=ucRi,@=b`{Yg=ucRi-ACJvB!&Sh[ebSh]ebi`wUuFRm4Jw2_[y0JvB!.<Ju(!&SoG}6Shd}6<Ju(!&SoH}6She}6Kur@._g5vHRieJvx!{L2G{Kx6gd'T#?Rh82Wi5cZ#X(g1w)Rm5dW-Y(Ta#!a)!#aYa=wnfE=su2>>bU{0j9udv:<svj8uQv-7RgHdE%#^'sq9sp=>Bb_{TJv`!&g/r|snj6v(us5d,#Y(56H}[978H}]Jw5!&g1rushJvB!+j;v{u5?zDhd}6}bj;v{u5?zDhe}6}ce*#`(^^^a[aea!=!a6a*aoXb1a.!aAbL!b>,b'aL!aV@Wf|2Wlg3[y/JwNZt^@3piPw:5pgJunZou3@rsJva&!Vy_g<v~Rm#JvG'!6Vz0=<r{Ju{%!:pj@WfsiXuJu3Rm:JvZ&!WfA~Bph@c4Z&Dtwax5rubx(#:awRk1@d,#Y&RfjRfid1#,Y(@Wfp2Wlrg5s@ryKu[@!,'=]ig9wlk?Rk>g5u-rqJvy'!@9RkQcH(T#=>Ri~@<wkj(Wj(KuZB*!&<7rw@9RkRcH(T#=>Ri}@<wkj)Wj)dg(Ta2Xa9X#`-!a*CARhg@@=I}d9x;c~#X%so=<sj>2@@=aybb}XjWv0Q~EfEj3vLv;<d,#Y(56H}`978H}_dgaPaFa'a/!#a3Y0a_a;a|!1(a7-[yE3[xt;:pJNvZrrg3uJrvJwNZt=@3pIh=rt3rxPw:5pGOu!5rpJvG'!6Vys=<rz@c4Z&Dt(ax5rtJvZ!&~BpH@wsfNg-vaRlNci*U#=<wei<F}a5@Jq.!a*JQ!%@qZ23d(#Y&RjH5]jCk!u7w&u0udARjFd/prq=tyvpaEa(a:.!a1aZ(@@=I}:9wpd%=<sX55w_h}@@=I{t=ay<aU@@=I}T=ay<2@@=I})?C9:9au@9Cb]}DP~=x-fAZ(2Wl1=ay<aU@@=I}>5@d##Y+jTv|vV~EfFj]uNpn~FRfGdgaK!Z2&!a8a-Tb({E!acTbM*!a(DtY[yYd'%Y#sl[y*hHvh>Re5x2c{Z}.j4uCvcawRiMd+#X+_x&d!},<5RkX;2Hzw@x,gavfB-!{CcF&T#Roe;RodwWbBg5urRgaKvHC*_6Vz+<4opieuew&Rmq@d]&Y)X,T#X0Rh}<BqP=4qS9:ReMg/ujReNJw0!/<Jui%!bd{kawwnemRelAxUa?a3#*.&UX(Ya+a/RhvRnQ<o}9Wmtd-#Y&RgSRmw9;Rmxay=Rmyg-vaRmuxEhSrNu,v-voC!%(aR.a(a7+1Ro1>Ro5CE{A9b]{@;5x#eO{:g;urRi+KrNA!%(Ro3>Ro79;Ri_Ku@>{;&!x%gX|{KunA_+g5QRj/g3u5Rj#g>uERj%wio/xRhS&!,!#^1U}wba{8>>@=be}qC@:D5ba{7Ku+A&!}x?ba}t>>@=be}se(aA^^^Uat!b0#{pa+awUazbGa#aLb9bgaWac'a5TbS=Br!d1#`%scp_Jvl!#rT>Re0JvX&!VyN=H{Fcm#U&:pY=ReaJv2&!]h0=]nUJvG'!6Vy|=<r%JrM_=]h2@Wlud'#)U'Wf'b]{i=]h/Jvh!&~BpWg=v]RnMx+ny#'Nu;pVwjnu=]nwxJnx,T#`&Reqwjnt=]nvieu9vrRjLLuYwP(#+!th@wih5pX~Gr'g5v/Rh4KunA'!-CARnP@wwiN:Rm_9x'cvw>!|l=<saKvAA!0&3@q}>w^e1bp#&Re2Re3BDx7gH#T|f5H|eKuZ>!%(:qNAH{]Jv6!+3B2B9=b^{X<5<B92:E{ZLvhwA(a;a%!igQuyRmad+#Y}m@3Rh5d8#X'X*:AqUAHzmaxwbh<aXRnVcF}RT#Nw&cj#U(BWnug/vsRntdka)(a3+.Zb7aYYan1!bVa@Xa}[y^@b[{G=H{+hFu73Rj&Pv#5ReQcK%T#sig1v{Rj'Ku+D#'!t]~Grm~?rkKuMB!01d5#`'Vy.ta3Dtu~Hroc8#'{^45s85AwZbP&!#Rn!wghxWn#KvEA!)&2RlA2RlBx:h|#(T,=]j09Wobz>x]z/@awRoTd+#Y(az]hFhCrm4d,#Y+jTv|Q~EfMj]uNr|~FRfOdCa!Xa9_X#@<plJvf!%b`{(9;Rgwc;.!#2x7cw#T|UDb]|T5Ju={(!=@E{&Jv)&!Ab`{'awJvf!~*>>@=be{#KuY>!+&4Ezyi[ugv&RjIdea+T)#UXa&T-T&a!Rh9auRmW=]kLg5vuRn+g3u4Rn-Ow6ARn,hHus5xNk?#UX(U~)/g8v0RkD~AwkkF?Ri.OuNBwkkA?Ri/d|a2`a*^UYa.!aBTZaTa'Xa;!(!2!-a#b2[yC>6Vyq3[xr2Wi?g1rusVh%s?DtF~<5rbJs;%!DtBfswKtCj[uvuSsEu3RgVx3o:u+wN'*Zt;@3rd~Grh~?rfg8w)Lq)qE&-a%!>bI|`jWv0vV~EfCjTv|vV~Ef@j]uNpn~FRfBcK#T']gWNu7x,k7q4ai(0!hHv8<RhmkMu9vrsBuev/RhlCJvB!,g<v{wchh~@:Rhji[vrv{wchi~@:RhkdS&a5UY#Ta!RgPwwiI5BwciI~@:Rh`x'iJvj'!5]iJPu8Bwch]~@:Rhach)U#h3rp]gLh@t|Ax,hTq3ah!-(~@:Ro0Ou!5RhXj^v(pyw8unRhVd|)`,^UYas!a?/a2Z'a^Ta{Tb7Ta(a#!a,Wf&9sZ3DtAadamov=Bqt3[xig8vsRm~>waiL2b`{QJv*_Ouv2qgj<v]v2BqfdR'X*X#Y-@3qr~Gqv~?p6hHv-]glPup5Lq+q?_%*b_{qF{n9b^{rOu4ARhpKvCD!+&~Bqp:5Dbb}nwoiKl&unuTuBv]v+ueunaXRf0=Jvh!0nKufu8v1w&w7q%w&uHrz:Rgnj5w,uxDJq/(!hNw'5ReCk0s2u3w/w'5ReFd>Za&!*UaA=<wkgsRnSJv^!%Refifw3vyRgOKu_B'!,<]gkiiu:w&Rh<=C@a^<B57@2F{[<B5@aW:=3away9A5aW=<B=C@a^<B57@2F{Ie-#`(^^^bCara.b8aza6!/bZ,!adTbnTbOb+aFaS!aAT9@Wf~2Wli3Dtl2@d,#Y&RfnRfmJwJZtN~GqyJva&!VyMg<v~Rm%iXuJu3Rm9Jv[_=]ih9wlkDRkCd1#`(@Wg>2Wls3cH#T(@<Rj*=>Ri|b~'#23s9h<~El.d'#Y&Dtxi^rzvdRl#d*#U%(o|B2s`hJwSaxRmDKv4B&!1:Rmdd5#`'Vx}to~Hq{x'f1v3(!BA5ba|bJv_&!Wfug1v]ReIdO+U/Y#&G}-8wze=Rh{g1v]ReHg/uQRf/by#)ibQwERl/cH#T(@<Rj+=>Ri{cNu+vlax-!(#a0qa9<Rii2;;bU{H;x<i=&X#Rk`<4wwi=C9H~8xAI(Y#<azRi@45wXI<B9;5bb~7dL(X#Xa(+!aL6Vy{g5QqOau:5au2@ay547EzbxOcU(UX-T#Ta#:Cbb|A?wjh/b_|SOw6ARgtihr}u7Rhy<d1#T)X1@@=I|~=ay<2@@=aybb}Sj3vLv;<d,#Y(56H}A978H}@dGpvs@uAu`vcw9*!aFa+ai%(b!aXa8.a?a[ozWey=sU2@G}Nch&U#Rf_WexKu+D#'!t:~Gr`~?r^j]uNr|~FRg*j^psurwJt|RmcKv)@&!)7Rkv~Br[@wxfO:Rl3co#U'6Rezj_q#vIuavjRltwzeyh@vr5JqD0!>aY?C9:9au@9Cb]}9cl#U*5;5<H||jbuus1ucv&Rfvg1v~d/pppzqFr^a--a~!aMat1(hFv;Wiz@@=Izoj5uuv-7Rix~Cw`fk2WlVcZ#X,k)u3vWs@u2]ktg;wEx'fBq(_2Wg/jTv|vV~EfoJv]!15x'hzqG!(P~EfU~CRl_j6v(us5x4i-#T(2WmZ?C2F|d>Kq<aj1!*jTqIsBv=Wl`~Cw`fi2WlWj`v0u*~>RlR=c>Z,k#u3vWs@u2]kr<c1Z+jTqIsBv=Wla~Cw`fm2WlXdmb3!a{(arZa`bkTa%TbQTa-a9+c'!aM!/[yL=Bqug.w'RifhFvyDRj.g>vgwyk^9]k^Jv3_@WfbAARkhJw2_[x|JvB_wkoIRoKwkoJRoLd'(Y#<]gm=<9<H|yd'%_X#skDtb3awwqkgNulRkgdB#^',9:p'hJwSaxRmEBwVb8@4=H|qLu+w50&!)@3qs~?pU>Awwn;;Rn=c:Z'ARn<=<qwKvC@!/&~BqqJv6!&]eVb^z^xRge'/a%+^`#Sge}6<4Rn3=]n0Pw2>Rn8Jw0!&>Rn:>Rn6cY#a7+!a&=<wkaNw~h3z_c5Z{=wjh#=]nLKv^D!&)Vyz=bW|swYb<WetcG#T(2wxa@qVx@gD#Y&b^|V5JwG&!5bb|pg/w&RgD@x=kHs=uAvn!a%%/'+RmSRh694Ro`g-vaRmRhHv-]mlxCcS#`&ba~.5cD#Ta)P~=d,#Y(56H{>978H{Dd_#{2^Y%_+qbbb{6g3sERhsbU{?dfa.,`a(Xa<!aiX#(55RiG54RiHcI#T'WiU3RiVNvdwtfcRlKNvdd,#Y&RlHRlExQgf.1*^T'X#Sgf}6Wn4=]hfPrk>Rn7Jw0!&>Rn5>Rn9Lunw?&a2!,5<oq@@wqfdRlJj5Q~=d,#Y(~ARfcOuN]fdDKw;ay(}i!547E}j?cI#T(@5bV}iCbV}hdv(^^Tb?a40,b##Tbo!a*bR!a<b|a/!aKai!aU[yK=]o^g:v>ReGJwPZtK<7Rh+h<~El,Pv#5ReR@awwxjCg,ulRjDJv6&!]j!z?aQeeg>w=Sh<eeJw;!&axEzOg,Qosc!#*:wkeJ]eJ>x'h-u(!%Ro.w~h.zPdNZ(X,Ya![x{;9ReY;wkgxRiF:x?ap#Y&RmUg<s2Rkod]+UY0TZ'!a&A9sw<=bczLNvuw{gqzNhJwSaxRmCKuLay!#&s_Rf-55b^{uJvZa!!c%#(55Ri654wmiu5RiuawLu,vp!+}^%b_}Y9;wkgxba}o>A9:=b^}zKuh=a''!3awRk3c*'!#aHRk6c+Z&Rk5Rk4Jv)&!awRjSawd9*`#0?C2@EzMj8u<uJ5RmbjQrquJu3x,k>uq@_+=ayb^|W~ARkEOuN]k@7dhzV^X/X&a-#zRzSb`zXcJzTT#2WkVKvDBzW!%FzY9;5bbzWjQrquJu3Jw3%!b`zU=ayb^zQd:#X(T-a!6Vyywxh}=b]{Jg=u1RiAdGp~qHtzv!w(wA+a+a;<!aJaYai'anasb(=azRmV:Cbb{MLq2vb!%')RjuRjrRjtRjqx3jnqCw3!%')Rk(Rk+Rk&Rk)Lq2vb!%')Rj{RjxRjzRjwLq2vb!%')RjsRjpRjfRjex3jcqCw3!%')Rk'Rk*RjkRjl9<CbbzfOu4ARhxLq2vb!%')RjyRjvRjhRjgx=joq*uKvb!%')+-Rk.Rk%Rj~Rk-Rk#Rj}x=jdq*uKvb!%')+-Rk,Rk!Rj|RjmRjjRjidAq&qKs@uAv8Aa.'*-a@a&0!aM@a5[y73Dsy3Ds|3Dt):wxgI2sHJwJZt.~Gqxwsf0ikrzt}Rl0Jvy_[xj~HqzKv_A|D!&WfP8axRoVcf,U#k(v]v+ueunaXRf1Ju}'!g8u#Ri=jQw!sCunLprq>!,')~<5qeGzq9F{W=c##%s5au:5aU3CBE|;d4#X(D!a&6Vygx(b;#(=]ed?C2F{N<capoq2r[a&!aPa9,'Pw;5s:@@=I|,55w_h|@@=IzcP~=x'fCqB_2Wl2>aU@@=I|1OuNBc1Z+jTqIsBv=Wlc~Cw`fl2WlZ~AcTa%!Z+jTqIsBv=Wlb~Cw`fh2WlYk+uNqJsBv=WlSg,u3dca3#UXaMYa)TaB-=cM|7T#<bI}l5@B932:aV2G{BOuNBJq:|M!5Ezt=<B=C@a^<B57@2F{v>cB{/T#=ay<bI{3Jv6!a.6BKq0ah&+!5E}HP~Ef{978BaU@@=Iza<7d#.Y#978BaU@@=IzH~AJq0!(@@=IzG978BaU@@=IzFe,aU*Y&^^^bvJb,b:bFad!a,c2Ta>aL.bo6!a#CbTa'T#Re{2Wlh2@G{yg6t~Ro_NvdRfticuRQRllJv3&!x&c|zs@Jw3!%RflwpfkRlpKuL;%(!Re<@G|C2GzdhIvuBwgjAg-u0RjAKQB%!(GzZ@G|5NuuRl7d='T+Y#Vy[g<v~Rm!==G|>JvA!)@wma=]m1ifuaw&RmnLs@vT'!|/+[y,g:v>ReTJw1!#qX=x!eC{bLu+wT&)ZtZauq_~Graci&U#F|89:r_Lupvq!.)&2RlG8RfaC=x!eF{_h?rpWlmd&'!#X|&]k::xJey#`'T|+<E|&2@H|%dE#(^,g;u.RiEg6vjRiC9xCkA{O|zY#g=ucRmXKs0@!&*@G|m@awRknJuh!,3d(}gY}eJvj!%Rm):Jw3!%Rm+Rm-Ls0w(&!a(a#@b[|6cZ#X'7RkxWgAOu4ARn'dH'U#Y*Vz-Wm'CARm}d]*#a%^a*T'aK!a<9bV{PC=p*Jw4!&SgxcbB5r]idw(wBRmF7xFkt#&`(Rm/Rm8E|!JuY_9:Rl5=wrgr2:bbxd@xXfB(a*#T+!.X0X1Ta/a'T&RlDRfL>RlyARl9b[z[>RfZ:RlL:RfRwlg/ARl;9;RlxKv,A/!%7s69<74=BA5ba{-8Bde#`a<XaKYa1,a'P~=wxfB2bZ}}?C972@@=I}r8@55B9;5bb}G978B2@@=aybb}3j3vLv;<Jw3&!>Rfk=ayb^}4~Ad1#`*@@=aybb{w2@>==<bbz]dx+UY#^UaF!a9!bB'Ya1.!ajXa#%olRhD[y=3Dt#Ov5BrHKuMB%!(Rf^Wep~HrJwkiQjKr|~FRg)Ku+D#'!t5~GrF~?rDdV)UY,Z/_7RkuG{<~BrBg,rlsO:235B@bX}|d?a1!#`(6Vyn5@d##Y+jTv|vV~EfIj]uNpn~FRfH7Lq2vb1!a9-978BaU@@=Iz9978BbU}#~AJq0!(@@=Iz8978BaU@@=Iz7~AJQ|}!978BbU}!JvkaK!AdUa21-U#`a+(g/vsRn~Ou!5RPj:rmu9WhOjXuvvNr}:RhAj^v(pyw8unRn[kPr}p|u7vwv]RiSBd;pppzq@qHQa?(b.!a.a`@.|xa(hFv;Wiyj5uuv-7Riw~Cw`fg2WlU978BbU|wOuNBJqG!(P~EfD~CRlQcZ#X,k)u3vWs@u2]ksg;wEx'f@q1_2Wg.j]uNpn~FRfqJv]!15x'h{qG!(@@=IzK~CRl^j6v(us5x4i,#T(2WmY?C2F{1>Kq<aj1!*jTqIsBv=Wld~Cw`fj2Wl[j`v0u*~>RlT=c>Z,k#u3vWs@u2]kq<c1Z+jTqIsBv=Wle~Cw`fn2Wl]dn1#c(a(b^a2!b/bAT(bj!aDa7bu,a_a{c0!2T0g:v>ReD2@G{42@G{5~DpM~<5rc=Bx6i>{RT#RnI@zCx]y]z:2Jv[!zr5Awyk]9]k]dD(Y+X#6Vz.g=wKtgwhaCwgmTWj2Lu,w%_+/[y-B;b^xeg3u3Rj-2@bX{*KrJ<!+'@Wg(g?QRlC@Jv`!%b[zIwsfII}8JQ_@w|kW|=Jv(%!AqcOuNBJvEzh!bYzjLs@wP#(0!oy@>RkdJwMZtc3Dtd@BcG#T'9bWxg2@2Fznd*#Y+;2x'c}w<zizixNgwa#Z'U+!/!a'!a+w~g~z6wcn{Rn}wcnzRn|5Rh%=]nJg5vuRmvNvdRlvcprJu}w*az*a#!%.a.'Bot9qT]kj@Wg'ay2Gzv@Jv`!%b[zEwsfHI}1;ck#Ux`<Cbbx_Lu+w!a&0*!wko*wwo,So,}6Juqxf!E}PigQuyRm`d3(`#8>Rn%:A5B;bZ~%KvhCa!a2!x>k7#Uxb@b{#xaRk7Jw0!)>wwhlShl}6>wwhmShm}6CJvB!.x'hhvj{!!5Bwkhhbaz}x'hivjz~!5Bwkhibaz|xEhTrNu,v-vpD!a%&/)a3a.,%Ro2t[CE{)@3re9b]{%wjo09:rgc:Z&Ro6=<riifuaw&RmoKrNA!%(Ro4>Ro89;Ri`dSaL'UYzxZb)7Rka3xRhT&!,!#^1U}vbaz{>>@=be}yC@:D5bazzKu+A&!}{?ba}y>>@=be}wxBh[t`u~vJvr!%a!a()a,a0a4RoC=]o;Ju(!%RoGRhdwjh`=]oAg>w#Ro?g5vuRo=NvdRl|Ku]C.!&;RoEJvB!%RoORoMBx'h[v+_?w~h`}~5?w~hd~!xKh]oiptu-utv.vp!#%&a30a@a'a+(a/aOp(o~p!RoDJu(!%RoHRhewjha=]oBNvdRl}g>w#Ro@g5vuRo>c[#X']o<CauRoRAd-#Y':RkpauRoQKu]C.!&;RoFJvB!%RoNRoPBx'h]v+_?w~ha}t5?w~he}ue!/UbhYacXaW^Tc&a;b:a-c/#b&aja1(!cL+!bKbt!bmcRc9aIc?8[yW3Dtt94Rg`Jv}!&SiRMzBhEebShEMNuPRe>x7gL#TzuwjirRipc<Z&>on;>z=h-MSh.Mwqczx'a7vj&!>Re4@=ResJt__NuPRi*NuPRi)j]uNr|~FRfzKrJ>_+@Wfy@Wf]2WocKrJ<!+'@Wg%g/QRl@@Jv`!&awRl<wsfFIzgLu(w*!.*&ShBMwvhIRhI9;RhNx1hK'!#Sn]Mx1hK~0!#:2<H~7cNu+w7D*'1ZtW>Rn1~?rOc:Z&Rn2=<rQ<7wjh&=BSnLMc]#X(6Vz)w[b=a!U#9wzgMc3#&(RgMRitRis<x,gKt`ax!&+SioM=BSilMc3#&(RgKRinRimKurB,!&SiQMzBhDebShDM6BJQ!(P~Efx978B2@@=I}WLrJw!!,a*&@G}O@9wkibRid@@x'fKwC!&SlDMSfLMjUv~Q~EfKKv3@a+!(hFv-]mpx/hYZ(C5RiWz<o/MwkhY?So/M@x,gbvfB*&!SgEM:SoeeehFu3:Rgbda(,^TZa)X/7Sg[eb:2RgI~BrMC@wgkc:wwkcRerx3h(uUvK!&*,SnOM4Sh*MArRg;wHRh(x=h;rJvPwI!a4',a'0@Wg&=BSh/Mg>w=Rh=g3w*wwgGRgGcW(X#;Sg}M2Gzk@Jv`!&awRl=wsfGIz`dKZ*T'Y-:RhR7RhQg5u-p`j6v(us5d,#Y+~Awkia?RicOuNBwkibba}Ld6p~tyu_vbAa'a+!a/'a3aEa8a!>Sh,ebJv{!&Sh@ebSaReb9;SgwebNuPRi(NvdRl)NuPRi'hHu^<Rm^Jvv_@Wl(g;u1Si/ebKu'B&!*Sh?eb@Wl'z@aPeb95Si.ebcpputyvjB)!,&a+0a%ShAMWeK@G}C@WfJ9;RhMwvhH9w{ia}ix,hJvRA1(!zAn[MRhHx1hJ~*!#hFv(BSn[MBJQ!(@@=I~'978B2@@=I}2db.Ua<'X}+T#a0XaG2G}E;wkg|wuh!Rh!x,hZu,@)!&So0MVy)C5RiXACJvB!&5RiY5RiZg8w)cG}*T#2@bU}=KsA>(!a.3wkhZba~(x,h^u(A!&(SoCMRhb5Bz=h[eb?w~hb~6x,h_u(A!&(SoDMRhc5Bz=h]eb?w~hc~6e)aA1T#T,^^^c-bMb&blcPaP(a/!0!bA=b5c@a(!bfbrc#2afwmhARnjwchORnp2Wlf3DtsNvdRl-2@wpa<]m0bx(#:awRk2@Jw3!%RfhwpfgRlnKQB%!(G{V@G|'NuuRl6d='T+Y#VyUg<v~Rl~==G|<Jv+'!aYShC}6@B<5?ba~8@Jw3'!g2QRljhLrpWlOd+#Y'g.w'rIg>w*wgj@g-u0Rj@Lu+wT&)ZtUauq]~GrGci&U#F|39:rELrNvj!.%*RhCwunfw~nf~:9;Ri]>wtnhg;wHRnhx3hDs@v~!/+'@Wfr@9RkSNu&Rlo=@<5GzoKs0@_+@Wl+@awRkmJuh!-3d(}pY#qWJvj!%Rm(:Jw3!%Rm,Rm*de&!1U-U#`)Re;@G|.@9Ri82@wjfvRlq=@<5GzpLvOvr!).&2RlF8Rf`C=x!eE{.Jw3_g2QRlkhLrpWlPde(!#U{s,UXa*Ta'[y'g:v>ReS;x0PZ&RnlRnn~HrKJw1}f!=x!eB|2w]aP(#Xa&a*Ta.Ua2a7=]iOd'#Y&Ro&WnWg;u.RiDg6vjRiBNvdRlzhNvj]nYJuW_2Wm3x)kFze{9d])!a.!,Y01!#&aC!a3RndC=ox~BrC@2b^{pg,rlse7x'ksuq!%Rm.E{xidw(wBRmGx9o+)X#wwo-So-}69:Rl4@xSf@a#XZ'X)X,Ta(/ARl8b[xc>RfY:RlI:RfQwlg.ARl:9;Rlwdn'#^XafaQa1X1TaHTa)@b[{zcZ#X'7RkwWg@Ou4ARn&x)kG#{,g7u/RkGdH'U#Y*Vz'Wm&CARm|bx#(A]gUbUzJj9Q~=d,#Y(56H}l978H{U7d,0#U*2>ABb_xZ978BbU{e~AJQ{g!978BbU{hxMh?ad{oUYZ.x1h?{l!#:2<H{mx3n[t{vl!,&a%3Ro(z=iS}6ARnr=Bwsn^wvn`Rnbd`*T}B0!#^X'BG{c9b]{a>>@=be}F?JvS!&BG{d7BG}(Bde#`a1X,Ya@!a'P~=wxf@2bZ}I56B2@@=aybb}08@55B9;5bb}<j3vLv;<Jw3&!>Rfg=ayb^}&OuNBKuLA!)a!P~=x#fD{f2@>==<bbzl?C972@@=Ix^d6rSu,v7w*C(0a)a6#B+a%!sQ[y?3Dt%3[xn~<5rLOu!5p@Ku+D#'!t7~GrP~?rNKvlaya7'!h+v-5qMg=t|cd,U#5AAaa5Abb{S@52B5@a[@52B5Gx[iXueu;d<#`a(!/549C;ag>23ExY5@Dah89b^~689Jv)!~2b[~1Lv'w(%*!a#bX|aPrmawRe]keu7uhv-q6rxu,q`xTo]/a5aU!bNaDXbi!b-!ao!b<bwA!#5@B932:aV2G|:d-)Y#hJrL>RhG<7@C5<H|_=Cau:5aj5@B932:bJ|ng>vIbs)#?C2F|9jPv0w.vISh-MKvUaz(.!9ABbb|[5;5<H|Eg>unwfh;9:4E|YjQsBt|vjx'hYq3!(?C2F|J:2<BaY?C2F|GOu!5x,g|p{ah!-(?C2F|c9:4E|OjXuvvNr}:Rh&i[w*t|cd+U#jJvsu)vsSn~Mkfrmu9p}u7vwv]So!McW#Xa!ax5@A5aY:5;5<H|>kJv~vYrquJu3x4ib#T)2@SmZM?C2F|Bj:rmu9@xPhI(a*a#U#`a3-5Abb|L~@:RhK9:4E|0@52B5G|#C::aY?C2F|-:2<BaY?C2F|.5Jvk!a)javYrquJu3x4ia#T)2@SmYM?C2F|HAxPhH(!a#U#`a*-5Abb|4~@:RhJ9:4E|R@52B5G|F:2<BaY?C2F|Sc^#Xa2j=Qq5CJvB!-g<v{z;hhM?C2F|Zi[vrv{z;hiM?C2F|XKsA>!a)-g<v{z;h[eb?C2F|]i[vrv{z;h]eb?C2F|^iZu.vix,hZq3ah!.(?C2F|QOu!5ShXM:2<BaY?C2F|P", 13494, 2713, 49, 25, 61);
var be;
(function(e) {
  e[e.VALUE_LENGTH = 49152] = "VALUE_LENGTH", e[e.FLAG13 = 8192] = "FLAG13", e[e.BRANCH_LENGTH = 8064] = "BRANCH_LENGTH", e[e.JUMP_TABLE = 127] = "JUMP_TABLE", e[e.VALUE_MASK = 8191] = "VALUE_MASK"
})(be || (be = {}));
var Te;
(function(e) {
  e[e.AMP = 38] = "AMP", e[e.NUM = 35] = "NUM", e[e.SEMI = 59] = "SEMI", e[e.EQUALS = 61] = "EQUALS", e[e.ZERO = 48] = "ZERO", e[e.NINE = 57] = "NINE", e[e.LOWER_A = 97] = "LOWER_A", e[e.LOWER_X = 120] = "LOWER_X"
})(Te || (Te = {}));
const Cn = 32,
  ws = 21,
  Zi = 2097151,
  ul = 2047;
let ys = 0;

function Hi(e) {
  const t = e >>> ws;
  return t === ul ? ys : t
}

function Xi(e) {
  return e - Te.ZERO >>> 0 <= 9
}

function Ki(e) {
  return (e | Cn) - Te.LOWER_A >>> 0 <= 5
}

function Vi(e) {
  return (e | Cn) - Te.LOWER_A >>> 0 <= 25
}
var Yl;
(function(e) {
  e[e.EntityStart = 0] = "EntityStart", e[e.NumericStart = 1] = "NumericStart", e[e.NumericDecimal = 2] = "NumericDecimal", e[e.NumericHex = 3] = "NumericHex", e[e.NamedEntity = 4] = "NamedEntity"
})(Yl || (Yl = {}));
var Gl;
(function(e) {
  e[e.Legacy = 0] = "Legacy", e[e.Strict = 1] = "Strict", e[e.Attribute = 2] = "Attribute"
})(Gl || (Gl = {}));

function Yi(e, t, l, i) {
  const s = (t & be.BRANCH_LENGTH) >> 7,
    n = t & be.JUMP_TABLE;
  if (n) {
    if (s === 0) return i === n ? l : -1;
    const r = i - n;
    if (r >>> 0 >= s) return -1;
    const d = e[l + r];
    return d === 0 ? -1 : l + s + d - 1 & 65535
  }
  if (s === 0) return -1;
  const o = s + 1 >> 1,
    a = l + o + s;
  for (let r = 0; r < s; r++) {
    const p = e[l + (r >> 1)] >> ((r & 1) << 3) & 255;
    if (p === i) {
      const v = l + o + r;
      return a + e[v] & 65535
    }
    if (p > i) return -1
  }
  return -1
}

function Ql(e, t, l) {
  return l === 1 ? String.fromCharCode(e[t] & be.VALUE_MASK) : l === 2 ? String.fromCharCode(e[t + 1]) : String.fromCharCode(e[t + 1], e[t + 2])
}

function Gi(e, t, l) {
  let i = t + 1,
    s = 0,
    n = i;
  if (i < l && (e.charCodeAt(i) | Cn) === Te.LOWER_X)
    for (i += 1, n = i; i < l;) {
      const a = e.charCodeAt(i);
      if (Xi(a)) s = s * 16 + (a - Te.ZERO);
      else if (Ki(a)) s = s * 16 + ((a | Cn) - Te.LOWER_A + 10);
      else break;
      i += 1
    } else
      for (; i < l;) {
        const a = e.charCodeAt(i) - Te.ZERO;
        if (a >>> 0 > 9) break;
        s = s * 10 + a, i += 1
      }
  if (i === n) return 0;
  i < l && e.charCodeAt(i) === Te.SEMI && (i += 1), s > 1114111 && (s = 1114112);
  let o = i - t;
  return o >= ul && (ys = o, o = ul), o << ws | s
}

function Qi(e, t, l) {
  const i = Wi;
  let s = e.indexOf("&");
  if (s < 0) return e;
  const n = e.length;
  let o = 0,
    a = "";
  const r = i[0],
    d = r & be.JUMP_TABLE,
    p = (r & be.BRANCH_LENGTH) >> 7;
  do {
    const v = s + 1,
      y = e.charCodeAt(v);
    let g, h;
    if (y === Te.NUM) {
      const $ = Gi(e, v, n);
      g = Hi($), g > 0 && e.charCodeAt(v + g - 1) !== Te.SEMI && (g = 0), h = g === 0 ? "" : Oi($ & Zi)
    } else if (Vi(y)) {
      g = 0, h = "";
      const $ = y - d;
      let R;
      if ($ >>> 0 < p) {
        const A = i[1 + $];
        R = A === 0 ? -1 : p + A & 65535
      } else R = -1;
      let z = 0,
        T = 0,
        B = R < 0 ? 0 : i[R],
        D = v + 1;
      e: for (; D < n;) {
        for (;
          (B & (be.VALUE_LENGTH | be.FLAG13)) === 0 && (B & be.JUMP_TABLE) !== 0;) {
          const H = B & be.JUMP_TABLE,
            X = (B & be.BRANCH_LENGTH) >> 7;
          if (X === 0) {
            if (e.charCodeAt(D) !== H) break e;
            R += 1
          } else {
            const oe = e.charCodeAt(D) - H;
            if (oe >>> 0 >= X) break e;
            const ne = i[R + 1 + oe];
            if (ne === 0) break e;
            R = R + X + ne & 65535
          }
          if (B = i[R], D += 1, D >= n) break e
        }
        if ((B & (be.VALUE_LENGTH | be.FLAG13)) === be.FLAG13) {
          const H = (B & be.BRANCH_LENGTH) >> 7;
          if (e.charCodeAt(D) !== (B & be.JUMP_TABLE)) break;
          D += 1;
          const X = H - 1;
          let oe = R + 1,
            ne = 0;
          for (; ne + 1 < X; ne += 2) {
            const ee = i[oe];
            if (e.charCodeAt(D) !== (ee & 255) || (D += 1, e.charCodeAt(D) !== (ee >> 8 & 255))) break e;
            D += 1, oe += 1
          }
          if (ne < X) {
            if (e.charCodeAt(D) !== (i[oe] & 255)) break;
            D += 1
          }
          R += 1 + (H >> 1), B = i[R];
          continue
        }
        const A = B >>> 14,
          M = e.charCodeAt(D);
        if (A !== 0) {
          if (M === Te.SEMI) {
            g = D - v + 1, h = A === 1 ? String.fromCharCode(B & be.VALUE_MASK) : Ql(i, R, A);
            break
          }
          if (A === 1) break
        }
        const Z = Yi(i, B, R + (A || 1), M);
        if (Z < 0) break;
        R = Z, B = i[R], D += 1
      }
      h === "" && g > 0 && (h = Ql(i, z, T))
    } else g = 0, h = "";
    g === 0 || l ? s = v : (o < s && (a += e.slice(o, s)), a += h, s = o = v + g), e.charCodeAt(s) !== Te.AMP && (s = e.indexOf("&", s))
  } while (s >= 0);
  return a + e.slice(o)
}

function xs(e) {
  return Qi(e, !0, !1)
}
var ea = class {
    constructor(e = {}) {
      ke(this, "src_Any", gs.source);
      ke(this, "src_Cc", ks.source);
      ke(this, "src_Z", _s.source);
      ke(this, "src_P", dl.source);
      ke(this, "src_ZPCc", [this.src_Z, this.src_P, this.src_Cc].join("|"));
      ke(this, "src_ZCc", [this.src_Z, this.src_Cc].join("|"));
      ke(this, "cache", {});
      ke(this, "opts", {
        maxLength: 1e4,
        urlAuth: !1,
        schema_names: []
      });
      this.opts = {
        ...this.opts,
        ...e
      }
    }
    set(e = {}) {
      return this.opts = {
        ...this.opts,
        ...e
      }, this.cache = {}, this
    }
    escapeRE(e) {
      return e.replace(/[.?*+^$[\]\\(){}|-]/g, "\\$&")
    }
    nestedPairRE(e, t, l = 4) {
      const i = this.escapeRE(e),
        s = this.escapeRE(t),
        n = `(?:(?!${this.src_ZCc}|${i}|${s}).)`;
      let o = `${i}${n}{0,1000}${s}`;
      for (let a = 2; a <= l; a++) o = `${i}(?:${n}|${o}){0,1000}${s}`;
      return o
    }
    get_text_separators() {
      var e;
      return (e = this.cache).text_separators ?? (e.text_separators = /[><\uff5c]/)
    }
    get_pseudo_letter() {
      var e;
      return (e = this.cache).src_pseudo_letter ?? (e.src_pseudo_letter = new RegExp(`(?:(?!${this.get_text_separators().source}|${this.src_ZPCc})${this.src_Any})`))
    }
    get_ipv4_addr() {
      var e;
      return (e = this.cache).src_ip4 ?? (e.src_ip4 = new RegExp("(?:(?:25[0-5]|2[0-4][0-9]|1[0-9]{2}|[1-9][0-9]|[0-9])[.]){3}(?:25[0-5]|2[0-4][0-9]|1[0-9]{2}|[1-9][0-9]|[0-9])"))
    }
    get_ipv6_addr() {
      var l;
      const e = "[0-9A-Fa-f]{1,4}",
        t = `(?:(?:${e}:${e})|${this.get_ipv4_addr().source})`;
      return (l = this.cache).src_ip6_addr ?? (l.src_ip6_addr = new RegExp(`(?:(?:${e}:){6}${t}|::(?:${e}:){5}${t}|(?:${e})?::(?:${e}:){4}${t}|(?:(?:${e}:){0,1}${e})?::(?:${e}:){3}${t}|(?:(?:${e}:){0,2}${e})?::(?:${e}:){2}${t}|(?:(?:${e}:){0,3}${e})?::${e}:${t}|(?:(?:${e}:){0,4}${e})?::${t}|(?:(?:${e}:){0,5}${e})?::${e}|(?:(?:${e}:){0,6}${e})?::)`))
    }
    get_ipv6_url_host() {
      var e;
      return (e = this.cache).src_ip6_host ?? (e.src_ip6_host = new RegExp(`\\[${this.get_ipv6_addr().source}\\]`))
    }
    get_ipv6_mail_host() {
      var e;
      return (e = this.cache).src_ipv6_mail_host ?? (e.src_ipv6_mail_host = new RegExp(`\\[IPv6:${this.get_ipv6_addr().source}\\]`))
    }
    get_auth() {
      var e;
      return (e = this.cache).src_auth ?? (e.src_auth = new RegExp(`(?:(?:(?!${this.src_ZCc}|[@/\\[\\]()]).){1,50}@)?`))
    }
    get_port() {
      var e;
      return (e = this.cache).src_port ?? (e.src_port = new RegExp("(?::(?:6(?:[0-4]\\d{3}|5(?:[0-4]\\d{2}|5(?:[0-2]\\d|3[0-5])))|[1-5]?\\d{1,4}))?"))
    }
    get_host_terminator() {
      var e;
      return (e = this.cache).src_host_terminator ?? (e.src_host_terminator = new RegExp(`(?=$|${this.get_text_separators().source}|${this.src_ZPCc})(?!${this.opts["---"]?"-(?!--)|":"-|"}_|:\\d|\\.-|\\.(?!$|${this.src_ZPCc}))`))
    }
    get_path_terminator() {
      var e;
      return (e = this.cache).src_path_terminator ?? (e.src_path_terminator = new RegExp(`${this.src_ZPCc}|${this.get_text_separators().source}`))
    }
    get_path() {
      var e;
      return (e = this.cache).src_path ?? (e.src_path = new RegExp(`(?:[/?#](?:${this.nestedPairRE("[","]")}|${this.nestedPairRE("(",")")}|${this.nestedPairRE("{","}")}|\\"(?:(?!${this.src_ZCc}|["]).){1,100}\\"|\\'(?:(?!${this.src_ZCc}|[']).){1,100}\\'|\\'(?=${this.get_pseudo_letter().source}|[-])|\\.{2,20}[:]?[a-zA-Z0-9%/&]|\\.(?!${this.src_ZCc}|[.]|$)|` + (this.opts["---"] ? "\\-(?!--(?:[^-]|$))(?:-{0,19})|" : "\\-{1,20}|") + `,(?!${this.src_ZCc}|$)|;(?!${this.src_ZCc}|$)|\\!{1,20}(?!${this.src_ZCc}|[!]|$)|\\?(?!${this.src_ZCc}|[?]|$)|` + this.get_path_extra().source + `[\\\\/:%@#&=_~*]|(?!${this.get_path_terminator().source}).){1,${this.opts.maxLength}}|\\/)?`))
    }
    get_mail_name() {
      var e;
      return (e = this.cache).src_mail_name ?? (e.src_mail_name = new RegExp("[-!#$%&'*+/=?^_`{|}~a-zA-Z0-9](?:[-!#$%&'*+/=?^_`{|}~a-zA-Z0-9]|[.](?=[-!#$%&'*+/=?^_`{|}~a-zA-Z0-9])){0,63}"))
    }
    get_xn() {
      var e;
      return (e = this.cache).src_xn ?? (e.src_xn = new RegExp("xn--[a-z0-9\\-]{1,59}"))
    }
    get_tld() {
      if (this.cache.tld) return this.cache.tld;
      const e = [...new Set(this.opts.tlds || [])].sort().reverse().join("|");
      return this.cache.tld = new RegExp(`${e||"$#none#$"}|${this.get_xn().source}`), this.cache.tld
    }
    get_domain_root() {
      var e;
      return (e = this.cache).src_domain_root ?? (e.src_domain_root = new RegExp("(?:" + this.get_xn().source + `|${this.get_pseudo_letter().source}{1,63})`))
    }
    get_domain() {
      var e;
      return (e = this.cache).src_domain ?? (e.src_domain = new RegExp("(?:" + this.get_xn().source + `|(?:${this.get_pseudo_letter().source})|(?:${this.get_pseudo_letter().source}(?:-|${this.get_pseudo_letter().source}){0,61}${this.get_pseudo_letter().source}))`))
    }
    get_url_host_port() {
      var e;
      return (e = this.cache).url_host_port ?? (e.url_host_port = new RegExp("(?:" + this.get_ipv6_url_host().source + `|(?:(?:(?:${this.get_domain().source})\\.){0,10}${this.get_domain().source}))` + this.get_port().source + this.get_host_terminator().source))
    }
    get_fuzzy_url_host_port() {
      var e;
      return (e = this.cache).fuzzy_url_host_port ?? (e.fuzzy_url_host_port = new RegExp("(?:" + (this.opts.fuzzyIP ? this.get_ipv4_addr().source + "|" : "") + `(?:(?:(?:${this.get_domain().source})\\.){1,10}(?:${this.get_tld().source})))` + this.get_host_terminator().source))
    }
    get_mail_host() {
      var e;
      return (e = this.cache).src_mail_host ?? (e.src_mail_host = new RegExp("(?:" + this.get_ipv6_mail_host().source + `|(?:(?:(?:${this.get_domain().source})\\.){0,4}${this.get_domain().source}))` + this.get_host_terminator().source))
    }
    get_fuzzy_mail_host() {
      var e;
      return (e = this.cache).src_fuzzy_mail_host ?? (e.src_fuzzy_mail_host = new RegExp("(?:" + this.get_ipv6_mail_host().source + `|(?:(?:(?:${this.get_domain().source})[.]){1,4}${this.get_domain_root().source}))` + this.get_host_terminator().source))
    }
    get_path_extra() {
      var e;
      return (e = this.cache).src_path_extra ?? (e.src_path_extra = new RegExp(""))
    }
    get_fuzzy_mail_host_search() {
      var e;
      return (e = this.cache).mail_fuzzy_host_search ?? (e.mail_fuzzy_host_search = new RegExp(`@${this.get_fuzzy_mail_host().source}`, "ig"))
    }
    get_fuzzy_link_search() {
      var e;
      return (e = this.cache).link_fuzzy_search ?? (e.link_fuzzy_search = new RegExp(`(^|(?![.:/\\-_@])(?:[$+<=>^\`|｜]|${this.src_ZPCc}))(?:(?![$+<=>^\`|｜])${this.get_fuzzy_url_host_port().source}${this.get_path().source})`, "ig"))
    }
    get_http_validator() {
      var e;
      return (e = this.cache).http_validator ?? (e.http_validator = new RegExp("\\/\\/" + (this.opts.urlAuth ? this.get_auth().source : "") + this.get_url_host_port().source + this.get_path().source, "iy"))
    }
    get_relative_proto_validator() {
      var e;
      return (e = this.cache).relative_proto_validator ?? (e.relative_proto_validator = new RegExp((this.opts.urlAuth ? this.get_auth().source : "") + `(?:localhost|${this.get_ipv6_url_host().source}|(?:(?:${this.get_domain().source})[.]){1,10}${this.get_domain_root().source})` + this.get_port().source + this.get_host_terminator().source + this.get_path().source, "iy"))
    }
    get_mail_name_validator() {
      var e;
      return (e = this.cache).mail_name_validator ?? (e.mail_name_validator = new RegExp(`(?:^|${this.get_text_separators().source}|"|\\(|${this.src_ZCc})(${this.get_mail_name().source})$`))
    }
    get_mailto_validator() {
      var e;
      return (e = this.cache).mailto_validator ?? (e.mailto_validator = new RegExp(`${this.get_mail_name().source}@${this.get_mail_host().source}`, "iy"))
    }
    get_schema_names() {
      var e;
      return (e = this.cache).schema_names ?? (e.schema_names = new RegExp((this.opts.schema_names || []).map(t => this.escapeRE(t)).join("|")))
    }
    get_schema_search() {
      var e;
      return (e = this.cache).schema_search ?? (e.schema_search = new RegExp(`(^|(?!_)(?:[><｜]|${this.src_ZPCc}))(${this.get_schema_names().source})`, "ig"))
    }
    get_schema_at_start() {
      var e;
      return (e = this.cache).schema_at_start ?? (e.schema_at_start = new RegExp(`^${this.get_schema_search().source}`, "i"))
    }
  },
  Kn = {
    validate: (e, t, l) => {
      const i = l.re.get_http_validator();
      i.lastIndex = t;
      const s = i.exec(e);
      return s ? s[0].length : 0
    },
    normalize: (e, t) => t.normalize(e)
  },
  ta = {
    "http:": Kn,
    "https:": Kn,
    "ftp:": Kn,
    "//": {
      validate: function(e, t, l) {
        const i = l.re.get_relative_proto_validator();
        i.lastIndex = t;
        const s = i.exec(e);
        return s ? t >= 3 && e[t - 3] === ":" || t >= 3 && e[t - 3] === "/" ? 0 : s[0].length : 0
      },
      normalize: (e, t) => t.normalize(e)
    },
    "mailto:": {
      validate: function(e, t, l) {
        const i = l.re.get_mailto_validator();
        i.lastIndex = t;
        const s = i.exec(e);
        return s ? s[0].length : 0
      },
      normalize: (e, t) => t.normalize(e)
    }
  },
  na = "a:cdefgilmnoqrstuwxz|b:abdefghijmnorstvwyz|c:acdfghiklmnoruvwxyz|d:ejkmoz|e:cegrstu|f:ijkmor|g:abdefghilmnpqrstuwy|h:kmnrtu|i:delmnoqrst|j:emop|k:eghimnprwyz|l:abcikrstuvy|m:acdeghklmnopqrstuvwxyz|n:acefgilopruz|o:m|p:aefghklmnrstwy|q:a|r:eosuw|s:abcdeghijklmnortuvxyz|t:cdfghjklmnortvwz|u:agksyz|v:aceginu|w:fs|y:et|z:amw",
  la = "biz|com|edu|gov|net|org|pro|web|xxx|aero|asia|coop|info|museum|name|shop|рф";

function sa() {
  const e = la.split("|");
  return na.split("|").forEach(t => {
    const l = t.indexOf(":"),
      i = t.slice(0, l);
    for (const s of t.slice(l + 1)) e.push(i + s)
  }), e
}
var ia = {
    fuzzyLink: !1,
    fuzzyEmail: !0,
    fuzzyIP: !1,
    "---": !1,
    tlds: sa(),
    urlAuth: !1,
    maxLength: 1e4
  },
  es = class {
    constructor(e, t, l, i) {
      ke(this, "schema");
      ke(this, "index");
      ke(this, "lastIndex");
      ke(this, "raw");
      ke(this, "text");
      ke(this, "url");
      const s = e.slice(l, i);
      this.schema = t.toLowerCase(), this.index = l, this.lastIndex = i, this.raw = s, this.text = s, this.url = s
    }
  },
  aa = class {
    constructor(e = {}) {
      ke(this, "__opts__");
      ke(this, "__schemas__");
      ke(this, "re");
      const {
        rebuilder: t,
        ...l
      } = e;
      this.__opts__ = {
        ...ia,
        ...l
      }, this.__schemas__ = {
        ...ta
      }, this.re = t || new ea, this.re.set({
        ...this.__opts__,
        schema_names: Object.keys(this.__schemas__)
      })
    }
    add(e, t = null) {
      if (!t) delete this.__schemas__[e];
      else {
        const l = {
          normalize: (i, s) => s.normalize(i),
          ...t
        };
        this.__schemas__[e] = l
      }
      return this.re.set({
        ...this.__opts__,
        schema_names: Object.keys(this.__schemas__)
      }), this
    }
    set(e = {}) {
      return this.__opts__ = {
        ...this.__opts__,
        ...e
      }, this.re.set({
        ...this.__opts__,
        schema_names: Object.keys(this.__schemas__)
      }), this
    }
    test(e) {
      if (!e.length) return !1;
      let t, l;
      for (l = this.re.get_schema_search(), l.lastIndex = 0;
        (t = l.exec(e)) !== null;)
        if (this.testSchemaAt(e, t[2], l.lastIndex)) return !0;
      if (this.__opts__.fuzzyLink && this.__schemas__["http:"] && (l = this.re.get_fuzzy_link_search(), l.lastIndex = 0, l.exec(e) !== null)) return !0;
      if (this.__opts__.fuzzyEmail && this.__schemas__["mailto:"] && e.indexOf("@") >= 0) {
        const i = this.re.get_fuzzy_mail_host_search(),
          s = this.re.get_mail_name_validator();
        for (i.lastIndex = 0;
          (t = i.exec(e)) !== null;) {
          const n = e.slice(Math.max(0, t.index - 65), t.index);
          if (s.test(n)) return !0
        }
      }
      return !1
    }
    testSchemaAt(e, t, l) {
      return this.__schemas__[t.toLowerCase()] ? this.__schemas__[t.toLowerCase()].validate(e.slice(0, l + this.__opts__.maxLength), l, this) : 0
    }
    match(e) {
      const t = [],
        l = this.re.get_schema_search();
      let i, s, n, o, a, r, d = !1,
        p = !1,
        v = !1,
        y = 0;
      if (!e.length) return null;
      for (l.lastIndex = 0, this.__opts__.fuzzyLink && this.__schemas__["http:"] && (i = this.re.get_fuzzy_link_search(), i.lastIndex = 0), this.__opts__.fuzzyEmail && this.__schemas__["mailto:"] && (s = this.re.get_fuzzy_mail_host_search(), s.lastIndex = 0, n = this.re.get_mail_name_validator());;) {
        const g = Math.max(y - 1, 0);
        if (s && n && !v && (!a || a.index < y))
          for (s.lastIndex < g && (s.lastIndex = g);;) {
            const T = s.exec(e);
            if (!T) {
              v = !0, a = void 0;
              break
            }
            const B = n.exec(e.slice(Math.max(0, T.index - 65), T.index));
            if (B) {
              if (a = {
                  schema: "mailto:",
                  index: T.index - B[1].length,
                  lastIndex: T.index + T[0].length
                }, a.index >= y) break;
              s.lastIndex < g && (s.lastIndex = g)
            }
          }
        if (i && !p && (!o || o.index < y))
          for (i.lastIndex < g && (i.lastIndex = g);;) {
            const T = i.exec(e);
            if (!T) {
              p = !0, o = void 0;
              break
            }
            if (o = {
                schema: "",
                index: T.index + T[1].length,
                lastIndex: T.index + T[0].length
              }, o.index >= y) break;
            i.lastIndex < g && (i.lastIndex = g)
          }
        let h = a;
        (!h || o && (o.index < h.index || o.index === h.index && o.lastIndex > h.lastIndex)) && (h = o);
        let $;
        if (!d)
          for (;;) {
            if (!r) {
              l.lastIndex < g && (l.lastIndex = g);
              const D = l.exec(e);
              if (!D) {
                d = !0;
                break
              }
              r = {
                schema: D[2],
                index: D.index + D[1].length,
                lastIndex: D.index + D[0].length
              }
            }
            if (r.index < y) {
              r = void 0;
              continue
            }
            if (h && r.index > h.index) break;
            const T = r;
            r = void 0;
            const B = this.testSchemaAt(e, T.schema, T.lastIndex);
            if (B) {
              $ = {
                schema: T.schema,
                index: T.index,
                lastIndex: T.lastIndex + B
              };
              break
            }
          }
        let R = $;
        if ((!R || a && (a.index < R.index || a.index === R.index && a.lastIndex > R.lastIndex)) && (R = a), (!R || o && (o.index < R.index || o.index === R.index && o.lastIndex > R.lastIndex)) && (R = o), !R) break;
        R === a ? a = void 0 : R === o && (o = void 0);
        const z = new es(e, R.schema, R.index, R.lastIndex);
        z.schema ? this.__schemas__[z.schema].normalize(z, this) : this.normalize(z), t.push(z), y = R.lastIndex
      }
      return t.length ? t : null
    }
    matchAtStart(e) {
      if (!e.length) return null;
      const t = this.re.get_schema_at_start().exec(e);
      if (!t) return null;
      const l = this.testSchemaAt(e, t[2], t[0].length);
      if (!l) return null;
      const i = new es(e, t[2], t.index + t[1].length, t.index + t[0].length + l);
      return this.__schemas__[i.schema].normalize(i, this), i
    }
    tlds(e, t = !1) {
      return e = Array.isArray(e) ? e : [e], t ? this.__opts__.tlds = this.__opts__.tlds.concat(e) : this.__opts__.tlds = e, this.re.set({
        ...this.__opts__,
        schema_names: Object.keys(this.__schemas__)
      }), this
    }
    normalize(e) {
      e.schema || (e.url = `http://${e.url}`), e.schema === "mailto:" && !/^mailto:/i.test(e.url) && (e.url = `mailto:${e.url}`)
    }
  };
const Bt = 2147483647,
  We = 36,
  fl = 1,
  Vt = 26,
  oa = 38,
  ra = 700,
  Rs = 72,
  Cs = 128,
  Ds = "-",
  ua = /^xn--/,
  ca = /[^\0-\x7F]/,
  da = /[\x2E\u3002\uFF0E\uFF61]/g,
  fa = {
    overflow: "Overflow: input needs wider integers to process",
    "not-basic": "Illegal input >= 0x80 (not a basic code point)",
    "invalid-input": "Invalid input"
  },
  Vn = We - fl,
  Ze = Math.floor,
  Yn = String.fromCharCode;

function nt(e) {
  throw new RangeError(fa[e])
}

function ha(e, t) {
  const l = [];
  let i = e.length;
  for (; i--;) l[i] = t(e[i]);
  return l
}

function As(e, t) {
  const l = e.split("@");
  let i = "";
  l.length > 1 && (i = l[0] + "@", e = l[1]), e = e.replace(da, ".");
  const s = e.split("."),
    n = ha(s, t).join(".");
  return i + n
}

function Es(e) {
  const t = [];
  let l = 0;
  const i = e.length;
  for (; l < i;) {
    const s = e.charCodeAt(l++);
    if (s >= 55296 && s <= 56319 && l < i) {
      const n = e.charCodeAt(l++);
      (n & 64512) == 56320 ? t.push(((s & 1023) << 10) + (n & 1023) + 65536) : (t.push(s), l--)
    } else t.push(s)
  }
  return t
}
const va = e => String.fromCodePoint(...e),
  pa = function(e) {
    return e >= 48 && e < 58 ? 26 + (e - 48) : e >= 65 && e < 91 ? e - 65 : e >= 97 && e < 123 ? e - 97 : We
  },
  ts = function(e, t) {
    return e + 22 + 75 * (e < 26) - ((t != 0) << 5)
  },
  Fs = function(e, t, l) {
    let i = 0;
    for (e = l ? Ze(e / ra) : e >> 1, e += Ze(e / t); e > Vn * Vt >> 1; i += We) e = Ze(e / Vn);
    return Ze(i + (Vn + 1) * e / (e + oa))
  },
  Bs = function(e) {
    const t = [],
      l = e.length;
    let i = 0,
      s = Cs,
      n = Rs,
      o = e.lastIndexOf(Ds);
    o < 0 && (o = 0);
    for (let a = 0; a < o; ++a) e.charCodeAt(a) >= 128 && nt("not-basic"), t.push(e.charCodeAt(a));
    for (let a = o > 0 ? o + 1 : 0; a < l;) {
      const r = i;
      for (let p = 1, v = We;; v += We) {
        a >= l && nt("invalid-input");
        const y = pa(e.charCodeAt(a++));
        y >= We && nt("invalid-input"), y > Ze((Bt - i) / p) && nt("overflow"), i += y * p;
        const g = v <= n ? fl : v >= n + Vt ? Vt : v - n;
        if (y < g) break;
        const h = We - g;
        p > Ze(Bt / h) && nt("overflow"), p *= h
      }
      const d = t.length + 1;
      n = Fs(i - r, d, r == 0), Ze(i / d) > Bt - s && nt("overflow"), s += Ze(i / d), i %= d, t.splice(i++, 0, s)
    }
    return String.fromCodePoint(...t)
  },
  $s = function(e) {
    const t = [];
    e = Es(e);
    const l = e.length;
    let i = Cs,
      s = 0,
      n = Rs;
    for (const r of e) r < 128 && t.push(Yn(r));
    const o = t.length;
    let a = o;
    for (o && t.push(Ds); a < l;) {
      let r = Bt;
      for (const p of e) p >= i && p < r && (r = p);
      const d = a + 1;
      r - i > Ze((Bt - s) / d) && nt("overflow"), s += (r - i) * d, i = r;
      for (const p of e)
        if (p < i && ++s > Bt && nt("overflow"), p === i) {
          let v = s;
          for (let y = We;; y += We) {
            const g = y <= n ? fl : y >= n + Vt ? Vt : y - n;
            if (v < g) break;
            const h = v - g,
              $ = We - g;
            t.push(Yn(ts(g + h % $, 0))), v = Ze(h / $)
          }
          t.push(Yn(ts(v, 0))), n = Fs(s, d, a === o), s = 0, ++a
        }++ s, ++i
    }
    return t.join("")
  },
  ma = function(e) {
    return As(e, function(t) {
      return ua.test(t) ? Bs(t.slice(4).toLowerCase()) : t
    })
  },
  ga = function(e) {
    return As(e, function(t) {
      return ca.test(t) ? "xn--" + $s(t) : t
    })
  },
  ns = {
    version: "2.3.1",
    ucs2: {
      decode: Es,
      encode: va
    },
    decode: Bs,
    encode: $s,
    toASCII: ga,
    toUnicode: ma
  }; /*! markdown-it 15.0.3 https://github.com/markdown-it/markdown-it @license MIT */
var ls = Object.defineProperty,
  Ss = (e, t) => {
    let l = {};
    for (var i in e) ls(l, i, {
      get: e[i],
      enumerable: !0
    });
    return ls(l, Symbol.toStringTag, {
      value: "Module"
    }), l
  },
  ka = Ss({
    arrayReplaceAt: () => ba,
    asciiTrim: () => An,
    callable: () => Ts,
    escapeHtml: () => st,
    escapeRE: () => Fa,
    fromCodePoint: () => Yt,
    isMdAsciiPunct: () => en,
    isPunctChar: () => Is,
    isPunctCharCode: () => Qt,
    isSpace: () => ce,
    isValidEntityCode: () => hl,
    isWhiteSpace: () => Gt,
    lib: () => Ba,
    normalizeReference: () => Dn,
    unescapeAll: () => Tt,
    unescapeMd: () => xa
  });

function Ts(e) {
  const t = function(...l) {
    return Reflect.construct(e, l, new.target && new.target !== t ? new.target : e)
  };
  return Object.defineProperty(t, "name", {
    value: e.name
  }), Object.setPrototypeOf(t, e), t.prototype = e.prototype, t
}

function ba(e, t, l) {
  return [].concat(e.slice(0, t), l, e.slice(t + 1))
}

function hl(e) {
  return !(e >= 55296 && e <= 57343 || e >= 64976 && e <= 65007 || (e & 65535) === 65535 || (e & 65535) === 65534 || e >= 0 && e <= 8 || e === 11 || e >= 14 && e <= 31 || e >= 127 && e <= 159 || e > 1114111)
}

function Yt(e) {
  if (e > 65535) {
    e -= 65536;
    const t = 55296 + (e >> 10),
      l = 56320 + (e & 1023);
    return String.fromCharCode(t, l)
  }
  return String.fromCharCode(e)
}
var Ms = /\\([!"#$%&'()*+,\-./:;<=>?@[\\\]^_`{|}~])/g,
  _a = new RegExp(`${Ms.source}|${/&([a-z#][a-z0-9]{1,31});/gi.source}`, "gi"),
  wa = /^#((?:x[a-f0-9]{1,8}|[0-9]{1,8}))$/i;

function ya(e, t) {
  if (t.charCodeAt(0) === 35 && wa.test(t)) {
    const i = t[1].toLowerCase() === "x" ? parseInt(t.slice(2), 16) : parseInt(t.slice(1), 10);
    return hl(i) ? Yt(i) : e
  }
  const l = xs(e);
  return l !== e ? l : e
}

function xa(e) {
  return e.indexOf("\\") < 0 ? e : e.replace(Ms, "$1")
}

function Tt(e) {
  return e.indexOf("\\") < 0 && e.indexOf("&") < 0 ? e : e.replace(_a, function(t, l, i) {
    return l || ya(t, i)
  })
}
var Ra = /[&<>"]/,
  Ca = /[&<>"]/g,
  Da = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;"
  };

function Aa(e) {
  return Da[e]
}

function st(e) {
  return Ra.test(e) ? e.replace(Ca, Aa) : e
}
var Ea = /[.?*+^$[\]\\(){}|-]/g;

function Fa(e) {
  return e.replace(Ea, "\\$&")
}

function ce(e) {
  switch (e) {
    case 9:
    case 32:
      return !0
  }
  return !1
}

function Gt(e) {
  if (e >= 8192 && e <= 8202) return !0;
  switch (e) {
    case 9:
    case 10:
    case 11:
    case 12:
    case 13:
    case 32:
    case 160:
    case 5760:
    case 8239:
    case 8287:
    case 12288:
      return !0
  }
  return !1
}

function Is(e) {
  return dl.test(e) || bs.test(e)
}

function Qt(e) {
  return Is(Yt(e))
}

function en(e) {
  switch (e) {
    case 33:
    case 34:
    case 35:
    case 36:
    case 37:
    case 38:
    case 39:
    case 40:
    case 41:
    case 42:
    case 43:
    case 44:
    case 45:
    case 46:
    case 47:
    case 58:
    case 59:
    case 60:
    case 61:
    case 62:
    case 63:
    case 64:
    case 91:
    case 92:
    case 93:
    case 94:
    case 95:
    case 96:
    case 123:
    case 124:
    case 125:
    case 126:
      return !0;
    default:
      return !1
  }
}

function Dn(e) {
  return e = e.trim().replace(/\s+/g, " "), e.toLowerCase().toUpperCase()
}

function ss(e) {
  return e === 32 || e === 9 || e === 10 || e === 13
}

function An(e) {
  let t = 0;
  for (; t < e.length && ss(e.charCodeAt(t)); t++);
  let l = e.length - 1;
  for (; l >= t && ss(e.charCodeAt(l)); l--);
  return e.slice(t, l + 1)
}
var Ba = {
  mdurl: ji,
  ucmicro: Li
};

function $a(e, t, l) {
  let i, s, n, o;
  const a = e.posMax,
    r = e.pos;
  for (e.pos = t + 1, i = 1; e.pos < a;) {
    if (n = e.src.charCodeAt(e.pos), n === 93 && (i--, i === 0)) {
      s = !0;
      break
    }
    if (o = e.pos, e.md.inline.skipToken(e), n === 91) {
      if (o === e.pos - 1) i++;
      else if (l) return e.pos = r, -1
    }
  }
  let d = -1;
  return s && (d = e.pos), e.pos = r, d
}

function Sa(e, t, l) {
  let i, s = t;
  const n = {
    ok: !1,
    pos: 0,
    str: ""
  };
  if (e.charCodeAt(s) === 60) {
    for (s++; s < l;) {
      if (i = e.charCodeAt(s), i === 10 || i === 60) return n;
      if (i === 62) return n.pos = s + 1, n.str = Tt(e.slice(t + 1, s)), n.ok = !0, n;
      if (i === 92 && s + 1 < l) {
        s += 2;
        continue
      }
      s++
    }
    return n
  }
  let o = 0;
  for (; s < l && (i = e.charCodeAt(s), !(i === 32 || i < 32 || i === 127));) {
    if (i === 92 && s + 1 < l) {
      if (e.charCodeAt(s + 1) === 32) {
        s++;
        continue
      }
      s += 2;
      continue
    }
    if (i === 40 && (o++, o > 32)) return n;
    if (i === 41) {
      if (o === 0) break;
      o--
    }
    s++
  }
  return t === s || o !== 0 || (n.str = Tt(e.slice(t, s)), n.pos = s, n.ok = !0), n
}

function Ta(e, t, l, i) {
  let s, n = t;
  const o = {
    ok: !1,
    can_continue: !1,
    pos: 0,
    str: "",
    marker: 0
  };
  if (i) o.str = i.str, o.marker = i.marker;
  else {
    if (n >= l) return o;
    let a = e.charCodeAt(n);
    if (a !== 34 && a !== 39 && a !== 40) return o;
    t++, n++, a === 40 && (a = 41), o.marker = a
  }
  for (; n < l;) {
    if (s = e.charCodeAt(n), s === o.marker) return o.pos = n + 1, o.str += Tt(e.slice(t, n)), o.ok = !0, o;
    if (s === 40 && o.marker === 41) return o;
    s === 92 && n + 1 < l && n++, n++
  }
  return o.can_continue = !0, o.str += Tt(e.slice(t, n)), o
}
var Ma = Ss({
  parseLinkDestination: () => Sa,
  parseLinkLabel: () => $a,
  parseLinkTitle: () => Ta
});

function tn(e) {
  "@babel/helpers - typeof";
  return tn = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
  }, tn(e)
}

function Ia(e, t) {
  if (tn(e) != "object" || !e) return e;
  var l = e[Symbol.toPrimitive];
  if (l !== void 0) {
    var i = l.call(e, t);
    if (tn(i) != "object") return i;
    throw new TypeError("@@toPrimitive must return a primitive value.")
  }
  return (t === "string" ? String : Number)(e)
}

function za(e) {
  var t = Ia(e, "string");
  return tn(t) == "symbol" ? t : t + ""
}

function O(e, t, l) {
  return (t = za(t)) in e ? Object.defineProperty(e, t, {
    value: l,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : e[t] = l, e
}
var gt = class {
    constructor(e, t, l) {
      O(this, "map", null), O(this, "level", 0), O(this, "children", null), O(this, "content", ""), O(this, "markup", ""), O(this, "info", ""), O(this, "block", !1), O(this, "hidden", !1), this.type = e, this.tag = t, this.attrs = null, this.nesting = l, this.meta = null
    }
    attrIndex(e) {
      if (!this.attrs) return -1;
      const t = this.attrs;
      for (let l = 0, i = t.length; l < i; l++)
        if (t[l][0] === e) return l;
      return -1
    }
    attrPush(e) {
      this.attrs ? this.attrs.push(e) : this.attrs = [e]
    }
    attrSet(e, t) {
      const l = this.attrIndex(e),
        i = [e, t];
      l < 0 ? this.attrPush(i) : this.attrs[l] = i
    }
    attrGet(e) {
      const t = this.attrIndex(e);
      let l = null;
      return t >= 0 && (l = this.attrs[t][1]), l
    }
    attrJoin(e, t) {
      const l = this.attrIndex(e);
      l < 0 ? this.attrPush([e, t]) : this.attrs[l][1] = `${this.attrs[l][1]} ${t}`
    }
  },
  nn = class {
    constructor() {
      O(this, "__rules__", []), O(this, "__cache__", null)
    }
    __find__(e) {
      for (let t = 0; t < this.__rules__.length; t++)
        if (this.__rules__[t].name === e) return t;
      return -1
    }
    __compile__() {
      const e = new Set;
      this.__rules__.forEach(t => {
        t.enabled && t.alt.forEach(l => {
          l && e.add(l)
        })
      }), this.__cache__ = Object.create(null), this.__cache__[""] = [], this.__rules__.forEach(t => {
        t.enabled && this.__cache__[""].push(t.fn)
      }), e.forEach(t => {
        this.__cache__[t] = [], this.__rules__.forEach(l => {
          l.enabled && l.alt.indexOf(t) >= 0 && this.__cache__[t].push(l.fn)
        })
      })
    }
    at(e, t, l = {}) {
      const i = this.__find__(e);
      if (i === -1) throw new Error(`Parser rule not found: ${e}`);
      this.__rules__[i].fn = t, this.__rules__[i].alt = l.alt || [], this.__cache__ = null
    }
    before(e, t, l, i = {}) {
      const s = this.__find__(e);
      if (s === -1) throw new Error(`Parser rule not found: ${e}`);
      this.__rules__.splice(s, 0, {
        name: t,
        enabled: !0,
        fn: l,
        alt: i.alt || []
      }), this.__cache__ = null
    }
    after(e, t, l, i = {}) {
      const s = this.__find__(e);
      if (s === -1) throw new Error(`Parser rule not found: ${e}`);
      this.__rules__.splice(s + 1, 0, {
        name: t,
        enabled: !0,
        fn: l,
        alt: i.alt || []
      }), this.__cache__ = null
    }
    push(e, t, l = {}) {
      this.__rules__.push({
        name: e,
        enabled: !0,
        fn: t,
        alt: l.alt || []
      }), this.__cache__ = null
    }
    enable(e, t = !1) {
      Array.isArray(e) || (e = [e]);
      const l = [];
      return e.forEach(i => {
        const s = this.__find__(i);
        if (s < 0) {
          if (t) return;
          throw new Error(`Rules manager: invalid rule name ${i}`)
        }
        this.__rules__[s].enabled = !0, l.push(i)
      }), this.__cache__ = null, l
    }
    enableOnly(e, t = !1) {
      Array.isArray(e) || (e = [e]), this.__rules__.forEach(l => {
        l.enabled = !1
      }), this.enable(e, t)
    }
    disable(e, t = !1) {
      Array.isArray(e) || (e = [e]);
      const l = [];
      return e.forEach(i => {
        const s = this.__find__(i);
        if (s < 0) {
          if (t) return;
          throw new Error(`Rules manager: invalid rule name ${i}`)
        }
        this.__rules__[s].enabled = !1, l.push(i)
      }), this.__cache__ = null, l
    }
    getRules(e) {
      return this.__cache__ || this.__compile__(), this.__cache__[e] || []
    }
  },
  He = {};
He.code_inline = function(e, t, l, i, s) {
  const n = e[t];
  return `<code${s.renderAttrs(n)}>${st(n.content)}</code>`
};
He.code_block = function(e, t, l, i, s) {
  const n = e[t];
  return `<pre${s.renderAttrs(n)}><code>${st(e[t].content)}</code></pre>
`
};
He.fence = function(e, t, l, i, s) {
  const n = e[t],
    o = n.info ? Tt(n.info).trim() : "";
  let a = "",
    r = "";
  if (o) {
    const p = o.split(/(\s+)/g);
    a = p[0], r = p.slice(2).join("")
  }
  let d;
  if (l.highlight ? d = l.highlight(n.content, a, r) || st(n.content) : d = st(n.content), d.indexOf("<pre") === 0) return d + `
`;
  if (o) {
    const p = n.attrIndex("class"),
      v = n.attrs ? n.attrs.slice() : [];
    p < 0 ? v.push(["class", `${l.langPrefix}${a}`]) : (v[p] = [v[p][0], v[p][1]], v[p][1] += ` ${l.langPrefix}${a}`);
    const y = {
      attrs: v
    };
    return `<pre><code${s.renderAttrs(y)}>${d}</code></pre>
`
  }
  return `<pre><code${s.renderAttrs(n)}>${d}</code></pre>
`
};
He.image = function(e, t, l, i, s) {
  const n = e[t];
  return n.attrs[n.attrIndex("alt")][1] = s.renderInlineAsText(n.children, l, i), s.renderToken(e, t, l)
};
He.hardbreak = function(e, t, l) {
  return l.xhtmlOut ? `<br />
` : `<br>
`
};
He.softbreak = function(e, t, l) {
  return l.breaks ? l.xhtmlOut ? `<br />
` : `<br>
` : `
`
};
He.text = function(e, t) {
  return st(e[t].content)
};
He.html_block = function(e, t) {
  return e[t].content
};
He.html_inline = function(e, t) {
  return e[t].content
};
var zs = class {
    constructor() {
      O(this, "rules", Object.assign({}, He))
    }
    renderAttrs(e) {
      let t, l, i;
      if (!e.attrs) return "";
      for (i = "", t = 0, l = e.attrs.length; t < l; t++) i += ` ${st(e.attrs[t][0])}="${st(String(e.attrs[t][1]))}"`;
      return i
    }
    renderToken(e, t, l) {
      const i = e[t];
      let s = "";
      if (i.hidden) return "";
      let n = t - 1;
      for (; n >= 0 && e[n].hidden && e[n].nesting === 0;) n--;
      i.block && i.nesting !== -1 && n >= 0 && e[n].hidden && e[n].nesting === -1 && (s += `
`), s += (i.nesting === -1 ? "</" : "<") + i.tag, s += this.renderAttrs(i), i.nesting === 0 && l.xhtmlOut && (s += " /");
      let o = !1;
      if (i.block && (o = !0, i.nesting === 1)) {
        let a = t + 1;
        for (; a < e.length && e[a].hidden && e[a].nesting === 0;) a++;
        if (a < e.length) {
          const r = e[a];
          (r.type === "inline" || r.hidden || r.nesting === -1 && r.tag === i.tag) && (o = !1)
        }
      }
      return s += o ? `>
` : ">", s
    }
    renderInline(e, t, l) {
      let i = "";
      const s = this.rules;
      for (let n = 0, o = e.length; n < o; n++) {
        const a = e[n].type;
        typeof s[a] < "u" ? i += s[a](e, n, t, l, this) : i += this.renderToken(e, n, t)
      }
      return i
    }
    renderInlineAsText(e, t, l) {
      let i = "";
      for (let s = 0, n = e.length; s < n; s++) switch (e[s].type) {
        case "text":
        case "code_inline":
          i += e[s].content;
          break;
        case "image":
          i += this.renderInlineAsText(e[s].children, t, l);
          break;
        case "html_inline":
        case "html_block":
          i += e[s].content;
          break;
        case "softbreak":
        case "hardbreak":
          i += `
`
      }
      return i
    }
    render(e, t, l) {
      let i = "";
      const s = this.rules;
      for (let n = 0, o = e.length; n < o; n++) {
        const a = e[n].type;
        a === "inline" ? i += this.renderInline(e[n].children, t, l) : typeof s[a] < "u" ? i += s[a](e, n, t, l, this) : i += this.renderToken(e, n, t)
      }
      return i
    }
  },
  js = class {
    constructor(e, t, l) {
      O(this, "tokens", []), O(this, "inlineMode", !1), O(this, "Token", gt), this.src = e, this.env = l, this.md = t
    }
  },
  ja = /\r\n?/g,
  Ja = /\0/g;

function La(e) {
  let t;
  t = e.src.replace(ja, `
`), t = t.replace(Ja, "�"), e.src = t
}

function Pa(e) {
  let t;
  e.inlineMode ? (t = new e.Token("inline", "", 0), t.content = e.src, t.map = [0, 1], t.children = [], e.tokens.push(t)) : e.md.block.parse(e.src, e.md, e.env, e.tokens)
}

function qa(e) {
  const t = e.tokens;
  let l = 0;
  for (let i = 0; i < t.length; i++) t[i].type !== "reference_definition" && (i !== l && (t[l] = t[i]), l++);
  t.length !== l && (t.length = l)
}

function Na(e) {
  const t = e.tokens;
  for (let l = 0, i = t.length; l < i; l++) {
    const s = t[l];
    s.type === "inline" && e.md.inline.parse(s.content, e.md, e.env, s.children)
  }
}

function Oa(e) {
  return /^<a[>\s]/i.test(e)
}

function Ua(e) {
  return /^<\/a\s*>/i.test(e)
}

function Wa(e) {
  const t = e.tokens;
  if (e.md.options.linkify)
    for (let l = 0, i = t.length; l < i; l++) {
      if (t[l].type !== "inline" || !e.md.linkify.test(t[l].content)) continue;
      const s = t[l].children,
        n = [];
      let o = 0;
      for (let a = s.length - 1; a >= 0; a--) {
        const r = s[a];
        if (r.type === "link_close") {
          for (a--; s[a].level !== r.level && s[a].type !== "link_open";) a--;
          continue
        }
        if (r.type === "html_inline" && (Oa(r.content) && o > 0 && o--, Ua(r.content) && o++), !(o > 0) && r.type === "text" && e.md.linkify.test(r.content)) {
          const d = r.content;
          let p = e.md.linkify.match(d);
          const v = [];
          let y = r.level,
            g = 0;
          p.length > 0 && p[0].index === 0 && a > 0 && s[a - 1].type === "text_special" && (p = p.slice(1));
          for (let h = 0; h < p.length; h++) {
            const $ = p[h].url,
              R = e.md.normalizeLink($);
            if (!e.md.validateLink(R)) continue;
            let z = p[h].text;
            p[h].schema ? p[h].schema === "mailto:" && !/^mailto:/i.test(z) ? z = e.md.normalizeLinkText(`mailto:${z}`).replace(/^mailto:/, "") : z = e.md.normalizeLinkText(z) : z = e.md.normalizeLinkText(`http://${z}`).replace(/^http:\/\//, "");
            const T = p[h].index;
            if (T > g) {
              const M = new e.Token("text", "", 0);
              M.content = d.slice(g, T), M.level = y, v.push(M)
            }
            const B = new e.Token("link_open", "a", 1);
            B.attrs = [
              ["href", R]
            ], B.level = y++, B.markup = "linkify", B.info = "auto", v.push(B);
            const D = new e.Token("text", "", 0);
            D.content = z, D.level = y, v.push(D);
            const A = new e.Token("link_close", "a", -1);
            A.level = --y, A.markup = "linkify", A.info = "auto", v.push(A), g = p[h].lastIndex
          }
          if (g < d.length) {
            const h = new e.Token("text", "", 0);
            h.content = d.slice(g), h.level = y, v.push(h)
          }
          n.push({
            index: a,
            nodes: v
          })
        }
      }
      if (n.length > 0) {
        let a = s.length;
        for (const v of n) a += v.nodes.length - 1;
        const r = new Array(a);
        let d = 0,
          p = 0;
        n.reverse();
        for (let v = 0; v < s.length; v++) {
          const y = n[d];
          if ((y == null ? void 0 : y.index) === v) {
            for (const g of y.nodes) r[p++] = g;
            d++
          } else r[p++] = s[v]
        }
        t[l].children = r
      }
    }
}
var Js = /\+-|\.\.|\?\?\?\?|!!!!|,,|--/,
  Za = /\((c|tm|r)\)/i,
  Ha = /\((c|tm|r)\)/gi,
  Xa = {
    c: "©",
    r: "®",
    tm: "™"
  };

function Ka(e, t) {
  return Xa[t.toLowerCase()]
}

function Va(e) {
  let t = 0;
  for (let l = e.length - 1; l >= 0; l--) {
    const i = e[l];
    i.type === "text" && !t && (i.content = i.content.replace(Ha, Ka)), i.type === "link_open" && i.info === "auto" && t--, i.type === "link_close" && i.info === "auto" && t++
  }
}

function Ya(e) {
  let t = 0;
  for (let l = e.length - 1; l >= 0; l--) {
    const i = e[l];
    i.type === "text" && !t && Js.test(i.content) && (i.content = i.content.replace(/\+-/g, "±").replace(/\.{2,}/g, "…").replace(/([?!])…/g, "$1..").replace(/([?!]){4,}/g, "$1$1$1").replace(/,{2,}/g, ",").replace(/(^|[^-])---(?=[^-]|$)/gm, "$1—").replace(/(^|\s)--(?=\s|$)/gm, "$1–").replace(/(^|[^-\s])--(?=[^-\s]|$)/gm, "$1–")), i.type === "link_open" && i.info === "auto" && t--, i.type === "link_close" && i.info === "auto" && t++
  }
}

function Ga(e) {
  let t;
  if (e.md.options.typographer)
    for (t = e.tokens.length - 1; t >= 0; t--) e.tokens[t].type === "inline" && (Za.test(e.tokens[t].content) && Va(e.tokens[t].children), Js.test(e.tokens[t].content) && Ya(e.tokens[t].children))
}
var Qa = /['"]/,
  is = /['"]/g,
  as = "’",
  eo = 1e3;

function os(e, t, l) {
  for (; e.length > l;) {
    const i = e.pop();
    i.isSingleQuote ? t.single = i.prevSameQuoteIdx : t.double = i.prevSameQuoteIdx
  }
}

function mn(e, t, l, i) {
  e[t] || (e[t] = []), e[t].push({
    pos: l,
    ch: i
  })
}

function to(e, t) {
  let l = "",
    i = 0;
  t.sort((s, n) => s.pos - n.pos);
  for (let s = 0; s < t.length; s++) {
    const n = t[s];
    l += e.slice(i, n.pos) + n.ch, i = n.pos + 1
  }
  return l + e.slice(i)
}

function no(e, t) {
  let l;
  const i = [],
    s = {
      single: -1,
      double: -1
    },
    n = {};
  for (let o = 0; o < e.length; o++) {
    const a = e[o],
      r = e[o].level;
    for (l = i.length - 1; l >= 0 && !(i[l].level <= r); l--);
    if (os(i, s, l + 1), a.type !== "text") continue;
    const d = a.content;
    let p = 0;
    const v = d.length;
    e: for (; p < v;) {
      is.lastIndex = p;
      const y = is.exec(d);
      if (!y) break;
      let g = !0,
        h = !0;
      p = y.index + 1;
      const $ = y[0] === "'";
      let R = 32;
      if (y.index - 1 >= 0) R = d.charCodeAt(y.index - 1);
      else
        for (l = o - 1; l >= 0 && !(e[l].type === "softbreak" || e[l].type === "hardbreak"); l--)
          if (e[l].content) {
            R = e[l].content.charCodeAt(e[l].content.length - 1);
            break
          } let z = 32;
      if (p < v) z = d.charCodeAt(p);
      else
        for (l = o + 1; l < e.length && !(e[l].type === "softbreak" || e[l].type === "hardbreak"); l++)
          if (e[l].content) {
            z = e[l].content.charCodeAt(0);
            break
          } const T = en(R) || Qt(R),
        B = en(z) || Qt(z),
        D = Gt(R),
        A = Gt(z);
      if (A ? g = !1 : B && (D || T || (g = !1)), D ? h = !1 : T && (A || B || (h = !1)), z === 34 && y[0] === '"' && R >= 48 && R <= 57 && (h = g = !1), g && h && (g = T, h = B), !g && !h) {
        $ && mn(n, o, y.index, as);
        continue
      }
      if (h && (l = $ ? s.single : s.double, l >= 0 && i[l].level === r)) {
        const M = i[l];
        let Z, H;
        $ ? (Z = t.md.options.quotes[2], H = t.md.options.quotes[3]) : (Z = t.md.options.quotes[0], H = t.md.options.quotes[1]), mn(n, o, y.index, H), mn(n, M.tokenIdx, M.contentPos, Z), os(i, s, l);
        continue e
      }
      if (g) {
        if (i.length >= eo) return;
        i.push({
          tokenIdx: o,
          contentPos: y.index,
          isSingleQuote: $,
          level: r,
          prevSameQuoteIdx: $ ? s.single : s.double
        }), $ ? s.single = i.length - 1 : s.double = i.length - 1
      } else h && $ && mn(n, o, y.index, as)
    }
  }
  Object.keys(n).forEach(function(o) {
    const a = Number(o);
    e[a].content = to(e[a].content, n[o])
  })
}

function lo(e) {
  if (e.md.options.typographer)
    for (let t = e.tokens.length - 1; t >= 0; t--) e.tokens[t].type !== "inline" || !Qa.test(e.tokens[t].content) || no(e.tokens[t].children, e)
}

function so(e) {
  let t, l;
  const i = e.length;
  for (t = 0; t < i; t++) e[t].type === "text_special" && (e[t].type = "text");
  for (t = l = 0; t < i; t++) e[t].type === "text" && t + 1 < i && e[t + 1].type === "text" ? e[t + 1].content = e[t].content + e[t + 1].content : (t !== l && (e[l] = e[t]), l++);
  t !== l && (e.length = l)
}

function io(e) {
  let t, l;
  const i = e.tokens,
    s = i.length;
  for (let n = 0; n < s; n++) {
    if (i[n].type !== "inline") continue;
    const o = i[n].children,
      a = o.length;
    for (t = 0; t < a; t++) o[t].type === "text_special" && (o[t].type = "text"), o[t].children && so(o[t].children);
    for (t = l = 0; t < a; t++) o[t].type === "text" && t + 1 < a && o[t + 1].type === "text" ? o[t + 1].content = o[t].content + o[t + 1].content : (t !== l && (o[l] = o[t]), l++);
    t !== l && (o.length = l)
  }
}
var Gn = [
    ["normalize", La],
    ["block", Pa],
    ["strip_references", qa],
    ["inline", Na],
    ["linkify", Wa],
    ["replacements", Ga],
    ["smartquotes", lo],
    ["text_join", io]
  ],
  Ls = class {
    constructor() {
      O(this, "ruler", new nn), O(this, "State", js);
      for (let e = 0; e < Gn.length; e++) this.ruler.push(Gn[e][0], Gn[e][1])
    }
    process(e) {
      const t = this.ruler.getRules("");
      for (let l = 0, i = t.length; l < i; l++) t[l](e)
    }
  },
  Ps = class {
    constructor(e, t, l, i) {
      O(this, "bMarks", []), O(this, "eMarks", []), O(this, "tShift", []), O(this, "sCount", []), O(this, "bsCount", []), O(this, "blkIndent", 0), O(this, "line", 0), O(this, "lineMax", 0), O(this, "tight", !1), O(this, "listIndent", -1), O(this, "parentType", "root"), O(this, "level", 0), O(this, "Token", gt), this.src = e, this.md = t, this.env = l, this.tokens = i;
      const s = this.src;
      for (let n = 0, o = 0, a = 0, r = 0, d = s.length, p = !1; o < d; o++) {
        const v = s.charCodeAt(o);
        if (!p)
          if (ce(v)) {
            a++, v === 9 ? r += 4 - r % 4 : r++;
            continue
          } else p = !0;
        (v === 10 || o === d - 1) && (v !== 10 && o++, this.bMarks.push(n), this.eMarks.push(o), this.tShift.push(a), this.sCount.push(r), this.bsCount.push(0), p = !1, a = 0, r = 0, n = o + 1)
      }
      this.bMarks.push(s.length), this.eMarks.push(s.length), this.tShift.push(0), this.sCount.push(0), this.bsCount.push(0), this.lineMax = this.bMarks.length - 1
    }
    push(e, t, l) {
      const i = new gt(e, t, l);
      return i.block = !0, l < 0 && this.level--, i.level = this.level, l > 0 && this.level++, this.tokens.push(i), i
    }
    isEmpty(e) {
      return this.bMarks[e] + this.tShift[e] >= this.eMarks[e]
    }
    skipEmptyLines(e) {
      for (let t = this.lineMax; e < t && !(this.bMarks[e] + this.tShift[e] < this.eMarks[e]); e++);
      return e
    }
    skipSpaces(e) {
      for (let t = this.src.length; e < t && ce(this.src.charCodeAt(e)); e++);
      return e
    }
    skipSpacesBack(e, t) {
      if (e <= t) return e;
      for (; e > t;)
        if (!ce(this.src.charCodeAt(--e))) return e + 1;
      return e
    }
    skipChars(e, t) {
      for (let l = this.src.length; e < l && this.src.charCodeAt(e) === t; e++);
      return e
    }
    skipCharsBack(e, t, l) {
      if (e <= l) return e;
      for (; e > l;)
        if (t !== this.src.charCodeAt(--e)) return e + 1;
      return e
    }
    getLines(e, t, l, i) {
      if (e >= t) return "";
      const s = new Array(t - e);
      for (let n = 0, o = e; o < t; o++, n++) {
        let a = 0;
        const r = this.bMarks[o];
        let d = r,
          p;
        for (o + 1 < t || i ? p = this.eMarks[o] + 1 : p = this.eMarks[o]; d < p && a < l;) {
          const v = this.src.charCodeAt(d);
          if (ce(v)) v === 9 ? a += 4 - (a + this.bsCount[o]) % 4 : a++;
          else if (d - r < this.tShift[o]) a++;
          else break;
          d++
        }
        a > l ? s[n] = new Array(a - l + 1).join(" ") + this.src.slice(d, p) : s[n] = this.src.slice(d, p)
      }
      return s.join("")
    }
  },
  ao = 65536;

function Qn(e, t) {
  const l = e.bMarks[t] + e.tShift[t],
    i = e.eMarks[t];
  return e.src.slice(l, i)
}

function rs(e) {
  const t = [],
    l = e.length;
  let i = 0,
    s = e.charCodeAt(i),
    n = !1,
    o = 0,
    a = "";
  for (; i < l;) s === 124 && (n ? (a += e.substring(o, i - 1), o = i) : (t.push(a + e.substring(o, i)), a = "", o = i + 1)), n = s === 92, i++, s = e.charCodeAt(i);
  return t.push(a + e.substring(o)), t
}

function oo(e, t, l, i) {
  if (t + 2 > l) return !1;
  let s = t + 1;
  if (e.sCount[s] < e.blkIndent || e.sCount[s] - e.blkIndent >= 4) return !1;
  let n = e.bMarks[s] + e.tShift[s];
  if (n >= e.eMarks[s]) return !1;
  const o = e.src.charCodeAt(n++);
  if (o !== 124 && o !== 45 && o !== 58 || n >= e.eMarks[s]) return !1;
  const a = e.src.charCodeAt(n++);
  if (a !== 124 && a !== 45 && a !== 58 && !ce(a) || o === 45 && ce(a)) return !1;
  for (; n < e.eMarks[s];) {
    const D = e.src.charCodeAt(n);
    if (D !== 124 && D !== 45 && D !== 58 && !ce(D)) return !1;
    n++
  }
  let r = Qn(e, t + 1),
    d = r.split("|");
  const p = [];
  for (let D = 0; D < d.length; D++) {
    const A = d[D].trim();
    if (!A) {
      if (D === 0 || D === d.length - 1) continue;
      return !1
    }
    if (!/^:?-+:?$/.test(A)) return !1;
    A.charCodeAt(A.length - 1) === 58 ? p.push(A.charCodeAt(0) === 58 ? "center" : "right") : A.charCodeAt(0) === 58 ? p.push("left") : p.push("")
  }
  if (r = Qn(e, t).trim(), r.indexOf("|") === -1 || e.sCount[t] - e.blkIndent >= 4) return !1;
  d = rs(r), d.length && d[0] === "" && d.shift(), d.length && d[d.length - 1] === "" && d.pop();
  const v = d.length;
  if (v === 0 || v !== p.length) return !1;
  if (i) return !0;
  const y = e.parentType;
  e.parentType = "table";
  const g = e.md.block.ruler.getRules("blockquote"),
    h = e.push("table_open", "table", 1),
    $ = [t, 0];
  h.map = $;
  const R = e.push("thead_open", "thead", 1);
  R.map = [t, t + 1];
  const z = e.push("tr_open", "tr", 1);
  z.map = [t, t + 1];
  for (let D = 0; D < d.length; D++) {
    const A = e.push("th_open", "th", 1);
    p[D] && (A.attrs = [
      ["style", `text-align:${p[D]}`]
    ]);
    const M = e.push("inline", "", 0);
    M.content = d[D].trim(), M.children = [], e.push("th_close", "th", -1)
  }
  e.push("tr_close", "tr", -1), e.push("thead_close", "thead", -1);
  let T, B = 0;
  for (s = t + 2; s < l && !(e.sCount[s] < e.blkIndent); s++) {
    let D = !1;
    for (let M = 0, Z = g.length; M < Z; M++)
      if (g[M](e, s, l, !0)) {
        D = !0;
        break
      } if (D || (r = Qn(e, s).trim(), !r) || e.sCount[s] - e.blkIndent >= 4 || (d = rs(r), d.length && d[0] === "" && d.shift(), d.length && d[d.length - 1] === "" && d.pop(), B += v - d.length, B > ao)) break;
    if (s === t + 2) {
      const M = e.push("tbody_open", "tbody", 1);
      M.map = T = [t + 2, 0]
    }
    const A = e.push("tr_open", "tr", 1);
    A.map = [s, s + 1];
    for (let M = 0; M < v; M++) {
      const Z = e.push("td_open", "td", 1);
      p[M] && (Z.attrs = [
        ["style", `text-align:${p[M]}`]
      ]);
      const H = e.push("inline", "", 0);
      H.content = d[M] ? d[M].trim() : "", H.children = [], e.push("td_close", "td", -1)
    }
    e.push("tr_close", "tr", -1)
  }
  return T && (e.push("tbody_close", "tbody", -1), T[1] = s), e.push("table_close", "table", -1), $[1] = s, e.parentType = y, e.line = s, !0
}

function ro(e, t, l) {
  if (e.sCount[t] - e.blkIndent < 4) return !1;
  let i = t + 1,
    s = i;
  for (; i < l;) {
    if (e.isEmpty(i)) {
      i++;
      continue
    }
    if (e.sCount[i] - e.blkIndent >= 4) {
      i++, s = i;
      continue
    }
    break
  }
  e.line = s;
  const n = e.push("code_block", "code", 0);
  return n.content = e.getLines(t, s, 4 + e.blkIndent, !1) + `
`, n.map = [t, e.line], !0
}

function uo(e, t, l, i) {
  let s = e.bMarks[t] + e.tShift[t],
    n = e.eMarks[t];
  if (e.sCount[t] - e.blkIndent >= 4 || s + 3 > n) return !1;
  const o = e.src.charCodeAt(s);
  if (o !== 126 && o !== 96) return !1;
  let a = s;
  s = e.skipChars(s, o);
  let r = s - a;
  if (r < 3) return !1;
  const d = e.src.slice(a, s),
    p = e.src.slice(s, n);
  if (o === 96 && p.indexOf(String.fromCharCode(o)) >= 0) return !1;
  if (i) return !0;
  let v = t,
    y = !1;
  for (; v++, !(v >= l || (s = a = e.bMarks[v] + e.tShift[v], n = e.eMarks[v], s < n && e.sCount[v] < e.blkIndent));)
    if (e.src.charCodeAt(s) === o && !(e.sCount[v] - e.blkIndent >= 4) && (s = e.skipChars(s, o), !(s - a < r) && (s = e.skipSpaces(s), !(s < n)))) {
      y = !0;
      break
    } r = e.sCount[t], e.line = v + (y ? 1 : 0);
  const g = e.push("fence", "code", 0);
  return g.info = p, g.content = e.getLines(t + 1, v, r, !0), g.markup = d, g.map = [t, e.line], !0
}

function co(e, t, l, i) {
  let s = e.bMarks[t] + e.tShift[t],
    n = e.eMarks[t];
  const o = e.lineMax;
  if (e.sCount[t] - e.blkIndent >= 4 || e.src.charCodeAt(s) !== 62) return !1;
  if (i) return !0;
  const a = [],
    r = [],
    d = [],
    p = [],
    v = e.md.block.ruler.getRules("blockquote"),
    y = e.parentType;
  e.parentType = "blockquote";
  let g = !1,
    h;
  for (h = t; h < l; h++) {
    const B = e.sCount[h] < e.blkIndent;
    if (s = e.bMarks[h] + e.tShift[h], n = e.eMarks[h], s >= n) break;
    if (e.src.charCodeAt(s++) === 62 && !B) {
      let A = e.sCount[h] + 1,
        M, Z;
      e.src.charCodeAt(s) === 32 ? (s++, A++, Z = !1, M = !0) : e.src.charCodeAt(s) === 9 ? (M = !0, (e.bsCount[h] + A) % 4 === 3 ? (s++, A++, Z = !1) : Z = !0) : M = !1;
      let H = A;
      for (a.push(e.bMarks[h]), e.bMarks[h] = s; s < n;) {
        const X = e.src.charCodeAt(s);
        if (ce(X)) X === 9 ? H += 4 - (H + e.bsCount[h] + (Z ? 1 : 0)) % 4 : H++;
        else break;
        s++
      }
      g = s >= n, r.push(e.bsCount[h]), e.bsCount[h] = e.sCount[h] + 1 + (M ? 1 : 0), d.push(e.sCount[h]), e.sCount[h] = H - A, p.push(e.tShift[h]), e.tShift[h] = s - e.bMarks[h];
      continue
    }
    if (g) break;
    let D = !1;
    for (let A = 0, M = v.length; A < M; A++)
      if (v[A](e, h, l, !0)) {
        D = !0;
        break
      } if (D) {
      e.lineMax = h, e.blkIndent !== 0 && (a.push(e.bMarks[h]), r.push(e.bsCount[h]), p.push(e.tShift[h]), d.push(e.sCount[h]), e.sCount[h] -= e.blkIndent);
      break
    }
    a.push(e.bMarks[h]), r.push(e.bsCount[h]), p.push(e.tShift[h]), d.push(e.sCount[h]), e.sCount[h] = -1
  }
  const $ = e.blkIndent;
  e.blkIndent = 0;
  const R = e.push("blockquote_open", "blockquote", 1);
  R.markup = ">";
  const z = [t, 0];
  R.map = z, e.md.block.tokenize(e, t, h);
  const T = e.push("blockquote_close", "blockquote", -1);
  T.markup = ">", e.lineMax = o, e.parentType = y, z[1] = e.line;
  for (let B = 0; B < p.length; B++) e.bMarks[B + t] = a[B], e.tShift[B + t] = p[B], e.sCount[B + t] = d[B], e.bsCount[B + t] = r[B];
  return e.blkIndent = $, !0
}

function fo(e, t, l, i) {
  const s = e.eMarks[t];
  if (e.sCount[t] - e.blkIndent >= 4) return !1;
  let n = e.bMarks[t] + e.tShift[t];
  const o = e.src.charCodeAt(n++);
  if (o !== 42 && o !== 45 && o !== 95) return !1;
  let a = 1;
  for (; n < s;) {
    const d = e.src.charCodeAt(n++);
    if (d !== o && !ce(d)) return !1;
    d === o && a++
  }
  if (a < 3) return !1;
  if (i) return !0;
  e.line = t + 1;
  const r = e.push("hr", "hr", 0);
  return r.map = [t, e.line], r.markup = Array(a + 1).join(String.fromCharCode(o)), !0
}

function us(e, t) {
  const l = e.eMarks[t];
  let i = e.bMarks[t] + e.tShift[t];
  const s = e.src.charCodeAt(i++);
  return s !== 42 && s !== 45 && s !== 43 || i < l && !ce(e.src.charCodeAt(i)) ? -1 : i
}

function cs(e, t) {
  const l = e.bMarks[t] + e.tShift[t],
    i = e.eMarks[t];
  let s = l;
  if (s + 1 >= i) return -1;
  let n = e.src.charCodeAt(s++);
  if (n < 48 || n > 57) return -1;
  for (;;) {
    if (s >= i) return -1;
    if (n = e.src.charCodeAt(s++), n >= 48 && n <= 57) {
      if (s - l >= 10) return -1;
      continue
    }
    if (n === 41 || n === 46) break;
    return -1
  }
  return s < i && (n = e.src.charCodeAt(s), !ce(n)) ? -1 : s
}

function ho(e, t) {
  const l = e.level + 2;
  for (let i = t + 2, s = e.tokens.length - 2; i < s; i++) e.tokens[i].level === l && e.tokens[i].type === "paragraph_open" && (e.tokens[i + 2].hidden = !0, e.tokens[i].hidden = !0, i += 2)
}

function vo(e, t, l, i) {
  let s, n, o, a, r = t,
    d = !0;
  if (e.sCount[r] - e.blkIndent >= 4 || e.listIndent >= 0 && e.sCount[r] - e.listIndent >= 4 && e.sCount[r] < e.blkIndent) return !1;
  let p = !1;
  i && e.parentType === "paragraph" && e.sCount[r] >= e.blkIndent && (p = !0);
  let v, y, g;
  if ((g = cs(e, r)) >= 0) {
    if (v = !0, o = e.bMarks[r] + e.tShift[r], y = Number(e.src.slice(o, g - 1)), p && y !== 1) return !1
  } else if ((g = us(e, r)) >= 0) v = !1;
  else return !1;
  if (p && e.skipSpaces(g) >= e.eMarks[r]) return !1;
  if (i) return !0;
  const h = e.src.charCodeAt(g - 1),
    $ = e.tokens.length;
  v ? (a = e.push("ordered_list_open", "ol", 1), y !== 1 && (a.attrs = [
    ["start", y]
  ])) : a = e.push("bullet_list_open", "ul", 1);
  const R = [r, 0];
  a.map = R, a.markup = String.fromCharCode(h);
  let z = !1;
  const T = e.md.block.ruler.getRules("list"),
    B = e.parentType;
  for (e.parentType = "list"; r < l;) {
    n = g, s = e.eMarks[r];
    const D = e.sCount[r] + g - (e.bMarks[r] + e.tShift[r]);
    let A = D;
    for (; n < s;) {
      const F = e.src.charCodeAt(n);
      if (F === 9) A += 4 - (A + e.bsCount[r]) % 4;
      else if (F === 32) A++;
      else break;
      n++
    }
    const M = n;
    let Z;
    M >= s ? Z = 1 : Z = A - D, Z > 4 && (Z = 1);
    const H = D + Z;
    a = e.push("list_item_open", "li", 1), a.markup = String.fromCharCode(h);
    const X = [r, 0];
    a.map = X, v && (a.info = e.src.slice(o, g - 1));
    const oe = e.tight,
      ne = e.tShift[r],
      ee = e.sCount[r],
      te = e.listIndent;
    if (e.listIndent = e.blkIndent, e.blkIndent = H, e.tight = !0, e.tShift[r] = M - e.bMarks[r], e.sCount[r] = A, M >= s && e.isEmpty(r + 1) ? e.line = Math.min(e.line + 2, l) : e.md.block.tokenize(e, r, l), (!e.tight || z) && (d = !1), z = e.line - r > 1 && e.isEmpty(e.line - 1), e.blkIndent = e.listIndent, e.listIndent = te, e.tShift[r] = ne, e.sCount[r] = ee, e.tight = oe, a = e.push("list_item_close", "li", -1), a.markup = String.fromCharCode(h), r = e.line, X[1] = r, r >= l || e.sCount[r] < e.blkIndent || e.sCount[r] - e.blkIndent >= 4) break;
    let se = !1;
    for (let F = 0, W = T.length; F < W; F++)
      if (T[F](e, r, l, !0)) {
        se = !0;
        break
      } if (se) break;
    if (v) {
      if (g = cs(e, r), g < 0) break;
      o = e.bMarks[r] + e.tShift[r]
    } else if (g = us(e, r), g < 0) break;
    if (h !== e.src.charCodeAt(g - 1)) break
  }
  return v ? a = e.push("ordered_list_close", "ol", -1) : a = e.push("bullet_list_close", "ul", -1), a.markup = String.fromCharCode(h), R[1] = r, e.line = r, e.parentType = B, d && ho(e, $), !0
}
var el = 999;

function po(e) {
  let t = e.length;
  for (let l = 0; l < e.length - 1; l++) {
    const i = e.charCodeAt(l);
    if (i < 55296 || i > 56319) continue;
    const s = e.charCodeAt(l + 1);
    s >= 56320 && s <= 57343 && (t--, l++)
  }
  return t
}

function Zt(e, t) {
  return Math.min(e.eMarks[t] + 1, e.src.length)
}

function gn(e, t) {
  const l = e.lineMax;
  if (t >= l || e.isEmpty(t)) return -1;
  let i = !1;
  if (e.sCount[t] - e.blkIndent > 3 && (i = !0), e.sCount[t] < 0 && (i = !0), !i) {
    const s = e.md.block.ruler.getRules("reference"),
      n = e.parentType;
    e.parentType = "reference";
    let o = !1;
    for (let a = 0, r = s.length; a < r; a++)
      if (s[a](e, t, l, !0)) {
        o = !0;
        break
      } if (e.parentType = n, o) return -1
  }
  return e.bMarks[t] + e.tShift[t]
}

function mo(e, t, l, i) {
  const s = e.src;
  let n = e.bMarks[t] + e.tShift[t],
    o = t + 1;
  if (e.sCount[t] - e.blkIndent >= 4 || s.charCodeAt(n) !== 91) return !1;
  let a = Zt(e, t),
    r = "",
    d = -1,
    p = ++n;
  for (; n < a;) {
    if (r.length + n - p > el * 2) return !1;
    let M = s.charCodeAt(n);
    if (M === 91) return !1;
    if (M === 93) {
      d = n;
      break
    }
    if (M === 92 && (M = s.charCodeAt(++n)), M === 10 && n < a) {
      const Z = gn(e, o);
      if (Z < 0) return !1;
      r += s.slice(p, a), n = p = Z, a = Zt(e, o++);
      continue
    }
    n++
  }
  if (d < 0 || s.charCodeAt(d + 1) !== 58 || (r += s.slice(p, d), r.length > el && po(r) > el)) return !1;
  for (n = d + 2; n < a;) {
    const M = s.charCodeAt(n);
    if (M === 10) {
      const Z = gn(e, o);
      if (Z < 0) break;
      n = Z, a = Zt(e, o++)
    } else if (ce(M)) n++;
    else break
  }
  const v = e.md.helpers.parseLinkDestination(s, n, a);
  if (!v.ok) return !1;
  const y = e.md.normalizeLink(v.str);
  if (!e.md.validateLink(y)) return !1;
  n = v.pos;
  const g = n,
    h = a,
    $ = o;
  for (; n < a;) {
    const M = s.charCodeAt(n);
    if (M === 10) {
      const Z = gn(e, o);
      if (Z < 0) break;
      n = Z, a = Zt(e, o++)
    } else if (ce(M)) n++;
    else break
  }
  const R = n;
  let z = e.md.helpers.parseLinkTitle(s, n, a);
  for (; z.can_continue;) {
    const M = gn(e, o);
    if (M < 0) break;
    n = M, a = Zt(e, o++), z = e.md.helpers.parseLinkTitle(s, n, a, z)
  }
  let T;
  for (R !== g && z.ok ? (T = z.str, n = z.pos) : (T = "", n = g, a = h, o = $); n < a && ce(s.charCodeAt(n));) n++;
  if (n < a && s.charCodeAt(n) !== 10 && T)
    for (T = "", n = g, a = h, o = $; n < a && ce(s.charCodeAt(n));) n++;
  if (n < a && s.charCodeAt(n) !== 10) return !1;
  const B = Dn(r);
  if (!B) return !1;
  if (i) return !0;
  typeof e.env.references > "u" && (e.env.references = {}), typeof e.env.references[B] > "u" && (e.env.references[B] = {
    title: T,
    href: y
  });
  const D = e.push("reference_definition", "", 0);
  D.map = [t, o], D.hidden = !0;
  const A = Object.create(null);
  return A.label = B, D.meta = A, e.line = o, !0
}
var go = ["address", "article", "aside", "base", "basefont", "blockquote", "body", "caption", "center", "col", "colgroup", "dd", "details", "dialog", "dir", "div", "dl", "dt", "fieldset", "figcaption", "figure", "footer", "form", "frame", "frameset", "h1", "h2", "h3", "h4", "h5", "h6", "head", "header", "hr", "html", "iframe", "legend", "li", "link", "main", "menu", "menuitem", "nav", "noframes", "ol", "optgroup", "option", "p", "param", "search", "section", "summary", "table", "tbody", "td", "tfoot", "th", "thead", "title", "tr", "track", "ul"],
  ko = `<[A-Za-z][A-Za-z0-9\\-]*(?:\\s+[a-zA-Z_:][a-zA-Z0-9:._-]*(?:\\s*=\\s*(?:[^"'=<>\`\\x00-\\x20]+|'[^']*'|"[^"]*"))?)*\\s*\\/?>`,
  bo = "<\\/[A-Za-z][A-Za-z0-9\\-]*\\s*>",
  qs = new RegExp(`^(?:${ko}|${bo})`),
  vt = [
    [/^<(script|pre|style|textarea)(?=(\s|>|$))/i, /<\/(script|pre|style|textarea)>/i, !0],
    [/^<!--/, /-->/, !0],
    [/^<\?/, /\?>/, !0],
    [/^<![A-Za-z]/, />/, !0],
    [/^<!\[CDATA\[/, /\]\]>/, !0],
    [new RegExp(`^</?(${go.join("|")})(?=(\\s|/?>|$))`, "i"), /^$/, !0],
    [new RegExp(`${qs.source}\\s*$`), /^$/, !1]
  ];

function _o(e, t, l, i) {
  let s = e.bMarks[t] + e.tShift[t],
    n = e.eMarks[t];
  if (e.sCount[t] - e.blkIndent >= 4 || !e.md.options.html || e.src.charCodeAt(s) !== 60) return !1;
  let o = e.src.slice(s, n),
    a = 0;
  for (; a < vt.length && !vt[a][0].test(o); a++);
  if (a === vt.length) return !1;
  if (i) return vt[a][2];
  let r = t + 1;
  const d = vt[a][1].test("");
  if (!vt[a][1].test(o)) {
    for (; r < l && !(e.sCount[r] < e.blkIndent && (d || !e.isEmpty(r))); r++)
      if (s = e.bMarks[r] + e.tShift[r], n = e.eMarks[r], o = e.src.slice(s, n), vt[a][1].test(o)) {
        o.length !== 0 && r++;
        break
      }
  }
  e.line = r;
  const p = e.push("html_block", "", 0);
  return p.map = [t, r], p.content = e.getLines(t, r, e.blkIndent, !0), !0
}

function wo(e, t, l, i) {
  let s = e.bMarks[t] + e.tShift[t],
    n = e.eMarks[t];
  if (e.sCount[t] - e.blkIndent >= 4) return !1;
  let o = e.src.charCodeAt(s);
  if (o !== 35 || s >= n) return !1;
  let a = 1;
  for (o = e.src.charCodeAt(++s); o === 35 && s < n && a <= 6;) a++, o = e.src.charCodeAt(++s);
  if (a > 6 || s < n && !ce(o)) return !1;
  if (i) return !0;
  n = e.skipSpacesBack(n, s);
  const r = e.skipCharsBack(n, 35, s);
  r > s && ce(e.src.charCodeAt(r - 1)) && (n = r), e.line = t + 1;
  const d = e.push("heading_open", `h${a}`, 1);
  d.markup = "########".slice(0, a), d.map = [t, e.line];
  const p = e.push("inline", "", 0);
  p.content = An(e.src.slice(s, n)), p.map = [t, e.line], p.children = [];
  const v = e.push("heading_close", `h${a}`, -1);
  return v.markup = "########".slice(0, a), !0
}

function yo(e, t, l) {
  const i = e.md.block.ruler.getRules("paragraph");
  if (e.sCount[t] - e.blkIndent >= 4) return !1;
  const s = e.parentType;
  e.parentType = "paragraph";
  let n = 0,
    o, a = t + 1;
  for (; a < l && !e.isEmpty(a); a++) {
    if (e.sCount[a] - e.blkIndent > 3) continue;
    if (e.sCount[a] >= e.blkIndent) {
      let g = e.bMarks[a] + e.tShift[a];
      const h = e.eMarks[a];
      if (g < h && (o = e.src.charCodeAt(g), (o === 45 || o === 61) && (g = e.skipChars(g, o), g = e.skipSpaces(g), g >= h))) {
        n = o === 61 ? 1 : 2;
        break
      }
    }
    if (e.sCount[a] < 0) continue;
    let y = !1;
    for (let g = 0, h = i.length; g < h; g++)
      if (i[g](e, a, l, !0)) {
        y = !0;
        break
      } if (y) break
  }
  if (!n) return e.parentType = s, !1;
  const r = An(e.getLines(t, a, e.blkIndent, !1));
  e.line = a + 1;
  const d = e.push("heading_open", `h${n}`, 1);
  d.markup = String.fromCharCode(o), d.map = [t, e.line];
  const p = e.push("inline", "", 0);
  p.content = r, p.map = [t, e.line - 1], p.children = [];
  const v = e.push("heading_close", `h${n}`, -1);
  return v.markup = String.fromCharCode(o), e.parentType = s, !0
}

function xo(e, t, l) {
  const i = e.md.block.ruler.getRules("paragraph"),
    s = e.parentType;
  let n = t + 1;
  for (e.parentType = "paragraph"; n < l && !e.isEmpty(n); n++) {
    if (e.sCount[n] - e.blkIndent > 3 || e.sCount[n] < 0) continue;
    let d = !1;
    for (let p = 0, v = i.length; p < v; p++)
      if (i[p](e, n, l, !0)) {
        d = !0;
        break
      } if (d) break
  }
  const o = An(e.getLines(t, n, e.blkIndent, !1));
  e.line = n;
  const a = e.push("paragraph_open", "p", 1);
  a.map = [t, e.line];
  const r = e.push("inline", "", 0);
  return r.content = o, r.map = [t, e.line], r.children = [], e.push("paragraph_close", "p", -1), e.parentType = s, !0
}
var kn = [
    ["table", oo, ["paragraph", "reference"]],
    ["code", ro],
    ["fence", uo, ["paragraph", "reference", "blockquote", "list"]],
    ["blockquote", co, ["paragraph", "reference", "blockquote", "list"]],
    ["hr", fo, ["paragraph", "reference", "blockquote", "list"]],
    ["list", vo, ["paragraph", "reference", "blockquote"]],
    ["reference", mo],
    ["html_block", _o, ["paragraph", "reference", "blockquote"]],
    ["heading", wo, ["paragraph", "reference", "blockquote"]],
    ["lheading", yo],
    ["paragraph", xo]
  ],
  Ns = class {
    constructor() {
      O(this, "ruler", new nn), O(this, "State", Ps);
      for (let e = 0; e < kn.length; e++) this.ruler.push(kn[e][0], kn[e][1], {
        alt: (kn[e][2] || []).slice()
      })
    }
    tokenize(e, t, l) {
      const i = this.ruler.getRules(""),
        s = i.length,
        n = e.md.options.maxNesting;
      let o = t,
        a = !1;
      for (; o < l && (e.line = o = e.skipEmptyLines(o), !(o >= l || e.sCount[o] < e.blkIndent));) {
        if (e.level >= n) {
          e.line = l;
          break
        }
        const r = e.line;
        let d = !1;
        for (let p = 0; p < s; p++)
          if (d = i[p](e, o, l, !1), d) {
            if (r >= e.line) throw new Error("block rule didn't increment state.line");
            break
          } if (!d) throw new Error("none of the block rules matched");
        e.tight = !a, e.isEmpty(e.line - 1) && (a = !0), o = e.line, o < l && e.isEmpty(o) && (a = !0, o++, e.line = o)
      }
    }
    parse(e, t, l, i) {
      if (!e) return;
      const s = new this.State(e, t, l, i);
      this.tokenize(s, s.line, s.lineMax)
    }
  },
  Os = class {
    constructor(e, t, l, i) {
      O(this, "pos", 0), O(this, "level", 0), O(this, "pending", ""), O(this, "pendingLevel", 0), O(this, "cache", {}), O(this, "backticks", {}), O(this, "backticksScanned", !1), O(this, "skipHtmlSpecial", !1), O(this, "linkLevel", 0), O(this, "delimiters", []), O(this, "_prev_delimiters", []), O(this, "Token", gt), this.src = e, this.env = l, this.md = t, this.tokens = i, this.tokens_meta = Array(i.length), this.posMax = this.src.length
    }
    pushPending() {
      const e = new gt("text", "", 0);
      return e.content = this.pending, e.level = this.pendingLevel, this.tokens.push(e), this.pending = "", e
    }
    push(e, t, l) {
      this.pending && this.pushPending();
      const i = new gt(e, t, l);
      let s;
      return l < 0 && (this.level--, this.delimiters = this._prev_delimiters.pop()), i.level = this.level, l > 0 && (this.level++, this._prev_delimiters.push(this.delimiters), this.delimiters = [], s = {
        delimiters: this.delimiters
      }), this.pendingLevel = this.level, this.tokens.push(i), this.tokens_meta.push(s), i
    }
    scanDelims(e, t) {
      const l = this.posMax,
        i = this.src.charCodeAt(e);
      let s;
      if (e === 0) s = 32;
      else if (e === 1) s = this.src.charCodeAt(0), (s & 63488) === 55296 && (s = 65533);
      else if (s = this.src.charCodeAt(e - 1), (s & 64512) === 56320) {
        const h = this.src.charCodeAt(e - 2);
        s = (h & 64512) === 55296 ? 65536 + (h - 55296 << 10) + (s - 56320) : 65533
      } else(s & 64512) === 55296 && (s = 65533);
      let n = e;
      for (; n < l && this.src.charCodeAt(n) === i;) n++;
      const o = n - e;
      let a = n < l ? this.src.charCodeAt(n) : 32;
      if ((a & 64512) === 55296) {
        const h = this.src.charCodeAt(n + 1);
        a = (h & 64512) === 56320 ? 65536 + (a - 55296 << 10) + (h - 56320) : 65533
      } else(a & 64512) === 56320 && (a = 65533);
      const r = en(s) || Qt(s),
        d = en(a) || Qt(a),
        p = Gt(s),
        v = Gt(a),
        y = !v && (!d || p || r),
        g = !p && (!r || v || d);
      return {
        can_open: y && (t || !g || r),
        can_close: g && (t || !y || d),
        length: o
      }
    }
  };

function Ro(e) {
  switch (e) {
    case 10:
    case 33:
    case 35:
    case 36:
    case 37:
    case 38:
    case 42:
    case 43:
    case 45:
    case 58:
    case 60:
    case 61:
    case 62:
    case 64:
    case 91:
    case 92:
    case 93:
    case 94:
    case 95:
    case 96:
    case 123:
    case 125:
    case 126:
      return !0;
    default:
      return !1
  }
}

function Co(e, t) {
  let l = e.pos;
  for (; l < e.posMax && !Ro(e.src.charCodeAt(l));) l++;
  return l === e.pos ? !1 : (t || (e.pending += e.src.slice(e.pos, l)), e.pos = l, !0)
}

function Do(e) {
  return e >= 65 && e <= 90 || e >= 97 && e <= 122
}

function Ao(e) {
  return e >= 65 && e <= 90 || e >= 97 && e <= 122 || e >= 48 && e <= 57 || e === 43 || e === 45 || e === 46
}

function Eo(e, t) {
  if (!e.md.options.linkify || e.linkLevel > 0) return !1;
  const l = e.pos,
    i = e.posMax;
  if (l + 3 > i || e.src.charCodeAt(l) !== 58 || e.src.charCodeAt(l + 1) !== 47 || e.src.charCodeAt(l + 2) !== 47) return !1;
  const s = l - Math.min(10, e.pending.length, l);
  let n = l;
  for (; n > s && Ao(e.src.charCodeAt(n - 1));) n--;
  if (n === l || !Do(e.src.charCodeAt(n))) return !1;
  const o = l - n,
    a = e.md.linkify.matchAtStart(e.src.slice(n));
  if (!a) return !1;
  let r = a.url;
  if (r.length <= o) return !1;
  let d = r.length;
  for (; d > 0 && r.charCodeAt(d - 1) === 42;) d--;
  d !== r.length && (r = r.slice(0, d));
  const p = e.md.normalizeLink(r);
  if (!e.md.validateLink(p)) return !1;
  if (!t) {
    e.pending = e.pending.slice(0, -o);
    const v = e.push("link_open", "a", 1);
    v.attrs = [
      ["href", p]
    ], v.markup = "linkify", v.info = "auto";
    const y = e.push("text", "", 0);
    y.content = e.md.normalizeLinkText(r);
    const g = e.push("link_close", "a", -1);
    g.markup = "linkify", g.info = "auto"
  }
  return e.pos += r.length - o, !0
}

function Fo(e, t) {
  let l = e.pos;
  if (e.src.charCodeAt(l) !== 10) return !1;
  const i = e.pending.length - 1,
    s = e.posMax;
  if (!t)
    if (i >= 0 && e.pending.charCodeAt(i) === 32)
      if (i >= 1 && e.pending.charCodeAt(i - 1) === 32) {
        let n = i - 1;
        for (; n >= 1 && e.pending.charCodeAt(n - 1) === 32;) n--;
        e.pending = e.pending.slice(0, n), e.push("hardbreak", "br", 0)
      } else e.pending = e.pending.slice(0, -1), e.push("softbreak", "br", 0);
  else e.push("softbreak", "br", 0);
  for (l++; l < s && ce(e.src.charCodeAt(l));) l++;
  return e.pos = l, !0
}
var vl = [];
for (let e = 0; e < 256; e++) vl.push(0);
"\\!\"#$%&'()*+,./:;<=>?@[]^_`{|}~-".split("").forEach(function(e) {
  vl[e.charCodeAt(0)] = 1
});

function Bo(e, t) {
  let l = e.pos;
  const i = e.posMax;
  if (e.src.charCodeAt(l) !== 92 || (l++, l >= i)) return !1;
  let s = e.src.charCodeAt(l);
  if (s === 10) {
    for (t || e.push("hardbreak", "br", 0), l++; l < i && (s = e.src.charCodeAt(l), !!ce(s));) l++;
    return e.pos = l, !0
  }
  if (s === 32) {
    if (!t) {
      const a = e.push("text_special", "", 0);
      a.content = "\\", a.markup = "\\", a.info = "escape"
    }
    return e.pos = l, !0
  }
  let n = e.src[l];
  if (s >= 55296 && s <= 56319 && l + 1 < i) {
    const a = e.src.charCodeAt(l + 1);
    a >= 56320 && a <= 57343 && (n += e.src[l + 1], l++)
  }
  const o = "\\" + n;
  if (!t) {
    const a = e.push("text_special", "", 0);
    s < 256 && vl[s] !== 0 ? a.content = n : a.content = o, a.markup = o, a.info = "escape"
  }
  return e.pos = l + 1, !0
}

function $o(e) {
  const t = {};
  let l = 0;
  for (;
    (l = e.indexOf("`", l)) !== -1;) {
    const i = l;
    for (; e.charCodeAt(++l) === 96;);
    t[l - i] = i
  }
  return t
}

function So(e, t) {
  var l;
  const i = e.pos;
  if (e.src.charCodeAt(i) !== 96) return !1;
  const s = e.posMax;
  let n = i + 1;
  for (; n < s && e.src.charCodeAt(n) === 96;) n++;
  const o = e.src.slice(i, n),
    a = o.length;
  if (e.backticksScanned || (e.backticks = $o(e.src), e.backticksScanned = !0), ((l = e.backticks[a]) !== null && l !== void 0 ? l : -1) >= n) {
    let r = n,
      d;
    for (;
      (d = e.src.indexOf("`", r)) !== -1 && d < s;) {
      for (r = d + 1; e.src.charCodeAt(r) === 96;) r++;
      if (r > s) break;
      if (r - d === a) {
        if (!t) {
          const p = e.push("code_inline", "code", 0);
          p.markup = o;
          let v = e.src.slice(n, d).replace(/\n/g, " ");
          v.startsWith(" ") && v.endsWith(" ") && /[^ ]/.test(v) && (v = v.slice(1, -1)), p.content = v
        }
        return e.pos = r, !0
      }
    }
  }
  return t || (e.pending += o), e.pos = n, !0
}

function To(e, t) {
  const l = e.pos,
    i = e.src.charCodeAt(l);
  if (t || i !== 126) return !1;
  const s = e.scanDelims(e.pos, !0);
  let n = s.length;
  const o = String.fromCharCode(i);
  if (n < 2) return !1;
  let a;
  n % 2 && (a = e.push("text", "", 0), a.content = o, n--);
  for (let r = 0; r < n; r += 2) a = e.push("text", "", 0), a.content = o + o, e.delimiters.push({
    marker: i,
    length: 0,
    token: e.tokens.length - 1,
    end: -1,
    open: s.can_open,
    close: s.can_close
  });
  return e.pos += s.length, !0
}

function ds(e, t) {
  let l;
  const i = [],
    s = t.length;
  for (let n = 0; n < s; n++) {
    const o = t[n];
    if (o.marker !== 126 || o.end === -1) continue;
    const a = t[o.end];
    l = e.tokens[o.token], l.type = "s_open", l.tag = "s", l.nesting = 1, l.markup = "~~", l.content = "", l = e.tokens[a.token], l.type = "s_close", l.tag = "s", l.nesting = -1, l.markup = "~~", l.content = "", e.tokens[a.token - 1].type === "text" && e.tokens[a.token - 1].content === "~" && i.push(a.token - 1)
  }
  for (; i.length;) {
    const n = i.pop();
    let o = n + 1;
    for (; o < e.tokens.length && e.tokens[o].type === "s_close";) o++;
    o--, n !== o && (l = e.tokens[o], e.tokens[o] = e.tokens[n], e.tokens[n] = l)
  }
}

function Mo(e) {
  const t = e.tokens_meta,
    l = e.tokens_meta.length;
  ds(e, e.delimiters);
  for (let s = 0; s < l; s++) {
    var i;
    const n = (i = t[s]) === null || i === void 0 ? void 0 : i.delimiters;
    n && ds(e, n)
  }
}
var Us = {
  tokenize: To,
  postProcess: Mo
};

function Io(e, t) {
  const l = e.pos,
    i = e.src.charCodeAt(l);
  if (t || i !== 95 && i !== 42) return !1;
  const s = e.scanDelims(e.pos, i === 42);
  for (let n = 0; n < s.length; n++) {
    const o = e.push("text", "", 0);
    o.content = String.fromCharCode(i), e.delimiters.push({
      marker: i,
      length: s.length,
      token: e.tokens.length - 1,
      end: -1,
      open: s.can_open,
      close: s.can_close
    })
  }
  return e.pos += s.length, !0
}

function fs(e, t) {
  const l = t.length;
  for (let i = l - 1; i >= 0; i--) {
    const s = t[i];
    if (s.marker !== 95 && s.marker !== 42 || s.end === -1) continue;
    const n = t[s.end],
      o = i > 0 && t[i - 1].end === s.end + 1 && t[i - 1].marker === s.marker && t[i - 1].token === s.token - 1 && t[s.end + 1].token === n.token + 1,
      a = String.fromCharCode(s.marker),
      r = e.tokens[s.token];
    r.type = o ? "strong_open" : "em_open", r.tag = o ? "strong" : "em", r.nesting = 1, r.markup = o ? a + a : a, r.content = "";
    const d = e.tokens[n.token];
    d.type = o ? "strong_close" : "em_close", d.tag = o ? "strong" : "em", d.nesting = -1, d.markup = o ? a + a : a, d.content = "", o && (e.tokens[t[i - 1].token].content = "", e.tokens[t[s.end + 1].token].content = "", i--)
  }
}

function zo(e) {
  const t = e.tokens_meta,
    l = e.tokens_meta.length;
  fs(e, e.delimiters);
  for (let s = 0; s < l; s++) {
    var i;
    const n = (i = t[s]) === null || i === void 0 ? void 0 : i.delimiters;
    n && fs(e, n)
  }
}
var Ws = {
  tokenize: Io,
  postProcess: zo
};

function jo(e, t) {
  let l, i, s, n, o = "",
    a = "",
    r = e.pos,
    d = !0;
  if (e.src.charCodeAt(e.pos) !== 91) return !1;
  const p = e.pos,
    v = e.posMax,
    y = e.pos + 1,
    g = e.md.helpers.parseLinkLabel(e, e.pos, !0);
  if (g < 0) return !1;
  let h = g + 1;
  if (h < v && e.src.charCodeAt(h) === 40) {
    for (d = !1, h++; h < v && (l = e.src.charCodeAt(h), !(!ce(l) && l !== 10)); h++);
    if (h >= v) return !1;
    if (r = h, s = e.md.helpers.parseLinkDestination(e.src, h, e.posMax), s.ok) {
      for (o = e.md.normalizeLink(s.str), e.md.validateLink(o) ? h = s.pos : o = "", r = h; h < v && (l = e.src.charCodeAt(h), !(!ce(l) && l !== 10)); h++);
      if (s = e.md.helpers.parseLinkTitle(e.src, h, e.posMax), h < v && r !== h && s.ok)
        for (a = s.str, h = s.pos; h < v && (l = e.src.charCodeAt(h), !(!ce(l) && l !== 10)); h++);
    }(h >= v || e.src.charCodeAt(h) !== 41) && (d = !0), h++
  }
  if (d) {
    if (typeof e.env.references > "u") return !1;
    if (h < v && e.src.charCodeAt(h) === 91 ? (r = h + 1, h = e.md.helpers.parseLinkLabel(e, h), h >= 0 ? i = e.src.slice(r, h++) : h = g + 1) : h = g + 1, i || (i = e.src.slice(y, g)), i = Dn(i), n = e.env.references[i], !n) return e.pos = p, !1;
    o = n.href, a = n.title
  }
  if (!t) {
    e.pos = y, e.posMax = g;
    const $ = e.push("link_open", "a", 1),
      R = [
        ["href", o]
      ];
    if ($.attrs = R, a && R.push(["title", a]), i) {
      const z = Object.create(null);
      z.label = i, $.meta = z
    }
    e.linkLevel++, e.md.inline.tokenize(e), e.linkLevel--, e.push("link_close", "a", -1)
  }
  return e.pos = h, e.posMax = v, !0
}

function Jo(e, t) {
  let l, i, s, n, o, a, r, d, p = "";
  const v = e.pos,
    y = e.posMax;
  if (e.src.charCodeAt(e.pos) !== 33 || e.src.charCodeAt(e.pos + 1) !== 91) return !1;
  const g = e.pos + 2,
    h = e.md.helpers.parseLinkLabel(e, e.pos + 1, !1);
  if (h < 0) return !1;
  if (n = h + 1, n < y && e.src.charCodeAt(n) === 40) {
    for (n++; n < y && (l = e.src.charCodeAt(n), !(!ce(l) && l !== 10)); n++);
    if (n >= y) return !1;
    for (d = n, a = e.md.helpers.parseLinkDestination(e.src, n, e.posMax), a.ok && (p = e.md.normalizeLink(a.str), e.md.validateLink(p) ? n = a.pos : p = ""), d = n; n < y && (l = e.src.charCodeAt(n), !(!ce(l) && l !== 10)); n++);
    if (a = e.md.helpers.parseLinkTitle(e.src, n, e.posMax), n < y && d !== n && a.ok)
      for (r = a.str, n = a.pos; n < y && (l = e.src.charCodeAt(n), !(!ce(l) && l !== 10)); n++);
    else r = "";
    if (n >= y || e.src.charCodeAt(n) !== 41) return e.pos = v, !1;
    n++
  } else {
    if (typeof e.env.references > "u") return !1;
    if (n < y && e.src.charCodeAt(n) === 91 ? (d = n + 1, n = e.md.helpers.parseLinkLabel(e, n), n >= 0 ? s = e.src.slice(d, n++) : n = h + 1) : n = h + 1, s || (s = e.src.slice(g, h)), s = Dn(s), o = e.env.references[s], !o) return e.pos = v, !1;
    p = o.href, r = o.title
  }
  if (!t) {
    i = e.src.slice(g, h);
    const $ = [];
    e.md.inline.parse(i, e.md, e.env, $);
    const R = e.push("image", "img", 0),
      z = [
        ["src", p],
        ["alt", ""]
      ];
    if (R.attrs = z, R.children = $, R.content = i, r && z.push(["title", r]), s) {
      const T = Object.create(null);
      T.label = s, R.meta = T
    }
  }
  return e.pos = n, e.posMax = y, !0
}
var Lo = /^([a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*)$/,
  Po = /^([a-zA-Z][a-zA-Z0-9+.-]{1,31}):([^<>\x00-\x20]*)$/;

function qo(e, t) {
  let l = e.pos;
  if (e.src.charCodeAt(l) !== 60) return !1;
  const i = e.pos,
    s = e.posMax;
  for (;;) {
    if (++l >= s) return !1;
    const o = e.src.charCodeAt(l);
    if (o === 60) return !1;
    if (o === 62) break
  }
  const n = e.src.slice(i + 1, l);
  if (Po.test(n)) {
    const o = e.md.normalizeLink(n);
    if (!e.md.validateLink(o)) return !1;
    if (!t) {
      const a = e.push("link_open", "a", 1);
      a.attrs = [
        ["href", o]
      ], a.markup = "autolink", a.info = "auto";
      const r = e.push("text", "", 0);
      r.content = e.md.normalizeLinkText(n);
      const d = e.push("link_close", "a", -1);
      d.markup = "autolink", d.info = "auto"
    }
    return e.pos += n.length + 2, !0
  }
  if (Lo.test(n)) {
    const o = e.md.normalizeLink(`mailto:${n}`);
    if (!e.md.validateLink(o)) return !1;
    if (!t) {
      const a = e.push("link_open", "a", 1);
      a.attrs = [
        ["href", o]
      ], a.markup = "autolink", a.info = "auto";
      const r = e.push("text", "", 0);
      r.content = e.md.normalizeLinkText(n);
      const d = e.push("link_close", "a", -1);
      d.markup = "autolink", d.info = "auto"
    }
    return e.pos += n.length + 2, !0
  }
  return !1
}

function No(e) {
  return /^<a[>\s]/i.test(e)
}

function Oo(e) {
  return /^<\/a\s*>/i.test(e)
}

function Zs(e) {
  const t = e | 32;
  return t >= 97 && t <= 122
}

function Uo(e, t) {
  const l = e.src;
  let i, s;
  if (l.startsWith("<!--", t)) {
    if (l.startsWith(">", t + 4)) return t + 5;
    if (l.startsWith("->", t + 4)) return t + 6;
    i = t + 4, s = "-->"
  } else if (l.startsWith("<![CDATA[", t)) i = t + 9, s = "]]>";
  else if (l.charCodeAt(t + 1) === 63) i = t + 2, s = "?>";
  else if (Zs(l.charCodeAt(t + 2))) i = t + 3, s = ">";
  else return -1;
  if (e.skipHtmlSpecial) return -1;
  const n = l.indexOf(s, i);
  return n < 0 ? (e.skipHtmlSpecial = !0, -1) : n + s.length
}

function Wo(e, t) {
  if (!e.md.options.html) return !1;
  const l = e.posMax,
    i = e.pos;
  if (e.src.charCodeAt(i) !== 60 || i + 2 >= l) return !1;
  let s;
  const n = e.src.charCodeAt(i + 1);
  if (n === 33 || n === 63) s = Uo(e, i);
  else if (n === 47 || Zs(n)) {
    const o = e.src.slice(i).match(qs);
    s = o ? i + o[0].length : -1
  } else return !1;
  if (s < 0) return !1;
  if (!t) {
    const o = e.push("html_inline", "", 0);
    o.content = e.src.slice(i, s), No(o.content) && e.linkLevel++, Oo(o.content) && e.linkLevel--
  }
  return e.pos = s, !0
}
var Zo = /^&#((?:x[a-f0-9]{1,6}|[0-9]{1,7}));/i,
  Ho = /^&([a-z][a-z0-9]{1,31});/i;

function Xo(e, t) {
  const l = e.pos,
    i = e.posMax;
  if (e.src.charCodeAt(l) !== 38 || l + 1 >= i) return !1;
  if (e.src.charCodeAt(l + 1) === 35) {
    const s = e.src.slice(l).match(Zo);
    if (s) {
      if (!t) {
        const n = s[1][0].toLowerCase() === "x" ? parseInt(s[1].slice(1), 16) : parseInt(s[1], 10),
          o = e.push("text_special", "", 0);
        o.content = hl(n) ? Yt(n) : Yt(65533), o.markup = s[0], o.info = "entity"
      }
      return e.pos += s[0].length, !0
    }
  } else {
    const s = e.src.slice(l).match(Ho);
    if (s) {
      const n = xs(s[0]);
      if (n !== s[0]) {
        if (!t) {
          const o = e.push("text_special", "", 0);
          o.content = n, o.markup = s[0], o.info = "entity"
        }
        return e.pos += s[0].length, !0
      }
    }
  }
  return !1
}

function hs(e) {
  const t = {},
    l = e.length;
  if (!l) return;
  let i = 0,
    s = -2;
  const n = [];
  for (let o = 0; o < l; o++) {
    const a = e[o];
    if (n.push(0), (e[i].marker !== a.marker || s !== a.token - 1) && (i = o), s = a.token, a.length = a.length || 0, !a.close) continue;
    t.hasOwnProperty(a.marker) || (t[a.marker] = [-1, -1, -1, -1, -1, -1]);
    const r = t[a.marker][(a.open ? 3 : 0) + a.length % 3];
    let d = i - n[i] - 1,
      p = d;
    for (; d > r; d -= n[d] + 1) {
      const v = e[d];
      if (v.marker === a.marker && v.open && v.end < 0) {
        let y = !1;
        if ((v.close || a.open) && (v.length + a.length) % 3 === 0 && (v.length % 3 !== 0 || a.length % 3 !== 0) && (y = !0), !y) {
          const g = d > 0 && !e[d - 1].open ? n[d - 1] + 1 : 0;
          n[o] = o - d + g, n[d] = g, a.open = !1, v.end = o, v.close = !1, p = -1, s = -2;
          break
        }
      }
    }
    p !== -1 && (t[a.marker][(a.open ? 3 : 0) + (a.length || 0) % 3] = p)
  }
}

function Ko(e) {
  const t = e.tokens_meta,
    l = e.tokens_meta.length;
  hs(e.delimiters);
  for (let s = 0; s < l; s++) {
    var i;
    const n = (i = t[s]) === null || i === void 0 ? void 0 : i.delimiters;
    n && hs(n)
  }
}

function Vo(e) {
  let t, l, i = 0;
  const s = e.tokens,
    n = e.tokens.length;
  for (t = l = 0; t < n; t++) s[t].nesting < 0 && i--, s[t].level = i, s[t].nesting > 0 && i++, s[t].type === "text" && t + 1 < n && s[t + 1].type === "text" ? s[t + 1].content = s[t].content + s[t + 1].content : (t !== l && (s[l] = s[t]), l++);
  t !== l && (s.length = l)
}
var tl = [
    ["text", Co],
    ["linkify", Eo],
    ["newline", Fo],
    ["escape", Bo],
    ["backticks", So],
    ["strikethrough", Us.tokenize],
    ["emphasis", Ws.tokenize],
    ["link", jo],
    ["image", Jo],
    ["autolink", qo],
    ["html_inline", Wo],
    ["entity", Xo]
  ],
  nl = [
    ["balance_pairs", Ko],
    ["strikethrough", Us.postProcess],
    ["emphasis", Ws.postProcess],
    ["fragments_join", Vo]
  ],
  Hs = class {
    constructor() {
      O(this, "ruler", new nn), O(this, "ruler2", new nn), O(this, "State", Os);
      for (let e = 0; e < tl.length; e++) this.ruler.push(tl[e][0], tl[e][1]);
      for (let e = 0; e < nl.length; e++) this.ruler2.push(nl[e][0], nl[e][1])
    }
    skipToken(e) {
      const t = e.pos,
        l = this.ruler.getRules(""),
        i = l.length,
        s = e.md.options.maxNesting,
        n = e.cache;
      if (typeof n[t] < "u") {
        e.pos = n[t];
        return
      }
      let o = !1;
      if (e.level < s) {
        for (let a = 0; a < i; a++)
          if (e.level++, o = l[a](e, !0), e.level--, o) {
            if (t >= e.pos) throw new Error("inline rule didn't increment state.pos");
            break
          }
      } else e.pos = e.posMax;
      o || e.pos++, n[t] = e.pos
    }
    tokenize(e) {
      const t = this.ruler.getRules(""),
        l = t.length,
        i = e.posMax,
        s = e.md.options.maxNesting;
      for (; e.pos < i;) {
        const n = e.pos;
        let o = !1;
        if (e.level < s) {
          for (let a = 0; a < l; a++)
            if (o = t[a](e, !1), o) {
              if (n >= e.pos) throw new Error("inline rule didn't increment state.pos");
              break
            }
        }
        if (o) {
          if (e.pos >= i) break;
          continue
        }
        e.pending += e.src[e.pos++]
      }
      e.pending && e.pushPending()
    }
    parse(e, t, l, i) {
      const s = new this.State(e, t, l, i);
      this.tokenize(s);
      const n = this.ruler2.getRules(""),
        o = n.length;
      for (let a = 0; a < o; a++) n[a](s)
    }
  },
  Yo = {
    default: {
      options: {
        html: !1,
        xhtmlOut: !1,
        breaks: !1,
        langPrefix: "language-",
        linkify: !1,
        typographer: !1,
        quotes: "“”‘’",
        highlight: null,
        maxNesting: 100
      },
      components: {
        core: {},
        block: {},
        inline: {}
      }
    },
    zero: {
      options: {
        html: !1,
        xhtmlOut: !1,
        breaks: !1,
        langPrefix: "language-",
        linkify: !1,
        typographer: !1,
        quotes: "“”‘’",
        highlight: null,
        maxNesting: 20
      },
      components: {
        core: {
          rules: ["normalize", "block", "strip_references", "inline", "text_join"]
        },
        block: {
          rules: ["paragraph"]
        },
        inline: {
          rules: ["text"],
          rules2: ["balance_pairs", "fragments_join"]
        }
      }
    },
    commonmark: {
      options: {
        html: !0,
        xhtmlOut: !0,
        breaks: !1,
        langPrefix: "language-",
        linkify: !1,
        typographer: !1,
        quotes: "“”‘’",
        highlight: null,
        maxNesting: 20
      },
      components: {
        core: {
          rules: ["normalize", "block", "strip_references", "inline", "text_join"]
        },
        block: {
          rules: ["blockquote", "code", "fence", "heading", "hr", "html_block", "lheading", "list", "reference", "paragraph"]
        },
        inline: {
          rules: ["autolink", "backticks", "emphasis", "entity", "escape", "html_inline", "image", "link", "newline", "text"],
          rules2: ["balance_pairs", "emphasis", "fragments_join"]
        }
      }
    }
  },
  Go = /^(vbscript|javascript|file|data):/,
  Qo = /^data:image\/(gif|png|jpeg|webp);/,
  vs = ["http:", "https:", "mailto:"],
  Xe = class {
    validateLink(e) {
      const t = e.trim().toLowerCase();
      return Go.test(t) ? Qo.test(t) : !0
    }
    normalizeLink(e) {
      const t = rl(e, !0);
      if (t.hostname && (!t.protocol || vs.indexOf(t.protocol) >= 0)) try {
        t.hostname = ns.toASCII(t.hostname)
      } catch {}
      return t.auth && (t.auth = Ye(t.auth)), t.hostname && (t.hostname = Ye(t.hostname)), t.pathname && (t.pathname = Ye(t.pathname)), t.search && (t.search = Ye(t.search)), t.hash && (t.hash = Ye(t.hash)), ol(t)
    }
    normalizeLinkText(e) {
      const t = rl(e, !0);
      if (t.hostname && (!t.protocol || vs.indexOf(t.protocol) >= 0)) try {
        t.hostname = ns.toUnicode(t.hostname)
      } catch {}
      return St(ol(t), St.defaultChars + "%")
    }
    constructor(...e) {
      O(this, "inline", new Hs), O(this, "block", new Ns), O(this, "core", new Ls), O(this, "renderer", new zs), O(this, "linkify", new aa), O(this, "utils", ka), O(this, "helpers", Object.assign({}, Ma));
      const [t, l] = e;
      typeof t == "string" ? (this.configure(t), l && this.set(l)) : (this.configure("default"), this.set(t || {}))
    }
    set(e) {
      return Object.assign(this.options, e), this
    }
    configure(e) {
      let t;
      if (typeof e == "string") {
        const s = e;
        if (t = Yo[s], !t) throw new Error(`Wrong 'markdown-it' preset "${s}", check name`)
      } else t = e;
      if (!t) throw new Error("Wrong `markdown-it` preset, can't be empty");
      t.options && (this.options = {
        ...t.options
      });
      const l = t.components;
      if (l) {
        var i;
        ["core", "block", "inline"].forEach(n => {
          var o;
          const a = (o = l[n]) === null || o === void 0 ? void 0 : o.rules;
          a && this[n].ruler.enableOnly(a)
        });
        const s = (i = l.inline) === null || i === void 0 ? void 0 : i.rules2;
        s && this.inline.ruler2.enableOnly(s)
      }
      return this
    }
    enable(e, t = !1) {
      let l = [];
      Array.isArray(e) || (e = [e]), ["core", "block", "inline"].forEach(s => {
        l = l.concat(this[s].ruler.enable(e, !0))
      }), l = l.concat(this.inline.ruler2.enable(e, !0));
      const i = e.filter(s => l.indexOf(s) < 0);
      if (i.length && !t) throw new Error(`MarkdownIt. Failed to enable unknown rule(s): ${i}`);
      return this
    }
    disable(e, t = !1) {
      let l = [];
      Array.isArray(e) || (e = [e]), ["core", "block", "inline"].forEach(s => {
        l = l.concat(this[s].ruler.disable(e, !0))
      }), l = l.concat(this.inline.ruler2.disable(e, !0));
      const i = e.filter(s => l.indexOf(s) < 0);
      if (i.length && !t) throw new Error(`MarkdownIt. Failed to disable unknown rule(s): ${i}`);
      return this
    }
    use(e, ...t) {
      return e.apply(e, [this, ...t]), this
    }
    parse(e, t) {
      if (typeof e != "string") throw new Error("Input data should be a String");
      const l = new this.core.State(e, this, t);
      return this.core.process(l), l.tokens
    }
    render(e, t = {}) {
      return this.renderer.render(this.parse(e, t), this.options, t)
    }
    parseInline(e, t) {
      const l = new this.core.State(e, this, t);
      return l.inlineMode = !0, this.core.process(l), l.tokens
    }
    renderInline(e, t = {}) {
      return this.renderer.render(this.parseInline(e, t), this.options, t)
    }
  };
O(Xe, "Token", gt);
O(Xe, "Ruler", nn);
O(Xe, "Renderer", zs);
O(Xe, "ParserCore", Ls);
O(Xe, "StateCore", js);
O(Xe, "ParserBlock", Ns);
O(Xe, "StateBlock", Ps);
O(Xe, "ParserInline", Hs);
O(Xe, "StateInline", Os);
var Xs = Ts(Xe);
const er = "/business-ai/api/hermes/desktop",
  Ks = `${er}/native`,
  ln = "/workspace/";

function tr(e, t, l) {
  const i = e.slice(ln.length);
  return e.startsWith(ln) && i.length <= 1500 && !/[\\%?#\x00-\x1f\x7f]/.test(i) && i.split("/").every(s => s && !s.startsWith(".")) ? `/business-ai/api/epoch/reports/${btoa(String.fromCharCode(...new TextEncoder().encode(i))).replaceAll("+","-").replaceAll("/","_").replace(/=+$/,"")}${t==="preview"?"/preview":""}${l===void 0?"":`?revision=${l}`}` : `${Ks}/api/fs/${t}?path=${encodeURIComponent(e)}${l===void 0?"":`&revision=${l}`}`
}
async function Fd(e, t, l = "GET", i) {
  return (await ps(`${Ks}${e.startsWith("/")?e:`/${e}`}`, {
    method: l,
    ...t ? {
      headers: {
        "X-CSRF-Token": t
      }
    } : {},
    ...i === void 0 ? {} : {
      json: i
    }
  })).json()
}
async function nr(e, t) {
  var p, v;
  const l = await ps(tr(e, "download")),
    i = l.headers.get("Content-Disposition") ?? "",
    s = (p = /filename\*=UTF-8''([^;]+)/i.exec(i)) == null ? void 0 : p[1],
    n = (v = /filename="([^"]+)"/i.exec(i)) == null ? void 0 : v[1],
    o = e.replaceAll("\\", "/").split("/").filter(Boolean).at(-1) ?? "download",
    a = s ? decodeURIComponent(s) : n ?? t ?? o,
    r = URL.createObjectURL(await l.blob()),
    d = document.createElement("a");
  return d.href = r, d.download = a, document.body.append(d), d.click(), d.remove(), setTimeout(() => URL.revokeObjectURL(r), 0), a
}
const lr = new Xs({
    html: !1
  }),
  sr = /\.(html?|pdf|xlsx?|csv|docx?|pptx?|png|jpe?g|webp|json|md|txt)$/i,
  ir = /(?:^|[\s（("'：:])((?:\/var\/lib\/hermes\/workspace\/)[^\s<>"'`()\[\]{}?#]+?\.(?:html?|pdf|xlsx?|csv|docx?|pptx?|png|jpe?g|webp|json|md|txt))(?=$|[\s.,，。；;:：!?！？)）\]》])/gi;

function Kt(e) {
  var i, s;
  let t = e;
  try {
    t = decodeURIComponent(e)
  } catch {
    return null
  }
  if (!t.startsWith(ln) || t.length > 1500 || /[\x00-\x1f\\?#]/.test(t) || t.split("/").some(n => n === ".." || n === "." || n.startsWith("."))) return null;
  const l = (s = (i = sr.exec(t)) == null ? void 0 : i[1]) == null ? void 0 : s.toLowerCase();
  return l ? {
    path: t,
    name: t.split("/").at(-1),
    format: l.toUpperCase(),
    previewable: l === "html" || l === "htm"
  } : null
}

function ar(e) {
  var s;
  const t = new Map,
    l = lr.parse(e, {}),
    i = new Set;
  for (const [n, o] of l.entries()) {
    if (o.type !== "inline") continue;
    let a = !1;
    for (const d of o.children ?? [])
      if (d.type === "link_open") {
        a = !0;
        const p = Kt(String(d.attrGet("href") ?? ""));
        p && t.set(p.path, p)
      } else if (d.type === "link_close") a = !1;
    else if (!a && (d.type === "text" || d.type === "code_inline"))
      for (const p of d.content.matchAll(ir)) {
        const v = Kt(p[1]);
        v && t.set(v.path, v)
      }
    const r = Kt(o.content.trim().replace(/^`([^`]+)`$/, "$1"));
    if (r && t.has(r.path) && ((s = l[n - 1]) == null ? void 0 : s.type) === "paragraph_open" && o.map)
      for (let d = o.map[0]; d < o.map[1]; d += 1) i.add(d)
  }
  return {
    content: e.split(`
`).filter((n, o) => !i.has(o)).join(`
`).trim(),
    files: [...t.values()]
  }
}
const Ge = new Xs({
    html: !1,
    linkify: !0,
    breaks: !0
  }),
  Vs = (e, t) => `<div class="hermes-code"><div class="hermes-code-toolbar"><span class="hermes-code-language">${Ge.utils.escapeHtml(K(t||"代码"))}</span><button type="button" data-code-copy aria-label="复制代码">复制代码</button></div><pre tabindex="0" aria-label="代码内容"><code>${Ge.utils.escapeHtml(e)}</code></pre></div>
`;
Ge.renderer.rules.fence = (e, t) => Vs(e[t].content, e[t].info.trim().split(/\s+/, 1)[0] ?? "");
Ge.renderer.rules.code_block = (e, t) => Vs(e[t].content, e[t].info);
Ge.renderer.rules.table_open = () => '<div class="hermes-table-scroll" role="region" aria-label="结果表格" tabindex="0"><table>';
Ge.renderer.rules.table_close = () => `</table></div>
`;

function or(e) {
  const t = [],
    l = Ge.parse(e, {});
  for (const i of l) {
    (i.type === "fence" || i.type === "code_block") && (t.push(i.content), i.content = K(i.content), i.content !== t.at(-1) && (i.info = (i.info.split(/\s+/)[0] || "代码") + "（已简写，复制时保留原文）"));
    let s = !1;
    for (const n of i.children ?? []) {
      const o = n.attrGet("title");
      if (o && n.attrSet("title", K(String(o))), n.type === "link_open") s = !!Kt(String(n.attrGet("href") ?? "")), s && (n.type = "span_open", n.tag = "span", n.attrs = []);
      else if (n.type === "link_close") s && (n.type = "span_close", n.tag = "span"), s = !1;
      else if (n.type === "text" || n.type === "code_inline") {
        const a = n.type === "code_inline" || n.content.includes("/") ? Kt(n.content) : null;
        n.content = K((a == null ? void 0 : a.name) ?? n.content)
      }
    }
  }
  return {
    html: _aiEnhanceHtml(Ge.renderer.render(l, Ge.options, {})),
    code: t
  }
}

function _aiEnhanceHtml(html) {
  if (!html || !html.includes("hermes-table-scroll")) return html;
  return html.replace(/<div class="hermes-table-scroll"[^>]*><table>[\s\S]*?<\/table><\/div>/g, block => {
    const numCols = new Set,
      totalCols = new Map;
    const enhancedBody = block.replace(/<tbody>([\s\S]*?)<\/tbody>/, (m, body) => "<tbody>" + body.replace(/<tr>([\s\S]*?)<\/tr>/g, (rm, row) => {
      let ci = 0;
      return "<tr>" + row.replace(/<td([^>]*)>([\s\S]*?)<\/td>/g, (cm, attrs, inner) => {
        const idx = ci++;
        const plain = inner.replace(/<[^>]+>/g, "").trim();
        if (!plain || plain === "—" || plain === "-" || plain === "--") {
          return cm
        }
        const deltaMatch = /^([+\-↑↓])\s*(?:¥\s*)?\d[\d,]*(?:\.\d+)?%?(?:\s*(?:万|亿|件|元|pp|个百分点))?$/.test(plain);
        if (deltaMatch) {
          numCols.add(idx);
          const isUp = plain.startsWith("+") || plain.startsWith("↑");
          const cls = isUp ? "is-up" : "is-down";
          return `<td${attrs} class="ai-num"><span class="ai-pill ${cls}">${inner}</span></td>`
        }
        const numMatch = /^(?:¥\s*)?\d[\d,]*(?:\.\d+)?(?:\s*(?:%|万|亿|件|元|款|天|次))?$/.test(plain);
        if (numMatch && !inner.includes("<")) {
          numCols.add(idx);
          totalCols.set(idx, (totalCols.get(idx) || 0) + 1);
          const fmt = plain.replace(/^(¥\s*)/, '<span class="ai-unit">$1</span>').replace(/(\s*(?:%|万|亿|件|元|款|天|次))$/, '<span class="ai-unit">$1</span>');
          return `<td${attrs} class="ai-num">${fmt}</td>`
        }
        return cm
      }) + "</tr>"
    }) + "</tbody>");
    if (!numCols.size) return enhancedBody;
    return enhancedBody.replace(/<thead>([\s\S]*?)<\/thead>/, (m, head) => "<thead>" + head.replace(/<tr>([\s\S]*?)<\/tr>/g, (rm, row) => {
      let ci = 0;
      return "<tr>" + row.replace(/<th([^>]*)>([\s\S]*?)<\/th>/g, (cm, attrs, inner) => {
        const idx = ci++;
        return numCols.has(idx) ? `<th${attrs} class="ai-num">${inner}</th>` : cm
      }) + "</tr>"
    }) + "</thead>")
  })
}
const rr = {
    class: "hermes-markdown"
  },
  ur = ["innerHTML"],
  cr = {
    class: "hermes-code-feedback",
    role: "status"
  },
  dr = it({
    __name: "MarkdownContent",
    props: {
      content: {}
    },
    setup(e) {
      const t = e,
        l = Y(() => or(t.content)),
        i = x("");
      let s, n = null,
        o = 0;

      function a() {
        clearTimeout(s), n != null && n.isConnected && (n.textContent = "复制代码"), n = null, i.value = ""
      }

      function r() {
        o += 1, a()
      }
      Re(() => t.content, r), mt(r);
      async function d(p) {
        const v = p.target instanceof Element ? p.target.closest("button[data-code-copy]") : null;
        if (!v || !p.currentTarget || !p.currentTarget.contains(v) || v.disabled) return;
        const y = p.currentTarget.querySelectorAll("button[data-code-copy]"),
          g = l.value.code[Array.from(y).indexOf(v)];
        if (g == null) return;
        const h = o;
        v.disabled = !0;
        try {
          if (await navigator.clipboard.writeText(g), h !== o) return;
          a(), n = v, v.textContent = "已复制", i.value = "代码已复制", s = setTimeout(a, 1800)
        } catch {
          h === o && (i.value = "复制失败，请手动选择代码复制。")
        } finally {
          v.disabled = !1
        }
      }
      return (p, v) => (k(), _("div", rr, [f("div", {
        class: "hermes-markdown-body",
        onClick: d,
        innerHTML: l.value.html
      }, null, 8, ur), f("span", cr, I(i.value), 1)]))
    }
  }),
  cl = at(dr, [
    ["__scopeId", "data-v-fcc4231d"]
  ]),
  fr = {
    key: 1,
    class: "artifact-list",
    "aria-label": "回答中的文件"
  },
  hr = {
    class: "artifact-description"
  },
  vr = {
    class: "artifact-actions"
  },
  pr = ["onClick"],
  mr = ["disabled", "onClick"],
  gr = ["disabled", "title", "onClick"],
  kr = {
    key: 0,
    class: "artifact-error",
    role: "alert"
  },
  br = it({
    __name: "ArtifactCards",
    props: {
      content: {},
      allowed: {
        type: Boolean
      },
      canRefine: {
        type: Boolean
      }
    },
    emits: ["refine"],
    setup(e, {
      emit: t
    }) {
      const l = sl(() => il(() => import("./ArtifactPreview-jUbxSmR4-pf15.js"), __vite__mapDeps([0, 1, 2]))),
        i = e,
        s = t,
        n = Y(() => i.allowed ? ar(i.content) : {
          content: i.content,
          files: []
        }),
        o = x(null),
        a = x(""),
        r = x("");
      async function d(v) {
        if (!(a.value || !i.allowed)) {
          a.value = v.path, r.value = "";
          try {
            await nr(v.path, v.name)
          } catch (y) {
            r.value = y instanceof Error ? y.message : "下载未完成，请重试。"
          } finally {
            a.value = ""
          }
        }
      }

      function p(v) {
        i.canRefine && (o.value = null, s("refine", v.path))
      }
      return (v, y) => (k(), _(fe, null, [n.value.content ? (k(), ze(cl, {
        key: 0,
        content: n.value.content
      }, null, 8, ["content"])) : J("", !0), n.value.files.length ? (k(), _("div", fr, [(k(!0), _(fe, null, _e(n.value.files, g => (k(), _("article", {
        key: g.path,
        class: "artifact-card",
        "data-artifact-card": ""
      }, [y[2] || (y[2] = f("div", {
        class: "artifact-file-icon",
        "aria-hidden": "true"
      }, [f("svg", {
        viewBox: "0 0 24 24"
      }, [f("path", {
        d: "M6 3h8l4 4v14H6zM14 3v5h5M9 12h6m-6 4h4"
      })])], -1)), f("div", hr, [f("strong", null, I(N(K)(g.name)), 1), f("span", null, I(g.previewable ? "HTML 报告 · 支持页内交互" : `${g.format} 文件`), 1)]), f("div", vr, [g.previewable ? (k(), _("button", {
        key: 0,
        "data-artifact-open": "",
        class: "artifact-primary",
        type: "button",
        onClick: h => o.value = g
      }, "打开报告", 8, pr)) : J("", !0), f("button", {
        "data-artifact-download": "",
        type: "button",
        disabled: !!a.value,
        onClick: h => d(g)
      }, I(a.value === g.path ? "下载中…" : "下载"), 9, mr), f("button", {
        "data-artifact-refine": "",
        type: "button",
        disabled: !e.canRefine,
        title: e.canRefine ? "将这个文件带入当前对话" : "当前任务结束后可继续修改",
        onClick: h => p(g)
      }, "继续修改", 8, gr)])]))), 128)), r.value ? (k(), _("p", kr, I(N(K)(r.value)), 1)) : J("", !0)])) : J("", !0), o.value && e.allowed ? (k(), ze(N(l), {
        key: 2,
        file: o.value,
        "can-refine": e.canRefine,
        onClose: y[0] || (y[0] = g => o.value = null),
        onRefine: y[1] || (y[1] = g => p(o.value))
      }, null, 8, ["file", "can-refine"])) : J("", !0)], 64))
    }
  }),
  _r = at(br, [
    ["__scopeId", "data-v-94ad85f9"]
  ]);

function wr(e) {
  return ["skill_view", "skill_list", "tool_search"].includes(e) ? "正在准备任务…" : ["memory", "session_search"].includes(e) ? "正在回顾相关信息…" : ["read_file", "search_files", "list_directory"].includes(e) ? "正在查阅文件…" : /^(web_|browser_)/.test(e) ? "正在查阅外部资料…" : e === "delegate_task" ? "正在协调子任务…" : ["write_file", "patch"].includes(e) ? "正在整理交付文件…" : ["terminal", "execute_code"].includes(e) ? "正在执行分析与检查…" : /(?:^|_)(?:sql|query|database)(?:_|$)/.test(e) ? "正在查询数据…" : "正在处理任务…"
}
const yr = {
    class: "hermes-run-summary",
    role: "status"
  },
  xr = {
    key: 0,
    class: "run-pulse",
    "aria-hidden": "true"
  },
  Rr = {
    key: 1,
    "aria-hidden": "true",
    viewBox: "0 0 20 20"
  },
  Cr = {
    key: 0,
    d: "m5 10 3 3 7-7"
  },
  Dr = {
    key: 1,
    d: "M10 5v6m0 3v.2"
  },
  Ar = ["disabled"],
  Er = {
    key: 0,
    class: "hermes-run-note run-failure-count",
    role: "status"
  },
  Fr = {
    key: 1,
    class: "hermes-run-note"
  },
  Br = {
    key: 2,
    class: "hermes-activity"
  },
  $r = {
    key: 0
  },
  Sr = {
    key: 1,
    class: "run-failure-count"
  },
  Tr = ["data-call-id", "data-state"],
  Mr = {
    key: 0,
    class: "hermes-tool-error"
  },
  Ir = {
    key: 1,
    class: "hermes-run-interim"
  },
  zr = it({
    __name: "RunActivity",
    props: {
      items: {},
      label: {},
      busy: {
        type: Boolean
      },
      interrupted: {
        type: Boolean
      },
      reconnecting: {
        type: Boolean
      },
      outcome: {}
    },
    emits: ["reconnect"],
    setup(e) {
      const t = e,
        l = Y(() => t.items.filter(s => s.tool)),
        i = Y(() => l.value.filter(s => {
          var n;
          return ((n = s.tool) == null ? void 0 : n.state) === "failed"
        }).length);
      return (s, n) => (k(), _("section", {
        class: Ue(["hermes-run", {
          "is-busy": e.busy,
          "is-failed": e.outcome === "failed"
        }]),
        "aria-label": "执行状态"
      }, [f("div", yr, [e.busy && !e.interrupted ? (k(), _("span", xr)) : (k(), _("svg", Rr, [e.outcome === "completed" ? (k(), _("path", Cr)) : (k(), _("path", Dr))])), f("span", null, I(N(K)(e.label)), 1), e.interrupted ? (k(), _("button", {
        key: 2,
        type: "button",
        disabled: e.reconnecting,
        onClick: n[0] || (n[0] = o => s.$emit("reconnect"))
      }, I(e.reconnecting ? "正在连接…" : "重新连接"), 9, Ar)) : J("", !0)]), i.value && e.busy ? (k(), _("p", Er, I(i.value) + " 次工具调用未成功，可展开执行过程查看。", 1)) : J("", !0), e.interrupted ? (k(), _("p", Fr, "连接中断，正在同步原运行状态。")) : J("", !0), e.items.length ? (k(), _("details", Br, [f("summary", null, [n[1] || (n[1] = he("执行过程", -1)), l.value.length ? (k(), _("span", $r, " · " + I(l.value.length) + " 条工具记录", 1)) : J("", !0), i.value ? (k(), _("span", Sr, " · " + I(i.value) + " 次失败", 1)) : J("", !0)]), f("ol", null, [(k(!0), _(fe, null, _e(e.items, (o, a) => (k(), _("li", {
        key: a
      }, [o.tool ? (k(), _("details", {
        key: 0,
        class: "hermes-tool-event",
        "data-call-id": o.tool.callId,
        "data-state": o.tool.state
      }, [f("summary", null, [n[2] || (n[2] = f("span", {
        class: "run-step-dot",
        "aria-hidden": "true"
      }, null, -1)), he(I(N(K)(o.tool.state === "running" && !e.busy ? `${o.tool.name} · 未收到完成事件` : o.text)), 1)]), o.tool.error ? (k(), _("p", Mr, I(N(K)(o.tool.error)), 1)) : J("", !0), f("dl", null, [n[5] || (n[5] = f("dt", null, "工具", -1)), f("dd", null, I(N(K)(o.tool.name)), 1), n[6] || (n[6] = f("dt", null, "运行", -1)), f("dd", null, I(N(K)(o.tool.runId)), 1), o.tool.callId ? (k(), _(fe, {
        key: 0
      }, [n[3] || (n[3] = f("dt", null, "调用", -1)), f("dd", null, I(N(K)(o.tool.callId)), 1)], 64)) : J("", !0), o.tool.seq !== void 0 ? (k(), _(fe, {
        key: 1
      }, [n[4] || (n[4] = f("dt", null, "事件序号", -1)), f("dd", null, I(o.tool.seq), 1)], 64)) : J("", !0)])], 8, Tr)) : (k(), _("p", Ir, I(N(K)(o.text)), 1))]))), 128))])])) : J("", !0)], 2))
    }
  }),
  jr = at(zr, [
    ["__scopeId", "data-v-dc78094e"]
  ]),
  Jr = ["onKeydown"],
  Lr = ["disabled", "aria-expanded"],
  Pr = ["aria-expanded", "disabled"],
  qr = {
    key: 0,
    class: "skill-chips",
    "aria-label": "已选技能"
  },
  Nr = ["data-remove-skill", "aria-label", "title", "disabled", "onClick"],
  Or = {
    key: 1,
    class: "skill-error",
    role: "alert"
  },
  Ur = ["disabled"],
  Wr = {
    id: "conversation-tools-title"
  },
  Zr = ["disabled"],
  Hr = ["disabled"],
  Xr = {
    key: 0,
    role: "status",
    class: "conversation-tools-help"
  },
  Kr = {
    key: 1,
    class: "hermes-error",
    role: "alert"
  },
  Vr = {
    class: "conversation-tools-scroll"
  },
  Yr = {
    class: "conversation-tool-group"
  },
  Gr = {
    viewBox: "0 0 24 24",
    "aria-hidden": "true"
  },
  Qr = ["d"],
  eu = {
    viewBox: "0 0 24 24",
    "aria-hidden": "true"
  },
  tu = ["d"],
  nu = {
    class: "conversation-tool-group"
  },
  lu = ["href"],
  su = ["href"],
  iu = ["disabled"],
  au = {
    key: 0,
    class: "conversation-tools-help"
  },
  ou = {
    key: 1,
    class: "conversation-tools-help"
  },
  ru = ["checked", "value", "disabled", "onChange"],
  uu = {
    viewBox: "0 0 24 24",
    "aria-hidden": "true"
  },
  cu = ["d"],
  du = ["title"],
  fu = ["disabled"],
  hu = {
    key: 0,
    class: "conversation-tools-help"
  },
  vu = ["value", "disabled"],
  pu = {
    viewBox: "0 0 24 24",
    "aria-hidden": "true"
  },
  mu = ["d"],
  gu = {
    key: 3
  },
  ku = ["disabled"],
  bu = ["disabled"],
  _u = ["disabled"],
  wu = it({
    __name: "ConversationTools",
    props: {
      sessionId: {},
      csrf: {},
      disabled: {
        type: Boolean
      },
      showcase: {
        type: Boolean
      },
      canManage: {
        type: Boolean,
        default: !1
      }
    },
    emits: ["change", "busy"],
    setup(e, {
      expose: t,
      emit: l
    }) {
      const i = e,
        s = l,
        n = x(!1),
        o = x(!1),
        a = x(!1),
        r = x(""),
        d = x(null);

      function p(j) {
        var E;
        n.value && !a.value && !((E = d.value) != null && E.contains(j.target)) && (n.value = !1)
      }
      yn(() => document.addEventListener("pointerdown", p)), mt(() => document.removeEventListener("pointerdown", p));
      const v = x("menu"),
        y = {
          skills: "M12 3v4m0 10v4M3 12h4m10 0h4M5.6 5.6l2.8 2.8m7.2 7.2 2.8 2.8m0-12.8-2.8 2.8m-7.2 7.2-2.8 2.8M9 12a3 3 0 1 0 6 0 3 3 0 0 0-6 0Z",
          mcp: "M8 7h8M8 17h8M5 12h14M7 4v6m10 4v6"
        },
        g = x(null),
        h = x({
          skills: [],
          mcp: [],
          revision: 0
        }),
        $ = x([]),
        R = x(!1),
        z = Y(() => h.value.skills.length + h.value.mcp.length),
        T = x(""),
        B = x(!1),
        D = Y(() => {
          var j;
          return (((j = g.value) == null ? void 0 : j.skills) ?? []).filter(E => `${pn(E.name)} ${E.description??""}`.toLowerCase().includes(T.value.trim().toLowerCase()))
        });

      function A() {
        var j;
        (j = document.getElementById(B.value ? "conversation-skills-toggle" : "conversation-tools-toggle")) == null || j.focus()
      }
      let M = 0;
      mt(() => {
        M += 1
      });

      function Z(j) {
        h.value = j, $.value = [...j.mcp], s("change", j)
      }
      async function H() {
        const j = ++M,
          E = i.sessionId;
        o.value = !0, R.value = !1, r.value = "";
        try {
          const Q = E ? await ie.tools(E) : {
            skills: [],
            mcp: [],
            revision: 0
          };
          j === M && (Z(Q), R.value = !0)
        } catch (Q) {
          j === M && (r.value = Q instanceof Error ? Q.message : "工具选择读取失败")
        } finally {
          j === M && (o.value = !1)
        }
      }
      Re(() => i.sessionId, () => {
        n.value = !1, Z({
          skills: [],
          mcp: [],
          revision: 0
        }), H()
      }, {
        immediate: !0
      }), t({
        show: X,
        loading: o
      });
      async function X(j) {
        var E;
        if (!(i.disabled || o.value || a.value)) {
          if (n.value && v.value === j && (j !== "skills" || B.value)) {
            te();
            return
          }
          if (n.value || ($.value = [...h.value.mcp]), B.value = j === "skills", v.value = j, n.value = !0, j !== "menu") {
            await oe(j);
            return
          }
          await Fe(), (E = document.getElementById("conversation-tools-panel")) == null || E.focus()
        }
      }
      async function oe(j) {
        var E;
        v.value = j, T.value = "", j === "skills" && i.sessionId && (!R.value || r.value) && await H(), R.value && (j === "skills" || !g.value) && await ee(), await Fe(), n.value && v.value === j && ((E = document.getElementById(j === "skills" ? "conversation-skill-search" : "conversation-tools-panel")) == null || E.focus())
      }

      function ne() {
        v.value = "menu", Fe(() => {
          var j;
          return (j = document.querySelector('[data-tool-category="skills"]')) == null ? void 0 : j.focus()
        })
      }
      async function ee() {
        o.value = !0, r.value = "";
        try {
          g.value = await ie.toolCatalog()
        } catch (j) {
          g.value = null, r.value = j instanceof Error ? j.message : "工具列表读取失败"
        } finally {
          o.value = !1
        }
      }

      function te() {
        a.value || (n.value = !1, Fe(A))
      }
      async function se() {
        (v.value === "skills" || window.confirm("重新读取将丢弃面板内的未保存选择，是否继续？")) && (i.sessionId && await H(), R.value && await ee())
      }
      async function F(j, E) {
        const Q = h.value.skills,
          ye = Q.includes(j);
        if (E && (E.target.checked = ye), !R.value || a.value || i.disabled || o.value || !ye && Q.length >= 5) return;
        const V = {
          ...h.value,
          skills: ye ? Q.filter(xe => xe !== j) : [...Q, j]
        };
        a.value = !0, s("busy", !0), r.value = "";
        const Be = M;
        try {
          const xe = i.sessionId ? await ie.saveTools(i.csrf, i.sessionId, V) : V;
          if (Be !== M) return;
          h.value = xe, s("change", xe), n.value || Fe(() => {
            var Pe;
            return (Pe = document.getElementById("conversation-skills-toggle")) == null ? void 0 : Pe.focus()
          })
        } catch (xe) {
          Be === M && (r.value = xe instanceof Error ? xe.message : "技能未保存，请重试")
        } finally {
          a.value = !1, s("busy", !1)
        }
      }
      async function W() {
        var j;
        a.value = !0, s("busy", !0), r.value = "";
        try {
          const E = {
            skills: [...h.value.skills],
            mcp: [...$.value],
            revision: h.value.revision
          };
          Z(i.sessionId ? await ie.saveTools(i.csrf, i.sessionId, E) : E), n.value = !1, await Fe(), (j = document.getElementById("conversation-tools-toggle")) == null || j.focus()
        } catch (E) {
          r.value = E instanceof Error ? E.message : "工具选择保存失败"
        } finally {
          a.value = !1, s("busy", !1)
        }
      }
      return (j, E) => {
        var Q, ye;
        return k(), _("div", {
          ref_key: "root",
          ref: d,
          class: "conversation-tools",
          onKeydown: xn($t(te, ["stop"]), ["esc"])
        }, [f("button", {
          id: "conversation-tools-toggle",
          "data-conversation-tools": "",
          type: "button",
          "aria-label": "添加工具与插件",
          disabled: e.disabled || a.value || o.value,
          "aria-expanded": n.value && !B.value,
          "aria-controls": "conversation-tools-panel",
          onClick: E[0] || (E[0] = V => X("menu"))
        }, [...E[7] || (E[7] = [f("svg", {
          viewBox: "0 0 24 24",
          "aria-hidden": "true"
        }, [f("path", {
          d: "M4 7h6m4 0h6M4 17h10m4 0h2"
        }), f("circle", {
          cx: "12",
          cy: "7",
          r: "2"
        }), f("circle", {
          cx: "16",
          cy: "17",
          r: "2"
        })], -1), f("span", null, "工具", -1)])], 8, Lr), f("button", {
          id: "conversation-skills-toggle",
          class: "skill-trigger",
          "data-skills-trigger": "",
          type: "button",
          "aria-label": "选择技能",
          "aria-controls": "conversation-tools-panel",
          "aria-expanded": n.value && v.value === "skills",
          disabled: e.disabled || a.value || o.value,
          onClick: E[1] || (E[1] = V => X("skills"))
        }, [...E[8] || (E[8] = [f("svg", {
          viewBox: "0 0 24 24",
          "aria-hidden": "true"
        }, [f("path", {
          d: "m10 4 2.2 6 5.8 2-5.8 2-2.2 6-2.2-6L2 12l5.8-2ZM19 2v6m-3-3h6"
        })], -1), he("技能", -1)])], 8, Pr), f("span", {
          class: Ue(["conversation-tools-status", {
            "visually-hidden": !h.value.mcp.length
          }]),
          role: "status"
        }, I(z.value ? `已选 ${z.value}` : R.value ? "默认工具" : "未读取"), 3), h.value.skills.length ? (k(), _("div", qr, [(k(!0), _(fe, null, _e(h.value.skills, V => (k(), _("button", {
          key: V,
          type: "button",
          "data-remove-skill": V,
          "aria-label": `移除 ${N(pn)(V)}`,
          title: `移除 ${N(pn)(V)}`,
          disabled: e.disabled || a.value || o.value,
          onClick: Be => F(V)
        }, [f("span", null, I(N(al)(V)), 1), E[9] || (E[9] = he(" ×", -1))], 8, Nr))), 128))])) : J("", !0), r.value && !n.value ? (k(), _("p", Or, I(N(K)(r.value)), 1)) : J("", !0), n.value ? (k(), _("section", {
          key: 2,
          id: "conversation-tools-panel",
          class: Ue(["conversation-tools-panel", {
            "conversation-tools-menu": v.value === "menu"
          }]),
          role: "dialog",
          "aria-label": "当前对话的工具与插件",
          "aria-labelledby": "conversation-tools-title",
          tabindex: "-1"
        }, [f("header", null, [v.value !== "menu" && !B.value ? (k(), _("button", {
          key: 0,
          "data-tools-back": "",
          type: "button",
          "aria-label": "返回添加菜单",
          disabled: a.value || o.value,
          onClick: ne
        }, [...E[10] || (E[10] = [f("svg", {
          viewBox: "0 0 24 24",
          "aria-hidden": "true"
        }, [f("path", {
          d: "m14 6-6 6 6 6"
        })], -1)])], 8, Ur)) : J("", !0), f("h2", Wr, I(v.value === "menu" ? "工具与技能" : v.value === "skills" ? "选择技能" : "MCP 连接"), 1), v.value === "mcp" || r.value && v.value === "skills" || !R.value && !o.value && v.value === "skills" ? (k(), _("button", {
          key: 1,
          class: "tools-reload",
          "data-reload-tools": "",
          type: "button",
          disabled: o.value || a.value,
          onClick: se
        }, "重新读取", 8, Zr)) : J("", !0), f("button", {
          class: "tools-close",
          type: "button",
          "aria-label": "关闭工具面板",
          disabled: a.value,
          onClick: te
        }, [...E[11] || (E[11] = [f("svg", {
          viewBox: "0 0 24 24",
          "aria-hidden": "true"
        }, [f("path", {
          d: "m6 6 12 12M18 6 6 18"
        })], -1)])], 8, Hr)]), o.value ? (k(), _("p", Xr, "正在读取工具…")) : J("", !0), r.value ? (k(), _("p", Kr, [he(I(N(K)(r.value)) + " ", 1), !g.value && v.value !== "menu" ? (k(), _("button", {
          key: 0,
          type: "button",
          onClick: ee
        }, "重试")) : J("", !0)])) : J("", !0), v.value === "skills" ? Oe((k(), _("input", {
          key: 2,
          id: "conversation-skill-search",
          "onUpdate:modelValue": E[2] || (E[2] = V => T.value = V),
          type: "search",
          "aria-label": "搜索技能名称或描述",
          placeholder: "搜索技能名称或描述"
        }, null, 512)), [
          [bn, T.value]
        ]) : J("", !0), f("div", Vr, [v.value === "menu" ? (k(), _(fe, {
          key: 0
        }, [f("section", Yr, [E[14] || (E[14] = f("h3", null, "当前会话", -1)), f("button", {
          class: "conversation-tool-row",
          "data-tool-category": "skills",
          type: "button",
          onClick: E[3] || (E[3] = V => oe("skills"))
        }, [(k(), _("svg", Gr, [f("path", {
          d: y.skills
        }, null, 8, Qr)])), E[12] || (E[12] = f("span", null, [f("strong", null, "技能"), f("small", null, "选择当前对话使用的已安装技能")], -1))]), f("button", {
          class: "conversation-tool-row",
          "data-tool-category": "mcp",
          type: "button",
          onClick: E[4] || (E[4] = V => oe("mcp"))
        }, [(k(), _("svg", eu, [f("path", {
          d: y.mcp
        }, null, 8, tu)])), E[13] || (E[13] = f("span", null, [f("strong", null, "MCP 连接"), f("small", null, "选择当前对话优先使用的工具连接")], -1))])]), f("section", nu, [E[18] || (E[18] = f("h3", null, "工作台管理", -1)), e.canManage || e.showcase ? (k(), _("a", {
          key: 0,
          class: "conversation-tool-row",
          href: "/business-ai/workspace/memory/",
          onClick: te
        }, [...E[15] || (E[15] = [f("svg", {
          viewBox: "0 0 24 24",
          "aria-hidden": "true"
        }, [f("path", {
          d: "M4 5c3-1 5-1 8 1 3-2 5-2 8-1v14c-3-1-5-1-8 1-3-2-5-2-8-1V5Z M12 6v14"
        })], -1), f("span", null, [f("strong", null, "长期记忆"), f("small", null, "查看、修改或忘记已保存的工作偏好")], -1)])])) : J("", !0), e.canManage || e.showcase ? (k(), _("a", {
          key: 1,
          class: "conversation-tool-row",
          href: e.showcase ? "/business-ai/workspace/automation/" : "/business-ai/settings?tab=automation#workspace",
          onClick: te
        }, [...E[16] || (E[16] = [f("svg", {
          viewBox: "0 0 24 24",
          "aria-hidden": "true"
        }, [f("path", {
          d: "M12 7v5l3 2M21 12a9 9 0 1 1-3-6.7M18 3h3v3"
        })], -1), f("span", null, [f("strong", null, "计划任务"), f("small", null, "打开已有自动任务管理")], -1)])], 8, lu)) : J("", !0), f("a", {
          class: "conversation-tool-row",
          href: e.showcase ? "/business-ai/workspace/settings/" : "/business-ai/settings#workspace",
          onClick: te
        }, [...E[17] || (E[17] = [f("svg", {
          viewBox: "0 0 24 24",
          "aria-hidden": "true"
        }, [f("path", {
          d: "M4 7h16M4 17h16M8 4v6m8 4v6"
        })], -1), f("span", null, [f("strong", null, "设置"), f("small", null, "模型、工具与连接")], -1)])], 8, su)])], 64)) : (k(), _(fe, {
          key: 1
        }, [v.value === "skills" ? (k(), _("fieldset", {
          key: 0,
          disabled: o.value || a.value || e.disabled || !R.value
        }, [f("legend", null, [E[19] || (E[19] = he("可用技能 ", -1)), f("small", null, I(h.value.skills.length) + "/5 · " + I(a.value ? "正在保存…" : "点选即生效"), 1)]), g.value && !g.value.skills.length ? (k(), _("p", au, "暂无已启用的技能，请管理员在系统设置中添加。")) : J("", !0), !o.value && ((Q = g.value) != null && Q.skills.length) && !D.value.length ? (k(), _("p", ou, "没有匹配的技能，试试其他关键词。")) : J("", !0), (k(!0), _(fe, null, _e(D.value, V => (k(), _("label", {
          key: V.name,
          class: "conversation-tool-choice"
        }, [f("input", {
          checked: h.value.skills.includes(V.name),
          type: "checkbox",
          value: V.name,
          disabled: h.value.skills.length >= 5 && !h.value.skills.includes(V.name),
          onChange: Be => F(V.name, Be)
        }, null, 40, ru), (k(), _("svg", uu, [f("path", {
          d: y.skills
        }, null, 8, cu)])), f("span", null, [f("strong", {
          title: N(pn)(V.name)
        }, I(N(al)(V.name)), 9, du), f("small", null, I(N(K)(V.description || "已安装的技能")), 1)]), E[20] || (E[20] = f("svg", {
          class: "choice-check",
          viewBox: "0 0 24 24",
          "aria-hidden": "true"
        }, [f("path", {
          d: "m5 12 4 4L19 6"
        })], -1))]))), 128))], 8, iu)) : (k(), _("fieldset", {
          key: 1,
          disabled: o.value || a.value || e.disabled
        }, [E[22] || (E[22] = f("legend", null, [he("工具连接 "), f("small", null, "最多 20 项")], -1)), g.value && !g.value.mcp.length ? (k(), _("p", hu, "暂无已启用的 MCP，请管理员在系统设置中添加连接。")) : J("", !0), (k(!0), _(fe, null, _e((ye = g.value) == null ? void 0 : ye.mcp, V => (k(), _("label", {
          key: V.name,
          class: "conversation-tool-choice"
        }, [Oe(f("input", {
          "onUpdate:modelValue": E[5] || (E[5] = Be => $.value = Be),
          type: "checkbox",
          value: V.name,
          disabled: $.value.length >= 20 && !$.value.includes(V.name)
        }, null, 8, vu), [
          [ms, $.value]
        ]), (k(), _("svg", pu, [f("path", {
          d: y.mcp
        }, null, 8, mu)])), f("span", null, [f("strong", null, I(N(K)(V.name)), 1), f("small", null, I(N(K)(V.transport || "MCP 工具服务")), 1)]), E[21] || (E[21] = f("svg", {
          class: "choice-check",
          viewBox: "0 0 24 24",
          "aria-hidden": "true"
        }, [f("path", {
          d: "m5 12 4 4L19 6"
        })], -1))]))), 128))], 8, fu)), E[23] || (E[23] = f("p", {
          class: "conversation-tools-help"
        }, "未选择时使用默认设置。偏好只影响本次对话，工具权限由管理员管理。", -1))], 64))]), v.value === "mcp" ? (k(), _("footer", gu, [f("button", {
          type: "button",
          disabled: o.value || a.value || e.disabled,
          onClick: E[6] || (E[6] = V => $.value = [])
        }, "恢复默认", 8, ku), f("button", {
          "data-cancel-tools": "",
          type: "button",
          disabled: a.value,
          onClick: te
        }, "取消", 8, bu), f("button", {
          class: "primary",
          "data-save-tools": "",
          type: "button",
          disabled: o.value || a.value || e.disabled || !g.value || !R.value,
          onClick: W
        }, I(a.value ? "正在保存…" : e.sessionId ? "保存到当前对话" : "应用到新对话"), 9, _u)])) : J("", !0)], 2)) : J("", !0)], 40, Jr)
      }
    }
  }),
  yu = at(wu, [
    ["__scopeId", "data-v-35141a45"]
  ]),
  xu = ["open"],
  Ru = {
    class: "panel-body"
  },
  Cu = {
    class: "panel-scroll"
  },
  Du = {
    "aria-label": "对话成果文件"
  },
  Au = ["download", "title", "href"],
  Eu = {
    key: 1
  },
  Fu = ["disabled"],
  Bu = ["disabled"],
  $u = {
    key: 0
  },
  Su = ["onClick"],
  Tu = it({
    __name: "SessionPanel",
    props: {
      docked: {
        type: Boolean
      },
      session: {},
      files: {},
      tools: {},
      calls: {},
      canBrowse: {
        type: Boolean
      },
      disabled: {
        type: Boolean
      }
    },
    emits: ["fold", "browse", "pick", "inspect"],
    setup(e, {
      expose: t,
      emit: l
    }) {
      const i = e,
        s = l,
        n = x();

      function o() {
        var r;
        i.docked ? s("fold") : (r = n.value) == null || r.close()
      }

      function a() {
        var r;
        (r = n.value) != null && r.open && !i.docked && n.value.close()
      }
      return Re(() => i.docked, () => {
        var r;
        (r = n.value) != null && r.open && n.value.close()
      }, {
        flush: "sync"
      }), t({
        show: () => {
          var r;
          return (r = n.value) == null ? void 0 : r.showModal()
        },
        closeDrawer: a
      }), (r, d) => (k(), _("dialog", {
        ref_key: "panel",
        ref: n,
        class: "session-panel",
        "aria-label": "会话详情",
        open: e.docked,
        onClick: $t(o, ["self"])
      }, [f("div", Ru, [f("header", null, [d[4] || (d[4] = f("h2", null, "会话详情", -1)), f("button", {
        type: "button",
        class: "panel-close",
        "aria-label": "收起会话详情",
        title: "收起会话详情",
        onClick: o
      }, [...d[3] || (d[3] = [f("svg", {
        viewBox: "0 0 24 24",
        "aria-hidden": "true"
      }, [f("rect", {
        x: "3",
        y: "4",
        width: "18",
        height: "16",
        rx: "3"
      }), f("path", {
        d: "M15 4v16m-7-11 3 3-3 3"
      })], -1)])])]), f("div", Cu, [f("section", Du, [f("h3", null, [d[5] || (d[5] = he("会话文件 ", -1)), f("span", null, I(e.files.length), 1)]), e.session && e.files.length ? (k(!0), _(fe, {
        key: 0
      }, _e(e.files, p => (k(), _("a", {
        key: p,
        "data-chat-file-download": "",
        download: N(Xt)(p),
        title: "下载 " + N(Xt)(p),
        href: "/business-ai/api/epoch/conversations/" + encodeURIComponent(e.session) + "/files/" + encodeURIComponent(p)
      }, [f("i", {
        class: Ue({
          sheet: /\.(xlsx?|csv|tsv)$/i.test(p)
        })
      }, [...d[6] || (d[6] = [f("svg", {
        viewBox: "0 0 24 24",
        "aria-hidden": "true"
      }, [f("path", {
        d: "M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9l-6-6ZM14 3v6h6"
      }), f("path", {
        d: "M8 13h8m-8 4h6"
      })], -1)])], 2), f("span", null, I(N(Xt)(p)), 1), d[7] || (d[7] = f("svg", {
        viewBox: "0 0 24 24",
        "aria-label": "下载"
      }, [f("path", {
        d: "M12 3v12m-5-5 5 5 5-5M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4"
      })], -1))], 8, Au))), 128)) : (k(), _("p", Eu, "本次对话生成的文件会显示在这里。")), e.canBrowse ? (k(), _("button", {
        key: 2,
        type: "button",
        class: "panel-workspace",
        onClick: d[0] || (d[0] = p => {
          a(), s("browse")
        })
      }, [...d[8] || (d[8] = [f("svg", {
        viewBox: "0 0 24 24",
        "aria-hidden": "true"
      }, [f("path", {
        d: "M3 7a2 2 0 0 1 2-2h5l2 3h7a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"
      })], -1), he(" 打开工作区文件 ", -1), f("svg", {
        viewBox: "0 0 24 24",
        "aria-hidden": "true"
      }, [f("path", {
        d: "M6 18 18 6M8 6h10v10"
      })], -1)])])) : J("", !0)]), f("section", null, [d[15] || (d[15] = f("h3", null, "工具与技能", -1)), f("button", {
        type: "button",
        class: "panel-skills",
        disabled: e.disabled,
        onClick: d[1] || (d[1] = p => {
          a(), s("pick", "skills")
        })
      }, [d[10] || (d[10] = f("i", null, [f("svg", {
        viewBox: "0 0 24 24",
        "aria-hidden": "true"
      }, [f("path", {
        d: "m10 4 2.2 6 5.8 2-5.8 2-2.2 6-2.2-6L2 12l5.8-2ZM19 2v6m-3-3h6m-3 11v4m-2-2h4"
      })])], -1)), f("span", null, [d[9] || (d[9] = he("技能", -1)), f("small", null, I(e.tools.skills.map(N(al)).join("、") || "为这次对话选择技能"), 1)]), d[11] || (d[11] = f("svg", {
        viewBox: "0 0 24 24",
        "aria-hidden": "true"
      }, [f("path", {
        d: "m9 6 6 6-6 6"
      })], -1))], 8, Fu), f("button", {
        type: "button",
        class: "panel-mcp",
        disabled: e.disabled,
        onClick: d[2] || (d[2] = p => {
          a(), s("pick", "mcp")
        })
      }, [d[13] || (d[13] = f("i", null, [f("svg", {
        viewBox: "0 0 24 24",
        "aria-hidden": "true"
      }, [f("path", {
        d: "M9 7V3m6 4V3M5 7h14M7 7v5a5 5 0 0 0 10 0V7m-5 10v4"
      })])], -1)), f("span", null, [d[12] || (d[12] = he("工具连接", -1)), f("small", null, I(e.tools.mcp.map(N(K)).join("、") || "选择 MCP 连接"), 1)]), d[14] || (d[14] = f("svg", {
        viewBox: "0 0 24 24",
        "aria-hidden": "true"
      }, [f("path", {
        d: "m9 6 6 6-6 6"
      })], -1))], 8, Bu)]), e.calls.length ? (k(), _("section", $u, [d[18] || (d[18] = f("h3", null, "最近调用", -1)), (k(!0), _(fe, null, _e(e.calls, p => (k(), _("button", {
        key: p.index,
        class: "panel-call",
        type: "button",
        onClick: v => {
          a(), s("inspect", p.index)
        }
      }, [d[16] || (d[16] = f("svg", {
        viewBox: "0 0 24 24",
        "aria-hidden": "true"
      }, [f("path", {
        d: "M4 10a8 8 0 1 1 1 7M4 5v5h5m3-3v5l3 2"
      })], -1)), f("span", null, I(N(K)(p.name)), 1), d[17] || (d[17] = f("svg", {
        viewBox: "0 0 24 24",
        "aria-hidden": "true"
      }, [f("path", {
        d: "m9 6 6 6-6 6"
      })], -1))], 8, Su))), 128))])) : J("", !0)])])], 8, xu))
    }
  }),
  Mu = at(Tu, [
    ["__scopeId", "data-v-eaf1bb6e"]
  ]),
  lt = {
    chat: {
      label: "对话",
      icon: "M5 4h14v12H9l-4 4V4Z M9 8h6m-6 4h4"
    },
    desktop: {
      label: "工作区",
      icon: "M3 6h7l2 2h9v11H3z"
    },
    resources: {
      label: "资源与工具",
      icon: "M4 4h6v6H4z M14 4h6v6h-6z M4 14h6v6H4z M14 14h6v6h-6z"
    },
    automation: {
      label: "计划任务",
      icon: "M12 3a9 9 0 1 0 9 9 M12 7v5l3 2 M17 3h4v4m0-4-5 5"
    },
    memory: {
      label: "记忆与指令",
      icon: "M4 5c3-1 5-1 8 1 3-2 5-2 8-1v14c-3-1-5-1-8 1-3-2-5-2-8-1V5Z M12 6v14"
    },
    overview: {
      label: "使用概览",
      icon: "M4 20h16 M7 16v-5m5 5V5m5 11V8"
    },
    settings: {
      label: "模型连接",
      icon: "M4 7h16M4 17h16 M8 4v6m8 4v6"
    }
  },
  ll = Object.keys(lt).map(e => ({
    id: e,
    ...lt[e]
  })),
  Iu = {
    class: "workspace-heading"
  },
  zu = {
    class: "workspace-heading-title"
  },
  ju = {
    viewBox: "0 0 24 24",
    "aria-hidden": "true"
  },
  Ju = ["d"],
  Lu = ["title"],
  Pu = it({
    __name: "WorkspaceHeading",
    props: {
      section: {},
      title: {}
    },
    setup(e) {
      return (t, l) => (k(), _("header", Iu, [f("div", zu, [(k(), _("svg", ju, [f("path", {
        d: N(lt)[e.section].icon
      }, null, 8, Ju)])), f("h1", {
        title: e.title || N(lt)[e.section].label
      }, I(e.title || N(lt)[e.section].label), 9, Lu)]), mi(t.$slots, "default", {}, void 0, !0)]))
    }
  }),
  qu = at(Pu, [
    ["__scopeId", "data-v-dcaf2021"]
  ]),
  Nu = 100;
async function Ou(e, t) {
  const l = [],
    i = new Set;
  let s = 0;
  for (;;) {
    const o = (await ie.historyPage(e, s, t)).data ?? [];
    for (const a of o) {
      if (a.id) {
        if (i.has(a.id)) continue;
        i.add(a.id)
      }
      l.push(a)
    }
    if (o.length < Nu) return l;
    s += o.length
  }
}

function Uu(e, t, l) {
  const i = {
    user: t,
    assistant: l,
    tool: "工具",
    system: "系统"
  };
  return e.map(s => `## ${i[s.role]??s.role}

${s.content}`).join(`

---

`)
}
const _n = "请根据已经返回的子任务结果，用中文汇总回答我之前的问题，不要重复委派任务。";

function Wu(e) {
  var t, l;
  if (Ys(e)) return null;
  for (let i = e.length - 1; i >= 0; i -= 1) {
    const s = e[i];
    if (pt(s)) return s.id == null ? null : String(s.id);
    if (s.role === "assistant" && ((t = s.content) != null && t.trim()) || s.role === "user" && ((l = s.content) != null && l.trim()) && s.content !== _n) return null
  }
  return null
}

function pt(e) {
  return e.display_kind === "async_delegation_complete"
}

function wn(e) {
  return (e.content ?? "").split(/^--- .*TASK \d+\/\d+:.*---\s*$/m).slice(1).map(t => t.replace(/^Full live transcript[^\n]*$/gm, "").trim()).filter(Boolean)
}

function Ys(e) {
  var l, i;
  const t = new Map;
  for (const s of e) {
    if (s.role === "tool" && s.tool_name === "delegate_task") try {
      const n = JSON.parse(s.content);
      n.status === "dispatched" && n.mode === "background" && typeof n.delegation_id == "string" && t.set(n.delegation_id, Number(n.count) || 1)
    } catch {}
    if (pt(s)) {
      const n = (i = (l = s.content) == null ? void 0 : l.match(/^\[ASYNC DELEGATION BATCH COMPLETE [—-] ([\w-]+)\]/)) == null ? void 0 : i[1];
      n && t.has(n) && t.set(n, Math.max(0, t.get(n) - (wn(s).length || 1)))
    }
  }
  return [...t.values()].reduce((s, n) => s + n, 0)
}
const Zu = ["aria-expanded", "aria-controls", "title", "disabled", "onKeydown"],
  Hu = {
    class: "model-name"
  },
  Xu = ["id"],
  Ku = {
    class: "model-options",
    role: "presentation"
  },
  Vu = ["aria-checked", "tabindex", "onFocus", "onClick"],
  Yu = {
    class: "choice-label"
  },
  Gu = {
    key: 0
  },
  Qu = {
    key: 0,
    width: "16",
    height: "16",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    "stroke-width": "2",
    "aria-hidden": "true"
  },
  ec = {
    class: "visually-hidden",
    role: "status"
  },
  tc = {
    key: 1,
    class: "conversation-model-error",
    role: "alert"
  },
  nc = ["disabled"],
  lc = it({
    __name: "ConversationModel",
    props: {
      sessionId: {},
      csrf: {},
      disabled: {
        type: Boolean
      }
    },
    emits: ["change", "resume", "busy"],
    setup(e, {
      emit: t
    }) {
      const l = e,
        i = t,
        s = x([]),
        n = x(""),
        o = x(""),
        a = x(!0),
        r = x(!1),
        d = x(""),
        p = x(""),
        v = x(),
        y = x(),
        g = x(),
        h = x(!1),
        $ = x(0),
        R = gi();
      let z = !1;
      const T = F => JSON.stringify({
          provider: F.provider,
          model: F.model
        }),
        B = x(""),
        D = F => T(F) === n.value ? 0 : T(F) === B.value ? 1 : 2,
        A = Y(() => [...s.value].sort((F, W) => D(F) - D(W))),
        M = Y(() => l.disabled || a.value || r.value);
      async function Z() {
        a.value = !0, d.value = "", i("busy", !0);
        try {
          const [F, W] = await Promise.all([ie.models(), l.sessionId ? ie.sessionModel(l.sessionId) : Promise.resolve(null)]);
          if (z) return;
          s.value = F.providers.flatMap(Q => Q.models.map(ye => ({
            provider: Q.slug,
            model: ye,
            label: F.providers.length > 1 ? `${ye} · ${Q.name}` : ye
          }))), B.value = T(F), o.value = (W == null ? void 0 : W.model) || F.model;
          const j = s.value.filter(Q => Q.model === o.value),
            E = l.sessionId ? j.length === 1 ? j[0] : void 0 : j.find(Q => Q.provider === F.provider);
          n.value = E ? T(E) : ""
        } catch (F) {
          z || (d.value = F instanceof Error ? F.message : "模型列表读取失败")
        } finally {
          z || (a.value = !1, i("busy", !1))
        }
      }

      function H(F = !1) {
        var W;
        h.value = !1, F && ((W = y.value) == null || W.focus())
      }
      async function X() {
        M.value || !s.value.length || (h.value = !0, $.value = Math.max(0, A.value.findIndex(F => T(F) === n.value)), await Fe(), oe())
      }

      function oe() {
        var F, W;
        (W = (F = g.value) == null ? void 0 : F.querySelectorAll('[role="menuitemradio"]')[$.value]) == null || W.focus()
      }

      function ne(F) {
        if (F.key === "Escape") {
          F.preventDefault(), F.stopPropagation(), H(!0);
          return
        }
        if (F.key === "Tab") {
          H(!0);
          return
        }
        if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(F.key)) return;
        F.preventDefault();
        const W = s.value.length;
        $.value = F.key === "Home" ? 0 : F.key === "End" ? W - 1 : ($.value + (F.key === "ArrowDown" ? 1 : -1) + W) % W, oe()
      }

      function ee(F) {
        var W;
        (W = v.value) != null && W.contains(F.target) || H()
      }

      function te(F) {
        var W;
        (W = v.value) != null && W.contains(F.relatedTarget) || H()
      }
      async function se(F) {
        if (!M.value && (H(), i("resume"), T(F) !== n.value)) {
          r.value = !0, d.value = "", p.value = "", i("busy", !0);
          try {
            const W = {
                provider: F.provider,
                model: F.model
              },
              j = l.sessionId ? await ie.switchModel(l.csrf, l.sessionId, W) : W;
            if (z) return;
            n.value = T(j), o.value = j.model, p.value = `已切换为 ${j.model}，下一条消息生效`, i("change", j)
          } catch (W) {
            z || (d.value = W instanceof Error ? W.message : "模型切换失败")
          } finally {
            z || (r.value = !1, i("busy", !1))
          }
        }
      }
      return Re(M, F => {
        F && H()
      }), yn(() => {
        Z(), document.addEventListener("pointerdown", ee)
      }), mt(() => {
        z = !0, document.removeEventListener("pointerdown", ee), i("busy", !1)
      }), (F, W) => (k(), _("div", {
        ref_key: "root",
        ref: v,
        class: "conversation-model",
        onFocusout: te
      }, [f("button", {
        ref_key: "trigger",
        ref: y,
        type: "button",
        class: "model-trigger",
        "aria-label": "选择对话模型",
        "aria-haspopup": "menu",
        "aria-expanded": h.value,
        "aria-controls": h.value ? N(R) : void 0,
        title: r.value ? "正在切换模型" : e.disabled ? "当前任务结束后可切换模型" : N(K)(o.value) || "选择模型",
        disabled: M.value || !s.value.length,
        onClick: W[0] || (W[0] = j => h.value ? H() : X()),
        onKeydown: [xn($t(X, ["prevent"]), ["down"]), xn($t(X, ["prevent"]), ["up"])]
      }, [f("span", Hu, I(r.value ? "切换中…" : a.value ? "读取模型…" : N(K)(o.value) || "选择模型"), 1), (k(), _("svg", {
        width: "14",
        height: "14",
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        "stroke-width": "1.7",
        "aria-hidden": "true",
        class: Ue({
          expanded: h.value
        })
      }, [...W[1] || (W[1] = [f("path", {
        d: "m8 10 4 4 4-4",
        "stroke-linecap": "round",
        "stroke-linejoin": "round"
      }, null, -1)])], 2))], 40, Zu), h.value ? (k(), _("div", {
        key: 0,
        id: N(R),
        ref_key: "menu",
        ref: g,
        class: "model-menu",
        role: "menu",
        "aria-label": "对话模型",
        onKeydown: ne
      }, [W[3] || (W[3] = f("div", {
        class: "model-menu-heading",
        role: "presentation"
      }, [he("选择模型"), f("span", null, "仅用于当前对话")], -1)), f("div", Ku, [(k(!0), _(fe, null, _e(A.value, (j, E) => (k(), _("button", {
        key: T(j),
        type: "button",
        class: "model-option",
        role: "menuitemradio",
        "aria-checked": T(j) === n.value,
        tabindex: E === $.value ? 0 : -1,
        onFocus: Q => $.value = E,
        onClick: Q => se(j)
      }, [f("span", Yu, [he(I(N(K)(j.label)), 1), T(j) === B.value ? (k(), _("small", Gu, "默认")) : J("", !0)]), T(j) === n.value ? (k(), _("svg", Qu, [...W[2] || (W[2] = [f("path", {
        d: "m5 12 4 4L19 6",
        "stroke-linecap": "round",
        "stroke-linejoin": "round"
      }, null, -1)])])) : J("", !0)], 40, Vu))), 128))]), W[4] || (W[4] = f("div", {
        class: "model-menu-footer",
        role: "presentation"
      }, "切换后，下一条消息生效", -1))], 40, Xu)) : J("", !0), f("span", ec, I(r.value ? "正在切换模型…" : N(K)(p.value)), 1), d.value ? (k(), _("div", tc, [he(I(N(K)(d.value)) + " ", 1), f("button", {
        type: "button",
        disabled: M.value,
        onClick: Z
      }, "重试", 8, nc)])) : J("", !0)], 544))
    }
  }),
  sc = at(lc, [
    ["__scopeId", "data-v-aed7aba4"]
  ]),
  ic = ["aria-expanded"],
  ac = {
    class: "hermes-sidebar-actions"
  },
  oc = {
    class: "hermes-workspace-nav",
    "aria-label": "AI 工作台功能"
  },
  rc = ["aria-current", "disabled", "onClick"],
  uc = {
    viewBox: "0 0 24 24",
    "aria-hidden": "true"
  },
  cc = ["d"],
  dc = ["open"],
  fc = ["aria-current", "disabled", "onClick"],
  hc = {
    viewBox: "0 0 24 24",
    "aria-hidden": "true"
  },
  vc = ["d"],
  pc = {
    key: 0,
    id: "hermes-history-filters",
    class: "hermes-history-filters"
  },
  mc = ["disabled"],
  gc = {
    key: 0,
    class: "hermes-session-group"
  },
  kc = {
    class: "hermes-session-list",
    "aria-label": "置顶对话"
  },
  bc = ["data-session-id", "title", "aria-current", "onClick"],
  _c = {
    class: "hermes-session-group"
  },
  wc = {
    class: "hermes-history-label"
  },
  yc = {
    class: "hermes-session-list",
    "aria-label": "对话列表"
  },
  xc = ["data-session-id", "title", "aria-current", "onClick"],
  Rc = {
    key: 0,
    class: "hermes-muted"
  },
  Cc = ["disabled"],
  Dc = {
    class: "hermes-chat-layout"
  },
  Ac = {
    class: "hermes-head-controls"
  },
  Ec = {
    key: 0,
    class: "hermes-status-dot offline"
  },
  Fc = {
    key: 0
  },
  Bc = {
    class: "hermes-session-actions"
  },
  $c = ["disabled"],
  Sc = ["disabled"],
  Tc = ["disabled"],
  Mc = ["disabled"],
  Ic = ["disabled"],
  zc = ["disabled"],
  jc = {
    key: 0,
    class: "hermes-error",
    role: "alert"
  },
  Jc = ["disabled"],
  Lc = {
    key: 1,
    class: "hermes-empty",
    role: "status"
  },
  Pc = {
    key: 2,
    class: "hermes-empty"
  },
  qc = {
    class: "hermes-welcome-capabilities"
  },
  Nc = ["disabled", "onClick"],
  Oc = {
    viewBox: "0 0 24 24",
    "aria-hidden": "true"
  },
  Uc = ["d"],
  Wc = {
    key: 0,
    class: "hermes-tool-results"
  },
  Zc = ["data-call-index"],
  Hc = ["aria-label", "onClick"],
  Xc = {
    tabindex: "0"
  },
  Kc = {
    key: 1,
    class: "hermes-delegation-result",
    "aria-label": "子任务结果"
  },
  Vc = {
    key: 0
  },
  Yc = ["disabled"],
  Gc = {
    key: 0,
    class: "hermes-author"
  },
  Qc = {
    key: 2,
    class: "hermes-user-text"
  },
  ed = {
    class: "hermes-message-actions"
  },
  td = ["aria-label", "title", "onClick"],
  nd = {
    viewBox: "0 0 20 20",
    "aria-hidden": "true"
  },
  ld = {
    key: 0,
    d: "m4 10 4 4 8-8"
  },
  sd = {
    key: 1,
    d: "M7 7h9v10H7zM4 13H3V3h10v1"
  },
  id = {
    key: 5,
    class: "hermes-message assistant is-streaming"
  },
  ad = {
    key: 6,
    class: "hermes-interaction"
  },
  od = {
    key: 0
  },
  rd = {
    key: 1
  },
  ud = ["onClick"],
  cd = {
    for: "hermes-clarification"
  },
  dd = {
    key: 0,
    class: "hermes-choices"
  },
  fd = ["disabled", "value"],
  hd = ["disabled", "value"],
  vd = ["disabled"],
  pd = ["disabled"],
  md = {
    key: 1,
    class: "hermes-background-status",
    role: "status"
  },
  gd = {
    key: 0,
    class: "hermes-composer-notice"
  },
  kd = {
    role: "status"
  },
  bd = ["maxlength", "disabled", "placeholder"],
  _d = {
    class: "hermes-input-toolbar"
  },
  wd = ["disabled"],
  yd = ["aria-label", "title", "disabled"],
  xd = {
    id: "hermes-input-help",
    class: "hermes-input-help",
    role: "status"
  },
  Ht = "请基于工作区中的这份文件继续修改：",
  Rd = it({
    __name: "WorkspaceView",
    props: {
      identity: {},
      active: {
        type: Boolean,
        default: !0
      },
      sidebarTarget: {
        default: ""
      }
    },
    setup(e) {
      const t = x(!1),
        l = x(),
        i = sl(() => il(() => import("./WorkbenchConsole-D0b9GqsR-pf15.js"), __vite__mapDeps([3, 4, 1, 2]))),
        s = sl(() => il(() => import("./DesktopWorkspace-DIdtep-a-pf15.js"), __vite__mapDeps([5, 1, 2]))),
        n = e,
        o = Y(() => n.identity.permissions.includes("showcase.view")),
        a = ki(),
        r = new Map,
        d = x(!1),
        p = x(!1);
      async function v() {
        var c;
        p.value = !p.value, p.value && (await Fe(), (c = document.getElementById("hermes-search")) == null || c.focus())
      }

      function y() {
        var c;
        r.set(L.value ?? "", {
          top: ((c = ee.value) == null ? void 0 : c.scrollTop) ?? 0,
          following: te.value,
          draft: le.value
        })
      }

      function g(c) {
        c.key !== "Enter" || c.shiftKey || c.ctrlKey || c.altKey || c.metaKey || c.isComposing || c.keyCode === 229 || d.value || (c.preventDefault(), jl())
      }
      const h = x("chat"),
        $ = x(!1),
        R = x(!1),
        z = x(!1),
        T = x("files"),
        B = Y(() => n.identity.user.is_admin && n.identity.permissions.includes("settings.connections.manage")),
        D = Y(() => B.value || o.value),
        A = Y(() => {
          const c = a == null ? void 0 : a.currentRoute.value.path,
            u = c == null ? void 0 : c.split("/").filter(Boolean)[2],
            b = a ? ["desktop", "resources", "automation", "memory", "overview", "settings"].includes(u ?? "") ? u : "chat" : h.value;
          return !D.value && b !== "chat" ? "chat" : b
        });
      async function M(c) {
        if (!(c === A.value || R.value)) {
          if (a) {
            await a.push({
              path: `/business-ai/workspace/${c==="chat"?"":`${c}/`}`,
              query: L.value ? {
                session: L.value
              } : {}
            });
            return
          }
          $.value && !window.confirm("当前内容尚未保存，是否放弃草稿并切换？") || ($.value = !1, h.value = c)
        }
      }
      async function Z(c) {
        if (!(!D.value || R.value)) {
          if (a) {
            await a.push({
              path: "/business-ai/workspace/desktop/",
              query: {
                ...L.value ? {
                  session: L.value
                } : {},
                tool: c
              }
            });
            return
          }
          $.value && !window.confirm("当前内容尚未保存，是否放弃草稿并切换？") || ($.value = !1, T.value = c, h.value = "desktop")
        }
      }
      Re(A, c => {
        $.value = !1, c === "desktop" && (z.value = !0)
      }, {
        immediate: !0
      });
      const H = x(null);

      function X(c) {
        H.value && !H.value.contains(c.target) && (H.value.open = !1)
      }
      const oe = [{
        text: "对比上周各渠道投放表现",
        icon: lt.overview.icon
      }, {
        text: "把这段复盘整理成待办",
        icon: lt.memory.icon
      }, {
        text: "列出本周经营周报提纲",
        icon: lt.resources.icon
      }];
      async function ne(c) {
        var u;
        le.value.trimEnd().split(`
`).pop() !== c && (le.value = le.value.trim() ? `${le.value}
${c}` : c), await Fe(), (u = Qe.value) == null || u.focus()
      }
      const ee = x(null),
        te = x(!0),
        se = x(""),
        F = x([]),
        W = x(""),
        j = x(!1),
        E = x(!1),
        Q = x(!1),
        ye = x(!1),
        V = x(!1),
        Be = x(0),
        xe = x(null),
        Pe = x(""),
        Qe = x(null),
        ot = x(!1),
        Mt = x(!1),
        rt = x(""),
        It = x(null),
        pl = x(160),
        ml = x(400);
      let zt;

      function gl() {
        var b, w, C;
        const c = (b = It.value) == null ? void 0 : b.getBoundingClientRect(),
          u = (C = (w = It.value) == null ? void 0 : w.parentElement) == null ? void 0 : C.getBoundingClientRect();
        !(c != null && c.height) || !(u != null && u.height) || (pl.value = u.bottom - c.top + 12, ml.value = Math.max(96, c.top - u.top - 68))
      }
      let En, ut;
      const ve = x([]),
        ae = x([]),
        kl = Y(() => {
          const c = [];
          let u = [];
          const b = () => {
            const w = u.some(U => U.message.role === "tool" || pt(U.message)),
              C = u.findLast(U => U.message.role === "assistant"),
              m = u.findLast(U => U.message.role === "tool" || pt(U.message));
            let q;
            for (const U of u) {
              const G = w && U.message.role === "assistant" && (U !== C || U.index < ((m == null ? void 0 : m.index) ?? -1));
              U.message.role === "tool" || G ? (q || (q = {
                ...U,
                tools: []
              }, c.push(q)), q.tools.push(U)) : c.push(U)
            }
            u = []
          };
          return ae.value.forEach((w, C) => {
            var m;
            w.role === "session_meta" || !((m = w.content) != null && m.trim()) || w.role === "user" && w.content === _n || (w.role === "user" && !pt(w) && b(), u.push({
              message: w,
              index: C
            }))
          }), b(), c
        }),
        qe = x([]),
        Fn = x(),
        Bn = x(),
        $n = x(window.innerWidth >= 1200),
        Sn = x(!1),
        Tn = Y(() => $n.value && !Sn.value),
        Gs = Y(() => kl.value.flatMap(c => c.tools && !(S.value && c.index >= Tl.value) ? c.tools.filter(u => u.message.role === "tool").map(u => ({
          index: u.index,
          name: u.message.tool_name || "工具调用"
        })) : []).slice(-5).reverse());

      function bl() {
        var c;
        $n.value ? Sn.value = !1 : (c = Fn.value) == null || c.show()
      }

      function Qs(c) {
        var w;
        const u = (w = ee.value) == null ? void 0 : w.querySelector(`[data-call-index="${c}"]`),
          b = u == null ? void 0 : u.closest("details");
        !u || !b || (b.open = !0, u.focus({
          preventScroll: !0
        }), u.scrollIntoView({
          block: "center"
        }))
      }
      Re([() => n.active, A, () => a == null ? void 0 : a.currentRoute.value.fullPath], () => {
        var c;
        return (c = Fn.value) == null ? void 0 : c.closeDrawer()
      });
      const pe = x(null),
        Mn = x(),
        ct = x(!1),
        kt = x(!1);
      let jt = 0,
        In, $e, je;
      const L = x(null),
        le = x(""),
        re = x(""),
        bt = x(""),
        _t = x(""),
        zn = c => `hermes-draft:${n.identity.user.id}:${c??"new"}`;

      function jn(c) {
        try {
          return localStorage.getItem(zn(c)) ?? ""
        } catch {
          return ""
        }
      }

      function _l(c, u = L.value) {
        try {
          c ? localStorage.setItem(zn(u), c) : localStorage.removeItem(zn(u))
        } catch {}
      }
      Re(le, c => _l(c), {
        flush: "sync"
      });
      const Me = x(!0),
        Ke = x(!0),
        dt = x(!0),
        wl = x(!1),
        S = x(null),
        wt = x(!1),
        Ce = x(!1),
        me = x(!1),
        Je = x(!1),
        yt = x(""),
        ft = x(""),
        xt = x([]),
        Jt = x(""),
        Rt = x({
          skills: [],
          mcp: [],
          revision: 0
        }),
        et = x(!1),
        yl = Y(() => Ce.value || me.value || !!S.value || !Me.value),
        sn = x(0);
      Re([L, sn], () => {
        l.value = void 0
      });
      const Jn = x(new Set);
      let Ne = !1,
        Ct = null,
        Ie = null,
        Dt = null,
        P = 0,
        Ln;
      const xl = new Set(["completed", "failed", "cancelled", "canceled", "interrupted"]),
        an = Y(() => {
          var c;
          return ve.value.find(u => u.id === L.value) ?? ((c = pe.value) == null ? void 0 : c.find(u => u.id === L.value)) ?? Mn.value
        }),
        on = Y(() => (pe.value ?? ve.value).filter(c => !!c.archived === j.value && (c.title || "未命名对话").toLowerCase().includes(W.value.toLowerCase())).sort((c, u) => +!!u.pinned - +!!c.pinned));

      function ei() {
        const c = ee.value;
        c && (te.value = c.scrollHeight - c.scrollTop - c.clientHeight < 100)
      }
      async function At(c = !1) {
        if (await Fe(), !(!n.active || A.value !== "chat") && (c || te.value)) {
          const u = ee.value;
          u && (u.scrollTop = u.scrollHeight), te.value = !0
        }
      }
      Re([ae, se, bt, F], () => {
        At()
      }, {
        deep: !0,
        flush: "post"
      });
      async function Rl(c = !1) {
        if (Q.value || kt.value && !c) return;
        const u = ++jt;
        $e == null || $e.abort(), $e = new AbortController;
        const b = pe.value ?? ve.value;
        kt.value = !0;
        try {
          const w = await ie.sessionPage(c ? 0 : b.length, j.value, W.value.trim(), $e.signal);
          if (u !== jt || Ne) return;
          pe.value = c ? w.data : [...new Map([...b, ...w.data].map(C => [C.id, C])).values()], E.value = !!w.has_more
        } catch (w) {
          u === jt && !Ne && !($e != null && $e.signal.aborted) && (re.value = Ae(w))
        } finally {
          u === jt && (kt.value = !1)
        }
      }
      Re([W, j], () => {
        clearTimeout(In), jt += 1, $e == null || $e.abort(), kt.value = !1, E.value = !1, In = setTimeout(() => {
          Rl(!0)
        }, 250)
      });
      async function ti() {
        if (!L.value || ye.value || S.value) return;
        const c = L.value,
          u = P,
          b = ee.value,
          w = (b == null ? void 0 : b.scrollHeight) ?? 0,
          C = (b == null ? void 0 : b.scrollTop) ?? 0;
        ye.value = !0, te.value = !1;
        try {
          const m = await ie.messagePage(c, Be.value);
          if (u !== P) return;
          ae.value = [...m.data, ...ae.value], Be.value += m.data.length, V.value = m.data.length === 100, await Fe(), b && (b.scrollTop = C + b.scrollHeight - w)
        } catch (m) {
          re.value = Ae(m)
        } finally {
          ye.value = !1
        }
      }
      async function Lt(c) {
        var C, m, q;
        H.value && (H.value.open = !1);
        const u = an.value;
        if (!u || S.value || Q.value) return;
        let b = null;
        if (c === "rename") {
          const U = K(u.title || "");
          if (b = window.prompt("对话名称", U), !(b != null && b.trim()) || b === U) return
        }
        if (c === "delete" && !window.confirm("永久删除这个对话及其消息？此操作无法撤销。") || c === "fork" && !window.confirm(o.value ? "从当前记录创建分支对话？原对话将保留。" : "从当前记录创建分支对话？epoch 会将原对话标记为已分支。")) return;
        const w = P;
        Q.value = !0, re.value = "";
        try {
          if (c === "delete") {
            if (!(await ie.deleteSession(n.identity.csrf_token, u.id)).deleted) throw new Error("epoch 未删除此对话，请刷新后重试。");
            ve.value = ve.value.filter(G => G.id !== u.id), pe.value = ((C = pe.value) == null ? void 0 : C.filter(G => G.id !== u.id)) ?? null, w === P && L.value === u.id && fn()
          } else if (c === "fork") {
            const U = await ie.forkSession(n.identity.csrf_token, u.id);
            ve.value.unshift(U.session), pe.value && pe.value.unshift(U.session), w === P && L.value === u.id && await Wt(U.session.id)
          } else {
            const U = await ie.updateSession(n.identity.csrf_token, u.id, c === "rename" ? {
              title: b.trim().slice(0, 200)
            } : c === "pin" ? {
              pinned: !u.pinned
            } : {
              archived: !u.archived
            });
            Object.assign(u, U.session);
            const G = (m = pe.value) == null ? void 0 : m.find(Ee => Ee.id === u.id);
            G && Object.assign(G, U.session), c === "archive" && (ve.value = ve.value.filter(Ee => Ee.id !== u.id), pe.value = ((q = pe.value) == null ? void 0 : q.filter(Ee => Ee.id !== u.id)) ?? null), c === "archive" && w === P && L.value === u.id && fn()
          }
        } catch (U) {
          re.value = Ae(U)
        } finally {
          Q.value = !1
        }
      }
      async function Pn(c, u) {
        const b = P;
        try {
          if (await navigator.clipboard.writeText(c), b !== P) return;
          xe.value = u, clearTimeout(En), En = setTimeout(() => {
            xe.value = null
          }, 1800)
        } catch {
          b === P && (re.value = "复制失败，请手动选择文本复制。")
        }
      }
      const Et = Y(() => le.value.startsWith(Ht) && le.value.includes(`
`) ? le.value.split(`
`, 1)[0] : ""),
        Cl = Y(() => Et.value ? Ht + Xt(Et.value.slice(Ht.length)) : ""),
        Dl = Y({
          get: () => Cl.value + le.value.slice(Et.value.length),
          set(c) {
            const u = Cl.value;
            le.value = u && (c === u || c.startsWith(u + `
`)) ? Et.value + c.slice(u.length) : c
          }
        });
      async function ni(c) {
        var b;
        if (S.value || me.value || Ce.value) return;
        const u = `${Ht}${c.slice(ln.length)}
保留原文件，修改后另存一个新版本。
修改要求：`;
        Et.value ? le.value = Ht + c.slice(ln.length) + le.value.slice(Et.value.length) : le.value = u + le.value, Pe.value = `已关联 ${Xt(c)}，补充修改要求后发送。`, await Fe(), (b = Qe.value) == null || b.focus({
          preventScroll: !0
        })
      }
      async function li() {
        const c = L.value;
        if (!c || ct.value || S.value || Ce.value) return;
        je = new AbortController;
        const u = je;
        ct.value = !0, re.value = "";
        try {
          const b = await Ou(c, u.signal);
          if (u.signal.aborted || Ne || L.value !== c) return;
          const w = new Blob([Uu(b, n.identity.user.username, "epoch")], {
              type: "text/markdown;charset=utf-8"
            }),
            C = URL.createObjectURL(w),
            m = document.createElement("a");
          m.href = C, m.download = "对话记录.md", document.body.append(m), m.click(), m.remove(), setTimeout(() => URL.revokeObjectURL(C), 0)
        } catch (b) {
          !u.signal.aborted && !Ne && L.value === c && (re.value = Ae(b))
        } finally {
          je === u && (ct.value = !1, je = void 0)
        }
      }
      async function si() {
        var w, C, m, q;
        const c = ((w = S.value) == null ? void 0 : w.run_id) ?? ((C = S.value) == null ? void 0 : C.id),
          u = le.value.trim(),
          b = P;
        if (!(!c || !Bl.value)) {
          ot.value = !0, re.value = "";
          try {
            const U = await ie.steer(n.identity.csrf_token, c, u);
            if (b !== P || (((m = S.value) == null ? void 0 : m.run_id) ?? ((q = S.value) == null ? void 0 : q.id)) !== c) return;
            if (!U.accepted) throw new Error("此运行暂未接受补充指令，请检查运行状态。");
            le.value = "", Pe.value = `补充指令已接收，将在执行中处理：${u}`, F.value.push({
              text: `补充指令已提交：${u}`
            })
          } catch (U) {
            b === P && (re.value = Ae(U))
          } finally {
            b === P && (ot.value = !1)
          }
        }
      }
      const Al = Y(() => !!le.value.trim() && !et.value && !ct.value && !t.value && !Ce.value && !me.value && !ot.value && !Jn.value.has(L.value ?? "") && !S.value && Me.value && Ke.value),
        Ft = c => `hermes-active-run:${n.identity.user.id}:${c}`,
        Se = Y(() => {
          var c, u, b, w;
          return ((u = (c = S.value) == null ? void 0 : c.pending_controls) == null ? void 0 : u.find(C => C.kind === "approval")) ?? ((b = S.value) == null ? void 0 : b.pending_approval) ?? ((w = S.value) == null ? void 0 : w.approval) ?? null
        }),
        Pt = Y(() => {
          var c;
          return String(((c = Se.value) == null ? void 0 : c.command) ?? "")
        }),
        De = Y(() => {
          var c, u, b;
          return ((u = (c = S.value) == null ? void 0 : c.pending_controls) == null ? void 0 : u.find(w => w.kind === "clarify")) ?? ((b = S.value) == null ? void 0 : b.pending_clarification) ?? null
        });

      function El() {
        yt.value = "", ft.value = "", xt.value = []
      }
      const Ve = Y(() => {
          const c = S.value,
            u = De.value;
          return !c || !u ? "" : "hermes-clarification:" + JSON.stringify([n.identity.user.id, L.value, c.run_id ?? c.id, u.prompt_id ?? u.request_id ?? u.question ?? u.message ?? u.prompt, u.execution_generation ?? c.execution_generation])
        }),
        rn = x(new Set),
        qn = x(new Set),
        qt = Y(() => rn.value.has(Ve.value) || qn.value.has(Ve.value));
      Re(Ve, (c, u, b) => {
        if (El(), !!c) {
          try {
            const w = JSON.parse(sessionStorage.getItem(c) ?? "null");
            w && typeof w.note == "string" && typeof w.choice == "string" && Array.isArray(w.selections) && w.selections.every(C => typeof C == "string") && (yt.value = w.note, ft.value = w.choice, xt.value = w.selections)
          } catch {}
          b(Re([yt, ft, xt], ([w, C, m]) => {
            try {
              w || C || m.length ? sessionStorage.setItem(c, JSON.stringify({
                note: w,
                choice: C,
                selections: m
              })) : sessionStorage.removeItem(c)
            } catch {}
          }, {
            flush: "sync"
          }))
        }
      });
      const Fl = Y(() => {
          var b, w;
          const c = (b = De.value) != null && b.multi_select ? xt.value : ft.value ? [ft.value] : [],
            u = yt.value.trim();
          return c.length ? u ? `${c.join("、")}
补充说明：${u}` : (w = De.value) != null && w.multi_select ? c : c[0] : u
        }),
        Bl = Y(() => !!(S.value && le.value.trim()) && !t.value && !ot.value && !Je.value && !Ce.value && !Se.value && !De.value && Me.value),
        $l = Y(() => dt.value || Ce.value || me.value || ot.value || Je.value || !Me.value || !Ke.value || !!(Se.value || De.value)),
        Sl = Y(() => Ke.value ? Se.value || De.value ? "请先回应上方的确认或问题" : S.value ? "补充指令，调整当前任务…" : "描述任务，或继续追问…" : "请先配置模型连接"),
        Tl = Y(() => {
          var c, u;
          for (let b = ae.value.length - 1; b >= 0; b -= 1)
            if (((c = ae.value[b]) == null ? void 0 : c.role) === "user" && ((u = ae.value[b]) == null ? void 0 : u.content) !== _n && !pt(ae.value[b])) return b + 1;
          return ae.value.length
        }),
        Nt = Y(() => Ys(ae.value)),
        Ot = Y(() => Wu(ae.value)),
        ht = x(!1),
        Ut = x(!1),
        Nn = new Set,
        Ml = (c, u) => `hermes-summary:${n.identity.user.id}:${c}:${u}`,
        On = c => `hermes-summary-stopped:${n.identity.user.id}:${c}`,
        Un = Y(() => me.value || !!(S.value || F.value.length || rt.value)),
        ii = Y(() => {
          if (me.value) return ht.value ? "正在汇总子任务结果…" : "正在发送…";
          if (Je.value) return "正在停止";
          if (Se.value) return "等待你的批准";
          if (De.value) return "需要你补充信息";
          if (wt.value) return "连接中断";
          if (S.value && ht.value) return "正在汇总子任务结果…";
          if (S.value) {
            const c = F.value.filter(u => {
              var b;
              return ((b = u.tool) == null ? void 0 : b.state) === "running"
            });
            return c.length > 1 ? `正在并行执行 ${c.length} 项操作…` : c.length ? wr(c[0].tool.name) : se.value ? "正在生成回答…" : "正在整理信息…"
          }
          return Nt.value ? "子任务仍在执行，结果会自动更新" : rt.value === "completed" ? "已完成" : Jt.value
        }),
        ai = Y(() => ({
          items: S.value ? F.value : [],
          label: ii.value,
          busy: me.value || !!S.value || !!Nt.value,
          interrupted: wt.value,
          reconnecting: Mt.value,
          outcome: rt.value
        }));

      function Il() {
        if (clearTimeout(Ln), !Nt.value || S.value || Ne || !n.active) return;
        const c = L.value,
          u = P;
        c && (Ln = setTimeout(async () => {
          try {
            const b = await ie.messages(c);
            if (u !== P || L.value !== c || S.value || Ne) return;
            qe.value = b.files ?? [], ae.value = b.data ?? [], Be.value = ae.value.length, V.value = ae.value.length === 500
          } catch {}
          u === P && Il()
        }, 4e3))
      }
      Re([Nt, S], Il, {
        flush: "post"
      });
      async function zl(c = !1) {
        const u = L.value,
          b = Ot.value,
          w = P;
        if (!u || !b || Ne || !n.active || A.value !== "chat" || dt.value || Ce.value || S.value || me.value || et.value || !Me.value || !Ke.value || localStorage.getItem(On(u))) return;
        const C = Ml(u, b);
        if (!(Nn.has(C) && !c)) {
          Nn.add(C), ht.value = !0, Ut.value = !1, me.value = !0, rt.value = "", re.value = "", F.value = [], ut = void 0;
          try {
            const m = localStorage.getItem(C),
              q = m ? {
                run_id: m
              } : await ie.createRun(n.identity.csrf_token, u, _n, `delegation-${b}`);
            localStorage.setItem(C, q.run_id), localStorage.setItem(Ft(u), q.run_id), w === P && L.value === u && await un(q.run_id, w)
          } catch (m) {
            w === P ? (re.value = `自动汇总暂未完成：${Ae(m)}`, Ut.value = !0, ht.value = !1) : Nn.delete(C)
          } finally {
            w === P && (me.value = !1)
          }
        }
      }
      Re([Ot, S, Ce, dt, me, et, Me, Ke, () => n.active, A], () => {
        zl()
      }, {
        flush: "post"
      });

      function jl() {
        return S.value ? si() : ui()
      }

      function Jl() {
        const c = Qe.value;
        c && (c.style.height = "0px", c.style.height = `${Math.max(54,Math.min(160,c.scrollHeight))}px`)
      }

      function Wn() {
        $n.value = window.innerWidth >= 1200, Jl(), gl(), te.value && At()
      }
      Re([le, () => n.active, Sl], () => {
        Fe(Jl)
      }, {
        flush: "post"
      });
      async function oi() {
        if (Mt.value) return;
        const c = P;
        Mt.value = !0;
        try {
          await un()
        } finally {
          c === P && (Mt.value = !1)
        }
      }
      async function _applyAiHandoff() {
        const q = a == null ? void 0 : a.currentRoute.value.query;
        const raw = typeof(q == null ? void 0 : q.aiPrompt) == "string" ? q.aiPrompt.trim() : "";
        if (!raw) return !1;
        const ctx = typeof(q == null ? void 0 : q.aiContext) == "string" ? q.aiContext.trim() : "";
        L.value !== null && await fn(!0);
        le.value = raw;
        _l(raw, null);
        Pe.value = ctx ? `已带入看板上下文 · ${ctx}（按 Enter 立即分析，或补充条件）` : "已带入看板上下文（按 Enter 立即分析，或补充条件）";
        a && await a.replace({
          path: "/business-ai/workspace/",
          query: {
            new: "1"
          }
        });
        await Fe();
        Jl();
        Qe.value && Qe.value.focus();
        return !0
      }
      async function ri() {
        var c;
        dt.value = !0, re.value = "";
        try {
          a && await a.isReady();
          const [u, b] = await Promise.all([ie.status(), ie.sessions()]);
          Me.value = u.available, Ke.value = u.configured, ve.value = b.data ?? [], E.value = !!b.has_more, wl.value = !0;
          const w = a == null ? void 0 : a.currentRoute.value.query.session,
            C = typeof w == "string" ? w : (a == null ? void 0 : a.currentRoute.value.query.new) === "1" ? null : (c = ve.value.find(m => localStorage.getItem(Ft(m.id))) ?? ve.value[0]) == null ? void 0 : c.id;
          C && n.active && (await Wt(C, !0), a && !w && n.active && L.value === C && !a.currentRoute.value.query.session && a.currentRoute.value.query.new !== "1" && await a.replace({
            path: a.currentRoute.value.path,
            query: {
              ...a.currentRoute.value.query,
              session: C
            }
          }))
        } catch (u) {
          re.value = Ae(u)
        } finally {
          L.value || (le.value = jn(null)), dt.value = !1;
          n.active && await _applyAiHandoff()
        }
      }
      async function Wt(c, u = !1) {
        if (et.value) return;
        if (!a && !u) {
          if (R.value || $.value && !window.confirm("当前内容尚未保存，是否放弃草稿并切换？")) return;
          $.value = !1, h.value = "chat"
        }
        if (!u && n.active && A.value === "chat" && L.value === c) return;
        if (a && !u) {
          await a.push({
            path: "/business-ai/workspace/",
            query: {
              session: c
            }
          });
          return
        }
        y(), Ct = null, dn();
        const b = P;
        Ce.value = !0, Mn.value = (pe.value ?? ve.value).find(C => C.id === c) ?? ve.value.find(C => C.id === c), L.value = c, qe.value = [], ae.value = [], re.value = "", Jt.value = "";
        const w = r.get(c);
        le.value = (w == null ? void 0 : w.draft) ?? jn(c), te.value = (w == null ? void 0 : w.following) ?? !0;
        try {
          const C = await ie.messages(c);
          if (b !== P || L.value !== c) return;
          qe.value = C.files ?? [], ae.value = C.data ?? [], Be.value = ae.value.length, V.value = ae.value.length === 500;
          const m = localStorage.getItem(Ft(c));
          m && Ot.value && (ht.value = localStorage.getItem(Ml(c, Ot.value)) === m), m && await un(m, b)
        } catch (C) {
          b === P && (re.value = Ae(C))
        } finally {
          b === P && (Ce.value = !1)
        }
        b === P && (await Fe(), w && !w.following && ee.value ? ee.value.scrollTop = w.top : await At(!0))
      }
      async function ui() {
        var U, G, Ee;
        const c = le.value.trim();
        if (!c || !Al.value) return;
        const u = document.activeElement === Qe.value || ((U = document.activeElement) == null ? void 0 : U.classList.contains("hermes-send"));
        ht.value = !1, Ut.value = !1, L.value && localStorage.removeItem(On(L.value));
        const b = {
            skills: [...Rt.value.skills],
            mcp: [...Rt.value.mcp],
            revision: 0
          },
          w = P,
          C = L.value ?? "";
        let m = null,
          q;
        Pe.value = "", me.value = !0, re.value = "", Jt.value = "", rt.value = "", te.value = !0, se.value = "", F.value = [], ut = void 0;
        try {
          if (o.value) {
            const ue = await ie.showcaseTurn(n.identity.csrf_token, L.value, c, L.value ? void 0 : l.value, L.value ? void 0 : Rt.value);
            if (Ne) return;
            ve.value = [ue.session, ...ve.value.filter(we => we.id !== ue.session.id)], pe.value && (ue.session.title ?? "").toLowerCase().includes(W.value.trim().toLowerCase()) && (pe.value = [ue.session, ...pe.value.filter(we => we.id !== ue.session.id)]), w === P && (le.value = "", L.value = ue.session.id, ae.value.push(...ue.messages), Be.value = ae.value.length, a && n.active && await a.replace({
              path: "/business-ai/workspace/",
              query: {
                session: ue.session.id
              }
            }), await At(!0));
            return
          }
          let de = L.value;
          if (de) w === P && (q = {
            role: "user",
            content: c
          }, ae.value.push(q), le.value = "");
          else {
            const ue = !!Ct,
              we = Ct ?? await ie.createSession(n.identity.csrf_token, c.split(/\r?\n/, 1)[0].slice(0, 60), l.value);
            if (w === P && (Ct = we), b.skills.length || b.mcp.length || ue) {
              const tt = ue ? (await ie.tools(we.id)).revision : 0;
              await ie.saveTools(n.identity.csrf_token, we.id, {
                ...b,
                revision: tt
              })
            }
            ve.value.some(tt => tt.id === we.id) || (ve.value = [we, ...ve.value]), pe.value && !pe.value.some(tt => tt.id === we.id) && pe.value.unshift(we), de = we.id, w === P && (_l("", null), Ct = null, L.value = we.id, q = {
              role: "user",
              content: c
            }, ae.value.push(q), le.value = "", a && n.active && a.replace({
              path: "/business-ai/workspace/",
              query: {
                session: we.id
              }
            }))
          }
          m = de, Jn.value.add(de);
          const ge = await ie.createRun(n.identity.csrf_token, de, c);
          localStorage.setItem(Ft(de), ge.run_id), w === P && L.value === de ? (S.value = {
            run_id: ge.run_id,
            session_id: de,
            status: ge.status
          }, bt.value = "epoch 正在处理", _t.value = "", Ll(ge.run_id, w)) : !Ne && n.active && L.value === de && !S.value && await un(ge.run_id, P)
        } catch (de) {
          if (w === P) {
            if (re.value = Ae(de), le.value || (le.value = c), q) {
              const ge = ae.value.findIndex(ue => Ri(ue) === q);
              ge >= 0 && ae.value.splice(ge, 1)
            }
          } else {
            const ge = C || (q ? m ?? "" : ""),
              ue = r.get(ge);
            ue != null && ue.draft || r.set(ge, {
              top: (ue == null ? void 0 : ue.top) ?? 0,
              following: (ue == null ? void 0 : ue.following) ?? !0,
              draft: c
            }), n.active && (L.value ?? "") === ge && !le.value && (le.value = c, re.value = Ae(de))
          }
        } finally {
          m && Jn.value.delete(m), w === P && (me.value = !1, await Fe(), u && n.active && A.value === "chat" && (document.activeElement === document.body || document.activeElement === Qe.value || (G = document.activeElement) != null && G.classList.contains("hermes-send")) && ((Ee = Qe.value) == null || Ee.focus({
            preventScroll: !0
          })))
        }
      }

      function Ll(c, u = P) {
        Ie == null || Ie.abort(), Ie = new AbortController, wt.value = !1, Di(c, Ie.signal, b => ci(b, u, c), ut).then(() => {
          u === P && S.value && !xl.has(S.value.status) && Pl(u)
        }).catch(b => {
          u === P && !(b instanceof DOMException && b.name === "AbortError") && Pl(u)
        })
      }

      function ci(c, u, b) {
        var q, U, G, Ee;
        if (u !== P || (((q = S.value) == null ? void 0 : q.run_id) ?? ((U = S.value) == null ? void 0 : U.id)) !== b) return;
        if (typeof c.seq == "number") {
          if (ut != null && c.seq <= ut) return;
          ut = c.seq
        }
        const w = String(c.event ?? c.type ?? "");
        if (w === "message.delta" && (se.value += String(c.delta ?? "")), w === "message.interim" && c.text) {
          const de = String(c.text).trim();
          ((G = F.value.findLast(ge => !ge.tool)) == null ? void 0 : G.text) !== de && (F.value = [...F.value.slice(-49), {
            text: de
          }]), c.already_streamed && se.value.trimEnd().endsWith(de) && (se.value = se.value.trimEnd().slice(0, -de.length).trimEnd())
        }
        if (w === "tool.started" && se.value.trim()) {
          const de = se.value.trim();
          ((Ee = F.value.findLast(ge => !ge.tool)) == null ? void 0 : Ee.text) !== de && (F.value = [...F.value.slice(-49), {
            text: de
          }]), se.value = ""
        }
        const C = typeof c.tool == "object" && c.tool ? c.tool : null,
          m = String((C == null ? void 0 : C.name) ?? c.tool ?? c.tool_name ?? c.name ?? "工具");
        if (w === "tool.started" ? _t.value = `正在使用 ${m}` : w === "tool.completed" ? _t.value = `${m} ${c.error?"调用失败":"已完成"}` : (w.startsWith("run.") || ["approval.request", "clarify.request", "clarification.request", "approval.settled", "clarify.settled"].includes(w)) && cn(u, b), w === "tool.started" || w === "tool.completed") {
          const de = String(c.tool_call_id ?? ""),
            ge = w === "tool.started" ? "running" : c.error ? "failed" : "completed",
            ue = {
              text: _t.value,
              tool: {
                name: m,
                callId: de,
                runId: b,
                state: ge,
                ...typeof c.error == "string" ? {
                  error: c.error
                } : {},
                ...typeof c.seq == "number" ? {
                  seq: c.seq
                } : {}
              }
            },
            we = de ? F.value.findIndex(tt => {
              var Nl;
              return ((Nl = tt.tool) == null ? void 0 : Nl.callId) === de && tt.tool.runId === b
            }) : -1;
          we >= 0 ? F.value[we] = ue : F.value = [...F.value.slice(-49), ue]
        }
      }

      function Pl(c) {
        c === P && (wt.value = !0, bt.value = "连接已中断，运行状态仍以 epoch 为准", Zn(c))
      }

      function Zn(c = P) {
        !Dt && S.value && (Dt = setTimeout(async () => {
          Dt = null, await cn(c), c === P && S.value && Zn(c)
        }, 2500))
      }
      async function un(c, u = P) {
        var b, w;
        if (!c && L.value && (c = localStorage.getItem(Ft(L.value)) ?? void 0), !!c) try {
          const C = await ie.run(c);
          if (u !== P) return;
          S.value = C, await Hn(C, u), u === P && (((b = S.value) == null ? void 0 : b.run_id) ?? ((w = S.value) == null ? void 0 : w.id)) === c && Ll(c, u)
        } catch (C) {
          u === P && (re.value = Ae(C))
        }
      }
      async function cn(c = P, u) {
        var w, C, m, q;
        const b = ((w = S.value) == null ? void 0 : w.run_id) ?? ((C = S.value) == null ? void 0 : C.id);
        if (b && !(u && b !== u)) try {
          const U = await ie.run(b);
          if (c !== P || (((m = S.value) == null ? void 0 : m.run_id) ?? ((q = S.value) == null ? void 0 : q.id)) !== b) return;
          await Hn(U, c)
        } catch (U) {
          c === P && (re.value = Ae(U))
        }
      }
      async function Hn(c, u = P) {
        if (u !== P) return;
        const b = S.value;
        if (c = {
            ...b,
            ...c,
            run_id: c.run_id ?? c.id ?? (b == null ? void 0 : b.run_id) ?? (b == null ? void 0 : b.id),
            session_id: c.session_id ?? (b == null ? void 0 : b.session_id) ?? L.value ?? ""
          }, S.value = c, Je.value = c.status === "stopping" || Je.value, xl.has(c.status)) {
          const w = c.session_id || L.value;
          if (localStorage.removeItem(Ft(w)), S.value = null, Je.value = !1, wt.value = !1, bt.value = "", _t.value = "", rt.value = c.status, Jt.value = c.status === "completed" ? "" : c.error || (c.status === "failed" ? "运行失败" : "运行已取消"), Ie == null || Ie.abort(), L.value === w) {
            const C = await ie.messages(w);
            u === P && L.value === w && (qe.value = C.files ?? [], ae.value = C.data ?? [], se.value = "", Be.value = ae.value.length, V.value = ae.value.length === 500)
          }
        } else bt.value = c.status === "stopping" ? "正在停止，等待 epoch 确认" : "epoch 正在处理"
      }
      async function di() {
        var b, w, C, m;
        L.value && localStorage.setItem(On(L.value), "1");
        const c = ((b = S.value) == null ? void 0 : b.run_id) ?? ((w = S.value) == null ? void 0 : w.id);
        if (!c || Je.value) return;
        const u = P;
        Je.value = !0;
        try {
          const q = await ie.stop(n.identity.csrf_token, c);
          u === P && (((C = S.value) == null ? void 0 : C.run_id) ?? ((m = S.value) == null ? void 0 : m.id)) === c && (await Hn(q, u), Zn(u))
        } catch (q) {
          u === P && (Je.value = !1, re.value = Ae(q))
        }
      }
      async function fi(c) {
        var w, C, m;
        const u = ((w = S.value) == null ? void 0 : w.run_id) ?? ((C = S.value) == null ? void 0 : C.id),
          b = P;
        if (!(!u || !Se.value)) try {
          await ie.approve(n.identity.csrf_token, u, {
            choice: c,
            request_id: Se.value.prompt_id ?? Se.value.request_id,
            execution_generation: Se.value.execution_generation ?? ((m = S.value) == null ? void 0 : m.execution_generation)
          }), b === P && await cn(b, u)
        } catch (q) {
          b === P && (re.value = Ae(q))
        }
      }
      async function hi() {
        var m, q, U;
        const c = ((m = S.value) == null ? void 0 : m.run_id) ?? ((q = S.value) == null ? void 0 : q.id),
          u = P,
          b = De.value,
          w = Fl.value,
          C = Ve.value;
        if (!(!c || !b || !w || qt.value)) {
          rn.value.add(C), re.value = "";
          try {
            await ie.clarify(n.identity.csrf_token, c, {
              request_id: b.prompt_id ?? b.request_id,
              execution_generation: b.execution_generation ?? ((U = S.value) == null ? void 0 : U.execution_generation),
              answer: w
            }), qn.value.add(C), Ve.value === C && El();
            try {
              sessionStorage.removeItem(C)
            } catch {}
            u === P && Ve.value === C && await cn(u, c)
          } catch (G) {
            u === P && Ve.value === C && (re.value = Ae(G))
          } finally {
            rn.value.delete(C)
          }
        }
      }

      function dn() {
        Pe.value = "", ht.value = !1, Ut.value = !1, clearTimeout(Ln), je == null || je.abort(), je = void 0, ct.value = !1, se.value = "", F.value = [], ut = void 0, P += 1, Ie == null || Ie.abort(), Ie = null, Dt && clearTimeout(Dt), Dt = null, S.value = null, Ce.value = !1, me.value = !1, ot.value = !1, Mt.value = !1, rt.value = "", Je.value = !1, wt.value = !1, bt.value = "", _t.value = "", xe.value = null, clearTimeout(En)
      }
      async function fn(c = !1) {
        var b;
        if (et.value) return;
        if (!a) {
          if (R.value || $.value && !window.confirm("当前内容尚未保存，是否放弃草稿并切换？")) return;
          $.value = !1, h.value = "chat"
        }
        if (a && !c && (await a.push({
            path: "/business-ai/workspace/",
            query: {
              new: "1"
            }
          }), a.currentRoute.value.path !== "/business-ai/workspace/" || a.currentRoute.value.query.new !== "1")) return;
        const u = c ? ((b = r.get("")) == null ? void 0 : b.draft) ?? jn(null) : "";
        y(), Ct = null, sn.value += 1, dn(), L.value = null, Mn.value = void 0, qe.value = [], ae.value = [], V.value = !1, te.value = !0, le.value = u, Rt.value = {
          skills: [],
          mcp: [],
          revision: 0
        }, Jt.value = ""
      }

      function Ae(c) {
        return c instanceof Ci || c instanceof Error ? c.message : "epoch 暂时不可用"
      }

      function ql(c) {
        if (c == null) return "";
        const u = new Date(typeof c == "number" ? c * 1e3 : c);
        return Number.isNaN(u.getTime()) ? "" : u.toLocaleDateString("zh-CN", {
          timeZone: "Asia/Shanghai"
        })
      }
      const Xn = a == null ? void 0 : a.beforeEach((c, u) => !(et.value || R.value || c.fullPath !== u.fullPath && $.value && !window.confirm("当前内容尚未保存，是否放弃草稿并切换？")));
      return Re([() => n.active, () => a == null ? void 0 : a.currentRoute.value.fullPath], async ([c], [u]) => {
        var C;
        if (!c) {
          u && (y(), dn());
          return
        }
        if (!wl.value) return;
        const b = a == null ? void 0 : a.currentRoute.value.query.session;
        if (typeof(a == null ? void 0 : a.currentRoute.value.query.aiPrompt) == "string" && a.currentRoute.value.query.aiPrompt.trim()) {
          await _applyAiHandoff();
          return
        }
        if ((a == null ? void 0 : a.currentRoute.value.query.new) === "1") {
          L.value !== null && fn(!0);
          return
        }
        if (a && A.value === "chat" && !b && L.value === null && r.has("")) {
          a.replace({
            path: "/business-ai/workspace/",
            query: {
              new: "1"
            }
          });
          return
        }
        const w = typeof b == "string" ? b : L.value ?? ((C = ve.value[0]) == null ? void 0 : C.id);
        w && (!u || w !== L.value) && (await Wt(w, !0), a && !b && n.active && L.value === w && !a.currentRoute.value.query.session && a.currentRoute.value.query.new !== "1" && a.replace({
          path: a.currentRoute.value.path,
          query: {
            ...a.currentRoute.value.query,
            session: w
          }
        })), u || ie.status().then(m => {
          Me.value = m.available, Ke.value = m.configured
        }).catch(() => {})
      }), yn(ri), yn(() => {
        Wn(), window.addEventListener("resize", Wn), document.addEventListener("pointerdown", X), typeof ResizeObserver < "u" && It.value && (zt = new ResizeObserver(() => {
          gl(), te.value && At()
        }), zt.observe(It.value))
      }), mt(() => {
        zt == null || zt.disconnect(), window.removeEventListener("resize", Wn), document.removeEventListener("pointerdown", X)
      }), mt(() => {
        Ne = !0, Xn == null || Xn(), clearTimeout(In), $e == null || $e.abort(), je == null || je.abort()
      }), mt(dn), (c, u) => {
        var b, w, C;
        return k(), _("main", {
          class: Ue(["hermes-workspace", {
            "standalone-workspace": !e.sidebarTarget
          }])
        }, [(k(), ze(hn, {
          to: e.sidebarTarget ? "#platform-conversation-search" : "body",
          disabled: !e.sidebarTarget
        }, [f("button", {
          class: "hermes-search-toggle",
          type: "button",
          "aria-label": "搜索对话",
          "aria-expanded": p.value,
          "aria-controls": "hermes-history-filters",
          onClick: v
        }, [...u[32] || (u[32] = [f("svg", {
          viewBox: "0 0 24 24",
          "aria-hidden": "true"
        }, [f("circle", {
          cx: "10.5",
          cy: "10.5",
          r: "6.5"
        }), f("path", {
          d: "m16 16 4.5 4.5"
        })], -1)])], 8, ic)], 8, ["to", "disabled"])), (k(), ze(hn, {
          to: e.sidebarTarget ? "#platform-conversation-actions" : "body",
          disabled: !e.sidebarTarget
        }, [f("div", ac, [f("button", {
          class: "hermes-new",
          type: "button",
          "aria-label": "新建对话",
          onClick: u[0] || (u[0] = m => fn())
        }, [...u[33] || (u[33] = [f("svg", {
          viewBox: "0 0 24 24",
          "aria-hidden": "true"
        }, [f("path", {
          d: "M12 5v14M5 12h14"
        })], -1), he("新建对话", -1)])]), f("nav", oc, [(k(!0), _(fe, null, _e(N(ll).slice(0, D.value ? 3 : 1), m => (k(), _("button", {
          key: m.id,
          type: "button",
          "aria-current": A.value === m.id ? "page" : void 0,
          disabled: R.value,
          onClick: q => M(m.id)
        }, [(k(), _("svg", uc, [f("path", {
          d: m.icon
        }, null, 8, cc)])), f("span", null, I(m.label), 1)], 8, rc))), 128)), D.value ? (k(), _("details", {
          key: 0,
          class: "hermes-more",
          open: N(ll).slice(3).some(m => m.id === A.value)
        }, [u[34] || (u[34] = f("summary", null, [f("svg", {
          viewBox: "0 0 24 24",
          "aria-hidden": "true"
        }, [f("path", {
          d: "M4 12h1m6 0h1m6 0h1",
          "stroke-width": "3"
        })]), he("更多功能"), f("svg", {
          viewBox: "0 0 24 24",
          "aria-hidden": "true"
        }, [f("path", {
          d: "m7 10 5 5 5-5"
        })])], -1)), (k(!0), _(fe, null, _e(N(ll).slice(3), m => (k(), _("button", {
          key: m.id,
          type: "button",
          "aria-current": A.value === m.id ? "page" : void 0,
          disabled: R.value,
          onClick: q => M(m.id)
        }, [(k(), _("svg", hc, [f("path", {
          d: m.icon
        }, null, 8, vc)])), f("span", null, I(m.label), 1)], 8, fc))), 128))], 8, dc)) : J("", !0)]), p.value ? (k(), _("div", pc, [Oe(f("input", {
          id: "hermes-search",
          "onUpdate:modelValue": u[1] || (u[1] = m => W.value = m),
          "aria-label": "搜索全部对话",
          maxlength: "200",
          placeholder: "搜索对话…"
        }, null, 512), [
          [bn, W.value]
        ]), Oe(f("select", {
          "onUpdate:modelValue": u[2] || (u[2] = m => j.value = m),
          "aria-label": "对话状态",
          disabled: Q.value
        }, [...u[35] || (u[35] = [f("option", {
          value: !1
        }, "进行中", -1), f("option", {
          value: !0
        }, "已归档", -1)])], 8, mc), [
          [bi, j.value]
        ])])) : J("", !0)])], 8, ["to", "disabled"])), (k(), ze(hn, {
          to: e.sidebarTarget ? "#platform-pinned-conversations" : "body",
          disabled: !e.sidebarTarget
        }, [on.value.some(m => m.pinned) ? (k(), _("div", gc, [u[36] || (u[36] = f("h2", {
          class: "hermes-history-label"
        }, [f("svg", {
          viewBox: "0 0 24 24",
          "aria-hidden": "true"
        }, [f("path", {
          d: "m15 3 6 6m-1-1-6 6v4l-8-8h4l6-6m-6 10-7 7"
        })]), he("置顶对话")], -1)), f("div", kc, [(k(!0), _(fe, null, _e(on.value.filter(m => m.pinned), m => (k(), _("button", {
          key: m.id,
          type: "button",
          "data-session-id": m.id,
          title: N(K)(m.title || "未命名对话"),
          class: Ue({
            selected: e.active && A.value === "chat" && L.value === m.id
          }),
          "aria-current": e.active && A.value === "chat" && L.value === m.id ? "page" : void 0,
          onClick: q => Wt(m.id)
        }, [f("strong", null, I(N(K)(m.title || "未命名对话")), 1), f("small", null, I(ql(m.started_at)), 1)], 10, bc))), 128))])])) : J("", !0)], 8, ["to", "disabled"])), (k(), ze(hn, {
          to: e.sidebarTarget || "body",
          disabled: !e.sidebarTarget
        }, [f("div", _c, [f("h2", wc, [u[37] || (u[37] = f("svg", {
          viewBox: "0 0 24 24",
          "aria-hidden": "true"
        }, [f("path", {
          d: "M4 10a8 8 0 1 1 1 7M4 5v5h5m3-3v5l3 2"
        })], -1)), he(I(j.value ? "已归档" : "最近对话"), 1)]), f("div", yc, [(k(!0), _(fe, null, _e(on.value.filter(m => !m.pinned), m => (k(), _("button", {
          key: m.id,
          type: "button",
          "data-session-id": m.id,
          title: N(K)(m.title || "未命名对话"),
          class: Ue({
            selected: e.active && A.value === "chat" && L.value === m.id
          }),
          "aria-current": e.active && A.value === "chat" && L.value === m.id ? "page" : void 0,
          onClick: q => Wt(m.id)
        }, [f("strong", null, I(N(K)(m.title || "未命名对话")), 1), f("small", null, I(ql(m.started_at)), 1)], 10, xc))), 128)), !dt.value && !on.value.length ? (k(), _("p", Rc, I(kt.value ? "正在搜索对话…" : o.value && !W.value.trim() ? j.value ? "暂无已归档对话" : "暂无对话" : "没有匹配的对话"), 1)) : J("", !0), E.value ? (k(), _("button", {
          key: 1,
          type: "button",
          disabled: Q.value || kt.value,
          onClick: u[3] || (u[3] = m => Rl())
        }, "加载更多对话", 8, Cc)) : J("", !0)])])], 8, ["to", "disabled"])), Oe(f("div", Dc, [f("section", {
          class: "hermes-chat",
          style: _i({
            "--composer-space": `${pl.value}px`,
            "--tools-height": `${ml.value}px`
          })
        }, [vn(qu, {
          section: "chat",
          class: "hermes-chat-head",
          title: N(K)(((b = an.value) == null ? void 0 : b.title) || "epoch 工作台")
        }, {
          default: wi(() => {
            var m, q;
            return [f("div", Ac, [!Me.value || !Ke.value ? (k(), _("span", Ec, I(Me.value ? "请先配置模型" : "不可用"), 1)) : J("", !0), Tn.value ? J("", !0) : (k(), _("button", {
              key: 1,
              type: "button",
              class: "hermes-panel-toggle",
              "aria-label": "打开会话详情",
              title: "会话文件与工具",
              onClick: bl
            }, [u[38] || (u[38] = f("svg", {
              viewBox: "0 0 24 24",
              "aria-hidden": "true"
            }, [f("rect", {
              x: "3",
              y: "4",
              width: "18",
              height: "16",
              rx: "3"
            }), f("path", {
              d: "M15 4v16m-4-11-3 3 3 3"
            })], -1)), u[39] || (u[39] = f("span", null, "文件与工具", -1)), qe.value.length ? (k(), _("b", Fc, I(qe.value.length), 1)) : J("", !0)])), L.value ? (k(), _("details", {
              key: 2,
              ref_key: "sessionMenu",
              ref: H,
              class: "hermes-session-menu",
              onKeydown: u[9] || (u[9] = xn(U => {
                var G;
                return (G = H.value) == null ? void 0 : G.removeAttribute("open")
              }, ["esc"]))
            }, [u[40] || (u[40] = f("summary", {
              "aria-label": "会话操作",
              title: "会话操作"
            }, "•••", -1)), f("div", Bc, [f("button", {
              type: "button",
              disabled: !!S.value || Q.value,
              onClick: u[4] || (u[4] = U => Lt("rename"))
            }, "重命名", 8, $c), f("button", {
              type: "button",
              disabled: !!S.value || Q.value,
              onClick: u[5] || (u[5] = U => Lt("pin"))
            }, I((m = an.value) != null && m.pinned ? "取消置顶" : "置顶"), 9, Sc), f("button", {
              type: "button",
              disabled: !!S.value || Q.value,
              onClick: u[6] || (u[6] = U => Lt("archive"))
            }, I((q = an.value) != null && q.archived ? "恢复对话" : "归档"), 9, Tc), f("button", {
              type: "button",
              disabled: !!S.value || Q.value,
              onClick: u[7] || (u[7] = U => Lt("fork"))
            }, "分支对话", 8, Mc), f("button", {
              type: "button",
              disabled: !ae.value.length || ct.value || !!S.value || Ce.value,
              onClick: li
            }, I(ct.value ? "正在导出…" : "导出完整对话"), 9, Ic), f("button", {
              type: "button",
              disabled: !!S.value || Q.value,
              onClick: u[8] || (u[8] = U => Lt("delete"))
            }, "删除", 8, zc)])], 544)) : J("", !0)])]
          }),
          _: 1
        }, 8, ["title"]), re.value ? (k(), _("p", jc, I(N(K)(re.value)), 1)) : J("", !0), f("div", {
          ref_key: "transcript",
          ref: ee,
          class: "hermes-transcript",
          "aria-label": "对话消息",
          tabindex: "0",
          onScroll: ei
        }, [V.value ? (k(), _("button", {
          key: 0,
          class: "button hermes-older",
          type: "button",
          disabled: ye.value || !!S.value,
          onClick: ti
        }, I(ye.value ? "正在加载…" : "加载更早消息"), 9, Jc)) : J("", !0), dt.value || Ce.value ? (k(), _("div", Lc, "正在载入对话…")) : !ae.value.length && !Un.value ? (k(), _("div", Pc, [u[41] || (u[41] = f("div", {
          class: "hermes-mark",
          "aria-hidden": "true"
        }, [f("svg", {
          viewBox: "0 0 32 32",
          "aria-hidden": "true",
          fill: "currentColor"
        }, [f("path", {
          d: "M15 1A14 14 0 0 0 1 15h8a6 6 0 0 1 6-6zm2 0a14 14 0 0 1 14 14H17zM1 17h14v14A14 14 0 0 1 1 17Z"
        }), f("path", {
          d: "M31 17a14 14 0 0 1-14 14v-8a6 6 0 0 0 6-6Z",
          opacity: ".6"
        })])], -1)), u[42] || (u[42] = f("h2", null, "开始一个新对话", -1)), u[43] || (u[43] = f("p", null, "选择一个起点，或直接输入你的任务。", -1)), f("div", qc, [(k(), _(fe, null, _e(oe, m => f("button", {
          key: m.text,
          type: "button",
          disabled: $l.value,
          onClick: q => ne(m.text)
        }, [(k(), _("svg", Oc, [f("path", {
          d: m.icon
        }, null, 8, Uc)])), he(I(m.text), 1)], 8, Nc)), 64))])])) : J("", !0), (k(!0), _(fe, null, _e(kl.value, ({
          message: m,
          index: q,
          tools: U
        }) => (k(), _(fe, {
          key: `${L.value}:${m.id||q}`
        }, [U && !(S.value && q >= Tl.value) ? (k(), _("details", Wc, [f("summary", null, "执行过程 · " + I(U.filter(G => G.message.role === "tool").length) + " 次工具调用", 1), f("ol", null, [(k(!0), _(fe, null, _e(U, (G, Ee) => (k(), _("li", {
          key: G.message.id || G.index,
          "data-call-index": G.index,
          tabindex: "-1"
        }, [f("div", null, [f("span", null, I(G.message.role === "assistant" ? "过程说明" : N(K)(G.message.tool_name || "") || `工具结果 ${Ee+1}`), 1), f("button", {
          type: "button",
          "aria-label": G.message.role === "assistant" ? "复制过程说明" : "复制工具结果",
          onClick: de => Pn(G.message.content, G.index)
        }, I(xe.value === G.index ? "已复制" : "复制"), 9, Hc)]), f("pre", Xc, I(N(K)(G.message.content)), 1)], 8, Zc))), 128))])])) : N(pt)(m) ? (k(), _("details", Kc, [f("summary", null, [u[44] || (u[44] = f("svg", {
          viewBox: "0 0 20 20",
          "aria-hidden": "true"
        }, [f("path", {
          d: "m4 10 4 4 8-8"
        })], -1)), he(I(N(wn)(m).length || "") + " 项子任务结果", 1), u[45] || (u[45] = f("span", null, "查看详情", -1))]), (k(!0), _(fe, null, _e(N(wn)(m), (G, Ee) => (k(), _("div", {
          key: Ee
        }, [vn(cl, {
          content: G
        }, null, 8, ["content"])]))), 128)), N(wn)(m).length ? J("", !0) : (k(), _("p", Vc, "结果已返回，将自动继续汇总。")), Ut.value && Ot.value === String(m.id) ? (k(), _("button", {
          key: 1,
          class: "button",
          type: "button",
          disabled: !!S.value || me.value || !Me.value || !Ke.value,
          onClick: u[10] || (u[10] = G => zl(!0))
        }, "重试自动汇总", 8, Yc)) : J("", !0)])) : U ? J("", !0) : (k(), _("article", {
          key: 2,
          class: Ue(["hermes-message", m.role])
        }, [f("div", null, [m.role === "assistant" ? (k(), _("div", Gc, [...u[46] || (u[46] = [f("svg", {
          viewBox: "0 0 32 32",
          "aria-hidden": "true",
          fill: "currentColor"
        }, [f("path", {
          d: "M15 1A14 14 0 0 0 1 15h8a6 6 0 0 1 6-6zm2 0a14 14 0 0 1 14 14H17zM1 17h14v14A14 14 0 0 1 1 17Z"
        }), f("path", {
          d: "M31 17a14 14 0 0 1-14 14v-8a6 6 0 0 0 6-6Z",
          opacity: ".6"
        })], -1), he("epoch", -1)])])) : J("", !0), m.role === "assistant" ? (k(), ze(_r, {
          key: 1,
          content: m.content,
          allowed: B.value,
          "can-refine": !S.value && !me.value && !Ce.value,
          onRefine: ni
        }, null, 8, ["content", "allowed", "can-refine"])) : (k(), _("p", Qc, I(N(K)(m.content)), 1)), f("div", ed, [f("button", {
          class: "hermes-copy",
          type: "button",
          "aria-label": m.role === "assistant" ? "复制回答" : "复制消息",
          title: xe.value === q ? "已复制" : "复制",
          onClick: G => Pn(m.content, q)
        }, [(k(), _("svg", nd, [xe.value === q ? (k(), _("path", ld)) : (k(), _("path", sd))])), f("span", null, I(xe.value === q ? "已复制" : "复制"), 1)], 8, td)])])], 2))], 64))), 128)), !Tn.value && qe.value.length ? (k(), _("button", {
          key: 3,
          type: "button",
          class: "hermes-files-link",
          onClick: bl
        }, [u[47] || (u[47] = f("svg", {
          viewBox: "0 0 24 24",
          "aria-hidden": "true"
        }, [f("path", {
          d: "M3 6h7l2 2h9v11H3z"
        })], -1)), he("查看会话文件（" + I(qe.value.length) + "） ", 1)])) : J("", !0), Un.value ? (k(), ze(jr, yi({
          key: 4
        }, ai.value, {
          onReconnect: oi
        }), null, 16)) : J("", !0), se.value ? (k(), _("article", id, [f("div", null, [vn(cl, {
          content: se.value
        }, null, 8, ["content"])])])) : J("", !0), Se.value ? (k(), _("section", ad, [u[49] || (u[49] = f("strong", null, "epoch 请求批准", -1)), f("p", null, I(N(K)(String(Se.value.description ?? Se.value.message ?? Se.value.prompt ?? "是否允许继续执行？"))), 1), Pt.value ? (k(), _("code", od, I(N(K)(Pt.value)), 1)) : J("", !0), Pt.value !== N(K)(Pt.value) ? (k(), _("p", rd, [u[48] || (u[48] = he("命令已简写，请核对原文后再批准。 ", -1)), f("button", {
          class: "button",
          type: "button",
          onClick: u[11] || (u[11] = m => Pn(Pt.value, -1))
        }, I(xe.value === -1 ? "已复制" : "复制完整命令"), 1)])) : J("", !0), f("div", null, [(k(!0), _(fe, null, _e(Se.value.choices || ["once", "deny"], m => (k(), _("button", {
          key: m,
          class: Ue(["button", {
            primary: m === "once"
          }]),
          type: "button",
          onClick: q => fi(m)
        }, I(m === "once" ? "允许本次" : m === "session" ? "本次会话允许" : m === "always" ? "始终允许" : m === "deny" ? "拒绝" : N(K)(m)), 11, ud))), 128))])])) : J("", !0), De.value ? (k(), _("form", {
          key: 7,
          class: "hermes-interaction",
          onSubmit: $t(hi, ["prevent"])
        }, [f("label", cd, I(N(K)(String(De.value.question ?? De.value.message ?? De.value.prompt ?? "epoch 需要补充信息"))), 1), Array.isArray(De.value.choices) ? (k(), _("div", dd, [(k(!0), _(fe, null, _e(De.value.choices, m => (k(), _("label", {
          key: m
        }, [De.value.multi_select ? Oe((k(), _("input", {
          key: 0,
          "onUpdate:modelValue": u[12] || (u[12] = q => xt.value = q),
          disabled: qt.value,
          type: "checkbox",
          value: m
        }, null, 8, fd)), [
          [ms, xt.value]
        ]) : Oe((k(), _("input", {
          key: 1,
          "onUpdate:modelValue": u[13] || (u[13] = q => ft.value = q),
          disabled: qt.value,
          type: "radio",
          name: "hermes-clarification-choice",
          value: m
        }, null, 8, hd)), [
          [xi, ft.value]
        ]), he(I(N(K)(m)), 1)]))), 128))])) : J("", !0), Oe(f("textarea", {
          id: "hermes-clarification",
          "onUpdate:modelValue": u[14] || (u[14] = m => yt.value = m),
          disabled: qt.value,
          rows: "3",
          placeholder: "补充说明"
        }, null, 8, vd), [
          [bn, yt.value]
        ]), f("button", {
          class: "button primary",
          type: "submit",
          disabled: !Fl.value || qt.value
        }, I(rn.value.has(Ve.value) ? "提交中…" : qn.value.has(Ve.value) ? "已提交" : "提交回答"), 9, pd)], 32)) : J("", !0)], 544), Nt.value && !Un.value ? (k(), _("p", md, "子任务仍在执行，结果会自动更新")) : J("", !0), te.value ? J("", !0) : (k(), _("button", {
          key: 2,
          class: "button hermes-latest",
          type: "button",
          onClick: u[15] || (u[15] = m => At(!0))
        }, "回到最新消息 ↓")), f("div", {
          ref_key: "inputDock",
          ref: It,
          class: "hermes-input-dock"
        }, [Pe.value ? (k(), _("div", gd, [f("p", kd, I(N(K)(Pe.value)), 1), f("button", {
          type: "button",
          "aria-label": "收起操作提示",
          onClick: u[16] || (u[16] = m => Pe.value = "")
        }, "×")])) : J("", !0), f("form", {
          id: "hermes-composer",
          class: "hermes-composer",
          onSubmit: $t(jl, ["prevent"])
        }, [u[50] || (u[50] = f("label", {
          class: "visually-hidden",
          for: "hermes-message"
        }, "发送给 epoch", -1)), Oe(f("textarea", {
          id: "hermes-message",
          ref_key: "composer",
          ref: Qe,
          "onUpdate:modelValue": u[17] || (u[17] = m => Dl.value = m),
          maxlength: o.value ? 6e3 : void 0,
          name: "message",
          rows: "2",
          disabled: $l.value,
          placeholder: Sl.value,
          "aria-describedby": "hermes-input-help",
          onKeydown: g,
          onCompositionstart: u[18] || (u[18] = m => d.value = !0),
          onCompositionend: u[19] || (u[19] = m => d.value = !1)
        }, null, 40, bd), [
          [bn, Dl.value]
        ])], 32), f("div", _d, [(k(), ze(yu, {
          ref_key: "toolPicker",
          ref: Bn,
          key: L.value ?? `new-${sn.value}`,
          "can-manage": B.value,
          showcase: o.value,
          "session-id": L.value,
          csrf: e.identity.csrf_token,
          disabled: yl.value,
          onChange: u[20] || (u[20] = m => Rt.value = m),
          onBusy: u[21] || (u[21] = m => et.value = m)
        }, null, 8, ["can-manage", "showcase", "session-id", "csrf", "disabled"])), (k(), ze(sc, {
          key: L.value ?? `model-${sn.value}`,
          "session-id": L.value,
          csrf: e.identity.csrf_token,
          disabled: Ce.value || me.value || !!S.value || !Me.value,
          onResume: u[22] || (u[22] = m => {
            var q;
            return (q = Qe.value) == null ? void 0 : q.focus({
              preventScroll: !0
            })
          }),
          onBusy: u[23] || (u[23] = m => t.value = m),
          onChange: u[24] || (u[24] = m => l.value = m)
        }, null, 8, ["session-id", "csrf", "disabled"])), S.value ? (k(), _("button", {
          key: 0,
          class: "hermes-stop",
          type: "button",
          "aria-label": "停止运行",
          title: "停止运行",
          disabled: Je.value,
          onClick: di
        }, [...u[51] || (u[51] = [f("svg", {
          "aria-hidden": "true",
          viewBox: "0 0 24 24"
        }, [f("rect", {
          x: "7",
          y: "7",
          width: "10",
          height: "10"
        })], -1)])], 8, wd)) : J("", !0), !S.value || le.value.trim() ? (k(), _("button", {
          key: 1,
          class: "hermes-send",
          form: "hermes-composer",
          type: "submit",
          "aria-label": S.value ? "补充指令" : "发送消息",
          title: S.value ? "补充当前任务" : "发送消息",
          disabled: S.value ? !Bl.value : !Al.value
        }, [...u[52] || (u[52] = [f("svg", {
          "aria-hidden": "true",
          viewBox: "0 0 24 24"
        }, [f("path", {
          d: "M12 19V5m-6 6 6-6 6 6"
        })], -1)])], 8, yd)) : J("", !0)])], 512), f("p", xd, I(me.value ? "正在发送，请稍候…" : ot.value ? "正在提交补充指令…" : S.value ? "执行中可补充指令 · 停止按钮会结束当前任务" : "Enter 发送 · Shift + Enter 换行"), 1)], 4), vn(Mu, {
          ref_key: "panel",
          ref: Fn,
          docked: Tn.value,
          session: L.value,
          files: qe.value,
          tools: Rt.value,
          calls: Gs.value,
          "can-browse": D.value,
          disabled: yl.value || et.value || !!((w = Bn.value) != null && w.loading),
          onFold: u[25] || (u[25] = m => Sn.value = !0),
          onBrowse: u[26] || (u[26] = m => Z("files")),
          onPick: u[27] || (u[27] = m => {
            var q;
            return (q = Bn.value) == null ? void 0 : q.show(m)
          }),
          onInspect: Qs
        }, null, 8, ["docked", "session", "files", "tools", "calls", "can-browse", "disabled"])], 512), [
          [Ol, A.value === "chat"]
        ]), z.value && D.value ? Oe((k(), ze(N(s), {
          key: 0,
          identity: e.identity,
          active: e.active && A.value === "desktop",
          feature: String(((C = N(a)) == null ? void 0 : C.currentRoute.value.query.tool) || T.value),
          onDirty: u[28] || (u[28] = m => $.value = m),
          onBusy: u[29] || (u[29] = m => R.value = m)
        }, null, 8, ["identity", "active", "feature"])), [
          [Ol, A.value === "desktop"]
        ]) : J("", !0), A.value !== "chat" && A.value !== "desktop" ? (k(), ze(N(i), {
          key: 1,
          identity: e.identity,
          section: A.value,
          onDirty: u[30] || (u[30] = m => $.value = m),
          onBusy: u[31] || (u[31] = m => R.value = m),
          onNative: Z
        }, null, 8, ["identity", "section"])) : J("", !0)], 2)
      }
    }
  }),
  Cd = at(Rd, [
    ["__scopeId", "data-v-0db139b1"]
  ]),
  Bd = Object.freeze(Object.defineProperty({
    __proto__: null,
    default: Cd
  }, Symbol.toStringTag, {
    value: "Module"
  }));
export {
  qu as W, Fd as a, Bd as b, tr as f, nr as n, lt as s
};