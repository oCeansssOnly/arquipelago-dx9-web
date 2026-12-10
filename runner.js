/**
 * TalesOfPirateDX9 WebAssembly / WebGL 2 Browser Runner
 *
 * Bridges the real Emscripten `kop_client` (`Game.js` + `Game.wasm`) to:
 *  - Gateway HTTP/WS backend (`tools/web-gateway`)
 *  - Google & Discord OAuth + `/api/auth/wasm-ticket`
 *  - Parallel `/api/assets/boot-manifest` prefetcher + IndexedDB cache -> MEMFS
 *  - WebAudio `window.__TOP_AUDIO__` (AudioContext SFX + streaming <audio> BGM)
 *  - Desktop mouse/wheel/keyboard + Mobile touch/pinch/soft-keyboard input bridge
 */

const SESSION_TOKEN_KEY = 'arquipelago_session_token';
const SESSION_USER_KEY = 'arquipelago_session_user';
const GSI_SCRIPT_SRC = 'https://accounts.google.com/gsi/client';
const IDB_NAME = 'ArquipelagoWasmAssets';
const IDB_STORE = 'files';
const IDB_VERSION = 1;
const FETCH_CONCURRENCY = 12;

// Standard Tales of Pirates resolutions matching GlobalVar.h / user/system.ini (resolution=0..5)
const TOP_RESOLUTIONS = [
  { id: 0, w: 800, h: 600 },
  { id: 1, w: 1152, h: 648 },
  { id: 2, w: 1280, h: 720 },
  { id: 3, w: 1366, h: 768 },
  { id: 4, w: 1600, h: 900 },
  { id: 5, w: 1920, h: 1080 },
];

// ============================================================================
// DOM References
// ============================================================================
const dom = {
  canvas: document.getElementById('canvas'),
  mobileKbdInput: document.getElementById('mobile-kbd-input'),
  bootOverlay: document.getElementById('boot-overlay'),
  serverTitle: document.getElementById('server-title'),
  statusDot: document.getElementById('server-status-dot'),
  statusText: document.getElementById('server-status-text'),
  pingBadge: document.getElementById('server-ping-badge'),
  bootError: document.getElementById('boot-error'),
  authSection: document.getElementById('auth-section'),
  sessionCard: document.getElementById('session-card'),
  sessionName: document.getElementById('session-name'),
  sessionMeta: document.getElementById('session-meta'),
  btnLogout: document.getElementById('btn-logout'),
  btnPlaySession: document.getElementById('btn-play-session'),
  oauthButtons: document.getElementById('oauth-buttons'),
  googleBtnHost: document.getElementById('google-btn-host'),
  btnGoogleFallback: document.getElementById('btn-google-fallback'),
  btnDiscord: document.getElementById('btn-discord'),
  devBox: document.getElementById('dev-box'),
  devUser: document.getElementById('dev-user'),
  devPass: document.getElementById('dev-pass'),
  btnDevSkip: document.getElementById('btn-dev-skip'),
  loadingSection: document.getElementById('loading-section'),
  loadStage: document.getElementById('load-stage'),
  loadPercent: document.getElementById('load-percent'),
  loadBar: document.getElementById('load-bar'),
  loadFiles: document.getElementById('load-files'),
  loadBytes: document.getElementById('load-bytes'),
  btnRetry: document.getElementById('btn-retry'),
  btnToggleLog: document.getElementById('btn-toggle-log'),
  bootLog: document.getElementById('boot-log'),
  gatewayLabel: document.getElementById('gateway-label'),
  resolutionLabel: document.getElementById('resolution-label'),
  hudCorner: document.getElementById('hud-corner'),
  hudStats: document.getElementById('hud-stats'),
  hudPcActions: document.getElementById('hud-pc-actions'),
  hudFps: document.getElementById('hud-fps'),
  hudFrameMs: document.getElementById('hud-frame-ms'),
  hudPing: document.getElementById('hud-ping'),
  hudFetchDot: document.getElementById('hud-fetch-dot'),
  hudFetchCount: document.getElementById('hud-fetch-count'),
  btnOpenSettings: document.getElementById('btn-open-settings'),
  btnToggleAudio: document.getElementById('btn-toggle-audio'),
  btnToggleFullscreen: document.getElementById('btn-toggle-fullscreen'),
  touchOverlay: document.getElementById('touch-overlay'),
  mobTopCluster: document.getElementById('mob-top-cluster'),
  mobileKbdBar: document.getElementById('mobile-kbd-bar'),
  mobileKbdForm: document.getElementById('mobile-kbd-form'),
  mobileChatHistory: document.getElementById('mobile-chat-history'),
  btnKbdSend: document.getElementById('btn-kbd-send'),
  btnKbdCancel: document.getElementById('btn-kbd-cancel'),
  minimalChatFeed: document.getElementById('minimal-chat-feed'),
  immersiveChatPill: document.getElementById('immersive-chat-pill'),
  chatUnreadBadge: document.getElementById('chat-unread-badge'),
  btnCollapseChat: document.getElementById('btn-collapse-chat'),
  btnMobClosePopup: document.getElementById('btn-mob-close-popup'),
  btnMobSettings: document.getElementById('btn-mob-settings'),
  btnMobExtraFan: document.getElementById('btn-mob-extra-fan'),
  mobExtraTray: document.getElementById('mob-extra-tray'),
  mobExtraCount: document.getElementById('mob-extra-count'),
  mobileSlotPicker: document.getElementById('mobile-slot-picker'),
  pickerTitle: document.getElementById('picker-title'),
  pickerGrid: document.getElementById('picker-grid'),
  btnClosePicker: document.getElementById('btn-close-picker'),
  btnPickerClear: document.getElementById('btn-picker-clear'),
  mobRpgModal: document.getElementById('mob-rpg-modal'),
  rpgPaneStatus: document.getElementById('rpg-pane-status'),
  rpgPaneSkills: document.getElementById('rpg-pane-skills'),
  rpgPaneQuests: document.getElementById('rpg-pane-quests'),
  rpgSkillPoints: document.getElementById('rpg-skill-points'),
  rpgSkillsList: document.getElementById('rpg-skills-list'),
  rpgQuestsList: document.getElementById('rpg-quests-list'),
  rpgQuestDetail: document.getElementById('rpg-quest-detail'),
  btnCloseRpg: document.getElementById('btn-close-rpg'),
  btnRpgClassic: document.getElementById('btn-rpg-classic'),
  hudEditorOverlay: document.getElementById('hud-editor-overlay'),
  hudEditorLayer: document.getElementById('hud-editor-layer'),
  hudEditorToolbar: document.getElementById('hud-editor-toolbar'),
  hudEdDragGrip: document.getElementById('hud-ed-drag-grip'),
  hudEdSelectedName: document.getElementById('hud-ed-selected-name'),
  hudEdScaleWrap: document.getElementById('hud-ed-scale-wrap'),
  hudEdScale: document.getElementById('hud-ed-scale'),
  hudEdScaleVal: document.getElementById('hud-ed-scale-val'),
  btnHudEdFlip: document.getElementById('btn-hud-ed-flip'),
  btnHudEdReset: document.getElementById('btn-hud-ed-reset'),
  btnHudEdCancel: document.getElementById('btn-hud-ed-cancel'),
  btnHudEdSave: document.getElementById('btn-hud-ed-save'),
  btnOpenHudEditor: document.getElementById('btn-open-hud-editor'),
  btnRestoreTouchHud: document.getElementById('btn-restore-touch-hud'),
  portraitLockOverlay: document.getElementById('portrait-lock-overlay'),
  btnForceLandscape: document.getElementById('btn-force-landscape'),
  mobileJoystick: document.getElementById('mobile-joystick'),
  joyKnob: document.getElementById('joy-knob'),
  btnMobileAttack: document.getElementById('btn-mobile-attack'),
  settingsModal: document.getElementById('settings-modal'),
  btnCloseSettings: document.getElementById('btn-close-settings'),
  btnSettingsDone: document.getElementById('btn-settings-done'),
  btnSettingsReset: document.getElementById('btn-settings-reset'),
  settingsReloadBanner: document.getElementById('settings-reload-banner'),
  btnSettingsReload: document.getElementById('btn-settings-reload'),
  setAntialias: document.getElementById('set-antialias'),
  setShowStats: document.getElementById('set-show-stats'),
  setGroundMark: document.getElementById('set-ground-mark'),
  setEffects: document.getElementById('set-effects'),
  setApparel: document.getElementById('set-apparel'),
  setMounts: document.getElementById('set-mounts'),
  setBars: document.getElementById('set-bars'),
  setTouchHud: document.getElementById('set-touch-hud'),
  setHudOpacity: document.getElementById('set-hud-opacity'),
  setHudOpacityVal: document.getElementById('set-hud-opacity-val'),
  setMusicVol: document.getElementById('set-music-vol'),
  setMusicVal: document.getElementById('set-music-val'),
  setSfxVol: document.getElementById('set-sfx-vol'),
  setSfxVal: document.getElementById('set-sfx-val'),
};

// ============================================================================
// Persistent Player Settings (PC & Mobile: FPS Cap, Resolution Scale, Graphics, HUD, Audio)
// ============================================================================
const SETTINGS_KEY = 'arquipelago_player_settings_v1';
const MOBILE_UI_PRESETS = {
  large:   { id: 1, w: 864,  h: 486 },
  comfort: { id: 1, w: 960,  h: 540 },
  compact: { id: 1, w: 1152, h: 648 },
};

function getDefaultSettings() {
  const mobile = isMobileViewport();
  return {
    fpsCap: 60, // 30, 60, or 0 (unlimited)
    renderScale: 1.0,
    textureLod: 0, // 0=Alta, 1=Média, 2=Baixa
    antialias: !mobile, // MSAA on by default on PC, off on mobile for max 60 FPS headroom
    showStats: true, // FPS / frame ms / Ping badge (configurable in Settings for PC & Mobile)
    groundMark: true,
    effects: true,
    apparel: true,
    showMounts: true,
    showBars: true,
    mobileUiSize: 'comfort', // 'large' | 'comfort' | 'compact'
    hudOpacity: 90,
    chatMode: mobile ? 'minimal' : 'default', // 'minimal' | 'default' | 'immersive'
    pcControlMode: 'wasd', // 'wasd' | 'classic'
    musicVol: 6,
    sfxVol: 6,
  };
}

function loadPlayerSettings() {
  const def = getDefaultSettings();
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (!raw) return def;
    const parsed = JSON.parse(raw);
    return { ...def, ...(parsed && typeof parsed === 'object' ? parsed : {}) };
  } catch {
    return def;
  }
}

function savePlayerSettings(s) {
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(s));
  } catch {}
}

let bootAntialiasSnapshot = null;
let bootMobileUiSnapshot = null;

// ============================================================================
// App State
// ============================================================================
const state = {
  config: {
    gatewayUrl: '',
    googleClientId: '',
    discordClientId: '',
    serverName: 'Arquipélago DX9',
    gameJsUrl: './Game.js',
  },
  user: null,
  sessionToken: null,
  isLocalDev: false,
  booting: false,
  running: false,
  module: null,
  wasmApi: null,
  chosenRes: TOP_RESOLUTIONS[2],
  touchMode: 'left', // 'left' | 'right' | 'camera'
  touchEnabled: false,
  statsVisible: true,
  audioMuted: false,
  vfsFetchCount: 0,
  vfsActiveFetches: 0,
  pingMs: null,
  lastBootOptions: null,
  settings: null,
  skillPage: 0, // 0 => F1-F6, 1 => F7-F12
  fastbarEditMode: false,
};

// ============================================================================
// Logging & UI Helpers
// ============================================================================
const logLines = [];

function appendLog(msg) {
  const ts = new Date().toLocaleTimeString('pt-BR', { hour12: false });
  const line = `[${ts}] ${msg}`;
  logLines.push(line);
  if (logLines.length > 250) logLines.shift();
  dom.bootLog.textContent = logLines.join('\n');
  dom.bootLog.scrollTop = dom.bootLog.scrollHeight;
}

function showError(msg) {
  if (!msg) {
    dom.bootError.classList.add('hidden');
    dom.bootError.textContent = '';
    return;
  }
  dom.bootError.textContent = msg;
  dom.bootError.classList.remove('hidden');
  appendLog(`ERRO: ${msg}`);
}

function setProgress(stage, pct, filesText, bytesText) {
  const clamped = Math.max(0, Math.min(100, Math.round(pct)));
  dom.loadStage.textContent = stage;
  dom.loadPercent.textContent = `${clamped}%`;
  dom.loadBar.style.width = `${clamped}%`;
  if (filesText !== undefined) dom.loadFiles.textContent = filesText;
  if (bytesText !== undefined) dom.loadBytes.textContent = bytesText;
}

function formatMB(bytes) {
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function isTouchDevice() {
  const hasCoarse = Boolean(window.matchMedia?.('(pointer: coarse)').matches);
  const hasFine = Boolean(window.matchMedia?.('(pointer: fine)').matches);
  if (hasCoarse && !hasFine) return true;
  return /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent || '');
}

function isMobileViewport() {
  const params = new URLSearchParams(window.location.search);
  if (params.get('mobile') === '1') return true;
  if (params.get('mobile') === '0') return false;
  return isTouchDevice();
}

function chooseBestResolution() {
  const vw = Math.max(320, window.innerWidth || 1280);
  const vh = Math.max(240, window.innerHeight || 720);
  const mobile = isMobileViewport();

  // Mobile ALWAYS uses widescreen 16:9 scaled cleanly for thumb-friendly native-sized UI
  if (mobile) {
    const s = state.settings || loadPlayerSettings();
    return MOBILE_UI_PRESETS[s.mobileUiSize] || MOBILE_UI_PRESETS.comfort;
  }

  const targetW = vw;
  const targetH = vh;
  let best = (targetW >= 960) ? TOP_RESOLUTIONS[2] : TOP_RESOLUTIONS[1]; // 1280x720 widescreen default on desktop
  for (const r of TOP_RESOLUTIONS) {
    if (r.w >= best.w && r.w <= targetW + 64 && r.h <= targetH + 140) {
      best = r;
    }
  }
  return best;
}

async function enterMobileLandscapeFullscreen() {
  if (!isMobileViewport()) return;
  try {
    if (!document.fullscreenElement) {
      const el = document.documentElement;
      if (el.requestFullscreen) {
        await el.requestFullscreen({ navigationUI: 'hide' }).catch(() => el.requestFullscreen().catch(() => {}));
      } else if (el.webkitRequestFullscreen) {
        el.webkitRequestFullscreen();
      }
    }
  } catch {
    // Ignore if browser rejects fullscreen outside gesture
  }
  try {
    if (screen.orientation && typeof screen.orientation.lock === 'function') {
      await screen.orientation.lock('landscape').catch(() => {});
    }
  } catch {
    // Ignore on iOS Safari / browsers that restrict orientation.lock
  }
  updatePortraitLockOverlay();
}

function updatePortraitLockOverlay() {
  if (!dom.portraitLockOverlay) return;
  const mobile = isMobileViewport();
  const inPortrait = window.innerHeight > window.innerWidth;
  // Enforce landscape-only once boot/play starts on mobile devices
  const shouldLock = mobile && (state.booting || state.running) && inPortrait;
  dom.portraitLockOverlay.classList.toggle('hidden', !shouldLock);
}

function stripTrailingSlash(url) {
  return String(url || '').replace(/\/+$/, '');
}

function httpToWsBase(httpBase) {
  try {
    const u = new URL(httpBase, window.location.origin);
    u.protocol = u.protocol === 'https:' ? 'wss:' : 'ws:';
    return stripTrailingSlash(u.toString());
  } catch {
    const proto = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
    return `${proto}//${window.location.host}`;
  }
}

// ============================================================================
// Configuration Loader
// ============================================================================
const IS_PLAY_SUBROUTE = /\/play\/?$/i.test(window.location.pathname);
const SITE_ROOT = IS_PLAY_SUBROUTE ? '../' : './';

async function loadConfig() {
  const params = new URLSearchParams(window.location.search);
  let fileCfg = {};
  try {
    const res = await fetch(`${SITE_ROOT}config.json`, { cache: 'no-store' });
    if (res.ok) {
      fileCfg = await res.json();
    }
  } catch {
    // Optional config.json
  }

  const queryGateway = params.get('gateway') || params.get('api');
  const gatewayUrl = stripTrailingSlash(
    queryGateway || fileCfg.gatewayUrl || fileCfg.apiBaseUrl || window.location.origin,
  );

  let rawGameJsUrl = params.get('gameJs') || fileCfg.gameJsUrl || './Game.js';
  if (IS_PLAY_SUBROUTE && rawGameJsUrl.startsWith('./')) {
    rawGameJsUrl = `../${rawGameJsUrl.slice(2)}`;
  }

  state.config = {
    gatewayUrl,
    googleClientId: params.get('googleClientId') || fileCfg.googleClientId || '',
    discordClientId: params.get('discordClientId') || fileCfg.discordClientId || '',
    serverName: fileCfg.serverName || 'Arquipélago DX9',
    gameJsUrl: rawGameJsUrl,
  };

  const host = window.location.hostname;
  state.isLocalDev =
    host === 'localhost' ||
    host === '127.0.0.1' ||
    host === '[::1]' ||
    host.endsWith('.local') ||
    params.get('dev') === '1';

  dom.serverTitle.textContent = state.config.serverName;
  dom.gatewayLabel.textContent = `Gateway: ${gatewayUrl.replace(/^https?:\/\//, '')}`;
  state.chosenRes = chooseBestResolution();
  dom.resolutionLabel.textContent = `${state.chosenRes.w}×${state.chosenRes.h} · WebGL 2`;

  if (state.isLocalDev) {
    dom.devBox.classList.remove('hidden');
  }
}

// ============================================================================
// Gateway Health Check
// ============================================================================
async function checkGatewayHealth() {
  const start = performance.now();
  try {
    const res = await fetch(`${state.config.gatewayUrl}/api/health`, { cache: 'no-store' });
    const ms = Math.max(1, Math.round(performance.now() - start));
    state.pingMs = ms;
    dom.pingBadge.textContent = `${ms} ms`;
    dom.hudPing.textContent = String(ms);

    if (!res.ok) {
      dom.statusDot.className = 'status-dot offline';
      dom.statusText.textContent = `Gateway HTTP ${res.status}`;
      return null;
    }

    const data = await res.json();
    if (data.serverName) {
      dom.serverTitle.textContent = data.serverName;
    }
    const online = Boolean(data.ok || data.gateOnline);
    dom.statusDot.className = `status-dot ${online ? 'online' : 'offline'}`;
    if (data.gateOnline && data.sqlOnline) {
      dom.statusText.textContent = 'Servidor Online — Gate & SQL ativos';
    } else if (data.gateOnline) {
      dom.statusText.textContent = 'Gate Online (SQL offline)';
    } else {
      dom.statusText.textContent = 'Servidor de jogo offline';
    }
    return data;
  } catch {
    dom.statusDot.className = 'status-dot offline';
    dom.statusText.textContent = 'Gateway inacessível';
    dom.pingBadge.textContent = '-- ms';
    return null;
  }
}

// ============================================================================
// OAuth (Google GSI + Discord Implicit + /api/me + /api/auth/wasm-ticket)
// ============================================================================
function normalizeUser(raw, fallbackToken = '', fallbackProvider = 'google') {
  const u = raw?.user && typeof raw.user === 'object' ? raw.user : raw || {};
  const provider = String(u.provider || raw?.provider || fallbackProvider).toLowerCase() === 'discord'
    ? 'discord'
    : 'google';
  const displayName = String(
    u.displayName || u.name || u.username || u.global_name || raw?.displayName || 'Navegador',
  );
  const gameAccount = String(
    u.gameAccount || u.account || u.accountName || raw?.gameAccount || displayName,
  );
  const sessionToken = String(raw?.sessionToken || raw?.token || u.sessionToken || fallbackToken);
  return {
    id: String(u.id || u.sub || gameAccount),
    provider,
    displayName,
    gameAccount,
    sessionToken,
  };
}

function saveSession(user) {
  state.user = user;
  state.sessionToken = user ? user.sessionToken : null;
  if (user && user.sessionToken) {
    localStorage.setItem(SESSION_TOKEN_KEY, user.sessionToken);
    localStorage.setItem(SESSION_USER_KEY, JSON.stringify(user));
  } else {
    localStorage.removeItem(SESSION_TOKEN_KEY);
    localStorage.removeItem(SESSION_USER_KEY);
  }
  renderAuthState();
}

function renderAuthState() {
  if (state.user) {
    dom.sessionName.textContent = state.user.displayName;
    const prov = state.user.provider === 'discord' ? 'Discord' : 'Google';
    dom.sessionMeta.textContent = `${prov} · Conta: ${state.user.gameAccount}`;
    dom.sessionCard.classList.remove('hidden');
    dom.btnPlaySession.classList.remove('hidden');
    dom.oauthButtons.classList.add('hidden');
  } else {
    dom.sessionCard.classList.add('hidden');
    dom.btnPlaySession.classList.add('hidden');
    dom.oauthButtons.classList.remove('hidden');
  }
}

