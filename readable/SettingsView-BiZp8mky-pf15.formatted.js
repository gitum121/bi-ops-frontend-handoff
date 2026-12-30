const __vite__mapDeps = (i, m = __vite__mapDeps, d = (m.f || (m.f = ["assets/AccountsView-BEbn6s-4-pf15.js", "assets/index-DbioWDwp-pf15.js", "assets/console-B0vE6A1w-pf15.js", "assets/skillLabels-BodClAdD-pf15.js"]))) => i.map(i => d[i]);
import {
  A as Ve,
  J as Oe,
  f as be,
  b8 as ye,
  r as M,
  a as _e,
  d as le,
  b9 as me,
  b as d,
  c as v,
  F as R,
  e,
  l as U,
  s as w,
  B as he,
  i as z,
  t as $,
  v as I,
  h as q,
  x as oe,
  ba as ve,
  w as Ie,
  m as Ce,
  o as Se,
  g as fe,
  bb as Ee,
  y as Re,
  q as re,
  n as Ue,
  _ as qe,
  u as n,
  D as te,
  C as xe,
  j as Ae,
  k as Be
} from "./index-DbioWDwp-pf15.js";
import {
  H as Me,
  _ as je,
  a as Pe,
  b as Ne,
  c as De,
  C as Le,
  d as Te,
  e as Je
} from "./console-B0vE6A1w-pf15.js";
import "./skillLabels-BodClAdD-pf15.js";
const ne = {
    account: "账号与安全",
    overview: "账号与安全",
    connections: "模型连接",
    workspace: "AI 工作台",
    team: "报告角色",
    sources: "业务数据源",
    security: "安全策略",
    tasks: "任务调度",
    connector: "看板连接器",
    bootstrap: "服务器配置",
    history: "操作日志"
  },
  ze = {
    connections: "settings.connections.manage",
    workspace: "settings.connections.manage",
    team: "settings.team.manage",
    sources: "settings.sources.manage",
    security: "settings.operations.manage",
    tasks: "settings.operations.manage",
    connector: "settings.operations.manage",
    bootstrap: "settings.operations.manage"
  };

function de(f) {
  return JSON.parse(JSON.stringify(f))
}

