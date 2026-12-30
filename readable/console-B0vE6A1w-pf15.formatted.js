import {
  d as Y,
  w as re,
  m as W,
  b as l,
  c as s,
  e as e,
  t as a,
  h as b,
  u as C,
  l as P,
  s as O,
  B as j,
  v as z,
  n as ne,
  F as q,
  i as J,
  q as Q,
  b8 as te,
  r as m,
  f as K,
  J as ae,
  _ as oe,
  a as ce,
  bc as ve,
  y as X,
  x as me
} from "./index-DbioWDwp-pf15.js";
import {
  d as I,
  h as se,
  s as pe,
  a as ye
} from "./skillLabels-BodClAdD-pf15.js";
const be = {
    class: "admin-toolbar"
  },
  fe = {
    class: "admin-badge"
  },
  _e = {
    key: 0,
    role: "status"
  },
  he = {
    key: 1,
    class: "admin-notice",
    role: "status"
  },
  ke = {
    key: 2,
    class: "admin-error",
    role: "alert"
  },
  $e = {
    key: 3,
    class: "admin-fields"
  },
  ge = {
    for: "hermes-provider"
  },
  we = ["disabled"],
  Ce = ["value"],
  Se = {
    for: "hermes-model"
  },
  Te = ["disabled"],
  Ue = {
    class: "wide",
    for: "hermes-base-url"
  },
  Ee = ["disabled", "required", "placeholder"],
  Pe = {
    class: "wide",
    for: "hermes-api-key"
  },
  Ae = ["disabled"],
  xe = ["role"],
  Ie = {
    key: 0
  },
  Ve = {
    key: 1,
    class: "wide",
    for: "hermes-model-choice"
  },
  Me = ["disabled"],
  Oe = ["value"],
  Ne = ["value"],
  qe = {
    class: "admin-actions hermes-model-actions"
  },
  Be = ["disabled"],
  Le = ["disabled"],
  ze = Y({
    __name: "HermesModelSettings",
    props: {
      identity: {}
    },
    emits: ["dirty", "busy"],
    setup(k, {
      emit: B
    }) {
      const A = k,
        S = B,
        d = te({
          provider: "",
          model: "",
          base_url: "",
          api_key: ""
        }),
        $ = m(!1),
        p = m(""),
        v = m(!0),
        w = m(!1),
        f = m(""),
        o = m(""),
        r = ["custom", "openai", "anthropic", "openrouter"],
        g = m(!1),
        h = m([]),
        _ = m(""),
        N = m(!1),
        V = m(""),
        T = K(() => A.identity.permissions.includes("showcase.view") || w.value || g.value);
      re(() => [d.provider, d.base_url, d.api_key], () => {
        h.value = [], _.value = "", V.value = ""
      });
      const M = K(() => d.provider === "custom" || d.provider.startsWith("custom:") || d.provider === "local");
      async function G() {
        try {
          const t = await se.settings(),
            n = !t.api_key_configured && t.provider === "auto",
            i = n ? "custom" : t.provider || (!t.api_key_configured && !t.base_url ? "custom" : "openai");
          p.value = r.includes(i) ? "" : i, Object.assign(d, {
            provider: i,
            model: n ? "" : t.model,
            base_url: n ? "" : t.base_url,
            api_key: ""
          }), $.value = t.api_key_configured
        } catch (t) {
          o.value = t instanceof Error ? t.message : "模型设置读取失败"
        } finally {
          v.value = !1
        }
      }
      async function x(t = !1) {
        w.value = !0, S("busy", !0), o.value = "", f.value = "";
        const n = {
          provider: d.provider.trim(),
          model: d.model.trim(),
          base_url: d.base_url.trim()
        };
        d.api_key && (n.api_key = d.api_key), t && (n.confirm_expensive_model = !0);
        try {
          const i = await se.saveSettings(A.identity.csrf_token, n);
          if ("confirm_required" in i) {
            window.confirm(I(i.confirm_message)) && await x(!0);
            return
          }
          $.value = i.api_key_configured, d.api_key = "", S("dirty", !1), f.value = "epoch 模型设置已保存。"
        } catch (i) {
          o.value = i instanceof ae || i instanceof Error ? i.message : "模型设置保存失败"
        } finally {
          w.value = !1, S("busy", !1)
        }
      }
      async function u() {
        g.value = !0, S("busy", !0), o.value = "", f.value = "", _.value = "", h.value = [];
        try {
          const t = await se.testSettings(A.identity.csrf_token, {
            provider: d.provider.trim(),
            model: d.model.trim(),
            base_url: d.base_url.trim(),
            api_key: d.api_key
          });
          h.value = t.models, _.value = t.message, N.value = t.ok, V.value = t.resolved_base_url
        } catch (t) {
          o.value = t instanceof Error ? t.message : "联调失败，请检查配置后重试"
        } finally {
          g.value = !1, S("busy", !1)
        }
      }
      return W(G), (t, n) => (l(), s("form", {
        class: "hermes-settings",
        onSubmit: n[5] || (n[5] = Q(i => x(), ["prevent"])),
        onInput: n[6] || (n[6] = i => S("dirty", !0)),
        onChange: n[7] || (n[7] = i => S("dirty", !0))
      }, [e("div", be, [n[8] || (n[8] = e("div", null, [e("h2", null, "AI 工作台"), e("p", null, "配置 epoch 使用的模型服务。保存后新建对话使用该配置。")], -1)), e("span", fe, a($.value ? "密钥已保存" : "密钥未配置"), 1)]), v.value ? (l(), s("p", _e, "正在读取 epoch 设置…")) : b("", !0), f.value ? (l(), s("p", he, a(f.value), 1)) : b("", !0), o.value ? (l(), s("p", ke, a(C(I)(o.value)), 1)) : b("", !0), v.value ? b("", !0) : (l(), s("div", $e, [e("label", ge, [n[13] || (n[13] = P("服务商", -1)), O(e("select", {
        id: "hermes-provider",
        "onUpdate:modelValue": n[0] || (n[0] = i => d.provider = i),
        disabled: T.value,
        required: ""
      }, [n[9] || (n[9] = e("option", {
        value: "custom"
      }, "自定义 / OpenAI 兼容", -1)), n[10] || (n[10] = e("option", {
        value: "openai"
      }, "OpenAI", -1)), n[11] || (n[11] = e("option", {
        value: "anthropic"
      }, "Anthropic", -1)), n[12] || (n[12] = e("option", {
        value: "openrouter"
      }, "OpenRouter", -1)), p.value ? (l(), s("option", {
        key: 0,
        value: p.value
      }, a(C(I)(p.value)), 9, Ce)) : b("", !0)], 8, we), [
        [j, d.provider]
      ])]), e("label", Se, [n[14] || (n[14] = P("模型", -1)), O(e("input", {
        id: "hermes-model",
        "onUpdate:modelValue": n[1] || (n[1] = i => d.model = i),
        disabled: T.value,
        required: "",
        autocomplete: "off",
        placeholder: "联调后选择，或手动填写模型 ID"
      }, null, 8, Te), [
        [z, d.model]
      ])]), e("label", Ue, [n[15] || (n[15] = P("API 地址", -1)), O(e("input", {
        id: "hermes-base-url",
        "onUpdate:modelValue": n[2] || (n[2] = i => d.base_url = i),
        disabled: T.value,
        required: M.value,
        type: "url",
        autocomplete: "url",
        placeholder: M.value ? "https://your-api.example.com/v1" : "留空使用服务商默认地址"
      }, null, 8, Ee), [
        [z, d.base_url]
      ])]), e("label", Pe, [n[16] || (n[16] = P("API Key（留空保留已有密钥）", -1)), O(e("input", {
        id: "hermes-api-key",
        "onUpdate:modelValue": n[3] || (n[3] = i => d.api_key = i),
        disabled: T.value,
        type: "password",
        autocomplete: "new-password",
        placeholder: "不会显示已保存的密钥"
      }, null, 8, Ae), [
        [z, d.api_key]
      ])]), _.value ? (l(), s("p", {
        key: 0,
        class: ne(["wide", N.value ? "admin-notice" : "admin-error"]),
        role: N.value ? "status" : "alert"
      }, [P(a(C(I)(_.value)), 1), V.value && V.value !== d.base_url.replace(/\/$/, "") ? (l(), s("span", Ie, [C(I)(V.value) === V.value ? (l(), s(q, {
        key: 0
      }, [P(" 实际 API 地址：" + a(V.value) + "，请更新地址后保存。", 1)], 64)) : (l(), s(q, {
        key: 1
      }, [P(" 请核对服务商提供的 API 地址后保存。")], 64))])) : b("", !0)], 10, xe)) : b("", !0), h.value.length ? (l(), s("label", Ve, [P("可用模型（" + a(h.value.length) + "）", 1), O(e("select", {
        id: "hermes-model-choice",
        "onUpdate:modelValue": n[4] || (n[4] = i => d.model = i),
        disabled: T.value
      }, [n[17] || (n[17] = e("option", {
        value: "",
        disabled: ""
      }, "请选择模型", -1)), d.model && !h.value.includes(d.model) ? (l(), s("option", {
        key: 0,
        value: d.model
      }, a(C(I)(d.model)) + "（当前填写）", 9, Oe)) : b("", !0), (l(!0), s(q, null, J(h.value, i => (l(), s("option", {
        key: i,
        value: i
      }, a(C(I)(i)), 9, Ne))), 128))], 8, Me), [
        [j, d.model]
      ])])) : b("", !0)])), v.value ? b("", !0) : (l(), s(q, {
        key: 4
      }, [e("div", qe, [e("button", {
        class: "button",
        "data-test-model": "",
        type: "button",
        disabled: T.value || M.value && !d.base_url.trim(),
        onClick: u
      }, a(g.value ? "正在联调…" : "联调测试 / 读取模型"), 9, Be), e("button", {
        class: "button primary",
        type: "submit",
        disabled: T.value
      }, a(w.value ? "正在保存…" : "保存 epoch 设置"), 9, Le)]), n[18] || (n[18] = e("p", {
        class: "hermes-settings-help"
      }, "联调使用当前填写的配置验证连接，并发起极小请求检查接口；选择模型后再保存设置。", -1))], 64))], 32))
    }
  }),
  zs = oe(ze, [
    ["__scopeId", "data-v-6fa1ba40"]
  ]);