function consumeDiscordHashToken() {
  const hash = window.location.hash;
  if (!hash || !hash.includes('access_token=')) return null;
  const params = new URLSearchParams(hash.slice(1));
  const token = params.get('access_token');
  if (token) {
    window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}`);
  }
  return token;
}

async function exchangeDiscordToken(accessToken) {
  const res = await fetch(`${state.config.gatewayUrl}/api/auth/discord`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ accessToken }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || `Falha Discord (HTTP ${res.status})`);
  }
  return normalizeUser(data, '', 'discord');
}

async function exchangeGoogleIdToken(idToken) {
  const res = await fetch(`${state.config.gatewayUrl}/api/auth/google`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ idToken }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || `Falha Google (HTTP ${res.status})`);
  }
  return normalizeUser(data, '', 'google');
}

async function restoreAuthSession() {
  const discordToken = consumeDiscordHashToken();
  if (discordToken) {
    appendLog('Autenticando retorno OAuth do Discord...');
    try {
      const user = await exchangeDiscordToken(discordToken);
      saveSession(user);
      appendLog(`Login Discord concluído (${user.gameAccount}).`);
      return;
    } catch (err) {
      showError(err instanceof Error ? err.message : 'Erro ao autenticar com Discord.');
    }
  }

  const savedToken = localStorage.getItem(SESSION_TOKEN_KEY);
  if (!savedToken) {
    renderAuthState();
    return;
  }

  try {
    const res = await fetch(`${state.config.gatewayUrl}/api/me`, {
      headers: { Authorization: `Bearer ${savedToken}` },
    });
    if (res.ok) {
      const data = await res.json();
      saveSession(normalizeUser(data, savedToken));
      return;
    }
    if (res.status === 401 || res.status === 403) {
      saveSession(null);
      return;
    }
  } catch {
    // Fallback to cached profile if offline
    try {
      const cached = JSON.parse(localStorage.getItem(SESSION_USER_KEY) || 'null');
      if (cached && cached.sessionToken) {
        state.user = cached;
        state.sessionToken = cached.sessionToken;
        renderAuthState();
        return;
      }
    } catch {
      // ignore
    }
  }
  renderAuthState();
}

function loadGoogleGsiScript() {
  if (window.google?.accounts?.id) return Promise.resolve();
  return new Promise((resolve, reject) => {
    const existing = document.querySelector(`script[src="${GSI_SCRIPT_SRC}"]`);
    if (existing) {
      existing.addEventListener('load', () => resolve(), { once: true });
      existing.addEventListener('error', () => reject(new Error('Falha ao carregar Google Sign-In')), { once: true });
      return;
    }
    const script = document.createElement('script');
    script.src = GSI_SCRIPT_SRC;
    script.async = true;
    script.defer = true;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error('Falha ao carregar Google Sign-In'));
    document.head.appendChild(script);
  });
}

async function initGoogleSignIn() {
  if (!state.config.googleClientId) {
    dom.googleBtnHost.classList.add('hidden');
    return;
  }
  try {
    await loadGoogleGsiScript();
    const gsi = window.google?.accounts?.id;
    if (!gsi) throw new Error('GSI indisponível');

    gsi.initialize({
      client_id: state.config.googleClientId,
      ux_mode: 'popup',
      callback: async (response) => {
        if (!response.credential) {
          showError('Credencial Google não recebida.');
          return;
        }
        showError('');
        try {
          const user = await exchangeGoogleIdToken(response.credential);
          saveSession(user);
          await startBootSequence({ mode: 'oauth' });
        } catch (err) {
          showError(err instanceof Error ? err.message : 'Erro no login Google.');
        }
      },
    });

    dom.googleBtnHost.innerHTML = '';
    gsi.renderButton(dom.googleBtnHost, {
      theme: 'filled_black',
      size: 'large',
      text: 'signin_with',
      shape: 'rectangular',
      width: Math.min(360, Math.max(240, dom.googleBtnHost.clientWidth || 320)),
      locale: 'pt-BR',
    });
  } catch {
    dom.btnGoogleFallback.classList.remove('hidden');
    dom.btnGoogleFallback.addEventListener('click', () => {
      window.google?.accounts?.id?.prompt?.();
    });
  }
}

function startDiscordOAuth() {
  if (!state.config.discordClientId) {
    showError('Discord Client ID não configurado em config.json.');
    return;
  }
  const redirectUri = `${window.location.origin}${window.location.pathname}`;
  const url =
    `https://discord.com/oauth2/authorize` +
    `?client_id=${encodeURIComponent(state.config.discordClientId)}` +
    `&response_type=token` +
    `&redirect_uri=${encodeURIComponent(redirectUri)}` +
    `&scope=identify`;
  window.location.assign(url);
}

async function fetchWasmTicket(sessionToken) {
  const res = await fetch(`${state.config.gatewayUrl}/api/auth/wasm-ticket`, {
    method: 'GET',
    headers: { Authorization: `Bearer ${sessionToken}` },
    cache: 'no-store',
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || `Erro ao obter credenciais WASM (HTTP ${res.status})`);
  }
  const username = data.account || data.username || '';
  const password = data.password || '';
  if (!username || !password) {
    throw new Error('Gateway retornou ticket WASM incompleto.');
  }
  return {
    username,
    password,
    region: '1',
    server: '1',
    displayName: data.displayName || username,
  };
}

// ============================================================================
// IndexedDB Asset Cache (Optional Fast Local Cache)
// ============================================================================
class AssetCacheDB {
  constructor() {
    this.db = null;
    this.pendingWrites = [];
    this.deferredLargeWrites = [];
    this.flushTimer = null;
    this.hooksInstalled = false;
  }

  installDeferredFlushHooks() {
    if (this.hooksInstalled) return;
    this.hooksInstalled = true;
    const flushLarge = () => {
      if (!this.db || this.deferredLargeWrites.length === 0) return;
      const items = this.deferredLargeWrites.splice(0, 6);
      try {
        const tx = this.db.transaction(IDB_STORE, 'readwrite');
        const store = tx.objectStore(IDB_STORE);
        for (const rec of items) store.put(rec);
      } catch {}
    };
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) flushLarge();
    });
    window.addEventListener('pagehide', flushLarge);
  }

  queuePut(key, bytes, size, relPath = '') {
    if (!this.db || !(bytes instanceof Uint8Array)) return;
    this.installDeferredFlushHooks();
    const rec = { key, relPath, size, data: bytes, ts: Date.now() };
    // Never structured-clone multi-megabyte maps into LevelDB during active gameplay frames!
    if (bytes.byteLength > 4 * 1024 * 1024) {
      if (this.deferredLargeWrites.length < 12) {
        this.deferredLargeWrites.push(rec);
      }
      return;
    }
    this.pendingWrites.push(rec);
    if (!this.flushTimer) {
      this.flushTimer = setTimeout(() => {
        this.flushTimer = null;
        this.scheduleIdleFlush();
      }, 3000);
    }
  }

  scheduleIdleFlush() {
    const run = () => this.flushWrites();
    if (typeof window.requestIdleCallback === 'function') {
      window.requestIdleCallback(run, { timeout: 2000 });
    } else {
      setTimeout(run, 100);
    }
  }

  flushWrites() {
    if (!this.db || this.pendingWrites.length === 0) return;
    // Cap each IndexedDB transaction to <= 8 small files and <= 1.2 MB to prevent main-thread pauses
    const batch = [];
    let batchBytes = 0;
    while (this.pendingWrites.length > 0 && batch.length < 8) {
      const next = this.pendingWrites[0];
      if (batch.length > 0 && batchBytes + next.data.byteLength > 1200 * 1024) break;
      batch.push(this.pendingWrites.shift());
      batchBytes += next.data.byteLength;
    }
    if (batch.length === 0) return;
    try {
      const tx = this.db.transaction(IDB_STORE, 'readwrite');
      const store = tx.objectStore(IDB_STORE);
      for (const rec of batch) {
        store.put(rec);
      }
      if (this.pendingWrites.length > 0) {
        tx.oncomplete = () => {
          this.flushTimer = setTimeout(() => {
            this.flushTimer = null;
            this.scheduleIdleFlush();
          }, 1200);
        };
      }
    } catch {
      // Ignore quota / private mode errors
    }
  }

  async open() {
    if (!('indexedDB' in window)) return false;
    try {
      this.db = await new Promise((resolve, reject) => {
        const req = indexedDB.open(IDB_NAME, IDB_VERSION);
        req.onupgradeneeded = () => {
          const db = req.result;
          if (!db.objectStoreNames.contains(IDB_STORE)) {
            db.createObjectStore(IDB_STORE, { keyPath: 'key' });
          }
        };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
      });
      return true;
    } catch {
      this.db = null;
      return false;
    }
  }

  async get(key, expectedSize) {
    if (!this.db) return null;
    try {
      const rec = await new Promise((resolve) => {
        const tx = this.db.transaction(IDB_STORE, 'readonly');
        const req = tx.objectStore(IDB_STORE).get(key);
        req.onsuccess = () => resolve(req.result || null);
        req.onerror = () => resolve(null);
      });
      if (!rec || !(rec.data instanceof Uint8Array)) return null;
      if (typeof expectedSize === 'number' && rec.size !== expectedSize) return null;
      return rec.data;
    } catch {
      return null;
    }
  }

  async put(key, bytes, size, relPath = '') {
    if (!this.db) return;
    try {
      await new Promise((resolve) => {
        const tx = this.db.transaction(IDB_STORE, 'readwrite');
        tx.objectStore(IDB_STORE).put({ key, relPath, size, data: bytes, ts: Date.now() });
        tx.oncomplete = () => resolve();
        tx.onerror = () => resolve();
      });
    } catch {
      // Ignore quota / private mode errors
    }
  }

  async loadCachedExtras(alreadyLoadedLower, maxTotalBytes) {
    if (!this.db) return new Map();
    const extras = new Map();
    let usedBytes = 0;
    try {
      await new Promise((resolve) => {
        const tx = this.db.transaction(IDB_STORE, 'readonly');
        const req = tx.objectStore(IDB_STORE).openCursor();
        req.onsuccess = () => {
          const cursor = req.result;
          if (!cursor) {
            resolve();
            return;
          }
          const rec = cursor.value;
          if (
            rec &&
            typeof rec.key === 'string' &&
            rec.key.startsWith('v1::') &&
            rec.data instanceof Uint8Array
          ) {
            const relLower = rec.key.slice(4);
            if (
              relLower &&
              !alreadyLoadedLower.has(relLower) &&
              usedBytes + rec.data.byteLength <= maxTotalBytes
            ) {
              const canonical =
                (window.__TOP_ASSET_INDEX__ && window.__TOP_ASSET_INDEX__[relLower]) ||
                rec.relPath ||
                relLower;
              extras.set(canonical, rec.data);
              usedBytes += rec.data.byteLength;
            }
          }
          cursor.continue();
        };
        req.onerror = () => resolve();
      });
    } catch {
      // Ignore cursor errors
    }
    return extras;
  }
}

let activeAssetCache = null;

// ============================================================================
// Boot Asset Prefetcher + MEMFS Hydrator
// ============================================================================
async function prefetchBootAssets(assetBase) {
  setProgress('Carregando manifesto de assets...', 4, '0 / 0 arquivos', '0.00 MB');
  appendLog(`Consultando ${state.config.gatewayUrl}/api/assets/boot-manifest`);

  const [manifestRes, indexRes] = await Promise.all([
    fetch(`${state.config.gatewayUrl}/api/assets/boot-manifest`, { cache: 'no-store' }),
    fetch(`${state.config.gatewayUrl}/api/assets/index`, { cache: 'default' }).catch(() => null),
  ]);
  if (!manifestRes.ok) {
    throw new Error(`Falha ao buscar boot-manifest (HTTP ${manifestRes.status})`);
  }
  const manifest = await manifestRes.json();
  if (indexRes && indexRes.ok) {
    try {
      const idxData = await indexRes.json();
      if (Array.isArray(idxData.files) && idxData.files.length > 0) {
        const idxMap = Object.create(null);
        for (const p of idxData.files) {
          if (typeof p === 'string') idxMap[p.toLowerCase()] = p;
        }
        window.__TOP_ASSET_INDEX__ = idxMap;
        appendLog(`Índice de assets carregado: ${idxData.files.length} arquivos.`);
      }
    } catch {
      // Optional asset index
    }
  }
  const files = Array.isArray(manifest.files) ? manifest.files : [];
  const totalFiles = files.length;
  const totalBytes = Number(manifest.totalBytes || 0);

  // Build lowercase -> canonical path map for topcompat_vfs.cpp
  const pathMap = Object.create(null);
  for (const entry of files) {
    if (entry && typeof entry.path === 'string') {
      pathMap[entry.path.toLowerCase()] = entry.path;
    }
  }
  window.__TOP_ASSET_MANIFEST__ = pathMap;
  appendLog(`Manifesto recebido: ${totalFiles} arquivos (${formatMB(totalBytes)}).`);

  const cache = new AssetCacheDB();
  const cacheReady = await cache.open();
  activeAssetCache = cacheReady ? cache : null;
  const downloaded = new Map(); // relPath -> Uint8Array
  const downloadedLower = new Set();

  let completedFiles = 0;
  let completedBytes = 0;
  let cacheHits = 0;
  let failedCount = 0;
  let cursor = 0;

  const updateUi = () => {
    const ratio = totalBytes > 0
      ? completedBytes / totalBytes
      : totalFiles > 0
        ? completedFiles / totalFiles
        : 1;
    const pct = 5 + ratio * 75; // 5%..80% reserved for boot assets
    setProgress(
      'Baixando arquivos essenciais...',
      pct,
      `${completedFiles} / ${totalFiles} arquivos${cacheHits > 0 ? ` (${cacheHits} cache)` : ''}`,
      `${formatMB(completedBytes)} / ${formatMB(totalBytes)}`,
    );
  };

  async function fetchOne(entry) {
    const relPath = entry.path;
    const size = Number(entry.size || 0);
    const relLower = relPath.toLowerCase();
    const cacheKey = `v1::${relLower}`;

    if (cacheReady) {
      const cached = await cache.get(cacheKey, size);
      if (cached) {
        downloaded.set(relPath, cached);
        downloadedLower.add(relLower);
        cacheHits++;
        completedFiles++;
        completedBytes += size || cached.byteLength;
        updateUi();
        return;
      }
    }

    const encodedPath = relPath.split('/').map(encodeURIComponent).join('/');
    const url = `${assetBase}/${encodedPath}`;

    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        const res = await fetch(url);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const buf = await res.arrayBuffer();
        const bytes = new Uint8Array(buf);
        downloaded.set(relPath, bytes);
        downloadedLower.add(relLower);
        if (cacheReady && bytes.byteLength <= 60 * 1024 * 1024) {
          cache.put(cacheKey, bytes, size || bytes.byteLength, relPath);
        }
        completedFiles++;
        completedBytes += size || bytes.byteLength;
        updateUi();
        return;
      } catch {
        if (attempt === 1) {
          failedCount++;
          completedFiles++;
          completedBytes += size;
          updateUi();
        }
      }
    }
  }

  async function worker() {
    while (cursor < totalFiles) {
      const idx = cursor++;
      await fetchOne(files[idx]);
    }
  }

  const workers = [];
  const count = Math.min(FETCH_CONCURRENCY, Math.max(1, totalFiles));
  for (let i = 0; i < count; i++) {
    workers.push(worker());
  }
  await Promise.all(workers);

  // Hydrate previously visited world assets (maps, buildings, NPCs, textures) straight from IndexedDB
  if (cacheReady) {
    const extraBudget = isMobileViewport() ? 85 * 1024 * 1024 : 180 * 1024 * 1024;
    const extras = await cache.loadCachedExtras(downloadedLower, extraBudget);
    for (const [relPath, bytes] of extras.entries()) {
      downloaded.set(relPath, bytes);
    }
    if (extras.size > 0) {
      appendLog(`Cache local: +${extras.size} arquivos de áreas anteriores restaurados instantaneamente.`);
    }
  }

  appendLog(
    `Assets baixados: ${downloaded.size}/${totalFiles} (${cacheHits} do cache, ${failedCount} falhas).`,
  );
  return downloaded;
}

// ============================================================================
// Background Async Asset Streaming Prefetcher (Eliminates Main-Thread Sync XHR Stutters!)
// ============================================================================
let bgPrefetchStarted = false;

function startBackgroundPrefetcher(FS, assetBase) {
  if (bgPrefetchStarted || !FS) return;
  bgPrefetchStarted = true;

  const mobile = isMobileViewport();
  const assetIndex = window.__TOP_ASSET_INDEX__ || Object.create(null);
  const queued = new Set();
  const written = new Set();
  const highPriority = [];
  const lowPriority = [];
  const createdDirs = new Set();

  function ensureDir(dir) {
    if (!dir || dir === '/' || dir === '.' || createdDirs.has(dir)) return;
    try {
      FS.mkdirTree(dir);
    } catch {}
    createdDirs.add(dir);
  }

  function existsInMemfs(relPath) {
    const clean = relPath.replace(/\\/g, '/').replace(/^\/+/, '');
    if (written.has(clean.toLowerCase())) return true;
    try {
      const info = FS.analyzePath(clean);
      if (info && info.exists) {
        written.add(clean.toLowerCase());
        return true;
      }
    } catch {}
    return false;
  }

  function enqueue(rawPath, priority = 'low') {
    if (!rawPath || typeof rawPath !== 'string') return;
    const low = rawPath.replace(/\\/g, '/').replace(/^\/+/, '').toLowerCase();
    const canonical = assetIndex[low];
    if (!canonical) return;
    if (queued.has(low) || existsInMemfs(canonical)) return;
    queued.add(low);
    if (priority === 'high') {
      highPriority.push(canonical);
    } else {
      lowPriority.push(canonical);
    }
  }

  // Expose IndexedDB async batched persister for any remaining sync-XHR hits
  window.__TOP_CACHE_PUT__ = (relPath, bytes) => {
    if (!relPath || !(bytes instanceof Uint8Array)) return;
    const low = relPath.replace(/\\/g, '/').replace(/^\/+/, '').toLowerCase();
    written.add(low);
    if (activeAssetCache && bytes.byteLength <= 60 * 1024 * 1024) {
      activeAssetCache.queuePut(`v1::${low}`, bytes, bytes.byteLength, relPath);
    }
  };

  // Expose sibling prefetcher triggered whenever C++ opens an uncached asset
  const boostedPrefixes = new Set();
  window.__TOP_ON_DEMAND_FETCH__ = (relPath) => {
    if (!relPath || typeof relPath !== 'string') return;
    const low = relPath.replace(/\\/g, '/').replace(/^\/+/, '').toLowerCase();
    // Character animation -> prefetch matching character models & textures in 1 batch
    const animMatch = low.match(/^animation\/(\d{4})\.lab$/);
    if (animMatch) {
      const prefix = animMatch[1];
      for (const k of Object.keys(assetIndex)) {
        if (k.startsWith(`model/character/${prefix}`) || k.startsWith(`texture/character/${prefix}`)) {
          enqueue(k, 'high');
        }
      }
      return;
    }
    // Map entry (garner, darkblue/Icicle, magicsea/Shaitan, etc.) -> prefetch .obj, .rbo, minimap .pk
    const mapMatch = low.match(/^map\/([^/]+)\.map$/);
    if (mapMatch) {
      const m = mapMatch[1];
      enqueue(`map/${m}.obj`, 'high');
      enqueue(`map/${m}.rbo`, 'high');
      enqueue(`texture/minimap/${m}/${m}.pk`, 'high');
      return;
    }
    // Scene building/texture prefix (e.g. bs- in Icicle, by- in Argent, sh- in Shaitan) -> prioritize zone assets!
    const sceneModMatch = low.match(/^model\/scene\/([a-z0-9]{2,4}[-_])/);
    if (sceneModMatch) {
      const pref = `model/scene/${sceneModMatch[1]}`;
      if (!boostedPrefixes.has(pref)) {
        boostedPrefixes.add(pref);
        for (const k of Object.keys(assetIndex)) {
          if (k.startsWith(pref)) enqueue(k, 'high');
        }
      }
      return;
    }
    const sceneTexMatch = low.match(/^texture\/scene\/([a-z0-9]{2})/);
    if (sceneTexMatch) {
      const pref = `texture/scene/${sceneTexMatch[1]}`;
      if (!boostedPrefixes.has(pref)) {
        boostedPrefixes.add(pref);
        for (const k of Object.keys(assetIndex)) {
          if (k.startsWith(pref)) enqueue(k, 'high');
        }
      }
    }
  };

  // Tier 1: Critical world-entry files (prevents 1-3s freezes entering Argent City)
  const tier1Large = [
    'model/scene/login02.lmo',
    'texture/scene/login61.dds',
    'texture/scene/login62.tga',
    'texture/scene/login63.dds',
    'map/garner.rbo',
    'map/garner.obj',
    'animation/0000.lab',
    'texture/minimap/garner/garner.pk',
    'map/garner.map',
  ];
  for (const p of tier1Large) enqueue(p, 'high');

  // Tier 2: On desktop, batch-stream ALL scene models & textures + effects & items
  // using POST /api/assets/batch (32 files per single gzipped HTTP request -> ~50 requests total!)
  // On mobile, skip bulk low-priority background prefetching so 100% of phone CPU stays on rendering!
  if (!mobile) {
    const allKeys = Object.keys(assetIndex);
    // Argent City first (highest hit rate right at spawn), then all remaining scene models/textures/effects
    const priorityBuckets = [[], [], []];
    for (const k of allKeys) {
      if (
        k.startsWith('model/scene/by-') ||
        k.startsWith('model/scene/nml-') ||
        k.startsWith('texture/scene/01') ||
        k.startsWith('texture/scene/02')
      ) {
        priorityBuckets[0].push(k);
      } else if (
        k.startsWith('model/scene/') ||
        k.startsWith('texture/scene/') ||
        k.startsWith('effect/') ||
        k.startsWith('model/item/') ||
        k.startsWith('texture/item/')
      ) {
        priorityBuckets[1].push(k);
      } else if (
        k.startsWith('texture/effect/') ||
        k.startsWith('animation/00') ||
        k.startsWith('animation/02') ||
        k.startsWith('texture/icon/')
      ) {
        priorityBuckets[2].push(k);
      }
    }
    for (const bucket of priorityBuckets) {
      for (const k of bucket) enqueue(k, 'low');
    }
  }

  let prefetchedCount = 0;
  const maxLowCount = mobile ? 0 : 4000;
  const textDecoder = new TextDecoder('utf-8');

  function writeToMemfs(relPath, bytes, saveToCache = true) {
    const low = relPath.toLowerCase();
    if (!bytes || existsInMemfs(relPath)) return;
    const clean = relPath.replace(/\\/g, '/').replace(/^\/+/, '');
    const slash = clean.lastIndexOf('/');
    if (slash > 0) ensureDir(clean.slice(0, slash));
    try {
      FS.writeFile(clean, bytes);
      written.add(low);
      prefetchedCount++;
      if (saveToCache && activeAssetCache && bytes.byteLength <= 60 * 1024 * 1024) {
        activeAssetCache.queuePut(`v1::${low}`, bytes, bytes.byteLength, relPath);
      }
    } catch {
      // Ignore MEMFS write errors
    }
  }

  async function fetchSingleAndHydrate(relPath) {
    const low = relPath.toLowerCase();
    if (existsInMemfs(relPath)) return;
    while (state.vfsActiveFetches > 0) {
      await new Promise((r) => setTimeout(r, 80));
    }
    const cacheKey = `v1::${low}`;
    if (activeAssetCache) {
      const cached = await activeAssetCache.get(cacheKey);
      if (cached) {
        writeToMemfs(relPath, cached, false);
        return;
      }
    }
    const encodedPath = relPath.split('/').map(encodeURIComponent).join('/');
    try {
      const res = await fetch(`${assetBase}/${encodedPath}`);
      if (!res.ok) return;
      const bytes = new Uint8Array(await res.arrayBuffer());
      writeToMemfs(relPath, bytes, true);
    } catch {}
  }

  async function fetchBatchAndHydrate(relPaths) {
    const needed = [];
    for (const relPath of relPaths) {
      if (existsInMemfs(relPath)) continue;
      if (activeAssetCache) {
        const cached = await activeAssetCache.get(`v1::${relPath.toLowerCase()}`);
        if (cached) {
          writeToMemfs(relPath, cached, false);
          continue;
        }
      }
      needed.push(relPath);
    }
    if (needed.length === 0) return;

    while (state.vfsActiveFetches > 0) {
      await new Promise((r) => setTimeout(r, 80));
    }

    try {
      const res = await fetch(`${state.config.gatewayUrl}/api/assets/batch`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ paths: needed }),
      });
      if (!res.ok) return;
      const buf = await res.arrayBuffer();
      const view = new DataView(buf);
      const u8 = new Uint8Array(buf);
      if (buf.byteLength < 4) return;
      const count = view.getUint32(0, true);
      let off = 4;
      for (let i = 0; i < count && off + 6 <= buf.byteLength; i++) {
        const pathLen = view.getUint16(off, true);
        off += 2;
        if (off + pathLen + 4 > buf.byteLength) break;
        const rel = textDecoder.decode(u8.subarray(off, off + pathLen));
        off += pathLen;
        const dataLen = view.getUint32(off, true);
        off += 4;
        if (off + dataLen > buf.byteLength) break;
        // Copy out a standalone slice so the big batch ArrayBuffer can be GC'd
        const fileBytes = u8.slice(off, off + dataLen);
        off += dataLen;
        writeToMemfs(rel, fileBytes, true);
      }
    } catch {}
  }

  function isLargeSingleFile(rel) {
    const low = rel.toLowerCase();
    return low.endsWith('.map') || low.endsWith('.obj') || low.endsWith('.pk') || low === 'animation/0000.lab' || low === 'model/scene/login02.lmo';
  }

  async function bgWorker() {
    while (true) {
      if (highPriority.length > 0) {
        const first = highPriority[0];
        if (isLargeSingleFile(first)) {
          highPriority.shift();
          await fetchSingleAndHydrate(first);
        } else {
          const batch = [];
          while (highPriority.length > 0 && batch.length < 24 && !isLargeSingleFile(highPriority[0])) {
            batch.push(highPriority.shift());
          }
          await fetchBatchAndHydrate(batch);
        }
        await new Promise((r) => setTimeout(r, mobile ? 140 : 16));
        continue;
      }
      if (lowPriority.length > 0 && prefetchedCount < maxLowCount) {
        const batch = lowPriority.splice(0, 32);
        await fetchBatchAndHydrate(batch);
        await new Promise((r) => setTimeout(r, 25));
        continue;
      }
      await new Promise((r) => setTimeout(r, 600));
    }
  }

  const concurrency = mobile ? 1 : 3;
  for (let i = 0; i < concurrency; i++) {
    bgWorker();
  }
  appendLog(`Prefetcher em lote iniciado (${highPriority.length} prioritários + ${Math.min(lowPriority.length, maxLowCount)} em segundo plano).`);
}

