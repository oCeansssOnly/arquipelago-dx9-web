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
  hudFps: document.getElementById('hud-fps'),
  hudPing: document.getElementById('hud-ping'),
  hudFetchDot: document.getElementById('hud-fetch-dot'),
  hudFetchCount: document.getElementById('hud-fetch-count'),
  btnToggleStats: document.getElementById('btn-toggle-stats'),
  btnToggleAudio: document.getElementById('btn-toggle-audio'),
  btnToggleTouch: document.getElementById('btn-toggle-touch'),
  btnToggleFullscreen: document.getElementById('btn-toggle-fullscreen'),
  touchOverlay: document.getElementById('touch-overlay'),
  btnMobileKbd: document.getElementById('btn-mobile-kbd'),
};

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

function chooseBestResolution() {
  const vw = Math.max(320, window.innerWidth || 1280);
  const vh = Math.max(240, window.innerHeight || 720);
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const touch = isTouchDevice();

  // On phones/tablets, 800x600 or 1152x648 keeps classic ToP UI widgets comfortably tappable
  if (touch) {
    if (Math.max(vw, vh) < 920) return TOP_RESOLUTIONS[0]; // 800x600
    return TOP_RESOLUTIONS[1]; // 1152x648
  }

  const targetW = vw * (dpr > 1.25 ? 1 : 1);
  const targetH = vh;
  let best = (targetW >= 960) ? TOP_RESOLUTIONS[2] : TOP_RESOLUTIONS[0]; // 1280x720 widescreen default on desktop
  for (const r of TOP_RESOLUTIONS) {
    if (r.w >= best.w && r.w <= targetW + 64 && r.h <= targetH + 140) {
      best = r;
    }
  }
  return best;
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
async function loadConfig() {
  const params = new URLSearchParams(window.location.search);
  let fileCfg = {};
  try {
    const res = await fetch('./config.json', { cache: 'no-store' });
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

  state.config = {
    gatewayUrl,
    googleClientId: params.get('googleClientId') || fileCfg.googleClientId || '',
    discordClientId: params.get('discordClientId') || fileCfg.discordClientId || '',
    serverName: fileCfg.serverName || 'Arquipélago DX9',
    gameJsUrl: params.get('gameJs') || fileCfg.gameJsUrl || './Game.js',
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

  async put(key, bytes, size) {
    if (!this.db) return;
    try {
      await new Promise((resolve) => {
        const tx = this.db.transaction(IDB_STORE, 'readwrite');
        tx.objectStore(IDB_STORE).put({ key, size, data: bytes, ts: Date.now() });
        tx.oncomplete = () => resolve();
        tx.onerror = () => resolve();
      });
    } catch {
      // Ignore quota / private mode errors
    }
  }
}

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
  const downloaded = new Map(); // relPath -> Uint8Array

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
    const cacheKey = `${assetBase}::${relPath.toLowerCase()}`;

    if (cacheReady) {
      const cached = await cache.get(cacheKey, size);
      if (cached) {
        downloaded.set(relPath, cached);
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
        if (cacheReady && bytes.byteLength <= 40 * 1024 * 1024) {
          cache.put(cacheKey, bytes, size || bytes.byteLength);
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

  appendLog(
    `Assets baixados: ${downloaded.size}/${totalFiles} (${cacheHits} do cache, ${failedCount} falhas).`,
  );
  return downloaded;
}

function buildSystemIni(resInfo) {
  return [
    '[gameOption]',
    'cameraMode=1',
    'runMode=1',
    'helpMode=1',
    'apparel=1',
    'effect=1',
    'state=1',
    'enemynames=1',
    'showbars=1',
    'showpercentages=1',
    'showinfo=1',
    'framerate=1',
    'showmounts=1',
    '[video]',
    'texture=0',
    'animation=1',
    'cameraRotate=1',
    'groundMark=1',
    'depth32=1',
    'quality=0',
    'fullScreen=0',
    `resolution=${resInfo.id}`,
    '[audio]',
    'musicSound=6',
    'musicEffect=6',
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

  // Account for `object-fit: contain` letterboxing so pointer hits match rendered pixels 1:1
  const cw = canvas.width || state.chosenRes.w;
  const ch = canvas.height || state.chosenRes.h;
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

  // --- Desktop Keyboard ---
  window.addEventListener('keydown', (ev) => {
    if (!state.running) return;
    if (document.activeElement === dom.mobileKbdInput) return;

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
    const vk = eventToVk(ev);
    if (!vk) return;
    const isSys = Boolean(ev.altKey || vk === 0x79);
    dispatchKey(vk, false, false, isSys);
  });

  // --- Window Focus / Visibility ---
  window.addEventListener('blur', () => {
    if (state.running) state.wasmApi?.onFocus?.(0);
  });
  window.addEventListener('focus', () => {
    if (state.running) state.wasmApi?.onFocus?.(1);
  });
  document.addEventListener('visibilitychange', () => {
    if (state.running) {
      state.wasmApi?.onFocus?.(document.hidden ? 0 : 1);
    }
  });

  // --- Mobile Touch Bridge (1-finger L/R/Camera + 2-finger pinch zoom & rotate) ---
  let activeTouchBtn = -1;
  let lastTouchX = 0;
  let lastTouchY = 0;
  let pinchDist = 0;
  let twoFingerCamActive = false;
  let twoFingerLastX = 0;
  let twoFingerLastY = 0;

  function touchDist(t1, t2) {
    return Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY);
  }

  function touchMid(t1, t2) {
    return {
      clientX: (t1.clientX + t2.clientX) * 0.5,
      clientY: (t1.clientY + t2.clientY) * 0.5,
    };
  }

  canvas.addEventListener(
    'touchstart',
    (ev) => {
      if (!state.running || !state.wasmApi) return;
      ev.preventDefault();

      if (ev.touches.length === 1) {
        const t = ev.touches[0];
        const { x, y } = clientToCanvasCoords(t.clientX, t.clientY);
        lastTouchX = x;
        lastTouchY = y;
        activeTouchBtn = state.touchMode === 'left' ? 0 : 1; // 'right' and 'camera' both use right mouse button
        state.wasmApi.onMouseMove?.(x, y, 0, 0);
        state.wasmApi.onMouseButton?.(activeTouchBtn, 1, x, y);
      } else if (ev.touches.length >= 2) {
        // Release single-finger button before switching to 2-finger pinch/orbit
        if (activeTouchBtn >= 0) {
          state.wasmApi.onMouseButton?.(activeTouchBtn, 0, lastTouchX, lastTouchY);
          activeTouchBtn = -1;
        }
        const t0 = ev.touches[0];
        const t1 = ev.touches[1];
        pinchDist = touchDist(t0, t1);
        const mid = touchMid(t0, t1);
        const { x, y } = clientToCanvasCoords(mid.clientX, mid.clientY);
        twoFingerLastX = x;
        twoFingerLastY = y;
        twoFingerCamActive = true;
        state.wasmApi.onMouseMove?.(x, y, 0, 0);
        state.wasmApi.onMouseButton?.(1, 1, x, y);
      }
    },
    { passive: false },
  );

  canvas.addEventListener(
    'touchmove',
    (ev) => {
      if (!state.running || !state.wasmApi) return;
      ev.preventDefault();

      if (ev.touches.length === 1 && !twoFingerCamActive) {
        const t = ev.touches[0];
        const { x, y } = clientToCanvasCoords(t.clientX, t.clientY);
        const dx = x - lastTouchX;
        const dy = y - lastTouchY;
        lastTouchX = x;
        lastTouchY = y;
        state.wasmApi.onMouseMove?.(x, y, dx, dy);
      } else if (ev.touches.length >= 2) {
        const t0 = ev.touches[0];
        const t1 = ev.touches[1];
        const newDist = touchDist(t0, t1);
        const mid = touchMid(t0, t1);
        const { x, y } = clientToCanvasCoords(mid.clientX, mid.clientY);

        // Pinch-to-zoom -> WM_MOUSEWHEEL / DirectInput Z
        const deltaDist = newDist - pinchDist;
        if (Math.abs(deltaDist) >= 14) {
          const wheel = deltaDist > 0 ? 120 : -120;
          state.wasmApi.onMouseWheel?.(wheel, x, y);
          pinchDist = newDist;
        }

        // Two-finger pan -> right-drag camera rotation
        const dx = x - twoFingerLastX;
        const dy = y - twoFingerLastY;
        twoFingerLastX = x;
        twoFingerLastY = y;
        if (dx !== 0 || dy !== 0) {
          state.wasmApi.onMouseMove?.(x, y, dx, dy);
        }
      }
    },
    { passive: false },
  );

  const endTouch = (ev) => {
    if (!state.running || !state.wasmApi) return;
    ev.preventDefault();
    if (ev.touches.length === 0) {
      if (activeTouchBtn >= 0) {
        state.wasmApi.onMouseButton?.(activeTouchBtn, 0, lastTouchX, lastTouchY);
        activeTouchBtn = -1;
      }
      if (twoFingerCamActive) {
        state.wasmApi.onMouseButton?.(1, 0, twoFingerLastX, twoFingerLastY);
        twoFingerCamActive = false;
      }
    }
  };

  canvas.addEventListener('touchend', endTouch, { passive: false });
  canvas.addEventListener('touchcancel', endTouch, { passive: false });

  // --- Mobile Native Keyboard Bridge (hidden <input>) ---
  dom.btnMobileKbd.addEventListener('click', () => {
    dom.mobileKbdInput.value = '';
    dom.mobileKbdInput.focus();
  });

  dom.mobileKbdInput.addEventListener('input', () => {
    const val = dom.mobileKbdInput.value;
    if (val) {
      for (let i = 0; i < val.length; i++) {
        const ch = val.charCodeAt(i);
        if (ch >= 32 && ch <= 255) {
          dispatchChar(ch);
        }
      }
      dom.mobileKbdInput.value = '';
    }
  });

  dom.mobileKbdInput.addEventListener('keydown', (ev) => {
    if (ev.key === 'Backspace') {
      ev.preventDefault();
      dispatchKey(0x08, true, false, false);
      dispatchChar(8);
      dispatchKey(0x08, false, false, false);
    } else if (ev.key === 'Enter') {
      ev.preventDefault();
      dispatchKey(0x0d, true, false, false);
      dispatchChar(13);
      dispatchKey(0x0d, false, false, false);
      dom.mobileKbdInput.blur();
    } else if (ev.key === 'Escape') {
      ev.preventDefault();
      dispatchKey(0x1b, true, false, false);
      dispatchKey(0x1b, false, false, false);
      dom.mobileKbdInput.blur();
    }
  });

  // --- Touch Mode Switcher ---
  document.querySelectorAll('[data-touch-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const mode = btn.getAttribute('data-touch-mode');
      if (!mode) return;
      state.touchMode = mode;
      document.querySelectorAll('[data-touch-mode]').forEach((b) => {
        b.classList.toggle('active', b === btn);
      });
    });
  });

  // --- Quick Hotkeys Bar (F1-F6, Alt+E, Alt+A, Tab, Escape) ---
  document.querySelectorAll('[data-hotkey]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const spec = btn.getAttribute('data-hotkey');
      if (!spec || !state.running) return;
      triggerHotkey(spec);
    });
  });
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
  const resInfo = state.chosenRes;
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

  setProgress('Entrando no mundo...', 100);
  appendLog('Cliente nativo WebAssembly iniciado!');

  // Reveal game canvas & HUD
  dom.bootOverlay.classList.add('hidden');
  dom.hudCorner.classList.remove('hidden');
  setTouchOverlayVisible(isTouchDevice());
  dom.canvas.focus({ preventScroll: true });

  startMetricsLoop();
}