async function L(k, B, A, S) {
  return (await ce(`/business-ai/api/${ve()?"showcase-chat":"hermes"}/manage${k}`, {
    ...A ? {
      method: A,
      headers: {
        "X-CSRF-Token": B ?? ""
      }
    } : {},
    ...S === void 0 ? {} : {
      json: S
    }
  })).json()
}
const Ge = {
    class: "admin-toolbar"
  },
  Re = ["disabled"],
  He = {
    key: 0,
    class: "admin-notice",
    role: "status"
  },
  De = {
    key: 1,
    class: "admin-error",
    role: "alert"
  },
  Fe = ["disabled"],
  Je = {
    key: 2,
    role: "status"
  },
  Ze = ["disabled"],
  Ke = {
    class: "admin-fields"
  },
  Ye = {
    key: 0,
    class: "wide",
    for: "skill-name"
  },
  We = ["value"],
  Xe = {
    key: 1,
    class: "wide",
    for: "skill-name"
  },
  Qe = {
    class: "wide",
    for: "skill-content"
  },
  je = {
    class: "admin-actions"
  },
  et = {
    class: "button primary",
    type: "submit"
  },
  tt = {
    key: 4
  },
  lt = {
    class: "hermes-resources"
  },
  st = ["title"],
  nt = {
    class: "admin-badge"
  },
  at = {
    key: 0
  },
  ot = {
    class: "hermes-resource-actions"
  },
  ut = ["disabled", "onClick"],
  it = ["disabled", "onClick"],
  Gs = Y({
    __name: "HermesSkills",
    props: {
      identity: {}
    },
    emits: ["dirty", "busy"],
    setup(k, {
      emit: B
    }) {
      const A = k,
        S = B,
        d = m([]),
        $ = m(!0),
        p = m(!1),
        v = m(!1),
        w = m(!1),
        f = m(!1),
        o = m(""),
        r = m(""),
        g = te({
          name: "",
          content: ""
        });

      function h() {
        f.value = !0, S("dirty", !0)
      }

      function _(u) {
        p.value = u, S("busy", u)
      }
      async function N() {
        $.value = !0, o.value = "";
        try {
          d.value = (await L("/skills")).items
        } catch (u) {
          o.value = u instanceof Error ? u.message : "技能读取失败"
        } finally {
          $.value = !1
        }
      }
      async function V(u) {
        var t;
        o.value = "", _(!0);
        try {
          const n = u ? (await L(`/skills/content?name=${encodeURIComponent(u.name)}`)).content : "";
          Object.assign(g, {
            name: (u == null ? void 0 : u.name) ?? "",
            content: n
          }), w.value = !!u, v.value = !0, await X(), (t = document.getElementById(u ? "skill-content" : "skill-name")) == null || t.focus()
        } catch (n) {
          o.value = n instanceof Error ? n.message : "技能读取失败"
        } finally {
          _(!1)
        }
      }

      function T() {
        v.value = !1, Object.assign(g, {
          name: "",
          content: ""
        }), f.value = !1, S("dirty", !1), X(() => {
          var u;
          return (u = document.querySelector("[data-add-skill]")) == null ? void 0 : u.focus()
        })
      }

      function M() {
        (!f.value || window.confirm("放弃未保存的技能内容？")) && T()
      }
      async function G() {
        _(!0), o.value = "", r.value = "";
        try {
          await L(w.value ? "/skills/content" : "/skills", A.identity.csrf_token, w.value ? "PUT" : "POST", {
            name: g.name.trim(),
            content: g.content
          }), T(), r.value = "技能已保存，请新建对话使用。", await N()
        } catch (u) {
          o.value = u instanceof Error ? u.message : "技能保存失败"
        } finally {
          _(!1)
        }
      }
      async function x(u) {
        _(!0), o.value = "";
        try {
          await L("/skills/enabled", A.identity.csrf_token, "PUT", {
            name: u.name,
            enabled: !u.enabled
          }), await N()
        } catch (t) {
          o.value = t instanceof Error ? t.message : "技能状态修改失败"
        } finally {
          _(!1)
        }
      }
      return W(N), (u, t) => (l(), s(q, null, [e("div", Ge, [t[3] || (t[3] = e("div", null, [e("h2", null, "已安装的技能"), e("p", null, "启用后可以在对话中选择并使用。")], -1)), e("button", {
        class: "button",
        type: "button",
        "data-add-skill": "",
        disabled: k.identity.permissions.includes("showcase.view") || $.value || p.value || v.value,
        onClick: t[0] || (t[0] = n => V())
      }, "添加技能", 8, Re)]), r.value ? (l(), s("p", He, a(r.value), 1)) : b("", !0), o.value ? (l(), s("p", De, [P(a(C(I)(o.value)) + " ", 1), e("button", {
        class: "button",
        type: "button",
        disabled: p.value || v.value,
        onClick: N
      }, "重新读取", 8, Fe)])) : b("", !0), $.value ? (l(), s("p", Je, "正在读取技能…")) : b("", !0), v.value ? (l(), s("form", {
        key: 3,
        class: "hermes-editor",
        "data-skill-form": "",
        onSubmit: Q(G, ["prevent"]),
        onInput: h
      }, [e("fieldset", {
        disabled: p.value
      }, [e("legend", null, a(w.value ? "编辑技能" : "添加技能"), 1), e("div", Ke, [w.value ? (l(), s("label", Ye, [t[4] || (t[4] = P("技能标识", -1)), e("input", {
        id: "skill-name",
        value: C(I)(g.name),
        readonly: ""
      }, null, 8, We)])) : (l(), s("label", Xe, [t[5] || (t[5] = P("技能标识", -1)), O(e("input", {
        id: "skill-name",
        "onUpdate:modelValue": t[1] || (t[1] = n => g.name = n),
        required: "",
        maxlength: "64",
        pattern: "[a-z0-9][a-z0-9_.\\-]*",
        placeholder: "my-skill",
        autocomplete: "off"
      }, null, 512), [
        [z, g.name]
      ]), t[6] || (t[6] = e("small", null, "供 epoch 调用，最多 64 个字符，使用小写英文字母、数字、点、下划线或短横线。技能描述和正文支持中文。", -1))])), e("label", Qe, [t[7] || (t[7] = P("SKILL.md 内容", -1)), O(e("textarea", {
        id: "skill-content",
        "onUpdate:modelValue": t[2] || (t[2] = n => g.content = n),
        required: "",
        maxlength: "60000",
        rows: "16",
        spellcheck: "false",
        placeholder: "包含 name、description 的 YAML frontmatter 和技能指令"
      }, null, 512), [
        [z, g.content]
      ])]), t[8] || (t[8] = e("div", {
        class: "wide"
      }, [e("p", null, "内容必须包含 YAML 配置头和技能指令正文。新建时 description 最多 60 个字符，详细说明写在正文中。"), e("pre", null, `---
name: my-skill
description: 简要说明何时使用此技能。
---
在这里填写技能的具体操作步骤。`)], -1))]), e("div", je, [e("button", et, a(p.value ? "正在保存…" : "保存技能"), 1), e("button", {
        class: "button",
        type: "button",
        onClick: M
      }, "取消")])], 8, Ze)], 32)) : b("", !0), !$.value && !o.value && !d.value.length ? (l(), s("p", tt, "暂无已安装的技能。")) : b("", !0), e("ul", lt, [(l(!0), s(q, null, J(d.value, n => (l(), s("li", {
        key: n.name
      }, [e("div", null, [e("h3", {
        title: C(pe)(n.name)
      }, [P(a(C(ye)(n.name)) + " ", 1), e("span", nt, a(n.enabled ? "已启用" : "已停用"), 1)], 8, st), e("p", null, a(C(I)(n.description || "暂无描述")), 1), n.provenance ? (l(), s("small", at, "来源：" + a(C(I)(n.provenance)), 1)) : b("", !0)]), e("div", ot, [e("button", {
        class: "button",
        type: "button",
        "data-edit-skill": "",
        disabled: k.identity.permissions.includes("showcase.view") || p.value || v.value,
        onClick: i => V(n)
      }, "编辑", 8, ut), e("button", {
        class: "button",
        type: "button",
        "data-toggle-skill": "",
        disabled: k.identity.permissions.includes("showcase.view") || p.value || v.value,
        onClick: i => x(n)
      }, a(n.enabled ? "停用" : "启用"), 9, it)])]))), 128))])], 64))
    }
  }),
  dt = {
    class: "admin-toolbar"
  },
  rt = ["disabled"],
  ct = {
    key: 0,
    class: "admin-notice",
    role: "status"
  },
  vt = {
    key: 1,
    class: "admin-error",
    role: "alert"
  },
  mt = ["disabled"],
  pt = {
    key: 2,
    role: "status"
  },
  yt = ["disabled"],
  bt = {
    class: "admin-fields"
  },
  ft = {
    for: "mcp-name"
  },
  _t = {
    for: "mcp-transport"
  },
  ht = {
    class: "wide",
    for: "mcp-url"
  },
  kt = {
    for: "mcp-auth"
  },
  $t = {
    key: 0,
    for: "mcp-token"
  },
  gt = {
    class: "wide",
    for: "mcp-command"
  },
  wt = {
    class: "wide",
    for: "mcp-args"
  },
  Ct = {
    key: 0,
    class: "hermes-env"
  },
  St = ["for"],
  Tt = ["id", "onUpdate:modelValue"],
  Ut = ["for"],
  Et = ["id", "onUpdate:modelValue"],
  Pt = ["aria-label", "onClick"],
  At = ["disabled"],
  xt = {
    class: "admin-actions"
  },
  It = {
    class: "button primary",
    type: "submit"
  },
  Vt = {
    key: 4
  },
  Mt = {
    class: "hermes-resources"
  },
  Ot = {
    class: "admin-badge"
  },
  Nt = {
    key: 0
  },
  qt = {
    key: 0
  },
  Bt = {
    key: 1
  },
  Lt = {
    class: "hermes-resource-actions"
  },
  zt = ["disabled", "onClick"],
  Gt = ["disabled", "onClick"],
  Rt = ["disabled", "onClick"],
  Rs = Y({
    __name: "HermesMCP",
    props: {
      identity: {}
    },
    emits: ["dirty", "busy"],
    setup(k, {
      emit: B
    }) {
      const A = k,
        S = B,
        d = m([]),
        $ = m(!0),
        p = m(!1),
        v = m(!1),
        w = m(!1),
        f = m(""),
        o = m(""),
        r = te({
          name: "",
          transport: "http",
          url: "",
          auth: "none",
          token: "",
          command: "",
          args: "[]",
          env: []
        });

      function g() {
        w.value = !0, S("dirty", !0)
      }

      function h(x) {
        p.value = x, S("busy", x)
      }
      async function _() {
        $.value = !0, f.value = "";
        try {
          d.value = (await L("/mcp")).items
        } catch (x) {
          f.value = x instanceof Error ? x.message : "MCP 读取失败"
        } finally {
          $.value = !1
        }
      }
      async function N() {
        var x;
        v.value = !0, f.value = "", await X(), (x = document.getElementById("mcp-name")) == null || x.focus()
      }

      function V() {
        Object.assign(r, {
          name: "",
          transport: "http",
          url: "",
          auth: "none",
          token: "",
          command: "",
          args: "[]",
          env: []
        }), v.value = !1, w.value = !1, S("dirty", !1), X(() => {
          var x;
          return (x = document.querySelector("[data-add-mcp]")) == null ? void 0 : x.focus()
        })
      }

      function T() {
        (!w.value || window.confirm("放弃未保存的 MCP 配置？")) && V()
      }
      async function M() {
        f.value = "", o.value = "";
        const x = {
          name: r.name.trim()
        };
        if (r.transport === "http") Object.assign(x, {
          url: r.url.trim(),
          auth: r.auth
        }), r.auth === "header" && (x.bearer_token = r.token);
        else {
          let u;
          try {
            u = JSON.parse(r.args)
          } catch {
            f.value = '参数必须是 JSON 字符串数组，例如 ["server.js"]。';
            return
          }
          if (!Array.isArray(u) || u.some(n => typeof n != "string")) {
            f.value = "参数必须是 JSON 字符串数组。";
            return
          }
          const t = Object.create(null);
          for (const n of r.env) {
            if (!/^[A-Za-z_][A-Za-z0-9_]{0,99}$/.test(n.key) || Object.hasOwn(t, n.key)) {
              f.value = "环境变量名称无效或重复。";
              return
            }
            t[n.key] = n.value
          }
          Object.assign(x, {
            command: r.command.trim(),
            args: u,
            env: t,
            auth: "none"
          })
        }
        h(!0);
        try {
          await L("/mcp", A.identity.csrf_token, "POST", x), V(), o.value = "MCP 已添加，请测试连接后新建对话使用。", await _()
        } catch (u) {
          f.value = u instanceof Error ? u.message : "MCP 保存失败"
        } finally {
          h(!1)
        }
      }
      async function G(x, u) {
        if (u === "delete" && !window.confirm(`删除 MCP「${I(x.name)}」？`)) return;
        h(!0), f.value = "", o.value = "";
        const t = `/mcp/${encodeURIComponent(x.name)}`;
        try {
          if (u === "test") {
            const n = await L(`${t}/test`, A.identity.csrf_token, "POST"),
              i = `${x.name}：${n.message}${n.tools.length?` · ${n.tools.map(c=>c.name).join("、")}`:""}`;
            n.ok ? o.value = i : f.value = i
          } else await L(u === "toggle" ? `${t}/enabled` : t, A.identity.csrf_token, u === "toggle" ? "PUT" : "DELETE", u === "toggle" ? {
            enabled: !x.enabled
          } : void 0), o.value = u === "delete" ? "MCP 已删除。" : "MCP 状态已更新，请新建对话使用。", await _()
        } catch (n) {
          f.value = n instanceof Error ? n.message : "MCP 操作失败"
        } finally {
          h(!1)
        }
      }
      return W(_), (x, u) => (l(), s(q, null, [e("div", dt, [u[8] || (u[8] = e("div", null, [e("h2", null, "MCP"), e("p", null, "连接外部工具服务。凭据只写入，不显示已保存的值。")], -1)), e("button", {
        class: "button",
        type: "button",
        "data-add-mcp": "",
        disabled: k.identity.permissions.includes("showcase.view") || $.value || p.value || v.value,
        onClick: N
      }, "添加 MCP", 8, rt)]), o.value ? (l(), s("p", ct, a(C(I)(o.value)), 1)) : b("", !0), f.value ? (l(), s("p", vt, [P(a(C(I)(f.value)) + " ", 1), v.value ? b("", !0) : (l(), s("button", {
        key: 0,
        class: "button",
        type: "button",
        disabled: p.value,
        onClick: _
      }, "重新读取", 8, mt))])) : b("", !0), $.value ? (l(), s("p", pt, "正在读取 MCP…")) : b("", !0), v.value ? (l(), s("form", {
        key: 3,
        class: "hermes-editor",
        "data-mcp-form": "",
        onSubmit: Q(M, ["prevent"]),
        onInput: g,
        onChange: g
      }, [e("fieldset", {
        disabled: p.value
      }, [u[21] || (u[21] = e("legend", null, "添加 MCP", -1)), e("div", bt, [e("label", ft, [u[9] || (u[9] = P("服务名称", -1)), O(e("input", {
        id: "mcp-name",
        "onUpdate:modelValue": u[0] || (u[0] = t => r.name = t),
        required: "",
        maxlength: "100",
        pattern: "[A-Za-z0-9][A-Za-z0-9_.\\-]*",
        placeholder: "my-server",
        autocomplete: "off"
      }, null, 512), [
        [z, r.name]
      ])]), e("label", _t, [u[11] || (u[11] = P("连接方式", -1)), O(e("select", {
        id: "mcp-transport",
        "onUpdate:modelValue": u[1] || (u[1] = t => r.transport = t)
      }, [...u[10] || (u[10] = [e("option", {
        value: "http"
      }, "HTTP / SSE", -1), e("option", {
        value: "stdio"
      }, "本地进程（stdio）", -1)])], 512), [
        [j, r.transport]
      ])]), r.transport === "http" ? (l(), s(q, {
        key: 0
      }, [e("label", ht, [u[12] || (u[12] = P("服务地址", -1)), O(e("input", {
        id: "mcp-url",
        "onUpdate:modelValue": u[2] || (u[2] = t => r.url = t),
        required: "",
        type: "url",
        maxlength: "2000",
        placeholder: "https://example.com/mcp",
        autocomplete: "off"
      }, null, 512), [
        [z, r.url]
      ])]), e("label", kt, [u[14] || (u[14] = P("认证方式", -1)), O(e("select", {
        id: "mcp-auth",
        "onUpdate:modelValue": u[3] || (u[3] = t => r.auth = t)
      }, [...u[13] || (u[13] = [e("option", {
        value: "none"
      }, "无认证", -1), e("option", {
        value: "header"
      }, "Bearer Token", -1)])], 512), [
        [j, r.auth]
      ])]), r.auth === "header" ? (l(), s("label", $t, [u[15] || (u[15] = P("Bearer Token", -1)), O(e("input", {
        id: "mcp-token",
        "onUpdate:modelValue": u[4] || (u[4] = t => r.token = t),
        type: "password",
        required: "",
        maxlength: "8000",
        autocomplete: "new-password"
      }, null, 512), [
        [z, r.token]
      ])])) : b("", !0)], 64)) : (l(), s(q, {
        key: 1
      }, [e("label", gt, [u[16] || (u[16] = P("启动命令", -1)), O(e("input", {
        id: "mcp-command",
        "onUpdate:modelValue": u[5] || (u[5] = t => r.command = t),
        required: "",
        maxlength: "500",
        placeholder: "服务器上已安装的可执行程序",
        autocomplete: "off"
      }, null, 512), [
        [z, r.command]
      ])]), e("label", wt, [u[17] || (u[17] = P("参数（JSON 字符串数组）", -1)), O(e("textarea", {
        id: "mcp-args",
        "onUpdate:modelValue": u[6] || (u[6] = t => r.args = t),
        required: "",
        rows: "3",
        spellcheck: "false",
        maxlength: "60000"
      }, null, 512), [
        [z, r.args]
      ])])], 64))]), r.transport === "stdio" ? (l(), s("div", Ct, [u[20] || (u[20] = e("p", {
        class: "hermes-settings-help"
      }, "进程在 epoch 服务器运行。环境变量值以密码形式输入。", -1)), (l(!0), s(q, null, J(r.env, (t, n) => (l(), s("div", {
        key: n,
        class: "hermes-env-row"
      }, [e("label", {
        for: `mcp-env-key-${n}`
      }, [u[18] || (u[18] = P("变量名称", -1)), O(e("input", {
        id: `mcp-env-key-${n}`,
        "onUpdate:modelValue": i => t.key = i,
        required: "",
        maxlength: "100",
        autocomplete: "off"
      }, null, 8, Tt), [
        [z, t.key]
      ])], 8, St), e("label", {
        for: `mcp-env-value-${n}`
      }, [u[19] || (u[19] = P("变量值", -1)), O(e("input", {
        id: `mcp-env-value-${n}`,
        "onUpdate:modelValue": i => t.value = i,
        type: "password",
        maxlength: "4000",
        autocomplete: "new-password"
      }, null, 8, Et), [
        [z, t.value]
      ])], 8, Ut), e("button", {
        class: "button",
        type: "button",
        "aria-label": `移除环境变量 ${n+1}`,
        onClick: i => {
          r.env.splice(n, 1), g()
        }
      }, "移除", 8, Pt)]))), 128)), e("button", {
        class: "button",
        type: "button",
        disabled: r.env.length >= 30,
        onClick: u[7] || (u[7] = t => {
          r.env.push({
            key: "",
            value: ""
          }), g()
        })
      }, "添加环境变量", 8, At)])) : b("", !0), e("div", xt, [e("button", It, a(p.value ? "正在保存…" : "保存 MCP"), 1), e("button", {
        class: "button",
        type: "button",
        onClick: T
      }, "取消")])], 8, yt)], 32)) : b("", !0), !$.value && !f.value && !d.value.length ? (l(), s("p", Vt, a(k.identity.permissions.includes("showcase.view") ? "当前尚未配置 MCP 服务。" : "暂无 MCP 服务。"), 1)) : b("", !0), e("ul", Mt, [(l(!0), s(q, null, J(d.value, t => (l(), s("li", {
        key: t.name
      }, [e("div", null, [e("h3", null, [P(a(C(I)(t.name)) + " ", 1), e("span", Ot, a(t.enabled ? "已启用" : "已停用"), 1)]), e("p", null, [P(a(C(I)(t.transport)) + " ", 1), k.identity.permissions.includes("showcase.view") ? b("", !0) : (l(), s("span", Nt, "· " + a(t.auth === "header" ? "Bearer Token" : t.auth === "oauth" ? "OAuth" : "无认证"), 1))]), t.plugin ? (l(), s("small", qt, "插件提供：" + a(C(I)(t.plugin)) + "（只读）", 1)) : t.env_keys.length ? (l(), s("small", Bt, "环境变量：" + a(t.env_keys.map(C(I)).join("、")), 1)) : b("", !0)]), e("div", Lt, [e("button", {
        class: "button",
        type: "button",
        "data-test-mcp": "",
        disabled: k.identity.permissions.includes("showcase.view") || p.value || v.value,
        onClick: n => G(t, "test")
      }, "测试连接", 8, zt), e("button", {
        class: "button",
        type: "button",
        "data-toggle-mcp": "",
        disabled: k.identity.permissions.includes("showcase.view") || p.value || v.value || !!t.plugin,
        onClick: n => G(t, "toggle")
      }, a(t.enabled ? "停用" : "启用"), 9, Gt), e("button", {
        class: "button",
        type: "button",
        "data-delete-mcp": "",
        disabled: k.identity.permissions.includes("showcase.view") || p.value || v.value || !!t.plugin,
        onClick: n => G(t, "delete")
      }, "删除", 8, Rt)])]))), 128))])], 64))
    }
  }),
  Ht = {
    class: "admin-toolbar"
  },
  Dt = ["disabled"],
  Ft = {
    key: 0,
    role: "status"
  },
  Jt = {
    key: 1,
    class: "admin-error",
    role: "alert"
  },
  Zt = {
    key: 2,
    class: "admin-notice",
    role: "status"
  },
  Kt = {
    key: 0,
    class: "hermes-settings-help"
  },
  Yt = {
    class: "hermes-instructions",
    for: "hermes-agents-content"
  },
  Wt = ["disabled"],
  Xt = {
    class: "admin-actions"
  },
  Qt = ["disabled"],
  jt = {
    key: 0,
    class: "hermes-settings-help"
  },
  Hs = Y({
    __name: "HermesAgents",
    props: {
      identity: {}
    },
    emits: ["dirty", "busy"],
    setup(k, {
      emit: B
    }) {
      const A = k,
        S = B,
        d = m(""),
        $ = m(""),
        p = m("missing"),
        v = m(!1),
        w = m(!1),
        f = m(!1),
        o = m(""),
        r = m(""),
        g = K(() => d.value !== $.value);

      function h(T) {
        f.value = T, S("busy", T)
      }

      function _(T) {
        d.value = $.value = T.content, p.value = T.revision, v.value = T.exists, w.value = !0, S("dirty", !1)
      }
      async function N() {
        if (!(g.value && !window.confirm("重新读取会丢弃未保存的 AGENTS.md 内容，是否继续？"))) {
          h(!0), o.value = "", r.value = "";
          try {
            _(await L("/agents"))
          } catch (T) {
            o.value = T instanceof Error ? T.message : "AGENTS.md 读取失败"
          } finally {
            h(!1)
          }
        }
      }
      async function V() {
        h(!0), o.value = "", r.value = "";
        try {
          _(await L("/agents", A.identity.csrf_token, "PUT", {
            content: d.value,
            revision: p.value
          })), r.value = "AGENTS.md 已保存，请新建对话使用。"
        } catch (T) {
          o.value = T instanceof Error ? T.message : "AGENTS.md 保存失败"
        } finally {
          h(!1)
        }
      }
      return W(N), (T, M) => (l(), s(q, null, [e("div", Ht, [M[2] || (M[2] = e("div", null, [e("h2", null, "AGENTS.md"), e("p", null, "设置 epoch 在工作台中使用的工作指令。")], -1)), e("button", {
        class: "button",
        type: "button",
        "data-reload-agents": "",
        disabled: f.value,
        onClick: N
      }, "重新读取", 8, Dt)]), M[4] || (M[4] = e("p", {
        class: "hermes-settings-help"
      }, "只编辑工作台的 AGENTS.md。请新建对话验证指令效果；指令文件不能代替账号权限和执行隔离。", -1)), f.value ? (l(), s("p", Ft, "正在处理 AGENTS.md…")) : b("", !0), o.value ? (l(), s("p", Jt, a(C(I)(o.value)), 1)) : b("", !0), r.value ? (l(), s("p", Zt, a(r.value), 1)) : b("", !0), w.value ? (l(), s("form", {
        key: 3,
        "data-agents-form": "",
        onSubmit: Q(V, ["prevent"])
      }, [v.value ? b("", !0) : (l(), s("p", Kt, a(k.identity.permissions.includes("showcase.view") ? "共享指令文件：暂无权限。" : "尚未创建 AGENTS.md，保存后创建。"), 1)), e("label", Yt, [M[3] || (M[3] = P("指令内容", -1)), O(e("textarea", {
        id: "hermes-agents-content",
        "onUpdate:modelValue": M[0] || (M[0] = G => d.value = G),
        rows: "22",
        maxlength: "60000",
        spellcheck: "false",
        disabled: k.identity.permissions.includes("showcase.view") || f.value,
        onInput: M[1] || (M[1] = G => S("dirty", d.value !== $.value))
      }, null, 40, Wt), [
        [z, d.value]
      ])]), e("div", Xt, [e("button", {
        class: "button primary",
        type: "submit",
        disabled: k.identity.permissions.includes("showcase.view") || f.value || !g.value && v.value
      }, a(f.value ? "正在保存…" : "保存 AGENTS.md"), 9, Qt), g.value ? (l(), s("span", jt, "有未保存的内容")) : b("", !0)])], 32)) : b("", !0)], 64))
    }
  });