function buildSystemIni(resInfo) {
  const s = state.settings || loadPlayerSettings();
  return [
    '[gameOption]',
    'cameraMode=1',
    'runMode=1',
    'helpMode=1',
    `apparel=${s.apparel ? 1 : 0}`,
    `effect=${s.effects ? 1 : 0}`,
    'state=1',
    `enemynames=${s.showBars ? 1 : 0}`,
    `showbars=${s.showBars ? 1 : 0}`,
    `showpercentages=${s.showBars ? 1 : 0}`,
    'showinfo=1',
    'framerate=1',
    `showmounts=${s.showMounts ? 1 : 0}`,
    '[video]',
    `texture=${s.textureLod}`,
    'animation=1',
    'cameraRotate=1',
    `groundMark=${s.groundMark ? 1 : 0}`,
    'depth32=1',
    `quality=${s.textureLod}`,
    'fullScreen=0',
    `resolution=${resInfo.id}`,
    '[audio]',
    `musicSound=${s.musicVol}`,
    `musicEffect=${s.sfxVol}`,
    '[startOption]',
    'first=1',
    '',
  ].join('\r\n');
}

function hydrateMemfs(FS, downloadedFiles, resInfo) {
  const createdDirs = new Set();

  function ensureDir(dir) {
    if (!dir || dir === '/' || dir === '.' || createdDirs.has(dir)) return;
    try {
      FS.mkdirTree(dir);
    } catch {
      // Directory already exists
    }
    createdDirs.add(dir);
  }

  for (const [relPath, bytes] of downloadedFiles.entries()) {
    const clean = relPath.replace(/\\/g, '/').replace(/^\/+/, '');
    if (!clean) continue;
    const slash = clean.lastIndexOf('/');
    if (slash > 0) {
      ensureDir(clean.slice(0, slash));
    }
    try {
      FS.writeFile(clean, bytes);
    } catch (err) {
      appendLog(`Aviso MEMFS writeFile(${clean}): ${err}`);
    }
  }

  // Ensure standard writable runtime directories exist
  for (const dir of ['user', 'log', 'screenshot']) {
    ensureDir(dir);
  }

  // Write browser-calibrated user/system.ini (windowed mode + matched resolution)
  const iniContent = buildSystemIni(resInfo);
  const encoder = new TextEncoder();
  FS.writeFile('user/system.ini', encoder.encode(iniContent));
  appendLog(`MEMFS populado (${downloadedFiles.size} arquivos + user/system.ini ${resInfo.w}x${resInfo.h}).`);
}

// ============================================================================
// WebAudio Bridge (`window.__TOP_AUDIO__`)
// Matches `wasm-port/compat/src/shims_misc.cpp` exactly:
//   play(id, path, type, vol, loop) | stop(id) | volume(id, vol) | pause(id) | resume(id)
// ============================================================================
class TopAudioEngine {
  constructor() {
    this.ctx = null;
    this.muted = false;
    this.tracks = new Map(); // id -> { kind: 'bgm'|'sfx', audio?, gain?, source?, vol, loop, path, pendingPlay? }
    this.bufferCache = new Map(); // url -> Promise<AudioBuffer|null>
    this.unlocked = false;
    this.setupUnlockHook();
  }

  setupUnlockHook() {
    const unlock = () => {
      this.unlocked = true;
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      for (const t of this.tracks.values()) {
        if (t.kind === 'bgm' && t.pendingPlay && t.audio) {
          t.pendingPlay = false;
          t.audio.play().catch(() => {});
        }
      }
    };
    window.addEventListener('pointerdown', unlock, { passive: true });
    window.addEventListener('keydown', unlock, { passive: true });
    window.addEventListener('touchstart', unlock, { passive: true });
  }

  ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  resolveUrl(rawPath) {
    const base = stripTrailingSlash(window.__TOP_ASSET_BASE__ || `${state.config.gatewayUrl}/assets`);
    let rel = String(rawPath || '').replace(/\\/g, '/').replace(/^(\.\/|\/)+/, '');
    if (!rel) return '';
    const manifest = window.__TOP_ASSET_MANIFEST__;
    if (manifest && typeof manifest[rel.toLowerCase()] === 'string') {
      rel = manifest[rel.toLowerCase()];
    }
    return `${base}/${rel.split('/').map(encodeURIComponent).join('/')}`;
  }

  normVol(vol) {
    if (this.muted) return 0;
    return Math.max(0, Math.min(1, Number(vol) / 128));
  }

  setMuted(muted) {
    this.muted = Boolean(muted);
    for (const t of this.tracks.values()) {
      const v = this.normVol(t.vol);
      if (t.kind === 'bgm' && t.audio) {
        t.audio.volume = v;
      } else if (t.kind === 'sfx' && t.gain) {
        t.gain.gain.value = v;
      }
    }
  }

  async loadSfxBuffer(url) {
    if (this.bufferCache.has(url)) {
      return this.bufferCache.get(url);
    }
    const promise = (async () => {
      try {
        const ctx = this.ensureContext();
        if (!ctx) return null;
        const res = await fetch(url);
        if (!res.ok) return null;
        const arr = await res.arrayBuffer();
        return await ctx.decodeAudioData(arr);
      } catch {
        return null;
      }
    })();
    this.bufferCache.set(url, promise);
    return promise;
  }

  play(id, path, type, vol, loop) {
    this.stop(id);
    const url = this.resolveUrl(path);
    if (!url) return;

    const isBgm = Boolean(loop) || type === 2 || type === 3 || /\.(mp3|ogg)$/i.test(path);
    if (isBgm) {
      const audio = new Audio();
      audio.crossOrigin = 'anonymous';
      audio.preload = 'auto';
      audio.loop = Boolean(loop);
      audio.volume = this.normVol(vol);
      audio.src = url;
      const entry = { kind: 'bgm', audio, vol, loop: Boolean(loop), path, pendingPlay: false };
      this.tracks.set(id, entry);
      const p = audio.play();
      if (p && typeof p.catch === 'function') {
        p.catch(() => {
          entry.pendingPlay = true;
        });
      }
      return;
    }

    // Short SFX via WebAudio AudioContext
    const ctx = this.ensureContext();
    if (!ctx) return;
    const entry = { kind: 'sfx', vol, loop: Boolean(loop), path, source: null, gain: null, stopped: false };
    this.tracks.set(id, entry);

    this.loadSfxBuffer(url).then((buffer) => {
      if (!buffer || entry.stopped || this.tracks.get(id) !== entry) return;
      try {
        const src = ctx.createBufferSource();
        const gain = ctx.createGain();
        src.buffer = buffer;
        src.loop = Boolean(loop);
        gain.gain.value = this.normVol(entry.vol);
        src.connect(gain);
        gain.connect(ctx.destination);
        entry.source = src;
        entry.gain = gain;
        src.start(0);
      } catch {
        // Ignore decode/start errors
      }
    });
  }

  stop(id) {
    const t = this.tracks.get(id);
    if (!t) return;
    t.stopped = true;
    t.pendingPlay = false;
    if (t.kind === 'bgm' && t.audio) {
      try {
        t.audio.pause();
        t.audio.currentTime = 0;
        t.audio.removeAttribute('src');
        t.audio.load();
      } catch {
        // ignore
      }
    } else if (t.kind === 'sfx' && t.source) {
      try {
        t.source.stop();
      } catch {
        // ignore
      }
    }
    this.tracks.delete(id);
  }

  volume(id, vol) {
    const t = this.tracks.get(id);
    if (!t) return;
    t.vol = vol;
    const v = this.normVol(vol);
    if (t.kind === 'bgm' && t.audio) {
      t.audio.volume = v;
    } else if (t.kind === 'sfx' && t.gain) {
      t.gain.gain.value = v;
    }
  }

  pause(id) {
    const t = this.tracks.get(id);
    if (!t) return;
    if (t.kind === 'bgm' && t.audio) {
      t.audio.pause();
    }
  }

  resume(id) {
    const t = this.tracks.get(id);
    if (!t) return;
    if (t.kind === 'bgm' && t.audio) {
      t.audio.play().catch(() => {
        t.pendingPlay = true;
      });
    }
  }
}

const audioEngine = new TopAudioEngine();
window.__TOP_AUDIO__ = {
  play: (id, path, type, vol, loop) => audioEngine.play(id, path, type, vol, loop),
  stop: (id) => audioEngine.stop(id),
  volume: (id, vol) => audioEngine.volume(id, vol),
  pause: (id) => audioEngine.pause(id),
  resume: (id) => audioEngine.resume(id),
};

// ============================================================================
// On-demand VFS XHR Activity Monitor (for HUD indicator)
// ============================================================================
function installVfsActivityMonitor() {
  const origOpen = XMLHttpRequest.prototype.open;
  const origSend = XMLHttpRequest.prototype.send;

  XMLHttpRequest.prototype.open = function (method, url, ...rest) {
    this.__topIsAsset =
      typeof url === 'string' &&
      typeof window.__TOP_ASSET_BASE__ === 'string' &&
      window.__TOP_ASSET_BASE__.length > 0 &&
      url.startsWith(window.__TOP_ASSET_BASE__);
    return origOpen.call(this, method, url, ...rest);
  };

  XMLHttpRequest.prototype.send = function (...args) {
    if (this.__topIsAsset) {
      state.vfsActiveFetches++;
      state.vfsFetchCount++;
      dom.hudFetchDot.classList.add('active');
      dom.hudFetchCount.textContent = String(state.vfsFetchCount);
      try {
        return origSend.apply(this, args);
      } finally {
        state.vfsActiveFetches = Math.max(0, state.vfsActiveFetches - 1);
        if (state.vfsActiveFetches === 0) {
          setTimeout(() => {
            if (state.vfsActiveFetches === 0) {
              dom.hudFetchDot.classList.remove('active');
            }
          }, 160);
        }
      }
    }
    return origSend.apply(this, args);
  };
}

// ============================================================================
// JS <-> WASM Exported C Functions Binding
// ============================================================================
function bindWasmExports(mod) {
  const fn = (name) => (typeof mod[name] === 'function' ? mod[name].bind(mod) : null);
  return {
    onMouseMove: fn('_topcompat_on_mouse_move'),
    onMouseButton: fn('_topcompat_on_mouse_button'),
    onMouseWheel: fn('_topcompat_on_mouse_wheel'),
    onKey: fn('_topcompat_on_key'),
    onChar: fn('_topcompat_on_char'),
    onResize: fn('_topcompat_on_resize'),
    onFocus: fn('_topcompat_on_focus'),
    injectKey: fn('_topcompat_inject_key'),
    getFps: fn('_topcompat_get_fps'),
    getFrameMs: fn('_topcompat_get_frame_ms'),
    setMobileMode: fn('_topcompat_set_mobile_mode'),
    onJoystick: fn('_topcompat_on_joystick'),
    onCameraDrag: fn('_topcompat_on_camera_drag'),
    onCameraZoom: fn('_topcompat_on_camera_zoom'),
    attackNearest: fn('_topcompat_attack_nearest'),
    setFpsCap: fn('_topcompat_set_fps_cap'),
    setRenderScale: fn('_topcompat_set_render_scale'),
    applySettings: fn('_topcompat_apply_settings'),
    isPointOnUi: fn('_topcompat_is_point_on_ui'),
    setMobileChatVisible: fn('_topcompat_set_mobile_chat_visible'),
    setChatMode: fn('_topcompat_set_chat_mode'),
    setChatExpanded: fn('_topcompat_set_chat_expanded'),
    setPcWasdMode: fn('_topcompat_set_pc_wasd_mode'),
    isTextInputActive: fn('_topcompat_is_text_input_active'),
    isChatInputActive: fn('_topcompat_is_chat_input_active'),
    blurTextInput: fn('_topcompat_blur_text_input'),
    focusChatInput: fn('_topcompat_focus_chat_input'),
    isEntityAt: fn('_topcompat_is_entity_at'),
    hasOpenPopup: fn('_topcompat_has_open_popup'),
    getOpenWindowsMask: fn('_topcompat_get_open_windows_mask'),
    toggleWindow: (key) => {
      try {
        if (mod && typeof mod.ccall === 'function') {
          return mod.ccall('topcompat_toggle_window', 'number', ['string'], [String(key || '')]);
        }
      } catch {}
      return 0;
    },
    closeTopPopup: fn('_topcompat_close_top_popup'),
    getHudRects: () => {
      try {
        if (mod && typeof mod.ccall === 'function') {
          return JSON.parse(mod.ccall('topcompat_get_hud_rects', 'string', [], []));
        }
      } catch {}
      return { canvasW: 1280, canvasH: 720, items: [] };
    },
    setHudFormLayout: (formName, x, y, scale, vertical = 0) => {
      try {
        if (mod && typeof mod.ccall === 'function') {
          return mod.ccall(
            'topcompat_set_hud_form_layout',
            'number',
            ['string', 'number', 'number', 'number', 'number'],
            [String(formName || ''), Math.round(x), Math.round(y), Number(scale) || 1, vertical ? 1 : 0],
          );
        }
      } catch {}
      return 0;
    },
    resetHudFormLayouts: fn('_topcompat_reset_hud_form_layouts'),
    backgroundNetTick: fn('_topcompat_background_net_tick'),
    submitMobileText: (text, sendEnter = 1) => {
      try {
        if (mod && typeof mod.ccall === 'function') {
          return mod.ccall('topcompat_submit_mobile_text', 'number', ['string', 'number'], [String(text || ''), sendEnter ? 1 : 0]);
        }
      } catch {}
      return 0;
    },
    setMobileFastbarEdit: fn('_topcompat_set_mobile_fastbar_edit'),
    execFastSlot: fn('_topcompat_exec_fast_slot'),
    assignFastSlot: fn('_topcompat_assign_fast_slot'),
    getAssignableList: () => {
      try {
        if (mod && typeof mod.ccall === 'function') {
          return JSON.parse(mod.ccall('topcompat_get_assignable_list', 'string', [], []));
        }
      } catch {}
      return { skills: [], items: [] };
    },
    getHotbarLabels: () => {
      try {
        if (mod && typeof mod.ccall === 'function') {
          return JSON.parse(mod.ccall('topcompat_get_hotbar_labels', 'string', [], []));
        }
      } catch {}
      return null;
    },
    getRecentChat: () => {
      try {
        if (mod && typeof mod.ccall === 'function') {
          return JSON.parse(mod.ccall('topcompat_get_recent_chat', 'string', [], []));
        }
      } catch {}
      return null;
    },
    getWorldState: () => {
      try {
        if (mod && typeof mod.ccall === 'function') {
          return JSON.parse(mod.ccall('topcompat_get_world_state', 'string', [], []));
        }
      } catch {}
      return null;
    },
    getCharStatus: () => {
      try {
        if (mod && typeof mod.ccall === 'function') {
          return JSON.parse(mod.ccall('topcompat_get_char_status', 'string', [], []));
        }
      } catch {}
      return null;
    },
    addAttrPoint: (attrName) => {
      try {
        if (mod && typeof mod.ccall === 'function') {
          return mod.ccall('topcompat_add_attr_point', 'number', ['string'], [String(attrName || '')]);
        }
      } catch {}
      return 0;
    },
    getSkillsDetail: () => {
      try {
        if (mod && typeof mod.ccall === 'function') {
          return JSON.parse(mod.ccall('topcompat_get_skills_detail', 'string', [], []));
        }
      } catch {}
      return null;
    },
    upgradeSkill: fn('_topcompat_upgrade_skill'),
    execSkill: fn('_topcompat_exec_skill'),
    getQuestsState: () => {
      try {
        if (mod && typeof mod.ccall === 'function') {
          return JSON.parse(mod.ccall('topcompat_get_quests_state', 'string', [], []));
        }
      } catch {}
      return null;
    },
    selectQuest: fn('_topcompat_select_quest'),
    abandonQuest: fn('_topcompat_abandon_quest'),
    navigateQuestCoord: (coordText) => {
      try {
        if (mod && typeof mod.ccall === 'function') {
          return mod.ccall('topcompat_navigate_quest_coord', 'number', ['string'], [String(coordText || '')]);
        }
      } catch {}
      return 0;
    },
  };
}

// ============================================================================
// DOM Keyboard -> Win32 Virtual-Key (VK_*) Mapping
// ============================================================================
const CODE_TO_VK = {
  Backspace: 0x08,
  Tab: 0x09,
  Enter: 0x0d,
  NumpadEnter: 0x0d,
  ShiftLeft: 0xa0,
  ShiftRight: 0xa1,
  ControlLeft: 0xa2,
  ControlRight: 0xa3,
  AltLeft: 0xa4,
  AltRight: 0xa5,
  Pause: 0x13,
  CapsLock: 0x14,
  Escape: 0x1b,
  Space: 0x20,
  PageUp: 0x21,
  PageDown: 0x22,
  End: 0x23,
  Home: 0x24,
  ArrowLeft: 0x25,
  ArrowUp: 0x26,
  ArrowRight: 0x27,
  ArrowDown: 0x28,
  PrintScreen: 0x2c,
  Insert: 0x2d,
  Delete: 0x2e,
  Digit0: 0x30,
  Digit1: 0x31,
  Digit2: 0x32,
  Digit3: 0x33,
  Digit4: 0x34,
  Digit5: 0x35,
  Digit6: 0x36,
  Digit7: 0x37,
  Digit8: 0x38,
  Digit9: 0x39,
  KeyA: 0x41,
  KeyB: 0x42,
  KeyC: 0x43,
  KeyD: 0x44,
  KeyE: 0x45,
  KeyF: 0x46,
  KeyG: 0x47,
  KeyH: 0x48,
  KeyI: 0x49,
  KeyJ: 0x4a,
  KeyK: 0x4b,
  KeyL: 0x4c,
  KeyM: 0x4d,
  KeyN: 0x4e,
  KeyO: 0x4f,
  KeyP: 0x50,
  KeyQ: 0x51,
  KeyR: 0x52,
  KeyS: 0x53,
  KeyT: 0x54,
  KeyU: 0x55,
  KeyV: 0x56,
  KeyW: 0x57,
  KeyX: 0x58,
  KeyY: 0x59,
  KeyZ: 0x5a,
  Numpad0: 0x60,
  Numpad1: 0x61,
  Numpad2: 0x62,
  Numpad3: 0x63,
  Numpad4: 0x64,
  Numpad5: 0x65,
  Numpad6: 0x66,
  Numpad7: 0x67,
  Numpad8: 0x68,
  Numpad9: 0x69,
  NumpadMultiply: 0x6a,
  NumpadAdd: 0x6b,
  NumpadSubtract: 0x6d,
  NumpadDecimal: 0x6e,
  NumpadDivide: 0x6f,
  F1: 0x70,
  F2: 0x71,
  F3: 0x72,
  F4: 0x73,
  F5: 0x74,
  F6: 0x75,
  F7: 0x76,
  F8: 0x77,
  F9: 0x78,
  F10: 0x79,
  F11: 0x7a,
  F12: 0x7b,
  NumLock: 0x90,
  ScrollLock: 0x91,
  Semicolon: 0xba,
  Equal: 0xbb,
  Comma: 0xbc,
  Minus: 0xbd,
  Period: 0xbe,
  Slash: 0xbf,
  Backquote: 0xc0,
  BracketLeft: 0xdb,
  Backslash: 0xdc,
  BracketRight: 0xdd,
  Quote: 0xde,
};

function eventToVk(ev) {
  if (ev.code && CODE_TO_VK[ev.code]) {
    return CODE_TO_VK[ev.code];
  }
  if (ev.key && ev.key.length === 1) {
    const ch = ev.key.toUpperCase().charCodeAt(0);
    if ((ch >= 0x30 && ch <= 0x39) || (ch >= 0x41 && ch <= 0x5a)) {
      return ch;
    }
  }
  return ev.keyCode || 0;
}

