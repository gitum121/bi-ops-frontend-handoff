import {
  d as defineComponent,
  m as onMounted,
  D as h,
  r as ref,
  f as computed,
  J as ApiError,
  a as request,
} from "./index-DbioWDwp-pf15.js";
import "./SettingsView-BiZp8mky-pf15.js";
import "./console-B0vE6A1w-pf15.js";
import "./skillLabels-BodClAdD-pf15.js";

function suggestUsername(openId) {
  const clean = String(openId || "").replace(/[^A-Za-z0-9]/g, "").slice(-8).toLowerCase();
  return clean ? `fs_${clean}` : `fs_${Math.random().toString(36).slice(2, 8)}`;
}

function formatTime(iso) {
  if (!iso) return "";
  try {
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return String(iso);
    return d.toLocaleString("zh-CN", {
      hour12: false,
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit"
    });
  } catch {
    return String(iso);
  }
}

const AccountsView = defineComponent({
  __name: "AccountsView",
  props: {
    identity: {}
  },
  setup(props) {
    const members = ref([]);
    const permGroups = ref([]);
    const feishuRequests = ref([]);
    const bindSelections = ref({});

    const editorOpen = ref(false);
    const editorMode = ref("edit");
    const editingMember = ref(null);
    const activeRequest = ref(null);
    const activeDirUser = ref(null);

    const formUsername = ref("");
    const formRemark = ref("");
    const formPassword = ref("");
    const formFeishuOpenId = ref("");
    const formEnabled = ref(true);
    const formPermissions = ref([]);
    const resetPasswordVal = ref("");

    const directoryOpen = ref(false);
    const directoryLoading = ref(false);
    const directoryError = ref("");
    const directoryDepts = ref([]);
    const directoryUsers = ref([]);
    const directoryQuery = ref("");
    const directoryDeptFilter = ref("");

    const loading = ref(true);
    const saving = ref(false);
    const conflict = ref(false);
    const errorMsg = ref("");
    const noticeMsg = ref("");

    const canManage = computed(() => Boolean(props.identity?.permissions?.includes("accounts.manage")));
    const allPerms = computed(() => permGroups.value.flatMap((g) => g.permissions));
    const permNameMap = computed(() => new Map(allPerms.value.map((p) => [p.id, p.name])));
    const enabledCount = computed(() => members.value.filter((m) => m.enabled).length);
    const adminCount = computed(() => members.value.filter((m) => m.enabled && m.permissions.includes("accounts.manage")).length);
    const boundFeishuCount = computed(() => members.value.filter((m) => Boolean(m.feishu_open_id)).length);
    const unboundMembers = computed(() => members.value.filter((m) => !m.feishu_open_id && m.enabled));

    const filteredDirUsers = computed(() => {
      const q = directoryQuery.value.trim().toLowerCase();
      const dept = directoryDeptFilter.value;
      return directoryUsers.value.filter((u) => {
        if (dept && !(u.department_ids || []).includes(dept)) return false;
        if (!q) return true;
        return (
          (u.name || "").toLowerCase().includes(q) ||
          (u.en_name || "").toLowerCase().includes(q) ||
          (u.job_title || "").toLowerCase().includes(q) ||
          (u.departments || []).join(" ").toLowerCase().includes(q) ||
          (u.bound_username || "").toLowerCase().includes(q)
        );
      });
    });

    async function api(path, method, json) {
      const opts = {};
      if (method) opts.method = method;
      if (json !== undefined) {
        opts.json = json;
        opts.headers = {
          "X-CSRF-Token": props.identity.csrf_token
        };
      } else if (method && method !== "GET") {
        opts.headers = {
          "X-CSRF-Token": props.identity.csrf_token
        };
      }
      return (await request(`/api/v1/platform${path}`, opts)).json();
    }

    async function loadAll() {
      if (!canManage.value) {
        loading.value = false;
        return;
      }
      loading.value = true;
      errorMsg.value = "";
      try {
        const [catalog, memRes, reqRes] = await Promise.all([
          api("/permission-catalog"),
          api("/members"),
          api("/feishu/requests").catch(() => ({
            items: []
          })),
        ]);
        permGroups.value = catalog.groups || [];
        members.value = memRes.items || [];
        feishuRequests.value = reqRes.items || [];
      } catch (err) {
        errorMsg.value = err instanceof Error ? err.message : "成员读取失败";
      } finally {
        loading.value = false;
      }
    }

    async function refreshRequests() {
      try {
        const reqRes = await api("/feishu/requests");
        feishuRequests.value = reqRes.items || [];
      } catch (err) {
        errorMsg.value = err instanceof Error ? err.message : "SSO 申请刷新失败";
      }
    }

    async function loadDirectory(forceRefresh = false) {
      directoryOpen.value = true;
      directoryLoading.value = true;
      directoryError.value = "";
      try {
        const res = await api(`/feishu/directory${forceRefresh ? "?refresh=1" : ""}`);
        directoryDepts.value = res.departments || [];
        directoryUsers.value = res.users || [];
      } catch (err) {
        directoryError.value = err instanceof Error ? err.message : "组织通讯录加载失败";
      } finally {
        directoryLoading.value = false;
      }
    }

    function openCreate() {
      editorMode.value = "create";
      editingMember.value = null;
      activeRequest.value = null;
      activeDirUser.value = null;
      formUsername.value = "";
      formRemark.value = "";
      formPassword.value = "";
      formFeishuOpenId.value = "";
      formEnabled.value = true;
      formPermissions.value = [];
      resetPasswordVal.value = "";
      conflict.value = false;
      errorMsg.value = "";
      editorOpen.value = true;
    }

    function openEdit(member) {
      editorMode.value = "edit";
      editingMember.value = member;
      activeRequest.value = null;
      activeDirUser.value = null;
      formUsername.value = member.username || "";
      formRemark.value = member.remark || "";
      formPassword.value = "";
      formFeishuOpenId.value = member.feishu_open_id || "";
      formEnabled.value = Boolean(member.enabled);
      formPermissions.value = [...(member.permissions || [])];
      resetPasswordVal.value = "";
      conflict.value = false;
      errorMsg.value = "";
      editorOpen.value = true;
    }

    function openApproveRequest(reqItem) {
      editorMode.value = "approve";
      editingMember.value = null;
      activeRequest.value = reqItem;
      activeDirUser.value = null;
      formUsername.value = suggestUsername(reqItem.feishu_open_id);
      formRemark.value = reqItem.name || "";
      formPassword.value = "";
      formFeishuOpenId.value = reqItem.feishu_open_id || "";
      formEnabled.value = true;
      formPermissions.value = ["cockpit.view"];
      resetPasswordVal.value = "";
      conflict.value = false;
      errorMsg.value = "";
      editorOpen.value = true;
    }

    function openAuthorizeDirUser(u) {
      editorMode.value = "directory";
      editingMember.value = u.bound_username ? members.value.find((m) => m.username === u.bound_username) || null : null;
      activeRequest.value = null;
      activeDirUser.value = u;
      formUsername.value = u.bound_username || suggestUsername(u.open_id);
      const deptLabel = (u.departments || []).slice(0, 1).join("");
      formRemark.value = u.bound_remark || (deptLabel ? `${u.name} · ${deptLabel}` : u.name || "");
      formPassword.value = "";
      formFeishuOpenId.value = u.open_id || "";
      formEnabled.value = u.bound_enabled === null || u.bound_enabled === undefined ? true : Boolean(u.bound_enabled);
      formPermissions.value = u.bound_permissions && u.bound_permissions.length ? [...u.bound_permissions] : ["cockpit.view"];
      resetPasswordVal.value = "";
      conflict.value = false;
      errorMsg.value = "";
      editorOpen.value = true;
    }

    function togglePermission(permId, checked) {
      const next = new Set(formPermissions.value);
      const byId = new Map(allPerms.value.map((p) => [p.id, p]));
      if (checked) {
        const addWithDeps = (id) => {
          for (const dep of byId.get(id)?.dependencies || []) addWithDeps(dep);
          next.add(id);
        };
        addWithDeps(permId);
      } else {
        next.delete(permId);
        let changed = true;
        while (changed) {
          changed = false;
          for (const p of allPerms.value) {
            if (next.has(p.id) && (p.dependencies || []).some((dep) => !next.has(dep))) {
              next.delete(p.id);
              changed = true;
            }
          }
        }
      }
      formPermissions.value = allPerms.value.map((p) => p.id).filter((id) => next.has(id));
    }

    function upsertMemberInList(saved) {
      const idx = members.value.findIndex((m) => m.username === saved.username);
      if (idx < 0) members.value.push(saved);
      else members.value[idx] = saved;
      members.value.sort((a, b) => a.username.localeCompare(b.username));
    }

    async function submitEditor(evt) {
      evt.preventDefault();
      if (saving.value) return;
      saving.value = true;
      errorMsg.value = "";
      noticeMsg.value = "";
      conflict.value = false;
      try {
        let saved;
        if (editorMode.value === "create") {
          saved = await api("/members", "POST", {
            username: formUsername.value.trim(),
            password: formPassword.value,
            enabled: formEnabled.value,
            permissions: formPermissions.value,
            remark: formRemark.value.trim(),
            feishu_open_id: formFeishuOpenId.value.trim() || null,
          });
          upsertMemberInList(saved);
          noticeMsg.value = "成员已创建";
          openEdit(saved);
        } else if (editorMode.value === "edit" && editingMember.value) {
          const prevRev = editingMember.value.revision;
          saved = await api(`/members/${encodeURIComponent(editingMember.value.username)}`, "PUT", {
            revision: prevRev,
            enabled: formEnabled.value,
            permissions: formPermissions.value,
            remark: formRemark.value.trim(),
            feishu_open_id: formFeishuOpenId.value.trim(),
          });
          upsertMemberInList(saved);
          noticeMsg.value = "成员已保存";
          if (saved.username === props.identity.user.username && saved.revision !== prevRev) {
            window.location.assign("/login");
            return;
          }
          openEdit(saved);
        } else if (editorMode.value === "approve" && activeRequest.value) {
          saved = await api(`/feishu/requests/${activeRequest.value.id}/approve`, "POST", {
            username: formUsername.value.trim(),
            password: formPassword.value,
            enabled: formEnabled.value,
            permissions: formPermissions.value,
            remark: formRemark.value.trim(),
          });
          upsertMemberInList(saved);
          feishuRequests.value = feishuRequests.value.filter((r) => r.id !== activeRequest.value.id);
          noticeMsg.value = `已批准并开通企业 SSO成员：${saved.username}`;
          openEdit(saved);
        } else if (editorMode.value === "directory" && activeDirUser.value) {
          saved = await api("/feishu/authorize", "POST", {
            feishu_open_id: activeDirUser.value.open_id,
            feishu_name: activeDirUser.value.name || "",
            feishu_avatar_url: activeDirUser.value.avatar_url || "",
            username: formUsername.value.trim(),
            password: formPassword.value,
            enabled: formEnabled.value,
            permissions: formPermissions.value,
            remark: formRemark.value.trim(),
          });
          upsertMemberInList(saved);
          feishuRequests.value = feishuRequests.value.filter((r) => r.feishu_open_id !== activeDirUser.value.open_id);
          const du = directoryUsers.value.find((u) => u.open_id === activeDirUser.value.open_id);
          if (du) {
            du.bound_username = saved.username;
            du.bound_enabled = saved.enabled;
            du.bound_permissions = saved.permissions;
            du.bound_remark = saved.remark;
          }
          noticeMsg.value = `已授权企业 SSO员工 ${activeDirUser.value.name}（账号：${saved.username}）`;
          openEdit(saved);
        }
      } catch (err) {
        if (editorMode.value === "edit" && err instanceof ApiError && err.status === 409) {
          conflict.value = true;
        } else {
          errorMsg.value = err instanceof Error ? err.message : "成员保存失败";
        }
      } finally {
        saving.value = false;
      }
    }

    async function reloadEditingMember() {
      if (!editingMember.value) return;
      try {
        const fresh = await api(`/members/${encodeURIComponent(editingMember.value.username)}`);
        upsertMemberInList(fresh);
        openEdit(fresh);
        noticeMsg.value = "成员已重新加载";
      } catch (err) {
        errorMsg.value = err instanceof Error ? err.message : "成员读取失败";
      }
    }

    async function submitPasswordReset(evt) {
      evt.preventDefault();
      if (!editingMember.value || !resetPasswordVal.value || saving.value) return;
      saving.value = true;
      errorMsg.value = "";
      try {
        const res = await api(`/members/${encodeURIComponent(editingMember.value.username)}/password-reset`, "POST", {
          revision: editingMember.value.revision,
          password: resetPasswordVal.value,
        });
        const updated = {
          ...editingMember.value,
          revision: res.revision
        };
        upsertMemberInList(updated);
        editingMember.value = updated;
        resetPasswordVal.value = "";
        noticeMsg.value = "密码已重置，该成员现有会话已失效";
        if (res.reauthenticate) window.location.assign("/login");
      } catch (err) {
        if (err instanceof ApiError && err.status === 409) conflict.value = true;
        else errorMsg.value = err instanceof Error ? err.message : "密码重置失败";
      } finally {
        saving.value = false;
      }
    }

    async function bindRequestToExisting(reqItem) {
      const targetUsername = bindSelections.value[reqItem.id];
      if (!targetUsername || saving.value) return;
      saving.value = true;
      errorMsg.value = "";
      noticeMsg.value = "";
      try {
        const saved = await api(`/feishu/requests/${reqItem.id}/bind`, "POST", {
          username: targetUsername
        });
        upsertMemberInList(saved);
        feishuRequests.value = feishuRequests.value.filter((r) => r.id !== reqItem.id);
        noticeMsg.value = `已将SSO 用户「${reqItem.name || reqItem.feishu_open_id}」绑定到账号 ${saved.username}`;
      } catch (err) {
        errorMsg.value = err instanceof Error ? err.message : "绑定失败";
      } finally {
        saving.value = false;
      }
    }

    async function rejectRequest(reqItem) {
      if (saving.value) return;
      saving.value = true;
      errorMsg.value = "";
      try {
        await api(`/feishu/requests/${reqItem.id}/reject`, "POST", {});
        feishuRequests.value = feishuRequests.value.filter((r) => r.id !== reqItem.id);
        noticeMsg.value = `已忽略SSO 用户「${reqItem.name || reqItem.feishu_open_id}」的申请`;
      } catch (err) {
        errorMsg.value = err instanceof Error ? err.message : "操作失败";
      } finally {
        saving.value = false;
      }
    }

    onMounted(loadAll);

    return () => {
      if (!canManage.value) {
        return h("main", {
          class: "admin-page accounts-page"
        }, [
          h("header", {
            class: "admin-heading"
          }, [
            h("div", null, [h("h1", null, "成员与权限"), h("p", null, "管理账号状态、密码、权限及SSO 绑定。")]),
          ]),
          h("p", {
            role: "alert"
          }, "没有成员管理权限。"),
        ]);
      }

      const headerChildren = [
        h("div", null, [
          h("h1", null, "成员与权限"),
          h("p", null, "管理平台账号状态、权限及企业 SSO 绑定。"),
        ]),
        h("div", {
          class: "feishu-head-actions"
        }, [
          h(
            "button", {
              type: "button",
              class: "button",
              onClick: () => (directoryOpen.value ? (directoryOpen.value = false) : loadDirectory(false))
            },
            directoryOpen.value ? "收起组织通讯录" : "组织通讯录授权"
          ),
          h("button", {
            type: "button",
            class: "button primary",
            onClick: openCreate
          }, "新建成员"),
        ]),
      ];

      const bodyChildren = [];
      if (noticeMsg.value) bodyChildren.push(h("p", {
        class: "admin-notice",
        role: "status"
      }, noticeMsg.value));
      if (errorMsg.value) bodyChildren.push(h("p", {
        class: "admin-error",
        role: "alert"
      }, errorMsg.value));

      if (loading.value) {
        bodyChildren.push(h("p", {
          role: "status"
        }, "正在读取成员…"));
      } else {
        bodyChildren.push(
          h("div", {
            class: "admin-stats"
          }, [
            h("div", null, [h("span", null, "成员总数"), h("strong", null, String(members.value.length))]),
            h("div", null, [h("span", null, "已启用"), h("strong", null, String(enabledCount.value))]),
            h("div", null, [h("span", null, "已绑定 SSO"), h("strong", null, String(boundFeishuCount.value))]),
            h("div", null, [
              h("span", null, "账号管理员 / 待审批 SSO"),
              h("strong", null, `${adminCount.value} / ${feishuRequests.value.length}`),
            ]),
          ])
        );

        if (feishuRequests.value.length > 0) {
          bodyChildren.push(
            h("section", {
              class: "feishu-panel"
            }, [
              h("div", {
                class: "feishu-panel-head"
              }, [
                h("div", null, [
                  h("h2", null, `企业 SSO待审批申请（${feishuRequests.value.length}）`),
                  h("p", null, "未绑定账号的组织成员访问平台时会自动出现在此处，可一键批准建号或绑定到已有账号。"),
                ]),
                h("button", {
                  type: "button",
                  class: "button",
                  onClick: refreshRequests
                }, "刷新"),
              ]),
              h(
                "div", {
                  class: "feishu-req-list"
                },
                feishuRequests.value.map((reqItem) =>
                  h("div", {
                    class: "feishu-req-row",
                    key: reqItem.id
                  }, [
                    h("div", {
                      class: "feishu-user-cell"
                    }, [
                      reqItem.avatar_url ?
                      h("img", {
                        class: "feishu-mini-avatar",
                        src: reqItem.avatar_url,
                        alt: ""
                      }) :
                      h("span", {
                        class: "feishu-mini-avatar feishu-mini-fallback"
                      }, (reqItem.name || "飞").slice(0, 1)),
                      h("div", {
                        class: "feishu-user-meta"
                      }, [
                        h("strong", null, reqItem.name || "SSO 访客"),
                        h("small", null, `${reqItem.feishu_open_id}${reqItem.email ? " · " + reqItem.email : ""} · 最近访问 ${formatTime(reqItem.last_seen_at)}`),
                      ]),
                    ]),
                    h("div", {
                      class: "feishu-req-actions"
                    }, [
                      h("button", {
                        type: "button",
                        class: "button primary",
                        onClick: () => openApproveRequest(reqItem)
                      }, "批准并建号"),
                      unboundMembers.value.length > 0 ?
                      h("div", {
                        class: "feishu-bind-inline"
                      }, [
                        h(
                          "select", {
                            value: bindSelections.value[reqItem.id] || "",
                            onChange: (e) => {
                              bindSelections.value = {
                                ...bindSelections.value,
                                [reqItem.id]: e.target.value
                              };
                            },
                          },
                          [
                            h("option", {
                              value: ""
                            }, "绑定到已有账号…"),
                            ...unboundMembers.value.map((m) =>
                              h("option", {
                                value: m.username,
                                key: m.username
                              }, `${m.username}${m.remark ? " (" + m.remark + ")" : ""}`)
                            ),
                          ]
                        ),
                        h(
                          "button", {
                            type: "button",
                            class: "button",
                            disabled: !bindSelections.value[reqItem.id] || saving.value,
                            onClick: () => bindRequestToExisting(reqItem),
                          },
                          "绑定"
                        ),
                      ]) :
                      null,
                      h("button", {
                        type: "button",
                        class: "button",
                        disabled: saving.value,
                        onClick: () => rejectRequest(reqItem)
                      }, "忽略"),
                    ]),
                  ])
                )
              ),
            ])
          );
        }

        if (directoryOpen.value) {
          bodyChildren.push(
            h("section", {
              class: "feishu-panel"
            }, [
              h("div", {
                class: "feishu-panel-head"
              }, [
                h("div", null, [
                  h("h2", null, "组织通讯录授权"),
                  h("p", null, "直接选择企业组织通讯录中的员工开通平台权限，员工打开企业客户端即可自动免登。"),
                ]),
                h("div", {
                  class: "feishu-head-actions"
                }, [
                  h("button", {
                    type: "button",
                    class: "button",
                    disabled: directoryLoading.value,
                    onClick: () => loadDirectory(true)
                  }, directoryLoading.value ? "刷新中…" : "同步通讯录"),
                  h("button", {
                    type: "button",
                    class: "button",
                    onClick: () => (directoryOpen.value = false)
                  }, "关闭"),
                ]),
              ]),
              directoryError.value ? h("p", {
                class: "admin-error",
                role: "alert"
              }, directoryError.value) : null,
              h("div", {
                class: "feishu-dir-filters"
              }, [
                h("input", {
                  type: "search",
                  placeholder: "搜索员工姓名、部门、职位或已绑定账号…",
                  value: directoryQuery.value,
                  onInput: (e) => (directoryQuery.value = e.target.value),
                }),
                h(
                  "select", {
                    value: directoryDeptFilter.value,
                    onChange: (e) => (directoryDeptFilter.value = e.target.value),
                  },
                  [
                    h("option", {
                      value: ""
                    }, `全部部门（${directoryUsers.value.length} 人）`),
                    ...directoryDepts.value.map((d) =>
                      h("option", {
                        value: d.open_department_id,
                        key: d.open_department_id
                      }, `${d.name} (${d.member_count})`)
                    ),
                  ]
                ),
              ]),
              directoryLoading.value ?
              h("p", {
                role: "status"
              }, "正在读取组织通讯录…") :
              h(
                "div", {
                  class: "feishu-dir-list"
                },
                filteredDirUsers.value.length === 0 ?
                [h("p", {
                  class: "feishu-empty"
                }, "没有匹配的通讯录员工。")] :
                filteredDirUsers.value.slice(0, 120).map((u) =>
                  h("div", {
                    class: "feishu-dir-row",
                    key: u.open_id
                  }, [
                    h("div", {
                      class: "feishu-user-cell"
                    }, [
                      u.avatar_url ?
                      h("img", {
                        class: "feishu-mini-avatar",
                        src: u.avatar_url,
                        alt: ""
                      }) :
                      h("span", {
                        class: "feishu-mini-avatar feishu-mini-fallback"
                      }, (u.name || "飞").slice(0, 1)),
                      h("div", {
                        class: "feishu-user-meta"
                      }, [
                        h("strong", null, u.name),
                        h("small", null, [(u.departments || []).join(" / "), u.job_title].filter(Boolean).join(" · ") || u.open_id),
                      ]),
                    ]),
                    h("div", {
                      class: "feishu-dir-right"
                    }, [
                      u.bound_username ?
                      h("span", {
                        class: "feishu-tag bound"
                      }, `已绑定：${u.bound_username}`) :
                      h("span", {
                        class: "feishu-tag"
                      }, "未授权"),
                      h(
                        "button", {
                          type: "button",
                          class: u.bound_username ? "button" : "button primary",
                          onClick: () => openAuthorizeDirUser(u),
                        },
                        u.bound_username ? "调整权限" : "授权开通"
                      ),
                    ]),
                  ])
                )
              ),
            ])
          );
        }

        bodyChildren.push(
          h("div", {
            class: "admin-table-wrap"
          }, [
            h("table", {
              class: "admin-table"
            }, [
              h("thead", null, [
                h("tr", null, [
                  h("th", {
                    scope: "col"
                  }, "账号"),
                  h("th", {
                    scope: "col"
                  }, "账号备注"),
                  h("th", {
                    scope: "col"
                  }, "SSO 绑定"),
                  h("th", {
                    scope: "col"
                  }, "状态"),
                  h("th", {
                    scope: "col"
                  }, "权限"),
                  h("th", {
                    scope: "col"
                  }, "操作"),
                ]),
              ]),
              h(
                "tbody",
                null,
                members.value.map((m) =>
                  h("tr", {
                    key: m.username
                  }, [
                    h("td", null, [
                      h("strong", null, m.username),
                      m.username === props.identity.user.username ? h("small", null, "当前账号") : null,
                    ]),
                    h("td", {
                      "data-label": "账号备注",
                      class: "account-remark"
                    }, m.remark || "—"),
                    h("td", {
                      "data-label": "SSO 绑定"
                    }, [
                      m.feishu_open_id ?
                      h("div", {
                        class: "feishu-bound-cell"
                      }, [
                        m.feishu_avatar_url ?
                        h("img", {
                          class: "feishu-mini-avatar sm",
                          src: m.feishu_avatar_url,
                          alt: ""
                        }) :
                        null,
                        h("span", {
                          class: "feishu-tag bound",
                          title: m.feishu_open_id
                        }, m.feishu_name || m.feishu_open_id.slice(0, 14) + "…"),
                      ]) :
                      h("span", {
                        class: "feishu-tag"
                      }, "未绑定"),
                    ]),
                    h("td", {
                      "data-label": "状态"
                    }, m.enabled ? "已启用" : "已停用"),
                    h("td", {
                      "data-label": "权限"
                    }, [
                      ...(m.permissions || []).slice(0, 6).map((pid) =>
                        h("span", {
                          key: pid,
                          class: "admin-badge"
                        }, permNameMap.value.get(pid) ?? pid)
                      ),
                      (m.permissions || []).length > 6 ? h("span", null, `+${m.permissions.length - 6}`) : null,
                      !(m.permissions || []).length ? h("span", null, "无权限") : null,
                    ]),
                    h("td", null, [
                      h("button", {
                        type: "button",
                        class: "button",
                        "data-edit": m.username,
                        onClick: () => openEdit(m)
                      }, "编辑"),
                    ]),
                  ])
                )
              ),
            ]),
          ])
        );
      }

      if (editorOpen.value) {
        const isCreateLike = editorMode.value === "create" || editorMode.value === "approve" || (editorMode.value === "directory" && !editingMember.value);
        const isFeishuAuto = editorMode.value === "approve" || editorMode.value === "directory";
        const headingTitle =
          editorMode.value === "create" ?
          "新建成员" :
          editorMode.value === "approve" ?
          `批准SSO 申请：${activeRequest.value?.name || activeRequest.value?.feishu_open_id}` :
          editorMode.value === "directory" ?
          `${editingMember.value ? "调整组织成员权限" : "开通组织成员"}：${activeDirUser.value?.name}` :
          editingMember.value?.username || "";

        const headingSub =
          editorMode.value === "edit" && editingMember.value ?
          `修订 v${editingMember.value.revision}。备注、状态、权限或SSO 绑定变更会使该成员重新登录。` :
          isFeishuAuto ?
          `将绑定 SSO 身份 ${formFeishuOpenId.value}，密码留空则自动生成随机密码（支持企业 SSO直接免登）。` :
          "创建后可立即登录，也可填写SSO Open ID 开通企业 SSO 免登。";

        const editorFields = [];
        if (isCreateLike) {
          editorFields.push(
            h("div", {
              class: "admin-fields"
            }, [
              h("label", null, [
                "登录账号",
                h("input", {
                  type: "text",
                  required: true,
                  maxlength: 64,
                  pattern: "[A-Za-z0-9][A-Za-z0-9_.\\-]{0,63}",
                  autocomplete: "off",
                  value: formUsername.value,
                  onInput: (e) => (formUsername.value = e.target.value),
                }),
              ]),
              h("label", null, [
                isFeishuAuto ? "初始密码（选填，留空仅企业 SSO 免登）" : "初始密码",
                h("input", {
                  type: "password",
                  required: !isFeishuAuto,
                  minlength: isFeishuAuto ? undefined : 6,
                  maxlength: 256,
                  autocomplete: "new-password",
                  placeholder: isFeishuAuto ? "留空则自动生成强密码" : "",
                  value: formPassword.value,
                  onInput: (e) => (formPassword.value = e.target.value),
                }),
              ]),
            ])
          );
        }

        editorFields.push(
          h("div", {
            class: "admin-fields"
          }, [
            h("label", null, [
              "账号备注（选填）",
              h("input", {
                name: "remark",
                type: "text",
                maxlength: 100,
                placeholder: "例如：张三 · 运营部",
                autocomplete: "off",
                value: formRemark.value,
                onInput: (e) => (formRemark.value = e.target.value),
              }),
            ]),
            h("label", null, [
              "SSO Open ID（选填，清空即解绑）",
              h("input", {
                name: "feishu_open_id",
                type: "text",
                maxlength: 128,
                placeholder: "例如：ou_xxxxxxxx",
                autocomplete: "off",
                disabled: isFeishuAuto,
                value: formFeishuOpenId.value,
                onInput: (e) => (formFeishuOpenId.value = e.target.value),
              }),
            ]),
          ])
        );

        editorFields.push(
          h("label", {
            class: "admin-check"
          }, [
            h("input", {
              type: "checkbox",
              checked: formEnabled.value,
              onChange: (e) => (formEnabled.value = e.target.checked),
            }),
            "允许此账号登录",
          ])
        );

        editorFields.push(
          h("fieldset", {
            class: "admin-permissions"
          }, [
            h("legend", null, "权限目录"),
            ...permGroups.value.map((group) =>
              h("section", {
                key: group.id
              }, [
                h("h3", null, group.name),
                ...group.permissions.map((perm) =>
                  h("label", {
                    key: perm.id,
                    class: "admin-check"
                  }, [
                    h("input", {
                      type: "checkbox",
                      value: perm.id,
                      checked: formPermissions.value.includes(perm.id),
                      onChange: (e) => togglePermission(perm.id, e.target.checked),
                    }),
                    h("span", null, [
                      perm.name,
                      perm.dependencies?.length ?
                      h("small", null, `依赖：${perm.dependencies.map((d) => permNameMap.value.get(d) ?? d).join("、")}`) :
                      null,
                    ]),
                  ])
                ),
              ])
            ),
          ])
        );

        if (conflict.value) {
          editorFields.push(
            h("p", {
              class: "admin-error",
              role: "alert"
            }, [
              "成员信息已变化，当前输入仍保留。",
              h("button", {
                type: "button",
                class: "button",
                onClick: reloadEditingMember
              }, "重新加载成员"),
            ])
          );
        }

        editorFields.push(
          h("div", {
            class: "admin-actions"
          }, [
            h(
              "button", {
                type: "submit",
                class: "button primary",
                disabled: saving.value
              },
              saving.value ? "保存中…" : editorMode.value === "approve" ? "批准并开通" : editorMode.value === "directory" ? "确认授权" : "保存成员"
            ),
            h("button", {
              type: "button",
              class: "button",
              onClick: () => (editorOpen.value = false)
            }, "取消"),
          ])
        );

        const editorSectionChildren = [
          h("div", {
            class: "admin-toolbar"
          }, [
            h("div", null, [h("h2", {
              id: "member-editor-heading"
            }, headingTitle), h("p", null, headingSub)]),
            h("button", {
              type: "button",
              class: "button",
              onClick: () => (editorOpen.value = false)
            }, "关闭"),
          ]),
          h("form", {
            "data-member-editor": "",
            onSubmit: submitEditor
          }, editorFields),
        ];

        if (editorMode.value === "edit" && editingMember.value) {
          editorSectionChildren.push(
            h("form", {
              class: "admin-reset",
              onSubmit: submitPasswordReset
            }, [
              h("h3", null, "重置登录密码"),
              h("label", null, [
                "新密码",
                h("input", {
                  type: "password",
                  required: true,
                  minlength: 6,
                  maxlength: 256,
                  autocomplete: "new-password",
                  value: resetPasswordVal.value,
                  onInput: (e) => (resetPasswordVal.value = e.target.value),
                }),
              ]),
              h("button", {
                type: "submit",
                class: "button",
                disabled: saving.value
              }, "重置密码"),
            ])
          );
        }

        bodyChildren.push(
          h("section", {
            class: "admin-editor",
            "aria-labelledby": "member-editor-heading"
          }, editorSectionChildren)
        );
      }

      return h("main", {
        class: "admin-page accounts-page"
      }, [
        h("header", {
          class: "admin-heading"
        }, headerChildren),
        ...bodyChildren,
      ]);
    };
  },
});

export {
  AccountsView as
  default
};