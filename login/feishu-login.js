(function () {
  const body = document.body;
  if (!body) return;

  const feishuConfigured = body.dataset.feishuConfigured === 'true';
  const appId = body.dataset.feishuAppId || '';
  const returnTo = body.dataset.returnTo || '/';
  const loggedOut = body.dataset.loggedOut === 'true';
  const initiallyUnbound = body.dataset.feishuUnbound === 'true';
  const hasServerError = body.dataset.hasError === 'true';

  if (!feishuConfigured) return;

  const statusBox = document.getElementById('feishu-status');
  const statusText = document.getElementById('feishu-status-text');
  const errBox = document.getElementById('feishu-client-error');
  const cookieHelp = document.getElementById('feishu-cookie-help');
  const openTabLink = document.getElementById('feishu-open-tab');
  const unboundCard = document.getElementById('feishu-unbound-card');
  const unboundAvatar = document.getElementById('feishu-unbound-avatar');
  const unboundInitial = document.getElementById('feishu-unbound-initial');
  const unboundName = document.getElementById('feishu-unbound-name');
  const bindTokenInput = document.getElementById('feishu-bind-token');
  const submitBtn = document.getElementById('password-submit-btn');
  const feishuBtn = document.getElementById('feishu-login-btn');
  const feishuBtnLabel = document.getElementById('feishu-btn-label');
  const retryBtn = document.getElementById('feishu-retry-btn');

  let busy = false;
  let popupPollTimer = null;

  function isInFeishu() {
    return /Lark|Feishu/i.test(navigator.userAgent) || Boolean(window.tt && (window.tt.requestAccess || window.tt.requestAuthCode)) || Boolean(window.h5sdk);
  }

  function isInIframe() {
    try {
      return window.self !== window.top;
    } catch (_) {
      return true;
    }
  }

  function setStatus(message) {
    if (!statusBox) return;
    if (message) {
      statusText.textContent = message;
      statusBox.hidden = false;
    } else {
      statusBox.hidden = true;
    }
  }

  function setError(message) {
    if (!errBox) return;
    if (message) {
      errBox.textContent = message;
      errBox.hidden = false;
    } else {
      errBox.hidden = true;
      errBox.textContent = '';
    }
  }

  function showUnbound(feishuUser, bindToken) {
    if (unboundCard) unboundCard.hidden = false;
    const name = (feishuUser && feishuUser.name) || 'SSO 用户';
    const avatar = (feishuUser && feishuUser.avatar_url) || '';
    if (unboundName) unboundName.textContent = name;
    if (avatar && unboundAvatar) {
      unboundAvatar.src = avatar;
      unboundAvatar.hidden = false;
      if (unboundInitial) unboundInitial.hidden = true;
    } else if (unboundInitial) {
      unboundInitial.textContent = name.slice(0, 1) || '飞';
      unboundInitial.hidden = false;
      if (unboundAvatar) unboundAvatar.hidden = true;
    }
    if (bindTokenInput && bindToken) {
      bindTokenInput.value = bindToken;
    }
    if (submitBtn) {
      submitBtn.innerHTML = '验证账号密码并绑定企业 SSO <span aria-hidden="true">→</span>';
    }
  }

  async function waitForSdk(timeoutMs) {
    const deadline = Date.now() + timeoutMs;
    while (Date.now() < deadline) {
      if (window.h5sdk || (window.tt && (window.tt.requestAccess || window.tt.requestAuthCode))) {
        return true;
      }
      await new Promise((r) => setTimeout(r, 80));
    }
    return Boolean(window.h5sdk || (window.tt && (window.tt.requestAccess || window.tt.requestAuthCode)));
  }

  async function initJsSdk() {
    const cleanUrl = window.location.href.split('#')[0];
    const resp = await fetch('/api/v1/platform/feishu/jsapi-config', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ url: cleanUrl }),
    });
    const data = await resp.json().catch(() => ({}));
    if (!resp.ok || !data.configured) {
      throw new Error((data.error && data.error.message) || '企业 SSO JS-SDK 签名初始化失败');
    }
    if (!window.h5sdk || typeof window.h5sdk.config !== 'function') {
      return { appId: data.appId || appId };
    }
    await new Promise((resolve, reject) => {
      let settled = false;
      const timer = setTimeout(() => {
        if (!settled) {
          settled = true;
          resolve();
        }
      }, 4500);
      window.h5sdk.config({
        appId: data.appId || appId,
        timestamp: data.timestamp,
        nonceStr: data.nonceStr,
        signature: data.signature,
        jsApiList: ['requestAccess', 'getUserInfo'],
        onSuccess: () => {
          if (!settled) {
            settled = true;
            clearTimeout(timer);
            resolve();
          }
        },
        onFail: (err) => {
          if (!settled) {
            settled = true;
            clearTimeout(timer);
            reject(new Error((err && (err.errMsg || err.message)) || '企业 SSO JSAPI 鉴权失败'));
          }
        },
      });
    });
    return { appId: data.appId || appId };
  }

  function requestFeishuAuthCode(targetAppId) {
    return new Promise((resolve, reject) => {
      if (window.tt && typeof window.tt.requestAccess === 'function') {
        window.tt.requestAccess({
          appID: targetAppId,
          scopeList: [],
          success: (res) => resolve({ code: res.code, authType: 'oauth_v2' }),
          fail: (err) => reject(new Error((err && (err.errMsg || err.message)) || '企业 SSO 授权失败')),
        });
        return;
      }
      if (window.tt && typeof window.tt.requestAuthCode === 'function') {
        window.tt.requestAuthCode({
          appId: targetAppId,
          success: (res) => resolve({ code: res.code, authType: 'oidc_v1' }),
          fail: (err) => reject(new Error((err && (err.errMsg || err.message)) || '企业 SSO 授权码获取失败')),
        });
        return;
      }
      reject(new Error('SDK_UNAVAILABLE'));
    });
  }

  async function verifySessionAndEnter(destination) {
    try {
      const check = await fetch('/api/v1/platform/session', {
        credentials: 'include',
        headers: { Accept: 'application/json' },
      });
      if (check.ok) {
        window.location.replace(destination || '/');
        return;
      }
    } catch (_) {
      // fall through
    }
    setStatus('');
    if (cookieHelp) {
      if (openTabLink) openTabLink.href = destination || '/';
      cookieHelp.hidden = false;
    } else {
      window.location.replace(destination || '/');
    }
  }

  function startOAuthFlow() {
    const oauthUrl = '/api/v1/platform/feishu/start?return_to=' + encodeURIComponent(returnTo);
    if (isInIframe()) {
      const popup = window.open(oauthUrl, '_blank', 'noopener');
      if (!popup) {
        try {
          window.top.location.href = oauthUrl;
          return;
        } catch (_) {
          window.location.assign(oauthUrl);
          return;
        }
      }
      setStatus('已在新窗口打开企业 SSO 授权，请完成登录后返回本页…');
      if (popupPollTimer) clearInterval(popupPollTimer);
      popupPollTimer = setInterval(async () => {
        try {
          const r = await fetch('/api/v1/platform/session', { credentials: 'include' });
          if (r.ok) {
            clearInterval(popupPollTimer);
            popupPollTimer = null;
            window.location.replace(returnTo || '/');
          }
        } catch (_) {}
      }, 1500);
      return;
    }
    window.location.assign(oauthUrl);
  }

  async function runFeishuSdkLogin(isAuto) {
    if (busy) return;
    busy = true;
    setError('');
    if (cookieHelp) cookieHelp.hidden = true;
    setStatus(isAuto ? '检测到企业客户端环境，正在自动登录…' : '正在唤起企业 SSO 授权…');
    if (feishuBtn) feishuBtn.disabled = true;

    try {
      const hasSdk = await waitForSdk(isAuto ? 2500 : 1500);
      if (!hasSdk) {
        if (isAuto) {
          setStatus('');
          return;
        }
        startOAuthFlow();
        return;
      }

      const cfg = await initJsSdk();
      const { code, authType } = await requestFeishuAuthCode(cfg.appId || appId);
      setStatus('正在验证SSO 身份…');
      const resp = await fetch('/api/v1/platform/feishu/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ code, auth_type: authType, return_to: returnTo }),
      });
      const data = await resp.json().catch(() => ({}));
      if (!resp.ok) {
        throw new Error((data.error && data.error.message) || data.detail || '企业 SSO 登录失败');
      }
      if (data.bound) {
        setStatus('企业 SSO 登录成功，正在进入平台…');
        await verifySessionAndEnter(data.destination || returnTo || '/');
        return;
      }
      setStatus('');
      showUnbound(data.feishu_user, data.bind_token);
    } catch (err) {
      setStatus('');
      const msg = err && err.message ? err.message : '企业 SSO 登录失败';
      if (msg === 'SDK_UNAVAILABLE') {
        if (!isAuto) {
          startOAuthFlow();
        }
        return;
      }
      if (!isAuto) {
        setError(msg);
      } else {
        // Silent fallback on auto-login failure (e.g. iframe without H5 SDK permission)
        setError('企业 SSO 自动免登未完成，请点击「使用企业 SSO 一键登录」或使用账号密码登录。');
      }
    } finally {
      busy = false;
      if (feishuBtn) feishuBtn.disabled = false;
    }
  }

  if (feishuBtn) {
    if (isInFeishu() && feishuBtnLabel) {
      feishuBtnLabel.textContent = '企业 SSO 一键免登';
    }
    feishuBtn.addEventListener('click', function () {
      if (isInFeishu()) {
        runFeishuSdkLogin(false);
      } else {
        startOAuthFlow();
      }
    });
  }

  if (retryBtn) {
    retryBtn.addEventListener('click', function () {
      if (isInFeishu()) {
        runFeishuSdkLogin(false);
      } else {
        startOAuthFlow();
      }
    });
  }

  // Auto-SSO inside Feishu client unless explicitly logged out / unbound / error displayed
  if (isInFeishu() && !loggedOut && !initiallyUnbound && !hasServerError) {
    runFeishuSdkLogin(true);
  }
})();