function dispatchKey(vk, down, repeat = false, isSysKey = false) {
  const api = state.wasmApi;
  if (!api || !vk) return;
  if (api.onKey) {
    api.onKey(vk, down ? 1 : 0, repeat ? 1 : 0, isSysKey ? 1 : 0);
  } else if (api.injectKey) {
    api.injectKey(vk, down ? 1 : 0);
  }
}

function dispatchChar(codePoint) {
  const api = state.wasmApi;
  if (!api || !api.onChar) return;
  if (codePoint > 0 && codePoint <= 255) {
    api.onChar(codePoint);
  }
}

// ============================================================================
// Canvas Coordinate Mapper & Desktop/Mobile Input Bridge
// ============================================================================
function clientToCanvasCoords(clientX, clientY) {
  const canvas = dom.canvas;
  const rect = canvas.getBoundingClientRect();
  if (rect.width <= 0 || rect.height <= 0) {
    return { x: 0, y: 0 };
  }

  // Always map into logical D3D9 resolution (1152x648 on mobile even when WebGL backing buffer is scaled down)
  const cw = state.chosenRes?.w || canvas.width || 1152;
  const ch = state.chosenRes?.h || canvas.height || 648;

  // Full-bleed mobile fill mode maps the entire canvas rect 1:1 with zero letterboxing
  if (canvas.classList.contains('mobile-fill')) {
    const relX = (clientX - rect.left) / rect.width;
    const relY = (clientY - rect.top) / rect.height;
    return {
      x: Math.round(Math.max(0, Math.min(cw - 1, relX * cw))),
      y: Math.round(Math.max(0, Math.min(ch - 1, relY * ch))),
    };
  }

  // Desktop `object-fit: contain` letterboxing compensation
  const canvasAspect = cw / ch;
  const rectAspect = rect.width / rect.height;

  let drawW = rect.width;
  let drawH = rect.height;
  let offsetX = 0;
  let offsetY = 0;

  if (rectAspect > canvasAspect) {
    drawW = rect.height * canvasAspect;
    offsetX = (rect.width - drawW) * 0.5;
  } else {
    drawH = rect.width / canvasAspect;
    offsetY = (rect.height - drawH) * 0.5;
  }

  const relX = (clientX - rect.left - offsetX) / drawW;
  const relY = (clientY - rect.top - offsetY) / drawH;
  const x = Math.round(Math.max(0, Math.min(cw - 1, relX * cw)));
  const y = Math.round(Math.max(0, Math.min(ch - 1, relY * ch)));
  return { x, y };
}

let inputBridgeInstalled = false;

function installInputBridge() {
  if (inputBridgeInstalled) return;
  inputBridgeInstalled = true;

  const canvas = dom.canvas;
  let lastMouseX = 0;
  let lastMouseY = 0;
  let hasLastMouse = false;

  // --- Desktop Mouse ---
  canvas.addEventListener('mousemove', (ev) => {
    if (!state.running || !state.wasmApi?.onMouseMove) return;
    const { x, y } = clientToCanvasCoords(ev.clientX, ev.clientY);
    const dx = hasLastMouse ? x - lastMouseX : 0;
    const dy = hasLastMouse ? y - lastMouseY : 0;
    lastMouseX = x;
    lastMouseY = y;
    hasLastMouse = true;
    state.wasmApi.onMouseMove(x, y, dx, dy);
  });

  canvas.addEventListener('mousedown', (ev) => {
    if (!state.running || !state.wasmApi?.onMouseButton) return;
    ev.preventDefault();
    canvas.focus({ preventScroll: true });
    const { x, y } = clientToCanvasCoords(ev.clientX, ev.clientY);
    lastMouseX = x;
    lastMouseY = y;
    hasLastMouse = true;
    const btn = ev.button === 2 ? 1 : ev.button === 1 ? 2 : 0;
    state.wasmApi.onMouseMove?.(x, y, 0, 0);
    state.wasmApi.onMouseButton(btn, 1, x, y);
  });

  window.addEventListener('mouseup', (ev) => {
    if (!state.running || !state.wasmApi?.onMouseButton) return;
    const { x, y } = clientToCanvasCoords(ev.clientX, ev.clientY);
    const btn = ev.button === 2 ? 1 : ev.button === 1 ? 2 : 0;
    state.wasmApi.onMouseButton(btn, 0, x, y);
  });

  canvas.addEventListener('dblclick', (ev) => {
    if (!state.running || !state.wasmApi?.onMouseButton) return;
    ev.preventDefault();
    const { x, y } = clientToCanvasCoords(ev.clientX, ev.clientY);
    const btn = ev.button === 2 ? 1 : 0;
    state.wasmApi.onMouseButton(btn, 2, x, y);
  });

  canvas.addEventListener(
    'wheel',
    (ev) => {
      if (!state.running || !state.wasmApi?.onMouseWheel) return;
      ev.preventDefault();
      const { x, y } = clientToCanvasCoords(ev.clientX, ev.clientY);
      const delta = ev.deltaY < 0 ? 120 : -120;
      state.wasmApi.onMouseWheel(delta, x, y);
    },
    { passive: false },
  );

  // --- Desktop Keyboard (Modern WASD + Enter-to-Chat OR Classic Click Mode) ---
  const wasdHeld = new Set();
  const WASD_CODES = new Set(['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight']);

  function syncWasdVector() {
    if (!state.running || !state.wasmApi?.onJoystick) return;
    let dx = 0;
    let dy = 0;
    if (wasdHeld.has('KeyA') || wasdHeld.has('ArrowLeft')) dx -= 1;
    if (wasdHeld.has('KeyD') || wasdHeld.has('ArrowRight')) dx += 1;
    if (wasdHeld.has('KeyW') || wasdHeld.has('ArrowUp')) dy -= 1;
    if (wasdHeld.has('KeyS') || wasdHeld.has('ArrowDown')) dy += 1;
    if (dx !== 0 && dy !== 0) {
      const inv = 1 / Math.SQRT2;
      dx *= inv;
      dy *= inv;
    }
    state.wasmApi.onJoystick(dx, dy);
  }

  function clearWasdMovement() {
    if (wasdHeld.size > 0) {
      wasdHeld.clear();
      state.wasmApi?.onJoystick?.(0, 0);
    }
  }

  window.addEventListener('keydown', (ev) => {
    if (!state.running) return;
    if (document.activeElement === dom.mobileKbdInput) return;
    if (dom.settingsModal && !dom.settingsModal.classList.contains('hidden')) return;

    const isModernWasd = !state.touchEnabled && (state.settings?.pcControlMode || 'wasd') === 'wasd';
    const textActive = Boolean(state.wasmApi?.isTextInputActive?.() === 1);

    if (isModernWasd && !ev.ctrlKey && !ev.altKey && !ev.metaKey) {
      // Pressing Enter when NOT typing opens & focuses chat input cleanly!
      if (ev.key === 'Enter' && !textActive) {
        ev.preventDefault();
        clearWasdMovement();
        if (state.settings.chatMode !== 'default') {
          setChatExpandedState(true);
        }
        state.wasmApi?.focusChatInput?.();
        return;
      }

      // WASD / Arrow movement when NOT actively typing in a text box
      if (!textActive && WASD_CODES.has(ev.code)) {
        const ws = state.wasmApi?.getWorldState?.();
        if (ws && ws.inWorld) {
          ev.preventDefault();
          if (!wasdHeld.has(ev.code)) {
            wasdHeld.add(ev.code);
            syncWasdVector();
          }
          return;
        }
      }
    }

    const vk = eventToVk(ev);
    if (!vk) return;

    // Prevent browser default shortcuts that conflict with ToP (Tab, Alt+E/A/M, F1-F10, Backspace)
    if (
      ev.key === 'Tab' ||
      ev.key === 'Backspace' ||
      ev.altKey ||
      /^F([1-9]|10)$/.test(ev.key) ||
      ev.key.startsWith('Arrow')
    ) {
      ev.preventDefault();
    }

    const isSys = Boolean(ev.altKey || vk === 0x79 /* VK_F10 */);
    dispatchKey(vk, true, ev.repeat, isSys);

    // Emit WM_CHAR for printable characters, Enter, Backspace
    if (!ev.ctrlKey && !ev.altKey && !ev.metaKey) {
      if (ev.key === 'Backspace') {
        dispatchChar(8);
      } else if (ev.key === 'Enter') {
        dispatchChar(13);
        if (isModernWasd && textActive) {
          // After sending a chat message, release chat focus so WASD works immediately again!
          window.setTimeout(() => {
            state.wasmApi?.blurTextInput?.();
            if (state.settings.chatMode !== 'default') {
              setChatExpandedState(false);
            }
          }, 50);
        }
      } else if (ev.key === 'Escape') {
        if (isModernWasd && textActive) {
          state.wasmApi?.blurTextInput?.();
        }
      } else if (ev.key.length === 1) {
        const cp = ev.key.charCodeAt(0);
        if (cp >= 32 && cp <= 255) {
          dispatchChar(cp);
        }
      }
    }
  });

  window.addEventListener('keyup', (ev) => {
    if (!state.running) return;
    if (document.activeElement === dom.mobileKbdInput) return;
    if (wasdHeld.has(ev.code)) {
      wasdHeld.delete(ev.code);
      syncWasdVector();
      return;
    }
    const vk = eventToVk(ev);
    if (!vk) return;
    const isSys = Boolean(ev.altKey || vk === 0x79);
    dispatchKey(vk, false, false, isSys);
  });

  // --- Window Focus / Visibility ---
  window.addEventListener('blur', () => {
    clearWasdMovement();
    if (state.running) state.wasmApi?.onFocus?.(0);
  });
  window.addEventListener('focus', () => {
    if (state.running) state.wasmApi?.onFocus?.(1);
  });
  document.addEventListener('visibilitychange', () => {
    if (state.running) {
      state.wasmApi?.onFocus?.(document.hidden ? 0 : 1);
      if (document.hidden) {
        state.wasmApi?.backgroundNetTick?.();
      }
    }
  });
  window.addEventListener('resize', () => {
    if (state.running && hudLayoutAppliedForWorld) {
      applySavedHudLayout();
    }
  });

  // --- Native-Grade Mobile Touch Bridge (Strict Multi-Touch Isolation via ev.targetTouches!) ---
  // Using ev.targetTouches ensures holding the Virtual Joystick with the left thumb while turning
  // the camera with the right thumb NEVER triggers 2-finger pinch zoom!
  let singleTouchId = null;
  let touchStartClientX = 0;
  let touchStartClientY = 0;
  let touchLastClientX = 0;
  let touchLastClientY = 0;
  let touchDraggingCam = false;
  let touchStartedOnUi = false;
  let touchPressSent = false;
  let lastTouchCanvasX = 0;
  let lastTouchCanvasY = 0;
  let pinchDist = 0;
  let pinching = false;

  function touchDist(t1, t2) {
    return Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY);
  }

  let kbdSubmitting = false;
  let kbdIsChatMode = false;

  function renderMobileChatHistory() {
    if (!dom.mobileChatHistory) return;
    if (!kbdIsChatMode) {
      dom.mobileChatHistory.classList.add('hidden');
      return;
    }
    dom.mobileChatHistory.classList.remove('hidden');
    const recent = state.wasmApi?.getRecentChat?.() || [];
    dom.mobileChatHistory.innerHTML = '';
    if (recent.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'mobile-chat-empty';
      empty.textContent = 'Nenhuma mensagem recente ainda.';
      dom.mobileChatHistory.appendChild(empty);
      return;
    }
    for (const m of recent.slice(-12)) {
      const row = document.createElement('div');
      row.className = `mobile-chat-row${m.kind === 'sys' ? ' sys' : ''}`;
      row.textContent = m.text;
      dom.mobileChatHistory.appendChild(row);
    }
    dom.mobileChatHistory.scrollTop = dom.mobileChatHistory.scrollHeight;
  }

  function openMobileKeyboardBar(placeholder = 'Digite sua mensagem...', isChat = true) {
    if (!dom.mobileKbdBar || !dom.mobileKbdInput) return;
    kbdSubmitting = false;
    kbdIsChatMode = Boolean(isChat);
    dom.mobileKbdInput.placeholder = placeholder;
    dom.mobileKbdInput.value = '';
    renderMobileChatHistory();
    dom.mobileKbdBar.classList.remove('hidden');
    refreshChatOverlay();
    dom.mobileKbdInput.focus({ preventScroll: true });
  }

  function closeMobileKeyboardBar(blurCpp = true) {
    if (dom.mobileKbdBar) dom.mobileKbdBar.classList.add('hidden');
    if (dom.mobileKbdInput) {
      dom.mobileKbdInput.value = '';
      if (document.activeElement === dom.mobileKbdInput) {
        dom.mobileKbdInput.blur();
      }
    }
    kbdIsChatMode = false;
    if (blurCpp) {
      state.wasmApi?.blurTextInput?.();
    }
  }

  canvas.addEventListener(
    'touchstart',
    (ev) => {
      if (!state.running || !state.wasmApi) return;
      ev.preventDefault();

      // Fold Buffs tray if open when tapping game canvas
      dom.mobExtraTray?.classList.add('hidden');
      dom.btnMobExtraFan?.classList.remove('active');
      dom.btnMobExtraFan?.setAttribute('aria-expanded', 'false');

      // IMPORTANT: Use ev.targetTouches (ONLY fingers touching #canvas, ignoring joystick thumb!)
      const ct = ev.targetTouches;
      if (ct.length === 1) {
        const t = ct[0];
        singleTouchId = t.identifier;
        touchStartClientX = t.clientX;
        touchStartClientY = t.clientY;
        touchLastClientX = t.clientX;
        touchLastClientY = t.clientY;
        touchDraggingCam = false;
        touchPressSent = false;
        const { x, y } = clientToCanvasCoords(t.clientX, t.clientY);
        lastTouchCanvasX = x;
        lastTouchCanvasY = y;
        state.wasmApi.onMouseMove?.(x, y, 0, 0);

        touchStartedOnUi = Boolean(state.wasmApi.isPointOnUi?.(x, y) === 1);
        if (touchStartedOnUi) {
          state.wasmApi.onMouseButton?.(0, 1, x, y);
          touchPressSent = true;
        }
      } else if (ct.length >= 2) {
        if (touchPressSent) {
          state.wasmApi.onMouseButton?.(0, 0, lastTouchCanvasX, lastTouchCanvasY);
          touchPressSent = false;
        }
        singleTouchId = null;
        touchDraggingCam = false;
        touchStartedOnUi = false;
        pinching = true;
        pinchDist = touchDist(ct[0], ct[1]);
      }
    },
    { passive: false },
  );

  canvas.addEventListener(
    'touchmove',
    (ev) => {
      if (!state.running || !state.wasmApi) return;
      ev.preventDefault();

      const ct = ev.targetTouches;
      if (ct.length >= 2 && pinching) {
        const newDist = touchDist(ct[0], ct[1]);
        const delta = newDist - pinchDist;
        if (Math.abs(delta) >= 5) {
          state.wasmApi.onCameraZoom?.(-delta * 0.032);
          pinchDist = newDist;
        }
        return;
      }

      if (ct.length === 1 && singleTouchId !== null) {
        const t = ct[0];
        if (t.identifier !== singleTouchId) return;
        const totalMove = Math.hypot(t.clientX - touchStartClientX, t.clientY - touchStartClientY);
        const dx = t.clientX - touchLastClientX;
        const dy = t.clientY - touchLastClientY;
        touchLastClientX = t.clientX;
        touchLastClientY = t.clientY;

        if (touchStartedOnUi) {
          const { x, y } = clientToCanvasCoords(t.clientX, t.clientY);
          const cdx = x - lastTouchCanvasX;
          const cdy = y - lastTouchCanvasY;
          lastTouchCanvasX = x;
          lastTouchCanvasY = y;
          state.wasmApi.onMouseMove?.(x, y, cdx, cdy);
          return;
        }

        if (!touchDraggingCam && totalMove >= 14) {
          const ws = state.wasmApi.getWorldState?.();
          if (ws && ws.inWorld) {
            touchDraggingCam = true;
          }
        }

        if (touchDraggingCam) {
          state.wasmApi.onCameraDrag?.(dx * 0.0085, dy * 0.006);
        } else {
          const { x, y } = clientToCanvasCoords(t.clientX, t.clientY);
          lastTouchCanvasX = x;
          lastTouchCanvasY = y;
          state.wasmApi.onMouseMove?.(x, y, 0, 0);
        }
      }
    },
    { passive: false },
  );

  function maybeOpenMobileKeyboardForUiTap() {
    if (!isTouchDevice() && !state.touchEnabled) return;
    window.setTimeout(() => {
      const editKind = state.wasmApi?.isChatInputActive?.() ?? (state.wasmApi?.isTextInputActive?.() === 1 ? 2 : 0);
      if (editKind === 1) {
        openMobileKeyboardBar('Digite no chat...', true);
      } else if (editKind === 2) {
        openMobileKeyboardBar('Digite aqui...', false);
      }
    }, 65);
  }

  const endTouch = (ev) => {
    if (!state.running || !state.wasmApi) return;
    ev.preventDefault();
    const ct = ev.targetTouches;
    if (ct.length === 0) {
      if (touchPressSent) {
        const wasUiTap = touchStartedOnUi;
        state.wasmApi.onMouseButton?.(0, 0, lastTouchCanvasX, lastTouchCanvasY);
        touchPressSent = false;
        // ONLY open the mobile keyboard if the user explicitly tapped a UI text input!
        if (wasUiTap) {
          maybeOpenMobileKeyboardForUiTap();
        }
      } else if (singleTouchId !== null && !touchDraggingCam && !pinching) {
        const x = lastTouchCanvasX;
        const y = lastTouchCanvasY;
        const ws = state.wasmApi.getWorldState?.();
        const inWorld = Boolean(ws && ws.inWorld);
        // Never trigger walk on empty ground when Touch HUD is active; allow tapping NPCs/Monsters/Items or Login screens
        const allowTapClick = !state.touchEnabled || !inWorld || Boolean(state.wasmApi.isEntityAt?.(x, y) === 1);
        if (allowTapClick) {
          state.wasmApi.onMouseMove?.(x, y, 0, 0);
          state.wasmApi.onMouseButton?.(0, 1, x, y);
          window.setTimeout(() => {
            state.wasmApi?.onMouseButton?.(0, 0, x, y);
            if (!inWorld) maybeOpenMobileKeyboardForUiTap();
          }, 45);
        }
      }
      singleTouchId = null;
      touchDraggingCam = false;
      touchStartedOnUi = false;
      pinching = false;
    } else if (ct.length === 1 && pinching) {
      // Transition cleanly from 2-finger pinch back to 1-finger camera orbit without jump
      pinching = false;
      const t = ct[0];
      singleTouchId = t.identifier;
      touchLastClientX = t.clientX;
      touchLastClientY = t.clientY;
      touchDraggingCam = true;
    }
  };

  canvas.addEventListener('touchend', endTouch, { passive: false });
  canvas.addEventListener('touchcancel', endTouch, { passive: false });

  // --- APK-Style 360° Virtual Analog Joystick (Multi-Touch Isolated) ---
  if (dom.mobileJoystick && dom.joyKnob) {
    let joyTouchId = null;
    const JOY_MAX_R = 40;

    const updateJoy = (clientX, clientY) => {
      const rect = dom.mobileJoystick.getBoundingClientRect();
      const cx = rect.left + rect.width * 0.5;
      const cy = rect.top + rect.height * 0.5;
      let dx = clientX - cx;
      let dy = clientY - cy;
      const dist = Math.hypot(dx, dy);
      if (dist > JOY_MAX_R) {
        dx = (dx / dist) * JOY_MAX_R;
        dy = (dy / dist) * JOY_MAX_R;
      }
      dom.joyKnob.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
      const nx = dx / JOY_MAX_R;
      const ny = dy / JOY_MAX_R;
      state.wasmApi?.onJoystick?.(nx, ny);
    };

    const resetJoy = () => {
      joyTouchId = null;
      dom.mobileJoystick.classList.remove('active');
      dom.joyKnob.style.transform = 'translate(0px, 0px)';
      state.wasmApi?.onJoystick?.(0, 0);
    };

    dom.mobileJoystick.addEventListener(
      'touchstart',
      (ev) => {
        if (!state.running) return;
        ev.preventDefault();
        ev.stopPropagation();
        if (joyTouchId !== null) return;
        const t = ev.changedTouches[0];
        joyTouchId = t.identifier;
        dom.mobileJoystick.classList.add('active');
        updateJoy(t.clientX, t.clientY);
      },
      { passive: false },
    );

    dom.mobileJoystick.addEventListener(
      'touchmove',
      (ev) => {
        if (joyTouchId === null) return;
        ev.preventDefault();
        ev.stopPropagation();
        for (const t of ev.changedTouches) {
          if (t.identifier === joyTouchId) {
            updateJoy(t.clientX, t.clientY);
            break;
          }
        }
      },
      { passive: false },
    );

    const endJoy = (ev) => {
      if (joyTouchId === null) return;
      for (const t of ev.changedTouches) {
        if (t.identifier === joyTouchId) {
          ev.preventDefault();
          ev.stopPropagation();
          resetJoy();
          break;
        }
      }
    };
    dom.mobileJoystick.addEventListener('touchend', endJoy, { passive: false });
    dom.mobileJoystick.addEventListener('touchcancel', endJoy, { passive: false });

    // Also support pointer/mouse drag on joystick for desktop/emulator playtesting!
    let joyMouseDown = false;
    dom.mobileJoystick.addEventListener('mousedown', (ev) => {
      if (!state.running) return;
      ev.preventDefault();
      ev.stopPropagation();
      joyMouseDown = true;
      dom.mobileJoystick.classList.add('active');
      updateJoy(ev.clientX, ev.clientY);
    });
    window.addEventListener('mousemove', (ev) => {
      if (!joyMouseDown) return;
      updateJoy(ev.clientX, ev.clientY);
    });
    window.addEventListener('mouseup', () => {
      if (!joyMouseDown) return;
      joyMouseDown = false;
      resetJoy();
    });
  }

  // --- Primary Attack / Interact Button ---
  dom.btnMobileAttack?.addEventListener('click', (ev) => {
    ev.preventDefault();
    ev.stopPropagation();
    if (!state.running) return;
    state.wasmApi?.attackNearest?.();
  });

  // --- Force Landscape Fullscreen Button (inside Portrait Lock Overlay) ---
  dom.btnForceLandscape?.addEventListener('click', () => {
    enterMobileLandscapeFullscreen();
  });

  // --- Minimalist / Immersive Chat Expand & Collapse Controls ---
  const openFullChat = (ev) => {
    ev.preventDefault();
    ev.stopPropagation();
    const isMob = isTouchDevice() || state.touchEnabled;
    if (isMob) {
      // On Mobile: open the Top-Half Native Chat Composer (live history + input 100% ABOVE keyboard!)
      state.wasmApi?.focusChatInput?.();
      openMobileKeyboardBar('Digite no chat...', true);
    } else {
      setChatExpandedState(true);
      state.wasmApi?.focusChatInput?.();
    }
  };
  dom.minimalChatFeed?.addEventListener('click', openFullChat);
  dom.immersiveChatPill?.addEventListener('click', openFullChat);
  dom.btnCollapseChat?.addEventListener('click', (ev) => {
    ev.preventDefault();
    ev.stopPropagation();
    closeMobileKeyboardBar(true);
    setChatExpandedState(false);
  });

  // --- Top-Right Direct 1-Tap Pirate-RPG Dock & Settings ---
  dom.btnMobSettings?.addEventListener('click', (ev) => {
    ev.preventDefault();
    ev.stopPropagation();
    dom.mobExtraTray?.classList.add('hidden');
    dom.btnMobExtraFan?.classList.remove('active');
    dom.btnOpenSettings?.click();
  });

  dom.btnRestoreTouchHud?.addEventListener('click', (ev) => {
    ev.preventDefault();
    ev.stopPropagation();
    dom.btnRestoreTouchHud.classList.add('hidden');
    setTouchOverlayVisible(true);
    if (dom.setTouchHud) dom.setTouchHud.checked = true;
  });

  // --- Buffs & Extras Fan Toggle (slots 6-11) ---
  dom.btnMobExtraFan?.addEventListener('click', (ev) => {
    ev.preventDefault();
    ev.stopPropagation();
    const isHidden = dom.mobExtraTray?.classList.toggle('hidden');
    dom.btnMobExtraFan.classList.toggle('active', !isHidden);
    dom.btnMobExtraFan.setAttribute('aria-expanded', String(!isHidden));
  });

  // --- Native 1-Tap Quick-Assign Slot Picker (Skills & Bag Items with Real PNG Icons!) ---
  let pickerTargetSlot = -1;
  let pickerActiveTab = 'skills';
  let pickerDataCache = { skills: [], items: [] };

  function renderPickerGrid() {
    if (!dom.pickerGrid) return;
    dom.pickerGrid.innerHTML = '';
    const isSkills = pickerActiveTab === 'skills';
    const rawList = isSkills ? (pickerDataCache.skills || []) : (pickerDataCache.items || []);
    const list = isSkills
      ? rawList
      : [...rawList].sort((a, b) => Number(Boolean(b.consumable)) - Number(Boolean(a.consumable)));

    if (list.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'picker-empty';
      empty.textContent = isSkills
        ? 'Nenhuma habilidade ativa aprendida ainda.'
        : 'Sua bolsa está vazia no momento.';
      dom.pickerGrid.appendChild(empty);
      return;
    }

    for (const entry of list) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `picker-item${entry.consumable ? ' consumable' : ''}`;

      const icoWrap = document.createElement('div');
      icoWrap.className = 'picker-ico-wrap';
      const iconUrl = requestGameIconUrl(entry.icon);
      if (iconUrl) {
        const img = document.createElement('img');
        img.src = iconUrl;
        img.alt = entry.name || '';
        icoWrap.appendChild(img);
      } else {
        icoWrap.textContent = isSkills ? '⚔️' : '🧪';
      }

      if (isSkills && entry.lv > 0) {
        const b = document.createElement('span');
        b.className = 'picker-badge';
        b.textContent = `Nv${entry.lv}`;
        icoWrap.appendChild(b);
      } else if (!isSkills && entry.qty > 1) {
        const b = document.createElement('span');
        b.className = 'picker-badge';
        b.textContent = `×${entry.qty}`;
        icoWrap.appendChild(b);
      }

      const nameEl = document.createElement('span');
      nameEl.className = 'picker-name';
      nameEl.textContent = entry.name || (isSkills ? 'Skill' : 'Item');

      btn.appendChild(icoWrap);
      btn.appendChild(nameEl);
      btn.addEventListener('click', (ev) => {
        ev.preventDefault();
        ev.stopPropagation();
        if (pickerTargetSlot >= 0) {
          state.wasmApi?.assignFastSlot?.(pickerTargetSlot, entry.scType, entry.id);
          refreshMobileSkillWheel();
        }
        closeSlotPicker();
      });
      dom.pickerGrid.appendChild(btn);
    }
  }

  function openSlotPicker(slotIdx, role) {
    if (!dom.mobileSlotPicker) return;
    pickerTargetSlot = slotIdx;
    pickerDataCache = state.wasmApi?.getAssignableList?.() || { skills: [], items: [] };
    pickerActiveTab = role === 'potion' ? 'items' : 'skills';

    const roleTitle =
      role === 'potion'
        ? (slotIdx === 4 ? 'Equipar Poção Rápida (HP)' : 'Equipar Poção Rápida (SP)')
        : role === 'buff'
          ? `Equipar Buff / Extra #${slotIdx - 5}`
          : `Equipar Habilidade #${slotIdx + 1}`;
    if (dom.pickerTitle) dom.pickerTitle.textContent = roleTitle;

    const labels = state.wasmApi?.getHotbarLabels?.();
    const currentlyFilled = Boolean(Array.isArray(labels) && labels[slotIdx]?.filled);
    dom.btnPickerClear?.classList.toggle('hidden', !currentlyFilled);

    document.querySelectorAll('[data-picker-tab]').forEach((t) => {
      t.classList.toggle('active', t.getAttribute('data-picker-tab') === pickerActiveTab);
    });
    renderPickerGrid();
    dom.mobileSlotPicker.classList.remove('hidden');
  }

  function closeSlotPicker() {
    dom.mobileSlotPicker?.classList.add('hidden');
    pickerTargetSlot = -1;
  }

  dom.btnClosePicker?.addEventListener('click', closeSlotPicker);
  dom.mobileSlotPicker?.addEventListener('click', (ev) => {
    if (ev.target === dom.mobileSlotPicker) closeSlotPicker();
  });
  dom.btnPickerClear?.addEventListener('click', (ev) => {
    ev.preventDefault();
    ev.stopPropagation();
    if (pickerTargetSlot >= 0) {
      state.wasmApi?.assignFastSlot?.(pickerTargetSlot, 0, 0);
      refreshMobileSkillWheel();
    }
    closeSlotPicker();
  });
  document.querySelectorAll('[data-picker-tab]').forEach((tab) => {
    tab.addEventListener('click', () => {
      pickerActiveTab = tab.getAttribute('data-picker-tab') || 'skills';
      document.querySelectorAll('[data-picker-tab]').forEach((t) => t.classList.toggle('active', t === tab));
      renderPickerGrid();
    });
  });

  // --- Wire All 12 Native Mobile Sockets (0-3 Combat Arc, 4-5 Quick Potions, 6-11 Buffs Fan) ---
  // Tap filled = cast/drink immediately; Tap empty OR Long-press filled = 1-tap Quick-Assign Picker!
  document.querySelectorAll('[data-fast-slot]').forEach((btn) => {
    let longPressTimer = null;
    let longPressed = false;
    const slotIdx = Number(btn.getAttribute('data-fast-slot')) || 0;
    const role = btn.getAttribute('data-slot-role') || 'skill';

    btn.addEventListener(
      'touchstart',
      (ev) => {
        ev.stopPropagation();
        longPressed = false;
        longPressTimer = window.setTimeout(() => {
          longPressed = true;
          openSlotPicker(slotIdx, role);
        }, 420);
      },
      { passive: true },
    );

    const cancelLongPress = (ev) => {
      ev.stopPropagation();
      if (longPressTimer) {
        clearTimeout(longPressTimer);
        longPressTimer = null;
      }
    };
    btn.addEventListener('touchend', cancelLongPress, { passive: true });
    btn.addEventListener('touchcancel', cancelLongPress, { passive: true });
    btn.addEventListener('touchmove', cancelLongPress, { passive: true });

    btn.addEventListener('click', (ev) => {
      ev.preventDefault();
      ev.stopPropagation();
      if (!state.running || longPressed) return;
      const isFilled = btn.classList.contains('filled');
      if (!isFilled) {
        openSlotPicker(slotIdx, role);
        return;
      }
      state.wasmApi?.execFastSlot?.(slotIdx);
      if (role === 'buff') {
        dom.mobExtraTray?.classList.add('hidden');
        dom.btnMobExtraFan?.classList.remove('active');
        dom.btnMobExtraFan?.setAttribute('aria-expanded', 'false');
      }
    });
  });

  // --- Top-Half Native Mobile Chat Composer Submit / Cancel / Blur ---
  // Uses <form submit> (catches Android Gboard/Samsung IME Send key!) + touchstart/mousedown preventDefault
  // + synchronous C++ pEdit->evtEnter() dispatch so messages ALWAYS send reliably!
  const submitMobileKbd = () => {
    if (kbdSubmitting) return;
    kbdSubmitting = true;
    const val = (dom.mobileKbdInput?.value || '').trim();
    const wasChat = kbdIsChatMode;
    if (val.length > 0) {
      state.wasmApi?.submitMobileText?.(val, 1);
    }
    if (wasChat) {
      if (dom.mobileKbdInput) dom.mobileKbdInput.value = '';
      renderMobileChatHistory();
      window.setTimeout(() => {
        refreshChatOverlay();
        closeMobileKeyboardBar(true);
        if (state.settings?.chatMode !== 'default') {
          setChatExpandedState(false);
        }
        kbdSubmitting = false;
      }, 110);
    } else {
      closeMobileKeyboardBar(true);
      kbdSubmitting = false;
    }
  };

  dom.mobileKbdForm?.addEventListener('submit', (ev) => {
    ev.preventDefault();
    ev.stopPropagation();
    submitMobileKbd();
  });

  const handleSendTap = (ev) => {
    ev.preventDefault(); // CRITICAL: stops input blur from hiding bar before click!
    ev.stopPropagation();
    submitMobileKbd();
  };
  dom.btnKbdSend?.addEventListener('touchstart', handleSendTap, { passive: false });
  dom.btnKbdSend?.addEventListener('mousedown', (ev) => {
    ev.preventDefault();
  });
  dom.btnKbdSend?.addEventListener('click', (ev) => {
    ev.preventDefault();
    ev.stopPropagation();
    submitMobileKbd();
  });

  const handleCancelTap = (ev) => {
    ev.preventDefault();
    ev.stopPropagation();
    closeMobileKeyboardBar(true);
  };
  dom.btnKbdCancel?.addEventListener('touchstart', handleCancelTap, { passive: false });
  dom.btnKbdCancel?.addEventListener('mousedown', (ev) => {
    ev.preventDefault();
  });
  dom.btnKbdCancel?.addEventListener('click', handleCancelTap);

  dom.mobileKbdInput.addEventListener('keydown', (ev) => {
    if (ev.key === 'Enter') {
      ev.preventDefault();
      submitMobileKbd();
    } else if (ev.key === 'Escape') {
      ev.preventDefault();
      closeMobileKeyboardBar(true);
    }
  });

  // CRITICAL: When user dismisses Android/iOS keyboard (Back/Hide button), blur C++ CEdit too
  // so subsequent taps on the game screen NEVER re-open the keyboard!
  dom.mobileKbdInput.addEventListener('blur', () => {
    window.setTimeout(() => {
      if (kbdSubmitting) return;
      if (document.activeElement !== dom.mobileKbdInput) {
        if (dom.mobileKbdBar) dom.mobileKbdBar.classList.add('hidden');
        kbdIsChatMode = false;
        state.wasmApi?.blurTextInput?.();
      }
    }, 180);
  });

  // Refresh top chat history live while keyboard composer is open
  window.setInterval(() => {
    if (state.running && kbdIsChatMode && dom.mobileKbdBar && !dom.mobileKbdBar.classList.contains('hidden')) {
      renderMobileChatHistory();
    }
  }, 450);

  // --- Direct 1-Tap RPG Dock Buttons (Bolsa, Status, Skills, Quests, Mapa) + Close Popup ---
  // Uses direct C++ form toggle/close exports (100% reliable — no fragile Tab/Escape key spoofing!)
  document.querySelectorAll('[data-win-toggle]').forEach((btn) => {
    btn.addEventListener('click', (ev) => {
      ev.preventDefault();
      ev.stopPropagation();
      const key = btn.getAttribute('data-win-toggle');
      if (!key || !state.running) return;
      dom.mobExtraTray?.classList.add('hidden');
      dom.btnMobExtraFan?.classList.remove('active');
      if (state.touchEnabled && (key === 'status' || key === 'skills' || key === 'quests')) {
        if (mobRpgOpen && mobRpgTab === key) {
          closeMobRpgModal();
        } else {
          openMobRpgModal(key);
        }
        return;
      }
      state.wasmApi?.toggleWindow?.(key);
      syncActiveWindowHighlights();
    });
  });

  dom.btnMobClosePopup?.addEventListener('click', (ev) => {
    ev.preventDefault();
    ev.stopPropagation();
    if (!state.running) return;
    state.wasmApi?.closeTopPopup?.();
    syncActiveWindowHighlights();
  });

  // Fallback for any remaining hotkey buttons
  document.querySelectorAll('[data-hotkey]').forEach((btn) => {
    btn.addEventListener('click', (ev) => {
      ev.preventDefault();
      ev.stopPropagation();
      const spec = btn.getAttribute('data-hotkey');
      if (!spec || !state.running) return;
      triggerHotkey(spec);
      window.setTimeout(syncActiveWindowHighlights, 90);
    });
  });

  window.addEventListener('resize', updatePortraitLockOverlay);
  window.addEventListener('orientationchange', updatePortraitLockOverlay);
}