function He(f) {
  const k = Ve(),
    m = ye({}),
    i = M("account"),
    p = M(0),
    t = M(0),
    o = M([]),
    _ = M({}),
    N = M(!0),
    h = M(!1),
    D = M(""),
    A = M(""),
    B = M(null),
    W = M([]),
    L = M(!1),
    j = ye({}),
    H = {},
    K = ["account", "workspace", "security", "connector", "bootstrap", "history"],
    V = be(() => K.filter(l => l === "history" ? f.permissions.includes("audit.view") : l === "account" || l === "workspace" || m[l] || l === "bootstrap" && B.value)),
    C = be(() => Object.values(m).some(l => l == null ? void 0 : l.dirty)),
    E = l => ["security", "tasks", "connector"].includes(l),
    T = l => l === "bootstrap" ? "/api/v1/platform/system-settings/bootstrap" : `${E(l)?"/api/v1/platform/system-settings":"/api/v1/platform/configuration"}/${l}`;
  async function P(l, r, O) {
    return (await _e(l, {
      ...r ? {
        method: r
      } : {},
      ...O === void 0 ? {} : {
        json: O,
        headers: {
          "X-CSRF-Token": f.csrf_token
        }
      }
    })).json()
  }

  function S(l, r, O) {
    m[l] = {
      baseRevision: O,
      value: de(r),
      dirty: !1,
      conflict: !1
    }
  }

  function u(l) {
    l.connection_catalog && (o.value = l.connection_catalog), l.table_catalog && (_.value = l.table_catalog)
  }

  function g(l) {
    m[l] && (m[l].dirty = !0);
    for (const r of Object.keys(j)) J(r);
    D.value = ""
  }

  function J(l) {
    delete j[l], H[l] = (H[l] ?? 0) + 1
  }

  function F(l) {
    V.value.includes(l) && (i.value = l, k || (history.replaceState(history.state, "", `#${l}`), window.dispatchEvent(new CustomEvent("platform-section-change", {
      detail: {
        section: l
      }
    }))))
  }

  function Y() {
    const raw = location.hash.slice(1);
    const l = !raw || raw === "overview" ? "account" : raw;
    V.value.includes(l) && (i.value = l)
  }
  async function ae() {
    N.value = !0, A.value = "";
    try {
      if (["settings.connections.manage", "settings.team.manage", "settings.sources.manage"].some(l => f.permissions.includes(l))) {
        const l = await P("/api/v1/platform/configuration");
        p.value = l.revision, u(l);
        for (const r of Object.keys(l.sections ?? {})) r !== "history" && !f.permissions.includes(ze[r]) || S(r, l.sections[r], l.revision)
      }
    } catch (l) {
      A.value = l instanceof Error ? l.message : "业务配置读取失败"
    }
    f.permissions.includes("settings.operations.manage") && await Promise.allSettled([Z(), ie()]), Y(), N.value = !1
  }
  async function Z() {
    var l;
    try {
      const r = await P("/api/v1/platform/system-settings");
      for (const O of ["security", "tasks", "connector"])(l = r.sections) != null && l[O] && S(O, r.sections[O], r.revision);
      ee(r)
    } catch (r) {
      A.value = r instanceof Error ? r.message : "运维配置读取失败"
    }
  }

  function ee(l) {
    var r;
    t.value = l.revision, L.value = l.connector_published ?? !1, W.value = Array.isArray(l.history) ? l.history : ((r = l.history) == null ? void 0 : r.items) ?? []
  }
  async function ie() {
    var l;
    try {
      const r = await P("/api/v1/platform/system-settings/bootstrap");
      B.value = r, r.available && !((l = m.bootstrap) != null && l.dirty) && S("bootstrap", r.pending ?? r.active, r.revision)
    } catch (r) {
      A.value = r instanceof Error ? r.message : "服务器配置读取失败"
    }
  }

  function ce(l, r, O) {
    var b;
    for (const s of Object.keys(m)) s !== "bootstrap" && l !== "bootstrap" && E(s) === E(l) && ((b = m[s]) == null ? void 0 : b.baseRevision) === r && (m[s].baseRevision = O);
    !E(l) && l !== "bootstrap" && (p.value = O)
  }
  async function X(l) {
    var b, s, x;
    const r = m[l];
    if (!r || h.value || r.conflict) return;
    h.value = !0, A.value = "";
    const O = de(r.value);
    try {
      if (l === "bootstrap") {
        const a = await P(T(l), "PUT", {
          revision: r.baseRevision,
          settings: O
        });
        B.value = a, JSON.stringify(r.value) === JSON.stringify(O) ? S("bootstrap", a.pending ?? a.active, a.revision) : r.baseRevision = a.revision, D.value = "服务器配置已保存，等待显式应用。"
      } else {
        const a = await P(T(l), "PUT", {
          revision: r.baseRevision,
          [l]: O
        });
        ce(l, r.baseRevision, a.revision);
        const y = a[l] ?? ((b = a.sections) == null ? void 0 : b[l]);
        if (y && JSON.stringify(r.value) === JSON.stringify(O) && S(l, y, a.revision), u(a), E(l) ? ee(a) : p.value = a.revision, l === "connections") {
          const c = a.connections ?? ((s = a.sections) == null ? void 0 : s.connections);
          c && (o.value = c.items.map(({
            id: Q,
            name: se
          }) => ({
            id: Q,
            name: se
          })))
        }
        D.value = `${ne[l]}已保存为 v${a.revision}`
      }(x = m[l]) != null && x.dirty && (D.value += " 提交后的新增修改仍保留在草稿中。");
      for (const a of Object.keys(j)) delete j[a]
    } catch (a) {
      a instanceof Oe && a.status === 409 ? (r.conflict = !0, A.value = "配置版本已变化，草稿已保留。请重新加载此分区后保存。") : A.value = a instanceof Error ? a.message : "配置保存失败"
    } finally {
      h.value = !1
    }
  }
  async function ge(l) {
    var r, O;
    if (!(h.value || (r = m[l]) != null && r.dirty && !window.confirm(`重新加载${ne[l]}将丢弃此分区未保存的更改，是否继续？`))) {
      h.value = !0, A.value = "";
      try {
        if (l === "bootstrap") {
          const b = await P(T(l));
          B.value = b, b.available && S("bootstrap", b.pending ?? b.active, b.revision)
        } else {
          const b = await P(E(l) ? "/api/v1/platform/system-settings" : T(l)),
            s = b[l] ?? ((O = b.sections) == null ? void 0 : O[l]);
          s && S(l, s, b.revision), u(b), E(l) ? ee(b) : p.value = b.revision
        }
        for (const b of Object.keys(j)) delete j[b];
        D.value = `${ne[l]}已重新加载。`
      } catch (b) {
        A.value = b instanceof Error ? b.message : "配置读取失败"
      } finally {
        h.value = !1
      }
    }
  }
  async function $e(l, r, O) {
    if (h.value) return;
    h.value = !0, j[O] = "正在检查…";
    const b = JSON.stringify(m),
      s = H[O] ?? 0;
    try {
      const x = await P(`/api/v1/platform/configuration${l}`, "POST", r);
      if (b !== JSON.stringify(m) || s !== (H[O] ?? 0)) return;
      j[O] = x.models ? `发现 ${x.models.length} 个模型：${x.models.join("、")||"无"}。未保存配置。` : x.databases ? `发现 ${x.databases.length} 个数据库：${x.databases.join("、")||"无"}。未保存配置。` : `${x.message??(x.ok===!1?"测试失败":"测试完成")} 未保存配置。`
    } catch (x) {
      b === JSON.stringify(m) && s === (H[O] ?? 0) && (j[O] = x instanceof Error ? x.message : "检查失败")
    } finally {
      h.value = !1
    }
  }
  async function ue(l, r = !1) {
    if (h.value || !window.confirm(`将配置 v${l.revision} 恢复为新版本${C.value?"，未保存草稿将被替换":""}。是否继续？`)) return;
    h.value = !0, A.value = "", D.value = "";
    let O = !1;
    try {
      const b = await P(`/api/v1/platform/${r?"system-settings":"configuration"}/history/${l.revision}/restore`, "POST", {
        revision: r ? t.value : p.value
      });
      O = !0, r ? t.value = b.revision : p.value = b.revision;
      const s = await P(`/api/v1/platform/${r?"system-settings":"configuration"}`);
      for (const x of Object.keys(s.sections ?? {})) E(x) === r && S(x, s.sections[x], s.revision);
      r ? ee(s) : (p.value = s.revision, u(s)), D.value = `已从 v${l.revision} 创建新的配置版本。`;
      for (const x of Object.keys(j)) J(x)
    } catch (b) {
      if (O) {
        for (const s of Object.keys(m)) s !== "bootstrap" && E(s) === r && (m[s].conflict = !0);
        A.value = "配置已恢复，但最新配置读取失败。原草稿已停用，请重新加载后编辑。"
      } else A.value = b instanceof Error ? b.message : "配置恢复失败"
    } finally {
      h.value = !1
    }
  }
  async function G() {
    if (!m.bootstrap || h.value) return;
    h.value = !0;
    const l = JSON.stringify(m.bootstrap.value);
    try {
      const r = await P(`${T("bootstrap")}/test`, "POST", {
        revision: m.bootstrap.baseRevision,
        settings: de(m.bootstrap.value)
      });
      l === JSON.stringify(m.bootstrap.value) && (j.bootstrap = `${r.ok?"检查通过":"检查失败"}：${r.message}`)
    } catch (r) {
      A.value = r instanceof Error ? r.message : "检查失败"
    } finally {
      h.value = !1
    }
  }
  async function ke() {
    var l;
    if (!(!B.value || h.value || (l = m.bootstrap) != null && l.dirty || !window.confirm(`应用服务器配置将重启以下服务：${B.value.services.map(r=>r.name).join("、")}。请确认数据库目标属于当前应用实例，数据库迁移需要另行完成。是否应用？`))) {
      h.value = !0, D.value = "", A.value = "";
      try {
        B.value = await P(`${T("bootstrap")}/apply`, "POST", {
          revision: B.value.revision
        })
      } catch (r) {
        A.value = r instanceof Error ? r.message : "应用失败"
      } finally {
        h.value = !1
      }
    }
  }

  function we(l) {
    C.value && (l.preventDefault(), l.returnValue = "")
  }
  return {
    drafts: m,
    active: i,
    revision: p,
    operationsRevision: t,
    connectionCatalog: o,
    tableCatalog: _,
    loading: N,
    busy: h,
    notice: D,
    error: A,
    bootstrap: B,
    operationHistory: W,
    connectorPublished: L,
    probeMessage: j,
    available: V,
    dirty: C,
    load: ae,
    loadBootstrap: ie,
    mark: g,
    invalidateProbe: J,
    select: F,
    syncHash: Y,
    saveSection: X,
    reload: ge,
    probe: $e,
    restore: ue,
    testBootstrap: G,
    applyBootstrap: ke,
    beforeUnload: we
  }
}
const Fe = {
    class: "admin-fields"
  },
  Ke = ["value"],
  Ze = ["aria-label"],
  Ge = {
    class: "wide"
  },
  We = {
    class: "admin-actions"
  },
  Xe = ["disabled"],
  Ye = {
    class: "admin-toolbar"
  },
  Qe = {
    key: 0,
    class: "settings-help"
  },
  et = {
    class: "admin-toolbar"
  },
  tt = ["onClick"],
  st = {
    class: "admin-fields"
  },
  nt = ["onUpdate:modelValue"],
  ot = {
    class: "wide"
  },
  lt = ["onUpdate:modelValue"],
  at = {
    class: "admin-check"
  },
  it = ["onUpdate:modelValue"],
  ut = le({
    __name: "GuidanceEditor",
    props: ve({
      connections: {},
      workspace: {
        type: Boolean
      },
      busy: {
        type: Boolean
      }
    }, {
      value: {
        required: !0
      },
      valueModifiers: {}
    }),
    emits: ve(["change", "models"], ["update:value"]),
    setup(f, {
      emit: k
    }) {
      const m = me(f, "value"),
        i = k;

      function p(t) {
        t.push({
          id: `skill-${crypto.randomUUID()}`,
          name: "",
          content: "",
          enabled: !0
        }), i("change")
      }
      return (t, o) => (d(), v(R, null, [e("div", Fe, [e("label", null, [o[14] || (o[14] = U("模型连接", -1)), w(e("select", {
        "onUpdate:modelValue": o[0] || (o[0] = _ => m.value.connection_id = _),
        required: "",
        onChange: o[1] || (o[1] = _ => i("change"))
      }, [o[13] || (o[13] = e("option", {
        value: ""
      }, "请选择已保存连接", -1)), (d(!0), v(R, null, z(f.connections, _ => (d(), v("option", {
        key: _.id,
        value: _.id
      }, $(_.name || _.id), 9, Ke))), 128))], 544), [
        [he, m.value.connection_id]
      ])]), e("label", null, [o[15] || (o[15] = U("模型名称", -1)), w(e("input", {
        "onUpdate:modelValue": o[2] || (o[2] = _ => m.value.model = _),
        "aria-label": f.workspace ? "工作台模型名称" : "报告模型名称",
        required: "",
        maxlength: "200",
        onInput: o[3] || (o[3] = _ => i("change"))
      }, null, 40, Ze), [
        [I, m.value.model]
      ])]), e("label", null, [o[16] || (o[16] = U("请求超时（秒）", -1)), w(e("input", {
        "onUpdate:modelValue": o[4] || (o[4] = _ => m.value.timeout = _),
        type: "number",
        min: "10",
        max: "120",
        required: "",
        onInput: o[5] || (o[5] = _ => i("change"))
      }, null, 544), [
        [I, m.value.timeout, void 0, {
          number: !0
        }]
      ])]), e("label", Ge, [U($(f.workspace ? "工作台补充要求" : "角色补充要求"), 1), w(e("textarea", {
        "onUpdate:modelValue": o[6] || (o[6] = _ => m.value.constraints = _),
        rows: "5",
        maxlength: "6000",
        onInput: o[7] || (o[7] = _ => i("change"))
      }, null, 544), [
        [I, m.value.constraints]
      ])])]), e("div", We, [e("button", {
        type: "button",
        class: "button",
        disabled: f.busy || !m.value.connection_id,
        onClick: o[8] || (o[8] = _ => i("models"))
      }, "从已保存连接获取模型", 8, Xe)]), e("div", Ye, [o[17] || (o[17] = e("h3", null, "Skills 操作指南", -1)), e("button", {
        type: "button",
        class: "button",
        onClick: o[9] || (o[9] = _ => p(m.value.skills))
      }, "添加 Skill")]), m.value.skills.length ? q("", !0) : (d(), v("p", Qe, "暂无操作指南。启用的指南将在任务执行时加入模型指令。")), (d(!0), v(R, null, z(m.value.skills, (_, N) => (d(), v("section", {
        key: _.id,
        class: "admin-section"
      }, [e("div", et, [e("h3", null, "Skill " + $(N + 1), 1), e("button", {
        type: "button",
        class: "button quiet",
        onClick: h => {
          m.value.skills.splice(N, 1), i("change")
        }
      }, "删除", 8, tt)]), e("div", st, [e("label", null, [o[18] || (o[18] = U("名称", -1)), w(e("input", {
        "onUpdate:modelValue": h => _.name = h,
        required: "",
        maxlength: "120",
        onInput: o[10] || (o[10] = h => i("change"))
      }, null, 40, nt), [
        [I, _.name]
      ])]), e("label", ot, [o[19] || (o[19] = U("Markdown 内容", -1)), w(e("textarea", {
        "onUpdate:modelValue": h => _.content = h,
        rows: "5",
        maxlength: "10000",
        onInput: o[11] || (o[11] = h => i("change"))
      }, null, 40, lt), [
        [I, _.content]
      ])])]), e("label", at, [w(e("input", {
        "onUpdate:modelValue": h => _.enabled = h,
        type: "checkbox",
        onChange: o[12] || (o[12] = h => i("change"))
      }, null, 40, it), [
        [oe, _.enabled]
      ]), o[20] || (o[20] = U("启用此指南", -1))])]))), 128))], 64))
    }
  }),
  rt = {
    class: "admin-savebar"
  },
  dt = ["disabled"],
  vt = ["data-save", "disabled"],
  pe = le({
    __name: "SaveBar",
    props: {
      draft: {},
      busy: {
        type: Boolean
      },
      section: {},
      label: {}
    },
    emits: ["reload"],
    setup(f) {
      return (k, m) => (d(), v("div", rt, [e("span", null, $(f.draft.conflict ? "配置已变化，草稿已保留" : f.draft.dirty ? `有未保存更改 · 基于 v${f.draft.baseRevision}` : `已加载 v${f.draft.baseRevision}`), 1), e("button", {
        type: "button",
        class: "button",
        disabled: f.busy,
        onClick: m[0] || (m[0] = i => k.$emit("reload"))
      }, "重新加载", 8, dt), e("button", {
        type: "submit",
        class: "button primary",
        "data-save": f.section,
        disabled: f.busy || f.draft.conflict || !f.draft.dirty
      }, $(f.busy ? "正在处理…" : `保存${f.label}`), 9, vt)]))
    }
  }),
  pt = {
    class: "admin-fields"
  },
  mt = {
    class: "admin-fields"
  },
  bt = {
    class: "admin-check"
  },
  ct = {
    class: "admin-badge"
  },
  ft = {
    class: "admin-badge"
  },
  yt = {
    class: "admin-fields"
  },
  gt = {
    class: "wide"
  },
  $t = {
    class: "wide"
  },
  kt = {
    class: "admin-check"
  },
  wt = le({
    __name: "OperationsEditor",
    props: ve({
      published: {
        type: Boolean
      }
    }, {
      security: {},
      securityModifiers: {},
      tasks: {},
      tasksModifiers: {},
      connector: {},
      connectorModifiers: {}
    }),
    emits: ve(["change"], ["update:security", "update:tasks", "update:connector"]),
    setup(f) {
      const k = me(f, "security"),
        m = me(f, "tasks"),
        i = me(f, "connector");
      return (p, t) => (d(), v(R, null, [k.value ? (d(), v(R, {
        key: 0
      }, [t[30] || (t[30] = e("p", {
        class: "settings-help"
      }, "保存后作用于后续认证请求。会话有效期用于新会话，密码策略用于新设密码。", -1)), e("div", pt, [e("label", null, [t[26] || (t[26] = U("会话有效期（秒）", -1)), w(e("input", {
        "onUpdate:modelValue": t[0] || (t[0] = o => k.value.session_ttl_seconds = o),
        type: "number",
        min: "300",
        max: "1296000",
        required: "",
        onInput: t[1] || (t[1] = o => p.$emit("change"))
      }, null, 544), [
        [I, k.value.session_ttl_seconds, void 0, {
          number: !0
        }]
      ])]), e("label", null, [t[27] || (t[27] = U("密码最小长度", -1)), w(e("input", {
        "onUpdate:modelValue": t[2] || (t[2] = o => k.value.password_min_length = o),
        type: "number",
        min: "6",
        max: "128",
        required: "",
        onInput: t[3] || (t[3] = o => p.$emit("change"))
      }, null, 544), [
        [I, k.value.password_min_length, void 0, {
          number: !0
        }]
      ])]), e("label", null, [t[28] || (t[28] = U("窗口内最大登录尝试次数", -1)), w(e("input", {
        "onUpdate:modelValue": t[4] || (t[4] = o => k.value.login_max_attempts = o),
        type: "number",
        min: "1",
        max: "100",
        required: "",
        onInput: t[5] || (t[5] = o => p.$emit("change"))
      }, null, 544), [
        [I, k.value.login_max_attempts, void 0, {
          number: !0
        }]
      ])]), e("label", null, [t[29] || (t[29] = U("登录计数窗口（秒）", -1)), w(e("input", {
        "onUpdate:modelValue": t[6] || (t[6] = o => k.value.login_window_seconds = o),
        type: "number",
        min: "60",
        max: "86400",
        required: "",
        onInput: t[7] || (t[7] = o => p.$emit("change"))
      }, null, 544), [
        [I, k.value.login_window_seconds, void 0, {
          number: !0
        }]
      ])])])], 64)) : q("", !0), m.value ? (d(), v(R, {
        key: 1
      }, [t[35] || (t[35] = e("p", {
        class: "settings-help"
      }, "下次调度时生效。停止接收新任务将暂停调度，不会取消已经运行的任务。", -1)), e("div", mt, [e("label", null, [t[31] || (t[31] = U("工作台并发任务数", -1)), w(e("input", {
        "onUpdate:modelValue": t[8] || (t[8] = o => m.value.workspace_concurrency = o),
        type: "number",
        min: "1",
        max: "16",
        required: "",
        onInput: t[9] || (t[9] = o => p.$emit("change"))
      }, null, 544), [
        [I, m.value.workspace_concurrency, void 0, {
          number: !0
        }]
      ])]), e("label", null, [t[32] || (t[32] = U("工作台轮询间隔（秒）", -1)), w(e("input", {
        "onUpdate:modelValue": t[10] || (t[10] = o => m.value.workspace_poll_seconds = o),
        type: "number",
        min: "0.1",
        max: "60",
        step: "0.1",
        required: "",
        onInput: t[11] || (t[11] = o => p.$emit("change"))
      }, null, 544), [
        [I, m.value.workspace_poll_seconds, void 0, {
          number: !0
        }]
      ])]), e("label", null, [t[33] || (t[33] = U("报告轮询间隔（秒）", -1)), w(e("input", {
        "onUpdate:modelValue": t[12] || (t[12] = o => m.value.report_poll_seconds = o),
        type: "number",
        min: "0.1",
        max: "60",
        step: "0.1",
        required: "",
        onInput: t[13] || (t[13] = o => p.$emit("change"))
      }, null, 544), [
        [I, m.value.report_poll_seconds, void 0, {
          number: !0
        }]
      ])])]), e("label", bt, [w(e("input", {
        "onUpdate:modelValue": t[14] || (t[14] = o => m.value.accepting_new_tasks = o),
        type: "checkbox",
        onChange: t[15] || (t[15] = o => p.$emit("change"))
      }, null, 544), [
        [oe, m.value.accepting_new_tasks]
      ]), t[34] || (t[34] = U("接收新任务", -1))])], 64)) : q("", !0), i.value ? (d(), v(R, {
        key: 2
      }, [t[41] || (t[41] = e("p", {
        class: "settings-help"
      }, "看板服务在后续请求中读取这些设置。发布需要完整地址、数据源 ID 和至少 16 字符的密钥。运行中的连接器密钥可以替换，不能清空。", -1)), e("span", ct, $(f.published ? "使用此处已发布的配置" : "尚未发布，使用服务器启动配置"), 1), e("span", ft, $(i.value.secret_configured ? "密钥已保存" : "密钥未配置"), 1), e("div", yt, [e("label", gt, [t[36] || (t[36] = U("连接器 API 地址", -1)), w(e("input", {
        "onUpdate:modelValue": t[16] || (t[16] = o => i.value.endpoint_url = o),
        type: "url",
        required: "",
        maxlength: "500",
        onInput: t[17] || (t[17] = o => p.$emit("change"))
      }, null, 544), [
        [I, i.value.endpoint_url]
      ])]), e("label", null, [t[37] || (t[37] = U("数据源 ID", -1)), w(e("input", {
        "onUpdate:modelValue": t[18] || (t[18] = o => i.value.datasource_id = o),
        required: "",
        maxlength: "128",
        onInput: t[19] || (t[19] = o => p.$emit("change"))
      }, null, 544), [
        [I, i.value.datasource_id]
      ])]), e("label", null, [t[38] || (t[38] = U("销售数据表", -1)), w(e("input", {
        "onUpdate:modelValue": t[20] || (t[20] = o => i.value.sales_table = o),
        required: "",
        maxlength: "128",
        onInput: t[21] || (t[21] = o => p.$emit("change"))
      }, null, 544), [
        [I, i.value.sales_table]
      ])]), e("label", $t, [t[39] || (t[39] = U("连接器密钥（留空保留）", -1)), w(e("input", {
        "onUpdate:modelValue": t[22] || (t[22] = o => i.value.secret = o),
        type: "password",
        autocomplete: "new-password",
        minlength: "16",
        maxlength: "8192",
        onInput: t[23] || (t[23] = o => p.$emit("change"))
      }, null, 544), [
        [I, i.value.secret]
      ])])]), e("label", kt, [w(e("input", {
        "onUpdate:modelValue": t[24] || (t[24] = o => i.value.inventory_enabled = o),
        type: "checkbox",
        onChange: t[25] || (t[25] = o => p.$emit("change"))
      }, null, 544), [
        [oe, i.value.inventory_enabled]
      ]), t[40] || (t[40] = U("启用库存数据", -1))])], 64)) : q("", !0)], 64))
    }
  }),
  ht = {
    class: "admin-notice",
    role: "status"
  },
  Ut = {
    key: 0,
    class: "admin-table-wrap bootstrap-comparison"
  },
  Vt = {
    class: "admin-table"
  },
  Ct = {
    scope: "row"
  },
  _t = ["disabled"],
  It = {
    class: "admin-fields"
  },
  St = {
    class: "wide"
  },
  qt = ["disabled"],
  Ot = {
    class: "wide"
  },
  Et = {
    class: "wide"
  },
  Rt = {
    class: "admin-check"
  },
  xt = {
    class: "admin-actions"
  },
  At = ["disabled"],
  Bt = ["disabled"],
  Mt = le({
    __name: "BootstrapEditor",
    props: ve({
      state: {},
      busy: {
        type: Boolean
      },
      dirty: {
        type: Boolean
      }
    }, {
      value: {
        required: !0
      },
      valueModifiers: {}
    }),
    emits: ve(["change", "test", "apply"], ["update:value"]),
    setup(f) {
      const k = me(f, "value"),
        m = {
          idle: "未修改",
          pending: "待应用",
          applying: "正在应用",
          applied: "已应用",
          failed: "应用失败，已恢复",
          rollback_failed: "恢复失败，需要服务器检查"
        },
        i = [
          ["database_host", "数据库主机"],
          ["database_port", "数据库端口"],
          ["database_name", "数据库名称"],
          ["database_user", "数据库账号"],
          ["workspace_node_url", "工作台 Node 服务"],
          ["platform_session_url", "平台会话服务"]
        ];
      return (p, t) => (d(), v(R, null, [e("div", ht, [e("strong", null, $(m[f.state.status]), 1), e("p", null, $(f.state.message), 1), (d(!0), v(R, null, z(f.state.services, o => (d(), v("span", {
        key: o.name,
        class: "admin-badge"
      }, $(o.name) + " · " + $(o.status), 1))), 128))]), t[30] || (t[30] = e("p", {
        class: "settings-help"
      }, "保存产生待应用配置。应用将检查连接并重启列出的服务，失败时尝试恢复。数据库切换不会自动迁移数据，请仅填写当前应用实例的数据库。", -1)), f.state.pending ? (d(), v("div", Ut, [e("table", Vt, [t[19] || (t[19] = e("caption", null, "当前生效与待应用配置", -1)), t[20] || (t[20] = e("thead", null, [e("tr", null, [e("th", {
        scope: "col"
      }, "配置项"), e("th", {
        scope: "col"
      }, "当前生效"), e("th", {
        scope: "col"
      }, "已保存待应用")])], -1)), e("tbody", null, [(d(), v(R, null, z(i, ([o, _]) => e("tr", {
        key: o
      }, [e("th", Ct, $(_), 1), e("td", null, $(f.state.active[o]), 1), e("td", null, $(f.state.pending[o]), 1)])), 64)), e("tr", null, [t[18] || (t[18] = e("th", {
        scope: "row"
      }, "数据库密码", -1)), e("td", null, $(f.state.active.database_password_configured ? "已配置" : "未配置"), 1), e("td", null, $(f.state.pending.database_password_configured ? "已配置" : "未配置"), 1)])])])])) : q("", !0), e("fieldset", {
        disabled: f.busy || f.state.status === "applying",
        class: "settings-fieldset"
      }, [t[29] || (t[29] = e("legend", null, "数据库与内部服务", -1)), e("div", It, [e("label", null, [t[21] || (t[21] = U("数据库主机", -1)), w(e("input", {
        "onUpdate:modelValue": t[0] || (t[0] = o => k.value.database_host = o),
        required: "",
        maxlength: "255",
        onInput: t[1] || (t[1] = o => p.$emit("change"))
      }, null, 544), [
        [I, k.value.database_host]
      ])]), e("label", null, [t[22] || (t[22] = U("数据库端口", -1)), w(e("input", {
        "onUpdate:modelValue": t[2] || (t[2] = o => k.value.database_port = o),
        required: "",
        type: "number",
        min: "1",
        max: "65535",
        onInput: t[3] || (t[3] = o => p.$emit("change"))
      }, null, 544), [
        [I, k.value.database_port, void 0, {
          number: !0
        }]
      ])]), e("label", null, [t[23] || (t[23] = U("数据库名称", -1)), w(e("input", {
        "onUpdate:modelValue": t[4] || (t[4] = o => k.value.database_name = o),
        required: "",
        maxlength: "128",
        onInput: t[5] || (t[5] = o => p.$emit("change"))
      }, null, 544), [
        [I, k.value.database_name]
      ])]), e("label", null, [t[24] || (t[24] = U("数据库账号", -1)), w(e("input", {
        "onUpdate:modelValue": t[6] || (t[6] = o => k.value.database_user = o),
        required: "",
        maxlength: "128",
        onInput: t[7] || (t[7] = o => p.$emit("change"))
      }, null, 544), [
        [I, k.value.database_user]
      ])]), e("label", St, [t[25] || (t[25] = U("数据库密码（留空保留）", -1)), w(e("input", {
        "onUpdate:modelValue": t[8] || (t[8] = o => k.value.database_password = o),
        type: "password",
        autocomplete: "new-password",
        disabled: k.value.clear_database_password,
        onInput: t[9] || (t[9] = o => p.$emit("change"))
      }, null, 40, qt), [
        [I, k.value.database_password]
      ]), e("small", null, $(k.value.database_password_configured ? "服务器已保存密码" : "服务器未保存密码"), 1)]), e("label", Ot, [t[26] || (t[26] = U("工作台 Node 服务地址", -1)), w(e("input", {
        "onUpdate:modelValue": t[10] || (t[10] = o => k.value.workspace_node_url = o),
        required: "",
        type: "url",
        maxlength: "500",
        onInput: t[11] || (t[11] = o => p.$emit("change"))
      }, null, 544), [
        [I, k.value.workspace_node_url]
      ])]), e("label", Et, [t[27] || (t[27] = U("平台会话服务地址", -1)), w(e("input", {
        "onUpdate:modelValue": t[12] || (t[12] = o => k.value.platform_session_url = o),
        required: "",
        type: "url",
        maxlength: "500",
        onInput: t[13] || (t[13] = o => p.$emit("change"))
      }, null, 544), [
        [I, k.value.platform_session_url]
      ])])]), e("label", Rt, [w(e("input", {
        "onUpdate:modelValue": t[14] || (t[14] = o => k.value.clear_database_password = o),
        type: "checkbox",
        onChange: t[15] || (t[15] = o => {
          k.value.database_password = "", p.$emit("change")
        })
      }, null, 544), [
        [oe, k.value.clear_database_password]
      ]), t[28] || (t[28] = U("保存时清除已有数据库密码", -1))])], 8, _t), e("div", xt, [e("button", {
        type: "button",
        class: "button",
        disabled: f.busy || f.state.status === "applying",
        onClick: t[16] || (t[16] = o => p.$emit("test"))
      }, "检查当前输入", 8, At), e("button", {
        type: "button",
        class: "button",
        disabled: f.busy || f.dirty || f.state.status === "applying" || !f.state.pending,
        onClick: t[17] || (t[17] = o => p.$emit("apply"))
      }, "应用已保存的服务器配置", 8, Bt)])], 64))
    }
  }),
  jt = {
    class: "hermes-management"
  },
  Pt = {
    class: "hermes-settings-tabs",
    role: "tablist",
    "aria-label": "epoch 设置"
  },
  Nt = ["id", "aria-selected", "aria-controls", "tabindex", "disabled", "onClick", "onKeydown"],
  Dt = ["id", "role", "aria-labelledby"],
  Lt = le({
    __name: "HermesSettings",
    props: {
      identity: {}
    },
    emits: ["dirty", "busy"],
    setup(f, {
      emit: k
    }) {
      const m = f,
        i = k,
        p = [{
          id: "model",
          label: "模型连接",
          component: Me
        }, {
          id: "skills",
          label: "Skills",
          component: je
        }, {
          id: "mcp",
          label: "MCP",
          component: Pe
        }, {
          id: "toolsets",
          label: "工具能力",
          component: Ne
        }, {
          id: "agents",
          label: "AGENTS.md",
          component: De
        }, {
          id: "memory",
          label: "长期记忆",
          component: Le
        }, {
          id: "automation",
          label: "计划任务",
          component: Te
        }, {
          id: "usage",
          label: "用量",
          component: Je
        }],
        t = M("model"),
        o = M(!1),
        _ = M(!1),
        N = be(() => {
          var V;
          return ((V = m.identity.user) == null ? void 0 : V.is_admin) && m.identity.permissions.includes("settings.connections.manage")
        }),
        h = Ve();

      function D(V) {
        return N.value && p.some(C => C.id === V) ? String(V) : "model"
      }
      t.value = D(location.pathname === "/business-ai/settings" ? new URLSearchParams(location.search).get("tab") : null);
      const A = h == null ? void 0 : h.beforeEach((V, C) => V.path !== C.path || V.hash !== C.hash || D(V.query.tab) === t.value ? !0 : _.value || o.value && !window.confirm("有未保存的设置更改，是否切换并丢弃草稿？") ? !1 : (W(!1), !0));
      h && Ie(h.currentRoute, V => {
        V.path === "/business-ai/settings" && V.hash === "#workspace" && (t.value = D(V.query.tab))
      });
      const B = be(() => p.find(V => V.id === t.value));

      function W(V) {
        o.value = V, i("dirty", V)
      }

      function L(V) {
        _.value = V, i("busy", V)
      }
      async function j(V, C = !1) {
        var E;
        if (!(V === t.value || _.value)) {
          if (h) {
            if (await h.push({
                path: "/business-ai/settings",
                query: {
                  ...h.currentRoute.value.query,
                  tab: V
                },
                hash: "#workspace"
              }), t.value !== V) return
          } else {
            if (o.value && !window.confirm("有未保存的设置更改，是否切换并丢弃草稿？")) return;
            if (W(!1), t.value = V, location.pathname === "/business-ai/settings") {
              const T = new URL(location.href);
              T.searchParams.set("tab", V), history.replaceState(history.state, "", T)
            }
          }
          C && (await Re(), (E = document.getElementById(`hermes-tab-${V}`)) == null || E.focus())
        }
      }

      function H(V, C) {
        const E = V.key === "ArrowRight" ? (C + 1) % p.length : V.key === "ArrowLeft" ? (C + p.length - 1) % p.length : V.key === "Home" ? 0 : V.key === "End" ? p.length - 1 : -1;
        E >= 0 && (V.preventDefault(), j(p[E].id, !0))
      }

      function K(V) {
        (o.value || _.value) && (V.preventDefault(), V.returnValue = "")
      }
      return Ce(() => window.addEventListener("beforeunload", K)), Se(() => {
        A == null || A(), window.removeEventListener("beforeunload", K)
      }), (V, C) => (d(), v("section", jt, [N.value ? (d(), v(R, {
        key: 0
      }, [C[0] || (C[0] = e("p", {
        class: "hermes-shared"
      }, "共享配置与环境 · 配置、指令、长期记忆、计划任务与用量属于同一 epoch 环境。工具和连接配置保存后，请新建对话使用。", -1)), e("div", Pt, [(d(), v(R, null, z(p, (E, T) => e("button", {
        id: `hermes-tab-${E.id}`,
        key: E.id,
        type: "button",
        role: "tab",
        "aria-selected": t.value === E.id,
        "aria-controls": `hermes-panel-${E.id}`,
        tabindex: t.value === E.id ? 0 : -1,
        disabled: _.value,
        onClick: P => j(E.id),
        onKeydown: P => H(P, T)
      }, $(E.label), 41, Nt)), 64))])], 64)) : q("", !0), e("div", {
        id: `hermes-panel-${t.value}`,
        role: N.value ? "tabpanel" : void 0,
        "aria-labelledby": N.value ? `hermes-tab-${t.value}` : void 0
      }, [(d(), fe(Ee(B.value.component), {
        key: t.value,
        identity: f.identity,
        onDirty: W,
        onBusy: L
      }, null, 40, ["identity"]))], 8, Dt)]))
    }
  }),
  Tt = {
    class: "activity-log"
  },
  Jt = {
    class: "admin-toolbar"
  },
  zt = ["disabled"],
  Ht = {
    for: "activity-actor"
  },
  Ft = {
    for: "activity-category"
  },
  Kt = ["value"],
  Zt = {
    for: "activity-status"
  },
  Gt = {
    for: "activity-from"
  },
  Wt = {
    for: "activity-to"
  },
  Xt = {
    class: "activity-filter-actions"
  },
  Yt = ["disabled"],
  Qt = {
    key: 0,
    role: "status"
  },
  es = {
    key: 1,
    class: "admin-error",
    role: "alert"
  },
  ts = {
    key: 2,
    class: "settings-help"
  },
  ss = {
    key: 3,
    class: "admin-table-wrap"
  },
  ns = {
    class: "admin-table activity-table"
  },
  os = {
    class: "activity-actions"
  },
  ls = ["aria-expanded", "onClick"],
  as = {
    key: 0,
    class: "activity-detail"
  },
  is = {
    colspan: "7"
  },
  us = {
    key: 0
  },
  rs = {
    key: 4,
    class: "activity-more"
  },
  ds = ["disabled"],
  vs = le({
    __name: "UserLogs",
    setup(f) {
      const k = ye({
          actor: "",
          category: "",
          status: "",
          date_from: "",
          date_to: ""
        }),
        m = M([]),
        i = M(!1),
        p = M(!1),
        t = M(""),
        o = M(!1),
        _ = M(null),
        N = M(null),
        h = [
          ["", "全部类别"],
          ["auth", "登录认证"],
          ["navigation", "页面访问"],
          ["data", "数据操作"],
          ["hermes", "epoch"],
          ["settings", "系统设置"],
          ["accounts", "账号管理"]
        ],
        D = {
          auth: "登录认证",
          navigation: "页面访问",
          data: "数据操作",
          hermes: "epoch",
          settings: "系统设置",
          accounts: "账号管理"
        },
        A = {
          "auth.login": "登录",
          "auth.logout": "退出登录",
          "navigation.page_view": "访问页面",
          "data.query": "查询数据",
          "data.export": "导出数据",
          "hermes.session_create": "创建 epoch 对话",
          "hermes.run_start": "启动 epoch 运行",
          "hermes.run_complete": "完成 epoch 运行",
          "hermes.tool_start": "开始调用工具",
          "hermes.tool_complete": "完成工具调用",
          "hermes.stop": "停止 epoch 运行",
          "hermes.approval": "处理工具审批",
          "hermes.clarify": "补充澄清信息",
          "settings.update": "更新设置",
          "settings.test": "测试设置",
          "settings.apply": "应用设置",
          "settings.restore": "恢复设置",
          "accounts.create": "创建账号",
          "accounts.update": "更新账号",
          "accounts.reset_password": "重置密码"
        },
        B = new Set(["before", "after", "changes", "changed_fields", "flags", "filters", "method", "run_id", "session_id", "tool", "tool_name", "route", "format", "filename", "http_status", "section", "decision", "choice", "terminal_status", "provider", "model", "revision", "enabled", "permissions", "actor_verified", "confirm_required", "api_key_changed"]),
        W = /(password|secret|token|api[_-]?key|cookie|authorization)/i;

      function L(S, u) {
        return /_(changed|configured)$/.test(S) && typeof u == "boolean" ? !0 : S.split(".").at(-1) !== "password_min_length" ? !1 : typeof u == "number" ? !0 : !!u && typeof u == "object" && Object.entries(u).every(([g, J]) => ["from", "to"].includes(g) && typeof J == "number")
      }

      function j(S) {
        return Array.isArray(S) ? S.map(j) : S && typeof S == "object" ? Object.fromEntries(Object.entries(S).filter(([u, g]) => !W.test(u) || L(u, g)).map(([u, g]) => [u, j(g)])) : S
      }

      function H(S) {
        return j(Object.fromEntries(Object.entries(S ?? {}).filter(([u, g]) => B.has(u) || L(u, g))))
      }
      let K = 0,
        V = {
          ...k
        };

      function C(S, u) {
        const g = new URLSearchParams({
          limit: "50"
        });
        for (const [J, F] of Object.entries(S)) F && g.set(J, J.startsWith("date_") ? new Date(F).toISOString() : F);
        return u && g.set("before_id", String(u)), g
      }
      async function E(S = !1) {
        if (S ? p.value : i.value) return;
        const u = S ? K : ++K;
        S ? p.value = !0 : (V = {
          ...k
        }, i.value = !0, p.value = !1, t.value = "", N.value = null);
        const g = {
          ...V
        };
        try {
          const F = await (await _e(`/api/v1/platform/activity?${C(g,S?_.value??void 0:void 0)}`)).json();
          if (u !== K) return;
          m.value = S ? [...m.value, ...F.items] : F.items, o.value = F.has_more, _.value = F.next_before_id
        } catch (J) {
          u === K && (t.value = J instanceof Error ? J.message : "操作记录读取失败")
        } finally {
          u === K && (i.value = !1, p.value = !1)
        }
      }

      function T() {
        Object.assign(k, {
          actor: "",
          category: "",
          status: "",
          date_from: "",
          date_to: ""
        }), E()
      }

      function P(S) {
        return new Date(S).toLocaleString("zh-CN", {
          timeZone: "Asia/Shanghai",
          hour12: !1
        })
      }
      return Ce(() => E()), (S, u) => (d(), v("section", Tt, [e("div", Jt, [u[8] || (u[8] = e("div", null, [e("h2", null, "用户日志"), e("p", null, "查询登录、页面、数据、epoch、设置和账号操作。")], -1)), e("button", {
        class: "button",
        type: "button",
        disabled: i.value,
        onClick: u[0] || (u[0] = g => E())
      }, "刷新", 8, zt)]), e("form", {
        class: "activity-filters",
        onSubmit: u[6] || (u[6] = re(g => E(), ["prevent"]))
      }, [e("label", Ht, [u[9] || (u[9] = U("操作人", -1)), w(e("input", {
        id: "activity-actor",
        "onUpdate:modelValue": u[1] || (u[1] = g => k.actor = g),
        autocomplete: "off"
      }, null, 512), [
        [I, k.actor]
      ])]), e("label", Ft, [u[10] || (u[10] = U("类别", -1)), w(e("select", {
        id: "activity-category",
        "onUpdate:modelValue": u[2] || (u[2] = g => k.category = g)
      }, [(d(), v(R, null, z(h, g => e("option", {
        key: g[0],
        value: g[0]
      }, $(g[1]), 9, Kt)), 64))], 512), [
        [he, k.category]
      ])]), e("label", Zt, [u[12] || (u[12] = U("结果", -1)), w(e("select", {
        id: "activity-status",
        "onUpdate:modelValue": u[3] || (u[3] = g => k.status = g)
      }, [...u[11] || (u[11] = [e("option", {
        value: ""
      }, "全部结果", -1), e("option", {
        value: "success"
      }, "成功", -1), e("option", {
        value: "failure"
      }, "失败", -1)])], 512), [
        [he, k.status]
      ])]), e("label", Gt, [u[13] || (u[13] = U("开始时间", -1)), w(e("input", {
        id: "activity-from",
        "onUpdate:modelValue": u[4] || (u[4] = g => k.date_from = g),
        type: "datetime-local"
      }, null, 512), [
        [I, k.date_from]
      ])]), e("label", Wt, [u[14] || (u[14] = U("结束时间", -1)), w(e("input", {
        id: "activity-to",
        "onUpdate:modelValue": u[5] || (u[5] = g => k.date_to = g),
        type: "datetime-local"
      }, null, 512), [
        [I, k.date_to]
      ])]), e("div", Xt, [e("button", {
        class: "button primary",
        type: "submit",
        disabled: i.value
      }, "查询", 8, Yt), e("button", {
        class: "button quiet",
        type: "button",
        onClick: T
      }, "清空")])], 32), i.value ? (d(), v("p", Qt, "正在读取操作记录…")) : q("", !0), t.value ? (d(), v("p", es, $(t.value), 1)) : !i.value && !m.value.length ? (d(), v("p", ts, "暂无符合条件的操作记录。")) : q("", !0), m.value.length ? (d(), v("div", ss, [e("table", ns, [u[19] || (u[19] = e("thead", null, [e("tr", null, [e("th", null, "时间"), e("th", null, "操作人"), e("th", null, "类别"), e("th", null, "操作"), e("th", null, "目标"), e("th", null, "结果"), e("th", {
        class: "activity-actions"
      }, [e("span", {
        class: "visually-hidden"
      }, "详情")])])], -1)), e("tbody", null, [(d(!0), v(R, null, z(m.value, g => (d(), v(R, {
        key: g.id
      }, [e("tr", null, [e("td", null, $(P(g.created_at)), 1), e("td", null, $(g.actor), 1), e("td", null, $(D[g.category] || g.category), 1), e("td", null, $(A[g.action] || g.action), 1), e("td", null, $(g.target || "—"), 1), e("td", null, [e("span", {
        class: Ue(["activity-badge", g.status])
      }, $(g.status === "success" ? "成功" : "失败"), 3)]), e("td", os, [e("button", {
        class: "button quiet",
        type: "button",
        "aria-expanded": N.value === g.id,
        onClick: J => N.value = N.value === g.id ? null : g.id
      }, "详情", 8, ls)])]), N.value === g.id ? (d(), v("tr", as, [e("td", is, [e("dl", null, [e("div", null, [u[15] || (u[15] = e("dt", null, "请求 ID", -1)), e("dd", null, $(g.request_id || "—"), 1)]), e("div", null, [u[16] || (u[16] = e("dt", null, "IP", -1)), e("dd", null, $(g.ip || "—"), 1)]), e("div", null, [u[17] || (u[17] = e("dt", null, "耗时", -1)), e("dd", null, $(g.duration_ms == null ? "—" : `${g.duration_ms} ms`), 1)]), e("div", null, [u[18] || (u[18] = e("dt", null, "浏览器", -1)), e("dd", null, $(g.user_agent || "—"), 1)])]), Object.keys(H(g.details)).length ? (d(), v("pre", us, $(JSON.stringify(H(g.details), null, 2)), 1)) : q("", !0)])])) : q("", !0)], 64))), 128))])])])) : q("", !0), o.value ? (d(), v("div", rs, [e("button", {
        class: "button",
        "data-load-more": "",
        type: "button",
        disabled: p.value,
        onClick: u[7] || (u[7] = g => E(!0))
      }, $(p.value ? "正在载入…" : "载入更多"), 9, ds)])) : q("", !0)]))
    }
  }),
  ps = qe(vs, [
    ["__scopeId", "data-v-ca84cbd4"]
  ]),
  ms = {
    class: "admin-page settings-page"
  },
  bs = {
    class: "admin-heading"
  },
  cs = {
    key: 0,
    class: "admin-badge"
  },
  fs = {
    key: 0,
    class: "admin-notice",
    role: "status"
  },
  ys = {
    key: 1,
    class: "admin-error",
    role: "alert"
  },
  gs = {
    key: 2,
    role: "status"
  },
  $s = {
    key: 3,
    class: "settings-layout"
  },
  ks = {
    class: "settings-nav",
    "aria-label": "设置分区"
  },
  ws = ["aria-current", "onClick"],
  hs = {
    key: 0
  },
  Us = ["aria-current"],
  Vs = {
    class: "settings-content"
  },
  Cs = {
    key: 0,
    class: "settings-overview"
  },
  _s = {
    class: "settings-cards"
  },
  Is = ["onClick"],
  Ss = {
    key: 0,
    class: "admin-notice"
  },
  qs = {
    key: 0
  },
  Os = {
    class: "admin-toolbar"
  },
  Es = {
    class: "admin-badge"
  },
  Rs = {
    class: "admin-fields"
  },
  xs = ["onUpdate:modelValue"],
  As = ["onUpdate:modelValue"],
  Bs = {
    class: "wide"
  },
  Ms = ["onUpdate:modelValue"],
  js = {
    class: "wide"
  },
  Ps = ["onUpdate:modelValue", "disabled"],
  Ns = {
    class: "admin-check"
  },
  Ds = ["onUpdate:modelValue", "onChange"],
  Ls = {
    class: "admin-actions"
  },
  Ts = ["onClick"],
  Js = ["onUpdate:modelValue", "onInput"],
  zs = ["disabled", "onClick"],
  Hs = ["onClick"],
  Fs = {
    key: 0,
    role: "status"
  },
  Ks = {
    class: "admin-tabs",
    role: "tablist",
    "aria-label": "分析角色"
  },
  Zs = ["aria-selected", "onClick"],
  Gs = {
    key: 0,
    role: "status"
  },
  Ws = {
    key: 1,
    class: "admin-section"
  },
  Xs = {
    class: "admin-toolbar"
  },
  Ys = {
    class: "admin-toolbar"
  },
  Qs = ["onClick"],
  en = {
    class: "admin-fields"
  },
  tn = ["onUpdate:modelValue"],
  sn = {
    class: "wide"
  },
  nn = ["onUpdate:modelValue"],
  on = {
    class: "admin-check"
  },
  ln = ["onUpdate:modelValue"],
  an = {
    class: "admin-toolbar"
  },
  un = {
    class: "admin-badge"
  },
  rn = {
    class: "admin-fields"
  },
  dn = {
    class: "wide"
  },
  vn = ["onUpdate:modelValue"],
  pn = ["onUpdate:modelValue"],
  mn = ["onUpdate:modelValue"],
  bn = {
    class: "wide"
  },
  cn = ["onUpdate:modelValue", "disabled"],
  fn = {
    class: "wide"
  },
  yn = ["onUpdate:modelValue"],
  gn = ["onUpdate:modelValue"],
  $n = {
    class: "admin-check"
  },
  kn = ["onUpdate:modelValue", "onChange"],
  wn = {
    class: "admin-fields"
  },
  hn = ["onUpdate:modelValue"],
  Un = {
    class: "admin-actions"
  },
  Vn = ["onClick"],
  Cn = ["onClick"],
  _n = {
    key: 0,
    role: "status"
  },
  In = ["onSubmit"],
  Sn = {
    class: "admin-toolbar"
  },
  qn = {
    class: "admin-badge"
  },
  On = {
    key: 5
  },
  En = {
    class: "admin-notice",
    role: "status"
  },
  Rn = ["disabled"],
  xn = {
    class: "admin-toolbar"
  },
  An = {
    class: "admin-badge"
  },
  Bn = {
    key: 0,
    role: "status"
  };
