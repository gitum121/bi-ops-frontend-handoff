const __vite__mapDeps = (i, m = __vite__mapDeps, d = (m.f || (m.f = ["assets/ProductWorkbench-C5jbSiTa-pf15.js", "assets/index-DbioWDwp-pf15.js", "assets/products-yJW7CMWs-pf15.js", "assets/ProductTeam-C96Pgwf9-pf15.js"]))) => i.map(i => d[i]);
import {
  d as l,
  A as m,
  b as s,
  c as o,
  g as v,
  b7 as _,
  e,
  u as c,
  F as f,
  D as k,
  j as n,
  k as u,
  f as b,
  _ as P
} from "./index-DbioWDwp-pf15.js";
const w = {
    class: "product-workspace"
  },
  g = l({
    __name: "ProductWorkspace",
    props: {
      userId: {},
      csrfToken: {}
    },
    setup(t) {
      const d = n(() => u(() => import("./ProductWorkbench-C5jbSiTa-pf15.js"), __vite__mapDeps([0, 1, 2]))),
        i = n(() => u(() => import("./ProductTeam-C96Pgwf9-pf15.js"), __vite__mapDeps([3, 1, 2]))),
        r = m(),
        p = b(() => ((r == null ? void 0 : r.currentRoute.value.query.view) ?? new URLSearchParams(location.search).get("view")) === "team");
      return (h, a) => (s(), o("div", w, [p.value ? (s(), v(c(i), {
        key: t.userId,
        "csrf-token": t.csrfToken
      }, {
        navigation: _(() => [...a[0] || (a[0] = [e("nav", {
          class: "pt-tabs product-module-nav",
          "aria-label": "产品工作台模块"
        }, [e("a", {
          class: "pt-nav-btn",
          href: "/products/"
        }, "开发选中率"), e("a", {
          class: "pt-nav-btn",
          href: "/products/?view=team",
          "aria-current": "page"
        }, "组与设计师")], -1)])]),
        _: 1
      }, 8, ["csrf-token"])) : (s(), o(f, {
        key: 1
      }, [a[1] || (a[1] = e("nav", {
        class: "product-module-nav",
        "aria-label": "产品工作台模块"
      }, [e("a", {
        href: "/products/",
        "aria-current": "page"
      }, "开发选中率"), e("a", {
        href: "/products/?view=team"
      }, "组与设计师")], -1)), k(c(d), {
        "user-id": t.userId
      }, null, 8, ["user-id"])], 64))]))
    }
  }),
  E = P(g, [
    ["__scopeId", "data-v-0a4fb3c2"]
  ]);
export {
  E as
  default
};