function triggerHotkey(spec) {
  if (spec.startsWith('Alt+')) {
    const letter = spec.slice(4).toUpperCase();
    const vk = letter.charCodeAt(0);
    dispatchKey(0x12 /* VK_MENU */, true, false, true);
    dispatchKey(0xa4 /* VK_LMENU */, true, false, true);
    dispatchKey(vk, true, false, true);
    setTimeout(() => {
      dispatchKey(vk, false, false, true);
      dispatchKey(0xa4, false, false, false);
      dispatchKey(0x12, false, false, false);
    }, 45);
    return;
  }

  const map = {
    F1: 0x70,
    F2: 0x71,
    F3: 0x72,
    F4: 0x73,
    F5: 0x74,
    F6: 0x75,
    Tab: 0x09,
    Escape: 0x1b,
  };
  const vk = map[spec];
  if (!vk) return;
  dispatchKey(vk, true, false, false);
  setTimeout(() => dispatchKey(vk, false, false, false), 45);
}

// ============================================================================
// Emscripten Module Loader (supports both MODULARIZE=1 and classic Module)
// ============================================================================
function loadScriptTag(src) {
  return new Promise((resolve, reject) => {
    const prev = document.querySelector('script[data-kop-game-script="1"]');
    if (prev) prev.remove();
    const script = document.createElement('script');
    script.src = src;
    script.async = true;
    script.dataset.kopGameScript = '1';
    script.onload = () => resolve();
    script.onerror = () => reject(new Error(`Não foi possível carregar ${src}`));
    document.body.appendChild(script);
  });
}