const _PERM_LABELS = {
  "cockpit.view": "款式经营",
  "cockpit.export": "导出款式数据",
  "inventory.view": "进销存",
  "market.view": "类目趋势",
  "competitors.view": "竞对追踪",
  "products.view": "产品工作台",
  "business_ai.view": "AI 经营分析",
  "business_ai.run": "发起 AI 分析",
  "business_ai.review": "审核分析报告",
  "business_ai.export": "导出分析报告",
  "settings.connections.manage": "管理模型连接",
  "settings.team.manage": "管理报告角色",
  "settings.sources.manage": "管理业务数据源",
  "settings.operations.manage": "管理运行策略",
  "accounts.manage": "成员与权限管理",
  "audit.view": "查看操作日志",
  "showcase.view": "汇演只读"
};
const _NAV_ICONS = {
  account: "M12 12a4 4 0 1 0-4-4 4 4 0 0 0 4 4Zm-7 8a7 7 0 0 1 14 0M17.5 14.5l1.5 1.5 3-3",
  workspace: "M7 6h10a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V9a3 3 0 0 1 3-3ZM12 3v3M8 11v2m8-2v2m-8 3h8",
  accounts: "M15 20v-2a5 5 0 0 0-10 0v2M10 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm10 9v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75",
  security: "M12 3l7 3v5c0 4.5-3 8.4-7 10-4-1.6-7-5.5-7-10V6l7-3Z",
  connector: "M9 17H7A5 5 0 0 1 7 7h2m6 0h2a5 5 0 0 1 0 10h-2M8 12h8",
  bootstrap: "M4 6h16v4H4V6Zm0 8h16v4H4v-4Zm4-6h.01M8 16h.01",
  history: "M12 8v4l3 2m6-2a9 9 0 1 1-2.64-6.36"
};