// ============================================================================
// Live FPS & Periodic Ping Loop
// ============================================================================
let metricsStarted = false;

function startMetricsLoop() {
  if (metricsStarted) return;
  metricsStarted = true;

  let frames = 0;
  let lastTs = performance.now();

  function tick(now) {
    frames++;
    const elapsed = now - lastTs;
    if (elapsed >= 1000) {
      const fps = Math.round((frames * 1000) / elapsed);
      dom.hudFps.textContent = String(fps);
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
}

// ============================================================================
// Main Boot Orchestrator
// ============================================================================
async function startBootSequence(options = { mode: 'oauth' }) {
  if (state.booting) return;
  state.booting = true;
  state.lastBootOptions = options;
  showError('');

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
      window.__TOP_AUTOLOGIN__ = {
        username: ticket.username,
        password: ticket.password,
        region: ticket.region,
        server: ticket.server,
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
  state.touchEnabled = Boolean(visible);
  dom.touchOverlay.classList.toggle('hidden', !state.touchEnabled);
  dom.btnToggleTouch.classList.toggle('active', state.touchEnabled);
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

  dom.btnToggleStats.addEventListener('click', () => {
    state.statsVisible = !state.statsVisible;
    dom.hudStats.classList.toggle('hidden', !state.statsVisible);
    dom.btnToggleStats.classList.toggle('active', state.statsVisible);
  });

  dom.btnToggleAudio.addEventListener('click', () => {
    state.audioMuted = !state.audioMuted;
    audioEngine.setMuted(state.audioMuted);
    dom.btnToggleAudio.textContent = state.audioMuted ? '🔇' : '🔊';
    dom.btnToggleAudio.classList.toggle('active', !state.audioMuted);
  });

  dom.btnToggleTouch.addEventListener('click', () => {
    setTouchOverlayVisible(!state.touchEnabled);
  });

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
  installVfsActivityMonitor();
  wireUiControls();
  installInputBridge();

  await loadConfig();
  await Promise.all([checkGatewayHealth(), restoreAuthSession()]);
  await initGoogleSignIn();

  // Optional `?autostart=1` for automated local testing
  const params = new URLSearchParams(window.location.search);
  if (params.get('autostart') === '1') {
    startBootSequence({ mode: state.sessionToken ? 'oauth' : 'dev' });
  }
}

main();