async function launchWasmClient(downloadedFiles) {
  const mobile = isMobileViewport();
  const s = state.settings || loadPlayerSettings();
  state.settings = s;
  bootAntialiasSnapshot = s.antialias;
  bootMobileUiSnapshot = s.mobileUiSize;

  window.__TOP_MOBILE__ = mobile;
  window.__TOP_FPS_CAP__ = s.fpsCap;
  window.__TOP_RENDER_SCALE__ = s.renderScale;
  window.__TOP_ANTIALIAS__ = Boolean(s.antialias);
  document.body.classList.toggle('is-mobile', mobile);
  dom.canvas.classList.toggle('mobile-fill', mobile);

  const resInfo = state.chosenRes;
  window.__TOP_MOBILE_RES__ = mobile ? { w: resInfo.w, h: resInfo.h } : null;
  dom.canvas.width = resInfo.w;
  dom.canvas.height = resInfo.h;

  setProgress('Carregando motor WebAssembly...', 84, `${downloadedFiles.size} arquivos prontos`, 'Game.wasm');
  appendLog(`Carregando ${state.config.gameJsUrl}...`);

  const gameUrlParts = state.config.gameJsUrl.split('?');
  const gameUrlPath = gameUrlParts[0];
  const gameUrlQuery = gameUrlParts.length > 1 ? `?${gameUrlParts.slice(1).join('?')}` : '';
  const gameBaseDir = gameUrlPath.includes('/')
    ? gameUrlPath.slice(0, gameUrlPath.lastIndexOf('/') + 1)
    : './';

  let runtimeReadyResolve;
  const runtimeReady = new Promise((resolve) => {
    runtimeReadyResolve = resolve;
  });

  const moduleConfig = {
    canvas: dom.canvas,
    locateFile(path) {
      if (/^https?:\/\//i.test(path) || path.startsWith('/')) return path;
      return `${gameBaseDir}${path}${path.includes('?') ? '' : gameUrlQuery}`;
    },
    print(text) {
      console.log(`[WASM] ${text}`);
      appendLog(`[WASM] ${text}`);
    },
    printErr(text) {
      console.error(`[WASM:err] ${text}`);
      appendLog(`[WASM:err] ${text}`);
    },
    setStatus(text) {
      if (text) {
        dom.loadStage.textContent = text;
      }
    },
    preRun: [
      function (mod) {
        const target = mod || window.Module;
        const FS = target?.FS || window.FS;
        if (FS) {
          setProgress('Montando sistema de arquivos...', 92);
          hydrateMemfs(FS, downloadedFiles, resInfo);
          setProgress('Iniciando motor 3D...', 96);
        }
      },
    ],
    onRuntimeInitialized() {
      runtimeReadyResolve(this);
    },
    onAbort(reason) {
      showError(`Motor WebAssembly abortou: ${reason}`);
      dom.bootOverlay.classList.remove('hidden');
      dom.btnRetry.classList.remove('hidden');
    },
  };

  // Expose classic global Module before loading Game.js
  window.Module = moduleConfig;

  await loadScriptTag(state.config.gameJsUrl);

  let modInstance = null;
  if (typeof window.createKopModule === 'function') {
    appendLog('Inicializando createKopModule()...');
    modInstance = await window.createKopModule(moduleConfig);
  } else {
    modInstance = await runtimeReady;
  }

  state.module = modInstance || window.Module;
  state.wasmApi = bindWasmExports(state.module);
  state.running = true;

  if (mobile) {
    state.wasmApi.setMobileMode?.(1);
  }
  applySettingsLive();
  syncSettingsModalUi();

  setProgress('Entrando no mundo...', 100);
  appendLog('Cliente nativo WebAssembly iniciado!');

  // Kick off background async asset streaming (maps, buildings, textures, animations)
  const modFS = state.module?.FS || window.FS;
  if (modFS && window.__TOP_ASSET_BASE__) {
    startBackgroundPrefetcher(modFS, window.__TOP_ASSET_BASE__);
  }

  // Reveal game canvas & HUD
  dom.bootOverlay.classList.add('hidden');
  dom.hudCorner.classList.remove('hidden');
  setTouchOverlayVisible(mobile);
  updatePortraitLockOverlay();
  dom.canvas.focus({ preventScroll: true });

  startMetricsLoop();
}

// ============================================================================
// Live FPS & Periodic Ping Loop
// ============================================================================
let metricsStarted = false;
let lastRafTickMs = performance.now();
let bgKeepaliveWorker = null;
let hudLayoutAppliedForWorld = false;

function startBackgroundKeepaliveWorker() {
  if (bgKeepaliveWorker) return;
  try {
    const code = 'setInterval(() => postMessage(1), 250);';
    const blob = new Blob([code], { type: 'application/javascript' });
    bgKeepaliveWorker = new Worker(URL.createObjectURL(blob));
    bgKeepaliveWorker.onmessage = () => {
      if (!state.running || !state.wasmApi?.backgroundNetTick) return;
      if (document.hidden || performance.now() - lastRafTickMs > 400) {
        state.wasmApi.backgroundNetTick();
      }
    };
  } catch {
    // Fallback if CSP blocks Blob workers
    window.setInterval(() => {
      if (!state.running || !state.wasmApi?.backgroundNetTick) return;
      if (document.hidden || performance.now() - lastRafTickMs > 400) {
        state.wasmApi.backgroundNetTick();
      }
    }, 500);
  }
}

function startMetricsLoop() {
  if (metricsStarted) return;
  metricsStarted = true;
  startBackgroundKeepaliveWorker();

  let frames = 0;
  let lastTs = performance.now();

  function tick(now) {
    lastRafTickMs = now;
    frames++;
    const elapsed = now - lastTs;
    if (elapsed >= 600) {
      const wasmFps = state.wasmApi?.getFps ? state.wasmApi.getFps() : 0;
      const fps = wasmFps > 0 ? wasmFps : Math.round((frames * 1000) / elapsed);
      dom.hudFps.textContent = String(fps);
      if (dom.hudFrameMs && state.wasmApi?.getFrameMs) {
        dom.hudFrameMs.textContent = `${state.wasmApi.getFrameMs()}ms`;
      }
      frames = 0;
      lastTs = now;
    }
    if (state.running) {
      requestAnimationFrame(tick);
    }
  }
  requestAnimationFrame(tick);

  window.setInterval(() => {
    if (state.running && !document.hidden) {
      checkGatewayHealth();
    }
  }, 15000);

  window.setInterval(() => {
    if (state.running && !document.hidden) {
      const ws = state.wasmApi?.getWorldState?.();
      if (ws && ws.inWorld) {
        if (!hudLayoutAppliedForWorld) {
          hudLayoutAppliedForWorld = true;
          applySavedHudLayout();
        }
      } else {
        hudLayoutAppliedForWorld = false;
      }
      if (state.touchEnabled) {
        refreshMobileSkillWheel();
        syncActiveWindowHighlights();
      }
      refreshChatOverlay();
    }
  }, 650);
}

function syncActiveWindowHighlights() {
  const mask = state.wasmApi?.getOpenWindowsMask?.() || 0;
  document.querySelectorAll('[data-win-bit]').forEach((btn) => {
    const bit = Number(btn.getAttribute('data-win-bit')) || 0;
    btn.classList.toggle('active', (mask & bit) !== 0);
  });
  dom.btnMobClosePopup?.classList.toggle('hidden', (mask & 32) === 0);
}

// ============================================================================
// Lightweight 32x32 TGA Game Icon Decoder (for real F1-F12 icons on Mobile HUD)
// ============================================================================
const gameIconCache = new Map();
const gameIconPending = new Set();

function decodeTgaToDataUrl(u8) {
  if (!u8 || u8.length < 18) return null;
  const idLen = u8[0];
  const colorMapType = u8[1];
  const imgType = u8[2];
  const w = u8[12] | (u8[13] << 8);
  const h = u8[14] | (u8[15] << 8);
  const bpp = u8[16];
  const desc = u8[17];
  if (colorMapType !== 0 || (imgType !== 2 && imgType !== 10) || w <= 0 || h <= 0 || w > 256 || h > 256) {
    return null;
  }
  const bytesPerPx = bpp >> 3;
  if (bytesPerPx !== 2 && bytesPerPx !== 3 && bytesPerPx !== 4) return null;

  const pixels = new Uint8ClampedArray(w * h * 4);
  let src = 18 + idLen;
  const topOrigin = (desc & 0x20) !== 0;
  let pxIdx = 0;
  const totalPx = w * h;

  const writePixel = (dstIdx, off) => {
    if (bytesPerPx === 4) {
      pixels[dstIdx]     = u8[off + 2];
      pixels[dstIdx + 1] = u8[off + 1];
      pixels[dstIdx + 2] = u8[off];
      pixels[dstIdx + 3] = u8[off + 3];
    } else if (bytesPerPx === 3) {
      pixels[dstIdx]     = u8[off + 2];
      pixels[dstIdx + 1] = u8[off + 1];
      pixels[dstIdx + 2] = u8[off];
      pixels[dstIdx + 3] = 255;
    } else {
      const v = u8[off] | (u8[off + 1] << 8);
      pixels[dstIdx]     = ((v >> 10) & 0x1f) << 3;
      pixels[dstIdx + 1] = ((v >> 5) & 0x1f) << 3;
      pixels[dstIdx + 2] = (v & 0x1f) << 3;
      pixels[dstIdx + 3] = 255;
    }
  };

  if (imgType === 2) {
    for (let i = 0; i < totalPx && src + bytesPerPx <= u8.length; i++) {
      const x = i % w;
      const y = topOrigin ? Math.floor(i / w) : h - 1 - Math.floor(i / w);
      writePixel((y * w + x) * 4, src);
      src += bytesPerPx;
    }
  } else {
    while (pxIdx < totalPx && src < u8.length) {
      const hdr = u8[src++];
      const count = (hdr & 0x7f) + 1;
      if (hdr & 0x80) {
        for (let k = 0; k < count && pxIdx < totalPx; k++, pxIdx++) {
          const x = pxIdx % w;
          const y = topOrigin ? Math.floor(pxIdx / w) : h - 1 - Math.floor(pxIdx / w);
          writePixel((y * w + x) * 4, src);
        }
        src += bytesPerPx;
      } else {
        for (let k = 0; k < count && pxIdx < totalPx && src + bytesPerPx <= u8.length; k++, pxIdx++) {
          const x = pxIdx % w;
          const y = topOrigin ? Math.floor(pxIdx / w) : h - 1 - Math.floor(pxIdx / w);
          writePixel((y * w + x) * 4, src);
          src += bytesPerPx;
        }
      }
    }
  }

  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d');
  ctx.putImageData(new ImageData(pixels, w, h), 0, 0);
  return c.toDataURL('image/png');
}

function requestGameIconUrl(iconFile) {
  if (!iconFile) return null;
  const clean = iconFile.replace(/\\/g, '/').replace(/^\/+/, '');
  const key = clean.toLowerCase();
  if (gameIconCache.has(key)) return gameIconCache.get(key);
  if (gameIconPending.has(key)) return null;

  // Game icons in texture/icon/ are predominantly .png (plus occasional .tga)
  const hasExt = /\.(png|tga|bmp|jpg)$/i.test(clean);
  const basePath = clean.includes('/') ? clean : `texture/icon/${clean}`;
  const candidates = hasExt ? [basePath] : [`${basePath}.png`, `${basePath}.tga`];

  const modFS = state.module?.FS || window.FS;
  if (modFS) {
    for (const rel of candidates) {
      try {
        const bytes = modFS.readFile(rel);
        if (rel.toLowerCase().endsWith('.png')) {
          const url = URL.createObjectURL(new Blob([bytes], { type: 'image/png' }));
          gameIconCache.set(key, url);
          return url;
        }
        const url = decodeTgaToDataUrl(bytes);
        if (url) {
          gameIconCache.set(key, url);
          return url;
        }
      } catch {}
    }
  }

  // Fallback: resolve canonical filename in asset index and load directly!
  if (window.__TOP_ASSET_BASE__) {
    const assetIdx = window.__TOP_ASSET_INDEX__ || {};
    const resolved = candidates.map((p) => assetIdx[p.toLowerCase()]).find(Boolean) || candidates[0];
    const enc = resolved.split('/').map(encodeURIComponent).join('/');
    if (resolved.toLowerCase().endsWith('.png')) {
      const directUrl = `${window.__TOP_ASSET_BASE__}/${enc}`;
      gameIconCache.set(key, directUrl);
      return directUrl;
    }
    gameIconPending.add(key);
    fetch(`${window.__TOP_ASSET_BASE__}/${enc}`)
      .then((r) => (r.ok ? r.arrayBuffer() : null))
      .then((buf) => {
        if (buf) {
          const url = decodeTgaToDataUrl(new Uint8Array(buf));
          if (url) {
            gameIconCache.set(key, url);
            refreshMobileSkillWheel();
          }
        }
      })
      .catch(() => {})
      .finally(() => gameIconPending.delete(key));
  }
  return null;
}

function refreshMobileSkillWheel() {
  const labels = state.wasmApi?.getHotbarLabels?.();
  let extraCount = 0;
  document.querySelectorAll('[data-fast-slot]').forEach((btn) => {
    const slotIdx = Number(btn.getAttribute('data-fast-slot')) || 0;
    const role = btn.getAttribute('data-slot-role') || 'skill';
    const qtyEl = btn.querySelector('.sk-qty');
    const icoEl = btn.querySelector('.sk-ico');
    const info = Array.isArray(labels) ? labels[slotIdx] : null;
    if (info && info.filled) {
      if (slotIdx >= 6) extraCount++;
      btn.classList.add('filled');
      const iconUrl = requestGameIconUrl(info.icon);
      if (icoEl && iconUrl) {
        if (icoEl.src !== iconUrl) icoEl.src = iconUrl;
        icoEl.classList.remove('hidden');
        btn.classList.add('has-ico');
      } else if (icoEl) {
        icoEl.classList.add('hidden');
        btn.classList.remove('has-ico');
      }
      if (qtyEl) qtyEl.textContent = info.qty > 1 ? String(info.qty) : '';
      btn.title = `${info.name || 'Atalho'}${info.qty > 1 ? ` (×${info.qty})` : ''} — segure para trocar`;
    } else {
      btn.classList.remove('filled', 'has-ico');
      if (icoEl) icoEl.classList.add('hidden');
      if (qtyEl) qtyEl.textContent = '';
      btn.title = role === 'potion' ? 'Toque para equipar poção/item' : 'Toque para equipar habilidade';
    }
  });
  if (dom.mobExtraCount) {
    dom.mobExtraCount.textContent = String(extraCount);
    dom.mobExtraCount.classList.toggle('hidden', extraCount === 0);
  }
}

// ============================================================================
// Minimalist Auto-Fade & Immersive Chat Overlay Engine (PC & Mobile)
// ============================================================================
let chatExpanded = false;
const chatSeenTimes = new Map(); // id -> timestampMs when first seen
let chatUnreadCount = 0;

function setChatExpandedState(expanded) {
  chatExpanded = Boolean(expanded);
  if (chatExpanded) {
    chatUnreadCount = 0;
  }
  state.wasmApi?.setChatExpanded?.(chatExpanded ? 1 : 0);
  refreshChatOverlay();
}

function refreshChatOverlay() {
  const mode = state.settings?.chatMode || (isMobileViewport() ? 'minimal' : 'default');
  const pcAnchor = !state.touchEnabled;
  const ws = state.wasmApi?.getWorldState?.();
  const inWorld = Boolean(ws && ws.inWorld);

  dom.minimalChatFeed?.classList.toggle('pc-anchor', pcAnchor);
  dom.immersiveChatPill?.classList.toggle('pc-anchor', pcAnchor);
  dom.btnCollapseChat?.classList.toggle('pc-anchor', pcAnchor);

  const kbdBarOpen = Boolean(dom.mobileKbdBar && !dom.mobileKbdBar.classList.contains('hidden'));
  if (!inWorld || mode === 'default' || kbdBarOpen) {
    dom.minimalChatFeed?.classList.add('hidden');
    dom.immersiveChatPill?.classList.add('hidden');
    dom.btnCollapseChat?.classList.add('hidden');
    return;
  }

  if (chatExpanded) {
    dom.minimalChatFeed?.classList.add('hidden');
    dom.immersiveChatPill?.classList.add('hidden');
    dom.btnCollapseChat?.classList.remove('hidden');
    return;
  }

  dom.btnCollapseChat?.classList.add('hidden');
  const recent = state.wasmApi?.getRecentChat?.() || [];
  const now = performance.now();
  for (const msg of recent) {
    const sig = `${msg.id}::${msg.text}`;
    if (!chatSeenTimes.has(sig)) {
      chatSeenTimes.set(sig, now);
      if (mode === 'immersive') chatUnreadCount++;
    }
  }

  if (mode === 'minimal') {
    dom.immersiveChatPill?.classList.add('hidden');
    dom.minimalChatFeed?.classList.remove('hidden');
    if (dom.minimalChatFeed) {
      // Show only recent messages (last 9 seconds) cleanly without any black box!
      const fresh = recent
        .filter((m) => now - (chatSeenTimes.get(`${m.id}::${m.text}`) || now) < 9000)
        .slice(-4);
      if (fresh.length === 0) {
        dom.minimalChatFeed.classList.add('empty');
        dom.minimalChatFeed.innerHTML = '<span class="min-chat-hint">💬 Chat</span>';
      } else {
        dom.minimalChatFeed.classList.remove('empty');
        dom.minimalChatFeed.innerHTML = '';
        for (const m of fresh) {
          const div = document.createElement('div');
          div.className = `min-chat-line${m.kind === 'sys' ? ' sys' : ''}`;
          div.textContent = m.text;
          dom.minimalChatFeed.appendChild(div);
        }
      }
    }
  } else {
    // mode === 'immersive'
    dom.minimalChatFeed?.classList.add('hidden');
    dom.immersiveChatPill?.classList.remove('hidden');
    if (dom.chatUnreadBadge) {
      if (chatUnreadCount > 0) {
        dom.chatUnreadBadge.textContent = chatUnreadCount > 99 ? '99+' : String(chatUnreadCount);
        dom.chatUnreadBadge.classList.remove('hidden');
      } else {
        dom.chatUnreadBadge.classList.add('hidden');
      }
    }
  }
}

function applySettingsLive() {
  const s = state.settings;
  if (!s) return;
  document.documentElement.style.setProperty('--mob-hud-opacity', String((s.hudOpacity || 90) / 100));
  const showStats = s.showStats !== false;
  state.statsVisible = showStats;
  dom.hudStats?.classList.toggle('hidden', !showStats);
  if (!state.running || !state.wasmApi) return;

  const chatModeInt = s.chatMode === 'minimal' ? 1 : s.chatMode === 'immersive' ? 2 : 0;
  if (chatModeInt === 0) chatExpanded = false;

  state.wasmApi.setFpsCap?.(s.fpsCap);
  state.wasmApi.setRenderScale?.(s.renderScale);
  state.wasmApi.setChatMode?.(chatModeInt);
  state.wasmApi.setPcWasdMode?.((s.pcControlMode || 'wasd') === 'wasd' ? 1 : 0);
  state.wasmApi.applySettings?.(
    s.textureLod,
    s.groundMark ? 1 : 0,
    s.effects ? 1 : 0,
    s.apparel ? 1 : 0,
    s.showMounts ? 1 : 0,
    s.showBars ? 1 : 0,
    s.showBars ? 1 : 0,
    s.showBars ? 1 : 0,
    s.musicVol,
    s.sfxVol,
  );
  refreshChatOverlay();
}

function syncSettingsModalUi() {
  const s = state.settings;
  if (!s) return;

  document.querySelectorAll('#set-fps-group [data-fps]').forEach((b) => {
    b.classList.toggle('active', Number(b.getAttribute('data-fps')) === Number(s.fpsCap));
  });
  document.querySelectorAll('#set-scale-group [data-scale]').forEach((b) => {
    b.classList.toggle('active', Math.abs(Number(b.getAttribute('data-scale')) - Number(s.renderScale)) < 0.02);
  });
  document.querySelectorAll('#set-tex-group [data-tex]').forEach((b) => {
    b.classList.toggle('active', Number(b.getAttribute('data-tex')) === Number(s.textureLod));
  });
  document.querySelectorAll('#set-mob-ui-group [data-mobui]').forEach((b) => {
    b.classList.toggle('active', b.getAttribute('data-mobui') === s.mobileUiSize);
  });
  document.querySelectorAll('#set-chat-mode-group [data-chatmode]').forEach((b) => {
    b.classList.toggle('active', b.getAttribute('data-chatmode') === (s.chatMode || 'minimal'));
  });
  document.querySelectorAll('#set-pc-ctrl-group [data-pcctrl]').forEach((b) => {
    b.classList.toggle('active', b.getAttribute('data-pcctrl') === (s.pcControlMode || 'wasd'));
  });

  if (dom.setAntialias) dom.setAntialias.checked = Boolean(s.antialias);
  if (dom.setShowStats) dom.setShowStats.checked = s.showStats !== false;
  if (dom.setGroundMark) dom.setGroundMark.checked = Boolean(s.groundMark);
  if (dom.setEffects) dom.setEffects.checked = Boolean(s.effects);
  if (dom.setApparel) dom.setApparel.checked = Boolean(s.apparel);
  if (dom.setMounts) dom.setMounts.checked = Boolean(s.showMounts);
  if (dom.setBars) dom.setBars.checked = Boolean(s.showBars);
  if (dom.setTouchHud) dom.setTouchHud.checked = Boolean(state.touchEnabled);
  if (dom.setHudOpacity) dom.setHudOpacity.value = String(s.hudOpacity);
  if (dom.setHudOpacityVal) dom.setHudOpacityVal.textContent = `${s.hudOpacity}%`;
  if (dom.setMusicVol) dom.setMusicVol.value = String(s.musicVol);
  if (dom.setMusicVal) dom.setMusicVal.textContent = String(s.musicVol);
  if (dom.setSfxVol) dom.setSfxVol.value = String(s.sfxVol);
  if (dom.setSfxVal) dom.setSfxVal.textContent = String(s.sfxVol);

  const needsReload = state.running && (
    (bootAntialiasSnapshot !== null && Boolean(s.antialias) !== Boolean(bootAntialiasSnapshot)) ||
    (bootMobileUiSnapshot !== null && isMobileViewport() && s.mobileUiSize !== bootMobileUiSnapshot)
  );
  dom.settingsReloadBanner?.classList.toggle('hidden', !needsReload);
}

function wireSettingsModal() {
  const openModal = () => {
    syncSettingsModalUi();
    dom.settingsModal?.classList.remove('hidden');
  };
  const closeModal = () => {
    dom.settingsModal?.classList.add('hidden');
    if (state.running) dom.canvas.focus({ preventScroll: true });
  };

  dom.btnOpenSettings?.addEventListener('click', (ev) => {
    ev.stopPropagation();
    openModal();
  });
  dom.btnCloseSettings?.addEventListener('click', closeModal);
  dom.btnSettingsDone?.addEventListener('click', closeModal);
  dom.settingsModal?.addEventListener('click', (ev) => {
    if (ev.target === dom.settingsModal) closeModal();
  });

  // Settings Tabs
  document.querySelectorAll('[data-settings-tab]').forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.getAttribute('data-settings-tab');
      document.querySelectorAll('[data-settings-tab]').forEach((t) => t.classList.toggle('active', t === tab));
      document.querySelectorAll('[data-settings-pane]').forEach((p) => {
        p.classList.toggle('hidden', p.getAttribute('data-settings-pane') !== target);
      });
    });
  });

  const update = (patch) => {
    Object.assign(state.settings, patch);
    savePlayerSettings(state.settings);
    applySettingsLive();
    syncSettingsModalUi();
  };

  document.querySelectorAll('#set-fps-group [data-fps]').forEach((btn) => {
    btn.addEventListener('click', () => update({ fpsCap: Number(btn.getAttribute('data-fps')) }));
  });
  document.querySelectorAll('#set-scale-group [data-scale]').forEach((btn) => {
    btn.addEventListener('click', () => update({ renderScale: Number(btn.getAttribute('data-scale')) }));
  });
  document.querySelectorAll('#set-tex-group [data-tex]').forEach((btn) => {
    btn.addEventListener('click', () => update({ textureLod: Number(btn.getAttribute('data-tex')) }));
  });
  document.querySelectorAll('#set-mob-ui-group [data-mobui]').forEach((btn) => {
    btn.addEventListener('click', () => update({ mobileUiSize: btn.getAttribute('data-mobui') }));
  });
  document.querySelectorAll('#set-chat-mode-group [data-chatmode]').forEach((btn) => {
    btn.addEventListener('click', () => update({ chatMode: btn.getAttribute('data-chatmode') }));
  });
  document.querySelectorAll('#set-pc-ctrl-group [data-pcctrl]').forEach((btn) => {
    btn.addEventListener('click', () => update({ pcControlMode: btn.getAttribute('data-pcctrl') }));
  });

  dom.setAntialias?.addEventListener('change', () => update({ antialias: dom.setAntialias.checked }));
  dom.setShowStats?.addEventListener('change', () => update({ showStats: dom.setShowStats.checked }));
  dom.setGroundMark?.addEventListener('change', () => update({ groundMark: dom.setGroundMark.checked }));
  dom.setEffects?.addEventListener('change', () => update({ effects: dom.setEffects.checked }));
  dom.setApparel?.addEventListener('change', () => update({ apparel: dom.setApparel.checked }));
  dom.setMounts?.addEventListener('change', () => update({ showMounts: dom.setMounts.checked }));
  dom.setBars?.addEventListener('change', () => update({ showBars: dom.setBars.checked }));
  dom.setTouchHud?.addEventListener('change', () => {
    const show = Boolean(dom.setTouchHud.checked);
    setTouchOverlayVisible(show);
    if (isMobileViewport()) {
      dom.btnRestoreTouchHud?.classList.toggle('hidden', show);
    }
  });
  dom.setHudOpacity?.addEventListener('input', () => update({ hudOpacity: Number(dom.setHudOpacity.value) }));
  dom.setMusicVol?.addEventListener('input', () => update({ musicVol: Number(dom.setMusicVol.value) }));
  dom.setSfxVol?.addEventListener('input', () => update({ sfxVol: Number(dom.setSfxVol.value) }));

  dom.btnSettingsReset?.addEventListener('click', () => {
    state.settings = getDefaultSettings();
    savePlayerSettings(state.settings);
    applySettingsLive();
    syncSettingsModalUi();
  });

  dom.btnSettingsReload?.addEventListener('click', () => {
    window.location.reload();
  });

  dom.btnOpenHudEditor?.addEventListener('click', (ev) => {
    ev.preventDefault();
    ev.stopPropagation();
    closeModal();
    enterHudEditMode();
  });
}

// ============================================================================
// Interactive HUD Layout Editor (PC & Mobile: Drag & Resize Native Game HUD + Touch Buttons!)
// ============================================================================
const HUD_LAYOUT_KEY = 'arquipelago_hud_layout_v1';

const DOM_EDITABLE_DEFS = [
  // Shared (PC & Mobile)
  { id: 'stats',    label: 'Estatísticas (FPS/Ping)', shortLabel: 'FPS/Ping',  scope: 'both',   orientable: true,  getEl: () => dom.hudStats },
  // PC-only DOM bar
  { id: 'pcbar',    label: 'Botões do Topo',          shortLabel: 'Ações PC',  scope: 'pc',     orientable: true,  getEl: () => dom.hudPcActions },
  // Mobile-only DOM controls
  { id: 'joystick', label: 'Analógico',               shortLabel: 'Analógico', scope: 'mobile', orientable: false, getEl: () => dom.mobileJoystick },
  { id: 'attack',   label: 'Botão Ação',              shortLabel: 'Ação',      scope: 'mobile', orientable: false, getEl: () => dom.btnMobileAttack },
  { id: 'slot0',    label: 'Habilidade 1',            shortLabel: 'H1',        scope: 'mobile', orientable: false, getEl: () => document.querySelector('[data-fast-slot="0"]') },
  { id: 'slot1',    label: 'Habilidade 2',            shortLabel: 'H2',        scope: 'mobile', orientable: false, getEl: () => document.querySelector('[data-fast-slot="1"]') },
  { id: 'slot2',    label: 'Habilidade 3',            shortLabel: 'H3',        scope: 'mobile', orientable: false, getEl: () => document.querySelector('[data-fast-slot="2"]') },
  { id: 'slot3',    label: 'Habilidade 4',            shortLabel: 'H4',        scope: 'mobile', orientable: false, getEl: () => document.querySelector('[data-fast-slot="3"]') },
  { id: 'slot4',    label: 'Poção HP',                shortLabel: 'HP',        scope: 'mobile', orientable: false, getEl: () => document.querySelector('[data-fast-slot="4"]') },
  { id: 'slot5',    label: 'Poção SP',                shortLabel: 'SP',        scope: 'mobile', orientable: false, getEl: () => document.querySelector('[data-fast-slot="5"]') },
  { id: 'buffs',    label: 'Botão Buffs',             shortLabel: 'Buffs',     scope: 'mobile', orientable: true,  getEl: () => dom.btnMobExtraFan, getFlipEl: () => dom.mobExtraTray },
  { id: 'dock',     label: 'Barra de Menus',          shortLabel: 'Menus',     scope: 'mobile', orientable: true,  getEl: () => dom.mobTopCluster },
  { id: 'minchat',  label: 'Chat Rápido',             shortLabel: 'Chat',      scope: 'mobile', orientable: false, getEl: () => dom.minimalChatFeed },
];

function getCanvasInnerRect() {
  const canvas = dom.canvas;
  const rect = canvas.getBoundingClientRect();
  if (rect.width <= 0 || rect.height <= 0) {
    return { left: 0, top: 0, width: 1280, height: 720 };
  }
  if (canvas.classList.contains('mobile-fill')) {
    return { left: rect.left, top: rect.top, width: rect.width, height: rect.height };
  }
  const cw = state.chosenRes?.w || canvas.width || 1280;
  const ch = state.chosenRes?.h || canvas.height || 720;
  const canvasAspect = cw / ch;
  const rectAspect = rect.width / rect.height;
  let drawW = rect.width;
  let drawH = rect.height;
  let offX = 0;
  let offY = 0;
  if (rectAspect > canvasAspect) {
    drawW = rect.height * canvasAspect;
    offX = (rect.width - drawW) * 0.5;
  } else {
    drawH = rect.width / canvasAspect;
    offY = (rect.height - drawH) * 0.5;
  }
  return { left: rect.left + offX, top: rect.top + offY, width: drawW, height: drawH };
}

