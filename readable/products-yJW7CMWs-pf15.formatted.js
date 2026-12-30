import {
  bf as n
} from "./index-DbioWDwp-pf15.js";

function m(t = new Date) {
  const o = new Intl.DateTimeFormat("en-CA", {
      timeZone: "Asia/Shanghai",
      year: "numeric",
      month: "2-digit",
      day: "2-digit"
    }).formatToParts(t),
    i = a => o.find(r => r.type === a).value;
  return {
    dateFrom: `${i("year")}-01-01`,
    dateTo: `${i("year")}-${i("month")}-${i("day")}`
  }
}
const c = t => n(t) ?? (t === null ? "—" : t.toLocaleString("zh-CN", {
    maximumFractionDigits: 1
  })),
  s = t => n(t, !0) ?? (t === null ? "—" : `${Number((t*100).toFixed(1))}%`),
  d = t => (n(t) === null ? null : "¥" + n(t)) ?? (t === null ? "未匹配" : `¥${t.toLocaleString("zh-CN",{minimumFractionDigits:2,maximumFractionDigits:2})}`);
export {
  d as a, c as b, m as c, s as p
};