function _eyeIcon(visible) {
  return e("svg", {
      viewBox: "0 0 24 24",
      width: "16",
      height: "16",
      fill: "none",
      stroke: "currentColor",
      "stroke-width": "1.75",
      "stroke-linecap": "round",
      "stroke-linejoin": "round",
      "aria-hidden": "true"
    },
    visible ?
    [e("path", {
      d: "M17.94 17.94A10.94 10.94 0 0 1 12 20c-7 0-11-8-11-8a21.77 21.77 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a21.8 21.8 0 0 1-2.16 3.19M1 1l22 22"
    })] :
    [e("path", {
      d: "M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8Z"
    }), e("circle", {
      cx: "12",
      cy: "12",
      r: "3"
    })]
  );
}
const _AccSec = le({
  __name: "AccountSecurityPanel",
  props: {
    identity: {}
  },
  setup(props) {
    const curPwd = M(""),
      newPwd = M(""),
      cfmPwd = M("");
    const showCur = M(!1),
      showNew = M(!1),
      showCfm = M(!1);
    const submitting = M(!1),
      errMsg = M(""),
      okMsg = M("");
    const minLen = be(() => {
      var sp;
      return ((sp = props.identity.security_policy) == null ? void 0 : sp.password_min_length) || 6
    });
    const isShowcase = be(() => {
      var u;
      return !!(((u = props.identity.user) == null ? void 0 : u.is_showcase) || props.identity.permissions.includes("showcase.view"))
    });
    const roleLabel = be(() => {
      if (isShowcase.value) return "汇演只读账号";
      if (props.identity.permissions.includes("accounts.manage") || props.identity.user.is_admin) return "系统管理员";
      return "平台成员";
    });
    const createdLabel = be(() => {
      var raw = props.identity.user && props.identity.user.created_at;
      if (!raw) return "—";
      try {
        const dt = new Date(raw);
        if (Number.isNaN(dt.getTime())) return String(raw).slice(0, 10);
        return `${dt.getFullYear()}-${String(dt.getMonth()+1).padStart(2,"0")}-${String(dt.getDate()).padStart(2,"0")}`;
      } catch {
        return String(raw).slice(0, 10)
      }
    });
    const permTags = be(() => props.identity.permissions.map(p => _PERM_LABELS[p] || p));
    const lenOk = be(() => newPwd.value.length >= minLen.value);
    const diffOk = be(() => newPwd.value.length > 0 && newPwd.value !== curPwd.value);
    const mixOk = be(() => /[A-Za-z]/.test(newPwd.value) && /\d/.test(newPwd.value));
    const confirmMismatch = be(() => cfmPwd.value.length > 0 && cfmPwd.value !== newPwd.value);
    const strength = be(() => {
      const v = newPwd.value;
      if (!v) return {
        level: 0,
        label: ""
      };
      let score = 0;
      if (v.length >= minLen.value) score++;
      if (v.length >= 10) score++;
      if (/[a-z]/.test(v) && /[A-Z]/.test(v) || /[A-Za-z]/.test(v) && /\d/.test(v)) score++;
      if (/[^A-Za-z0-9]/.test(v) || v.length >= 14) score++;
      score = Math.max(1, Math.min(4, score));
      return {
        level: score,
        label: ["", "较弱", "一般", "良好", "很强"][score]
      };
    });
    const canSubmit = be(() => !submitting.value && !isShowcase.value && curPwd.value.length > 0 && lenOk.value && diffOk.value && cfmPwd.value === newPwd.value);

    function clearForm() {
      curPwd.value = "";
      newPwd.value = "";
      cfmPwd.value = "";
      errMsg.value = "";
      okMsg.value = "";
      showCur.value = !1;
      showNew.value = !1;
      showCfm.value = !1;
    }
    async function onSubmit() {
      if (submitting.value || isShowcase.value) return;
      errMsg.value = "";
      okMsg.value = "";
      if (!curPwd.value) {
        errMsg.value = "请输入当前密码";
        return
      }
      if (!lenOk.value) {
        errMsg.value = `新密码长度至少需要 ${minLen.value} 个字符`;
        return
      }
      if (newPwd.value === curPwd.value) {
        errMsg.value = "新密码不能与当前密码相同";
        return
      }
      if (newPwd.value !== cfmPwd.value) {
        errMsg.value = "两次输入的新密码不一致";
        return
      }
      submitting.value = !0;
      try {
        const res = await _e("/api/v1/platform/account/password", {
          method: "POST",
          json: {
            current_password: curPwd.value,
            new_password: newPwd.value
          },
          headers: {
            "X-CSRF-Token": props.identity.csrf_token
          }
        });
        const data = await res.json();
        curPwd.value = "";
        newPwd.value = "";
        cfmPwd.value = "";
        showCur.value = !1;
        showNew.value = !1;
        showCfm.value = !1;
        okMsg.value = (data && data.message) || "密码已修改，其他设备上的登录会话已自动失效";
      } catch (err) {
        errMsg.value = err instanceof Error ? err.message : "修改密码失败，请稍后重试";
      } finally {
        submitting.value = !1;
      }
    }
    return () => {
      const u = props.identity.user || {};
      return d(), v("section", {
        class: "account-panel"
      }, [
        e("div", {
          class: "account-section"
        }, [
          e("div", {
            class: "account-section-head"
          }, [
            e("div", null, [
              e("h2", null, "个人账号"),
              e("p", {
                class: "settings-help account-desc"
              }, "查看当前登录身份与已开通的平台访问权限。")
            ]),
            e("span", {
              class: Ue(["account-role-badge", {
                "is-admin": roleLabel.value === "系统管理员",
                "is-showcase": isShowcase.value
              }])
            }, $(roleLabel.value), 3)
          ]),
          e("dl", {
            class: "account-meta-grid"
          }, [
            e("div", {
              class: "account-meta-item"
            }, [
              e("dt", null, "登录账号"),
              e("dd", {
                class: "account-meta-value"
              }, $(u.username || "—"), 1)
            ]),
            e("div", {
              class: "account-meta-item"
            }, [
              e("dt", null, "成员备注"),
              e("dd", {
                class: "account-meta-value"
              }, $(u.remark || "未设置"), 1)
            ]),
            e("div", {
              class: "account-meta-item"
            }, [
              e("dt", null, "创建时间"),
              e("dd", {
                class: "account-meta-value account-mono"
              }, $(createdLabel.value), 1)
            ]),
            e("div", {
              class: "account-meta-item account-meta-wide"
            }, [
              e("dt", null, `已开通权限（${permTags.value.length} 项）`),
              e("dd", {
                  class: "account-perm-list"
                },
                permTags.value.length ?
                (d(!0), v(R, null, z(permTags.value, tag => (d(), v("span", {
                  key: tag,
                  class: "account-perm-tag"
                }, $(tag), 1))), 128)) :
                [e("span", {
                  class: "account-muted"
                }, "仅基础工作台访问权限")]
              )
            ])
          ])
        ]),
        e("div", {
          class: "account-section account-section-last"
        }, [
          e("div", {
            class: "account-section-head"
          }, [
            e("div", null, [
              e("h2", null, "修改密码"),
              e("p", {
                class: "settings-help account-desc"
              }, `密码至少 ${minLen.value} 位字符。修改成功后，其他设备上的登录会话会自动失效，当前设备保持登录。`)
            ])
          ]),
          isShowcase.value ?
          (d(), v("p", {
            key: 0,
            class: "account-info-banner"
          }, "当前为汇演只读演示账号，不支持修改密码。")) :
          (d(), v("form", {
            key: 1,
            class: "password-form",
            onSubmit: re(onSubmit, ["prevent"]),
            novalidate: ""
          }, [
            okMsg.value ? (d(), v("div", {
              key: 0,
              class: "account-alert is-success",
              role: "status",
              "aria-live": "polite"
            }, $(okMsg.value), 1)) : q("", !0),
            errMsg.value ? (d(), v("div", {
              key: 1,
              class: "account-alert is-error",
              role: "alert"
            }, $(errMsg.value), 1)) : q("", !0),
            e("div", {
              class: "pwd-field"
            }, [
              e("label", {
                for: "pwd-current"
              }, "当前密码"),
              e("div", {
                class: "pwd-input-wrap"
              }, [
                w(e("input", {
                  id: "pwd-current",
                  type: showCur.value ? "text" : "password",
                  autocomplete: "current-password",
                  placeholder: "输入当前登录密码",
                  maxlength: "256",
                  disabled: submitting.value,
                  "onUpdate:modelValue": val => {
                    curPwd.value = val;
                    errMsg.value = ""
                  }
                }, null, 8, ["type", "disabled"]), [
                  [I, curPwd.value]
                ]),
                e("button", {
                  type: "button",
                  class: "pwd-toggle",
                  "aria-label": showCur.value ? "隐藏当前密码" : "显示当前密码",
                  onClick: () => {
                    showCur.value = !showCur.value
                  }
                }, [_eyeIcon(showCur.value)])
              ])
            ]),
            e("div", {
              class: "pwd-field"
            }, [
              e("label", {
                for: "pwd-new"
              }, "新密码"),
              e("div", {
                class: "pwd-input-wrap"
              }, [
                w(e("input", {
                  id: "pwd-new",
                  type: showNew.value ? "text" : "password",
                  autocomplete: "new-password",
                  placeholder: `至少 ${minLen.value} 个字符`,
                  maxlength: "256",
                  disabled: submitting.value,
                  "onUpdate:modelValue": val => {
                    newPwd.value = val;
                    errMsg.value = "";
                    okMsg.value = ""
                  }
                }, null, 8, ["type", "placeholder", "disabled"]), [
                  [I, newPwd.value]
                ]),
                e("button", {
                  type: "button",
                  class: "pwd-toggle",
                  "aria-label": showNew.value ? "隐藏新密码" : "显示新密码",
                  onClick: () => {
                    showNew.value = !showNew.value
                  }
                }, [_eyeIcon(showNew.value)])
              ]),
              newPwd.value ? (d(), v("div", {
                key: 0,
                class: "pwd-strength-row"
              }, [
                e("div", {
                  class: "pwd-strength-bars",
                  "aria-hidden": "true"
                }, [
                  e("span", {
                    class: Ue(["pwd-bar", strength.value.level >= 1 ? `lvl-${strength.value.level}` : ""])
                  }, null, 2),
                  e("span", {
                    class: Ue(["pwd-bar", strength.value.level >= 2 ? `lvl-${strength.value.level}` : ""])
                  }, null, 2),
                  e("span", {
                    class: Ue(["pwd-bar", strength.value.level >= 3 ? `lvl-${strength.value.level}` : ""])
                  }, null, 2),
                  e("span", {
                    class: Ue(["pwd-bar", strength.value.level >= 4 ? `lvl-${strength.value.level}` : ""])
                  }, null, 2)
                ]),
                e("span", {
                  class: Ue(["pwd-strength-label", `lvl-${strength.value.level}`])
                }, "密码强度：" + $(strength.value.label), 3)
              ])) : q("", !0),
              e("ul", {
                class: "pwd-rules"
              }, [
                e("li", {
                  class: Ue({
                    "is-met": lenOk.value
                  })
                }, `至少 ${minLen.value} 个字符`, 2),
                e("li", {
                  class: Ue({
                    "is-met": diffOk.value
                  })
                }, "与当前密码不同", 2),
                e("li", {
                  class: Ue({
                    "is-met": mixOk.value
                  })
                }, "包含字母与数字（推荐）", 2)
              ])
            ]),
            e("div", {
              class: "pwd-field"
            }, [
              e("label", {
                for: "pwd-confirm"
              }, "确认新密码"),
              e("div", {
                class: "pwd-input-wrap"
              }, [
                w(e("input", {
                  id: "pwd-confirm",
                  type: showCfm.value ? "text" : "password",
                  autocomplete: "new-password",
                  placeholder: "再次输入新密码",
                  maxlength: "256",
                  disabled: submitting.value,
                  class: Ue({
                    "is-invalid": confirmMismatch.value
                  }),
                  "onUpdate:modelValue": val => {
                    cfmPwd.value = val;
                    errMsg.value = ""
                  }
                }, null, 10, ["type", "disabled"]), [
                  [I, cfmPwd.value]
                ]),
                e("button", {
                  type: "button",
                  class: "pwd-toggle",
                  "aria-label": showCfm.value ? "隐藏确认密码" : "显示确认密码",
                  onClick: () => {
                    showCfm.value = !showCfm.value
                  }
                }, [_eyeIcon(showCfm.value)])
              ]),
              confirmMismatch.value ? (d(), v("p", {
                key: 0,
                class: "pwd-field-err"
              }, "两次输入的新密码不一致")) : q("", !0)
            ]),
            e("div", {
              class: "pwd-actions"
            }, [
              e("button", {
                type: "submit",
                class: "button primary",
                disabled: !canSubmit.value
              }, $(submitting.value ? "正在更新…" : "更新密码"), 9, ["disabled"]),
              curPwd.value || newPwd.value || cfmPwd.value ?
              (d(), v("button", {
                key: 0,
                type: "button",
                class: "button",
                disabled: submitting.value,
                onClick: clearForm
              }, "清空", 8, ["disabled"])) :
              q("", !0)
            ])
          ], 32))
        ])
      ]);
    };
  }
});