function loadSavedHudLayout() {
  try {
    const raw = localStorage.getItem(HUD_LAYOUT_KEY);
    if (!raw) return { native: {}, mobile: {} };
    const parsed = JSON.parse(raw);
    return {
      native: (parsed && typeof parsed.native === 'object' && parsed.native) || {},
      mobile: (parsed && typeof parsed.mobile === 'object' && parsed.mobile) || {},
    };
  } catch {
    return { native: {}, mobile: {} };
  }
}

function saveHudLayoutStore(layout) {
  try {
    localStorage.setItem(HUD_LAYOUT_KEY, JSON.stringify(layout));
  } catch {}
}

function applyMobileDomEntry(el, entry, def = null) {
  if (!el) return;
  const flipTarget = def?.getFlipEl ? def.getFlipEl() : el;
  if (!entry) {
    el.style.position = '';
    el.style.left = '';
    el.style.top = '';
    el.style.right = '';
    el.style.bottom = '';
    el.style.transform = '';
    el.style.transformOrigin = '';
    el.style.zIndex = '';
    flipTarget?.classList.remove('hud-vertical');
    return;
  }
  const vw = Math.max(320, window.innerWidth || 880);
  const vh = Math.max(200, window.innerHeight || 390);
  const leftPx = Math.max(0, Math.min(vw - 24, (entry.leftPct / 100) * vw));
  const topPx = Math.max(0, Math.min(vh - 24, (entry.topPct / 100) * vh));
  const sc = Math.max(0.5, Math.min(2.2, Number(entry.scale) || 1));
  // Detach from centered flex parent (#hud-corner) when customized!
  if (el.parentElement === dom.hudCorner) {
    el.style.position = 'fixed';
    el.style.zIndex = '31';
  }
  el.style.left = `${leftPx.toFixed(1)}px`;
  el.style.top = `${topPx.toFixed(1)}px`;
  el.style.right = 'auto';
  el.style.bottom = 'auto';
  el.style.transformOrigin = 'top left';
  el.style.transform = sc === 1 ? 'none' : `scale(${sc.toFixed(2)})`;
  if (def?.orientable && flipTarget) {
    flipTarget.classList.toggle('hud-vertical', Boolean(entry.vertical));
  }
}

function applySavedHudLayout(customStore = null) {
  const layout = customStore || loadSavedHudLayout();
  if (state.wasmApi?.getHudRects && state.wasmApi?.setHudFormLayout) {
    const info = state.wasmApi.getHudRects();
    const cw = info?.canvasW || state.chosenRes?.w || 1280;
    const ch = info?.canvasH || state.chosenRes?.h || 720;
    for (const [formId, entry] of Object.entries(layout.native || {})) {
      if (!entry || typeof entry !== 'object') continue;
      const x = Math.round(((entry.xPct || 0) / 100) * cw);
      const y = Math.round(((entry.yPct || 0) / 100) * ch);
      const sc = Math.max(0.5, Math.min(2.2, Number(entry.scale) || 1));
      state.wasmApi.setHudFormLayout(formId, x, y, sc, entry.vertical ? 1 : 0);
    }
  }
  const isMob = isMobileViewport() || state.touchEnabled;
  for (const def of DOM_EDITABLE_DEFS) {
    if (def.scope === 'mobile' && !isMob) continue;
    if (def.scope === 'pc' && isMob) continue;
    const el = def.getEl();
    if (!el) continue;
    applyMobileDomEntry(el, layout.mobile?.[def.id] || null, def);
  }
}

let hudEditSnapshot = null;
let hudEditDraft = null;
let hudEditItems = [];
let hudEditSelected = null;

function selectHudEditItem(item) {
  hudEditSelected = item;
  for (const it of hudEditItems) {
    it.boxEl?.classList.toggle('selected', it === item);
  }
  if (!item) {
    if (dom.hudEdSelectedName) dom.hudEdSelectedName.textContent = 'Toque ou arraste um elemento';
    dom.hudEdScaleWrap?.classList.add('hidden');
    dom.btnHudEdFlip?.classList.add('hidden');
    return;
  }
  if (dom.hudEdSelectedName) dom.hudEdSelectedName.textContent = item.label;
  dom.hudEdScaleWrap?.classList.remove('hidden');
  const pct = Math.round((item.scale || 1) * 100);
  if (dom.hudEdScale) dom.hudEdScale.value = String(pct);
  if (dom.hudEdScaleVal) dom.hudEdScaleVal.textContent = `${pct}%`;
  if (dom.btnHudEdFlip) {
    dom.btnHudEdFlip.classList.toggle('hidden', !item.orientable);
    dom.btnHudEdFlip.textContent = item.vertical ? '↻ Horizontal' : '↻ Vertical';
  }
}

function syncHudEditBoxStyle(item) {
  if (!item.boxEl) return;
  if (item.kind === 'native') {
    const cr = getCanvasInnerRect();
    const cw = item.canvasW || 1280;
    const ch = item.canvasH || 720;
    const sx = cr.width / cw;
    const sy = cr.height / ch;
    item.boxEl.style.left = `${(cr.left + item.x * sx).toFixed(1)}px`;
    item.boxEl.style.top = `${(cr.top + item.y * sy).toFixed(1)}px`;
    item.boxEl.style.width = `${Math.max(24, item.origW * item.scale * sx).toFixed(1)}px`;
    item.boxEl.style.height = `${Math.max(20, item.origH * item.scale * sy).toFixed(1)}px`;
  } else {
    const r = item.domEl.getBoundingClientRect();
    item.boxEl.style.left = `${r.left.toFixed(1)}px`;
    item.boxEl.style.top = `${r.top.toFixed(1)}px`;
    item.boxEl.style.width = `${Math.max(28, r.width).toFixed(1)}px`;
    item.boxEl.style.height = `${Math.max(28, r.height).toFixed(1)}px`;
  }
}

function applyHudEditItemTransform(item) {
  if (item.kind === 'native') {
    const cw = item.canvasW || 1280;
    const ch = item.canvasH || 720;
    const maxX = Math.max(0, cw - Math.round(item.origW * item.scale));
    const maxY = Math.max(0, ch - Math.round(item.origH * item.scale));
    item.x = Math.max(0, Math.min(maxX, Math.round(item.x)));
    item.y = Math.max(0, Math.min(maxY, Math.round(item.y)));
    state.wasmApi?.setHudFormLayout?.(item.id, item.x, item.y, item.scale, item.vertical ? 1 : 0);
    // Re-read origW/origH from C++ in case orientation flipped!
    const info = state.wasmApi?.getHudRects?.();
    const updated = info?.items?.find((f) => f.id === item.id);
    if (updated) {
      item.origW = updated.origW || item.origW;
      item.origH = updated.origH || item.origH;
      item.x = updated.x;
      item.y = updated.y;
    }
    hudEditDraft.native[item.id] = {
      xPct: Number(((item.x / cw) * 100).toFixed(3)),
      yPct: Number(((item.y / ch) * 100).toFixed(3)),
      scale: Number(item.scale.toFixed(2)),
      vertical: Boolean(item.vertical),
    };
  } else {
    const vw = Math.max(320, window.innerWidth || 880);
    const vh = Math.max(200, window.innerHeight || 390);
    const maxL = Math.max(0, vw - Math.round(item.origW * item.scale));
    const maxT = Math.max(0, vh - Math.round(item.origH * item.scale));
    item.left = Math.max(0, Math.min(maxL, item.left));
    item.top = Math.max(0, Math.min(maxT, item.top));
    const entry = {
      leftPct: Number(((item.left / vw) * 100).toFixed(3)),
      topPct: Number(((item.top / vh) * 100).toFixed(3)),
      scale: Number(item.scale.toFixed(2)),
      vertical: Boolean(item.vertical),
    };
    hudEditDraft.mobile[item.id] = entry;
    applyMobileDomEntry(item.domEl, entry, item.def);
    // Refresh measured base dimensions after orientation flip
    const r = item.domEl.getBoundingClientRect();
    if (r.width > 4 && r.height > 4) {
      item.origW = r.width / item.scale;
      item.origH = r.height / item.scale;
    }
  }
  syncHudEditBoxStyle(item);
}

function buildHudEditorHandles() {
  if (!dom.hudEditorLayer) return;
  dom.hudEditorLayer.innerHTML = '';
  hudEditItems = [];
  hudEditSelected = null;

  const info = state.wasmApi?.getHudRects?.();
  if (info && Array.isArray(info.items)) {
    for (const f of info.items) {
      if (!f.visible) continue;
      hudEditItems.push({
        kind: 'native',
        id: f.id,
        label: f.label,
        x: f.x,
        y: f.y,
        origW: f.origW || f.w,
        origH: f.origH || f.h,
        scale: f.scale || 1,
        orientable: Boolean(f.orientable),
        vertical: Boolean(f.vertical),
        canvasW: info.canvasW || 1280,
        canvasH: info.canvasH || 720,
      });
    }
  }

  const isMob = isMobileViewport() || state.touchEnabled;
  for (const def of DOM_EDITABLE_DEFS) {
    if (def.scope === 'mobile' && !state.touchEnabled) continue;
    if (def.scope === 'pc' && isMob) continue;
    const el = def.getEl();
    if (!el || el.classList.contains('hidden')) continue;
    const r = el.getBoundingClientRect();
    if (r.width < 8 || r.height < 8) continue;
    const saved = hudEditDraft.mobile?.[def.id];
    const sc = saved ? (Number(saved.scale) || 1) : 1;
    const flipTarget = def.getFlipEl ? def.getFlipEl() : el;
    const isVert = Boolean(saved?.vertical ?? flipTarget?.classList.contains('hud-vertical'));
    hudEditItems.push({
      kind: 'mobile',
      id: def.id,
      def,
      label: def.label,
      shortLabel: def.shortLabel || def.label,
      domEl: el,
      left: r.left,
      top: r.top,
      origW: r.width / sc,
      origH: r.height / sc,
      scale: sc,
      orientable: Boolean(def.orientable),
      vertical: isVert,
    });
  }

  for (const item of hudEditItems) {
    const box = document.createElement('div');
    box.className = `hud-ed-box${item.kind === 'native' ? ' native-box' : ''}`;
    box.setAttribute('data-ed-id', item.id);

    const lbl = document.createElement('span');
    lbl.className = 'hud-ed-label';
    lbl.textContent = item.shortLabel || item.label;
    box.appendChild(lbl);

    const resizer = document.createElement('div');
    resizer.className = 'hud-ed-resize';
    resizer.title = 'Arraste para redimensionar';
    box.appendChild(resizer);

    item.boxEl = box;
    syncHudEditBoxStyle(item);

    // Drag to reposition
    box.addEventListener('pointerdown', (ev) => {
      if (ev.target === resizer) return;
      ev.preventDefault();
      ev.stopPropagation();
      selectHudEditItem(item);
      try { box.setPointerCapture?.(ev.pointerId); } catch {}
      const startClientX = ev.clientX;
      const startClientY = ev.clientY;
      const cr = getCanvasInnerRect();
      const startX = item.kind === 'native' ? item.x : item.left;
      const startY = item.kind === 'native' ? item.y : item.top;

      const onMove = (mev) => {
        mev.preventDefault();
        const dx = mev.clientX - startClientX;
        const dy = mev.clientY - startClientY;
        if (item.kind === 'native') {
          item.x = startX + dx * ((item.canvasW || 1280) / Math.max(1, cr.width));
          item.y = startY + dy * ((item.canvasH || 720) / Math.max(1, cr.height));
        } else {
          item.left = startX + dx;
          item.top = startY + dy;
        }
        applyHudEditItemTransform(item);
      };
      const onUp = () => {
        window.removeEventListener('pointermove', onMove);
        window.removeEventListener('pointerup', onUp);
        window.removeEventListener('pointercancel', onUp);
      };
      window.addEventListener('pointermove', onMove, { passive: false });
      window.addEventListener('pointerup', onUp);
      window.addEventListener('pointercancel', onUp);
    });

    // Corner drag to resize
    resizer.addEventListener('pointerdown', (ev) => {
      ev.preventDefault();
      ev.stopPropagation();
      selectHudEditItem(item);
      try { resizer.setPointerCapture?.(ev.pointerId); } catch {}
      const startClientX = ev.clientX;
      const startScale = item.scale || 1;
      const onMove = (mev) => {
        mev.preventDefault();
        const dx = mev.clientX - startClientX;
        const nextScale = Math.max(0.5, Math.min(2.2, Math.round((startScale + dx / 110) * 20) / 20));
        item.scale = nextScale;
        applyHudEditItemTransform(item);
        const pct = Math.round(nextScale * 100);
        if (dom.hudEdScale) dom.hudEdScale.value = String(pct);
        if (dom.hudEdScaleVal) dom.hudEdScaleVal.textContent = `${pct}%`;
      };
      const onUp = () => {
        window.removeEventListener('pointermove', onMove);
        window.removeEventListener('pointerup', onUp);
        window.removeEventListener('pointercancel', onUp);
      };
      window.addEventListener('pointermove', onMove, { passive: false });
      window.addEventListener('pointerup', onUp);
      window.addEventListener('pointercancel', onUp);
    });

    dom.hudEditorLayer.appendChild(box);
  }
  selectHudEditItem(hudEditItems[0] || null);
}

function enterHudEditMode() {
  if (!state.running || !dom.hudEditorOverlay) return;
  hudEditSnapshot = loadSavedHudLayout();
  hudEditDraft = JSON.parse(JSON.stringify(hudEditSnapshot));
  dom.hudEditorOverlay.classList.remove('hidden');
  if (dom.hudEditorToolbar) {
    dom.hudEditorToolbar.style.left = '50%';
    dom.hudEditorToolbar.style.top = isMobileViewport() ? '52px' : '58px';
    dom.hudEditorToolbar.style.transform = 'translateX(-50%)';
  }
  buildHudEditorHandles();
}

function exitHudEditMode(saveChanges) {
  if (!dom.hudEditorOverlay) return;
  dom.hudEditorOverlay.classList.add('hidden');
  if (dom.hudEditorLayer) dom.hudEditorLayer.innerHTML = '';
  if (saveChanges && hudEditDraft) {
    saveHudLayoutStore(hudEditDraft);
  } else if (!saveChanges && hudEditSnapshot) {
    state.wasmApi?.resetHudFormLayouts?.();
    for (const def of DOM_EDITABLE_DEFS) {
      applyMobileDomEntry(def.getEl(), null, def);
    }
    applySavedHudLayout(hudEditSnapshot);
  }
  hudEditItems = [];
  hudEditSelected = null;
  if (state.running) dom.canvas.focus({ preventScroll: true });
}

function wireHudEditorControls() {
  dom.hudEdScale?.addEventListener('input', () => {
    if (!hudEditSelected) return;
    const sc = Math.max(0.5, Math.min(2.2, Number(dom.hudEdScale.value) / 100));
    hudEditSelected.scale = sc;
    if (dom.hudEdScaleVal) dom.hudEdScaleVal.textContent = `${Math.round(sc * 100)}%`;
    applyHudEditItemTransform(hudEditSelected);
  });

  dom.btnHudEdFlip?.addEventListener('click', (ev) => {
    ev.preventDefault();
    ev.stopPropagation();
    if (!hudEditSelected || !hudEditSelected.orientable) return;
    hudEditSelected.vertical = !hudEditSelected.vertical;
    applyHudEditItemTransform(hudEditSelected);
    if (dom.btnHudEdFlip) {
      dom.btnHudEdFlip.textContent = hudEditSelected.vertical ? '↻ Horizontal' : '↻ Vertical';
    }
  });

  dom.btnHudEdReset?.addEventListener('click', (ev) => {
    ev.preventDefault();
    hudEditDraft = { native: {}, mobile: {} };
    state.wasmApi?.resetHudFormLayouts?.();
    for (const def of DOM_EDITABLE_DEFS) {
      applyMobileDomEntry(def.getEl(), null, def);
    }
    buildHudEditorHandles();
  });

  dom.btnHudEdCancel?.addEventListener('click', (ev) => {
    ev.preventDefault();
    exitHudEditMode(false);
  });

  dom.btnHudEdSave?.addEventListener('click', (ev) => {
    ev.preventDefault();
    exitHudEditMode(true);
  });

  // Floating draggable HUD Editor toolbar (drag anywhere so it NEVER covers stats/minimap/buttons!)
  if (dom.hudEditorToolbar) {
    dom.hudEditorToolbar.addEventListener('pointerdown', (ev) => {
      if (ev.target.closest('button, input, label, select')) return;
      ev.preventDefault();
      ev.stopPropagation();
      const tb = dom.hudEditorToolbar;
      const rect = tb.getBoundingClientRect();
      tb.style.left = `${rect.left}px`;
      tb.style.top = `${rect.top}px`;
      tb.style.transform = 'none';
      tb.classList.add('dragging');
      try { tb.setPointerCapture?.(ev.pointerId); } catch {}
      const startX = ev.clientX;
      const startY = ev.clientY;
      const origLeft = rect.left;
      const origTop = rect.top;

      const onMove = (mev) => {
        mev.preventDefault();
        const vw = window.innerWidth || 1280;
        const vh = window.innerHeight || 720;
        const w = tb.offsetWidth || rect.width;
        const h = tb.offsetHeight || rect.height;
        const nextL = Math.max(4, Math.min(vw - w - 4, origLeft + (mev.clientX - startX)));
        const nextT = Math.max(4, Math.min(vh - h - 4, origTop + (mev.clientY - startY)));
        tb.style.left = `${nextL}px`;
        tb.style.top = `${nextT}px`;
      };
      const onUp = () => {
        tb.classList.remove('dragging');
        window.removeEventListener('pointermove', onMove);
        window.removeEventListener('pointerup', onUp);
        window.removeEventListener('pointercancel', onUp);
      };
      window.addEventListener('pointermove', onMove, { passive: false });
      window.addEventListener('pointerup', onUp);
      window.addEventListener('pointercancel', onUp);
    });
  }
}

// ============================================================================
// Native-Style Mobile Pirate-RPG Modal (Status, Skills & Quests)
// ============================================================================
let mobRpgOpen = false;
let mobRpgTab = 'status';
let mobRpgSkillFilter = 'all';
let mobRpgAbandonArmedId = -1;
let mobRpgRefreshTimer = 0;