function F(k, B) {
  if (k instanceof ae) {
    if (k.status === 409) return "内容已被其他人修改。草稿已保留，请复制后重新读取最新版本。";
    if (k.status === 401) return "登录已过期，请重新登录。";
    if (k.status === 403) return "没有管理此共享环境的权限。";
    if (k.status === 422 || k.status === 400) return "输入未通过验证，请检查名称、内容和计划格式后重试。"
  }
  return B
}

function ee(k) {
  if (!k) return "暂无";
  const B = new Date(typeof k == "number" && k < 1e12 ? k * 1e3 : k);
  return Number.isNaN(B.getTime()) ? "暂无" : B.toLocaleString("zh-CN", {
    hour12: !1
  })
}
const el = {
    class: "admin-toolbar"
  },
  tl = ["disabled"],
  ll = {
    key: 0,
    class: "admin-error",
    role: "alert"
  },
  sl = {
    key: 1,
    class: "admin-notice",
    role: "status"
  },
  nl = {
    key: 2,
    role: "status"
  },
  al = {
    key: 3,
    class: "console-empty"
  },
  ol = {
    class: "hermes-resources"
  },
  ul = {
    class: "admin-badge"
  },
  il = {
    key: 0
  },
  dl = ["aria-label", "disabled", "onClick"],
  Ds = Y({
    __name: "ConsoleToolsets",
    props: {
      identity: {}
    },
    emits: ["busy", "dirty"],
    setup(k, {
      emit: B
    }) {
      const A = k,
        S = B,
        d = m([]),
        $ = m(!0),
        p = m(!1),
        v = m(""),
        w = m("");
      async function f() {
        $.value = !0, v.value = "";
        try {
          d.value = (await L("/toolsets")).items
        } catch (r) {
          v.value = F(r, "工具能力读取失败，请重试。")
        } finally {
          $.value = !1
        }
      }
      async function o(r) {
        p.value = !0, S("busy", !0), v.value = "", w.value = "";
        try {
          await L(`/toolsets/${encodeURIComponent(r.name)}`, A.identity.csrf_token, "PUT", {
            enabled: !r.enabled
          }), w.value = "工具能力已更新，请新建对话使用。", await f()
        } catch (g) {
          v.value = F(g, "工具状态更新失败，请重试。")
        } finally {
          p.value = !1, S("busy", !1)
        }
      }
      return W(f), (r, g) => (l(), s(q, null, [e("div", el, [g[0] || (g[0] = e("div", null, [e("h2", null, "工具能力"), e("p", null, "按用途启用工具集。外部服务还需单独配置。")], -1)), e("button", {
        type: "button",
        class: "button",
        disabled: p.value || $.value,
        onClick: f
      }, "刷新", 8, tl)]), v.value ? (l(), s("p", ll, a(v.value), 1)) : b("", !0), w.value ? (l(), s("p", sl, a(w.value), 1)) : b("", !0), $.value ? (l(), s("p", nl, "正在读取工具能力…")) : d.value.length ? b("", !0) : (l(), s("p", al, "尚无可管理的工具集。")), e("ul", ol, [(l(!0), s(q, null, J(d.value, h => (l(), s("li", {
        key: h.name
      }, [e("div", null, [e("h3", null, [P(a(C(I)(h.label || h.name)) + " ", 1), e("span", ul, a(h.enabled ? "已启用" : "已停用"), 1)]), e("p", null, a(C(I)(h.description || "工作台内置工具集。")), 1), e("p", null, "目标平台：" + a(C(I)(h.platform_label || h.platform)) + " · " + a(h.configured ? "已配置" : "尚未配置"), 1), h.tools.length ? (l(), s("details", il, [e("summary", null, "包含 " + a(h.tools.length) + " 项工具", 1), e("p", null, a(h.tools.map(C(I)).join("、")), 1)])) : b("", !0)]), e("button", {
        type: "button",
        class: "button",
        "aria-label": `${h.enabled?"停用":"启用"} ${C(I)(h.label||h.name)}`,
        disabled: k.identity.permissions.includes("showcase.view") || p.value || $.value,
        onClick: _ => o(h)
      }, a(h.enabled ? "停用" : "启用"), 9, dl)]))), 128))])], 64))
    }
  }),
  rl = {
    class: "memory-space",
    "aria-labelledby": "memory-title"
  },
  cl = {
    class: "memory-heading"
  },
  vl = ["disabled"],
  ml = {
    class: "memory-status"
  },
  pl = {
    key: 0
  },
  yl = {
    key: 0,
    class: "memory-scope"
  },
  bl = {
    key: 1,
    class: "memory-scope"
  },
  fl = {
    class: "memory-tabs",
    role: "group",
    "aria-label": "记忆分类"
  },
  _l = ["aria-pressed", "disabled"],
  hl = ["aria-pressed", "disabled"],
  kl = {
    class: "memory-list-heading"
  },
  $l = {
    key: 0
  },
  gl = {
    key: 2,
    class: "admin-error",
    role: "alert"
  },
  wl = {
    key: 3,
    class: "admin-notice",
    role: "status"
  },
  Cl = {
    key: 4,
    role: "status"
  },
  Sl = {
    key: 0,
    class: "memory-empty"
  },
  Tl = {
    class: "memory-list"
  },
  Ul = {
    class: "memory-number"
  },
  El = {
    class: "memory-card-actions"
  },
  Pl = ["disabled", "aria-label", "onClick"],
  Al = ["disabled", "aria-label", "onClick"],
  xl = {
    key: 0,
    class: "memory-confirm",
    role: "group",
    "aria-label": "确认忘记记忆"
  },
  Il = ["disabled"],
  Vl = ["disabled", "onClick"],
  Ml = {
    for: "console-memory-content"
  },
  Ol = ["disabled"],
  Nl = {
    class: "admin-actions"
  },
  ql = ["disabled"],
  Bl = ["disabled"],
  Ll = ["disabled"],
  zl = Y({
    __name: "ConsoleMemory",
    props: {
      identity: {}
    },
    emits: ["dirty", "busy"],
    setup(k, {
      emit: B
    }) {
      const A = k,
        S = B,
        d = m(),
        $ = m(),
        p = m("user"),
        v = m(""),
        w = m(null),
        f = m(null),
        o = m(!1),
        r = m(!1),
        g = m(""),
        h = m(""),
        _ = K(() => {
          var E;
          return (((E = $.value) == null ? void 0 : E.content) ?? "").split(`
§
`).map(U => U.trim()).filter(Boolean)
        }),
        N = K(() => {
          var E, U, H, R;
          return p.value === "user" ? (U = (E = d.value) == null ? void 0 : E.builtin) == null ? void 0 : U.user_char_limit : (R = (H = d.value) == null ? void 0 : H.builtin) == null ? void 0 : R.memory_char_limit
        }),
        V = K(() => {
          var E, U, H, R;
          return p.value === "user" ? (U = (E = d.value) == null ? void 0 : E.builtin) == null ? void 0 : U.user_profile_enabled : (R = (H = d.value) == null ? void 0 : H.builtin) == null ? void 0 : R.memory_enabled
        }),
        T = E => [...E].length,
        M = K(() => {
          var E;
          return T(((E = $.value) == null ? void 0 : E.content) ?? "")
        }),
        G = K(() => w.value !== null && v.value !== (w.value < 0 ? "" : _.value[w.value]));

      function x() {
        S("dirty", G.value)
      }

      function u() {
        w.value = null, f.value = null, v.value = "", S("dirty", !1)
      }

      function t() {
        return !G.value || window.confirm("放弃尚未保存的记忆修改？")
      }
      async function n() {
        if (!(o.value || r.value || !t())) {
          r.value = !0, S("busy", !0), g.value = "", h.value = "";
          try {
            const E = await L(`/memory/documents/${p.value}`);
            $.value = E, u()
          } catch (E) {
            g.value = F(E, "记忆读取失败，请重试。")
          } finally {
            r.value = !1, S("busy", !1)
          }
        }
      }
      async function i(E) {
        E === p.value || o.value || r.value || !t() || (u(), p.value = E, $.value = void 0, await n())
      }
      async function c(E) {
        var U;
        t() && (w.value = E, f.value = null, v.value = E < 0 ? "" : _.value[E] ?? "", g.value = "", h.value = "", x(), await X(), (U = window.document.getElementById("console-memory-content")) == null || U.focus())
      }

      function y() {
        !o.value && t() && u()
      }
      async function D(E) {
        if (!$.value || o.value || r.value) return !1;
        if (N.value && T(E) > N.value) return g.value = `这类记忆最多 ${N.value} 字，请精简后保存。`, !1;
        o.value = !0, S("busy", !0), g.value = "", h.value = "";
        try {
          return $.value = await L(`/memory/documents/${p.value}`, A.identity.csrf_token, "PUT", {
            content: E,
            revision: $.value.revision
          }), u(), h.value = "已保存。新对话会自动读取这份记忆。", !0
        } catch (U) {
          return g.value = F(U, "记忆保存失败，修改已保留。"), !1
        } finally {
          o.value = !1, S("busy", !1)
        }
      }
      async function ue() {
        if (w.value === null || !v.value.trim()) return;
        const E = v.value.trim();
        if (E.includes(`
§
`)) {
          g.value = "请一次添加一条记忆。";
          return
        }
        if (_.value.some((H, R) => H === E && R !== w.value)) {
          g.value = "这条内容已经记住，不需要重复添加。";
          return
        }
        const U = [..._.value];
        w.value < 0 ? U.push(E) : U[w.value] = E, await D(U.join(`
§
`))
      }
      async function ie(E) {
        await D(_.value.filter((H, R) => R !== E).join(`
§
`)) && (h.value = "已忘记这条内容。历史聊天记录仍保留。")
      }
      async function de() {
        try {
          d.value = await L("/memory")
        } catch {}
      }
      return W(() => {
        de(), n()
      }), (E, U) => {
        var H;
        return l(), s("section", rl, [e("header", cl, [U[5] || (U[5] = e("div", null, [e("h2", {
          id: "memory-title"
        }, "长期记忆"), e("p", null, "把反复解释的背景与习惯，变成下一次对话的起点。")], -1)), e("button", {
          class: "button",
          type: "button",
          disabled: o.value || r.value,
          onClick: n
        }, "重新读取", 8, vl)]), e("div", ml, [e("span", {
          class: ne(["memory-status-mark", {
            enabled: V.value
          }]),
          "aria-hidden": "true"
        }, null, 2), e("strong", null, a(!d.value || V.value === void 0 ? "记忆状态待确认" : V.value ? "内置长期记忆已开启" : "此类记忆未开启"), 1), U[6] || (U[6] = e("span", null, "保存后由新对话读取", -1)), (H = d.value) != null && H.active && d.value.active !== "builtin" ? (l(), s("small", pl, "扩展服务：" + a(C(I)(d.value.active)), 1)) : b("", !0)]), k.identity.permissions.includes("showcase.view") ? (l(), s("p", yl, "汇演对话只读取本次聊天记录，不使用共享长期记忆。")) : (l(), s("p", bl, "共享工作环境 · 这里的内容会用于此环境的对话，请保存团队适用的业务约定。当前不是账号私有记忆。")), e("div", fl, [e("button", {
          class: "button",
          type: "button",
          "aria-pressed": p.value === "user",
          disabled: o.value || r.value,
          onClick: U[0] || (U[0] = R => i("user"))
        }, "工作偏好", 8, _l), e("button", {
          class: "button",
          type: "button",
          "aria-pressed": p.value === "memory",
          disabled: o.value || r.value,
          onClick: U[1] || (U[1] = R => i("memory"))
        }, "长期事实", 8, hl)]), e("div", kl, [e("div", null, [e("h3", null, a(p.value === "user" ? "你希望怎样做事" : "以后还会用到的背景"), 1), e("p", null, a(p.value === "user" ? "分析侧重点、报告格式、表达方式。" : "稳定的业务背景、常用位置和已确认的约定。"), 1)]), e("span", null, [P(a(_.value.length) + " 条", 1), N.value ? (l(), s("span", $l, " · " + a(M.value) + " / " + a(N.value) + " 字", 1)) : b("", !0)])]), g.value ? (l(), s("p", gl, a(g.value), 1)) : b("", !0), h.value ? (l(), s("p", wl, a(h.value), 1)) : b("", !0), r.value ? (l(), s("p", Cl, "正在读取记忆…")) : $.value ? (l(), s(q, {
          key: 5
        }, [!_.value.length && w.value === null ? (l(), s("div", Sl, [e("strong", null, "还没有" + a(p.value === "user" ? "工作偏好" : "长期事实"), 1), e("p", null, "例如：" + a(p.value === "user" ? "周报先写结论，建议落实到渠道和类目。" : "经营分析以核心自营渠道为主，其他平台单独比较。"), 1)])) : b("", !0), e("div", Tl, [(l(!0), s(q, null, J(_.value, (R, Z) => (l(), s("article", {
          key: Z,
          "data-memory-entry": "",
          class: "memory-card"
        }, [e("span", Ul, a(String(Z + 1).padStart(2, "0")), 1), e("p", null, a(C(I)(R)), 1), e("div", El, [e("button", {
          class: "button",
          "data-memory-edit": "",
          type: "button",
          disabled: o.value || w.value !== null,
          "aria-label": `修改第 ${Z+1} 条记忆`,
          onClick: le => c(Z)
        }, "修改", 8, Pl), e("button", {
          class: "button",
          "data-memory-forget": "",
          type: "button",
          disabled: o.value || w.value !== null,
          "aria-label": `忘记第 ${Z+1} 条记忆`,
          onClick: le => {
            f.value = Z, h.value = ""
          }
        }, "忘记", 8, Al)]), f.value === Z ? (l(), s("div", xl, [U[7] || (U[7] = e("span", null, "以后不再将这条内容作为记忆使用？", -1)), e("button", {
          class: "button",
          type: "button",
          disabled: o.value,
          onClick: U[2] || (U[2] = le => f.value = null)
        }, "保留", 8, Il), e("button", {
          class: "button",
          "data-confirm-forget": "",
          type: "button",
          disabled: o.value,
          onClick: le => ie(Z)
        }, "确认忘记", 8, Vl)])) : b("", !0)]))), 128))]), w.value !== null ? (l(), s("form", {
          key: 1,
          class: "console-memory-form memory-edit",
          onSubmit: Q(ue, ["prevent"])
        }, [e("label", Ml, a(w.value < 0 ? "添加一条记忆" : "修改这条记忆"), 1), O(e("textarea", {
          id: "console-memory-content",
          "onUpdate:modelValue": U[3] || (U[3] = R => v.value = R),
          disabled: o.value,
          rows: "4",
          spellcheck: "false",
          placeholder: "只写一条以后仍然适用的事实或偏好…",
          onInput: x
        }, null, 40, Ol), [
          [z, v.value]
        ]), e("div", Nl, [e("button", {
          class: "button primary",
          type: "submit",
          disabled: o.value || !v.value.trim() || !G.value
        }, a(o.value ? "正在保存…" : "保存记忆"), 9, ql), e("button", {
          class: "button",
          type: "button",
          disabled: o.value,
          onClick: y
        }, "取消", 8, Bl)])], 32)) : (l(), s("button", {
          key: 2,
          class: "button memory-add",
          "data-memory-add": "",
          type: "button",
          disabled: k.identity.permissions.includes("showcase.view") || o.value,
          onClick: U[4] || (U[4] = R => c(-1))
        }, "＋ 添加记忆", 8, Ll))], 64)) : b("", !0), U[8] || (U[8] = e("details", {
          class: "memory-help"
        }, [e("summary", null, "记忆和历史聊天有什么区别？"), e("p", null, "长期记忆保留稳定的偏好与事实，历史聊天保留某次任务的过程。记忆不能代替最新经营数据，也不代表已完成任务。"), e("p", null, "你可以在对话中明确说“记住这条工作偏好”。是否写入以成功保存的结果为准，并可在这里核对。当前对话可能保留旧的记忆快照，保存或删除后请新建对话使用。")], -1))])
      }
    }
  }),
  Fs = oe(zl, [
    ["__scopeId", "data-v-b76323ee"]
  ]),
  Gl = {
    class: "admin-toolbar"
  },
  Rl = {
    class: "admin-actions"
  },
  Hl = ["disabled"],
  Dl = ["disabled"],
  Fl = {
    key: 0,
    class: "admin-error",
    role: "alert"
  },
  Jl = {
    key: 1,
    class: "admin-notice",
    role: "status"
  },
  Zl = ["disabled"],
  Kl = {
    class: "admin-fields"
  },
  Yl = {
    for: "console-job-name"
  },
  Wl = {
    for: "console-job-schedule"
  },
  Xl = {
    class: "wide",
    for: "console-job-prompt"
  },
  Ql = {
    for: "console-job-skills"
  },
  jl = {
    for: "console-job-repeat"
  },
  es = {
    class: "console-checkbox wide"
  },
  ts = {
    class: "admin-actions"
  },
  ls = {
    type: "submit",
    class: "button primary"
  },
  ss = {
    key: 3,
    role: "status"
  },
  ns = {
    key: 4,
    class: "console-empty"
  },
  as = {
    class: "console-jobs"
  },
  os = {
    class: "console-job-heading"
  },
  us = {
    class: "admin-badge"
  },
  is = {
    class: "console-muted"
  },
  ds = {
    class: "console-job-prompt"
  },
  rs = {
    class: "console-job-meta"
  },
  cs = {
    key: 0,
    class: "console-muted"
  },
  vs = {
    key: 1,
    class: "console-muted"
  },
  ms = {
    class: "admin-actions"
  },
  ps = ["disabled", "onClick"],
  ys = ["disabled", "onClick"],
  bs = ["disabled", "onClick"],
  fs = ["disabled", "onClick"],
  _s = ["disabled", "onClick"],
  hs = {
    key: 5,
    class: "console-history",
    "aria-label": "运行记录"
  },
  ks = {
    class: "admin-toolbar"
  },
  $s = {
    key: 0
  },
  gs = {
    key: 1,
    class: "hermes-resources"
  },
  Js = Y({
    __name: "ConsoleAutomation",
    props: {
      identity: {}
    },
    emits: ["dirty", "busy"],
    setup(k, {
      emit: B
    }) {
      const A = k,
        S = B,
        d = m([]),
        $ = m(!1),
        p = m(!1),
        v = m(!1),
        w = m(!1),
        f = m(""),
        o = m(""),
        r = m(""),
        g = m(),
        h = m([]),
        _ = te({
          name: "",
          prompt: "",
          schedule: "",
          paused: !1,
          skills: "",
          repeat: ""
        });

      function N(i) {
        return i.state === "completed" || i.state === "error"
      }

      function V(i) {
        w.value = i, S("dirty", i)
      }

      function T(i) {
        p.value = i, S("busy", i)
      }
      async function M() {
        $.value = !0, o.value = "";
        try {
          d.value = (await L("/cron")).items
        } catch (i) {
          o.value = F(i, "计划任务读取失败，请重试。")
        } finally {
          $.value = !1
        }
      }
      async function G(i) {
        var c;
        Object.assign(_, {
          name: (i == null ? void 0 : i.name) ?? "",
          prompt: (i == null ? void 0 : i.prompt) ?? "",
          schedule: (i == null ? void 0 : i.schedule) ?? "",
          paused: (i == null ? void 0 : i.paused) ?? !1,
          skills: (i == null ? void 0 : i.skills.join(", ")) ?? "",
          repeat: (i == null ? void 0 : i.repeat) == null ? "" : String(i.repeat)
        }), f.value = (i == null ? void 0 : i.id) ?? "", v.value = !0, V(!1), o.value = "", r.value = "", await X(), (c = document.getElementById("console-job-name")) == null || c.focus()
      }

      function x() {
        w.value && !window.confirm("放弃未保存的计划任务？") || (v.value = !1, V(!1))
      }
      async function u() {
        const i = _.repeat.trim() ? Number(_.repeat) : null;
        if (i !== null && (!Number.isInteger(i) || i < 1)) {
          o.value = "运行次数必须是正整数，或留空表示持续运行。";
          return
        }
        T(!0), o.value = "", r.value = "";
        try {
          await L(f.value ? `/cron/${encodeURIComponent(f.value)}` : "/cron", A.identity.csrf_token, f.value ? "PUT" : "POST", {
            name: _.name.trim(),
            prompt: _.prompt,
            schedule: _.schedule.trim(),
            paused: _.paused,
            skills: _.skills.split(",").map(c => c.trim()).filter(Boolean),
            repeat: i
          }), v.value = !1, V(!1), r.value = "计划任务已保存。", await M()
        } catch (c) {
          o.value = F(c, "计划任务保存失败，草稿已保留。")
        } finally {
          T(!1)
        }
      }
      async function t(i, c) {
        var y;
        if (!(c === "trigger" && !window.confirm(`立即运行「${I(i.name)}」？这会执行任务指令并消耗模型用量，结果保留在本地。`)) && !(c === "delete" && !window.confirm(`删除计划任务「${I(i.name)}」？此操作无法撤销。`))) {
          T(!0), o.value = "", r.value = "";
          try {
            await L(`/cron/${encodeURIComponent(i.id)}${c==="delete"?"":`/${c}`}`, A.identity.csrf_token, c === "delete" ? "DELETE" : "POST"), r.value = c === "trigger" ? "已提交立即运行请求。可在运行记录中查看进展。" : c === "delete" ? "计划任务已删除。" : c === "pause" ? "计划任务已暂停。" : "计划任务已恢复。", ((y = g.value) == null ? void 0 : y.id) === i.id && (g.value = void 0), await M()
          } catch (D) {
            o.value = F(D, "任务操作失败，请重试。")
          } finally {
            T(!1)
          }
        }
      }
      async function n(i) {
        T(!0), o.value = "", g.value = void 0;
        try {
          h.value = (await L(`/cron/${encodeURIComponent(i.id)}/runs`)).items, g.value = i
        } catch (c) {
          o.value = F(c, "运行记录读取失败，请重试。")
        } finally {
          T(!1)
        }
      }
      return W(M), (i, c) => (l(), s(q, null, [e("div", Gl, [c[10] || (c[10] = e("div", null, [e("h2", null, "计划任务"), e("p", null, "按指定时间执行指令。新建任务仅本地保存结果，不向外部频道发送消息。")], -1)), e("div", Rl, [e("button", {
        type: "button",
        class: "button",
        disabled: p.value || $.value,
        onClick: M
      }, "刷新", 8, Hl), e("button", {
        type: "button",
        class: "button primary",
        disabled: k.identity.permissions.includes("showcase.view") || p.value || $.value || v.value,
        onClick: c[0] || (c[0] = y => G())
      }, "新建任务", 8, Dl)])]), o.value ? (l(), s("p", Fl, a(o.value), 1)) : b("", !0), r.value ? (l(), s("p", Jl, a(r.value), 1)) : b("", !0), v.value ? (l(), s("form", {
        key: 2,
        class: "hermes-editor",
        onSubmit: Q(u, ["prevent"]),
        onInput: c[7] || (c[7] = y => V(!0)),
        onChange: c[8] || (c[8] = y => V(!0))
      }, [e("fieldset", {
        disabled: p.value
      }, [e("legend", null, a(f.value ? "编辑任务" : "新建任务"), 1), e("div", Kl, [e("label", Yl, [c[11] || (c[11] = P("名称", -1)), O(e("input", {
        id: "console-job-name",
        "onUpdate:modelValue": c[1] || (c[1] = y => _.name = y),
        required: "",
        maxlength: "120",
        autocomplete: "off"
      }, null, 512), [
        [z, _.name]
      ])]), e("label", Wl, [c[12] || (c[12] = P("执行计划", -1)), O(e("input", {
        id: "console-job-schedule",
        "onUpdate:modelValue": c[2] || (c[2] = y => _.schedule = y),
        required: "",
        maxlength: "120",
        placeholder: "0 9 * * *"
      }, null, 512), [
        [z, _.schedule]
      ]), c[13] || (c[13] = e("small", null, "五段 Cron 表达式，例如每天 09:00：0 9 * * *。按服务器时区执行。", -1))]), e("label", Xl, [c[14] || (c[14] = P("任务指令", -1)), O(e("textarea", {
        id: "console-job-prompt",
        "onUpdate:modelValue": c[3] || (c[3] = y => _.prompt = y),
        required: "",
        rows: "6",
        maxlength: "20000",
        placeholder: "说明要完成的任务，以及期望的输出。"
      }, null, 512), [
        [z, _.prompt]
      ])]), e("label", Ql, [c[15] || (c[15] = P("指定技能（可选）", -1)), O(e("input", {
        id: "console-job-skills",
        "onUpdate:modelValue": c[4] || (c[4] = y => _.skills = y),
        placeholder: "使用英文逗号分隔技能标识"
      }, null, 512), [
        [z, _.skills]
      ]), c[16] || (c[16] = e("small", null, "留空使用默认技能。", -1))]), e("label", jl, [c[17] || (c[17] = P("运行次数（可选）", -1)), O(e("input", {
        id: "console-job-repeat",
        "onUpdate:modelValue": c[5] || (c[5] = y => _.repeat = y),
        type: "number",
        min: "1",
        step: "1",
        placeholder: "留空持续运行"
      }, null, 512), [
        [z, _.repeat]
      ])]), e("label", es, [O(e("input", {
        "onUpdate:modelValue": c[6] || (c[6] = y => _.paused = y),
        type: "checkbox"
      }, null, 512), [
        [me, _.paused]
      ]), c[18] || (c[18] = P("保存为暂停状态", -1))])]), c[19] || (c[19] = e("p", null, "交付方式：本地。共享环境中的任务可以使用此环境已配置的工具。", -1)), e("div", ts, [e("button", ls, a(p.value ? "正在保存…" : "保存任务"), 1), e("button", {
        type: "button",
        class: "button",
        onClick: x
      }, "取消")])], 8, Zl)], 32)) : b("", !0), $.value ? (l(), s("p", ss, "正在读取计划任务…")) : !o.value && !d.value.length ? (l(), s("p", ns, a(k.identity.permissions.includes("showcase.view") ? "当前没有计划任务。" : "暂无计划任务。创建一个任务，让 epoch 定期处理重复工作。"), 1)) : b("", !0), e("ul", as, [(l(!0), s(q, null, J(d.value, y => (l(), s("li", {
        key: y.id,
        class: "console-job"
      }, [e("div", os, [e("h3", null, a(C(I)(y.name)), 1), e("span", us, a(y.state === "completed" ? "已完成" : y.state === "error" ? "执行错误" : y.paused ? "已暂停" : "已启用"), 1), e("span", is, a(y.editable ? "本地交付" : "高级配置 · 只读"), 1)]), e("p", ds, a(C(I)(y.prompt)), 1), e("dl", rs, [e("div", null, [c[20] || (c[20] = e("dt", null, "执行计划", -1)), e("dd", null, a(y.schedule), 1)]), e("div", null, [c[21] || (c[21] = e("dt", null, "下次执行", -1)), e("dd", null, a(C(ee)(y.next_run_at)), 1)]), e("div", null, [c[22] || (c[22] = e("dt", null, "上次执行", -1)), e("dd", null, a(C(ee)(y.last_run_at)), 1)])]), N(y) ? (l(), s("p", cs, "此任务已结束，可新建任务重新安排。")) : b("", !0), y.editable ? b("", !0) : (l(), s("p", vs, "此任务包含高级配置或外部交付设置，请在完整计划任务中维护。")), e("div", ms, [e("button", {
        class: "button",
        type: "button",
        disabled: p.value || v.value || !y.editable || N(y),
        onClick: D => G(y)
      }, "编辑", 8, ps), e("button", {
        class: "button",
        type: "button",
        disabled: p.value || v.value || !y.editable || N(y),
        onClick: D => t(y, y.paused ? "resume" : "pause")
      }, a(y.paused ? "恢复" : "暂停"), 9, ys), e("button", {
        class: "button",
        type: "button",
        disabled: p.value || v.value || !y.editable || N(y),
        onClick: D => t(y, "trigger")
      }, "立即运行", 8, bs), e("button", {
        class: "button",
        type: "button",
        disabled: k.identity.permissions.includes("showcase.view") || p.value || v.value,
        onClick: D => n(y)
      }, "运行记录", 8, fs), e("button", {
        class: "button",
        type: "button",
        disabled: p.value || v.value || !y.editable,
        onClick: D => t(y, "delete")
      }, "删除", 8, _s)])]))), 128))]), g.value ? (l(), s("section", hs, [e("div", ks, [e("h3", null, a(C(I)(g.value.name)) + " · 运行记录", 1), e("button", {
        class: "button",
        type: "button",
        onClick: c[9] || (c[9] = y => g.value = void 0)
      }, "关闭记录")]), h.value.length ? (l(), s("ul", gs, [(l(!0), s(q, null, J(h.value, y => (l(), s("li", {
        key: y.id
      }, [e("div", null, [e("strong", null, a(y.is_active ? "运行中" : "已结束"), 1), e("p", null, "开始：" + a(C(ee)(y.started_at)) + " · 结束：" + a(C(ee)(y.ended_at)), 1), e("small", null, "输入 " + a(y.input_tokens.toLocaleString()) + " / 输出 " + a(y.output_tokens.toLocaleString()) + " Token", 1)])]))), 128))])) : (l(), s("p", $s, "暂无运行记录。新任务的记录可能需要稍后刷新。"))])) : b("", !0)], 64))
    }
  }),
  ws = {
    class: "admin-toolbar"
  },
  Cs = {
    class: "console-period"
  },
  Ss = ["disabled"],
  Ts = ["disabled"],
  Us = {
    key: 0,
    class: "admin-error",
    role: "alert"
  },
  Es = {
    key: 1,
    role: "status"
  },
  Ps = {
    class: "console-stats"
  },
  As = {
    key: 0,
    class: "console-muted"
  },
  xs = {
    key: 1,
    class: "console-muted"
  },
  Is = {
    key: 2,
    class: "console-muted"
  },
  Vs = {
    key: 3,
    class: "console-empty"
  },
  Ms = {
    key: 4,
    class: "console-table-wrap"
  },
  Os = {
    class: "console-table"
  },
  Ns = {
    scope: "col"
  },
  qs = {
    scope: "row"
  },
  Zs = Y({
    __name: "ConsoleUsage",
    props: {
      identity: {}
    },
    emits: ["busy", "dirty"],
    setup(k) {
      const A = k.identity.permissions.includes("showcase.view"),
        S = m(30),
        d = m(),
        $ = m(!1),
        p = m(""),
        v = f => (f ?? 0).toLocaleString("zh-CN");
      async function w() {
        $.value = !0, p.value = "", d.value = void 0;
        try {
          d.value = await L(`/usage?days=${S.value}`)
        } catch (f) {
          p.value = F(f, "用量读取失败，请重试。")
        } finally {
          $.value = !1
        }
      }
      return W(w), (f, o) => (l(), s(q, null, [e("div", ws, [e("div", null, [o[1] || (o[1] = e("h2", null, "使用概览", -1)), e("p", null, a(C(A) ? "按对话创建日期统计当前账号保留的对话及问答轮次；含分支副本，不代表实际计费。" : "共享运行环境的聚合数据，包含其他入口产生的使用量。"), 1)]), e("div", Cs, [o[3] || (o[3] = e("label", {
        for: "console-usage-days"
      }, "统计范围", -1)), O(e("select", {
        id: "console-usage-days",
        "onUpdate:modelValue": o[0] || (o[0] = r => S.value = r),
        disabled: $.value,
        onChange: w
      }, [...o[2] || (o[2] = [e("option", {
        value: 7
      }, "最近 7 天", -1), e("option", {
        value: 30
      }, "最近 30 天", -1), e("option", {
        value: 90
      }, "最近 90 天", -1)])], 40, Ss), [
        [j, S.value]
      ]), e("button", {
        class: "button",
        type: "button",
        disabled: $.value,
        onClick: w
      }, "刷新", 8, Ts)])]), p.value ? (l(), s("p", Us, a(p.value), 1)) : b("", !0), $.value ? (l(), s("p", Es, "正在汇总用量…")) : b("", !0), d.value && !$.value ? (l(), s(q, {
        key: 2
      }, [e("div", Ps, [e("article", null, [o[4] || (o[4] = e("span", null, "会话数", -1)), e("strong", null, a(v(d.value.totals.total_sessions)), 1)]), e("article", null, [e("span", null, a(C(A) ? "问答轮次" : "API 调用"), 1), e("strong", null, a(v(d.value.totals.total_api_calls)), 1)]), e("article", null, [o[5] || (o[5] = e("span", null, "输入 Token", -1)), e("strong", null, a(C(A) ? "暂无权限" : v(d.value.totals.total_input)), 1)]), e("article", null, [o[6] || (o[6] = e("span", null, "输出 Token", -1)), e("strong", null, a(C(A) ? "暂无权限" : v(d.value.totals.total_output)), 1)])]), C(A) ? b("", !0) : (l(), s("p", As, "缓存读取 " + a(v(d.value.totals.total_cache_read)) + " Token · 推理 " + a(v(d.value.totals.total_reasoning)) + " Token", 1)), C(A) ? (l(), s("p", Is, "缓存读取、推理用量及费用：暂无权限。")) : (l(), s("p", xs, "估算费用 $" + a((d.value.totals.total_estimated_cost ?? 0).toFixed(4)) + " · 已记录实际费用 $" + a((d.value.totals.total_actual_cost ?? 0).toFixed(4)) + "。费用依赖运行时记录，不作为账单凭证。", 1)), o[11] || (o[11] = e("h3", null, "每日明细", -1)), d.value.daily.length ? (l(), s("div", Ms, [e("table", Os, [e("thead", null, [e("tr", null, [o[7] || (o[7] = e("th", {
        scope: "col"
      }, "日期", -1)), o[8] || (o[8] = e("th", {
        scope: "col"
      }, "会话", -1)), e("th", Ns, a(C(A) ? "问答轮次" : "调用"), 1), o[9] || (o[9] = e("th", {
        scope: "col"
      }, "输入 Token", -1)), o[10] || (o[10] = e("th", {
        scope: "col"
      }, "输出 Token", -1))])]), e("tbody", null, [(l(!0), s(q, null, J(d.value.daily, r => (l(), s("tr", {
        key: r.day
      }, [e("th", qs, a(r.day), 1), e("td", null, a(v(r.sessions)), 1), e("td", null, a(v(r.api_calls)), 1), e("td", null, a(C(A) ? "暂无权限" : v(r.input_tokens)), 1), e("td", null, a(C(A) ? "暂无权限" : v(r.output_tokens)), 1)]))), 128))])])])) : (l(), s("p", Vs, "所选时间范围内暂无使用记录。"))], 64)) : b("", !0)], 64))
    }
  });
export {
  Fs as C, zs as H, Gs as _, Rs as a, Ds as b, Hs as c, Js as d, Zs as e
};