const Mn = le({
    __name: "SettingsView",
    props: {
      identity: {},
      accounts: {
        type: Boolean,
        default: !1
      }
    },
    setup(f) {
      const k = f,
        m = Ae(() => Be(() => import("./AccountsView-BEbn6s-4-pf15.js"), __vite__mapDeps([0, 1, 2, 3]))),
        {
          drafts: i,
          active: p,
          revision: t,
          connectionCatalog: o,
          tableCatalog: _,
          loading: N,
          busy: h,
          notice: D,
          error: A,
          bootstrap: B,
          connectorPublished: W,
          probeMessage: L,
          available: j,
          dirty: H,
          load: K,
          loadBootstrap: V,
          mark: C,
          invalidateProbe: E,
          select: T,
          saveSection: P,
          reload: S,
          probe: u,
          testBootstrap: g,
          applyBootstrap: J,
          beforeUnload: F
        } = He(k.identity),
        Y = M(!1),
        ae = M(!1),
        Z = Ve(),
        ee = Z == null ? void 0 : Z.beforeEach((b, s) => {
          if (s.path !== "/business-ai/settings") return !0;
          const x = b.path !== s.path,
            a = b.hash !== s.hash;
          return !x && !a ? !0 : h.value || ae.value || (Y.value || x && H.value) && !window.confirm("有未保存的设置更改，是否离开并丢弃草稿？") ? !1 : (Y.value = !1, !0)
        });
      Z && Ie(Z.currentRoute, b => {
        if (b.path === "/business-ai/settings") {
          const raw = b.hash.slice(1);
          T(!raw || raw === "overview" ? "account" : raw)
        }
      });

      function ie(b) {
        if (!(!k.accounts && b === p.value || !j.value.includes(b))) {
          if (Z) {
            Z.push({
              path: "/business-ai/settings",
              query: Z.currentRoute.value.query,
              hash: `#${b}`
            });
            return
          }
          p.value === "workspace" && (ae.value || Y.value && !window.confirm("有未保存的工作台设置，是否离开并丢弃草稿？")) || (Y.value = !1, T(b))
        }
      }

      function ce() {
        Z || (ie(location.hash.slice(1)), history.replaceState(history.state, "", `#${p.value}`))
      }
      const X = M("sales"),
        ge = {
          sales: "经营分析",
          market: "市场研究",
          review: "独立审核",
          report: "报告撰写"
        },
        $e = {
          internal: "内部经营数据",
          market: "市场研究数据"
        },
        ue = ye({}),
        G = be(() => {
          var b, s;
          return ((s = (b = i.team) == null ? void 0 : b.value.roles) == null ? void 0 : s[X.value]) ?? null
        });

      function ke() {
        var b;
        (b = i.connections) == null || b.value.items.push({
          id: "",
          name: "",
          base_url: "",
          api_key: "",
          api_key_configured: !1
        }), C("connections")
      }

      function we(b) {
        b.push({
          id: `skill-${crypto.randomUUID()}`,
          name: "",
          content: "",
          enabled: !0
        }), C("team")
      }

      function l(b, s) {
        return {
          revision: i.sources.baseRevision,
          target: b,
          ...de(s),
          password: s.password || "",
          clear_password: !!s.clear_password,
          ssl_ca: s.ssl_ca || null
        }
      }
      let r;

      function O(b) {
        if (Z) return;
        const s = b.target instanceof Element ? b.target.closest("a") : null;
        s && s.origin === location.origin && s.pathname !== location.pathname && (h.value || ae.value || (H.value || Y.value) && !window.confirm("有未保存的设置更改，是否离开并丢弃草稿？")) && (b.preventDefault(), b.stopImmediatePropagation())
      }
      return Ce(() => {
        K(), window.addEventListener("hashchange", ce), window.addEventListener("beforeunload", F), document.addEventListener("click", O, !0), r = setInterval(() => {
          var b;
          ((b = B.value) == null ? void 0 : b.status) === "applying" && V()
        }, 2500)
      }), Se(() => {
        ee == null || ee(), window.removeEventListener("hashchange", ce), window.removeEventListener("beforeunload", F), document.removeEventListener("click", O, !0), r && clearInterval(r)
      }), (b, s) => {
        var x;
        return d(), v("main", ms, [e("header", bs, [s[31] || (s[31] = e("div", null, [e("h1", null, "设置"), e("p", null, "管理个人账号安全、AI 工作台与平台运行配置。")], -1)), n(t) ? (d(), v("span", cs, "配置 v" + $(n(t)), 1)) : q("", !0)]), n(D) ? (d(), v("p", fs, $(n(D)), 1)) : q("", !0), n(A) ? (d(), v("p", ys, $(n(A)), 1)) : q("", !0), n(N) ? (d(), v("p", gs, "正在读取配置…")) : (d(), v("div", $s, [e("nav", ks, [e("div", {
          class: "settings-nav-group"
        }, [e("span", {
          class: "settings-nav-group-label"
        }, "个人设置"), e("button", {
          key: "account",
          type: "button",
          "aria-current": !f.accounts && n(p) === "account" ? "page" : void 0,
          class: Ue({
            selected: !f.accounts && n(p) === "account"
          }),
          onClick: () => ie("account")
        }, [e("span", {
          class: "settings-nav-item-main"
        }, [e("svg", {
          class: "settings-nav-icon",
          viewBox: "0 0 24 24",
          "aria-hidden": "true"
        }, [e("path", {
          d: _NAV_ICONS.account
        })]), e("span", null, "账号与安全")])], 10, ws)]), (n(j).some(a => a !== "account") || f.identity.permissions.includes("accounts.manage")) ? (d(), v("div", {
          key: "grp-platform",
          class: "settings-nav-group"
        }, [e("span", {
          class: "settings-nav-group-label"
        }, "平台管理"), (d(!0), v(R, null, z(n(j).filter(a => a !== "account"), a => {
          var y;
          return d(), v("button", {
            key: a,
            type: "button",
            "aria-current": !f.accounts && n(p) === a ? "page" : void 0,
            class: Ue({
              selected: !f.accounts && n(p) === a
            }),
            onClick: c => ie(a)
          }, [e("span", {
            class: "settings-nav-item-main"
          }, [e("svg", {
            class: "settings-nav-icon",
            viewBox: "0 0 24 24",
            "aria-hidden": "true"
          }, [e("path", {
            d: _NAV_ICONS[a] || _NAV_ICONS.workspace
          })]), e("span", null, $(n(ne)[a]), 1)]), ((y = n(i)[a]) != null && y.dirty) ? (d(), v("small", hs, "未保存")) : q("", !0)], 10, ws)
        }), 128)), f.identity.permissions.includes("accounts.manage") ? (d(), v("a", {
          key: 0,
          href: "/business-ai/accounts",
          "aria-current": f.accounts ? "page" : void 0
        }, [e("span", {
          class: "settings-nav-item-main"
        }, [e("svg", {
          class: "settings-nav-icon",
          viewBox: "0 0 24 24",
          "aria-hidden": "true"
        }, [e("path", {
          d: _NAV_ICONS.accounts
        })]), e("span", null, "成员与权限")])], 8, Us)) : q("", !0)])) : q("", !0)]), e("div", Vs, [f.accounts ? (d(), fe(n(m), {
          key: 0,
          identity: f.identity
        }, null, 8, ["identity"])) : (d(), v(R, {
          key: 1
        }, [n(p) === "account" ? (d(), fe(_AccSec, {
          key: "account",
          identity: f.identity
        }, null, 8, ["identity"])) : q("", !0), n(p) === "workspace" ? (d(), fe(Lt, {
          key: 1,
          identity: f.identity,
          onDirty: s[0] || (s[0] = a => Y.value = a),
          onBusy: s[1] || (s[1] = a => ae.value = a)
        }, null, 8, ["identity"])) : q("", !0), n(p) === "connections" && n(i).connections ? (d(), v("form", {
          key: 2,
          onSubmit: s[7] || (s[7] = re(a => n(P)("connections"), ["prevent"]))
        }, [e("div", {
          class: "admin-toolbar"
        }, [s[35] || (s[35] = e("h2", null, "模型连接", -1)), e("button", {
          type: "button",
          class: "button",
          onClick: ke
        }, "添加连接")]), n(i).connections.value.items.length ? q("", !0) : (d(), v("p", qs, "暂无模型连接。")), (d(!0), v(R, null, z(n(i).connections.value.items, (a, y) => (d(), v("section", {
          key: y,
          class: "admin-section"
        }, [e("div", Os, [e("h3", null, $(a.name || a.id || `连接 ${y+1}`), 1), e("span", Es, $(a.api_key_configured ? "密钥已保存" : "密钥未配置"), 1)]), e("div", Rs, [e("label", null, [s[36] || (s[36] = U("连接 ID", -1)), w(e("input", {
          "onUpdate:modelValue": c => a.id = c,
          required: "",
          maxlength: "64",
          onInput: s[2] || (s[2] = c => n(C)("connections"))
        }, null, 40, xs), [
          [I, a.id]
        ])]), e("label", null, [s[37] || (s[37] = U("显示名称", -1)), w(e("input", {
          "onUpdate:modelValue": c => a.name = c,
          "aria-label": "显示名称",
          required: "",
          maxlength: "120",
          onInput: s[3] || (s[3] = c => n(C)("connections"))
        }, null, 40, As), [
          [I, a.name]
        ])]), e("label", Bs, [s[38] || (s[38] = U("API 地址", -1)), w(e("input", {
          "onUpdate:modelValue": c => a.base_url = c,
          type: "url",
          required: "",
          maxlength: "500",
          onInput: s[4] || (s[4] = c => n(C)("connections"))
        }, null, 40, Ms), [
          [I, a.base_url]
        ])]), e("label", js, [s[39] || (s[39] = U("API Key（留空保留）", -1)), w(e("input", {
          "onUpdate:modelValue": c => a.api_key = c,
          type: "password",
          maxlength: "4096",
          autocomplete: "new-password",
          disabled: a.clear_api_key,
          onInput: s[5] || (s[5] = c => n(C)("connections"))
        }, null, 40, Ps), [
          [I, a.api_key]
        ])])]), e("label", Ns, [w(e("input", {
          "onUpdate:modelValue": c => a.clear_api_key = c,
          type: "checkbox",
          onChange: c => {
            a.api_key = "", n(C)("connections")
          }
        }, null, 40, Ds), [
          [oe, a.clear_api_key]
        ]), s[40] || (s[40] = U("保存时清除已有 API Key", -1))]), e("div", Ls, [e("button", {
          type: "button",
          class: "button",
          onClick: c => n(u)("/connections/models", {
            revision: n(i).connections.baseRevision,
            connection: n(de)(a)
          }, `connection-${y}`)
        }, "获取模型", 8, Ts), e("label", null, [s[41] || (s[41] = U("测试模型", -1)), w(e("input", {
          "onUpdate:modelValue": c => ue[y] = c,
          type: "text",
          onInput: c => n(E)(`connection-${y}`)
        }, null, 40, Js), [
          [I, ue[y]]
        ])]), e("button", {
          type: "button",
          class: "button",
          disabled: !ue[y],
          onClick: c => n(u)("/connections/test", {
            revision: n(i).connections.baseRevision,
            connection: n(de)(a),
            model: ue[y]
          }, `connection-${y}`)
        }, "测试连接", 8, zs), e("button", {
          type: "button",
          class: "button quiet",
          onClick: c => {
            n(i).connections.value.items.splice(y, 1), n(C)("connections")
          }
        }, "删除连接", 8, Hs)]), n(L)[`connection-${y}`] ? (d(), v("p", Fs, $(n(L)[`connection-${y}`]), 1)) : q("", !0)]))), 128)), te(pe, {
          draft: n(i).connections,
          busy: n(h),
          section: "connections",
          label: "模型连接",
          onReload: s[6] || (s[6] = a => n(S)("connections"))
        }, null, 8, ["draft", "busy"])], 32)) : q("", !0), n(p) === "team" && n(i).team ? (d(), v("form", {
          key: 3,
          onSubmit: s[17] || (s[17] = re(a => n(P)("team"), ["prevent"]))
        }, [s[47] || (s[47] = e("div", {
          class: "admin-toolbar"
        }, [e("h2", null, "报告角色"), e("p", null, "只作用于报告执行，AI 工作台使用独立配置。")], -1)), e("div", Ks, [(d(), v(R, null, z(ge, (a, y) => e("button", {
          key: y,
          type: "button",
          role: "tab",
          "aria-selected": X.value === y,
          class: Ue({
            selected: X.value === y
          }),
          onClick: c => X.value = y
        }, $(a), 11, Zs)), 64))]), G.value ? (d(), v(R, {
          key: 0
        }, [te(ut, {
          value: G.value,
          connections: n(o),
          busy: n(h),
          onChange: s[8] || (s[8] = a => n(C)("team")),
          onModels: s[9] || (s[9] = a => n(u)("/team/models", {
            revision: n(i).team.baseRevision,
            connection_id: G.value.connection_id
          }, `role-${X.value}`))
        }, null, 8, ["value", "connections", "busy"]), n(L)[`role-${X.value}`] ? (d(), v("p", Gs, $(n(L)[`role-${X.value}`]), 1)) : q("", !0), X.value === "sales" && G.value.selection_requirements ? (d(), v("section", Ws, [e("div", Xs, [s[42] || (s[42] = e("h3", null, "选款要求", -1)), e("button", {
          type: "button",
          class: "button",
          onClick: s[10] || (s[10] = a => we(G.value.selection_requirements.skills))
        }, "添加 Skill")]), e("label", null, [s[43] || (s[43] = U("选款补充要求", -1)), w(e("textarea", {
          "onUpdate:modelValue": s[11] || (s[11] = a => G.value.selection_requirements.constraints = a),
          rows: "4",
          maxlength: "6000",
          onInput: s[12] || (s[12] = a => n(C)("team"))
        }, null, 544), [
          [I, G.value.selection_requirements.constraints]
        ])]), (d(!0), v(R, null, z(G.value.selection_requirements.skills, (a, y) => (d(), v("div", {
          key: a.id,
          class: "admin-section"
        }, [e("div", Ys, [e("h4", null, "Skill " + $(y + 1), 1), e("button", {
          type: "button",
          class: "button quiet",
          onClick: c => {
            G.value.selection_requirements.skills.splice(y, 1), n(C)("team")
          }
        }, "删除", 8, Qs)]), e("div", en, [e("label", null, [s[44] || (s[44] = U("名称", -1)), w(e("input", {
          "onUpdate:modelValue": c => a.name = c,
          required: "",
          maxlength: "120",
          onInput: s[13] || (s[13] = c => n(C)("team"))
        }, null, 40, tn), [
          [I, a.name]
        ])]), e("label", sn, [s[45] || (s[45] = U("Markdown 内容", -1)), w(e("textarea", {
          "onUpdate:modelValue": c => a.content = c,
          rows: "4",
          maxlength: "10000",
          onInput: s[14] || (s[14] = c => n(C)("team"))
        }, null, 40, nn), [
          [I, a.content]
        ])])]), e("label", on, [w(e("input", {
          "onUpdate:modelValue": c => a.enabled = c,
          type: "checkbox",
          onChange: s[15] || (s[15] = c => n(C)("team"))
        }, null, 40, ln), [
          [oe, a.enabled]
        ]), s[46] || (s[46] = U("启用", -1))])]))), 128))])) : q("", !0)], 64)) : q("", !0), te(pe, {
          draft: n(i).team,
          busy: n(h),
          section: "team",
          label: "角色配置",
          onReload: s[16] || (s[16] = a => n(S)("team"))
        }, null, 8, ["draft", "busy"])], 32)) : q("", !0), n(p) === "sources" && n(i).sources ? (d(), v("form", {
          key: 4,
          onSubmit: s[26] || (s[26] = re(a => n(P)("sources"), ["prevent"]))
        }, [s[56] || (s[56] = e("div", {
          class: "admin-toolbar"
        }, [e("h2", null, "数据源")], -1)), (d(), v(R, null, z($e, (a, y) => e("section", {
          key: y,
          class: "admin-section"
        }, [n(i).sources.value.items[y] ? (d(), v(R, {
          key: 0
        }, [e("div", an, [e("h3", null, $(a), 1), e("span", un, $(n(i).sources.value.items[y].password_configured ? "密码已保存" : "密码未配置"), 1)]), e("div", rn, [e("label", dn, [s[48] || (s[48] = U("主机地址", -1)), w(e("input", {
          "onUpdate:modelValue": c => n(i).sources.value.items[y].host = c,
          required: "",
          maxlength: "255",
          onInput: s[18] || (s[18] = c => n(C)("sources"))
        }, null, 40, vn), [
          [I, n(i).sources.value.items[y].host]
        ])]), e("label", null, [s[49] || (s[49] = U("端口", -1)), w(e("input", {
          "onUpdate:modelValue": c => n(i).sources.value.items[y].port = c,
          type: "number",
          min: "1",
          max: "65535",
          onInput: s[19] || (s[19] = c => n(C)("sources"))
        }, null, 40, pn), [
          [I, n(i).sources.value.items[y].port, void 0, {
            number: !0
          }]
        ])]), e("label", null, [s[50] || (s[50] = U("只读账号", -1)), w(e("input", {
          "onUpdate:modelValue": c => n(i).sources.value.items[y].username = c,
          required: "",
          maxlength: "128",
          onInput: s[20] || (s[20] = c => n(C)("sources"))
        }, null, 40, mn), [
          [I, n(i).sources.value.items[y].username]
        ])]), e("label", bn, [s[51] || (s[51] = U("密码（留空保留）", -1)), w(e("input", {
          "onUpdate:modelValue": c => n(i).sources.value.items[y].password = c,
          type: "password",
          maxlength: "4096",
          autocomplete: "new-password",
          disabled: n(i).sources.value.items[y].clear_password,
          onInput: s[21] || (s[21] = c => n(C)("sources"))
        }, null, 40, cn), [
          [I, n(i).sources.value.items[y].password]
        ])]), e("label", fn, [s[52] || (s[52] = U("TLS CA 路径（可选）", -1)), w(e("input", {
          "onUpdate:modelValue": c => n(i).sources.value.items[y].ssl_ca = c,
          maxlength: "500",
          onInput: s[22] || (s[22] = c => n(C)("sources"))
        }, null, 40, yn), [
          [I, n(i).sources.value.items[y].ssl_ca]
        ])]), e("label", null, [s[53] || (s[53] = U("数据库", -1)), w(e("input", {
          "onUpdate:modelValue": c => n(i).sources.value.items[y].database = c,
          required: "",
          maxlength: "64",
          pattern: "[A-Za-z_][A-Za-z0-9_]{0,63}",
          onInput: s[23] || (s[23] = c => n(C)("sources"))
        }, null, 40, gn), [
          [I, n(i).sources.value.items[y].database]
        ])])]), e("label", $n, [w(e("input", {
          "onUpdate:modelValue": c => n(i).sources.value.items[y].clear_password = c,
          type: "checkbox",
          onChange: c => {
            n(i).sources.value.items[y].password = "", n(C)("sources")
          }
        }, null, 40, kn), [
          [oe, n(i).sources.value.items[y].clear_password]
        ]), s[54] || (s[54] = U("保存时清除已有密码", -1))]), s[55] || (s[55] = e("h4", null, "数据表映射", -1)), e("div", wn, [(d(!0), v(R, null, z(n(_)[y], (c, Q) => (d(), v("label", {
          key: Q
        }, [U($(c.label) + "（" + $(Q) + "）", 1), w(e("input", {
          "onUpdate:modelValue": se => n(i).sources.value.items[y].tables[Q] = se,
          required: "",
          maxlength: "64",
          pattern: "[A-Za-z_][A-Za-z0-9_]{0,63}",
          onInput: s[24] || (s[24] = se => n(C)("sources"))
        }, null, 40, hn), [
          [I, n(i).sources.value.items[y].tables[Q]]
        ])]))), 128))]), e("div", Un, [e("button", {
          type: "button",
          class: "button",
          onClick: c => n(u)("/sources/databases", l(y, n(i).sources.value.items[y]), `source-${y}`)
        }, "获取数据库", 8, Vn), e("button", {
          type: "button",
          class: "button",
          onClick: c => n(u)("/sources/test", l(y, n(i).sources.value.items[y]), `source-${y}`)
        }, "测试只读连接", 8, Cn), n(L)[`source-${y}`] ? (d(), v("span", _n, $(n(L)[`source-${y}`]), 1)) : q("", !0)])], 64)) : q("", !0)])), 64)), te(pe, {
          draft: n(i).sources,
          busy: n(h),
          section: "sources",
          label: "数据源",
          onReload: s[25] || (s[25] = a => n(S)("sources"))
        }, null, 8, ["draft", "busy"])], 32)) : q("", !0), (d(), v(R, null, z(["security", "tasks", "connector"], a => {
          var y, c, Q;
          return w(e("form", {
            key: a,
            onSubmit: re(se => n(P)(a), ["prevent"])
          }, [n(i)[a] ? (d(), v(R, {
            key: 0
          }, [e("div", Sn, [e("h2", null, $(n(ne)[a]), 1), e("span", qn, "运维 v" + $(n(i)[a].baseRevision), 1)]), te(wt, {
            published: n(W),
            security: a === "security" ? (y = n(i).security) == null ? void 0 : y.value : void 0,
            tasks: a === "tasks" ? (c = n(i).tasks) == null ? void 0 : c.value : void 0,
            connector: a === "connector" ? (Q = n(i).connector) == null ? void 0 : Q.value : void 0,
            onChange: se => n(C)(a)
          }, null, 8, ["published", "security", "tasks", "connector", "onChange"]), te(pe, {
            draft: n(i)[a],
            busy: n(h),
            section: a,
            label: n(ne)[a],
            onReload: se => n(S)(a)
          }, null, 8, ["draft", "busy", "section", "label", "onReload"])], 64)) : q("", !0)], 40, In), [
            [xe, n(p) === a && n(i)[a]]
          ])
        }), 64)), n(p) === "bootstrap" && n(B) && !n(B).available ? (d(), v("section", On, [s[57] || (s[57] = e("h2", null, "服务器配置", -1)), e("p", En, $(n(B).message), 1), e("button", {
          type: "button",
          class: "button",
          disabled: n(h),
          onClick: s[27] || (s[27] = (...a) => n(V) && n(V)(...a))
        }, "重新检查配置管理器", 8, Rn)])) : q("", !0), n(p) === "bootstrap" && n(i).bootstrap && ((x = n(B)) != null && x.available) ? (d(), v("form", {
          key: 6,
          onSubmit: s[30] || (s[30] = re(a => n(P)("bootstrap"), ["prevent"]))
        }, [e("div", xn, [s[58] || (s[58] = e("h2", null, "服务器配置", -1)), e("span", An, "服务器 v" + $(n(B).revision), 1)]), te(Mt, {
          value: n(i).bootstrap.value,
          state: n(B),
          busy: n(h),
          dirty: n(i).bootstrap.dirty,
          onChange: s[28] || (s[28] = a => n(C)("bootstrap")),
          onTest: n(g),
          onApply: n(J)
        }, null, 8, ["value", "state", "busy", "dirty", "onTest", "onApply"]), n(L).bootstrap ? (d(), v("p", Bn, $(n(L).bootstrap), 1)) : q("", !0), te(pe, {
          draft: n(i).bootstrap,
          busy: n(h) || n(B).status === "applying",
          section: "bootstrap",
          label: "待应用配置",
          onReload: s[29] || (s[29] = a => n(S)("bootstrap"))
        }, null, 8, ["draft", "busy"])], 32)) : q("", !0), n(p) === "history" && f.identity.permissions.includes("audit.view") ? (d(), fe(ps, {
          key: 7
        })) : q("", !0)], 64))])]))])
      }
    }
  }),
  Dn = qe(Mn, [
    ["__scopeId", "data-v-45f042fa"]
  ]);
export {
  Dn as
  default
};