function escapeHtml(s) {
  return String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function cleanGameRichText(raw) {
  let txt = String(raw || '');
  // Convert legacy game color tags like <rText>, <bText>, <pText>, <gText>, <yText> into clean readable text
  txt = txt.replace(/<[a-zA-Z]([^<>]*)>/g, '$1');
  txt = txt.replace(/\\n/g, '\n');
  return txt.trim();
}

function extractQuestCoords(text) {
  const out = [];
  const seen = new Set();
  const KNOWN_MAPS = [
    'Argent City', 'Shaitan City', 'Icicle Castle', 'Thundoria Castle',
    'Thundoria', 'Ascaron', 'Magical Ocean', 'Deep Blue', 'Dream Island',
    'Zephyr Isle', 'Glacier Isle', 'Outlaw Isle', 'Isle of Chill', 'Canary Isle',
    'Cupid Isle', 'Isle of Fortune', 'Summer Island', 'Autumn Island', 'Spring Town',
  ];
  const re = /\(\s*(\d{1,4})\s*,\s*(\d{1,4})\s*\)/g;
  let m;
  while ((m = re.exec(text)) !== null) {
    const x = m[1];
    const y = m[2];
    const key = `${x},${y}`;
    if (seen.has(key)) continue;
    seen.add(key);
    const before = text.slice(Math.max(0, m.index - 42), m.index);
    let mapName = '';
    for (const km of KNOWN_MAPS) {
      if (before.toLowerCase().includes(km.toLowerCase())) {
        mapName = km;
        break;
      }
    }
    const label = mapName ? `${mapName} (${x}, ${y})` : `(${x}, ${y})`;
    const navArg = `${mapName || 'Argent City'}(${x},${y})`;
    out.push({ label, navArg });
  }
  return out;
}

function openMobRpgModal(tab = 'status') {
  if (!dom.mobRpgModal || !state.running) return;
  mobRpgOpen = true;
  mobRpgTab = tab;
  mobRpgAbandonArmedId = -1;
  dom.mobRpgModal.classList.remove('hidden');
  switchMobRpgTab(tab);
  if (mobRpgRefreshTimer) window.clearInterval(mobRpgRefreshTimer);
  mobRpgRefreshTimer = window.setInterval(() => {
    if (mobRpgOpen && state.running) {
      renderMobRpgActivePane();
    }
  }, 950);
}

function closeMobRpgModal() {
  mobRpgOpen = false;
  mobRpgAbandonArmedId = -1;
  if (mobRpgRefreshTimer) {
    window.clearInterval(mobRpgRefreshTimer);
    mobRpgRefreshTimer = 0;
  }
  dom.mobRpgModal?.classList.add('hidden');
  syncActiveWindowHighlights();
  if (state.running) dom.canvas.focus({ preventScroll: true });
}

function switchMobRpgTab(tab) {
  mobRpgTab = tab;
  mobRpgAbandonArmedId = -1;
  document.querySelectorAll('[data-rpg-tab]').forEach((b) => {
    b.classList.toggle('active', b.getAttribute('data-rpg-tab') === tab);
  });
  document.querySelectorAll('[data-rpg-pane]').forEach((p) => {
    p.classList.toggle('hidden', p.getAttribute('data-rpg-pane') !== tab);
  });
  if (tab === 'quests') {
    const q = state.wasmApi?.getQuestsState?.();
    if (q && q.quests?.length > 0 && (!q.detail || q.selectedId === 65535)) {
      state.wasmApi?.selectQuest?.(q.quests[0].id);
    }
  }
  renderMobRpgActivePane();
}

function renderMobRpgActivePane() {
  if (mobRpgTab === 'status') renderRpgStatus();
  else if (mobRpgTab === 'skills') renderRpgSkills();
  else if (mobRpgTab === 'quests') renderRpgQuests();
}

function renderRpgStatus() {
  if (!dom.rpgPaneStatus) return;
  const st = state.wasmApi?.getCharStatus?.();
  if (!st || !st.ok) {
    dom.rpgPaneStatus.innerHTML = '<div class="rpg-empty">Entre no mundo para ver os atributos do personagem.</div>';
    return;
  }
  const hpPct = Math.max(0, Math.min(100, Math.round((st.hp / Math.max(1, st.maxHp)) * 100)));
  const spPct = Math.max(0, Math.min(100, Math.round((st.sp / Math.max(1, st.maxSp)) * 100)));
  const expPct = Math.max(0, Math.min(100, Math.round((st.exp / Math.max(1, st.expMax)) * 100)));
  const attrs = [
    { key: 'str', code: 'FOR', label: 'Força (Ataque físico)', val: st.str },
    { key: 'agi', code: 'AGI', label: 'Agilidade (Esquiva / Vel.)', val: st.agi },
    { key: 'dex', code: 'ACC', label: 'Precisão (Acerto / Arco)', val: st.dex },
    { key: 'con', code: 'CON', label: 'Constituição (HP / Def.)', val: st.con },
    { key: 'sta', code: 'ESP', label: 'Espírito (SP / Magia)', val: st.sta },
  ];

  dom.rpgPaneStatus.innerHTML = `
    <div class="rpg-status-grid">
      <div class="rpg-box">
        <div class="rpg-box-title">
          <span>Personagem</span>
          <span class="rpg-tag">Nv. ${st.lv}</span>
        </div>
        <div class="rpg-char-name">${escapeHtml(st.name || 'Pirata')}</div>
        <div class="rpg-char-sub">
          <span class="rpg-tag">${escapeHtml(st.job || 'Novato')}</span>
          ${st.guild ? `<span class="rpg-tag">⚓ ${escapeHtml(st.guild)}</span>` : ''}
        </div>
        <div class="rpg-bar-row">
          <div class="rpg-bar-head"><span>HP</span><span>${st.hp} / ${st.maxHp}</span></div>
          <div class="rpg-bar-track"><div class="rpg-bar-fill hp" style="width:${hpPct}%"></div></div>
        </div>
        <div class="rpg-bar-row">
          <div class="rpg-bar-head"><span>SP</span><span>${st.sp} / ${st.maxSp}</span></div>
          <div class="rpg-bar-track"><div class="rpg-bar-fill sp" style="width:${spPct}%"></div></div>
        </div>
        <div class="rpg-bar-row">
          <div class="rpg-bar-head"><span>EXP</span><span>${expPct}%</span></div>
          <div class="rpg-bar-track"><div class="rpg-bar-fill exp" style="width:${expPct}%"></div></div>
        </div>
        <div class="rpg-meta-row"><span>Ouro</span><strong>${Number(st.gold || 0).toLocaleString('pt-BR')} G</strong></div>
        <div class="rpg-meta-row"><span>Reputação</span><strong>${st.fame}</strong></div>
      </div>

      <div class="rpg-box">
        <div class="rpg-box-title">
          <span>Atributos Base</span>
          <span class="rpg-ap-badge${st.ap <= 0 ? ' zero' : ''}">Pontos: ${st.ap}</span>
        </div>
        ${attrs.map((a) => `
          <div class="rpg-attr-row">
            <div class="rpg-attr-name">
              <strong>${a.code}</strong>
              <span>${a.label}</span>
            </div>
            <div class="rpg-attr-right">
              <span class="rpg-attr-val">${a.val}</span>
              <button class="rpg-plus-btn" type="button" data-add-attr="${a.key}" ${st.ap <= 0 ? 'disabled' : ''}>+</button>
            </div>
          </div>
        `).join('')}
      </div>

      <div class="rpg-box">
        <div class="rpg-box-title">
          <span>Combate</span>
          <span class="rpg-tag">Skills: ${st.tp}</span>
        </div>
        <div class="rpg-combat-grid">
          <div class="rpg-stat-tile"><span>Ataque</span><strong>${st.minAtk} – ${st.maxAtk}</strong></div>
          <div class="rpg-stat-tile"><span>Defesa</span><strong>${st.def}</strong></div>
          <div class="rpg-stat-tile"><span>Res. Física</span><strong>${st.pdef}</strong></div>
          <div class="rpg-stat-tile"><span>Precisão</span><strong>${st.hit}</strong></div>
          <div class="rpg-stat-tile"><span>Esquiva</span><strong>${st.flee}</strong></div>
          <div class="rpg-stat-tile"><span>Vel. Ataque</span><strong>${st.aspd}</strong></div>
          <div class="rpg-stat-tile"><span>Vel. Mov.</span><strong>${st.mspd}</strong></div>
          <div class="rpg-stat-tile"><span>Crítico</span><strong>${st.crt}</strong></div>
        </div>
      </div>
    </div>
  `;

  dom.rpgPaneStatus.querySelectorAll('[data-add-attr]').forEach((btn) => {
    btn.addEventListener('click', (ev) => {
      ev.preventDefault();
      ev.stopPropagation();
      const attr = btn.getAttribute('data-add-attr');
      if (!attr) return;
      state.wasmApi?.addAttrPoint?.(attr);
      window.setTimeout(renderRpgStatus, 180);
    });
  });
}

function findFirstAvailableCombatSlot() {
  const labels = state.wasmApi?.getHotbarLabels?.() || [];
  // Prefer combat arc slots 0, 1, 2, 3, then buff slots 6..11
  const order = [0, 1, 2, 3, 6, 7, 8, 9, 10, 11];
  for (const idx of order) {
    if (!labels[idx] || !labels[idx].filled) return idx;
  }
  return 0;
}

function renderRpgSkills() {
  if (!dom.rpgSkillsList) return;
  const data = state.wasmApi?.getSkillsDetail?.();
  if (!data || !data.ok) {
    dom.rpgSkillsList.innerHTML = '<div class="rpg-empty">Nenhuma habilidade carregada ainda.</div>';
    return;
  }
  if (dom.rpgSkillPoints) {
    dom.rpgSkillPoints.innerHTML = `Combate: <strong>${data.tp}</strong> · Vida: <strong>${data.lifeTp}</strong>`;
  }
  const list = (data.skills || []).filter((s) => mobRpgSkillFilter === 'all' || s.tab === mobRpgSkillFilter);
  if (list.length === 0) {
    dom.rpgSkillsList.innerHTML = '<div class="rpg-empty">Nenhuma habilidade disponível nesta categoria.</div>';
    return;
  }

  dom.rpgSkillsList.innerHTML = '';
  for (const sk of list) {
    const card = document.createElement('div');
    card.className = `rpg-skill-card${sk.canUpgrade ? ' upgradeable' : ''}`;
    const cdSec = sk.cd > 0 ? `${(sk.cd / 1000).toFixed(1)}s` : 'Instant';
    const metaParts = [sk.passive ? 'Passiva' : 'Ativa'];
    if (sk.sp > 0) metaParts.push(`${sk.sp} SP`);
    if (!sk.passive && sk.cd > 0) metaParts.push(`CD ${cdSec}`);
    const descText = cleanGameRichText(sk.desc || sk.effect || '');
    const slotText = sk.slot >= 0 ? `F${sk.slot + 1}` : '';

    card.innerHTML = `
      <div class="rpg-skill-top">
        <div class="rpg-skill-ico-wrap">
          <img alt="" data-sk-ico="${escapeHtml(sk.icon || '')}" />
          ${slotText ? `<span class="rpg-skill-slot-badge">${slotText}</span>` : ''}
        </div>
        <div class="rpg-skill-info">
          <div class="rpg-skill-head">
            <span class="rpg-skill-name">${escapeHtml(sk.name)}</span>
            <span class="rpg-skill-lv">${sk.isMax ? `Nv.${sk.lv} MAX` : `Nv.${sk.lv}`}</span>
          </div>
          <div class="rpg-skill-meta">${escapeHtml(metaParts.join(' · '))}</div>
        </div>
      </div>
      ${descText ? `<div class="rpg-skill-desc">${escapeHtml(descText)}</div>` : ''}
      <div class="rpg-skill-actions">
        ${sk.canUpgrade ? `<button class="rpg-act-btn upgrade" type="button" data-sk-upg="${sk.id}">▲ Upar (+1)</button>` : ''}
        ${!sk.passive && sk.lv > 0 ? `<button class="rpg-act-btn equip" type="button" data-sk-equip="${sk.id}" data-sk-type="${sk.scType}">${slotText ? `⚡ Trocar (${slotText})` : '⚡ Equipar'}</button>` : ''}
        ${!sk.passive && sk.lv > 0 ? `<button class="rpg-act-btn" type="button" data-sk-use="${sk.id}">▶ Usar</button>` : ''}
      </div>
    `;

    const img = card.querySelector('img[data-sk-ico]');
    if (img && sk.icon) {
      requestGameIconUrl(sk.icon, (url) => {
        if (url) img.src = url;
      });
    } else if (img) {
      img.style.display = 'none';
    }

    card.querySelector('[data-sk-upg]')?.addEventListener('click', (ev) => {
      ev.preventDefault();
      state.wasmApi?.upgradeSkill?.(sk.id);
      window.setTimeout(() => {
        renderRpgSkills();
        refreshMobileSkillWheel();
      }, 220);
    });

    card.querySelector('[data-sk-equip]')?.addEventListener('click', (ev) => {
      ev.preventDefault();
      const targetSlot = findFirstAvailableCombatSlot();
      state.wasmApi?.assignFastSlot?.(targetSlot, sk.scType, sk.id);
      window.setTimeout(() => {
        refreshMobileSkillWheel();
        renderRpgSkills();
      }, 140);
    });

    card.querySelector('[data-sk-use]')?.addEventListener('click', (ev) => {
      ev.preventDefault();
      state.wasmApi?.execSkill?.(sk.id);
      closeMobRpgModal();
    });

    dom.rpgSkillsList.appendChild(card);
  }
}

function renderRpgQuests() {
  if (!dom.rpgQuestsList || !dom.rpgQuestDetail) return;
  const data = state.wasmApi?.getQuestsState?.();
  const quests = data?.quests || [];

  if (quests.length === 0) {
    dom.rpgQuestsList.innerHTML = '<div class="rpg-empty">Você não tem missões ativas no momento.<br/>Fale com NPCs nas cidades para aceitar quests!</div>';
    dom.rpgQuestDetail.innerHTML = '<div class="rpg-empty">Nenhuma missão selecionada.</div>';
    return;
  }

  const catLabels = { story: 'História', normal: 'Normal', guild: 'Guilda' };
  const stateLabels = { pending: 'Em andamento', complete: '✓ Completa', failed: '✕ Falhou' };

  dom.rpgQuestsList.innerHTML = '';
  for (const q of quests) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `rpg-quest-item${q.id === data.selectedId ? ' active' : ''}`;
    btn.innerHTML = `
      <span class="rpg-quest-title">${escapeHtml(q.name)}</span>
      <span class="rpg-quest-badges">
        <span class="rpg-q-pill">${catLabels[q.cat] || 'Missão'}</span>
        <span class="rpg-q-pill ${q.state}">${stateLabels[q.state] || q.state}</span>
      </span>
    `;
    btn.addEventListener('click', (ev) => {
      ev.preventDefault();
      mobRpgAbandonArmedId = -1;
      state.wasmApi?.selectQuest?.(q.id);
      window.setTimeout(renderRpgQuests, 180);
    });
    dom.rpgQuestsList.appendChild(btn);
  }

  const det = data.detail;
  if (!det) {
    dom.rpgQuestDetail.innerHTML = '<div class="rpg-empty">Carregando detalhes da missão...</div>';
    return;
  }

  const cleanDesc = cleanGameRichText(det.desc || '');
  const coords = extractQuestCoords(cleanDesc + '\n' + (det.needs || []).map((n) => n.text).join('\n'));
  const armed = mobRpgAbandonArmedId === det.id;

  dom.rpgQuestDetail.innerHTML = `
    <div class="rpg-qd-title">${escapeHtml(det.title || 'Missão')}</div>
    ${cleanDesc ? `<div class="rpg-qd-desc">${escapeHtml(cleanDesc)}</div>` : ''}
    ${coords.length > 0 ? `
      <div class="rpg-qd-section-label">Navegação Rápida</div>
      <div>${coords.map((c) => `<button class="rpg-coord-btn" type="button" data-q-coord="${escapeHtml(c.navArg)}">🧭 Ir até ${escapeHtml(c.label)}</button>`).join('')}</div>
    ` : ''}
    ${(det.needs && det.needs.length > 0) ? `
      <div class="rpg-qd-section-label">Objetivos</div>
      ${det.needs.map((nd) => {
        const hasCount = nd.kind === 'item' || nd.kind === 'kill';
        const done = hasCount && nd.cur >= nd.max && nd.max > 0;
        const prefix = nd.kind === 'kill' ? '⚔️ ' : nd.kind === 'item' ? '🎒 ' : '• ';
        return `
          <div class="rpg-need-row">
            <span>${prefix}${escapeHtml(cleanGameRichText(nd.text))}</span>
            ${hasCount ? `<span class="rpg-need-count${done ? ' done' : ''}">${nd.cur} / ${nd.max}${done ? ' ✓' : ''}</span>` : ''}
          </div>
        `;
      }).join('')}
    ` : ''}
    ${(det.prizes && det.prizes.length > 0) ? `
      <div class="rpg-qd-section-label">Recompensas</div>
      <div class="rpg-prizes-wrap">
        ${det.prizes.map((pr, idx) => `
          <span class="rpg-prize-chip">
            ${pr.icon ? `<img alt="" data-pr-ico="${idx}" />` : (pr.kind === 'gold' ? '🪙' : '🎁')}
            <span>${escapeHtml(pr.name)}${pr.qty > 0 ? ` ×${pr.qty}` : ''}</span>
          </span>
        `).join('')}
      </div>
    ` : ''}
    <div class="rpg-qd-footer">
      <button id="btn-rpg-abandon" class="rpg-danger-btn${armed ? ' confirm' : ''}" type="button">
        ${armed ? 'Confirmar Abandono?' : '🗑 Abandonar Missão'}
      </button>
    </div>
  `;

  (det.prizes || []).forEach((pr, idx) => {
    if (!pr.icon) return;
    const img = dom.rpgQuestDetail.querySelector(`img[data-pr-ico="${idx}"]`);
    if (img) {
      requestGameIconUrl(pr.icon, (url) => {
        if (url) img.src = url;
      });
    }
  });

  dom.rpgQuestDetail.querySelectorAll('[data-q-coord]').forEach((btn) => {
    btn.addEventListener('click', (ev) => {
      ev.preventDefault();
      const coord = btn.getAttribute('data-q-coord');
      if (coord) {
        state.wasmApi?.navigateQuestCoord?.(coord);
        closeMobRpgModal();
      }
    });
  });

  dom.rpgQuestDetail.querySelector('#btn-rpg-abandon')?.addEventListener('click', (ev) => {
    ev.preventDefault();
    if (mobRpgAbandonArmedId !== det.id) {
      mobRpgAbandonArmedId = det.id;
      renderRpgQuests();
      return;
    }
    mobRpgAbandonArmedId = -1;
    state.wasmApi?.abandonQuest?.(det.id);
    window.setTimeout(renderRpgQuests, 260);
  });
}

function wireMobileRpgModal() {
  document.querySelectorAll('[data-rpg-tab]').forEach((btn) => {
    btn.addEventListener('click', (ev) => {
      ev.preventDefault();
      const tab = btn.getAttribute('data-rpg-tab');
      if (tab) switchMobRpgTab(tab);
    });
  });

  document.querySelectorAll('[data-sk-tab]').forEach((btn) => {
    btn.addEventListener('click', (ev) => {
      ev.preventDefault();
      mobRpgSkillFilter = btn.getAttribute('data-sk-tab') || 'all';
      document.querySelectorAll('[data-sk-tab]').forEach((b) => {
        b.classList.toggle('active', b === btn);
      });
      renderRpgSkills();
    });
  });

  dom.btnCloseRpg?.addEventListener('click', (ev) => {
    ev.preventDefault();
    closeMobRpgModal();
  });

  dom.btnRpgClassic?.addEventListener('click', (ev) => {
    ev.preventDefault();
    const cur = mobRpgTab;
    closeMobRpgModal();
    state.wasmApi?.toggleWindow?.(cur);
    syncActiveWindowHighlights();
  });

  dom.mobRpgModal?.addEventListener('click', (ev) => {
    if (ev.target === dom.mobRpgModal) closeMobRpgModal();
  });
}

// ============================================================================
// Main Boot Orchestrator
// ============================================================================
async function startBootSequence(options = { mode: 'oauth' }) {
  if (state.booting) return;
  state.booting = true;
  state.lastBootOptions = options;
  showError('');

  // Immediately lock landscape + fullscreen on mobile on the Play gesture!
  if (isMobileViewport()) {
    enterMobileLandscapeFullscreen();
  }

  dom.authSection.classList.add('hidden');
  dom.loadingSection.classList.remove('hidden');
  dom.btnRetry.classList.add('hidden');

  try {
    const assetBase = `${state.config.gatewayUrl}/assets`;
    window.__TOP_ASSET_BASE__ = assetBase;

    const wsBase = httpToWsBase(state.config.gatewayUrl);

    if (options.mode === 'oauth') {
      if (!state.sessionToken) {
        throw new Error('Sessão não autenticada. Faça login com Google ou Discord.');
      }
      setProgress('Obtendo credenciais seguras...', 2);
      const ticket = await fetchWasmTicket(state.sessionToken);
      const urlChar = new URLSearchParams(window.location.search).get('char') || '';
      window.__TOP_AUTOLOGIN__ = {
        username: ticket.username,
        password: ticket.password,
        region: ticket.region,
        server: ticket.server,
        ...(urlChar ? { autoChar: urlChar } : {}),
      };
      window.__TOP_WS_URL__ = `${wsBase}/ws-raw?token=${encodeURIComponent(state.sessionToken)}`;
      appendLog(`Ticket WASM pronto para conta ${ticket.username}.`);
    } else {
      // Localhost / Dev mode
      const devUser = (dom.devUser.value || '').trim();
      const devPass = dom.devPass.value || '';
      if (devUser && devPass) {
        window.__TOP_AUTOLOGIN__ = {
          username: devUser,
          password: devPass,
          region: '1',
          server: '1',
        };
      } else {
        window.__TOP_AUTOLOGIN__ = null;
      }
      window.__TOP_WS_URL__ = state.sessionToken
        ? `${wsBase}/ws-raw?token=${encodeURIComponent(state.sessionToken)}`
        : `${wsBase}/ws-raw`;
      appendLog('Iniciando em modo local/dev.');
    }

    const downloadedFiles = await prefetchBootAssets(assetBase);
    await launchWasmClient(downloadedFiles);
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    showError(msg);
    dom.btnRetry.classList.remove('hidden');
    state.booting = false;
  }
}

// ============================================================================
// HUD Utility Controls
// ============================================================================
function setTouchOverlayVisible(visible) {
  // Never enable Mobile Touch UI on Desktop PC!
  if (!isMobileViewport()) {
    state.touchEnabled = false;
    dom.touchOverlay.classList.add('hidden');
    return;
  }
  state.touchEnabled = Boolean(visible);
  dom.touchOverlay.classList.toggle('hidden', !state.touchEnabled);
}

function wireUiControls() {
  dom.btnDiscord.addEventListener('click', startDiscordOAuth);

  dom.btnPlaySession.addEventListener('click', () => {
    startBootSequence({ mode: 'oauth' });
  });

  dom.btnLogout.addEventListener('click', () => {
    saveSession(null);
    showError('');
  });

  dom.btnDevSkip.addEventListener('click', () => {
    startBootSequence({ mode: 'dev' });
  });

  dom.btnRetry.addEventListener('click', () => {
    startBootSequence(state.lastBootOptions || { mode: state.sessionToken ? 'oauth' : 'dev' });
  });

  dom.btnToggleLog.addEventListener('click', () => {
    const hidden = dom.bootLog.classList.toggle('hidden');
    dom.btnToggleLog.textContent = hidden ? 'Mostrar logs ▾' : 'Ocultar logs ▴';
  });

  dom.btnToggleAudio.addEventListener('click', () => {
    state.audioMuted = !state.audioMuted;
    audioEngine.setMuted(state.audioMuted);
    dom.btnToggleAudio.textContent = state.audioMuted ? '🔇' : '🔊';
    dom.btnToggleAudio.classList.toggle('active', !state.audioMuted);
  });

  const returnToPortal = () => {
    if (window.parent && window.parent !== window) {
      try {
        window.parent.postMessage({ type: 'arquipelago:exit-game' }, window.location.origin);
        return;
      } catch {}
    }
    window.location.assign(SITE_ROOT);
  };
  document.getElementById('btn-hud-portal')?.addEventListener('click', returnToPortal);
  document.getElementById('btn-return-portal')?.addEventListener('click', returnToPortal);

  dom.btnToggleFullscreen.addEventListener('click', () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  });
}

// ============================================================================
// Entry Point
// ============================================================================
async function main() {
  try { Error.stackTraceLimit = 50; } catch {}
  window.addEventListener('error', (ev) => {
    const err = ev.error;
    let decoded = '';
    try {
      if (err && window.Module && typeof window.Module.getExceptionMessage === 'function') {
        decoded = JSON.stringify(window.Module.getExceptionMessage(err));
      }
    } catch {}
    console.error('[GLOBAL-ERR]', ev.message, decoded, err?.stack || '');
  });
  window.addEventListener('unhandledrejection', (ev) => {
    const err = ev.reason;
    let decoded = '';
    try {
      if (err && window.Module && typeof window.Module.getExceptionMessage === 'function') {
        decoded = JSON.stringify(window.Module.getExceptionMessage(err));
      }
    } catch {}
    console.error('[GLOBAL-REJ]', String(err), decoded, err?.stack || '');
  });
  state.settings = loadPlayerSettings();
  installVfsActivityMonitor();
  wireUiControls();
  wireSettingsModal();
  wireHudEditorControls();
  wireMobileRpgModal();
  installInputBridge();
  applySettingsLive();
  syncSettingsModalUi();

  await loadConfig();
  await Promise.all([checkGatewayHealth(), restoreAuthSession()]);

  const params = new URLSearchParams(window.location.search);
  const fromPortal = params.get('portal') === '1' || IS_PLAY_SUBROUTE;
  const devMode = params.get('dev') === '1';

  // Portal-first architecture: login happens on the Portal (/), NEVER inside /play!
  if (state.sessionToken && (fromPortal || params.get('autostart') === '1')) {
    dom.authSection?.classList.add('hidden');
    startBootSequence({ mode: 'oauth' });
    return;
  }

  if (!devMode && !state.sessionToken && (IS_PLAY_SUBROUTE || window.location.pathname.endsWith('play.html'))) {
    try {
      sessionStorage.setItem('arquipelago_post_login_path', window.location.pathname + window.location.search);
    } catch {}
    window.location.replace(SITE_ROOT);
    return;
  }

  await initGoogleSignIn();
  if (params.get('autostart') === '1') {
    startBootSequence({ mode: state.sessionToken ? 'oauth' : 'dev' });
  }
}

main();
