// Crisp Vector SVG Icon Helper (zero emojis!)
const HUD_SVG_PATHS = {"x":"<line x1=\"18\" y1=\"6\" x2=\"6\" y2=\"18\"/><line x1=\"6\" y1=\"6\" x2=\"18\" y2=\"18\"/>","check":"<polyline points=\"20 6 9 17 4 12\"/>","settings":"<circle cx=\"12\" cy=\"12\" r=\"3\"/><path d=\"M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.604.852.997 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z\"/>","sparkles":"<path d=\"m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z\"/>","sliders":"<line x1=\"4\" y1=\"21\" x2=\"4\" y2=\"14\"/><line x1=\"4\" y1=\"10\" x2=\"4\" y2=\"3\"/><line x1=\"12\" y1=\"21\" x2=\"12\" y2=\"12\"/><line x1=\"12\" y1=\"8\" x2=\"12\" y2=\"3\"/><line x1=\"20\" y1=\"21\" x2=\"20\" y2=\"16\"/><line x1=\"20\" y1=\"12\" x2=\"20\" y2=\"3\"/><line x1=\"1\" y1=\"14\" x2=\"7\" y2=\"14\"/><line x1=\"9\" y1=\"8\" x2=\"15\" y2=\"8\"/><line x1=\"17\" y1=\"16\" x2=\"23\" y2=\"16\"/>","smartphone":"<rect width=\"14\" height=\"20\" x=\"5\" y=\"2\" rx=\"2\" ry=\"2\"/><line x1=\"12\" y1=\"18\" x2=\"12.01\" y2=\"18\"/>","chat":"<path d=\"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z\"/>","stop":"<rect width=\"14\" height=\"14\" x=\"5\" y=\"5\" rx=\"2\"/>","swords":"<polyline points=\"14.5 17.5 3 6 3 3 6 3 17.5 14.5\"/><line x1=\"13\" y1=\"19\" x2=\"19\" y2=\"13\"/><line x1=\"16\" y1=\"16\" x2=\"20\" y2=\"20\"/><line x1=\"19\" y1=\"21\" x2=\"21\" y2=\"19\"/><polyline points=\"14.5 6.5 18 3 21 3 21 6 17.5 9.5\"/><line x1=\"5\" y1=\"14\" x2=\"9\" y2=\"18\"/><line x1=\"7\" y1=\"17\" x2=\"4\" y2=\"20\"/><line x1=\"3\" y1=\"19\" x2=\"5\" y2=\"21\"/>","flask":"<path d=\"M10 2v7.31\"/><path d=\"M14 9.3V2\"/><path d=\"M8.5 2h7\"/><path d=\"M14 9.3a6.5 6.5 0 1 1-4 0\"/>","bag":"<path d=\"M6 8h12l1 12H5L6 8z\"/><path d=\"M9 8V6a3 3 0 0 1 6 0v2\"/><path d=\"M10 13h4\"/>","lock":"<rect width=\"18\" height=\"11\" x=\"3\" y=\"11\" rx=\"2\" ry=\"2\"/><path d=\"M7 11V7a5 5 0 0 1 10 0v4\"/>","coins":"<circle cx=\"8\" cy=\"8\" r=\"6\"/><path d=\"M18.09 10.37A6 6 0 1 1 10.34 18\"/><path d=\"M7 6h1v4\"/>","gem":"<path d=\"M6 3h12l4 6-10 13L2 9Z\"/><path d=\"M11 3 8 9l4 13 4-13-3-6\"/><path d=\"M2 9h20\"/>","box":"<path d=\"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z\"/><path d=\"m3.3 7 8.7 5 8.7-5\"/><path d=\"M12 22V12\"/>","shield":"<path d=\"M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z\"/>","leaf":"<path d=\"M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z\"/><path d=\"M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12\"/>","ship":"<path d=\"M2 21c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1 .6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1\"/><path d=\"M19.38 20A11.6 11.6 0 0 0 21 14l-9-4-9 4c0 2.9.94 5.34 2.81 7.76\"/><path d=\"M19 13V7a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v6\"/><path d=\"M12 10v4\"/><path d=\"M12 2v3\"/>","scroll":"<path d=\"M8 21h12a2 2 0 0 0 2-2v-2H10v2a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v3h4\"/><path d=\"M19 17V5a2 2 0 0 0-2-2H4\"/>","map":"<polygon points=\"3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21\"/><line x1=\"9\" y1=\"3\" x2=\"9\" y2=\"18\"/><line x1=\"15\" y1=\"6\" x2=\"15\" y2=\"21\"/>","compass":"<circle cx=\"12\" cy=\"12\" r=\"10\"/><polygon points=\"16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76\"/>","mapPin":"<path d=\"M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z\"/><circle cx=\"12\" cy=\"10\" r=\"3\"/>","undock":"<polyline points=\"15 3 21 3 21 9\"/><line x1=\"10\" y1=\"14\" x2=\"21\" y2=\"3\"/><path d=\"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6\"/>","pin":"<line x1=\"12\" y1=\"17\" x2=\"12\" y2=\"22\"/><path d=\"M5 17h14v-1.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V6h1a2 2 0 0 0 0-4H8a2 2 0 0 0 0 4h1v4.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24Z\"/>","eye":"<path d=\"M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/>","eyeOff":"<path d=\"M9.88 9.88a3 3 0 1 0 4.24 4.24\"/><path d=\"M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68\"/><path d=\"M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61\"/><line x1=\"2\" y1=\"2\" x2=\"22\" y2=\"22\"/>","anchor":"<circle cx=\"12\" cy=\"5\" r=\"3\"/><line x1=\"12\" y1=\"22\" x2=\"12\" y2=\"8\"/><path d=\"M5 12H2a10 10 0 0 0 20 0h-3\"/>","play":"<polygon points=\"6 3 20 12 6 21 6 3\"/>","zap":"<polygon points=\"13 2 3 14 12 14 11 22 21 10 12 10 13 2\"/>","undo":"<path d=\"M3 7v6h6\"/><path d=\"M21 17a9 9 0 0 0-9-9 9 9 0 0 0-6 2.3L3 13\"/>","download":"<path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\"/><polyline points=\"7 10 12 15 17 10\"/><line x1=\"12\" y1=\"15\" x2=\"12\" y2=\"3\"/>","trash":"<polyline points=\"3 6 5 6 21 6\"/><path d=\"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2\"/>","gift":"<polyline points=\"20 12 20 22 4 22 4 12\"/><rect width=\"20\" height=\"5\" x=\"2\" y=\"7\"/><line x1=\"12\" y1=\"22\" x2=\"12\" y2=\"7\"/><path d=\"M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z\"/><path d=\"M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z\"/>","portal":"<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 3a6 6 0 0 1 0 12 3 3 0 0 1 0-6\"/>","users":"<path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\"/><circle cx=\"9\" cy=\"7\" r=\"4\"/><path d=\"M22 21v-2a4 4 0 0 0-3-3.87\"/><path d=\"M16 3.13a4 4 0 0 1 0 7.75\"/>","star":"<polygon points=\"12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2\"/>","volumeOn":"<polygon points=\"11 5 6 9 2 9 2 15 6 15 11 19 11 5\"/><path d=\"M15.54 8.46a5 5 0 0 1 0 7.07\"/><path d=\"M19.07 4.93a10 10 0 0 1 0 14.14\"/>","volumeOff":"<polygon points=\"11 5 6 9 2 9 2 15 6 15 11 19 11 5\"/><line x1=\"23\" y1=\"9\" x2=\"17\" y2=\"15\"/><line x1=\"17\" y1=\"9\" x2=\"23\" y2=\"15\"/>"};
function hudIco(name, size = 13) {
  const body = HUD_SVG_PATHS[name] || HUD_SVG_PATHS.sparkles;
  return `<svg class="ui-ico" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
}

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
  mobFloatingDockLayer: document.getElementById('mob-floating-dock-layer'),
  mobTopCluster: document.getElementById('mob-top-cluster'),
  modernMinimap: document.getElementById('modern-minimap'),
  modernMinimapCanvas: document.getElementById('modern-minimap-canvas'),
  modernUnitFrame: document.getElementById('modern-unit-frame'),
  mufPortraitImg: document.getElementById('muf-portrait-img'),
  mufLevel: document.getElementById('muf-level'),
  mufName: document.getElementById('muf-name'),
  mufJob: document.getElementById('muf-job'),
  mufHpFill: document.getElementById('muf-hp-fill'),
  mufHpText: document.getElementById('muf-hp-text'),
  mufSpFill: document.getElementById('muf-sp-fill'),
  mufSpText: document.getElementById('muf-sp-text'),
  mufXpFill: document.getElementById('muf-xp-fill'),
  mufXpText: document.getElementById('muf-xp-text'),
  mmMapName: document.getElementById('mm-map-name'),
  mmCoords: document.getElementById('mm-coords'),
  mmRadarWrap: document.getElementById('mm-radar-wrap'),
  btnMmZoomOut: document.getElementById('btn-mm-zoom-out'),
  btnMmZoomIn: document.getElementById('btn-mm-zoom-in'),
  btnMmStopNav: document.getElementById('btn-mm-stop-nav'),
  modernFullmapModal: document.getElementById('modern-fullmap-modal'),
  fullmapCanvasWrap: document.getElementById('fullmap-canvas-wrap'),
  fullmapCanvas: document.getElementById('fullmap-canvas'),
  fullmapTitle: document.getElementById('fullmap-title'),
  fullmapPlayerPos: document.getElementById('fullmap-player-pos'),
  fullmapGotoForm: document.getElementById('fullmap-goto-form'),
  fullmapGotoX: document.getElementById('fullmap-goto-x'),
  fullmapGotoY: document.getElementById('fullmap-goto-y'),
  btnFmZoomOut: document.getElementById('btn-fm-zoom-out'),
  btnFmZoomIn: document.getElementById('btn-fm-zoom-in'),
  btnFmCenter: document.getElementById('btn-fm-center'),
  btnFmSidebar: document.getElementById('btn-fm-sidebar'),
  btnCloseFullmap: document.getElementById('btn-close-fullmap'),
  fullmapSidebar: document.getElementById('fullmap-sidebar'),
  fullmapPoiList: document.getElementById('fullmap-poi-list'),
  fullmapCursorInfo: document.getElementById('fullmap-cursor-info'),
  btnFmStopWalk: document.getElementById('btn-fm-stop-walk'),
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
  rpgWindowsLayer: document.getElementById('rpg-windows-layer'),
  bagDragGhost: document.getElementById('bag-drag-ghost'),
  winBag: document.getElementById('win-bag'),
  winStatus: document.getElementById('win-status'),
  winSkills: document.getElementById('win-skills'),
  winQuests: document.getElementById('win-quests'),
  winSocial: document.getElementById('win-social'),
  winGuild: document.getElementById('win-guild'),
  winNpcTalk: document.getElementById('win-npctalk'),
  winNpcShop: document.getElementById('win-npcshop'),
  winBank: document.getElementById('win-bank'),
  winTrade: document.getElementById('win-trade'),
  winBooth: document.getElementById('win-booth'),
  genericFormsLayer: document.getElementById('modern-generic-forms-layer'),
  modernTargetFrame: document.getElementById('modern-target-frame'),
  mtfName: document.getElementById('mtf-name'),
  mtfLv: document.getElementById('mtf-lv'),
  mtfClear: document.getElementById('mtf-clear'),
  mtfHpFill: document.getElementById('mtf-hp-fill'),
  mtfHpText: document.getElementById('mtf-hp-text'),
  mtfPlayerActs: document.getElementById('mtf-player-acts'),
  modernSysModal: document.getElementById('modern-sys-modal'),
  modernSysTitle: document.getElementById('modern-sys-title'),
  modernSysBody: document.getElementById('modern-sys-body'),
  modernSysFooter: document.getElementById('modern-sys-footer'),
  rpgBagLockBadge: document.getElementById('rpg-bag-lock-badge'),
  bagCharName: document.getElementById('bag-char-name'),
  bagCharMeta: document.getElementById('bag-char-meta'),
  bagCharViewport: document.getElementById('bag-char-viewport'),
  bagCharCanvas: document.getElementById('bag-char-canvas'),
  bagStatAtk: document.getElementById('bag-stat-atk'),
  bagStatDef: document.getElementById('bag-stat-def'),
  bagStatHit: document.getElementById('bag-stat-hit'),
  bagStatFlee: document.getElementById('bag-stat-flee'),
  rpgEquipLeft: document.getElementById('rpg-equip-left'),
  rpgEquipRight: document.getElementById('rpg-equip-right'),
  rpgBagGrid: document.getElementById('rpg-bag-grid'),
  rpgTempGrid: document.getElementById('rpg-temp-grid'),
  rpgBagDetail: document.getElementById('rpg-bag-detail'),
  rpgBagGold: document.getElementById('rpg-bag-gold'),
  rpgBagImp: document.getElementById('rpg-bag-imp'),
  rpgBagCap: document.getElementById('rpg-bag-cap'),
  rpgTempCap: document.getElementById('rpg-temp-cap'),
  rpgPaneStatus: document.getElementById('rpg-pane-status'),
  rpgSkillPoints: document.getElementById('rpg-skill-points'),
  rpgSkillsList: document.getElementById('rpg-skills-list'),
  rpgQuestsList: document.getElementById('rpg-quests-list'),
  rpgQuestDetail: document.getElementById('rpg-quest-detail'),
  rpgSocialList: document.getElementById('rpg-social-list'),
  rpgSocialInput: document.getElementById('rpg-social-input'),
  rpgSocialTargetBar: document.getElementById('rpg-social-target-bar'),
  rpgSocialCntParty: document.getElementById('rpg-social-cnt-party'),
  rpgSocialCntFriends: document.getElementById('rpg-social-cnt-friends'),
  rpgSocialCntBlocked: document.getElementById('rpg-social-cnt-blocked'),
  btnSocialPartyInvite: document.getElementById('btn-social-party-invite'),
  btnSocialFriendAdd: document.getElementById('btn-social-friend-add'),
  rpgGuildTitle: document.getElementById('rpg-guild-title'),
  rpgGuildContent: document.getElementById('rpg-guild-content'),
  rpgNpcTalkTitle: document.getElementById('rpg-npctalk-title'),
  rpgNpcTalkContent: document.getElementById('rpg-npctalk-content'),
  rpgNpcShopTitle: document.getElementById('rpg-npcshop-title'),
  rpgNpcShopGold: document.getElementById('rpg-npcshop-gold'),
  rpgNpcShopContent: document.getElementById('rpg-npcshop-content'),
  rpgBankContent: document.getElementById('rpg-bank-content'),
  rpgTradeContent: document.getElementById('rpg-trade-content'),
  rpgBoothTitle: document.getElementById('rpg-booth-title'),
  rpgBoothContent: document.getElementById('rpg-booth-content'),
  hudEditorOverlay: document.getElementById('hud-editor-overlay'),
  hudEditorLayer: document.getElementById('hud-editor-layer'),
  hudEditorToolbar: document.getElementById('hud-editor-toolbar'),
  hudEdDragGrip: document.getElementById('hud-ed-drag-grip'),
  hudEdSelectedName: document.getElementById('hud-ed-selected-name'),
  hudEdScaleWrap: document.getElementById('hud-ed-scale-wrap'),
  hudEdScale: document.getElementById('hud-ed-scale'),
  hudEdScaleVal: document.getElementById('hud-ed-scale-val'),
  hudEdOpacity: document.getElementById('hud-ed-opacity'),
  hudEdOpacityVal: document.getElementById('hud-ed-opacity-val'),
  btnHudEdOpGlobal: document.getElementById('btn-hud-ed-op-global'),
  btnHudEdFlip: document.getElementById('btn-hud-ed-flip'),
  btnHudEdDock: document.getElementById('btn-hud-ed-dock'),
  btnHudEdHide: document.getElementById('btn-hud-ed-hide'),
  btnHudEdResetItem: document.getElementById('btn-hud-ed-reset-item'),
  btnHudEdVisibility: document.getElementById('btn-hud-ed-visibility'),
  hudEdVisPanel: document.getElementById('hud-ed-vis-panel'),
  btnHudEdVisClose: document.getElementById('btn-hud-ed-vis-close'),
  hudEdGlobalOpacity: document.getElementById('hud-ed-global-opacity'),
  hudEdGlobalOpacityVal: document.getElementById('hud-ed-global-opacity-val'),
  hudEdVisList: document.getElementById('hud-ed-vis-list'),
  btnHudEdReset: document.getElementById('btn-hud-ed-reset'),
  btnHudEdCancel: document.getElementById('btn-hud-ed-cancel'),
  btnHudEdSave: document.getElementById('btn-hud-ed-save'),
  btnOpenHudEditor: document.getElementById('btn-open-hud-editor'),
  btnRestoreTouchHud: document.getElementById('btn-restore-touch-hud'),
  portraitLockOverlay: document.getElementById('portrait-lock-overlay'),
  btnForceLandscape: document.getElementById('btn-force-landscape'),
  mobileJoystick: document.getElementById('mobile-joystick'),
  joyKnob: document.getElementById('joy-knob'),
  btnMobChatOrb: document.getElementById('btn-mob-chat-orb'),
  mobChatBadge: document.getElementById('mob-chat-badge'),
  mobSkillDock: document.getElementById('mob-skill-dock'),
  mobSocialWrap: document.getElementById('mob-social-wrap'),
  mobSocialPopover: document.getElementById('mob-social-popover'),
  btnMobSocialHub: document.getElementById('btn-mob-social-hub'),
  btnMobPlayerMenuPop: document.getElementById('btn-mob-player-menu-pop'),
  mobSkillBarWrap: document.getElementById('mob-skill-bar-wrap'),
  mobSkillPages: document.getElementById('mob-skill-pages'),
  mobSkillPill: document.getElementById('mob-skill-pill'),
  btnMobPagePrev: document.getElementById('btn-mob-page-prev'),
  btnMobPageNext: document.getElementById('btn-mob-page-next'),
  btnMobileAttack: document.getElementById('btn-mobile-attack'),
  mobAttackIco: document.getElementById('mob-attack-ico'),
  btnMobSit: document.getElementById('btn-mob-sit'),
  mobSitIco: document.getElementById('mob-sit-ico'),
  btnMobContext: document.getElementById('btn-mob-context'),
  mobContextIco: document.getElementById('mob-context-ico'),
  mobContextBadge: document.getElementById('mob-context-badge'),
  btnMobCycleTarget: document.getElementById('btn-mob-cycle-target'),
  fullmapCard: document.querySelector('#modern-fullmap-modal .fullmap-card'),
  settingsCard: document.querySelector('#settings-modal .settings-card'),
  settingsModal: document.getElementById('settings-modal'),
  btnCloseSettings: document.getElementById('btn-close-settings'),
  btnSettingsDone: document.getElementById('btn-settings-done'),
  btnSettingsReset: document.getElementById('btn-settings-reset'),
  btnSwitchChar: document.getElementById('btn-switch-char'),
  settingsReloadBanner: document.getElementById('settings-reload-banner'),
  btnSettingsReload: document.getElementById('btn-settings-reload'),
  setAntialias: document.getElementById('set-antialias'),
  setShowStats: document.getElementById('set-show-stats'),
  setGroundMark: document.getElementById('set-ground-mark'),
  setEffects: document.getElementById('set-effects'),
  setApparel: document.getElementById('set-apparel'),
  setMounts: document.getElementById('set-mounts'),
  setEnemyNames: document.getElementById('set-enemy-names'),
  setBars: document.getElementById('set-bars'),
  setShowPct: document.getElementById('set-show-pct'),
  setShowInfo: document.getElementById('set-show-info'),
  setStateMode: document.getElementById('set-state-mode'),
  setCameraRotate: document.getElementById('set-camera-rotate'),
  setCameraMode: document.getElementById('set-camera-mode'),
  setHelpMode: document.getElementById('set-help-mode'),
  setAudioMute: document.getElementById('set-audio-mute'),
  setTouchHud: document.getElementById('set-touch-hud'),
  setModernUnitFrame: document.getElementById('set-modern-unitframe'),
  setModernMenus: document.getElementById('set-modern-menus'),
  setModernBigmap: document.getElementById('set-modern-bigmap'),
  setModernMinimap: document.getElementById('set-modern-minimap'),
  setHdOriginalHud: document.getElementById('set-hd-original-hud'),
  setHudOpacity: document.getElementById('set-hud-opacity'),
  setHudOpacityVal: document.getElementById('set-hud-opacity-val'),
  setMusicVol: document.getElementById('set-music-vol'),
  setMusicVal: document.getElementById('set-music-val'),
  setSfxVol: document.getElementById('set-sfx-vol'),
  setSfxVal: document.getElementById('set-sfx-val'),
  // Modern Character Select & Creation
  charSelectOverlay: document.getElementById('modern-charselect-overlay'),
  charCreateOverlay: document.getElementById('modern-charcreate-overlay'),
  csBtnPortal: document.getElementById('cs-btn-portal'),
  csProviderDot: document.getElementById('cs-provider-dot'),
  csAccountName: document.getElementById('cs-account-name'),
  csSlotsPill: document.getElementById('cs-slots-pill'),
  csStageDrag: document.getElementById('cs-stage-drag'),
  csSelName: document.getElementById('cs-sel-name'),
  csSelMeta: document.getElementById('cs-sel-meta'),
  csCinematicActions: document.getElementById('cs-cinematic-actions'),
  csBtnEnter: document.getElementById('cs-btn-enter'),
  csBtnDelete: document.getElementById('cs-btn-delete'),
  csBtnPrevPage: document.getElementById('cs-btn-prev-page'),
  csBtnNextPage: document.getElementById('cs-btn-next-page'),
  csPagePills: document.getElementById('cs-page-pills'),
  cs3dPedestals: document.getElementById('cs-3d-pedestals'),
  ccBtnBack: document.getElementById('cc-btn-back'),
  ccSlotBadge: document.getElementById('cc-slot-badge'),
  ccStageDrag: document.getElementById('cc-stage-drag'),
  ccRoleLore: document.getElementById('cc-role-lore'),
  ccNameInput: document.getElementById('cc-name-input'),
  ccNameHint: document.getElementById('cc-name-hint'),
  ccRoleGrid: document.getElementById('cc-role-grid'),
  ccHairPrev: document.getElementById('cc-hair-prev'),
  ccHairLabel: document.getElementById('cc-hair-label'),
  ccHairNext: document.getElementById('cc-hair-next'),
  ccFacePrev: document.getElementById('cc-face-prev'),
  ccFaceLabel: document.getElementById('cc-face-label'),
  ccFaceNext: document.getElementById('cc-face-next'),
  ccCityGrid: document.getElementById('cc-city-grid'),
  ccBtnSubmit: document.getElementById('cc-btn-submit'),
  csSlotModal: document.getElementById('cs-slot-modal'),
  csSlotModalTitle: document.getElementById('cs-slot-modal-title'),
  csSlotModalDesc: document.getElementById('cs-slot-modal-desc'),
  csSlotModalCount: document.getElementById('cs-slot-modal-count'),
  csSlotModalFill: document.getElementById('cs-slot-modal-fill'),
  csSlotModalClose: document.getElementById('cs-slot-modal-close'),
  csSlotModalOk: document.getElementById('cs-slot-modal-ok'),
  csDeleteModal: document.getElementById('cs-delete-modal'),
  csDelTargetName: document.getElementById('cs-del-target-name'),
  csDelTargetMeta: document.getElementById('cs-del-target-meta'),
  csDelConfirmInput: document.getElementById('cs-del-confirm-input'),
  csDelClose: document.getElementById('cs-del-close'),
  csDelCancel: document.getElementById('cs-del-cancel'),
  csDelConfirm: document.getElementById('cs-del-confirm'),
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
    enemyNames: true,
    showBars: true,
    showPct: true,
    showInfo: true,
    stateMode: true,
    cameraRotate: true,
    cameraMode: true,
    helpMode: true,
    audioMuted: false,
    mobileUiSize: 'comfort', // 'large' | 'comfort' | 'compact'
    hudOpacity: 90,
    modernUnitFrame: true, // Modern Obsidian-Brass Player HP/SP/EXP HUD (default ON on PC & Mobile!)
    modernMenus: mobile, // Modern Bag/Status/Skills/Quests (default ON on mobile, optional on PC)
    modernBigmap: mobile, // Modern Full Map (default ON on mobile, optional on PC)
    modernMinimap: mobile, // Modern Radar Minimap (default ON on mobile, optional on PC)
    hdOriginalHud: true, // Crisp 2x TrueType fonts & smooth UI filtering on classic HUD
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
    secondaryPin: String(data.secondaryPin || ''),
    provider: String(data.provider || state.user?.provider || ''),
    region: '1',
    server: '1',
    displayName: data.displayName || state.user?.name || username,
    baseCharSlots: Number(data.baseCharSlots || 3),
    extraCharSlots: Number(data.extraCharSlots || 0),
    unlockedCharSlots: Number(data.unlockedCharSlots || 3),
    totalCharSlots: Number(data.totalCharSlots || 9),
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
  // Shared with C++ topcompat_asset_status(): O(1) "already streamed into MEMFS?" check
  window.__TOP_MEMFS_WRITTEN__ = written;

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

  // Non-blocking urgent on-demand micro-batcher for async textures, scene objects & characters
  // Coalesces all missing files requested in a frame into ONE gzipped /api/assets/batch request!
  const asyncFailed = Object.create(null);
  window.__TOP_ASYNC_FAILED__ = asyncFailed;
  const urgentRetryAt = Object.create(null);
  const urgentQueued = new Set();
  const urgentPending = [];
  let urgentFlushTimer = null;
  let urgentActiveCount = 0;

  async function processUrgentBatch(batch) {
    if (!batch || batch.length === 0) return;
    urgentActiveCount++;
    try {
      const missing = [];
      // 1. Check IndexedDB cache in parallel first (0 network latency!)
      if (activeAssetCache) {
        const hits = await Promise.all(
          batch.map(async (relPath) => {
            if (existsInMemfs(relPath)) return { relPath, hit: true };
            const cached = await activeAssetCache.get(`v1::${relPath.toLowerCase()}`);
            if (cached) {
              writeToMemfs(relPath, cached, false);
              return { relPath, hit: true };
            }
            return { relPath, hit: false };
          }),
        );
        for (const h of hits) {
          if (!h.hit) missing.push(h.relPath);
        }
      } else {
        for (const relPath of batch) {
          if (!existsInMemfs(relPath)) missing.push(relPath);
        }
      }

      if (missing.length === 0) return;

      // 2. Fetch all remaining files in ONE gzipped batch HTTP request
      const returnedSet = new Set();
      try {
        const res = await fetch(`${state.config.gatewayUrl}/api/assets/batch`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ paths: missing }),
        });
        if (!res.ok) throw new Error(`Asset batch HTTP ${res.status}`);
        const buf = await res.arrayBuffer();
        const view = new DataView(buf);
        const u8 = new Uint8Array(buf);
        if (buf.byteLength < 4) throw new Error('Truncated asset batch response');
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
          const fileBytes = u8.slice(off, off + dataLen);
          off += dataLen;
          writeToMemfs(rel, fileBytes, true);
          returnedSet.add(rel.toLowerCase());
        }
        if (returnedSet.size !== count || off !== buf.byteLength) {
          throw new Error('Incomplete asset batch response');
        }
      } catch {
        // The batch request failed; retry its entries individually below.
      }

      // The server may omit entries after its byte cap, as well as files that
      // vanished from the index. Neither case is a permanent miss by itself.
      await Promise.all(
        missing.filter(relPath => !returnedSet.has(relPath.toLowerCase())).map(async (relPath) => {
          try {
            const enc = relPath.split('/').map(encodeURIComponent).join('/');
            const r = await fetch(`${assetBase}/${enc}`);
            if (r.ok) {
              const bytes = new Uint8Array(await r.arrayBuffer());
              writeToMemfs(relPath, bytes, true);
              returnedSet.add(relPath.toLowerCase());
            } else if (r.status === 404) {
              asyncFailed[relPath.toLowerCase()] = 1;
            }
          } catch {}
        }),
      );
      for (const relPath of missing) {
        const low = relPath.toLowerCase();
        if (!returnedSet.has(low) && !existsInMemfs(relPath) && !asyncFailed[low]) {
          urgentRetryAt[low] = Date.now() + 3000;
        }
      }
    } finally {
      for (const relPath of batch) {
        urgentQueued.delete(relPath.toLowerCase());
      }
      urgentActiveCount = Math.max(0, urgentActiveCount - 1);
      if (urgentPending.length > 0 && !urgentFlushTimer) {
        urgentFlushTimer = setTimeout(flushUrgentQueue, 2);
      }
    }
  }

  function flushUrgentQueue() {
    urgentFlushTimer = null;
    while (urgentPending.length > 0 && urgentActiveCount < 2) {
      const batch = urgentPending.splice(0, 32);
      processUrgentBatch(batch);
    }
  }

  window.__TOP_ASYNC_FETCH_URGENT__ = (relPath) => {
    if (!relPath || typeof relPath !== 'string') return;
    const low = relPath.replace(/\\/g, '/').replace(/^\/+/, '').toLowerCase();
    if (!low || asyncFailed[low] || Date.now() < (urgentRetryAt[low] || 0)) return;
    const canonical = assetIndex[low];
    if (!canonical) {
      asyncFailed[low] = 1;
      return;
    }
    if (urgentQueued.has(low) || existsInMemfs(canonical)) return;
    urgentQueued.add(low);
    urgentPending.push(canonical);
    if (!urgentFlushTimer) {
      urgentFlushTimer = setTimeout(flushUrgentQueue, 4);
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

  // Tier 2: Gentle zone-prioritized batch prefetcher (both PC and mobile!)
  // Uses POST /api/assets/batch (24-32 files per gzipped HTTP request) and yields immediately
  // whenever urgent on-demand streaming requests arrive for visible models/textures.
  {
    const allKeys = Object.keys(assetIndex);
    // Argent City buildings/terrain + common NPCs/monsters first, then remaining scene/character assets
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
        k.startsWith('texture/item/') ||
        k.startsWith('animation/00') ||
        k.startsWith('animation/01') ||
        k.startsWith('animation/02') ||
        k.startsWith('model/character/00') ||
        k.startsWith('model/character/01') ||
        k.startsWith('model/character/02') ||
        k.startsWith('texture/character/00') ||
        k.startsWith('texture/character/01') ||
        k.startsWith('texture/character/02')
      ) {
        priorityBuckets[1].push(k);
      } else if (!mobile && (k.startsWith('texture/effect/') || k.startsWith('texture/icon/'))) {
        priorityBuckets[2].push(k);
      }
    }
    for (const bucket of priorityBuckets) {
      for (const k of bucket) enqueue(k, 'low');
    }
  }

  let prefetchedCount = 0;
  const maxLowCount = mobile ? 650 : 5000;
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

  async function waitForIdleUrgent() {
    while (state.vfsActiveFetches > 0 || urgentActiveCount > 0 || urgentPending.length > 0) {
      await new Promise((r) => setTimeout(r, 60));
    }
  }

  async function fetchSingleAndHydrate(relPath) {
    const low = relPath.toLowerCase();
    if (existsInMemfs(relPath)) return;
    await waitForIdleUrgent();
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
    let cacheHydrated = 0;
    for (const relPath of relPaths) {
      if (existsInMemfs(relPath)) continue;
      if (activeAssetCache) {
        const cached = await activeAssetCache.get(`v1::${relPath.toLowerCase()}`);
        if (cached) {
          writeToMemfs(relPath, cached, false);
          if (++cacheHydrated % 6 === 0) {
            await new Promise((r) => setTimeout(r, 8));
          }
          continue;
        }
      }
      needed.push(relPath);
    }
    if (needed.length === 0) return;

    await waitForIdleUrgent();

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
        if ((i + 1) % 8 === 0) {
          await new Promise((r) => setTimeout(r, 4));
        }
      }
    } catch {}
  }

  function isLargeSingleFile(rel) {
    const low = rel.toLowerCase();
    return low.endsWith('.map') || low.endsWith('.obj') || low.endsWith('.pk') || low === 'animation/0000.lab' || low === 'model/scene/login02.lmo';
  }

  async function bgWorker() {
    while (true) {
      await waitForIdleUrgent();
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
        await new Promise((r) => setTimeout(r, mobile ? 140 : 24));
        continue;
      }
      if (lowPriority.length > 0 && prefetchedCount < maxLowCount) {
        const batch = lowPriority.splice(0, mobile ? 16 : 24);
        await fetchBatchAndHydrate(batch);
        await new Promise((r) => setTimeout(r, mobile ? 180 : 40));
        continue;
      }
      await new Promise((r) => setTimeout(r, 600));
    }
  }

  const concurrency = mobile ? 1 : 2;
  for (let i = 0; i < concurrency; i++) {
    bgWorker();
  }
  appendLog(`Prefetcher em lote iniciado (${highPriority.length} prioritários + ${Math.min(lowPriority.length, maxLowCount)} em segundo plano).`);
}

function buildSystemIni(resInfo) {
  const s = state.settings || loadPlayerSettings();
  return [
    '[gameOption]',
    `cameraMode=${s.cameraMode !== false ? 1 : 0}`,
    'runMode=1',
    `helpMode=${s.helpMode !== false ? 1 : 0}`,
    `apparel=${s.apparel ? 1 : 0}`,
    `effect=${s.effects ? 1 : 0}`,
    `state=${s.stateMode !== false ? 1 : 0}`,
    `enemynames=${s.enemyNames !== false ? 1 : 0}`,
    `showbars=${s.showBars ? 1 : 0}`,
    `showpercentages=${s.showPct !== false ? 1 : 0}`,
    `showinfo=${s.showInfo !== false ? 1 : 0}`,
    'framerate=1',
    `showmounts=${s.showMounts ? 1 : 0}`,
    '[video]',
    `texture=${s.textureLod}`,
    'animation=1',
    `cameraRotate=${s.cameraRotate !== false ? 1 : 0}`,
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
    cycleTarget: fn('_topcompat_cycle_target'),
    clearTarget: fn('_topcompat_clear_target'),
    toggleSit: fn('_topcompat_toggle_sit'),
    pickNearestItem: fn('_topcompat_pick_nearest_item'),
    talkNearestNpc: fn('_topcompat_talk_nearest_npc'),
    openTargetPlayerMenu: fn('_topcompat_open_target_player_menu'),
    getMobileContext: () => {
      try {
        if (mod && typeof mod.ccall === 'function') {
          return JSON.parse(mod.ccall('topcompat_get_mobile_context', 'string', [], []));
        }
      } catch {}
      return null;
    },
    getSocialState: () => {
      try {
        if (mod && typeof mod.ccall === 'function') {
          return JSON.parse(mod.ccall('topcompat_get_social_json', 'string', [], []));
        }
      } catch {}
      return null;
    },
    socialAction: (action, arg = '', numArg = 0) => {
      try {
        if (mod && typeof mod.ccall === 'function') {
          return mod.ccall('topcompat_social_action', 'number', ['string', 'string', 'number'], [String(action || ''), String(arg || ''), Number(numArg) || 0]);
        }
      } catch {}
      return 0;
    },
    getGuildState: () => {
      try {
        if (mod && typeof mod.ccall === 'function') {
          return JSON.parse(mod.ccall('topcompat_get_guild_json', 'string', [], []));
        }
      } catch {}
      return null;
    },
    guildAction: (action, arg = '', numArg = 0) => {
      try {
        if (mod && typeof mod.ccall === 'function') {
          return mod.ccall('topcompat_guild_action', 'number', ['string', 'string', 'number'], [String(action || ''), String(arg || ''), Number(numArg) || 0]);
        }
      } catch {}
      return 0;
    },
    getNpcDialogSeq: fn('_topcompat_get_npc_dialog_seq'),
    getNpcDialogState: () => {
      try {
        if (mod && typeof mod.ccall === 'function') {
          return JSON.parse(mod.ccall('topcompat_get_npc_dialog_json', 'string', [], []));
        }
      } catch {}
      return null;
    },
    npcSelectFunc: fn('_topcompat_npc_select_func'),
    npcSelectMission: fn('_topcompat_npc_select_mission'),
    npcMissionSubmit: fn('_topcompat_npc_mission_submit'),
    npcDialogClose: fn('_topcompat_npc_dialog_close'),
    getNpcShopState: () => {
      try { if (mod && typeof mod.ccall === 'function') return JSON.parse(mod.ccall('topcompat_get_npc_shop_json', 'string', [], [])); } catch {}
      return null;
    },
    npcShopBuy: fn('_topcompat_npc_shop_buy'),
    npcShopSell: fn('_topcompat_npc_shop_sell'),
    npcShopClose: fn('_topcompat_npc_shop_close'),
    getBankState: () => {
      try { if (mod && typeof mod.ccall === 'function') return JSON.parse(mod.ccall('topcompat_get_bank_json', 'string', [], [])); } catch {}
      return null;
    },
    bankDeposit: fn('_topcompat_bank_deposit'),
    bankWithdraw: fn('_topcompat_bank_withdraw'),
    bankClose: fn('_topcompat_bank_close'),
    getTradeState: () => {
      try { if (mod && typeof mod.ccall === 'function') return JSON.parse(mod.ccall('topcompat_get_trade_json', 'string', [], [])); } catch {}
      return null;
    },
    tradeAction: (action, a = 0, b = 0) => {
      try { if (mod && typeof mod.ccall === 'function') return mod.ccall('topcompat_trade_action', 'number', ['string', 'number', 'number'], [String(action || ''), Number(a) || 0, Number(b) || 0]); } catch {}
      return 0;
    },
    getBoothState: () => {
      try { if (mod && typeof mod.ccall === 'function') return JSON.parse(mod.ccall('topcompat_get_booth_json', 'string', [], [])); } catch {}
      return null;
    },
    boothAction: (action, strArg = '', a = 0, b = 0) => {
      try { if (mod && typeof mod.ccall === 'function') return mod.ccall('topcompat_booth_action', 'number', ['string', 'string', 'number', 'number'], [String(action || ''), String(strArg || ''), Number(a) || 0, Number(b) || 0]); } catch {}
      return 0;
    },
    getTargetState: () => {
      try { if (mod && typeof mod.ccall === 'function') return JSON.parse(mod.ccall('topcompat_get_target_json', 'string', [], [])); } catch {}
      return null;
    },
    getActiveFormsState: () => {
      try { if (mod && typeof mod.ccall === 'function') return JSON.parse(mod.ccall('topcompat_get_active_forms_json', 'string', [], [])); } catch {}
      return null;
    },
    formAction: (formName, action, compIdx = 0, subIdx = 0, strVal = '') => {
      try {
        if (mod && typeof mod.ccall === 'function') {
          return mod.ccall('topcompat_form_action', 'number', ['string', 'string', 'number', 'number', 'string'],
            [String(formName || ''), String(action || ''), Number(compIdx) || 0, Number(subIdx) || 0, String(strVal ?? '')]);
        }
      } catch {}
      return 0;
    },
    setFpsCap: fn('_topcompat_set_fps_cap'),
    setRenderScale: fn('_topcompat_set_render_scale'),
    applySettings: fn('_topcompat_apply_settings'),
    applyGameOptions: fn('_topcompat_apply_game_options'),
    switchCharacter: fn('_topcompat_switch_character'),
    logoutToPortal: fn('_topcompat_logout_to_portal'),
    getCharSelectState: () => {
      try {
        if (mod && typeof mod.ccall === 'function') {
          return JSON.parse(mod.ccall('topcompat_get_charselect_json', 'string', [], []));
        }
      } catch {}
      return null;
    },
    charSelectSelect: fn('_topcompat_charselect_select'),
    charSelectSetPage: fn('_topcompat_charselect_set_page'),
    charSelectRotate: fn('_topcompat_charselect_rotate'),
    charSelectEnter: fn('_topcompat_charselect_enter'),
    charSelectOpenCreate: fn('_topcompat_charselect_open_create'),
    charSelectDelete: fn('_topcompat_charselect_delete'),
    charSelectExit: fn('_topcompat_charselect_exit'),
    charCreateRole: fn('_topcompat_charcreate_role'),
    charCreateHair: fn('_topcompat_charcreate_hair'),
    charCreateFace: fn('_topcompat_charcreate_face'),
    charCreateRotate: fn('_topcompat_charcreate_rotate'),
    charCreateCity: fn('_topcompat_charcreate_city'),
    charCreateSubmit: (name, cityIdx) => {
      try {
        if (mod && typeof mod.ccall === 'function') {
          return mod.ccall('topcompat_charcreate_submit', 'number', ['string', 'number'], [String(name || ''), Number(cityIdx) || 0]);
        }
      } catch {}
      return 0;
    },
    charCreateCancel: fn('_topcompat_charcreate_cancel'),
    getSceneStage: () => {
      try {
        if (mod && typeof mod.ccall === 'function') {
          return mod.ccall('topcompat_get_scene_stage', 'string', [], []);
        }
      } catch {}
      return 'boot';
    },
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
    setHudFormLayout: (formName, x, y, scale, vertical = 0, alpha = 1.0, hidden = 0) => {
      try {
        if (mod && typeof mod.ccall === 'function') {
          return mod.ccall(
            'topcompat_set_hud_form_layout',
            'number',
            ['string', 'number', 'number', 'number', 'number', 'number', 'number'],
            [
              String(formName || ''),
              Math.round(x),
              Math.round(y),
              Number(scale) || 1,
              vertical ? 1 : 0,
              Math.max(0.15, Math.min(1.0, Number(alpha) || 1)),
              hidden ? 1 : 0,
            ],
          );
        }
      } catch {}
      return 0;
    },
    resetHudFormLayouts: fn('_topcompat_reset_hud_form_layouts'),
    resetHudFormLayout: (formName) => mod.ccall('topcompat_reset_hud_form_layout', 'number', ['string'], [formName]),
    setModernUiFlags: fn('_topcompat_set_modern_ui_flags'),
    getBagState: () => {
      try {
        if (mod && typeof mod.ccall === 'function') {
          return JSON.parse(mod.ccall('topcompat_get_bag_state', 'string', [], []));
        }
      } catch {}
      return null;
    },
    useBagItem: fn('_topcompat_use_bag_item'),
    unequipSlot: fn('_topcompat_unequip_slot'),
    unequipSlotTo: fn('_topcompat_unequip_slot_to'),
    popTempBagItem: fn('_topcompat_pop_temp_bag_item'),
    swapBagItems: fn('_topcompat_swap_bag_items'),
    throwBagItem: fn('_topcompat_throw_bag_item'),
    renderCharPreviewRgba: (yawDeg = 0, forceRefresh = 0) => {
      try {
        const renderFn = mod._topcompat_render_char_preview;
        const ptrFn = mod._topcompat_get_char_preview_buf;
        if (typeof renderFn !== 'function' || typeof ptrFn !== 'function') return null;
        const ok = renderFn(yawDeg | 0, forceRefresh ? 1 : 0);
        if (!ok) return null;
        const ptr = ptrFn();
        const heap = mod.HEAPU8 || (typeof HEAPU8 !== 'undefined' ? HEAPU8 : null);
        if (!heap || !ptr) return null;
        return new Uint8ClampedArray(heap.buffer, ptr, 240 * 360 * 4);
      } catch {}
      return null;
    },
    getMapState: () => {
      try {
        if (mod && typeof mod.ccall === 'function') {
          return JSON.parse(mod.ccall('topcompat_get_map_state', 'string', [], []));
        }
      } catch {}
      return null;
    },
    mapWalkTo: fn('_topcompat_map_walk_to'),
    cancelMapWalk: fn('_topcompat_cancel_map_walk'),
    readMapTileBytes: (tx, ty) => {
      try {
        const readFn = mod._topcompat_read_map_tile_static;
        const ptrFn = mod._topcompat_get_map_tile_buf;
        if (typeof readFn !== 'function' || typeof ptrFn !== 'function') return null;
        const len = readFn(tx | 0, ty | 0);
        if (!len || len <= 0) return null;
        const ptr = ptrFn();
        const heap = mod.HEAPU8 || (typeof HEAPU8 !== 'undefined' ? HEAPU8 : null);
        if (!heap || !ptr) return null;
        return heap.slice(ptr, ptr + len);
      } catch {}
      return null;
    },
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
    const activeTag = document.activeElement?.tagName;
    const typingInDomInput = activeTag === 'INPUT' || activeTag === 'TEXTAREA';
    if (dom.csDeleteModal && !dom.csDeleteModal.classList.contains('hidden')) {
      if (ev.key === 'Escape') {
        ev.preventDefault();
        dom.csDeleteModal.classList.add('hidden');
      }
      return;
    }
    if (dom.csSlotModal && !dom.csSlotModal.classList.contains('hidden')) {
      if (ev.key === 'Escape') {
        ev.preventDefault();
        dom.csSlotModal.classList.add('hidden');
      }
      return;
    }
    if (document.body.classList.contains('is-charselect-active')) {
      if (typingInDomInput) {
        if (ev.key === 'Escape') {
          document.activeElement?.blur?.();
        }
        return;
      }
      const hasSysModal = dom.modernSysModal && !dom.modernSysModal.classList.contains('hidden');
      if (hasSysModal) return;
      if (dom.charCreateOverlay && !dom.charCreateOverlay.classList.contains('hidden')) {
        if (ev.key === 'Escape') {
          ev.preventDefault();
          state.wasmApi?.charCreateCancel?.();
        }
        return;
      }
      if (dom.charSelectOverlay && !dom.charSelectOverlay.classList.contains('hidden')) {
        if (ev.key === 'ArrowLeft') {
          ev.preventDefault();
          state.wasmApi?.charSelectRotate?.(-20);
        } else if (ev.key === 'ArrowRight') {
          ev.preventDefault();
          state.wasmApi?.charSelectRotate?.(20);
        } else if (ev.key === 'Enter') {
          ev.preventDefault();
          state.wasmApi?.charSelectEnter?.();
        }
        return;
      }
    }
    if (typingInDomInput) return;
    if (dom.settingsModal && !dom.settingsModal.classList.contains('hidden')) {
      if (ev.key === 'Escape') {
        ev.preventDefault();
        dom.settingsModal.classList.add('hidden');
      }
      return;
    }
    if (dom.modernFullmapModal && !dom.modernFullmapModal.classList.contains('hidden')) {
      if (ev.key === 'Escape') {
        ev.preventDefault();
        closeFullMapModal();
      }
      return;
    }
    if (dom.hudEditorOverlay && !dom.hudEditorOverlay.classList.contains('hidden')) {
      if (ev.key === 'Escape') {
        ev.preventDefault();
        exitHudEditMode(false);
      }
      return;
    }
    // Floating RPG windows are NON-BLOCKING so you can walk (WASD/Joystick) & fight while browsing them!
    // Only Escape closes the topmost open floating window.
    if (ev.key === 'Escape' && hasOpenRpgWindow()) {
      ev.preventDefault();
      closeTopRpgWindow();
      return;
    }

    const isModernWasd = !state.touchEnabled && (state.settings?.pcControlMode || 'wasd') === 'wasd';
    const textActive = Boolean(state.wasmApi?.isTextInputActive?.() === 1);

    // Direct Alt+E/A/S/Q/M shortcuts for Independent Modern Windows & Full Map
    if (ev.altKey && !ev.ctrlKey && !ev.metaKey && !textActive && !ev.repeat) {
      const ws = state.wasmApi?.getWorldState?.();
      if (ws && ws.inWorld) {
        const k = (ev.code || '').toUpperCase();
        if (state.settings?.modernMenus) {
          const mapKeyToWin = { KEYE: 'bag', KEYA: 'status', KEYS: 'skills', KEYQ: 'quests' };
          const winName = mapKeyToWin[k];
          if (winName) {
            ev.preventDefault();
            toggleRpgWindow(winName);
            return;
          }
        }
        if (state.settings?.modernBigmap && k === 'KEYM') {
          ev.preventDefault();
          if (fullMapOpen) closeFullMapModal();
          else openFullMapModal();
          return;
        }
      }
    }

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
    const activeTag = document.activeElement?.tagName;
    if (activeTag === 'INPUT' || activeTag === 'TEXTAREA') return;
    if (document.body.classList.contains('is-charselect-active')) return;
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
    const acted = state.wasmApi?.attackNearest?.() || 0;
    if (!acted) {
      state.wasmApi?.pickNearestItem?.();
    }
  });

  // --- Bottom-Left Compact Chat Icon Orb ---
  dom.btnMobChatOrb?.addEventListener('click', (ev) => {
    ev.preventDefault();
    ev.stopPropagation();
    if (!state.running) return;
    chatUnreadCount = 0;
    dom.mobChatBadge?.classList.add('hidden');
    state.wasmApi?.focusChatInput?.();
    openMobileKeyboardBar('Digite no chat...', true);
  });

  // --- Bottom-Center Social Hub Orb + Popover (adaptive up/down opening!) ---
  dom.btnMobSocialHub?.addEventListener('click', (ev) => {
    ev.preventDefault();
    ev.stopPropagation();
    const isHidden = dom.mobSocialPopover?.classList.toggle('hidden');
    dom.btnMobSocialHub.classList.toggle('active', !isHidden);
    dom.btnMobSocialHub.setAttribute('aria-expanded', String(!isHidden));
    if (!isHidden && dom.mobSocialPopover) {
      const br = dom.btnMobSocialHub.getBoundingClientRect();
      const openDown = br.top < 145;
      dom.mobSocialPopover.style.bottom = openDown ? 'auto' : '50px';
      dom.mobSocialPopover.style.top = openDown ? '50px' : 'auto';
    }
  });

  dom.btnMobPlayerMenuPop?.addEventListener('click', (ev) => {
    ev.preventDefault();
    ev.stopPropagation();
    dom.mobSocialPopover?.classList.add('hidden');
    dom.btnMobSocialHub?.classList.remove('active');
    if (!state.running) return;
    state.wasmApi?.openTargetPlayerMenu?.();
  });

  // --- Bottom-Center 3-Page Horizontal Skill Pill Navigation (Pages 1, 2, 3 = Slots 0..14!) ---
  const setMobSkillPage = (nextPage) => {
    mobSkillPage = ((nextPage % 3) + 3) % 3;
    dom.mobSkillPages?.querySelectorAll('[data-skill-page]').forEach((b) => {
      b.classList.toggle('active', Number(b.getAttribute('data-skill-page')) === mobSkillPage);
    });
    dom.mobSkillPill?.querySelectorAll('[data-bar-pos]').forEach((slotBtn) => {
      const pos = Number(slotBtn.getAttribute('data-bar-pos')) || 0;
      slotBtn.setAttribute('data-fast-slot', String(mobSkillPage * 5 + pos));
    });
    refreshMobileSkillWheel();
  };

  dom.mobSkillPages?.querySelectorAll('[data-skill-page]').forEach((b) => {
    b.addEventListener('click', (ev) => {
      ev.preventDefault();
      ev.stopPropagation();
      setMobSkillPage(Number(b.getAttribute('data-skill-page')) || 0);
    });
  });

  dom.btnMobPagePrev?.addEventListener('click', (ev) => {
    ev.preventDefault();
    ev.stopPropagation();
    setMobSkillPage(mobSkillPage - 1);
  });

  dom.btnMobPageNext?.addEventListener('click', (ev) => {
    ev.preventDefault();
    ev.stopPropagation();
    setMobSkillPage(mobSkillPage + 1);
  });

  // --- Right Arc: Sit / Stand (or Ship Info on boat), Dynamic Context Orb & Switch Target ---
  dom.btnMobSit?.addEventListener('click', (ev) => {
    ev.preventDefault();
    ev.stopPropagation();
    if (!state.running) return;
    if (dom.btnMobSit.classList.contains('is-boat')) {
      state.wasmApi?.toggleWindow?.('ship');
    } else {
      state.wasmApi?.toggleSit?.();
    }
    window.setTimeout(refreshMobileDynamicButtons, 90);
  });

  dom.btnMobContext?.addEventListener('click', (ev) => {
    ev.preventDefault();
    ev.stopPropagation();
    if (!state.running) return;
    const mode = dom.btnMobContext.dataset.ctxMode || '';
    if (mode === 'loot') {
      state.wasmApi?.pickNearestItem?.();
    } else if (mode === 'player') {
      state.wasmApi?.openTargetPlayerMenu?.();
    } else if (mode === 'talk') {
      state.wasmApi?.talkNearestNpc?.();
    } else {
      state.wasmApi?.cycleTarget?.();
    }
    window.setTimeout(refreshMobileDynamicButtons, 90);
  });

  dom.btnMobCycleTarget?.addEventListener('click', (ev) => {
    ev.preventDefault();
    ev.stopPropagation();
    if (!state.running) return;
    state.wasmApi?.cycleTarget?.();
    window.setTimeout(refreshMobileDynamicButtons, 70);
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

  // --- Buffs & Extras Adaptive Tray Placement (always follows Buffs Orb wherever user placed it!) ---
  function positionMobExtraTray() {
    const tray = dom.mobExtraTray;
    const btn = dom.btnMobExtraFan;
    if (!tray || !btn || tray.classList.contains('hidden')) return;

    const vw = window.innerWidth || 915;
    const vh = window.innerHeight || 411;
    const gap = 8;
    const pad = 8;
    const btnR = btn.getBoundingClientRect();
    if (!btnR || (btnR.width === 0 && btnR.height === 0)) return;

    const isVert = tray.classList.contains('hud-vertical');
    const trayW = tray.offsetWidth || (isVert ? 50 : 268);
    const trayH = tray.offsetHeight || (isVert ? 268 : 50);
    const btnCx = btnR.left + btnR.width * 0.5;
    const btnCy = btnR.top + btnR.height * 0.5;

    let left = 0;
    let top = 0;

    if (!isVert) {
      // Horizontal tray: open toward screen interior (right if button is on left half, left if on right half)
      const preferRight = btnCx < vw * 0.5;
      const rightX = btnR.right + gap;
      const leftX = btnR.left - trayW - gap;
      if (preferRight) {
        if (rightX + trayW <= vw - pad) {
          left = rightX;
          top = btnCy - trayH * 0.5;
        } else if (leftX >= pad) {
          left = leftX;
          top = btnCy - trayH * 0.5;
        } else {
          left = btnCx - trayW * 0.5;
          top = (btnCy >= vh * 0.5) ? (btnR.top - trayH - gap) : (btnR.bottom + gap);
        }
      } else {
        if (leftX >= pad) {
          left = leftX;
          top = btnCy - trayH * 0.5;
        } else if (rightX + trayW <= vw - pad) {
          left = rightX;
          top = btnCy - trayH * 0.5;
        } else {
          left = btnCx - trayW * 0.5;
          top = (btnCy >= vh * 0.5) ? (btnR.top - trayH - gap) : (btnR.bottom + gap);
        }
      }
    } else {
      // Vertical tray: open above if button is in lower half, below if in upper half
      left = btnCx - trayW * 0.5;
      const preferUp = btnCy >= vh * 0.5;
      const upY = btnR.top - trayH - gap;
      const downY = btnR.bottom + gap;
      if (preferUp) {
        top = (upY >= pad) ? upY : ((downY + trayH <= vh - pad) ? downY : pad);
      } else {
        top = (downY + trayH <= vh - pad) ? downY : ((upY >= pad) ? upY : (vh - trayH - pad));
      }
    }

    // Clamp cleanly inside viewport
    left = Math.max(pad, Math.min(vw - trayW - pad, left));
    top = Math.max(pad, Math.min(vh - trayH - pad, top));

    // Avoid overlapping the Modern Minimap if visible
    const mm = dom.modernMinimap;
    if (mm && !mm.classList.contains('hidden')) {
      const mmR = mm.getBoundingClientRect();
      const hitsMm = (left < mmR.right + 4) && (left + trayW > mmR.left - 4) && (top < mmR.bottom + 4) && (top + trayH > mmR.top - 4);
      if (hitsMm) {
        if (mmR.bottom + gap + trayH <= vh - pad) {
          top = mmR.bottom + gap;
        } else if (mmR.left - gap - trayW >= pad) {
          left = mmR.left - gap - trayW;
        }
      }
    }

    tray.style.left = `${Math.round(left)}px`;
    tray.style.top = `${Math.round(top)}px`;
    tray.style.right = 'auto';
    tray.style.bottom = 'auto';
  }
  window.addEventListener('resize', positionMobExtraTray);

  // --- Buffs & Extras Fan Toggle (slots 15-20) ---
  dom.btnMobExtraFan?.addEventListener('click', (ev) => {
    ev.preventDefault();
    ev.stopPropagation();
    const isHidden = dom.mobExtraTray?.classList.toggle('hidden');
    dom.btnMobExtraFan.classList.toggle('active', !isHidden);
    dom.btnMobExtraFan.setAttribute('aria-expanded', String(!isHidden));
    if (!isHidden) {
      positionMobExtraTray();
    }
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
        icoWrap.innerHTML = isSkills ? hudIco('swords', 14) : hudIco('flask', 14);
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

  // --- Wire All Mobile Sockets (5-Slot 3-Page Pill Bar + 6 Buff/Potion Fan Sockets) ---
  // Dynamically reads data-fast-slot at event time so page switching (1/2/3) works seamlessly!
  document.querySelectorAll('[data-fast-slot]').forEach((btn) => {
    let longPressTimer = null;
    let longPressed = false;
    const role = btn.getAttribute('data-slot-role') || 'skill';

    btn.addEventListener(
      'touchstart',
      (ev) => {
        ev.stopPropagation();
        longPressed = false;
        longPressTimer = window.setTimeout(() => {
          longPressed = true;
          const curSlot = Number(btn.getAttribute('data-fast-slot')) || 0;
          openSlotPicker(curSlot, role);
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
      const curSlot = Number(btn.getAttribute('data-fast-slot')) || 0;
      const isFilled = btn.classList.contains('filled');
      if (!isFilled) {
        openSlotPicker(curSlot, role);
        return;
      }
      state.wasmApi?.execFastSlot?.(curSlot);
      if (role === 'buff' || role === 'potion') {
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
  // Respects Settings (Modern Menus / Modern Full Map vs Classic In-Game Windows)
  document.querySelectorAll('[data-win-toggle]').forEach((btn) => {
    btn.addEventListener('click', (ev) => {
      ev.preventDefault();
      ev.stopPropagation();
      const key = btn.getAttribute('data-win-toggle');
      if (!key || !state.running) return;
      dom.mobExtraTray?.classList.add('hidden');
      dom.btnMobExtraFan?.classList.remove('active');
      dom.mobSocialPopover?.classList.add('hidden');
      dom.btnMobSocialHub?.classList.remove('active');
      dom.btnMobSocialHub?.setAttribute('aria-expanded', 'false');
      if (key === 'bag' || key === 'status' || key === 'skills' || key === 'quests' || key === 'friends' || key === 'guild') {
        if (state.settings?.modernMenus || state.touchEnabled) {
          toggleRpgWindow(key);
          return;
        }
      }
      if (key === 'map' && state.settings?.modernBigmap) {
        if (fullMapOpen) {
          closeFullMapModal();
        } else {
          openFullMapModal();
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
  window.Module = state.module;
  state.wasmApi = bindWasmExports(state.module);
  state.running = true;

  if (mobile) {
    state.wasmApi.setMobileMode?.(1);
  }
  applySettingsLive();
  syncSettingsModalUi();

  setProgress('Conectando ao servidor...', 97);
  appendLog('Cliente nativo WebAssembly iniciado!');

  // Kick off background async asset streaming (maps, buildings, textures, animations)
  const modFS = state.module?.FS || window.FS;
  if (modFS && window.__TOP_ASSET_BASE__) {
    startBackgroundPrefetcher(modFS, window.__TOP_ASSET_BASE__);
  }

  // Register clean Disconnect -> Portal redirect (NEVER show classic Region Select!)
  let disconnectHandled = false;
  window.__TOP_ON_DISCONNECT__ = (reason) => {
    if (disconnectHandled) return;
    disconnectHandled = true;
    state.running = false;
    closeAllRpgWindows();
    document.body.classList.remove('is-charselect-active');
    dom.charSelectOverlay?.classList.add('hidden');
    dom.charCreateOverlay?.classList.add('hidden');
    dom.csSlotModal?.classList.add('hidden');
    dom.csDeleteModal?.classList.add('hidden');
    dom.settingsModal?.classList.add('hidden');
    dom.modernMinimap?.classList.add('hidden');
    dom.modernUnitFrame?.classList.add('hidden');
    dom.hudCorner?.classList.add('hidden');
    setTouchOverlayVisible(false);
    dom.authSection?.classList.add('hidden');
    dom.loadingSection?.classList.remove('hidden');
    dom.bootOverlay?.classList.remove('hidden');
    setProgress(reason || 'Conexão encerrada. Retornando ao portal...', 100);
    window.setTimeout(() => {
      if (window.parent && window.parent !== window) {
        try {
          window.parent.postMessage({ type: 'arquipelago:exit-game', reason: reason || '' }, window.location.origin);
          return;
        } catch {}
      }
      window.location.replace(SITE_ROOT);
    }, 320);
  };

  // Keep #boot-overlay covering the canvas until the target scene is ready:
  // - NEVER flash the classic Region Select ("Development") screen on connect!
  // - If launching a specific character (?char=...), NEVER flash Character Select!
  const targetAutoChar = String(window.__TOP_AUTOLOGIN__?.autoChar || '').trim();
  const wantDirectWorld = targetAutoChar.length > 0;
  const hasAutoLogin = Boolean(window.__TOP_AUTOLOGIN__?.username);

  const revealGameCanvas = () => {
    if (disconnectHandled) return;
    dom.bootOverlay.classList.add('hidden');
    dom.hudCorner.classList.remove('hidden');
    setTouchOverlayVisible(false);
    updatePortraitLockOverlay();
    dom.canvas.focus({ preventScroll: true });
    pollModernCharSelect();
    startMetricsLoop();
  };

  if (!hasAutoLogin) {
    revealGameCanvas();
    return;
  }

  await new Promise((resolve) => {
    const startTs = performance.now();
    let selectChaSeenAt = 0;
    let worldSeenAt = 0;
    let healthyRenderSince = 0;
    const poll = () => {
      if (disconnectHandled) { resolve(); return; }
      const stage = state.wasmApi?.getSceneStage?.() || 'boot';
      const elapsed = performance.now() - startTs;

      if (stage === 'world') {
        syncWorldHudSettings(state.wasmApi?.getWorldState?.());
        setProgress('Entrando no mundo...', 100);
        const now = performance.now();
        if (!worldSeenAt) worldSeenAt = now;
        const wantedFps = Math.min(state.settings?.fpsCap || 60, 60);
        const measuredFps = state.wasmApi?.getFps?.() || 0;
        if (measuredFps >= wantedFps * 0.8) {
          if (!healthyRenderSince) healthyRenderSince = now;
        } else {
          healthyRenderSince = 0;
        }
        // Keep initial scene uploads behind the loader until the engine is presenting steadily.
        const worldAge = now - worldSeenAt;
        const renderingSteadily = healthyRenderSince && now - healthyRenderSince >= 500;
        if (worldAge < 2500 && (worldAge < 1000 || !renderingSteadily)) {
          window.setTimeout(poll, 75);
          return;
        }
        // Let the browser present the warmed-up frame before revealing the canvas.
        requestAnimationFrame(() => requestAnimationFrame(() => {
          revealGameCanvas();
          resolve();
        }));
        return;
      }

      if (stage === 'selectcha') {
        if (!wantDirectWorld) {
          setProgress('Seleção de personagem...', 100);
          requestAnimationFrame(() => {
            revealGameCanvas();
            resolve();
          });
          return;
        }
        if (!selectChaSeenAt) selectChaSeenAt = performance.now();
        setProgress(`Entrando com ${targetAutoChar}...`, 99);
        // Safety fallback if character name didn't exist or server rejected entry
        if (performance.now() - selectChaSeenAt > 7000) {
          revealGameCanvas();
          resolve();
          return;
        }
      } else if (stage === 'loading_world') {
        setProgress(wantDirectWorld ? `Carregando ${targetAutoChar}...` : 'Carregando mundo...', 99);
      } else {
        setProgress('Conectando ao servidor...', 97);
      }

      if (elapsed > 18000) {
        revealGameCanvas();
        resolve();
        return;
      }
      window.setTimeout(poll, 75);
    };
    poll();
  });
}

// ============================================================================
// Live FPS & Periodic Ping Loop
// ============================================================================
let metricsStarted = false;
let lastRafTickMs = performance.now();
let bgKeepaliveWorker = null;
let hudLayoutAppliedForWorld = false;
let lastWorldMapFile = '';

function syncWorldHudSettings(world) {
  if (!world?.inWorld) return;
  const mapFile = String(world.mapFile || '');
  const mapChanged = Boolean(mapFile && lastWorldMapFile && mapFile !== lastWorldMapFile);
  if (mapFile) lastWorldMapFile = mapFile;
  if (hudLayoutAppliedForWorld && !mapChanged) return;
  hudLayoutAppliedForWorld = true;
  if (isMobileViewport()) state.wasmApi?.setMobileMode?.(1);
  applySettingsLive();
  applySavedHudLayout();
}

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
      const inWorld = Boolean(ws && ws.inWorld);
      if (inWorld) {
        if (isMobileViewport()) {
          const wantTouch = state.settings?.touchHud !== false;
          if (state.touchEnabled !== wantTouch) {
            setTouchOverlayVisible(wantTouch);
            dom.btnRestoreTouchHud?.classList.toggle('hidden', wantTouch);
          }
        }
        syncWorldHudSettings(ws);
      } else {
        hudLayoutAppliedForWorld = false;
        lastWorldMapFile = '';
        if (state.touchEnabled) {
          setTouchOverlayVisible(false);
        }
        dom.btnRestoreTouchHud?.classList.add('hidden');
      }
      if (state.touchEnabled) {
        refreshMobileSkillWheel();
        syncActiveWindowHighlights();
      }
      refreshChatOverlay();
      refreshModernMinimapVisibility(inWorld);
      refreshModernUnitFrame(inWorld);
      dom.btnSwitchChar?.classList.toggle('hidden', !inWorld);
    }
  }, 650);

  // Smooth ~8 Hz refresh for Modern Minimap, Modern Full Map, Modern Player HUD & Mobile Dynamic Buttons
  window.setInterval(() => {
    if (!state.running || document.hidden) return;
    if (state.settings?.modernMinimap && dom.modernMinimap && !dom.modernMinimap.classList.contains('hidden')) {
      renderModernMinimap();
    }
    if (state.settings?.modernUnitFrame !== false && dom.modernUnitFrame && !dom.modernUnitFrame.classList.contains('hidden')) {
      renderModernUnitFrame();
    }
    if (fullMapOpen) {
      renderFullMap();
    }
    if (state.touchEnabled) {
      refreshMobileDynamicButtons();
    }
    pollModernNpcDialog();
    pollModernWorldOverlays();
    pollModernCharSelect();
  }, 140);
}

let mobSkillPage = 0;

const MOB_SVG = {
  swords: '<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 17.5L3 6V3h3l11.5 11.5"/><path d="M13 19l6-6"/><path d="M16 16l4 4"/><path d="M19 21l2-2"/><path d="M14.5 6.5L18 3h3v3l-3.5 3.5"/><path d="M5 14l4 4"/><path d="M7 17l-3 3"/><path d="M3 19l2 2"/></svg>',
  talkBig: '<svg width="29" height="29" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
  lootBig: '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 11V6a2 2 0 0 0-2-2 2 2 0 0 0-2 2"/><path d="M14 10V4a2 2 0 0 0-2-2 2 2 0 0 0-2 2v6"/><path d="M10 10.5V6a2 2 0 0 0-2-2 2 2 0 0 0-2 2v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/></svg>',
  focus: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/><circle cx="12" cy="12" r="2.2"/></svg>',
  loot: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 11V6a2 2 0 0 0-2-2 2 2 0 0 0-2 2"/><path d="M14 10V4a2 2 0 0 0-2-2 2 2 0 0 0-2 2v6"/><path d="M10 10.5V6a2 2 0 0 0-2-2 2 2 0 0 0-2 2v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/></svg>',
  talk: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
  player: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>',
  sit: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="5.5" r="2.2" fill="currentColor" stroke="none"/><path d="M8.5 9.5v5.5h6.5l2 4.5"/><path d="M8.5 11.5l3.5 1.5"/><path d="M5 17.5h7.5"/></svg>',
  ship: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 21c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1 .6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M19.38 20A11.6 11.6 0 0 0 21 14l-9-4-9 4c0 2.9.94 5.34 2.81 7.76"/><path d="M19 13V7a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v6"/><path d="M12 10v4"/><path d="M12 2v3"/></svg>',
};

function refreshMobileDynamicButtons() {
  if (!state.touchEnabled || !state.running) return;
  const ctx = state.wasmApi?.getMobileContext?.();
  const inWorld = Boolean(ctx && ctx.inWorld);

  // 1. Sit / Stand orb (automatically morphs to Ship Info orb when sailing!)
  if (dom.btnMobSit) {
    const isBoat = inWorld && Boolean(ctx.isBoat);
    const isSitting = inWorld && !isBoat && Boolean(ctx.isSitting);
    dom.btnMobSit.classList.toggle('is-sitting', isSitting);
    dom.btnMobSit.classList.toggle('is-boat', isBoat);
    dom.btnMobSit.title = isBoat ? 'Informações do Barco' : (isSitting ? 'Levantar' : 'Sentar');
    if (dom.mobSitIco) {
      const wantKey = isBoat ? 'ship' : 'sit';
      if (dom.mobSitIco.dataset.ico !== wantKey) {
        dom.mobSitIco.dataset.ico = wantKey;
        dom.mobSitIco.innerHTML = MOB_SVG[wantKey];
      }
    }
  }

  // 2. Dynamic Context Focus / Loot / Talk / Player Orb (icon-only, hidden when idle!)
  if (dom.btnMobContext) {
    let mode = '';
    const lootCnt = inWorld ? (Number(ctx.nearbyLoot) || 0) : 0;
    if (inWorld) {
      if (lootCnt > 0) mode = 'loot';
      else if (ctx.targetIsPlayer) mode = 'player';
      else if (ctx.nearbyNpc) mode = 'talk';
      else if ((ctx.nearbyMonsters || 0) > 0 && !ctx.hasTarget) mode = 'focus';
    }
    dom.btnMobContext.dataset.ctxMode = mode;
    dom.btnMobContext.classList.toggle('dyn-inactive', !mode);
    dom.btnMobContext.classList.toggle('ctx-loot', mode === 'loot');
    dom.btnMobContext.classList.toggle('ctx-talk', mode === 'talk');
    dom.btnMobContext.classList.toggle('ctx-player', mode === 'player');
    if (dom.mobContextIco) {
      const icoKey = mode || 'focus';
      if (dom.mobContextIco.dataset.ico !== icoKey) {
        dom.mobContextIco.dataset.ico = icoKey;
        dom.mobContextIco.innerHTML = MOB_SVG[icoKey];
      }
    }
    if (dom.mobContextBadge) {
      const showBadge = mode === 'loot' && lootCnt > 1;
      dom.mobContextBadge.textContent = lootCnt > 9 ? '9+' : String(lootCnt);
      dom.mobContextBadge.classList.toggle('hidden', !showBadge);
    }
  }

  // 3. Dynamic Switch Target Orb — ONLY visible when player already has a target locked!
  if (dom.btnMobCycleTarget) {
    const showTarget = inWorld && Boolean(ctx.hasTarget);
    dom.btnMobCycleTarget.classList.toggle('dyn-inactive', !showTarget);
  }

  // 4. Player menu shortcut inside Social Hub popover
  if (dom.btnMobPlayerMenuPop) {
    dom.btnMobPlayerMenuPop.classList.toggle('hidden', !(inWorld && ctx.targetIsPlayer));
  }

  // 5. Primary Attack Orb — keep iconic crossed swords (dedicated dynamic Context orb handles Talk/Loot/Player!)
  if (dom.mobAttackIco && dom.mobAttackIco.dataset.ico !== 'swords') {
    dom.mobAttackIco.dataset.ico = 'swords';
    dom.mobAttackIco.innerHTML = MOB_SVG.swords;
  }
}

function syncActiveWindowHighlights() {
  const mask = state.wasmApi?.getOpenWindowsMask?.() || 0;
  document.querySelectorAll('[data-win-bit]').forEach((btn) => {
    const bit = Number(btn.getAttribute('data-win-bit')) || 0;
    const key = btn.getAttribute('data-win-toggle');
    const modernActive = Boolean(key && state.settings?.modernMenus && openRpgWindows.has(key));
    btn.classList.toggle('active', modernActive || (mask & bit) !== 0);
  });
  dom.btnMobClosePopup?.classList.toggle('hidden', (mask & 32) === 0);
}

// ============================================================================
// Lightweight 32x32 TGA Game Icon Decoder (for real F1-F12 icons on Mobile HUD)
// ============================================================================
const gameIconCache = new Map();
const gameIconPending = new Set();
const gameIconCallbacks = new Map();

function notifyIconReady(key, url) {
  const cbs = gameIconCallbacks.get(key);
  if (cbs) {
    gameIconCallbacks.delete(key);
    for (const cb of cbs) {
      try { cb(url); } catch {}
    }
  }
}

function requestGameIconUrl(iconFile, onReady = null) {
  if (!iconFile) return null;
  const clean = iconFile.replace(/\\/g, '/').replace(/^\/+/, '');
  const key = clean.toLowerCase();
  if (gameIconCache.has(key)) {
    const cached = gameIconCache.get(key);
    if (typeof onReady === 'function') onReady(cached);
    return cached;
  }
  if (typeof onReady === 'function') {
    if (!gameIconCallbacks.has(key)) gameIconCallbacks.set(key, []);
    gameIconCallbacks.get(key).push(onReady);
  }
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
          notifyIconReady(key, url);
          return url;
        }
        const url = decodeTgaToDataUrl(bytes);
        if (url) {
          gameIconCache.set(key, url);
          notifyIconReady(key, url);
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
      notifyIconReady(key, directUrl);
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
            notifyIconReady(key, url);
            refreshMobileSkillWheel();
          }
        }
      })
      .catch(() => {})
      .finally(() => gameIconPending.delete(key));
  }
  return null;
}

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
      if (slotIdx >= 15) extraCount++;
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
      if (mode === 'immersive' || state.touchEnabled) chatUnreadCount++;
    }
  }

  if (dom.mobChatBadge) {
    if (chatUnreadCount > 0) {
      dom.mobChatBadge.textContent = chatUnreadCount > 99 ? '99+' : String(chatUnreadCount);
      dom.mobChatBadge.classList.remove('hidden');
    } else {
      dom.mobChatBadge.classList.add('hidden');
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
        dom.minimalChatFeed.classList.add('empty', 'is-empty-placeholder');
        dom.minimalChatFeed.innerHTML = `<span class="min-chat-hint">${hudIco('chat', 12)} Chat</span>`;
      } else {
        dom.minimalChatFeed.classList.remove('empty', 'is-empty-placeholder');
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
  const globalOp = Math.max(20, Math.min(100, Number(s.hudOpacity ?? 90))) / 100;
  document.documentElement.style.setProperty('--mob-hud-opacity', String(globalOp));
  const showStats = s.showStats !== false;
  state.statsVisible = showStats;
  dom.hudStats?.classList.toggle('hidden', !showStats);
  const muted = Boolean(s.audioMuted);
  if (state.audioMuted !== muted) {
    state.audioMuted = muted;
    audioEngine.setMuted(muted);
    if (dom.btnToggleAudio) {
      dom.btnToggleAudio.innerHTML = muted ? hudIco('volumeOff', 14) : hudIco('volumeOn', 14);
      dom.btnToggleAudio.classList.toggle('active', !muted);
    }
  }
  if (!state.running || !state.wasmApi) return;

  const chatModeInt = s.chatMode === 'minimal' ? 1 : s.chatMode === 'immersive' ? 2 : 0;
  if (chatModeInt === 0) chatExpanded = false;

  state.wasmApi.setFpsCap?.(s.fpsCap);
  state.wasmApi.setRenderScale?.(s.renderScale);
  state.wasmApi.setChatMode?.(chatModeInt);
  state.wasmApi.setPcWasdMode?.((s.pcControlMode || 'wasd') === 'wasd' ? 1 : 0);
  state.wasmApi.setModernUiFlags?.(
    s.modernMenus ? 1 : 0,
    s.modernBigmap ? 1 : 0,
    s.modernMinimap ? 1 : 0,
    s.hdOriginalHud !== false ? 1 : 0,
    s.modernUnitFrame !== false ? 1 : 0,
  );
  state.wasmApi.applySettings?.(
    s.textureLod,
    s.groundMark ? 1 : 0,
    s.effects ? 1 : 0,
    s.apparel ? 1 : 0,
    s.showMounts ? 1 : 0,
    s.enemyNames !== false ? 1 : 0,
    s.showBars ? 1 : 0,
    s.showPct !== false ? 1 : 0,
    s.musicVol,
    s.sfxVol,
  );
  state.wasmApi.applyGameOptions?.(
    s.cameraRotate !== false ? 1 : 0,
    s.cameraMode !== false ? 1 : 0,
    s.stateMode !== false ? 1 : 0,
    s.helpMode !== false ? 1 : 0,
    s.showInfo !== false ? 1 : 0,
  );
  // Close modern modals/windows if player turned them off in Settings
  if (!s.modernMenus) closeAllRpgWindows();
  if (!s.modernBigmap && fullMapOpen) closeFullMapModal();
  const ws = state.wasmApi.getWorldState?.();
  const inWorld = Boolean(ws && ws.inWorld);
  refreshModernMinimapVisibility(inWorld);
  refreshModernUnitFrame(inWorld);
  dom.btnSwitchChar?.classList.toggle('hidden', !inWorld);
  applySavedHudLayout();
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
  if (dom.setEnemyNames) dom.setEnemyNames.checked = s.enemyNames !== false;
  if (dom.setBars) dom.setBars.checked = Boolean(s.showBars);
  if (dom.setShowPct) dom.setShowPct.checked = s.showPct !== false;
  if (dom.setShowInfo) dom.setShowInfo.checked = s.showInfo !== false;
  if (dom.setStateMode) dom.setStateMode.checked = s.stateMode !== false;
  if (dom.setCameraRotate) dom.setCameraRotate.checked = s.cameraRotate !== false;
  if (dom.setCameraMode) dom.setCameraMode.checked = s.cameraMode !== false;
  if (dom.setHelpMode) dom.setHelpMode.checked = s.helpMode !== false;
  if (dom.setAudioMute) dom.setAudioMute.checked = Boolean(s.audioMuted);
  if (dom.setTouchHud) dom.setTouchHud.checked = Boolean(state.touchEnabled);
  if (dom.setModernUnitFrame) dom.setModernUnitFrame.checked = s.modernUnitFrame !== false;
  if (dom.setModernMenus) dom.setModernMenus.checked = Boolean(s.modernMenus);
  if (dom.setModernBigmap) dom.setModernBigmap.checked = Boolean(s.modernBigmap);
  if (dom.setModernMinimap) dom.setModernMinimap.checked = Boolean(s.modernMinimap);
  if (dom.setHdOriginalHud) dom.setHdOriginalHud.checked = s.hdOriginalHud !== false;
  if (dom.setHudOpacity) dom.setHudOpacity.value = String(s.hudOpacity);
  if (dom.setHudOpacityVal) dom.setHudOpacityVal.textContent = `${s.hudOpacity}%`;
  if (dom.setMusicVol) dom.setMusicVol.value = String(s.musicVol);
  if (dom.setMusicVal) dom.setMusicVal.textContent = String(s.musicVol);
  if (dom.setSfxVol) dom.setSfxVol.value = String(s.sfxVol);
  if (dom.setSfxVal) dom.setSfxVal.textContent = String(s.sfxVol);

  const ws = state.wasmApi?.getWorldState?.();
  dom.btnSwitchChar?.classList.toggle('hidden', !(ws && ws.inWorld));

  const needsReload = state.running && (
    (bootAntialiasSnapshot !== null && Boolean(s.antialias) !== Boolean(bootAntialiasSnapshot)) ||
    (bootMobileUiSnapshot !== null && isMobileViewport() && s.mobileUiSize !== bootMobileUiSnapshot)
  );
  dom.settingsReloadBanner?.classList.toggle('hidden', !needsReload);
}

function selectSettingsTab(tabName) {
  const target = tabName || 'video';
  document.querySelectorAll('[data-settings-tab]').forEach((t) => {
    t.classList.toggle('active', t.getAttribute('data-settings-tab') === target);
  });
  document.querySelectorAll('[data-settings-pane]').forEach((p) => {
    p.classList.toggle('hidden', p.getAttribute('data-settings-pane') !== target);
  });
}

function openSettingsModal(initialTab = null) {
  syncSettingsModalUi();
  if (initialTab) selectSettingsTab(initialTab);
  dom.settingsModal?.classList.remove('hidden');
  applyModernMenuSize('settings');
}

function wireSettingsModal() {
  const openModal = (tab = null) => openSettingsModal(tab);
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
      if (target) selectSettingsTab(target);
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
  dom.setEnemyNames?.addEventListener('change', () => update({ enemyNames: dom.setEnemyNames.checked }));
  dom.setBars?.addEventListener('change', () => update({ showBars: dom.setBars.checked }));
  dom.setShowPct?.addEventListener('change', () => update({ showPct: dom.setShowPct.checked }));
  dom.setShowInfo?.addEventListener('change', () => update({ showInfo: dom.setShowInfo.checked }));
  dom.setStateMode?.addEventListener('change', () => update({ stateMode: dom.setStateMode.checked }));
  dom.setCameraRotate?.addEventListener('change', () => update({ cameraRotate: dom.setCameraRotate.checked }));
  dom.setCameraMode?.addEventListener('change', () => update({ cameraMode: dom.setCameraMode.checked }));
  dom.setHelpMode?.addEventListener('change', () => update({ helpMode: dom.setHelpMode.checked }));
  dom.setAudioMute?.addEventListener('change', () => update({ audioMuted: dom.setAudioMute.checked }));
  dom.setTouchHud?.addEventListener('change', () => {
    const show = Boolean(dom.setTouchHud.checked);
    setTouchOverlayVisible(show);
    if (isMobileViewport()) {
      dom.btnRestoreTouchHud?.classList.toggle('hidden', show);
    }
  });
  dom.setModernUnitFrame?.addEventListener('change', () => update({ modernUnitFrame: dom.setModernUnitFrame.checked }));
  dom.setModernMenus?.addEventListener('change', () => update({ modernMenus: dom.setModernMenus.checked }));
  dom.setModernBigmap?.addEventListener('change', () => update({ modernBigmap: dom.setModernBigmap.checked }));
  dom.setModernMinimap?.addEventListener('change', () => update({ modernMinimap: dom.setModernMinimap.checked }));
  dom.setHdOriginalHud?.addEventListener('change', () => update({ hdOriginalHud: dom.setHdOriginalHud.checked }));
  dom.setHudOpacity?.addEventListener('input', () => update({ hudOpacity: Number(dom.setHudOpacity.value) }));
  dom.setMusicVol?.addEventListener('input', () => update({ musicVol: Number(dom.setMusicVol.value) }));
  dom.setSfxVol?.addEventListener('input', () => update({ sfxVol: Number(dom.setSfxVol.value) }));

  dom.btnSwitchChar?.addEventListener('click', (ev) => {
    ev.preventDefault();
    closeModal();
    closeAllRpgWindows();
    if (fullMapOpen) closeFullMapModal();
    state.wasmApi?.switchCharacter?.();
  });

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

  dom.modernUnitFrame?.addEventListener('click', (ev) => {
    ev.preventDefault();
    ev.stopPropagation();
    if (!state.running) return;
    if (state.settings?.modernMenus) toggleRpgWindow('status');
    else state.wasmApi?.toggleWindow?.('status');
  });
}

// ============================================================================
// Interactive HUD Layout Editor v2 (PC & Mobile: Drag, Resize, Reorder/Undock
// Dock Buttons, Hide/Show Any Element, Individual + Global Opacity!)
// ============================================================================
const HUD_LAYOUT_KEY = 'arquipelago_hud_layout_v2';
const DEFAULT_DOCK_ORDER = ['bag', 'status', 'skills', 'quests', 'settings'];
const DOCK_BUTTON_LABELS = {
  bag:      { label: 'Botão Bolsa',         shortLabel: 'Bolsa' },
  status:   { label: 'Botão Status',        shortLabel: 'Status' },
  skills:   { label: 'Botão Skills',        shortLabel: 'Skills' },
  quests:   { label: 'Botão Quests',        shortLabel: 'Quests' },
  settings: { label: 'Botão Configurações', shortLabel: 'Config' },
};

const DOM_EDITABLE_DEFS = [
  // Shared (PC & Mobile)
  { id: 'modernUnitFrame', label: 'Vida do Personagem',        shortLabel: 'HP/SP',    scope: 'both',   orientable: false, getEl: () => dom.modernUnitFrame, isFeatureActive: () => state.settings?.modernUnitFrame !== false },
  { id: 'stats',           label: 'Estatísticas (FPS/Ping)',   shortLabel: 'FPS/Ping', scope: 'both',   orientable: true,  getEl: () => dom.hudStats },
  { id: 'modernMinimap',   label: 'Minimapa Moderno',          shortLabel: 'Minimapa', scope: 'both',   orientable: false, getEl: () => dom.modernMinimap, isFeatureActive: () => Boolean(state.settings?.modernMinimap) },
  // PC-only DOM bar
  { id: 'pcbar',           label: 'Botões do Topo',            shortLabel: 'Ações PC', scope: 'pc',     orientable: true,  getEl: () => dom.hudPcActions },
  // Mobile-only DOM controls (v20 Icon-First Layout)
  { id: 'joystick',        label: 'Analógico',                 shortLabel: 'Analógico',scope: 'mobile', orientable: false, getEl: () => dom.mobileJoystick },
  { id: 'chatOrb',         label: 'Botão de Chat',             shortLabel: 'Chat',     scope: 'mobile', orientable: false, getEl: () => dom.btnMobChatOrb },
  { id: 'skillDock',       label: 'Barra de Skills (1/2/3)',   shortLabel: 'Skills',   scope: 'mobile', orientable: false, getEl: () => dom.mobSkillDock },
  { id: 'attack',          label: 'Botão Ação / Atacar',       shortLabel: 'Atacar',   scope: 'mobile', orientable: false, getEl: () => dom.btnMobileAttack },
  { id: 'buffs',           label: 'Botão Buffs',               shortLabel: 'Buffs',    scope: 'mobile', orientable: true,  getEl: () => dom.btnMobExtraFan, getFlipEl: () => dom.mobExtraTray },
  { id: 'dynContext',      label: 'Interagir/Pegar (Dinâmico)',shortLabel: 'Ação*',    scope: 'mobile', orientable: false, dynamic: true, getEl: () => dom.btnMobContext },
  { id: 'sit',             label: 'Sentar / Barco',            shortLabel: 'Sentar',   scope: 'mobile', orientable: false, getEl: () => dom.btnMobSit },
  { id: 'dynTarget',       label: 'Trocar Alvo (Dinâmico)',    shortLabel: 'Alvo*',    scope: 'mobile', orientable: false, dynamic: true, getEl: () => dom.btnMobCycleTarget },
  { id: 'dock',            label: 'Barra de Menus (Topo)',     shortLabel: 'Menus',    scope: 'mobile', orientable: true,  getEl: () => dom.mobTopCluster },
  { id: 'minchat',         label: 'Feed de Chat',              shortLabel: 'Feed',     scope: 'mobile', orientable: false, getEl: () => dom.minimalChatFeed },
];

function getDockButtonEl(key) {
  return document.querySelector(`[data-dock-item="${key}"]`);
}

function getGlobalHudOpacityPct() {
  return Math.max(20, Math.min(100, Number(state.settings?.hudOpacity ?? 90)));
}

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

function normalizeHudLayoutStore(parsed) {
  const order = Array.isArray(parsed?.dockOrder)
    ? parsed.dockOrder.filter((k) => DEFAULT_DOCK_ORDER.includes(k))
    : [];
  for (const k of DEFAULT_DOCK_ORDER) {
    if (!order.includes(k)) order.push(k);
  }
  return {
    native: (parsed && typeof parsed.native === 'object' && parsed.native) || {},
    mobile: (parsed && typeof parsed.mobile === 'object' && parsed.mobile) || {},
    dockOrder: order,
    dockItems: (parsed && typeof parsed.dockItems === 'object' && parsed.dockItems) || {},
  };
}

function loadSavedHudLayout() {
  try {
    const raw = localStorage.getItem(HUD_LAYOUT_KEY);
    if (!raw) return normalizeHudLayoutStore(null);
    return normalizeHudLayoutStore(JSON.parse(raw));
  } catch {
    return normalizeHudLayoutStore(null);
  }
}

function saveHudLayoutStore(layout) {
  try {
    localStorage.setItem(HUD_LAYOUT_KEY, JSON.stringify(normalizeHudLayoutStore(layout)));
  } catch {}
}

function applyElementOpacityAndHidden(el, entry) {
  if (!el) return;
  const hidden = Boolean(entry?.hidden);
  el.classList.toggle('hud-user-hidden', hidden);
  if (entry && typeof entry.opacity === 'number' && !Number.isNaN(entry.opacity)) {
    const pct = Math.max(20, Math.min(100, entry.opacity));
    el.style.setProperty('--hud-el-opacity', String(pct / 100));
  } else {
    el.style.removeProperty('--hud-el-opacity');
  }
}

function applyMobileDomEntry(el, entry, def = null) {
  if (!el) return;
  const flipTarget = def?.getFlipEl ? def.getFlipEl() : el;
  applyElementOpacityAndHidden(el, entry);
  if (!entry || (typeof entry.leftPct !== 'number' && typeof entry.topPct !== 'number' && !entry.scale && !entry.vertical)) {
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
  const hasPos = typeof entry.leftPct === 'number' && typeof entry.topPct === 'number';
  const sc = Math.max(0.5, Math.min(2.2, Number(entry.scale) || 1));
  if (hasPos) {
    const vw = Math.max(320, window.innerWidth || 880);
    const vh = Math.max(200, window.innerHeight || 390);
    const leftPx = Math.max(0, Math.min(vw - 24, (entry.leftPct / 100) * vw));
    const topPx = Math.max(0, Math.min(vh - 24, (entry.topPct / 100) * vh));
    if (el.parentElement === dom.hudCorner) {
      el.style.position = 'fixed';
      el.style.zIndex = '31';
    }
    el.style.left = `${leftPx.toFixed(1)}px`;
    el.style.top = `${topPx.toFixed(1)}px`;
    el.style.right = 'auto';
    el.style.bottom = 'auto';
  }
  el.style.transformOrigin = 'top left';
  el.style.transform = sc === 1 ? (hasPos ? 'none' : '') : `scale(${sc.toFixed(2)})`;
  if (def?.orientable && flipTarget) {
    flipTarget.classList.toggle('hud-vertical', Boolean(entry.vertical));
  }
}

function applyDockLayout(layout) {
  if (!dom.mobTopCluster) return;
  const norm = normalizeHudLayoutStore(layout);
  const floatLayer = dom.mobFloatingDockLayer || dom.touchOverlay;
  let dockedVisibleCount = 0;

  for (const key of norm.dockOrder) {
    const btn = getDockButtonEl(key);
    if (!btn) continue;
    const itemCfg = norm.dockItems[key] || {};
    const isUndocked = itemCfg.docked === false;
    applyElementOpacityAndHidden(btn, itemCfg);

    if (isUndocked) {
      btn.classList.add('hud-undocked');
      if (floatLayer && btn.parentElement !== floatLayer) {
        floatLayer.appendChild(btn);
      }
      const vw = Math.max(320, window.innerWidth || 880);
      const vh = Math.max(200, window.innerHeight || 390);
      const leftPx = Math.max(0, Math.min(vw - 32, ((itemCfg.leftPct ?? 50) / 100) * vw));
      const topPx = Math.max(0, Math.min(vh - 32, ((itemCfg.topPct ?? 20) / 100) * vh));
      const sc = Math.max(0.5, Math.min(2.2, Number(itemCfg.scale) || 1));
      btn.style.left = `${leftPx.toFixed(1)}px`;
      btn.style.top = `${topPx.toFixed(1)}px`;
      btn.style.right = 'auto';
      btn.style.bottom = 'auto';
      btn.style.transformOrigin = 'top left';
      btn.style.transform = sc === 1 ? 'none' : `scale(${sc.toFixed(2)})`;
    } else {
      btn.classList.remove('hud-undocked');
      btn.style.left = '';
      btn.style.top = '';
      btn.style.right = '';
      btn.style.bottom = '';
      btn.style.transform = '';
      btn.style.transformOrigin = '';
      dom.mobTopCluster.appendChild(btn);
      if (!itemCfg.hidden) dockedVisibleCount++;
    }
  }
  dom.mobTopCluster.classList.toggle('dock-empty', dockedVisibleCount === 0);
}

function applySavedHudLayout(customStore = null) {
  const layout = normalizeHudLayoutStore(customStore || loadSavedHudLayout());
  const globalAlpha = getGlobalHudOpacityPct() / 100;

  if (state.wasmApi?.getHudRects && state.wasmApi?.setHudFormLayout) {
    const info = state.wasmApi.getHudRects();
    const cw = info?.canvasW || state.chosenRes?.w || 1280;
    const ch = info?.canvasH || state.chosenRes?.h || 720;
    const allNativeIds = new Set([
      ...(info?.items || []).map((f) => f.id),
      ...Object.keys(layout.native || {}),
    ]);
    for (const formId of allNativeIds) {
      const entry = layout.native?.[formId];
      const live = info?.items?.find((f) => f.id === formId);
      const hasCustomPos = entry && typeof entry.xPct === 'number' && typeof entry.yPct === 'number';
      if (!entry && Math.abs(globalAlpha - 1.0) < 0.01) continue;
      const x = hasCustomPos ? Math.round((entry.xPct / 100) * cw) : (live ? live.x : 0);
      const y = hasCustomPos ? Math.round((entry.yPct / 100) * ch) : (live ? live.y : 0);
      const sc = entry ? Math.max(0.5, Math.min(2.2, Number(entry.scale) || 1)) : (live ? live.scale : 1);
      const vert = entry ? (entry.vertical ? 1 : 0) : (live?.vertical ? 1 : 0);
      const effAlpha = (entry && typeof entry.opacity === 'number')
        ? Math.max(0.2, Math.min(1.0, entry.opacity / 100))
        : globalAlpha;
      const hid = entry?.hidden ? 1 : 0;
      state.wasmApi.setHudFormLayout(formId, x, y, sc, vert, effAlpha, hid);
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
  if (isMob) {
    applyDockLayout(layout);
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
    dom.btnHudEdDock?.classList.add('hidden');
    clampHudEditorToolbar();
    return;
  }
  if (dom.hudEdSelectedName) {
    const suffix = item.kind === 'dockItem'
      ? (item.docked ? ' (na barra — arraste p/ reordenar ou p/ fora p/ soltar)' : ' (solto)')
      : '';
    dom.hudEdSelectedName.textContent = `${item.label}${suffix}`;
  }
  dom.hudEdScaleWrap?.classList.remove('hidden');

  const canScale = !(item.kind === 'dockItem' && item.docked);
  if (dom.hudEdScale) {
    dom.hudEdScale.disabled = !canScale;
    dom.hudEdScale.value = String(Math.round((item.scale || 1) * 100));
  }
  if (dom.hudEdScaleVal) dom.hudEdScaleVal.textContent = `${Math.round((item.scale || 1) * 100)}%`;

  const hasCustomOp = typeof item.opacity === 'number' && !Number.isNaN(item.opacity);
  const opVal = hasCustomOp ? Math.round(item.opacity) : getGlobalHudOpacityPct();
  if (dom.hudEdOpacity) dom.hudEdOpacity.value = String(opVal);
  if (dom.hudEdOpacityVal) dom.hudEdOpacityVal.textContent = hasCustomOp ? `${opVal}%` : `Global (${opVal}%)`;
  dom.btnHudEdOpGlobal?.classList.toggle('hidden', !hasCustomOp);

  if (dom.btnHudEdFlip) {
    dom.btnHudEdFlip.classList.toggle('hidden', !item.orientable);
    dom.btnHudEdFlip.textContent = item.vertical ? '↻ Horizontal' : '↻ Vertical';
  }
  if (dom.btnHudEdDock) {
    dom.btnHudEdDock.classList.toggle('hidden', item.kind !== 'dockItem');
    dom.btnHudEdDock.innerHTML = item.docked ? `${hudIco('undock', 12)} Soltar da Barra` : `${hudIco('pin', 12)} Encaixar na Barra`;
  }
  if (dom.btnHudEdHide) {
    dom.btnHudEdHide.innerHTML = item.hidden ? `${hudIco('eye', 12)} Exibir` : `${hudIco('eyeOff', 12)} Ocultar`;
  }
  if (dom.btnHudEdResetItem) {
    dom.btnHudEdResetItem.title = `Restaurar apenas: ${item.label}`;
  }
  clampHudEditorToolbar();
}

function syncHudEditBoxStyle(item) {
  if (!item.boxEl) return;
  item.boxEl.classList.toggle('is-hidden-preview', Boolean(item.hidden));
  if (item.hidden) {
    item.boxEl.classList.add('hidden');
    return;
  }
  item.boxEl.classList.remove('hidden');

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
    if (r.width < 4 || r.height < 4) {
      item.boxEl.classList.add('hidden');
      return;
    }
    item.boxEl.style.left = `${r.left.toFixed(1)}px`;
    item.boxEl.style.top = `${r.top.toFixed(1)}px`;
    item.boxEl.style.width = `${Math.max(28, r.width).toFixed(1)}px`;
    item.boxEl.style.height = `${Math.max(28, r.height).toFixed(1)}px`;
  }
}

function syncAllDockItemBoxes() {
  for (const it of hudEditItems) {
    if (it.kind === 'dockItem' || it.id === 'dock') {
      syncHudEditBoxStyle(it);
    }
  }
}

function applyHudEditItemTransform(item) {
  const globalAlpha = getGlobalHudOpacityPct() / 100;
  const effAlpha = (typeof item.opacity === 'number' && !Number.isNaN(item.opacity))
    ? Math.max(0.2, Math.min(1.0, item.opacity / 100))
    : globalAlpha;

  if (item.kind === 'native') {
    const cw = item.canvasW || 1280;
    const ch = item.canvasH || 720;
    const maxX = Math.max(0, cw - Math.round(item.origW * item.scale));
    const maxY = Math.max(0, ch - Math.round(item.origH * item.scale));
    item.x = Math.max(0, Math.min(maxX, Math.round(item.x)));
    item.y = Math.max(0, Math.min(maxY, Math.round(item.y)));
    state.wasmApi?.setHudFormLayout?.(
      item.id, item.x, item.y, item.scale, item.vertical ? 1 : 0, effAlpha, item.hidden ? 1 : 0,
    );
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
      opacity: (typeof item.opacity === 'number' ? item.opacity : null),
      hidden: Boolean(item.hidden),
    };
  } else if (item.kind === 'dockItem') {
    const vw = Math.max(320, window.innerWidth || 880);
    const vh = Math.max(200, window.innerHeight || 390);
    const maxL = Math.max(0, vw - Math.round(item.origW * item.scale));
    const maxT = Math.max(0, vh - Math.round(item.origH * item.scale));
    item.left = Math.max(0, Math.min(maxL, item.left));
    item.top = Math.max(0, Math.min(maxT, item.top));
    hudEditDraft.dockItems[item.dockKey] = {
      docked: Boolean(item.docked),
      leftPct: Number(((item.left / vw) * 100).toFixed(3)),
      topPct: Number(((item.top / vh) * 100).toFixed(3)),
      scale: Number((item.docked ? 1 : item.scale).toFixed(2)),
      opacity: (typeof item.opacity === 'number' ? item.opacity : null),
      hidden: Boolean(item.hidden),
    };
    applyDockLayout(hudEditDraft);
    syncAllDockItemBoxes();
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
      opacity: (typeof item.opacity === 'number' ? item.opacity : null),
      hidden: Boolean(item.hidden),
    };
    hudEditDraft.mobile[item.id] = entry;
    applyMobileDomEntry(item.domEl, entry, item.def);
    if (!item.hidden) {
      const r = item.domEl.getBoundingClientRect();
      if (r.width > 4 && r.height > 4) {
        item.origW = r.width / item.scale;
        item.origH = r.height / item.scale;
      }
    }
    if (item.id === 'dock') syncAllDockItemBoxes();
    // When a child of #hud-corner switches to position:fixed, resync sibling boxes too so none drift
    if (item.id === 'stats' || item.id === 'pcbar') {
      for (const other of hudEditItems) {
        if (other !== item && (other.id === 'stats' || other.id === 'pcbar')) {
          const or = other.domEl.getBoundingClientRect();
          if (or.width > 4 && or.height > 4) {
            other.left = or.left;
            other.top = or.top;
          }
          syncHudEditBoxStyle(other);
        }
      }
    }
  }
  syncHudEditBoxStyle(item);
  renderHudEditorVisibilityList();
}

function restoreHudEditItem(item) {
  if (!item || !hudEditDraft) return;
  if (item.kind === 'native') {
    delete hudEditDraft.native[item.id];
    state.wasmApi?.resetHudFormLayout?.(item.id);
  } else if (item.kind === 'dockItem') {
    delete hudEditDraft.dockItems[item.dockKey];
    const order = hudEditDraft.dockOrder.filter((key) => key !== item.dockKey);
    const defaultIndex = DEFAULT_DOCK_ORDER.indexOf(item.dockKey);
    const insertAt = order.findIndex((key) => DEFAULT_DOCK_ORDER.indexOf(key) > defaultIndex);
    order.splice(insertAt < 0 ? order.length : insertAt, 0, item.dockKey);
    hudEditDraft.dockOrder = order;
    applyDockLayout(hudEditDraft);
  } else {
    delete hudEditDraft.mobile[item.id];
    applyMobileDomEntry(item.domEl, null, item.def);
    if (item.id === 'dock') applyDockLayout(hudEditDraft);
  }
  buildHudEditorHandles();
  selectHudEditItem(hudEditItems.find((entry) => entry.id === item.id) || null);
}

function renderHudEditorVisibilityList() {
  if (!dom.hudEdVisList) return;
  const hiddenCount = hudEditItems.filter((i) => i.hidden).length;
  if (dom.btnHudEdVisibility) {
    dom.btnHudEdVisibility.innerHTML = hiddenCount > 0 ? `${hudIco('eye', 12)} Visibilidade (${hiddenCount})` : `${hudIco('eye', 12)} Visibilidade`;
  }
  if (dom.hudEdGlobalOpacity) {
    const gOp = getGlobalHudOpacityPct();
    dom.hudEdGlobalOpacity.value = String(gOp);
    if (dom.hudEdGlobalOpacityVal) dom.hudEdGlobalOpacityVal.textContent = `${gOp}%`;
  }
  dom.hudEdVisList.innerHTML = '';
  for (const item of hudEditItems) {
    const row = document.createElement('div');
    row.className = `hud-ed-vis-row${item.hidden ? ' is-off' : ''}`;
    const opLabel = typeof item.opacity === 'number' ? `Opac ${item.opacity}%` : 'Opac Global';
    const extra = item.kind === 'dockItem' ? (item.docked ? ' · Na barra' : ' · Solto') : '';
    row.innerHTML = `
      <div class="hud-ed-vis-row-meta">
        <strong>${escapeHtml(item.label)}</strong>
        <span class="hud-ed-vis-row-sub">${opLabel}${extra}</span>
      </div>
      <button type="button" class="hud-ed-vis-reset" title="Restaurar ${escapeHtml(item.label)}" aria-label="Restaurar ${escapeHtml(item.label)}">Restaurar</button>
      <button type="button" class="hud-ed-vis-toggle${item.hidden ? ' hidden-state' : ''}">
        ${item.hidden ? 'Oculto' : 'Visível'}
      </button>
    `;
    row.querySelector('.hud-ed-vis-reset')?.addEventListener('click', (ev) => {
      ev.preventDefault();
      ev.stopPropagation();
      restoreHudEditItem(item);
    });
    row.querySelector('.hud-ed-vis-toggle')?.addEventListener('click', (ev) => {
      ev.preventDefault();
      ev.stopPropagation();
      item.hidden = !item.hidden;
      applyHudEditItemTransform(item);
      if (!item.hidden) selectHudEditItem(item);
      else if (hudEditSelected === item) selectHudEditItem(item);
    });
    dom.hudEdVisList.appendChild(row);
  }
}

function buildHudEditorHandles() {
  if (!dom.hudEditorLayer) return;
  dom.hudEditorLayer.innerHTML = '';
  hudEditItems = [];
  hudEditSelected = null;

  const info = state.wasmApi?.getHudRects?.();
  if (info && Array.isArray(info.items)) {
    for (const f of info.items) {
      if (!f.visible && !f.hidden) continue;
      const saved = hudEditDraft.native?.[f.id];
      hudEditItems.push({
        kind: 'native',
        id: f.id,
        label: f.label,
        shortLabel: f.label,
        x: f.x,
        y: f.y,
        origW: f.origW || f.w,
        origH: f.origH || f.h,
        scale: f.scale || 1,
        opacity: (saved && typeof saved.opacity === 'number') ? saved.opacity : null,
        hidden: Boolean(saved?.hidden ?? f.hidden),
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
    if (typeof def.isFeatureActive === 'function' && !def.isFeatureActive()) continue;
    const el = def.getEl();
    if (!el) continue;
    const saved = hudEditDraft.mobile?.[def.id];
    const isHidden = Boolean(saved?.hidden);
    if (!isHidden && !def.dynamic && el.classList.contains('hidden')) continue;
    const r = el.getBoundingClientRect();
    const sc = saved ? (Number(saved.scale) || 1) : 1;
    const flipTarget = def.getFlipEl ? def.getFlipEl() : el;
    const isVert = Boolean(saved?.vertical ?? flipTarget?.classList.contains('hud-vertical'));
    hudEditItems.push({
      kind: 'mobile',
      id: def.id,
      def,
      label: def.label,
      shortLabel: def.shortLabel || def.label,
      dynamic: Boolean(def.dynamic),
      domEl: el,
      left: r.width > 4 ? r.left : 40,
      top: r.height > 4 ? r.top : 40,
      origW: r.width > 4 ? (r.width / sc) : 46,
      origH: r.height > 4 ? (r.height / sc) : 46,
      scale: sc,
      opacity: (saved && typeof saved.opacity === 'number') ? saved.opacity : null,
      hidden: isHidden,
      orientable: Boolean(def.orientable),
      vertical: isVert,
    });
  }

  // Individual mobile dock buttons (reorder inside horizontal bar OR drag out to place anywhere!)
  if (state.touchEnabled && dom.mobTopCluster) {
    for (const key of hudEditDraft.dockOrder) {
      const btn = getDockButtonEl(key);
      if (!btn) continue;
      const meta = DOCK_BUTTON_LABELS[key] || { label: key, shortLabel: key };
      const saved = hudEditDraft.dockItems?.[key] || {};
      const docked = saved.docked !== false;
      const sc = docked ? 1 : (Number(saved.scale) || 1);
      const r = btn.getBoundingClientRect();
      hudEditItems.push({
        kind: 'dockItem',
        id: `dock_${key}`,
        dockKey: key,
        label: meta.label,
        shortLabel: meta.shortLabel,
        domEl: btn,
        docked,
        left: r.width > 4 ? r.left : 120,
        top: r.height > 4 ? r.top : 24,
        origW: r.width > 4 ? (r.width / sc) : 48,
        origH: r.height > 4 ? (r.height / sc) : 42,
        scale: sc,
        opacity: (typeof saved.opacity === 'number') ? saved.opacity : null,
        hidden: Boolean(saved.hidden),
        orientable: false,
        vertical: false,
      });
    }
  }

  for (const item of hudEditItems) {
    const box = document.createElement('div');
    box.className = `hud-ed-box${item.kind === 'native' ? ' native-box' : ''}${item.kind === 'dockItem' ? ' dock-item-box' : ''}${item.dynamic ? ' is-dynamic-preview' : ''}`;
    box.setAttribute('data-ed-id', item.id);
    if (item.kind === 'dockItem') box.style.zIndex = '66';

    const lbl = document.createElement('span');
    lbl.className = 'hud-ed-label';
    lbl.textContent = item.shortLabel || item.label;
    box.appendChild(lbl);

    const resizer = document.createElement('div');
    resizer.className = 'hud-ed-resize';
    resizer.title = 'Arraste para redimensionar';
    if (item.kind === 'dockItem' && item.docked) resizer.style.display = 'none';
    box.appendChild(resizer);

    item.boxEl = box;
    item.resizerEl = resizer;
    syncHudEditBoxStyle(item);

    // Drag to reposition (and for dockItem: reorder inside bar OR undock freely onto screen!)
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

        if (item.kind === 'dockItem') {
          const dockRect = dom.mobTopCluster?.getBoundingClientRect();
          const dockVert = dom.mobTopCluster?.classList.contains('hud-vertical');
          const margin = 46;
          const nearDock = dockRect && dockRect.width > 8 &&
            mev.clientX >= dockRect.left - margin && mev.clientX <= dockRect.right + margin &&
            mev.clientY >= dockRect.top - margin && mev.clientY <= dockRect.bottom + margin;

          if (nearDock) {
            if (!item.docked) {
              item.docked = true;
              item.scale = 1;
              if (item.resizerEl) item.resizerEl.style.display = 'none';
            }
            // Reorder among currently docked buttons based on pointer X (or Y if vertical)
            const order = hudEditDraft.dockOrder.filter((k) => k !== item.dockKey);
            let insertAt = order.length;
            for (let i = 0; i < order.length; i++) {
              const otherKey = order[i];
              const otherCfg = hudEditDraft.dockItems[otherKey];
              if (otherCfg && (otherCfg.docked === false || otherCfg.hidden)) continue;
              const oEl = getDockButtonEl(otherKey);
              if (!oEl) continue;
              const or = oEl.getBoundingClientRect();
              const mid = dockVert ? (or.top + or.height * 0.5) : (or.left + or.width * 0.5);
              const cur = dockVert ? mev.clientY : mev.clientX;
              if (cur < mid) {
                insertAt = i;
                break;
              }
            }
            order.splice(insertAt, 0, item.dockKey);
            hudEditDraft.dockOrder = order;
            applyHudEditItemTransform(item);
            selectHudEditItem(item);
            return;
          } else {
            // Dragged outside the dock -> smoothly undock as a free-floating customizable button!
            if (item.docked) {
              item.docked = false;
              if (item.resizerEl) item.resizerEl.style.display = '';
            }
            item.left = mev.clientX - (item.origW * item.scale) * 0.5;
            item.top = mev.clientY - (item.origH * item.scale) * 0.5;
            applyHudEditItemTransform(item);
            selectHudEditItem(item);
            return;
          }
        }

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
  renderHudEditorVisibilityList();
  const firstVisible = hudEditItems.find((i) => !i.hidden) || hudEditItems[0] || null;
  selectHudEditItem(firstVisible);
}

function enterHudEditMode() {
  if (!state.running || !dom.hudEditorOverlay) return;
  hudEditSnapshot = loadSavedHudLayout();
  hudEditDraft = JSON.parse(JSON.stringify(hudEditSnapshot));
  document.body.classList.add('hud-editing');
  dom.hudEditorOverlay.classList.remove('hidden');
  dom.hudEdVisPanel?.classList.add('hidden');
  if (dom.hudEditorToolbar) {
    dom.hudEditorToolbar.style.width = '';
    dom.hudEditorToolbar.style.left = '50%';
    dom.hudEditorToolbar.style.top = isMobileViewport() ? '52px' : '58px';
    dom.hudEditorToolbar.style.transform = 'translateX(-50%)';
    delete dom.hudEditorToolbar.dataset.dragged;
  }
  buildHudEditorHandles();
}

function exitHudEditMode(saveChanges) {
  if (!dom.hudEditorOverlay) return;
  document.body.classList.remove('hud-editing');
  dom.hudEditorOverlay.classList.add('hidden');
  dom.hudEdVisPanel?.classList.add('hidden');
  if (dom.hudEditorLayer) dom.hudEditorLayer.innerHTML = '';
  if (saveChanges && hudEditDraft) {
    saveHudLayoutStore(hudEditDraft);
    applySavedHudLayout(hudEditDraft);
  } else if (!saveChanges && hudEditSnapshot) {
    state.wasmApi?.resetHudFormLayouts?.();
    for (const def of DOM_EDITABLE_DEFS) {
      applyMobileDomEntry(def.getEl(), null, def);
    }
    applySavedHudLayout(hudEditSnapshot);
  }
  hudEditItems = [];
  hudEditSelected = null;
  if (state.touchEnabled) refreshMobileDynamicButtons();
  if (state.running) dom.canvas.focus({ preventScroll: true });
}

function wireHudEditorControls() {
  dom.hudEdScale?.addEventListener('input', () => {
    if (!hudEditSelected) return;
    if (hudEditSelected.kind === 'dockItem' && hudEditSelected.docked) return;
    const sc = Math.max(0.5, Math.min(2.2, Number(dom.hudEdScale.value) / 100));
    hudEditSelected.scale = sc;
    if (dom.hudEdScaleVal) dom.hudEdScaleVal.textContent = `${Math.round(sc * 100)}%`;
    applyHudEditItemTransform(hudEditSelected);
  });

  dom.hudEdOpacity?.addEventListener('input', () => {
    if (!hudEditSelected) return;
    const pct = Math.max(20, Math.min(100, Number(dom.hudEdOpacity.value)));
    hudEditSelected.opacity = pct;
    if (dom.hudEdOpacityVal) dom.hudEdOpacityVal.textContent = `${pct}%`;
    dom.btnHudEdOpGlobal?.classList.remove('hidden');
    applyHudEditItemTransform(hudEditSelected);
  });

  dom.btnHudEdOpGlobal?.addEventListener('click', (ev) => {
    ev.preventDefault();
    ev.stopPropagation();
    if (!hudEditSelected) return;
    hudEditSelected.opacity = null;
    applyHudEditItemTransform(hudEditSelected);
    selectHudEditItem(hudEditSelected);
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

  dom.btnHudEdDock?.addEventListener('click', (ev) => {
    ev.preventDefault();
    ev.stopPropagation();
    if (!hudEditSelected || hudEditSelected.kind !== 'dockItem') return;
    hudEditSelected.docked = !hudEditSelected.docked;
    if (!hudEditSelected.docked) {
      const vw = window.innerWidth || 880;
      const vh = window.innerHeight || 390;
      hudEditSelected.left = Math.round(vw * 0.45);
      hudEditSelected.top = Math.round(vh * 0.25);
      if (hudEditSelected.resizerEl) hudEditSelected.resizerEl.style.display = '';
    } else {
      hudEditSelected.scale = 1;
      if (hudEditSelected.resizerEl) hudEditSelected.resizerEl.style.display = 'none';
    }
    applyHudEditItemTransform(hudEditSelected);
    selectHudEditItem(hudEditSelected);
  });

  dom.btnHudEdHide?.addEventListener('click', (ev) => {
    ev.preventDefault();
    ev.stopPropagation();
    if (!hudEditSelected) return;
    hudEditSelected.hidden = !hudEditSelected.hidden;
    applyHudEditItemTransform(hudEditSelected);
    selectHudEditItem(hudEditSelected);
  });

  dom.btnHudEdResetItem?.addEventListener('click', (ev) => {
    ev.preventDefault();
    ev.stopPropagation();
    restoreHudEditItem(hudEditSelected);
  });

  dom.btnHudEdVisibility?.addEventListener('click', (ev) => {
    ev.preventDefault();
    ev.stopPropagation();
    dom.hudEdVisPanel?.classList.toggle('hidden');
    renderHudEditorVisibilityList();
  });

  dom.btnHudEdVisClose?.addEventListener('click', (ev) => {
    ev.preventDefault();
    dom.hudEdVisPanel?.classList.add('hidden');
  });

  dom.hudEdGlobalOpacity?.addEventListener('input', () => {
    const pct = Math.max(20, Math.min(100, Number(dom.hudEdGlobalOpacity.value)));
    if (state.settings) {
      state.settings.hudOpacity = pct;
      savePlayerSettings(state.settings);
    }
    document.documentElement.style.setProperty('--mob-hud-opacity', String(pct / 100));
    if (dom.hudEdGlobalOpacityVal) dom.hudEdGlobalOpacityVal.textContent = `${pct}%`;
    if (dom.setHudOpacity) dom.setHudOpacity.value = String(pct);
    if (dom.setHudOpacityVal) dom.setHudOpacityVal.textContent = `${pct}%`;
    // Live-update native C++ forms using global opacity
    for (const it of hudEditItems) {
      if (it.kind === 'native' && typeof it.opacity !== 'number') {
        applyHudEditItemTransform(it);
      }
    }
    if (hudEditSelected) selectHudEditItem(hudEditSelected);
  });

  dom.btnHudEdReset?.addEventListener('click', (ev) => {
    ev.preventDefault();
    hudEditDraft = normalizeHudLayoutStore(null);
    state.wasmApi?.resetHudFormLayouts?.();
    for (const def of DOM_EDITABLE_DEFS) {
      applyMobileDomEntry(def.getEl(), null, def);
    }
    applyDockLayout(hudEditDraft);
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
      // Only convert the centered position to absolute px; never lock width (that deformed the bar)
      tb.style.width = '';
      tb.style.left = `${rect.left}px`;
      tb.style.top = `${rect.top}px`;
      tb.style.transform = 'none';
      tb.dataset.dragged = '1';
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
        clampHudEditorToolbar();
        window.removeEventListener('pointermove', onMove);
        window.removeEventListener('pointerup', onUp);
        window.removeEventListener('pointercancel', onUp);
      };
      window.addEventListener('pointermove', onMove, { passive: false });
      window.addEventListener('pointerup', onUp);
      window.addEventListener('pointercancel', onUp);
    });
    window.addEventListener('resize', () => clampHudEditorToolbar());
  }
}

// Keep the floating editor toolbar fully on-screen (after drag, selection changes or resize)
function clampHudEditorToolbar() {
  const tb = dom.hudEditorToolbar;
  if (!tb || tb.dataset.dragged !== '1') return;
  const vw = window.innerWidth || 1280;
  const vh = window.innerHeight || 720;
  const w = tb.offsetWidth;
  const h = tb.offsetHeight;
  const l = parseFloat(tb.style.left) || 0;
  const t = parseFloat(tb.style.top) || 0;
  tb.style.left = `${Math.max(4, Math.min(vw - w - 4, l))}px`;
  tb.style.top = `${Math.max(4, Math.min(vh - h - 4, t))}px`;
}

// ============================================================================
// Independent Non-Blocking Floating Pirate-RPG Windows (Bolsa, Status, Skills, Quests)
// - Each button opens its own dedicated window
// - Play, move (WASD / Joystick / Click-to-Walk) and cast while windows are open!
// - Full Drag & Drop in Bolsa (Slots, Equipment, 3D Paper-Doll, Temporary Bag, Fastbar)
// ============================================================================
const openRpgWindows = new Set(); // subset of 'bag' | 'status' | 'skills' | 'quests'
const openRpgOrder = [];          // z-index stacking order (most recent last)
let rpgZTop = 46;
let mobRpgSkillFilter = 'all';
let mobRpgBagFilter = 'all';
let mobRpgSocialTab = 'party';    // 'party' | 'friends' | 'blocked'
let mobRpgGuildTab = 'members';   // 'members' | 'recruits'
let mobRpgGuildLeaveArmed = false;
let bagStorageTab = 'main';       // 'main' | 'temp'
let mobRpgSelectedBagKey = null;  // 'bag:<slot>' | 'eq:<link>' | 'temp:<slot>'
let mobRpgThrowArmedSlot = -1;
let mobRpgAbandonArmedId = -1;
let mobRpgRefreshTimer = 0;
let bagCharPreviewTimer = 0;
let bagCharYaw = 172;
let bagDragActive = null; // { kind: 'bag'|'eq'|'temp', slot/link, item, startX, startY, dragging, iconUrl }

function getRpgWinEl(winName) {
  if (winName === 'bag') return dom.winBag;
  if (winName === 'status') return dom.winStatus;
  if (winName === 'skills') return dom.winSkills;
  if (winName === 'quests') return dom.winQuests;
  if (winName === 'friends') return dom.winSocial;
  if (winName === 'guild') return dom.winGuild;
  if (winName === 'npctalk') return dom.winNpcTalk;
  if (winName === 'npcshop') return dom.winNpcShop;
  if (winName === 'bank') return dom.winBank;
  if (winName === 'trade') return dom.winTrade;
  if (winName === 'booth') return dom.winBooth;
  return null;
}

function hasOpenRpgWindow() {
  return openRpgWindows.size > 0;
}

function bringRpgWindowToFront(winName) {
  const el = getRpgWinEl(winName);
  if (!el) return;
  rpgZTop += 1;
  el.style.zIndex = String(rpgZTop);
  const idx = openRpgOrder.indexOf(winName);
  if (idx >= 0) openRpgOrder.splice(idx, 1);
  openRpgOrder.push(winName);
}

function ensureRpgRefreshLoops() {
  if (openRpgWindows.size > 0 && !mobRpgRefreshTimer) {
    mobRpgRefreshTimer = window.setInterval(() => {
      if (!state.running || openRpgWindows.size === 0) return;
      if (openRpgWindows.has('bag') && !bagDragActive) renderRpgBag();
      if (openRpgWindows.has('status')) renderRpgStatus();
      if (openRpgWindows.has('skills')) renderRpgSkills();
      if (openRpgWindows.has('quests')) renderRpgQuests();
      if (openRpgWindows.has('friends')) renderRpgSocial();
      if (openRpgWindows.has('guild')) renderRpgGuild();
    }, 950);
  } else if (openRpgWindows.size === 0 && mobRpgRefreshTimer) {
    window.clearInterval(mobRpgRefreshTimer);
    mobRpgRefreshTimer = 0;
  }

  if (openRpgWindows.has('bag') && !bagCharPreviewTimer) {
    renderBagCharPreview(true);
    bagCharPreviewTimer = window.setInterval(() => {
      if (state.running && openRpgWindows.has('bag')) {
        renderBagCharPreview(false);
      }
    }, 110);
  } else if (!openRpgWindows.has('bag') && bagCharPreviewTimer) {
    window.clearInterval(bagCharPreviewTimer);
    bagCharPreviewTimer = 0;
  }
}

function openRpgWindow(winName) {
  const el = getRpgWinEl(winName);
  if (!el || !state.running) return;
  // On compact mobile screens, keep 1 floating RPG window open at a time so joystick + combat pad stay completely unobstructed!
  if (isMobileViewport()) {
    for (const other of Array.from(openRpgWindows)) {
      if (other !== winName) closeRpgWindow(other);
    }
  }
  openRpgWindows.add(winName);
  el.classList.remove('hidden');
  applyModernMenuSize(winName);
  bringRpgWindowToFront(winName);
  mobRpgAbandonArmedId = -1;
  mobRpgThrowArmedSlot = -1;
  if (winName === 'quests') {
    const q = state.wasmApi?.getQuestsState?.();
    if (q && q.quests?.length > 0 && (!q.detail || q.selectedId === 65535)) {
      state.wasmApi?.selectQuest?.(q.quests[0].id);
    }
  }
  if (winName === 'bag') {
    renderRpgBag();
    renderBagCharPreview(true);
  } else if (winName === 'status') {
    renderRpgStatus();
  } else if (winName === 'skills') {
    renderRpgSkills();
  } else if (winName === 'quests') {
    renderRpgQuests();
  } else if (winName === 'friends') {
    renderRpgSocial();
  } else if (winName === 'guild') {
    mobRpgGuildLeaveArmed = false;
    renderRpgGuild();
  }
  ensureRpgRefreshLoops();
  syncActiveWindowHighlights();
}

function closeRpgWindow(winName) {
  const el = getRpgWinEl(winName);
  openRpgWindows.delete(winName);
  const idx = openRpgOrder.indexOf(winName);
  if (idx >= 0) openRpgOrder.splice(idx, 1);
  if (el) el.classList.add('hidden');
  if (winName === 'bag') {
    mobRpgThrowArmedSlot = -1;
    cancelBagDrag();
  }
  if (winName === 'quests') mobRpgAbandonArmedId = -1;
  if (winName === 'npctalk') {
    state.wasmApi?.npcDialogClose?.();
    lastNpcDialogSeq = Number(state.wasmApi?.getNpcDialogSeq?.() || lastNpcDialogSeq);
  }
  if (winName === 'npcshop') state.wasmApi?.npcShopClose?.();
  if (winName === 'bank') state.wasmApi?.bankClose?.();
  if (winName === 'trade') state.wasmApi?.tradeAction?.('cancel');
  if (winName === 'booth') state.wasmApi?.boothAction?.('close');
  ensureRpgRefreshLoops();
  syncActiveWindowHighlights();
}

function toggleRpgWindow(winName) {
  if (openRpgWindows.has(winName)) closeRpgWindow(winName);
  else openRpgWindow(winName);
}

function closeTopRpgWindow() {
  if (openRpgOrder.length === 0) return;
  closeRpgWindow(openRpgOrder[openRpgOrder.length - 1]);
}

function closeAllRpgWindows() {
  for (const w of Array.from(openRpgWindows)) {
    closeRpgWindow(w);
  }
}

// Backwards-compatible aliases
function openMobRpgModal(tab = 'status') { openRpgWindow(tab); }
function closeMobRpgModal() { closeAllRpgWindows(); }

function renderBagCharPreview(forceRefresh = false) {
  const canvas = dom.bagCharCanvas;
  if (!canvas || !state.wasmApi?.renderCharPreviewRgba) return;
  const rgba = state.wasmApi.renderCharPreviewRgba(Math.round(bagCharYaw), forceRefresh ? 1 : 0);
  if (!rgba) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const imgData = new ImageData(new Uint8ClampedArray(rgba), 240, 360);
  ctx.putImageData(imgData, 0, 0);
}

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

function findFirstAvailableItemSlot(isConsumable) {
  const labels = state.wasmApi?.getHotbarLabels?.() || [];
  const order = isConsumable ? [4, 5, 6, 7, 8, 9, 10, 11, 0, 1, 2, 3] : [6, 7, 8, 9, 10, 11, 4, 5, 0, 1, 2, 3];
  for (const idx of order) {
    if (!labels[idx] || !labels[idx].filled) return idx;
  }
  return isConsumable ? 4 : 6;
}

function clearBagDropHighlights() {
  document.querySelectorAll('.drop-hover').forEach((el) => el.classList.remove('drop-hover'));
  document.querySelectorAll('.dragging-src').forEach((el) => el.classList.remove('dragging-src'));
}

function cancelBagDrag() {
  bagDragActive = null;
  clearBagDropHighlights();
  if (dom.bagDragGhost) {
    dom.bagDragGhost.classList.add('hidden');
    dom.bagDragGhost.classList.remove('drop-outside');
    dom.bagDragGhost.innerHTML = '';
  }
}

function startBagItemPointerDrag(ev, payload, srcEl) {
  if (ev.button !== undefined && ev.button !== 0 && ev.pointerType === 'mouse') return;
  bagDragActive = {
    ...payload,
    pointerId: ev.pointerId,
    startX: ev.clientX,
    startY: ev.clientY,
    dragging: false,
    srcEl,
  };
}

function handleBagDragMove(ev) {
  if (!bagDragActive || ev.pointerId !== bagDragActive.pointerId) return;
  const dist = Math.hypot(ev.clientX - bagDragActive.startX, ev.clientY - bagDragActive.startY);
  if (!bagDragActive.dragging) {
    if (dist < 8) return;
    bagDragActive.dragging = true;
    bagDragActive.srcEl?.classList.add('dragging-src');
    if (dom.bagDragGhost) {
      dom.bagDragGhost.innerHTML = `<img alt="" id="bag-ghost-img" />${bagDragActive.qty > 1 ? `<span class="rpg-slot-qty">×${bagDragActive.qty}</span>` : ''}`;
      const gImg = dom.bagDragGhost.querySelector('#bag-ghost-img');
      if (gImg && bagDragActive.icon) {
        requestGameIconUrl(bagDragActive.icon, (url) => { if (url) gImg.src = url; });
      }
      dom.bagDragGhost.classList.remove('hidden');
    }
  }
  if (dom.bagDragGhost) {
    dom.bagDragGhost.style.left = `${ev.clientX}px`;
    dom.bagDragGhost.style.top = `${ev.clientY}px`;
  }
  clearBagDropHighlights();
  bagDragActive.srcEl?.classList.add('dragging-src');

  const hit = document.elementFromPoint(ev.clientX, ev.clientY);
  const bagCell = hit?.closest?.('[data-bag-drop-slot]');
  const eqCell = hit?.closest?.('[data-eq-drop-link]');
  const charVp = hit?.closest?.('#bag-char-viewport');
  const fastBtn = hit?.closest?.('[data-fast-slot]');
  const insideBag = Boolean(hit?.closest?.('#win-bag'));

  if (bagCell) bagCell.classList.add('drop-hover');
  else if (eqCell && bagDragActive.kind === 'bag') eqCell.classList.add('drop-hover');
  else if (charVp && bagDragActive.kind === 'bag') charVp.classList.add('drop-hover');
  else if (fastBtn && bagDragActive.kind === 'bag') fastBtn.classList.add('drop-hover');

  if (dom.bagDragGhost) {
    dom.bagDragGhost.classList.toggle('drop-outside', bagDragActive.kind === 'bag' && !insideBag && !fastBtn);
  }
}

function handleBagDragEnd(ev) {
  if (!bagDragActive || ev.pointerId !== bagDragActive.pointerId) return;
  const drag = bagDragActive;
  const wasDragging = drag.dragging;
  cancelBagDrag();
  if (!wasDragging) return;

  const hit = document.elementFromPoint(ev.clientX, ev.clientY);
  const bagCell = hit?.closest?.('[data-bag-drop-slot]');
  const eqCell = hit?.closest?.('[data-eq-drop-link]');
  const charVp = hit?.closest?.('#bag-char-viewport');
  const fastBtn = hit?.closest?.('[data-fast-slot]');
  const insideBag = Boolean(hit?.closest?.('#win-bag'));

  if (drag.kind === 'bag') {
    if (bagCell) {
      const toSlot = Number(bagCell.getAttribute('data-bag-drop-slot'));
      if (Number.isFinite(toSlot) && toSlot !== drag.slot) {
        state.wasmApi?.swapBagItems?.(drag.slot, toSlot);
        mobRpgSelectedBagKey = `bag:${toSlot}`;
        window.setTimeout(renderRpgBag, 200);
      }
    } else if (eqCell || charVp) {
      state.wasmApi?.useBagItem?.(drag.slot);
      window.setTimeout(() => {
        renderRpgBag();
        renderBagCharPreview(true);
      }, 240);
    } else if (fastBtn) {
      const fSlot = Number(fastBtn.getAttribute('data-fast-slot'));
      if (Number.isFinite(fSlot)) {
        state.wasmApi?.assignFastSlot?.(fSlot, 1 /* defItemShortCutType */, drag.slot);
        window.setTimeout(refreshMobileSkillWheel, 150);
      }
    } else if (!insideBag && drag.canThrow) {
      // Dropped outside onto world -> arm confirmation in action bar (safe against accidental drops!)
      mobRpgSelectedBagKey = `bag:${drag.slot}`;
      mobRpgThrowArmedSlot = drag.slot;
      renderRpgBag();
    }
  } else if (drag.kind === 'eq') {
    if (bagCell) {
      const toSlot = Number(bagCell.getAttribute('data-bag-drop-slot'));
      state.wasmApi?.unequipSlotTo?.(drag.link, Number.isFinite(toSlot) ? toSlot : -1);
      window.setTimeout(() => {
        renderRpgBag();
        renderBagCharPreview(true);
      }, 240);
    }
  } else if (drag.kind === 'temp') {
    if (bagCell) {
      const toSlot = Number(bagCell.getAttribute('data-bag-drop-slot'));
      state.wasmApi?.popTempBagItem?.(drag.slot, Number.isFinite(toSlot) ? toSlot : -1, drag.qty || 1);
      window.setTimeout(renderRpgBag, 240);
    }
  }
}

let lastBagTapKey = '';
let lastBagTapMs = 0;

function renderRpgBag() {
  if (!dom.rpgEquipLeft || !dom.rpgEquipRight || !dom.rpgBagGrid || !dom.rpgTempGrid || !dom.rpgBagDetail) return;
  const data = state.wasmApi?.getBagState?.();
  if (!data || !data.ok) {
    dom.rpgBagGrid.innerHTML = '<div class="rpg-empty" style="grid-column:1/-1">Entre no mundo para abrir sua bolsa.</div>';
    return;
  }

  if (dom.rpgBagGold) dom.rpgBagGold.innerHTML = `${hudIco('coins', 12)} ${Number(data.gold || 0).toLocaleString('pt-BR')} G`;
  if (dom.rpgBagImp) dom.rpgBagImp.innerHTML = `${hudIco('gem', 12)} ${Number(data.imp || 0).toLocaleString('pt-BR')}`;
  if (dom.rpgBagLockBadge) dom.rpgBagLockBadge.classList.toggle('hidden', !data.locked);

  if (dom.bagCharName) dom.bagCharName.textContent = data.charName || 'Pirata';
  if (dom.bagCharMeta) dom.bagCharMeta.textContent = `Nv.${data.charLevel || 1}${data.charJob ? ` · ${data.charJob}` : ''}`;
  if (dom.bagStatAtk) dom.bagStatAtk.textContent = `${data.minAtk || 0}-${data.maxAtk || 0}`;
  if (dom.bagStatDef) dom.bagStatDef.textContent = `${data.def || 0}`;
  if (dom.bagStatHit) dom.bagStatHit.textContent = `${data.hit || 0}`;
  if (dom.bagStatFlee) dom.bagStatFlee.textContent = `${data.flee || 0}`;

  const capacity = Math.max(24, Number(data.capacity || 48));
  const allItems = data.items || [];
  const tempItems = data.tempBag || [];
  const tempCap = Math.max(0, Number(data.tempCapacity || 24));
  if (dom.rpgBagCap) dom.rpgBagCap.textContent = `${allItems.length}/${capacity}`;
  if (dom.rpgTempCap) dom.rpgTempCap.textContent = `${tempItems.length}`;

  // Split 14 equipment slots cleanly into Left 7 & Right 7 around the 3D character!
  const equips = data.equips || [];
  const leftEquips = equips.slice(0, 7);
  const rightEquips = equips.slice(7, 14);
  const renderEqCol = (container, list) => {
    container.innerHTML = '';
    for (const eq of list) {
      const key = `eq:${eq.link}`;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `bag-eq-slot ${eq.filled ? 'filled' : 'empty'}${mobRpgSelectedBagKey === key ? ' selected' : ''}`;
      btn.setAttribute('data-eq-drop-link', String(eq.link));
      btn.title = eq.filled ? `${eq.label}: ${eq.name} (arraste para a mochila ou duplo clique p/ desequipar)` : `${eq.label} (vazio — solte um equipamento aqui)`;
      if (eq.filled) {
        btn.innerHTML = `
          <img alt="" />
          ${eq.forge > 0 ? `<span class="rpg-slot-forge">+${eq.forge}</span>` : ''}
        `;
        const img = btn.querySelector('img');
        if (img && eq.icon) {
          requestGameIconUrl(eq.icon, (url) => { if (url) img.src = url; });
        }
        btn.addEventListener('pointerdown', (ev) => {
          startBagItemPointerDrag(ev, { kind: 'eq', link: eq.link, icon: eq.icon, qty: 1 }, btn);
        });
        btn.addEventListener('click', (ev) => {
          ev.preventDefault();
          const now = performance.now();
          if (lastBagTapKey === key && now - lastBagTapMs < 340) {
            lastBagTapKey = '';
            state.wasmApi?.unequipSlot?.(eq.link);
            window.setTimeout(() => { renderRpgBag(); renderBagCharPreview(true); }, 220);
            return;
          }
          lastBagTapKey = key;
          lastBagTapMs = now;
          mobRpgSelectedBagKey = key;
          mobRpgThrowArmedSlot = -1;
          renderRpgBag();
        });
      } else {
        btn.innerHTML = `<span class="eq-ghost-lbl">${escapeHtml(eq.label)}</span>`;
      }
      container.appendChild(btn);
    }
  };
  renderEqCol(dom.rpgEquipLeft, leftEquips);
  renderEqCol(dom.rpgEquipRight, rightEquips);

  // Toggle Main Backpack vs Temporary Bag grids
  const isTempTab = bagStorageTab === 'temp';
  dom.rpgBagGrid.classList.toggle('hidden', isTempTab);
  dom.rpgTempGrid.classList.toggle('hidden', !isTempTab);
  document.getElementById('rpg-bag-filters')?.classList.toggle('hidden', isTempTab);

  // Render Main Backpack Grid:
  // In 'all' mode, render TRUE slot-indexed grid (0..capacity-1) so players can drag items into ANY empty or occupied slot!
  const itemBySlot = new Map();
  for (const it of allItems) itemBySlot.set(it.slot, it);

  dom.rpgBagGrid.innerHTML = '';
  if (mobRpgBagFilter === 'all') {
    for (let s = 0; s < capacity; s++) {
      const it = itemBySlot.get(s) || null;
      const cell = document.createElement('button');
      cell.type = 'button';
      cell.setAttribute('data-bag-drop-slot', String(s));
      if (it) {
        const key = `bag:${it.slot}`;
        cell.className = `bag-slot-cell filled${mobRpgSelectedBagKey === key ? ' selected' : ''}`;
        cell.title = `${it.name}${it.qty > 1 ? ` ×${it.qty}` : ''} — Arraste p/ mover ou equipar · Duplo clique p/ usar`;
        cell.innerHTML = `
          <img alt="" />
          ${it.forge > 0 ? `<span class="rpg-slot-forge">+${it.forge}</span>` : ''}
          ${it.locked ? `<span class="rpg-slot-lock">${hudIco('lock', 10)}</span>` : ''}
          ${it.qty > 1 ? `<span class="rpg-slot-qty">${it.qty}</span>` : ''}
        `;
        const img = cell.querySelector('img');
        if (img && it.icon) {
          requestGameIconUrl(it.icon, (url) => { if (url) img.src = url; });
        }
        cell.addEventListener('pointerdown', (ev) => {
          startBagItemPointerDrag(ev, { kind: 'bag', slot: it.slot, icon: it.icon, qty: it.qty, canThrow: it.canThrow }, cell);
        });
        cell.addEventListener('click', (ev) => {
          ev.preventDefault();
          const now = performance.now();
          if (lastBagTapKey === key && now - lastBagTapMs < 340) {
            lastBagTapKey = '';
            if (it.canUse) {
              state.wasmApi?.useBagItem?.(it.slot);
              window.setTimeout(() => { renderRpgBag(); renderBagCharPreview(true); refreshMobileSkillWheel(); }, 220);
            }
            return;
          }
          lastBagTapKey = key;
          lastBagTapMs = now;
          mobRpgSelectedBagKey = key;
          mobRpgThrowArmedSlot = -1;
          renderRpgBag();
        });
      } else {
        cell.className = 'bag-slot-cell empty';
        cell.title = `Slot ${s + 1} (vazio — solte um item aqui)`;
      }
      dom.rpgBagGrid.appendChild(cell);
    }
  } else {
    const filteredItems = allItems.filter((it) => {
      if (mobRpgBagFilter === 'equip') return it.cat === 'equip';
      if (mobRpgBagFilter === 'consumable') return it.cat === 'consumable';
      return it.cat !== 'equip' && it.cat !== 'consumable';
    });
    if (filteredItems.length === 0) {
      dom.rpgBagGrid.innerHTML = '<div class="rpg-empty" style="grid-column:1/-1;padding:18px 8px">Nenhum item nesta categoria.</div>';
    } else {
      for (const it of filteredItems) {
        const key = `bag:${it.slot}`;
        const cell = document.createElement('button');
        cell.type = 'button';
        cell.setAttribute('data-bag-drop-slot', String(it.slot));
        cell.className = `bag-slot-cell filled${mobRpgSelectedBagKey === key ? ' selected' : ''}`;
        cell.title = `${it.name}${it.qty > 1 ? ` ×${it.qty}` : ''}`;
        cell.innerHTML = `
          <img alt="" />
          ${it.forge > 0 ? `<span class="rpg-slot-forge">+${it.forge}</span>` : ''}
          ${it.locked ? `<span class="rpg-slot-lock">${hudIco('lock', 10)}</span>` : ''}
          ${it.qty > 1 ? `<span class="rpg-slot-qty">${it.qty}</span>` : ''}
        `;
        const img = cell.querySelector('img');
        if (img && it.icon) requestGameIconUrl(it.icon, (url) => { if (url) img.src = url; });
        cell.addEventListener('pointerdown', (ev) => {
          startBagItemPointerDrag(ev, { kind: 'bag', slot: it.slot, icon: it.icon, qty: it.qty, canThrow: it.canThrow }, cell);
        });
        cell.addEventListener('click', (ev) => {
          ev.preventDefault();
          const now = performance.now();
          if (lastBagTapKey === key && now - lastBagTapMs < 340) {
            lastBagTapKey = '';
            if (it.canUse) {
              state.wasmApi?.useBagItem?.(it.slot);
              window.setTimeout(() => { renderRpgBag(); renderBagCharPreview(true); refreshMobileSkillWheel(); }, 220);
            }
            return;
          }
          lastBagTapKey = key;
          lastBagTapMs = now;
          mobRpgSelectedBagKey = key;
          mobRpgThrowArmedSlot = -1;
          renderRpgBag();
        });
        dom.rpgBagGrid.appendChild(cell);
      }
    }
  }

  // Render Temporary Bag Grid (Bolsa Temporária)
  dom.rpgTempGrid.innerHTML = '';
  const tempBySlot = new Map();
  for (const ti of tempItems) tempBySlot.set(ti.slot, ti);
  const tSlots = Math.max(tempCap, 24);
  for (let s = 0; s < tSlots; s++) {
    const ti = tempBySlot.get(s) || null;
    const cell = document.createElement('button');
    cell.type = 'button';
    if (ti) {
      const key = `temp:${ti.slot}`;
      cell.className = `bag-slot-cell filled${mobRpgSelectedBagKey === key ? ' selected' : ''}`;
      cell.title = `${ti.name} (Bolsa Temporária — duplo clique p/ mover para a mochila)`;
      cell.innerHTML = `
        <img alt="" />
        ${ti.forge > 0 ? `<span class="rpg-slot-forge">+${ti.forge}</span>` : ''}
        ${ti.qty > 1 ? `<span class="rpg-slot-qty">${ti.qty}</span>` : ''}
      `;
      const img = cell.querySelector('img');
      if (img && ti.icon) requestGameIconUrl(ti.icon, (url) => { if (url) img.src = url; });
      cell.addEventListener('pointerdown', (ev) => {
        startBagItemPointerDrag(ev, { kind: 'temp', slot: ti.slot, icon: ti.icon, qty: ti.qty }, cell);
      });
      cell.addEventListener('click', (ev) => {
        ev.preventDefault();
        const now = performance.now();
        if (lastBagTapKey === key && now - lastBagTapMs < 340) {
          lastBagTapKey = '';
          state.wasmApi?.popTempBagItem?.(ti.slot, -1, ti.qty || 1);
          window.setTimeout(renderRpgBag, 240);
          return;
        }
        lastBagTapKey = key;
        lastBagTapMs = now;
        mobRpgSelectedBagKey = key;
        renderRpgBag();
      });
    } else {
      cell.className = 'bag-slot-cell empty';
      cell.disabled = true;
    }
    dom.rpgTempGrid.appendChild(cell);
  }

  // Resolve selected item for compact bottom action/tooltip strip
  let selObj = null;
  let selKind = null;
  if (mobRpgSelectedBagKey?.startsWith('eq:')) {
    const link = Number(mobRpgSelectedBagKey.slice(3));
    const found = equips.find((e) => e.link === link && e.filled);
    if (found) { selObj = found; selKind = 'eq'; }
  } else if (mobRpgSelectedBagKey?.startsWith('bag:')) {
    const slot = Number(mobRpgSelectedBagKey.slice(4));
    const found = allItems.find((i) => i.slot === slot);
    if (found) { selObj = found; selKind = 'bag'; }
  } else if (mobRpgSelectedBagKey?.startsWith('temp:')) {
    const slot = Number(mobRpgSelectedBagKey.slice(5));
    const found = tempItems.find((i) => i.slot === slot);
    if (found) { selObj = found; selKind = 'temp'; }
  }

  if (!selObj) {
    dom.rpgBagDetail.innerHTML = '<div class="rpg-empty-inline">Arraste itens para organizar ou equipar · Duplo toque/clique para usar</div>';
    return;
  }

  const subText = selObj.stats || cleanGameRichText(selObj.desc || '') || (selObj.price > 0 ? `Valor: ${Number(selObj.price).toLocaleString('pt-BR')} G` : '');
  const armedDrop = selKind === 'bag' && mobRpgThrowArmedSlot === selObj.slot;
  dom.rpgBagDetail.innerHTML = `
    <div class="bag-ab-info">
      <div class="bag-ab-ico"><img alt="" id="rpg-det-img" /></div>
      <div class="bag-ab-text">
        <div class="bag-ab-name">${escapeHtml(selObj.name)}${selObj.forge > 0 ? ` +${selObj.forge}` : ''}${selObj.qty > 1 ? ` ×${selObj.qty}` : ''}</div>
        <div class="bag-ab-sub" title="${escapeHtml(subText)}">${escapeHtml(subText || (selKind === 'temp' ? 'Bolsa Temporária' : 'Item'))}</div>
      </div>
    </div>
    <div class="bag-ab-btns">
      ${selKind === 'eq' ? `
        <button id="btn-bag-unequip" class="bag-ab-btn gold" type="button">${hudIco('undo', 12)} Desequipar</button>
      ` : selKind === 'temp' ? `
        <button id="btn-temp-pop" class="bag-ab-btn primary" type="button">${hudIco('download', 12)} p/ Mochila</button>
      ` : `
        ${selObj.canUse ? `<button id="btn-bag-use" class="bag-ab-btn primary" type="button">${selObj.isEquip ? 'Equipar' : 'Usar'}</button>` : ''}
        <button id="btn-bag-hotbar" class="bag-ab-btn gold" type="button">${hudIco('zap', 12)} Atalho</button>
        ${selObj.canThrow ? `<button id="btn-bag-drop" class="bag-ab-btn danger${armedDrop ? ' confirm' : ''}" type="button">${armedDrop ? 'Confirmar?' : hudIco('trash', 12)}</button>` : ''}
      `}
    </div>
  `;

  const detImg = dom.rpgBagDetail.querySelector('#rpg-det-img');
  if (detImg && selObj.icon) requestGameIconUrl(selObj.icon, (url) => { if (url) detImg.src = url; });

  dom.rpgBagDetail.querySelector('#btn-bag-unequip')?.addEventListener('click', (ev) => {
    ev.preventDefault();
    state.wasmApi?.unequipSlot?.(selObj.link);
    window.setTimeout(() => { renderRpgBag(); renderBagCharPreview(true); }, 220);
  });
  dom.rpgBagDetail.querySelector('#btn-temp-pop')?.addEventListener('click', (ev) => {
    ev.preventDefault();
    state.wasmApi?.popTempBagItem?.(selObj.slot, -1, selObj.qty || 1);
    mobRpgSelectedBagKey = null;
    window.setTimeout(renderRpgBag, 240);
  });
  dom.rpgBagDetail.querySelector('#btn-bag-use')?.addEventListener('click', (ev) => {
    ev.preventDefault();
    state.wasmApi?.useBagItem?.(selObj.slot);
    window.setTimeout(() => { renderRpgBag(); renderBagCharPreview(true); refreshMobileSkillWheel(); }, 220);
  });
  dom.rpgBagDetail.querySelector('#btn-bag-hotbar')?.addEventListener('click', (ev) => {
    ev.preventDefault();
    const targetSlot = findFirstAvailableItemSlot(selObj.cat === 'consumable');
    state.wasmApi?.assignFastSlot?.(targetSlot, 1 /* defItemShortCutType */, selObj.slot);
    window.setTimeout(refreshMobileSkillWheel, 140);
  });
  dom.rpgBagDetail.querySelector('#btn-bag-drop')?.addEventListener('click', (ev) => {
    ev.preventDefault();
    if (mobRpgThrowArmedSlot !== selObj.slot) {
      mobRpgThrowArmedSlot = selObj.slot;
      renderRpgBag();
      return;
    }
    mobRpgThrowArmedSlot = -1;
    state.wasmApi?.throwBagItem?.(selObj.slot, selObj.qty || 1);
    mobRpgSelectedBagKey = null;
    window.setTimeout(renderRpgBag, 260);
  });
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
    { key: 'str', code: 'FOR', label: 'Força', val: st.str },
    { key: 'agi', code: 'AGI', label: 'Agilidade', val: st.agi },
    { key: 'dex', code: 'ACC', label: 'Precisão', val: st.dex },
    { key: 'con', code: 'CON', label: 'Constituição', val: st.con },
    { key: 'sta', code: 'ESP', label: 'Espírito', val: st.sta },
  ];

  // Compact Zero-Scroll Obsidian & Antique-Brass Character Status Layout (PC & Mobile!)
  dom.rpgPaneStatus.innerHTML = `
    <div class="rpg-st-sheet">
      <div class="rpg-st-top">
        <div class="rpg-st-id">
          <div class="rpg-st-name-line">
            <strong class="rpg-st-name">${escapeHtml(st.name || 'Pirata')}</strong>
            <span class="rpg-tag">${escapeHtml(st.job || 'Novato')}</span>
            ${st.guild ? `<span class="rpg-tag">${hudIco('anchor', 10)} ${escapeHtml(st.guild)}</span>` : ''}
          </div>
          <div class="rpg-st-econ">
            <span>${hudIco('coins', 11)} <b>${Number(st.gold || 0).toLocaleString('pt-BR')} G</b></span>
            <span>Fama: <b>${st.fame}</b></span>
            <span>Skills: <b>${st.tp} TP</b></span>
          </div>
        </div>
        <div class="rpg-st-lv">
          <small>LV.</small>
          <strong>${String(st.lv).padStart(2, '0')}</strong>
        </div>
      </div>

      <div class="rpg-st-vitals">
        <div class="rpg-st-vpair">
          <div class="rpg-st-track hp">
            <div class="rpg-st-fill hp" style="width:${hpPct}%"></div>
            <span class="rpg-st-vtxt">HP ${st.hp} / ${st.maxHp}</span>
          </div>
          <div class="rpg-st-track sp">
            <div class="rpg-st-fill sp" style="width:${spPct}%"></div>
            <span class="rpg-st-vtxt">SP ${st.sp} / ${st.maxSp}</span>
          </div>
        </div>
        <div class="rpg-st-xp">
          <span>EXP</span>
          <div class="rpg-st-track xp"><div class="rpg-st-fill xp" style="width:${expPct}%"></div></div>
          <b>${expPct}%</b>
        </div>
      </div>

      <div class="rpg-st-cols">
        <div class="rpg-st-col">
          <div class="rpg-st-cap">
            <span>Atributos Base</span>
            <span class="rpg-ap-badge${st.ap <= 0 ? ' zero' : ''}">AP: ${st.ap}</span>
          </div>
          <div class="rpg-st-base-list">
            ${attrs.map((a) => `
              <div class="rpg-st-attr">
                <div class="rpg-st-attr-l"><strong>${a.code}</strong><span>${a.label}</span></div>
                <div class="rpg-st-attr-r">
                  <b>${a.val}</b>
                  <button class="rpg-plus-btn" type="button" data-add-attr="${a.key}" ${st.ap <= 0 ? 'disabled' : ''}>+</button>
                </div>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="rpg-st-col">
          <div class="rpg-st-cap"><span>Combate &amp; Defesa</span></div>
          <div class="rpg-st-combat-grid">
            <div class="rpg-st-kv"><small>Ataque</small><strong>${st.minAtk}–${st.maxAtk}</strong></div>
            <div class="rpg-st-kv"><small>Defesa</small><strong>${st.def}</strong></div>
            <div class="rpg-st-kv"><small>Res. Física</small><strong>${st.pdef}</strong></div>
            <div class="rpg-st-kv"><small>Precisão</small><strong>${st.hit}</strong></div>
            <div class="rpg-st-kv"><small>Esquiva</small><strong>${st.flee}</strong></div>
            <div class="rpg-st-kv"><small>Vel. Ataque</small><strong>${st.aspd}</strong></div>
            <div class="rpg-st-kv"><small>Vel. Mov.</small><strong>${st.mspd}</strong></div>
            <div class="rpg-st-kv"><small>Crítico</small><strong>${st.crt}</strong></div>
          </div>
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
        ${!sk.passive && sk.lv > 0 ? `<button class="rpg-act-btn equip" type="button" data-sk-equip="${sk.id}" data-sk-type="${sk.scType}">${slotText ? `${hudIco('zap', 11)} Trocar (${slotText})` : `${hudIco('zap', 11)} Equipar`}</button>` : ''}
        ${!sk.passive && sk.lv > 0 ? `<button class="rpg-act-btn" type="button" data-sk-use="${sk.id}">${hudIco('play', 11)} Usar</button>` : ''}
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
      if (isMobileTouchDevice()) closeRpgWindow('skills');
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
  const stateLabels = { pending: 'Em andamento', complete: `${hudIco('check', 11)} Completa`, failed: `${hudIco('x', 11)} Falhou` };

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
      <div>${coords.map((c) => `<button class="rpg-coord-btn" type="button" data-q-coord="${escapeHtml(c.navArg)}">${hudIco('compass', 12)} Ir até ${escapeHtml(c.label)}</button>`).join('')}</div>
    ` : ''}
    ${(det.needs && det.needs.length > 0) ? `
      <div class="rpg-qd-section-label">Objetivos</div>
      ${det.needs.map((nd) => {
        const hasCount = nd.kind === 'item' || nd.kind === 'kill';
        const done = hasCount && nd.cur >= nd.max && nd.max > 0;
        const prefix = nd.kind === 'kill' ? `${hudIco('swords', 11)} ` : nd.kind === 'item' ? `${hudIco('bag', 11)} ` : '• ';
        return `
          <div class="rpg-need-row">
            <span>${prefix}${escapeHtml(cleanGameRichText(nd.text))}</span>
            ${hasCount ? `<span class="rpg-need-count${done ? ' done' : ''}">${nd.cur} / ${nd.max}${done ? ` ${hudIco('check', 11)}` : ''}</span>` : ''}
          </div>
        `;
      }).join('')}
    ` : ''}
    ${(det.prizes && det.prizes.length > 0) ? `
      <div class="rpg-qd-section-label">Recompensas</div>
      <div class="rpg-prizes-wrap">
        ${det.prizes.map((pr, idx) => `
          <span class="rpg-prize-chip">
            ${pr.icon ? `<img alt="" data-pr-ico="${idx}" />` : (pr.kind === 'gold' ? hudIco('coins', 13) : hudIco('gift', 13))}
            <span>${escapeHtml(pr.name)}${pr.qty > 0 ? ` ×${pr.qty}` : ''}</span>
          </span>
        `).join('')}
      </div>
    ` : ''}
    <div class="rpg-qd-footer">
      <button id="btn-rpg-abandon" class="rpg-danger-btn${armed ? ' confirm' : ''}" type="button">
        ${armed ? 'Confirmar Abandono?' : `${hudIco('trash', 12)} Abandonar Missão`}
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
        if (isMobileTouchDevice()) closeRpgWindow('quests');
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

let hudToastTimer = 0;
function showToast(msg) {
  if (!msg) return;
  let el = document.getElementById('hud-action-toast');
  if (!el) {
    el = document.createElement('div');
    el.id = 'hud-action-toast';
    el.style.cssText = 'position:fixed;top:calc(58px + env(safe-area-inset-top,0px));left:50%;transform:translateX(-50%);z-index:95;padding:7px 14px;border-radius:999px;background:rgba(15,16,20,0.94);border:1.2px solid rgba(226,188,102,0.78);color:#f8ecd2;font-size:0.78rem;font-weight:700;box-shadow:0 8px 22px rgba(0,0,0,0.75);pointer-events:none;transition:opacity .2s ease;';
    document.body.appendChild(el);
  }
  el.textContent = String(msg);
  el.style.opacity = '1';
  if (hudToastTimer) window.clearTimeout(hudToastTimer);
  hudToastTimer = window.setTimeout(() => {
    if (el) el.style.opacity = '0';
  }, 2200);
}

function openChatPrefilled(prefix) {
  if (state.touchEnabled && dom.btnMobChatOrb) {
    dom.btnMobChatOrb.click();
    if (dom.mobileKbdInput) {
      dom.mobileKbdInput.value = prefix;
      dom.mobileKbdInput.focus();
      dom.mobileKbdInput.setSelectionRange(prefix.length, prefix.length);
    }
  } else {
    state.wasmApi?.focusChatInput?.();
    showToast(`No chat, digite: ${prefix}`);
  }
}

function renderRpgSocial() {
  if (!dom.rpgSocialList) return;
  const data = state.wasmApi?.getSocialState?.();
  const party = Array.isArray(data?.party) ? data.party : [];
  const friends = Array.isArray(data?.friends) ? data.friends : [];
  const blocked = Array.isArray(data?.blocked) ? data.blocked : [];

  if (dom.rpgSocialCntParty) dom.rpgSocialCntParty.textContent = String(party.length);
  if (dom.rpgSocialCntFriends) dom.rpgSocialCntFriends.textContent = String(friends.length);
  if (dom.rpgSocialCntBlocked) dom.rpgSocialCntBlocked.textContent = String(blocked.length);

  document.querySelectorAll('[data-social-tab]').forEach((b) => {
    b.classList.toggle('active', b.getAttribute('data-social-tab') === mobRpgSocialTab);
  });

  if (dom.rpgSocialTargetBar) {
    const tp = (data?.targetPlayer || '').trim();
    if (tp) {
      dom.rpgSocialTargetBar.classList.remove('hidden');
      dom.rpgSocialTargetBar.innerHTML = `
        <span>Alvo: <strong>${escapeHtml(tp)}</strong></span>
        <div class="rpg-social-target-actions">
          <button class="rpg-mini-act" data-quick-party="${escapeHtml(tp)}" type="button">+ Grupo</button>
          <button class="rpg-mini-act" data-quick-friend="${escapeHtml(tp)}" type="button">+ Amigo</button>
          <button class="rpg-mini-act" data-quick-whisper="${escapeHtml(tp)}" type="button">Sussurrar</button>
        </div>
      `;
      dom.rpgSocialTargetBar.querySelector('[data-quick-party]')?.addEventListener('click', () => {
        state.wasmApi?.socialAction?.('party_invite', tp, 0);
        showToast(`Convite de grupo enviado para ${tp}`);
      });
      dom.rpgSocialTargetBar.querySelector('[data-quick-friend]')?.addEventListener('click', () => {
        state.wasmApi?.socialAction?.('friend_add', tp, 0);
        showToast(`Pedido de amizade enviado para ${tp}`);
      });
      dom.rpgSocialTargetBar.querySelector('[data-quick-whisper]')?.addEventListener('click', () => {
        closeRpgWindow('friends');
        openChatPrefilled(`@${tp} `);
      });
    } else {
      dom.rpgSocialTargetBar.classList.add('hidden');
    }
  }

  dom.rpgSocialList.innerHTML = '';

  if (mobRpgSocialTab === 'party') {
    if (party.length === 0) {
      dom.rpgSocialList.innerHTML = '<div class="rpg-empty">Você não está em um grupo no momento.<br/>Digite o nome de um jogador acima ou selecione alguém no mapa para convidar!</div>';
      return;
    }
    for (const m of party) {
      const hpPct = m.maxHp > 0 ? Math.max(0, Math.min(100, Math.round((m.hp / m.maxHp) * 100))) : 0;
      const spPct = m.maxSp > 0 ? Math.max(0, Math.min(100, Math.round((m.sp / m.maxSp) * 100))) : 0;
      const row = document.createElement('div');
      row.className = 'rpg-member-row';
      row.innerHTML = `
        <div class="rpg-member-main">
          <div class="rpg-member-head">
            <span class="rpg-status-dot${m.online ? ' online' : ''}"></span>
            <span class="rpg-member-name">${escapeHtml(m.name)}</span>
            ${m.lv > 0 ? `<span class="rpg-role-tag">Nv.${m.lv}</span>` : ''}
          </div>
          <div class="rpg-member-meta">${escapeHtml(m.job || 'Aventureiro')}${m.maxHp > 0 ? ` · HP ${m.hp}/${m.maxHp}` : ''}</div>
          ${m.maxHp > 0 ? `<div class="rpg-member-bars"><div class="rpg-mini-bar hp"><span style="width:${hpPct}%"></span></div><div class="rpg-mini-bar sp"><span style="width:${spPct}%"></span></div></div>` : ''}
        </div>
        <div class="rpg-member-actions">
          <button class="rpg-mini-act" data-act="whisper" type="button" title="Sussurrar">@</button>
          ${data?.isLeader && m.id !== data?.selfId ? '<button class="rpg-mini-act danger" data-act="kick" type="button">Expulsar</button>' : ''}
        </div>
      `;
      row.querySelector('[data-act="whisper"]')?.addEventListener('click', () => {
        closeRpgWindow('friends');
        openChatPrefilled(`@${m.name} `);
      });
      row.querySelector('[data-act="kick"]')?.addEventListener('click', () => {
        state.wasmApi?.socialAction?.('party_kick', '', m.id);
        window.setTimeout(renderRpgSocial, 300);
      });
      dom.rpgSocialList.appendChild(row);
    }
    const foot = document.createElement('div');
    foot.className = 'rpg-social-footer';
    foot.innerHTML = `
      <span class="rpg-member-meta">${party.length} membro(s) no grupo</span>
      <button id="btn-social-leave-party" class="rpg-mini-act danger" type="button">Sair do Grupo</button>
    `;
    foot.querySelector('#btn-social-leave-party')?.addEventListener('click', () => {
      state.wasmApi?.socialAction?.('party_leave', '', 0);
      showToast('Você saiu do grupo.');
      window.setTimeout(renderRpgSocial, 350);
    });
    dom.rpgSocialList.appendChild(foot);
    return;
  }

  if (mobRpgSocialTab === 'friends') {
    if (friends.length === 0) {
      dom.rpgSocialList.innerHTML = '<div class="rpg-empty">Sua lista de amigos está vazia.<br/>Use o campo acima para adicionar amigos pelo nome!</div>';
      return;
    }
    const sorted = [...friends].sort((a, b) => Number(b.online) - Number(a.online));
    for (const f of sorted) {
      const row = document.createElement('div');
      row.className = 'rpg-member-row';
      row.innerHTML = `
        <div class="rpg-member-main">
          <div class="rpg-member-head">
            <span class="rpg-status-dot${f.online ? ' online' : ''}"></span>
            <span class="rpg-member-name">${escapeHtml(f.name)}</span>
            ${f.lv > 0 ? `<span class="rpg-role-tag">Nv.${f.lv}</span>` : ''}
          </div>
          <div class="rpg-member-meta">${f.online ? 'Online' : 'Offline'}${f.job ? ` · ${escapeHtml(f.job)}` : ''}${f.guild ? ` · [${escapeHtml(f.guild)}]` : ''}${f.motto ? ` · "${escapeHtml(f.motto)}"` : ''}</div>
        </div>
        <div class="rpg-member-actions">
          <button class="rpg-mini-act" data-act="whisper" type="button" title="Sussurrar">@</button>
          <button class="rpg-mini-act" data-act="party" type="button" title="Convidar para Grupo">+Grp</button>
          <button class="rpg-mini-act danger" data-act="del" type="button" title="Remover amigo">×</button>
        </div>
      `;
      row.querySelector('[data-act="whisper"]')?.addEventListener('click', () => {
        closeRpgWindow('friends');
        openChatPrefilled(`@${f.name} `);
      });
      row.querySelector('[data-act="party"]')?.addEventListener('click', () => {
        state.wasmApi?.socialAction?.('party_invite', f.name, 0);
        showToast(`Convite de grupo enviado para ${f.name}`);
      });
      row.querySelector('[data-act="del"]')?.addEventListener('click', () => {
        state.wasmApi?.socialAction?.('friend_del', f.name, f.id);
        window.setTimeout(renderRpgSocial, 350);
      });
      dom.rpgSocialList.appendChild(row);
    }
    return;
  }

  // Blocked tab
  if (blocked.length === 0) {
    dom.rpgSocialList.innerHTML = '<div class="rpg-empty">Nenhum jogador bloqueado.</div>';
    return;
  }
  for (const b of blocked) {
    const row = document.createElement('div');
    row.className = 'rpg-member-row';
    row.innerHTML = `
      <div class="rpg-member-main">
        <div class="rpg-member-head">
          <span class="rpg-status-dot"></span>
          <span class="rpg-member-name">${escapeHtml(b.name)}</span>
        </div>
      </div>
    `;
    dom.rpgSocialList.appendChild(row);
  }
}

let lastNpcDialogSeq = -1;
let npcSelectedPrizeIdx = -1;

function formatNpcRichText(raw) {
  let s = String(raw || '');
  s = s.replace(/\r\n/g, '\n').replace(/<n>/gi, '\n').replace(/<t>/gi, '  ');
  // In Tales of Pirates CMemo scripts, '_' is used as a soft line-break marker
  s = s.replace(/__+/g, '\n').replace(/_/g, ' ');
  // Escape HTML first, then restore ToP color tags (<r...>, <b...>, <g...>, <y...>, <p...>, <c...>) safely
  s = escapeHtml(s);
  s = s.replace(/&lt;([rbgypc])([^&]*?)&gt;/gi, (_, code, inner) => {
    return `<span class="npc-clr-${code.toLowerCase()}">${inner}</span>`;
  });
  return s;
}

function pollModernNpcDialog() {
  if (!state.running || !state.wasmApi?.getNpcDialogSeq) return;
  const seq = Number(state.wasmApi.getNpcDialogSeq() || 0);
  if (seq === lastNpcDialogSeq) return;
  lastNpcDialogSeq = seq;
  const d = state.wasmApi.getNpcDialogState?.();
  if (!d || !d.open) {
    if (openRpgWindows.has('npctalk')) {
      openRpgWindows.delete('npctalk');
      const idx = openRpgOrder.indexOf('npctalk');
      if (idx >= 0) openRpgOrder.splice(idx, 1);
      dom.winNpcTalk?.classList.add('hidden');
      ensureRpgRefreshLoops();
      syncActiveWindowHighlights();
    }
    return;
  }
  npcSelectedPrizeIdx = -1;
  renderModernNpcDialog(d);
  if (!openRpgWindows.has('npctalk')) {
    openRpgWindow('npctalk');
  } else {
    applyModernMenuSize('npctalk');
    bringRpgWindowToFront('npctalk');
  }
}

function renderModernNpcDialog(d) {
  if (!dom.rpgNpcTalkContent || !d) return;
  if (dom.rpgNpcTalkTitle) {
    dom.rpgNpcTalkTitle.textContent = d.npcName || 'NPC';
  }

  // Mode 1: NPC Mission Accept / Delivery / Pending Page
  if (d.mode === 'mission' && d.mission) {
    const m = d.mission;
    const needs = Array.isArray(m.needs) ? m.needs : [];
    const prizes = Array.isArray(m.prizes) ? m.prizes : [];
    const canChoose = Boolean(m.prizeSelOne && m.cmd === 'delivery' && prizes.length > 0);
    if (canChoose && npcSelectedPrizeIdx < 0) npcSelectedPrizeIdx = 0;

    const btnLabel = m.cmd === 'accept'
      ? 'Aceitar Missão'
      : (m.cmd === 'delivery' ? 'Concluir Missão' : 'Em andamento');

    dom.rpgNpcTalkContent.innerHTML = `
      <h4 class="npc-mis-title">${escapeHtml(m.name || 'Missão')}</h4>
      <div class="npc-speech-box">${formatNpcRichText(m.desp || '')}</div>
      ${needs.length > 0 ? `
        <div class="npc-sec-label">Objetivos</div>
        <div class="rpg-qd-needs">
          ${needs.map((nd) => `
            <div class="rpg-need-row${nd.max > 0 && nd.cur >= nd.max ? ' done' : ''}">
              <span>${escapeHtml(nd.text)}</span>
              ${nd.max > 0 ? `<span class="rpg-need-cnt">${nd.cur}/${nd.max}</span>` : ''}
            </div>
          `).join('')}
        </div>
      ` : ''}
      ${prizes.length > 0 ? `
        <div class="npc-sec-label">${canChoose ? 'Escolha 1 Recompensa' : 'Recompensas'}</div>
        <div class="npc-prize-grid">
          ${prizes.map((pr, idx) => `
            <button class="npc-prize-btn${canChoose ? ' selectable' : ''}${canChoose && idx === npcSelectedPrizeIdx ? ' selected' : ''}" data-npc-prize="${idx}" type="button">
              ${pr.icon ? `<img alt="" data-npc-pr-ico="${idx}" />` : (pr.kind === 'gold' ? hudIco('coins', 13) : hudIco('gift', 13))}
              <span>${escapeHtml(pr.name)}${pr.qty > 0 ? ` ×${pr.qty}` : ''}</span>
            </button>
          `).join('')}
        </div>
      ` : ''}
      <div class="npc-dialog-footer">
        <button id="btn-npc-mis-cancel" class="btn btn-ghost btn-xs" type="button">Fechar</button>
        <button id="btn-npc-mis-submit" class="btn btn-primary btn-xs" type="button"${m.cmd === 'pending' ? ' disabled' : ''}>${btnLabel}</button>
      </div>
    `;

    prizes.forEach((pr, idx) => {
      if (!pr.icon) return;
      const img = dom.rpgNpcTalkContent.querySelector(`img[data-npc-pr-ico="${idx}"]`);
      if (img) {
        requestGameIconUrl(pr.icon, (url) => {
          if (url) img.src = url;
        });
      }
    });

    if (canChoose) {
      dom.rpgNpcTalkContent.querySelectorAll('[data-npc-prize]').forEach((b) => {
        b.addEventListener('click', () => {
          npcSelectedPrizeIdx = Number(b.getAttribute('data-npc-prize') || 0);
          dom.rpgNpcTalkContent.querySelectorAll('[data-npc-prize]').forEach((x, i) => {
            x.classList.toggle('selected', i === npcSelectedPrizeIdx);
          });
        });
      });
    }

    dom.rpgNpcTalkContent.querySelector('#btn-npc-mis-cancel')?.addEventListener('click', () => {
      closeRpgWindow('npctalk');
    });
    dom.rpgNpcTalkContent.querySelector('#btn-npc-mis-submit')?.addEventListener('click', () => {
      if (m.cmd === 'pending') return;
      const sel = canChoose ? Math.max(0, npcSelectedPrizeIdx) : 0;
      state.wasmApi?.npcMissionSubmit?.(sel);
    });
    return;
  }

  // Mode 2: NPC Talk / Function Page (options + missions)
  const opts = Array.isArray(d.options) ? d.options : [];
  const missions = Array.isArray(d.missions) ? d.missions : [];
  const hasAny = opts.length > 0 || missions.length > 0;

  dom.rpgNpcTalkContent.innerHTML = `
    ${d.text ? `<div class="npc-speech-box">${formatNpcRichText(d.text)}</div>` : ''}
    ${missions.length > 0 ? `
      <div class="npc-sec-label">Missões</div>
      <div class="npc-option-list">
        ${missions.map((m) => {
          const isDeliver = (m.state & 2) !== 0 || m.state === 2 || m.state === 3;
          const isAccept = (m.state & 1) !== 0 || m.state === 1;
          const cls = isDeliver ? ' done' : (isAccept ? '' : ' pending');
          const sym = isDeliver ? '?' : (isAccept ? '!' : '?');
          return `
            <button class="npc-opt-btn" data-npc-mis="${m.idx}" type="button">
              <span class="npc-opt-left">
                <span class="npc-mis-badge${cls}">${sym}</span>
                <span>${formatNpcRichText(m.text)}</span>
              </span>
              <span class="npc-opt-chev">›</span>
            </button>
          `;
        }).join('')}
      </div>
    ` : ''}
    ${opts.length > 0 ? `
      ${missions.length > 0 ? '<div class="npc-sec-label">Opções</div>' : ''}
      <div class="npc-option-list">
        ${opts.map((o) => `
          <button class="npc-opt-btn" data-npc-opt="${o.idx}" data-npc-url="${escapeHtml(o.url || '')}" type="button">
            <span class="npc-opt-left"><span>${formatNpcRichText(o.text)}</span></span>
            <span class="npc-opt-chev">›</span>
          </button>
        `).join('')}
      </div>
    ` : ''}
    ${!hasAny ? `
      <div class="npc-dialog-footer">
        <button id="btn-npc-talk-ok" class="btn btn-primary btn-xs" type="button">Continuar</button>
      </div>
    ` : ''}
  `;

  dom.rpgNpcTalkContent.querySelectorAll('[data-npc-mis]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.getAttribute('data-npc-mis'));
      state.wasmApi?.npcSelectMission?.(idx);
    });
  });

  dom.rpgNpcTalkContent.querySelectorAll('[data-npc-opt]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const url = btn.getAttribute('data-npc-url') || '';
      if (url) {
        window.open(url, '_blank', 'noopener,noreferrer');
        closeRpgWindow('npctalk');
        return;
      }
      const idx = Number(btn.getAttribute('data-npc-opt'));
      state.wasmApi?.npcSelectFunc?.(idx);
    });
  });

  dom.rpgNpcTalkContent.querySelector('#btn-npc-talk-ok')?.addEventListener('click', () => {
    closeRpgWindow('npctalk');
  });
}

// ============================================================================
// Modern World Overlays: Target Frame, NPC Shop, Bank, Trade, Booth,
// System Modals & Universal Native CForm Mirror (100% Modern UI Coverage!)
// ============================================================================
let overlayPollTick = 0;
let lastShopSig = '';
let npcShopTab = 'weapons';
let npcShopSel = null; // { mode:'buy'|'sell', tab, slot, name, price, maxQty }
let npcShopQty = 1;

let lastBankSig = '';
let bankTab = 'bank';
let bankSel = null; // { from:'bank'|'bag', slot, name, maxQty }
let bankQty = 1;

let lastTradeSig = '';
let lastBoothSig = '';
let boothSel = null;
let boothQty = 1;

let lastSysModalSig = '';
let lastGenericFormsSig = '';
let genericPickSlotCtx = null; // { formName, compIdx }

function attachCardIcons(root) {
  if (!root) return;
  root.querySelectorAll('img[data-ico-file]').forEach((img) => {
    const f = img.getAttribute('data-ico-file');
    if (!f) return;
    requestGameIconUrl(f, (url) => { if (url) img.src = url; });
  });
}

function pollModernWorldOverlays() {
  if (!state.running || !(state.settings?.modernMenus || state.touchEnabled)) return;
  overlayPollTick = (overlayPollTick + 1) % 3;

  // 1. Target Frame (every tick = 7 Hz smooth HP bar!)
  pollModernTargetFrame();

  // 2. Modals + Shop + Bank + Trade + Booth + Generic CForms (every 2nd tick ~3.5 Hz, zero overhead)
  if (overlayPollTick === 0) {
    pollModernNpcShop();
    pollModernBank();
    pollModernTrade();
    pollModernBooth();
    pollModernActiveForms();
  }
}

function pollModernTargetFrame() {
  const el = dom.modernTargetFrame;
  if (!el || !state.wasmApi?.getTargetState) return;
  const t = state.wasmApi.getTargetState();
  if (!t || !t.hasTarget) {
    el.classList.add('hidden');
    return;
  }
  el.classList.remove('hidden');
  if (dom.mtfName) dom.mtfName.textContent = t.name || 'Alvo';
  if (dom.mtfLv) dom.mtfLv.textContent = t.lv > 0 ? `Nv.${t.lv}` : '';
  if (dom.mtfHpFill) dom.mtfHpFill.style.width = `${Math.max(0, Math.min(100, t.hpPct || 0))}%`;
  if (dom.mtfHpText) {
    dom.mtfHpText.textContent = t.maxHp > 0 ? `${t.hp} / ${t.maxHp} (${t.hpPct}%)` : `${t.hpPct}%`;
  }
  if (dom.mtfPlayerActs) {
    if (t.isPlayer && t.name) {
      dom.mtfPlayerActs.classList.remove('hidden');
      if (dom.mtfPlayerActs.dataset.pname !== t.name) {
        dom.mtfPlayerActs.dataset.pname = t.name;
        dom.mtfPlayerActs.innerHTML = `
          <button class="rpg-mini-act" data-mtf-act="party" type="button">+Grupo</button>
          <button class="rpg-mini-act" data-mtf-act="friend" type="button">+Amigo</button>
          <button class="rpg-mini-act" data-mtf-act="whisper" type="button">@Chat</button>
          <button class="rpg-mini-act" data-mtf-act="menu" type="button">Mais</button>
        `;
        dom.mtfPlayerActs.querySelector('[data-mtf-act="party"]')?.addEventListener('click', () => {
          state.wasmApi?.socialAction?.('party_invite', t.name, 0);
          showToast(`Convite de grupo enviado para ${t.name}`);
        });
        dom.mtfPlayerActs.querySelector('[data-mtf-act="friend"]')?.addEventListener('click', () => {
          state.wasmApi?.socialAction?.('friend_add', t.name, 0);
          showToast(`Pedido de amizade enviado para ${t.name}`);
        });
        dom.mtfPlayerActs.querySelector('[data-mtf-act="whisper"]')?.addEventListener('click', () => {
          openChatPrefilled(`@${t.name} `);
        });
        dom.mtfPlayerActs.querySelector('[data-mtf-act="menu"]')?.addEventListener('click', () => {
          state.wasmApi?.openTargetPlayerMenu?.();
        });
      }
    } else {
      dom.mtfPlayerActs.classList.add('hidden');
      dom.mtfPlayerActs.dataset.pname = '';
    }
  }
}

function pollModernNpcShop() {
  const s = state.wasmApi?.getNpcShopState?.();
  if (!s || !s.open) {
    if (openRpgWindows.has('npcshop')) {
      openRpgWindows.delete('npcshop');
      const idx = openRpgOrder.indexOf('npcshop');
      if (idx >= 0) openRpgOrder.splice(idx, 1);
      dom.winNpcShop?.classList.add('hidden');
      lastShopSig = '';
      npcShopSel = null;
    }
    return;
  }
  const sig = JSON.stringify([s.npcId, s.gold, s.weapons?.length, s.equips?.length, s.others?.length, s.bag?.length, npcShopTab, npcShopSel?.slot, npcShopSel?.mode]);
  if (!openRpgWindows.has('npcshop')) {
    npcShopSel = null;
    npcShopQty = 1;
    if (s.weapons?.length) npcShopTab = 'weapons';
    else if (s.equips?.length) npcShopTab = 'equips';
    else if (s.others?.length) npcShopTab = 'others';
    else npcShopTab = 'sell';
    openRpgWindow('npcshop');
    lastShopSig = '';
  }
  if (sig === lastShopSig) return;
  lastShopSig = sig;
  renderModernNpcShop(s);
}

function renderModernNpcShop(s) {
  if (!dom.rpgNpcShopContent) return;
  if (dom.rpgNpcShopTitle) dom.rpgNpcShopTitle.textContent = `Loja · ${s.npcName || 'NPC'}`;
  if (dom.rpgNpcShopGold) dom.rpgNpcShopGold.textContent = `${Number(s.gold || 0).toLocaleString('pt-BR')} G`;

  const tabs = [];
  if (s.weapons?.length) tabs.push({ id: 'weapons', label: `Armas (${s.weapons.length})` });
  if (s.equips?.length) tabs.push({ id: 'equips', label: `Equip. (${s.equips.length})` });
  if (s.others?.length) tabs.push({ id: 'others', label: `Diversos (${s.others.length})` });
  tabs.push({ id: 'sell', label: `Vender (${s.bag?.length || 0})` });
  if (!tabs.some((t) => t.id === npcShopTab)) npcShopTab = tabs[0].id;

  const isSell = npcShopTab === 'sell';
  const items = isSell ? (s.bag || []) : (s[npcShopTab] || []);

  dom.rpgNpcShopContent.innerHTML = `
    <div class="rpg-social-tabs">
      ${tabs.map((t) => `<button class="rpg-filter-pill${t.id === npcShopTab ? ' active' : ''}" data-shop-tab="${t.id}" type="button">${t.label}</button>`).join('')}
    </div>
    <div class="rpg-item-grid-list">
      ${items.length === 0 ? '<div class="rpg-empty">Nenhum item disponível nesta aba.</div>' : items.map((it) => {
        const unitPrice = isSell ? Math.floor((it.price || 0) / 2) : (it.price || 0);
        const isSel = npcShopSel && npcShopSel.mode === (isSell ? 'sell' : 'buy') && npcShopSel.slot === it.slot && npcShopSel.tab === it.tab;
        return `
          <button class="rpg-shop-card${isSel ? ' selected' : ''}" data-shop-slot="${it.slot}" data-shop-it-tab="${it.tab}" type="button">
            <span class="rpg-shop-ico">${it.icon ? `<img alt="" data-ico-file="${escapeHtml(it.icon)}" />` : '📦'}${isSell && it.qty > 1 ? `<span class="rpg-shop-qty">${it.qty}</span>` : ''}</span>
            <span class="rpg-shop-meta">
              <span class="rpg-shop-name">${escapeHtml(it.name)}</span>
              <span class="rpg-shop-price">${Number(unitPrice).toLocaleString('pt-BR')} G</span>
            </span>
          </button>
        `;
      }).join('')}
    </div>
    ${npcShopSel ? `
      <div class="rpg-shop-bar">
        <div class="rpg-member-meta" style="color:#f8ecd2;font-weight:700">${escapeHtml(npcShopSel.name)} · <span style="color:#f2c96b">${Number(npcShopSel.price * npcShopQty).toLocaleString('pt-BR')} G</span></div>
        <div class="rpg-qty-stepper">
          ${npcShopSel.maxQty > 1 ? `
            <button class="rpg-mini-act" data-sq="-1" type="button">−</button>
            <input id="shop-qty-input" type="number" min="1" max="${npcShopSel.maxQty}" value="${npcShopQty}" />
            <button class="rpg-mini-act" data-sq="+1" type="button">+</button>
            <button class="rpg-mini-act" data-sq="max" type="button">Máx</button>
          ` : ''}
          <button id="btn-shop-confirm" class="btn btn-primary btn-xs" style="width:auto;padding:0 12px;height:28px" type="button">${npcShopSel.mode === 'sell' ? 'Vender' : 'Comprar'}</button>
        </div>
      </div>
    ` : '<div class="rpg-member-meta" style="text-align:center">Toque em um item para comprar ou vender.</div>'}
  `;
  attachCardIcons(dom.rpgNpcShopContent);

  dom.rpgNpcShopContent.querySelectorAll('[data-shop-tab]').forEach((b) => {
    b.addEventListener('click', () => {
      npcShopTab = b.getAttribute('data-shop-tab');
      npcShopSel = null;
      npcShopQty = 1;
      lastShopSig = '';
      renderModernNpcShop(s);
    });
  });

  dom.rpgNpcShopContent.querySelectorAll('[data-shop-slot]').forEach((b) => {
    b.addEventListener('click', () => {
      const slot = Number(b.getAttribute('data-shop-slot'));
      const itTab = Number(b.getAttribute('data-shop-it-tab'));
      const it = items.find((x) => x.slot === slot && x.tab === itTab);
      if (!it) return;
      const unitPrice = isSell ? Math.floor((it.price || 0) / 2) : (it.price || 0);
      npcShopSel = {
        mode: isSell ? 'sell' : 'buy',
        tab: it.tab,
        slot: it.slot,
        name: it.name,
        price: unitPrice,
        maxQty: isSell ? Math.max(1, it.qty || 1) : (it.pile ? Math.min(99, it.maxPile || 99) : 1),
      };
      npcShopQty = 1;
      lastShopSig = '';
      renderModernNpcShop(s);
    });
  });

  const qIn = dom.rpgNpcShopContent.querySelector('#shop-qty-input');
  qIn?.addEventListener('input', () => {
    npcShopQty = Math.max(1, Math.min(npcShopSel.maxQty, Number(qIn.value) || 1));
  });
  dom.rpgNpcShopContent.querySelectorAll('[data-sq]').forEach((b) => {
    b.addEventListener('click', () => {
      const op = b.getAttribute('data-sq');
      if (op === '-1') npcShopQty = Math.max(1, npcShopQty - 1);
      else if (op === '+1') npcShopQty = Math.min(npcShopSel.maxQty, npcShopQty + 1);
      else if (op === 'max') npcShopQty = npcShopSel.maxQty;
      lastShopSig = '';
      renderModernNpcShop(s);
    });
  });
  dom.rpgNpcShopContent.querySelector('#btn-shop-confirm')?.addEventListener('click', () => {
    if (!npcShopSel) return;
    if (npcShopSel.mode === 'buy') {
      const r = state.wasmApi?.npcShopBuy?.(npcShopSel.tab, npcShopSel.slot, npcShopQty);
      if (r === -1) showToast('Mochila cheia!');
      else showToast(`Comprando ${npcShopQty}× ${npcShopSel.name}...`);
    } else {
      state.wasmApi?.npcShopSell?.(npcShopSel.slot, npcShopQty);
      showToast(`Vendendo ${npcShopQty}× ${npcShopSel.name}...`);
      npcShopSel = null;
    }
    lastShopSig = '';
  });
}

function pollModernBank() {
  const b = state.wasmApi?.getBankState?.();
  if (!b || !b.open) {
    if (openRpgWindows.has('bank')) {
      openRpgWindows.delete('bank');
      const idx = openRpgOrder.indexOf('bank');
      if (idx >= 0) openRpgOrder.splice(idx, 1);
      dom.winBank?.classList.add('hidden');
      lastBankSig = '';
      bankSel = null;
    }
    return;
  }
  const sig = JSON.stringify([b.bank?.length, b.bag?.length, bankTab, bankSel?.slot, bankSel?.from, bankQty]);
  if (!openRpgWindows.has('bank')) {
    bankTab = 'bank';
    bankSel = null;
    bankQty = 1;
    openRpgWindow('bank');
    lastBankSig = '';
  }
  if (sig === lastBankSig) return;
  lastBankSig = sig;
  renderModernBank(b);
}

function renderModernBank(b) {
  if (!dom.rpgBankContent) return;
  const isBank = bankTab === 'bank';
  const items = isBank ? (b.bank || []) : (b.bag || []);

  dom.rpgBankContent.innerHTML = `
    <div class="rpg-social-tabs">
      <button class="rpg-filter-pill${isBank ? ' active' : ''}" data-bank-tab="bank" type="button">Banco (${b.bank?.length || 0}/${b.maxSlots || 0})</button>
      <button class="rpg-filter-pill${!isBank ? ' active' : ''}" data-bank-tab="bag" type="button">Minha Mochila (${b.bag?.length || 0})</button>
    </div>
    <div class="rpg-item-grid-list">
      ${items.length === 0 ? `<div class="rpg-empty">${isBank ? 'Seu banco está vazio.' : 'Sua mochila está vazia.'}</div>` : items.map((it) => {
        const isSel = bankSel && bankSel.from === bankTab && bankSel.slot === it.slot;
        return `
          <button class="rpg-shop-card${isSel ? ' selected' : ''}" data-bank-slot="${it.slot}" type="button">
            <span class="rpg-shop-ico">${it.icon ? `<img alt="" data-ico-file="${escapeHtml(it.icon)}" />` : '📦'}${it.qty > 1 ? `<span class="rpg-shop-qty">${it.qty}</span>` : ''}</span>
            <span class="rpg-shop-meta">
              <span class="rpg-shop-name">${escapeHtml(it.name)}</span>
              <span class="rpg-shop-price">Qtd: ${it.qty}</span>
            </span>
          </button>
        `;
      }).join('')}
    </div>
    ${bankSel ? `
      <div class="rpg-shop-bar">
        <div class="rpg-member-meta" style="color:#f8ecd2;font-weight:700">${escapeHtml(bankSel.name)}</div>
        <div class="rpg-qty-stepper">
          ${bankSel.maxQty > 1 ? `
            <button class="rpg-mini-act" data-bq="-1" type="button">−</button>
            <input id="bank-qty-input" type="number" min="1" max="${bankSel.maxQty}" value="${bankQty}" />
            <button class="rpg-mini-act" data-bq="+1" type="button">+</button>
            <button class="rpg-mini-act" data-bq="max" type="button">Tudo</button>
          ` : ''}
          <button id="btn-bank-move" class="btn btn-primary btn-xs" style="width:auto;padding:0 12px;height:28px" type="button">${bankSel.from === 'bank' ? 'Retirar' : 'Depositar'}</button>
        </div>
      </div>
    ` : '<div class="rpg-member-meta" style="text-align:center">Toque em um item para depositar ou retirar.</div>'}
  `;
  attachCardIcons(dom.rpgBankContent);

  dom.rpgBankContent.querySelectorAll('[data-bank-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      bankTab = btn.getAttribute('data-bank-tab');
      bankSel = null;
      bankQty = 1;
      lastBankSig = '';
      renderModernBank(b);
    });
  });
  dom.rpgBankContent.querySelectorAll('[data-bank-slot]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const slot = Number(btn.getAttribute('data-bank-slot'));
      const it = items.find((x) => x.slot === slot);
      if (!it) return;
      bankSel = { from: bankTab, slot: it.slot, name: it.name, maxQty: Math.max(1, it.qty || 1) };
      bankQty = bankSel.maxQty;
      lastBankSig = '';
      renderModernBank(b);
    });
  });
  const bIn = dom.rpgBankContent.querySelector('#bank-qty-input');
  bIn?.addEventListener('input', () => { bankQty = Math.max(1, Math.min(bankSel.maxQty, Number(bIn.value) || 1)); });
  dom.rpgBankContent.querySelectorAll('[data-bq]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const op = btn.getAttribute('data-bq');
      if (op === '-1') bankQty = Math.max(1, bankQty - 1);
      else if (op === '+1') bankQty = Math.min(bankSel.maxQty, bankQty + 1);
      else if (op === 'max') bankQty = bankSel.maxQty;
      lastBankSig = '';
      renderModernBank(b);
    });
  });
  dom.rpgBankContent.querySelector('#btn-bank-move')?.addEventListener('click', () => {
    if (!bankSel) return;
    if (bankSel.from === 'bank') {
      const r = state.wasmApi?.bankWithdraw?.(bankSel.slot, bankQty);
      if (r === -1) showToast('Mochila cheia!');
    } else {
      const r = state.wasmApi?.bankDeposit?.(bankSel.slot, bankQty);
      if (r === -1) showToast('Banco cheio!');
    }
    bankSel = null;
    lastBankSig = '';
  });
}

function pollModernTrade() {
  const tr = state.wasmApi?.getTradeState?.();
  if (!tr || !tr.open) {
    if (openRpgWindows.has('trade')) {
      openRpgWindows.delete('trade');
      const idx = openRpgOrder.indexOf('trade');
      if (idx >= 0) openRpgOrder.splice(idx, 1);
      dom.winTrade?.classList.add('hidden');
      lastTradeSig = '';
    }
    return;
  }
  const sig = JSON.stringify([tr.selfGold, tr.otherGold, tr.selfLocked, tr.canTrade, tr.otherYes, tr.selfItems?.length, tr.otherItems?.length, tr.bag?.length]);
  if (!openRpgWindows.has('trade')) {
    openRpgWindow('trade');
    lastTradeSig = '';
  }
  if (sig === lastTradeSig) return;
  lastTradeSig = sig;
  renderModernTrade(tr);
}

function renderModernTrade(tr) {
  if (!dom.rpgTradeContent) return;
  dom.rpgTradeContent.innerHTML = `
    <div class="rpg-trade-split">
      <div class="rpg-trade-col">
        <div class="rpg-trade-col-head"><span>Sua Oferta</span><span style="color:#f2c96b">${escapeHtml(tr.selfGold)} G</span></div>
        <div class="gen-scroll">
          ${(tr.selfItems || []).length === 0 ? '<div class="rpg-member-meta">Nenhum item ofertado</div>' : tr.selfItems.map((it) => `
            <button class="rpg-shop-card" data-tr-rem="${it.slot}" type="button" title="Remover da troca">
              <span class="rpg-shop-ico">${it.icon ? `<img alt="" data-ico-file="${escapeHtml(it.icon)}" />` : '📦'}${it.qty > 1 ? `<span class="rpg-shop-qty">${it.qty}</span>` : ''}</span>
              <span class="rpg-shop-meta"><span class="rpg-shop-name">${escapeHtml(it.name)}</span><span class="rpg-shop-price">Toque p/ remover</span></span>
            </button>
          `).join('')}
        </div>
      </div>
      <div class="rpg-trade-col">
        <div class="rpg-trade-col-head"><span>Outro Jogador ${tr.otherYes ? '✓' : ''}</span><span style="color:#f2c96b">${escapeHtml(tr.otherGold)} G</span></div>
        <div class="gen-scroll">
          ${(tr.otherItems || []).length === 0 ? '<div class="rpg-member-meta">Aguardando itens...</div>' : tr.otherItems.map((it) => `
            <div class="rpg-shop-card">
              <span class="rpg-shop-ico">${it.icon ? `<img alt="" data-ico-file="${escapeHtml(it.icon)}" />` : '📦'}${it.qty > 1 ? `<span class="rpg-shop-qty">${it.qty}</span>` : ''}</span>
              <span class="rpg-shop-meta"><span class="rpg-shop-name">${escapeHtml(it.name)}</span><span class="rpg-shop-price">Qtd: ${it.qty}</span></span>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
    ${!tr.selfLocked && (tr.bag || []).length > 0 ? `
      <div class="gen-slots-row" style="max-height:58px;overflow-x:auto;flex-wrap:nowrap;padding-bottom:2px">
        ${tr.bag.map((it) => `
          <button class="gen-slot-tile filled" data-tr-add="${it.slot}" data-tr-qty="${it.qty}" type="button" title="Adicionar ${escapeHtml(it.name)}">
            ${it.icon ? `<img alt="" data-ico-file="${escapeHtml(it.icon)}" />` : ''}
            <span>+${escapeHtml(it.name)}</span>
          </button>
        `).join('')}
      </div>
    ` : ''}
    <div class="gen-btn-bar">
      ${!tr.selfLocked ? '<button id="btn-tr-gold" class="rpg-mini-act" type="button">Definir Ouro</button>' : ''}
      <button id="btn-tr-cancel" class="rpg-mini-act danger" type="button">Cancelar</button>
      ${!tr.selfLocked ? '<button id="btn-tr-lock" class="btn btn-brass btn-xs" style="width:auto;padding:0 12px;height:28px" type="button">Confirmar Itens</button>' : ''}
      <button id="btn-tr-accept" class="btn btn-primary btn-xs" style="width:auto;padding:0 12px;height:28px" type="button"${tr.canTrade ? '' : ' disabled'}>Aceitar Troca</button>
    </div>
  `;
  attachCardIcons(dom.rpgTradeContent);

  dom.rpgTradeContent.querySelectorAll('[data-tr-add]').forEach((b) => {
    b.addEventListener('click', () => {
      state.wasmApi?.tradeAction?.('add_item', Number(b.getAttribute('data-tr-add')), Number(b.getAttribute('data-tr-qty')) || 1);
      lastTradeSig = '';
    });
  });
  dom.rpgTradeContent.querySelectorAll('[data-tr-rem]').forEach((b) => {
    b.addEventListener('click', () => {
      state.wasmApi?.tradeAction?.('remove_item', Number(b.getAttribute('data-tr-rem')), 0);
      lastTradeSig = '';
    });
  });
  dom.rpgTradeContent.querySelector('#btn-tr-gold')?.addEventListener('click', () => {
    const v = window.prompt('Quantidade de Ouro para ofertar:', tr.selfGold || '0');
    if (v !== null) {
      state.wasmApi?.tradeAction?.('set_gold', Math.max(0, parseInt(v, 10) || 0), 0);
      lastTradeSig = '';
    }
  });
  dom.rpgTradeContent.querySelector('#btn-tr-lock')?.addEventListener('click', () => { state.wasmApi?.tradeAction?.('lock'); lastTradeSig = ''; });
  dom.rpgTradeContent.querySelector('#btn-tr-accept')?.addEventListener('click', () => { state.wasmApi?.tradeAction?.('accept'); lastTradeSig = ''; });
  dom.rpgTradeContent.querySelector('#btn-tr-cancel')?.addEventListener('click', () => { closeRpgWindow('trade'); });
}

function pollModernBooth() {
  const bt = state.wasmApi?.getBoothState?.();
  if (!bt || !bt.open) {
    if (openRpgWindows.has('booth')) {
      openRpgWindows.delete('booth');
      const idx = openRpgOrder.indexOf('booth');
      if (idx >= 0) openRpgOrder.splice(idx, 1);
      dom.winBooth?.classList.add('hidden');
      lastBoothSig = '';
      boothSel = null;
    }
    return;
  }
  const sig = JSON.stringify([bt.isOwner, bt.isSetup, bt.boothName, bt.items?.length, boothSel?.slot, boothQty]);
  if (!openRpgWindows.has('booth')) {
    boothSel = null;
    boothQty = 1;
    openRpgWindow('booth');
    lastBoothSig = '';
  }
  if (sig === lastBoothSig) return;
  lastBoothSig = sig;
  renderModernBooth(bt);
}

function renderModernBooth(bt) {
  if (!dom.rpgBoothContent) return;
  if (dom.rpgBoothTitle) {
    dom.rpgBoothTitle.textContent = bt.boothName ? `Barraca · ${bt.boothName}` : `Barraca · ${bt.ownerName || 'Jogador'}`;
  }
  const items = bt.items || [];
  dom.rpgBoothContent.innerHTML = `
    ${bt.isOwner ? `
      <div class="rpg-social-actionbar">
        <input id="booth-name-in" class="rpg-social-input" type="text" maxlength="32" value="${escapeHtml(bt.boothName || '')}" placeholder="Nome da barraca..." />
        <button id="btn-booth-toggle" class="btn btn-primary btn-xs" type="button">${bt.isSetup ? 'Fechar Barraca' : 'Abrir Barraca'}</button>
      </div>
    ` : ''}
    <div class="rpg-item-grid-list">
      ${items.length === 0 ? '<div class="rpg-empty">Nenhum item nesta barraca.</div>' : items.map((it) => `
        <button class="rpg-shop-card${boothSel && boothSel.slot === it.slot ? ' selected' : ''}" data-booth-slot="${it.slot}" type="button">
          <span class="rpg-shop-ico">${it.icon ? `<img alt="" data-ico-file="${escapeHtml(it.icon)}" />` : '📦'}${it.qty > 1 ? `<span class="rpg-shop-qty">${it.qty}</span>` : ''}</span>
          <span class="rpg-shop-meta">
            <span class="rpg-shop-name">${escapeHtml(it.name)}</span>
            <span class="rpg-shop-price">${Number(it.price || 0).toLocaleString('pt-BR')} G</span>
          </span>
        </button>
      `).join('')}
    </div>
    ${!bt.isOwner && boothSel ? `
      <div class="rpg-shop-bar">
        <div class="rpg-member-meta" style="color:#f8ecd2;font-weight:700">${escapeHtml(boothSel.name)} · <span style="color:#f2c96b">${Number(boothSel.price * boothQty).toLocaleString('pt-BR')} G</span></div>
        <div class="rpg-qty-stepper">
          ${boothSel.maxQty > 1 ? `
            <button class="rpg-mini-act" data-btq="-1" type="button">−</button>
            <input id="booth-qty-in" type="number" min="1" max="${boothSel.maxQty}" value="${boothQty}" />
            <button class="rpg-mini-act" data-btq="+1" type="button">+</button>
          ` : ''}
          <button id="btn-booth-buy" class="btn btn-primary btn-xs" style="width:auto;padding:0 12px;height:28px" type="button">Comprar</button>
        </div>
      </div>
    ` : ''}
  `;
  attachCardIcons(dom.rpgBoothContent);

  dom.rpgBoothContent.querySelector('#btn-booth-toggle')?.addEventListener('click', () => {
    const nm = dom.rpgBoothContent.querySelector('#booth-name-in')?.value || '';
    state.wasmApi?.boothAction?.('set_name', nm, 0, 0);
    state.wasmApi?.boothAction?.(bt.isSetup ? 'pull' : 'setup', '', 0, 0);
    lastBoothSig = '';
  });
  dom.rpgBoothContent.querySelectorAll('[data-booth-slot]').forEach((b) => {
    b.addEventListener('click', () => {
      const slot = Number(b.getAttribute('data-booth-slot'));
      const it = items.find((x) => x.slot === slot);
      if (!it) return;
      boothSel = { slot: it.slot, name: it.name, price: it.price || 0, maxQty: Math.max(1, it.qty || 1) };
      boothQty = 1;
      lastBoothSig = '';
      renderModernBooth(bt);
    });
  });
  dom.rpgBoothContent.querySelectorAll('[data-btq]').forEach((b) => {
    b.addEventListener('click', () => {
      boothQty = b.getAttribute('data-btq') === '-1' ? Math.max(1, boothQty - 1) : Math.min(boothSel.maxQty, boothQty + 1);
      lastBoothSig = '';
      renderModernBooth(bt);
    });
  });
  dom.rpgBoothContent.querySelector('#btn-booth-buy')?.addEventListener('click', () => {
    if (!boothSel) return;
    const r = state.wasmApi?.boothAction?.('buy', '', boothSel.slot, boothQty);
    if (r === -1) showToast('Mochila cheia!');
    boothSel = null;
    lastBoothSig = '';
  });
}

function pollModernActiveForms() {
  const data = state.wasmApi?.getActiveFormsState?.();
  if (!data) return;

  // A. Universal System Modal (topmost active system modal!)
  const modals = Array.isArray(data.modals) ? data.modals : [];
  if (modals.length === 0) {
    if (dom.modernSysModal && !dom.modernSysModal.classList.contains('hidden')) {
      dom.modernSysModal.classList.add('hidden');
      lastSysModalSig = '';
    }
  } else {
    const topM = modals[modals.length - 1];
    // Preserve active input focus while typing inside modal
    const activeInModal = dom.modernSysModal?.contains(document.activeElement) && document.activeElement?.tagName === 'INPUT';
    const sig = JSON.stringify([topM.name, topM.labels, topM.buttons, topM.edits?.map((e) => [e.compIdx, e.name])]);
    if (sig !== lastSysModalSig && !activeInModal) {
      lastSysModalSig = sig;
      renderModernSysModal(topM);
    }
    dom.modernSysModal?.classList.remove('hidden');
  }

  // B. Universal Generic CForm Mirror (ALL remaining native forms!)
  const forms = Array.isArray(data.forms) ? data.forms : [];
  const activeInGen = dom.genericFormsLayer?.contains(document.activeElement) && document.activeElement?.tagName === 'INPUT';
  const gSig = JSON.stringify(forms.map((f) => [f.name, f.pages, f.labels, f.checks, f.lists, f.slots, f.buttons, f.edits?.map((e) => [e.compIdx, e.name])]));
  if (gSig !== lastGenericFormsSig && !activeInGen) {
    lastGenericFormsSig = gSig;
    renderGenericMirroredForms(forms);
  }
}

function renderModernSysModal(m) {
  if (!dom.modernSysTitle || !dom.modernSysBody || !dom.modernSysFooter) return;
  dom.modernSysTitle.textContent = m.title || 'Aviso';
  const texts = (m.labels || []).map((l) => l.text).filter(Boolean);
  const edits = m.edits || [];
  const buttons = m.buttons || [];

  dom.modernSysBody.innerHTML = `
    ${texts.length ? texts.map((t) => `<div>${formatNpcRichText(t)}</div>`).join('') : '<div>Confirmar ação?</div>'}
    ${edits.map((ed) => `
      <input class="rpg-social-input" data-sys-edit="${ed.compIdx}" type="${ed.isPass ? 'password' : (ed.isNum ? 'number' : 'text')}" value="${escapeHtml(ed.value || '')}" placeholder="Digite aqui..." />
    `).join('')}
  `;

  dom.modernSysFooter.innerHTML = buttons.length
    ? buttons.map((b) => `<button class="btn ${b.primary ? 'btn-primary' : 'btn-ghost'} btn-xs" data-sys-btn="${b.compIdx}" type="button"${b.enabled ? '' : ' disabled'}>${escapeHtml(b.label)}</button>`).join('')
    : '<button class="btn btn-primary btn-xs" data-sys-close="1" type="button">OK</button>';

  dom.modernSysBody.querySelectorAll('[data-sys-edit]').forEach((inp) => {
    inp.addEventListener('input', () => {
      state.wasmApi?.formAction?.(m.name, 'set_edit', Number(inp.getAttribute('data-sys-edit')), 0, inp.value);
    });
  });
  dom.modernSysFooter.querySelectorAll('[data-sys-btn]').forEach((btn) => {
    btn.addEventListener('click', () => {
      // Push latest input values right before clicking confirm
      dom.modernSysBody.querySelectorAll('[data-sys-edit]').forEach((inp) => {
        state.wasmApi?.formAction?.(m.name, 'set_edit', Number(inp.getAttribute('data-sys-edit')), 0, inp.value);
      });
      state.wasmApi?.formAction?.(m.name, 'click_btn', Number(btn.getAttribute('data-sys-btn')), 0, '');
      lastSysModalSig = '';
    });
  });
  dom.modernSysFooter.querySelector('[data-sys-close]')?.addEventListener('click', () => {
    state.wasmApi?.formAction?.(m.name, 'close', 0, 0, '');
    lastSysModalSig = '';
  });
}

// ============================================================================
// Modern Character Select & Character Creation Controller (PC + Mobile)
// ============================================================================
const CHAR_ROLE_META = [
  { id: 0, name: 'Lance',   desc: 'Espadachim · Caçador · Explorador', letter: 'L', lore: 'Ágil e versátil nos sete mares, domina lâminas duplas, mosquetes e exploração naval.' },
  { id: 1, name: 'Carsise', desc: 'Campeão · Vanguarda Pesada',        letter: 'C', lore: 'Colosso invencível de espada larga, forjado para segurar a linha de frente.' },
  { id: 2, name: 'Phyllis', desc: 'Caçadora · Cruzada · Clériga',      letter: 'P', lore: 'Veloz e letal, combina precisão mortal com magias sagradas e domínio marítimo.' },
  { id: 3, name: 'Ami',     desc: 'Clériga · Mestre dos Mares',        letter: 'A', lore: 'Guardiã mística das marés, mestre em selos arcanos, cura e tempestades.' },
];

let lastCharSelectSig = '';
let lastCharStage = '';
let csLatestData = null;
let ccSelectedCity = 0;
let ccSubmitting = false;

function formatRoleJobLabel(ch) {
  const job = String(ch?.job || 'Novato').trim() || 'Novato';
  const role = String(ch?.role || '').trim();
  const lv = Number(ch?.level || 1);
  return role ? `Nv.${lv} · ${job} (${role})` : `Nv.${lv} · ${job}`;
}

function openLockedSlotModal(slotNumber, unlockedSlots, totalSlots) {
  if (!dom.csSlotModal) return;
  const pct = Math.max(8, Math.min(100, Math.round((unlockedSlots / Math.max(1, totalSlots)) * 100)));
  if (dom.csSlotModalTitle) {
    dom.csSlotModalTitle.textContent = `Slot de Personagem #${slotNumber} · Bloqueado`;
  }
  if (dom.csSlotModalDesc) {
    dom.csSlotModalDesc.innerHTML =
      `Sua conta possui <strong>${unlockedSlots} de ${totalSlots} slots</strong> desbloqueados. ` +
      `Os slots extras (#${unlockedSlots + 1} ao #${totalSlots}) poderão ser liberados diretamente na ` +
      `<strong>Loja do Servidor</strong> (dinheiro real / créditos do portal) assim que a loja for ativada.`;
  }
  if (dom.csSlotModalCount) {
    dom.csSlotModalCount.textContent = `${unlockedSlots} / ${totalSlots}`;
  }
  if (dom.csSlotModalFill) {
    dom.csSlotModalFill.style.width = `${pct}%`;
  }
  dom.csSlotModal.classList.remove('hidden');
}

function openDeleteCharModal(ch) {
  if (!dom.csDeleteModal || !ch) return;
  if (dom.csDelTargetName) dom.csDelTargetName.textContent = ch.name || '';
  if (dom.csDelTargetMeta) dom.csDelTargetMeta.textContent = formatRoleJobLabel(ch);
  if (dom.csDelConfirmInput) {
    dom.csDelConfirmInput.value = '';
    dom.csDelConfirmInput.dataset.expected = ch.name || '';
  }
  if (dom.csDelConfirm) dom.csDelConfirm.disabled = true;
  dom.csDeleteModal.classList.remove('hidden');
  window.setTimeout(() => dom.csDelConfirmInput?.focus?.(), 40);
}

function getCanvasVisibleRect() {
  const canvas = dom.canvas;
  if (!canvas) return { left: 0, top: 0, width: window.innerWidth, height: window.innerHeight };
  const rect = canvas.getBoundingClientRect();
  if (canvas.classList.contains('mobile-fill') || !canvas.width || !canvas.height) {
    return { left: rect.left, top: rect.top, width: rect.width, height: rect.height };
  }
  const srcRatio = canvas.width / canvas.height;
  const dstRatio = rect.width / Math.max(1, rect.height);
  if (dstRatio > srcRatio) {
    const drawW = rect.height * srcRatio;
    return { left: rect.left + (rect.width - drawW) * 0.5, top: rect.top, width: drawW, height: rect.height };
  }
  const drawH = rect.width / srcRatio;
  return { left: rect.left, top: rect.top + (rect.height - drawH) * 0.5, width: rect.width, height: drawH };
}

function syncCharOverlayBounds() {
  const vis = getCanvasVisibleRect();
  for (const el of [dom.charSelectOverlay, dom.charCreateOverlay]) {
    if (!el) continue;
    el.style.left = `${Math.round(vis.left)}px`;
    el.style.top = `${Math.round(vis.top)}px`;
    el.style.width = `${Math.round(vis.width)}px`;
    el.style.height = `${Math.round(vis.height)}px`;
    el.style.right = 'auto';
    el.style.bottom = 'auto';
  }
}

function renderModernCharSelect(data) {
  csLatestData = data;
  syncCharOverlayBounds();
  const chars = Array.isArray(data.characters) ? data.characters : [];
  const totalSlots = Math.max(3, Math.min(9, Number(data.totalSlots || 9)));
  const unlockedSlots = Math.max(1, Math.min(totalSlots, Number(data.unlockedSlots || 3)));
  const lockedSlots = Math.max(0, totalSlots - unlockedSlots);
  const curPage = Math.max(0, Number(data.page || 0));
  const maxPage = Math.max(1, Number(data.maxPage || Math.ceil(totalSlots / 3)));
  const selIdx = Number(data.selectedIndex);
  const selChar = chars.find((c) => c.index === selIdx) || null;

  // Minimal floating top-right OAuth badge & slot pill
  const acctName = state.accountMeta?.displayName || state.user?.name || window.__TOP_AUTOLOGIN__?.username || 'Pirata';
  const provider = (state.accountMeta?.provider || state.user?.provider || '').toLowerCase();
  if (dom.csAccountName) dom.csAccountName.textContent = acctName;
  if (dom.csProviderDot) {
    dom.csProviderDot.classList.toggle('is-discord', provider === 'discord');
    dom.csProviderDot.classList.toggle('is-google', provider === 'google');
  }
  if (dom.csSlotsPill) {
    dom.csSlotsPill.textContent = `${chars.length} / ${unlockedSlots} · ${lockedSlots} bloqueados`;
  }

  // Sleek Top-Center Group Switcher Capsule (1-3 | 4-6 🔒 | 7-9 🔒)
  if (dom.csBtnPrevPage) dom.csBtnPrevPage.disabled = curPage <= 0;
  if (dom.csBtnNextPage) dom.csBtnNextPage.disabled = curPage >= maxPage - 1;
  if (dom.csPagePills) {
    const romans = ['I', 'II', 'III'];
    const tabs = [];
    for (let p = 0; p < maxPage; p++) {
      const sStart = p * 3 + 1;
      const sEnd = Math.min(totalSlots, sStart + 2);
      const isLockedGroup = (sStart - 1) >= unlockedSlots || sEnd > unlockedSlots;
      const lockSvg = isLockedGroup
        ? '<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>'
        : '';
      tabs.push(`
        <button class="cs-group-tab ${p === curPage ? 'active' : ''}" data-cs-page="${p}" type="button" role="tab" aria-selected="${p === curPage ? 'true' : 'false'}">
          <span>${romans[p] || (p + 1)} · ${sStart}–${sEnd}</span>${lockSvg}
        </button>
      `);
    }
    dom.csPagePills.innerHTML = tabs.join('');
    dom.csPagePills.querySelectorAll('[data-cs-page]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = Number(btn.getAttribute('data-cs-page'));
        state.wasmApi?.charSelectSetPage?.(target);
        lastCharSelectSig = '';
      });
    });
  }

  // Minimalist Cinematic Bottom Vignette Bar (NO redundant +Criar, NO rotate buttons!)
  const selOnThisPage = selChar && Math.floor(selChar.index / 3) === curPage;
  if (selOnThisPage) {
    if (dom.csSelName) dom.csSelName.textContent = selChar.name;
    if (dom.csSelMeta) dom.csSelMeta.textContent = formatRoleJobLabel(selChar);
    dom.csCinematicActions?.classList.remove('hidden');
  } else if (curPage * 3 >= unlockedSlots) {
    if (dom.csSelName) dom.csSelName.textContent = `SLOTS ${curPage * 3 + 1} A ${Math.min(totalSlots, curPage * 3 + 3)}`;
    if (dom.csSelMeta) dom.csSelMeta.textContent = 'Toque em uma silhueta 3D para desbloquear na Loja do Servidor';
    dom.csCinematicActions?.classList.add('hidden');
  } else if (chars.length === 0) {
    if (dom.csSelName) dom.csSelName.textContent = 'ARQUIPÉLAGO DX9';
    if (dom.csSelMeta) dom.csSelMeta.textContent = 'Toque em um círculo + no cais para criar seu primeiro pirata';
    dom.csCinematicActions?.classList.add('hidden');
  } else {
    if (dom.csSelName) dom.csSelName.textContent = selChar ? selChar.name : 'ESCOLHA SEU PIRATA';
    if (dom.csSelMeta) dom.csSelMeta.textContent = selChar ? formatRoleJobLabel(selChar) : 'Clique em um personagem no cais';
    dom.csCinematicActions?.classList.toggle('hidden', !selChar);
  }

  // Render the 3 exact floor-circle markers inside the constrained 3D canvas bounds!
  if (!dom.cs3dPedestals) return;
  const pedestals = Array.isArray(data.pedestals) ? data.pedestals : [];
  const nodes = [];
  for (const ped of pedestals) {
    const leftPct = (Number(ped.x ?? 0.5) * 100).toFixed(2);
    if (ped.state === 'occupied') {
      const isSel = Number(ped.charIndex) === selIdx;
      if (isSel) continue;
      const topPct = (Number(ped.headY ?? 0.34) * 100).toFixed(2);
      nodes.push(`
        <button class="cs-spot-marker is-bg-char" data-cs-char="${ped.charIndex}" style="left:${leftPct}%;top:${topPct}%" type="button" title="Selecionar ${escapeHtml(ped.name)}">
          <span class="cs-nameplate-text">${escapeHtml(ped.name)}</span>
          <span class="cs-nameplate-sub">Nv.${Number(ped.level || 1)} · ${escapeHtml(ped.job || 'Novato')}</span>
        </button>
      `);
    } else if (ped.state === 'free') {
      const topPct = (Number(ped.y ?? 0.58) * 100).toFixed(2);
      nodes.push(`
        <button class="cs-spot-marker is-free" data-cs-create="${ped.slotNumber}" style="left:${leftPct}%;top:${topPct}%" type="button" title="Criar personagem no Slot #${ped.slotNumber}">
          <span class="cs-free-orb">+</span>
          <span class="cs-free-whisper">Criar</span>
        </button>
      `);
    } else {
      const topPct = (Number(ped.headY ?? 0.34) * 100).toFixed(2);
      nodes.push(`
        <button class="cs-spot-marker is-locked" data-cs-locked="${ped.slotNumber}" style="left:${leftPct}%;top:${topPct}%" type="button" title="Slot #${ped.slotNumber} · Desbloquear na Loja">
          <span class="cs-lock-pip" aria-hidden="true">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
          </span>
          <span class="cs-lock-whisper">Loja</span>
        </button>
      `);
    }
  }
  dom.cs3dPedestals.innerHTML = nodes.join('');

  dom.cs3dPedestals.querySelectorAll('[data-cs-char]').forEach((btn) => {
    const idx = Number(btn.getAttribute('data-cs-char'));
    btn.addEventListener('click', () => {
      state.wasmApi?.charSelectSelect?.(idx);
      lastCharSelectSig = '';
    });
    btn.addEventListener('dblclick', () => {
      state.wasmApi?.charSelectSelect?.(idx);
      state.wasmApi?.charSelectEnter?.();
    });
  });

  dom.cs3dPedestals.querySelectorAll('[data-cs-create]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const rc = state.wasmApi?.charSelectOpenCreate?.();
      if (rc === -2) {
        openLockedSlotModal(unlockedSlots + 1, unlockedSlots, totalSlots);
      } else {
        lastCharSelectSig = '';
      }
    });
  });

  dom.cs3dPedestals.querySelectorAll('[data-cs-locked]').forEach((btn) => {
    const num = Number(btn.getAttribute('data-cs-locked'));
    btn.addEventListener('click', () => {
      openLockedSlotModal(num, unlockedSlots, totalSlots);
    });
  });
}

function renderModernCharCreate(data) {
  syncCharOverlayBounds();
  const c = data.create || {};
  const roleIdx = Math.max(0, Math.min(3, Number(c.roleIdx ?? 0)));
  const roleInfo = CHAR_ROLE_META[roleIdx] || CHAR_ROLE_META[0];
  if (dom.ccRoleLore) dom.ccRoleLore.textContent = roleInfo.lore || roleInfo.desc;
  if (dom.ccHairLabel) dom.ccHairLabel.textContent = c.hairName || `Estilo #${Number(c.hairIdx || 0)}`;
  if (dom.ccFaceLabel) dom.ccFaceLabel.textContent = c.faceName || `Rosto #${Number(c.faceIdx || 0)}`;
  if (dom.ccSlotBadge) {
    const unlocked = Number(data.unlockedSlots || 3);
    const total = Number(data.totalSlots || 9);
    dom.ccSlotBadge.textContent = `${unlocked} / ${total} slots`;
  }
  dom.ccRoleGrid?.querySelectorAll('[data-cc-role]').forEach((btn) => {
    btn.classList.toggle('active', Number(btn.getAttribute('data-cc-role')) === roleIdx);
  });
  dom.ccCityGrid?.querySelectorAll('[data-cc-city]').forEach((btn) => {
    btn.classList.toggle('active', Number(btn.getAttribute('data-cc-city')) === ccSelectedCity);
  });
}

function pollModernCharSelect() {
  if (!state.running || !state.wasmApi?.getCharSelectState) return;
  const data = state.wasmApi.getCharSelectState();
  if (!data) return;
  const stage = String(data.stage || 'other');
  const inCharFlow = stage === 'selectcha' || stage === 'createcha';

  if (!inCharFlow) {
    if (lastCharStage === 'selectcha' || lastCharStage === 'createcha') {
      document.body.classList.remove('is-charselect-active');
      dom.charSelectOverlay?.classList.add('hidden');
      dom.charCreateOverlay?.classList.add('hidden');
      dom.csSlotModal?.classList.add('hidden');
      dom.csDeleteModal?.classList.add('hidden');
      lastCharSelectSig = '';
      ccSubmitting = false;
    }
    lastCharStage = stage;
    return;
  }

  document.body.classList.add('is-charselect-active');
  if (lastCharStage !== stage) {
    // Cleanly close any in-world overlays when entering selectcha / createcha
    closeAllRpgWindows();
    dom.modernMinimap?.classList.add('hidden');
    dom.modernUnitFrame?.classList.add('hidden');
    dom.modernTargetFrame?.classList.add('hidden');
    dom.csSlotModal?.classList.add('hidden');
    dom.csDeleteModal?.classList.add('hidden');
    lastCharSelectSig = '';
    ccSubmitting = false;
    if (stage === 'createcha') {
      ccSelectedCity = 0;
      if (dom.ccNameInput) dom.ccNameInput.value = '';
      if (dom.ccNameHint) {
        dom.ccNameHint.textContent = 'Use de 3 a 16 caracteres (apenas letras e números, sem espaços).';
        dom.ccNameHint.classList.remove('is-error');
      }
      state.wasmApi?.charCreateCity?.(0);
    }
  }
  lastCharStage = stage;

  dom.charSelectOverlay?.classList.toggle('hidden', stage !== 'selectcha');
  dom.charCreateOverlay?.classList.toggle('hidden', stage !== 'createcha');

  // Ensure server error modals (e.g. duplicate name / busy) always render in modern Obsidian-Gold modal!
  pollModernActiveForms();

  const sig = JSON.stringify([
    stage,
    data.selectedIndex,
    data.page,
    data.maxPage,
    data.unlockedSlots,
    data.totalSlots,
    data.characters,
    data.pedestals?.map((p) => [p.slotNumber, p.state, Math.round((p.x || 0) * 100), Math.round((p.y || 0) * 100), p.name]),
    data.create,
    ccSelectedCity,
    window.innerWidth,
    window.innerHeight,
  ]);
  if (sig !== lastCharSelectSig) {
    lastCharSelectSig = sig;
    if (stage === 'selectcha') {
      renderModernCharSelect(data);
    } else if (stage === 'createcha') {
      renderModernCharCreate(data);
    }
  }
}

function wireModernCharSelectUi() {
  // Top Portal / Exit button
  dom.csBtnPortal?.addEventListener('click', () => {
    state.wasmApi?.charSelectExit?.();
  });

  // Group Switcher Prev/Next buttons + Primary Enter World CTA
  dom.csBtnPrevPage?.addEventListener('click', () => {
    const cur = Math.max(0, Number(csLatestData?.page || 0));
    if (cur > 0) {
      state.wasmApi?.charSelectSetPage?.(cur - 1);
      lastCharSelectSig = '';
    }
  });
  dom.csBtnNextPage?.addEventListener('click', () => {
    const cur = Math.max(0, Number(csLatestData?.page || 0));
    const maxP = Math.max(1, Number(csLatestData?.maxPage || 3));
    if (cur < maxP - 1) {
      state.wasmApi?.charSelectSetPage?.(cur + 1);
      lastCharSelectSig = '';
    }
  });
  window.addEventListener('resize', () => {
    if (document.body.classList.contains('is-charselect-active')) {
      syncCharOverlayBounds();
    }
  });

  dom.csBtnEnter?.addEventListener('click', () => {
    state.wasmApi?.charSelectEnter?.();
  });

  // Delete Character flow (no PIN required!)
  dom.csBtnDelete?.addEventListener('click', () => {
    const chars = Array.isArray(csLatestData?.characters) ? csLatestData.characters : [];
    const sel = chars.find((c) => c.index === Number(csLatestData?.selectedIndex));
    if (sel) openDeleteCharModal(sel);
  });

  const closeDeleteModal = () => dom.csDeleteModal?.classList.add('hidden');
  dom.csDelClose?.addEventListener('click', closeDeleteModal);
  dom.csDelCancel?.addEventListener('click', closeDeleteModal);
  dom.csDeleteModal?.addEventListener('click', (ev) => {
    if (ev.target === dom.csDeleteModal) closeDeleteModal();
  });
  dom.csDelConfirmInput?.addEventListener('input', () => {
    const expected = String(dom.csDelConfirmInput.dataset.expected || '').trim();
    const typed = String(dom.csDelConfirmInput.value || '').trim();
    if (dom.csDelConfirm) {
      dom.csDelConfirm.disabled = !expected || typed.toLowerCase() !== expected.toLowerCase();
    }
  });
  dom.csDelConfirm?.addEventListener('click', () => {
    const expected = String(dom.csDelConfirmInput?.dataset.expected || '').trim();
    const typed = String(dom.csDelConfirmInput?.value || '').trim();
    if (!expected || typed.toLowerCase() !== expected.toLowerCase()) return;
    closeDeleteModal();
    state.wasmApi?.charSelectDelete?.();
    lastCharSelectSig = '';
  });

  // Locked Slot modal close handlers
  const closeSlotModal = () => dom.csSlotModal?.classList.add('hidden');
  dom.csSlotModalClose?.addEventListener('click', closeSlotModal);
  dom.csSlotModalOk?.addEventListener('click', closeSlotModal);
  dom.csSlotModal?.addEventListener('click', (ev) => {
    if (ev.target === dom.csSlotModal) closeSlotModal();
  });

  // 3D Stage Drag-to-Rotate + Click-to-Select Character on Ship
  const wireStageDrag = (zoneEl, onRotate, allowClickForward) => {
    if (!zoneEl) return;
    let dragId = null;
    let startX = 0;
    let lastX = 0;
    let moved = 0;
    zoneEl.addEventListener('pointerdown', (ev) => {
      if (ev.target !== zoneEl) return;
      dragId = ev.pointerId;
      startX = ev.clientX;
      lastX = ev.clientX;
      moved = 0;
      try { zoneEl.setPointerCapture(ev.pointerId); } catch {}
    });
    zoneEl.addEventListener('pointermove', (ev) => {
      if (dragId !== ev.pointerId) return;
      const dx = ev.clientX - lastX;
      lastX = ev.clientX;
      moved += Math.abs(dx);
      if (Math.abs(dx) >= 2) {
        onRotate(dx);
      }
    });
    const endDrag = (ev) => {
      if (dragId !== ev.pointerId) return;
      const wasClick = moved < 8;
      dragId = null;
      if (wasClick && allowClickForward && dom.canvas && state.wasmApi?.onMouseButton) {
        const rect = dom.canvas.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0) {
          const cx = Math.round(((ev.clientX - rect.left) / rect.width) * dom.canvas.width);
          const cy = Math.round(((ev.clientY - rect.top) / rect.height) * dom.canvas.height);
          state.wasmApi.onMouseMove?.(cx, cy, 0, 0);
          state.wasmApi.onMouseButton(0, 1, cx, cy);
          window.setTimeout(() => {
            state.wasmApi?.onMouseButton?.(0, 0, cx, cy);
            lastCharSelectSig = '';
          }, 35);
        }
      }
    };
    zoneEl.addEventListener('pointerup', endDrag);
    zoneEl.addEventListener('pointercancel', endDrag);
  };

  wireStageDrag(dom.csStageDrag, (dx) => {
    state.wasmApi?.charSelectRotate?.(Math.round(dx * 0.75));
  }, true);

  let ccRotAccum = 0;
  wireStageDrag(dom.ccStageDrag, (dx) => {
    ccRotAccum += dx;
    if (Math.abs(ccRotAccum) >= 14) {
      state.wasmApi?.charCreateRotate?.(ccRotAccum > 0 ? 1 : -1);
      ccRotAccum = 0;
    }
  }, false);

  // Character Creation controls (drag-to-rotate directly on 3D hero, zero rotate buttons!)
  const cancelCreate = () => {
    ccSubmitting = false;
    state.wasmApi?.charCreateCancel?.();
    lastCharSelectSig = '';
  };
  dom.ccBtnBack?.addEventListener('click', cancelCreate);
  dom.ccHairPrev?.addEventListener('click', () => { state.wasmApi?.charCreateHair?.(-1); lastCharSelectSig = ''; });
  dom.ccHairNext?.addEventListener('click', () => { state.wasmApi?.charCreateHair?.(1); lastCharSelectSig = ''; });
  dom.ccFacePrev?.addEventListener('click', () => { state.wasmApi?.charCreateFace?.(-1); lastCharSelectSig = ''; });
  dom.ccFaceNext?.addEventListener('click', () => { state.wasmApi?.charCreateFace?.(1); lastCharSelectSig = ''; });

  dom.ccRoleGrid?.querySelectorAll('[data-cc-role]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.getAttribute('data-cc-role'));
      state.wasmApi?.charCreateRole?.(idx);
      lastCharSelectSig = '';
    });
  });

  dom.ccCityGrid?.querySelectorAll('[data-cc-city]').forEach((btn) => {
    btn.addEventListener('click', () => {
      ccSelectedCity = Number(btn.getAttribute('data-cc-city')) || 0;
      state.wasmApi?.charCreateCity?.(ccSelectedCity);
      dom.ccCityGrid.querySelectorAll('[data-cc-city]').forEach((b) => {
        b.classList.toggle('active', Number(b.getAttribute('data-cc-city')) === ccSelectedCity);
      });
    });
  });

  const submitCreate = () => {
    if (ccSubmitting) return;
    const rawName = String(dom.ccNameInput?.value || '').trim();
    if (rawName.length < 3 || rawName.length > 16 || !/^[A-Za-z0-9]+$/.test(rawName)) {
      if (dom.ccNameHint) {
        dom.ccNameHint.textContent = 'Nome inválido: use 3 a 16 letras ou números, sem espaços ou símbolos.';
        dom.ccNameHint.classList.add('is-error');
      }
      dom.ccNameInput?.focus?.();
      return;
    }
    if (dom.ccNameHint) {
      dom.ccNameHint.textContent = 'Criando personagem...';
      dom.ccNameHint.classList.remove('is-error');
    }
    ccSubmitting = true;
    const ok = state.wasmApi?.charCreateSubmit?.(rawName, ccSelectedCity);
    window.setTimeout(() => { ccSubmitting = false; }, 1200);
    if (!ok && dom.ccNameHint) {
      dom.ccNameHint.textContent = 'Nome não permitido pelo servidor. Tente outro nome.';
      dom.ccNameHint.classList.add('is-error');
    }
  };

  dom.ccBtnSubmit?.addEventListener('click', submitCreate);
  dom.ccNameInput?.addEventListener('keydown', (ev) => {
    if (ev.key === 'Enter') {
      ev.preventDefault();
      submitCreate();
    }
  });
}

function renderGenericMirroredForms(forms) {
  const layer = dom.genericFormsLayer;
  if (!layer) return;
  if (!forms || forms.length === 0) {
    layer.innerHTML = '';
    genericPickSlotCtx = null;
    return;
  }

  layer.innerHTML = '';
  for (const f of forms) {
    const sec = document.createElement('section');
    sec.className = 'rpg-float-win rpg-win-generic';
    sec.setAttribute('role', 'dialog');
    sec.setAttribute('aria-label', f.title || f.name);
    const hasOneSlots = (f.slots || []).some((s) => s.kind === 'one');
    const bagItems = (genericPickSlotCtx && genericPickSlotCtx.formName === f.name)
      ? (state.wasmApi?.getBagState?.()?.bag || [])
      : [];

    sec.innerHTML = `
      <header class="rpg-win-header">
        <div class="rpg-win-title">
          <span class="rpg-win-crest" aria-hidden="true">✦</span>
          <h3>${escapeHtml(f.title || f.name)}</h3>
        </div>
        <button class="rpg-win-close" data-gen-close="1" type="button" aria-label="Fechar">×</button>
      </header>
      <div class="rpg-win-body rpg-generic-body">
        <div class="gen-scroll">
          ${(f.pages || []).map((pg) => `
            <div class="rpg-social-tabs">
              ${(pg.titles || []).map((t, ti) => `<button class="rpg-filter-pill${ti === pg.active ? ' active' : ''}" data-gen-page="${pg.compIdx}" data-gen-pidx="${ti}" type="button">${escapeHtml(t)}</button>`).join('')}
            </div>
          `).join('')}
          ${(f.labels || []).length ? `<div class="npc-speech-box">${f.labels.map((l) => `<div>${formatNpcRichText(l.text)}</div>`).join('')}</div>` : ''}
          ${(f.bars || []).map((pb) => `<div class="mtf-hp-track"><div class="mtf-hp-fill" style="width:${Math.max(0, Math.min(100, pb.pos * 100))}%"></div></div>`).join('')}
          ${(f.edits || []).map((ed) => `
            <input class="rpg-social-input" data-gen-edit="${ed.compIdx}" type="${ed.isPass ? 'password' : (ed.isNum ? 'number' : 'text')}" value="${escapeHtml(ed.value || '')}" placeholder="${escapeHtml(ed.name || 'Digite...')}" />
          `).join('')}
          ${(f.checks || []).map((ck) => `
            <label class="gen-check-row"><input type="checkbox" data-gen-chk="${ck.compIdx}"${ck.checked ? ' checked' : ''} /><span>${escapeHtml(ck.label)}</span></label>
          `).join('')}
          ${(f.slots || []).length ? `
            <div class="gen-slots-row">
              ${f.slots.map((sl) => `
                <button class="gen-slot-tile${sl.itemName ? ' filled' : ''}" data-gen-slot-comp="${sl.compIdx}" data-gen-slot-kind="${sl.kind}" data-gen-slot-filled="${sl.itemName ? '1' : '0'}" type="button">
                  ${sl.icon ? `<img alt="" data-ico-file="${escapeHtml(sl.icon)}" />` : (sl.kind === 'one' ? '+' : '📦')}
                  <span>${escapeHtml(sl.itemName || sl.name || 'Slot')}${sl.qty > 1 ? ` ×${sl.qty}` : ''}</span>
                </button>
              `).join('')}
            </div>
          ` : ''}
          ${hasOneSlots && genericPickSlotCtx && genericPickSlotCtx.formName === f.name ? `
            <div class="npc-sec-label">Escolha um item da mochila para colocar no slot:</div>
            <div class="gen-slots-row">
              ${bagItems.length === 0 ? '<div class="rpg-member-meta">Mochila vazia.</div>' : bagItems.map((bi) => `
                <button class="gen-slot-tile filled" data-gen-bag-put="${bi.slot}" type="button">
                  ${bi.icon ? `<img alt="" data-ico-file="${escapeHtml(bi.icon)}" />` : ''}
                  <span>${escapeHtml(bi.name)}</span>
                </button>
              `).join('')}
            </div>
          ` : ''}
          ${(f.lists || []).map((ls) => `
            <div class="npc-option-list">
              ${(ls.rows || []).map((r) => `
                <button class="npc-opt-btn${r.idx === ls.selected ? ' active' : ''}" data-gen-list="${ls.compIdx}" data-gen-row="${r.idx}" type="button">
                  <span class="npc-opt-left"><span>${formatNpcRichText(r.text)}</span></span>
                  <span class="npc-opt-chev">›</span>
                </button>
              `).join('')}
            </div>
          `).join('')}
        </div>
        ${(f.buttons || []).length ? `
          <div class="gen-btn-bar">
            ${f.buttons.map((b) => `<button class="btn ${b.primary ? 'btn-primary' : 'btn-ghost'} btn-xs" style="width:auto;padding:0 12px;height:28px" data-gen-btn="${b.compIdx}" type="button"${b.enabled ? '' : ' disabled'}>${escapeHtml(b.label)}</button>`).join('')}
          </div>
        ` : ''}
      </div>
    `;
    attachCardIcons(sec);

    sec.querySelector('[data-gen-close]')?.addEventListener('click', () => {
      state.wasmApi?.formAction?.(f.name, 'close', 0, 0, '');
      lastGenericFormsSig = '';
    });
    sec.querySelectorAll('[data-gen-page]').forEach((b) => {
      b.addEventListener('click', () => {
        state.wasmApi?.formAction?.(f.name, 'select_page', Number(b.getAttribute('data-gen-page')), Number(b.getAttribute('data-gen-pidx')), '');
        lastGenericFormsSig = '';
      });
    });
    sec.querySelectorAll('[data-gen-edit]').forEach((inp) => {
      inp.addEventListener('input', () => {
        state.wasmApi?.formAction?.(f.name, 'set_edit', Number(inp.getAttribute('data-gen-edit')), 0, inp.value);
      });
    });
    sec.querySelectorAll('[data-gen-chk]').forEach((ck) => {
      ck.addEventListener('change', () => {
        state.wasmApi?.formAction?.(f.name, 'toggle_check', Number(ck.getAttribute('data-gen-chk')), 0, '');
        lastGenericFormsSig = '';
      });
    });
    sec.querySelectorAll('[data-gen-list]').forEach((b) => {
      b.addEventListener('click', () => {
        state.wasmApi?.formAction?.(f.name, 'select_list', Number(b.getAttribute('data-gen-list')), Number(b.getAttribute('data-gen-row')), '');
        lastGenericFormsSig = '';
      });
    });
    sec.querySelectorAll('[data-gen-slot-comp]').forEach((b) => {
      b.addEventListener('click', () => {
        if (b.getAttribute('data-gen-slot-kind') !== 'one') return;
        const cIdx = Number(b.getAttribute('data-gen-slot-comp'));
        if (b.getAttribute('data-gen-slot-filled') === '1') {
          state.wasmApi?.formAction?.(f.name, 'clear_slot', cIdx, 0, '');
          genericPickSlotCtx = null;
        } else {
          genericPickSlotCtx = { formName: f.name, compIdx: cIdx };
        }
        lastGenericFormsSig = '';
        renderGenericMirroredForms(forms);
      });
    });
    sec.querySelectorAll('[data-gen-bag-put]').forEach((b) => {
      b.addEventListener('click', () => {
        if (!genericPickSlotCtx) return;
        state.wasmApi?.formAction?.(f.name, 'put_bag_item', genericPickSlotCtx.compIdx, Number(b.getAttribute('data-gen-bag-put')), '');
        genericPickSlotCtx = null;
        lastGenericFormsSig = '';
      });
    });
    sec.querySelectorAll('[data-gen-btn]').forEach((b) => {
      b.addEventListener('click', () => {
        sec.querySelectorAll('[data-gen-edit]').forEach((inp) => {
          state.wasmApi?.formAction?.(f.name, 'set_edit', Number(inp.getAttribute('data-gen-edit')), 0, inp.value);
        });
        state.wasmApi?.formAction?.(f.name, 'click_btn', Number(b.getAttribute('data-gen-btn')), 0, '');
        lastGenericFormsSig = '';
      });
    });

    layer.appendChild(sec);
  }
}

function renderRpgGuild() {
  if (!dom.rpgGuildContent) return;
  const g = state.wasmApi?.getGuildState?.();
  if (dom.rpgGuildTitle) {
    dom.rpgGuildTitle.textContent = g?.inGuild && g.name ? `Guilda · ${g.name}` : 'Guilda';
  }
  if (!g || !g.inGuild) {
    dom.rpgGuildContent.innerHTML = `
      <div class="rpg-guild-empty">
        <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#e2bc66" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/></svg>
        <h4>Sem Guilda</h4>
        <p>Você ainda não pertence a nenhuma guilda.<br/>Visite o Administrador de Guildas em Argent City, Shaitan ou Icicle para criar ou ingressar em uma guilda.</p>
      </div>
    `;
    return;
  }

  const members = Array.isArray(g.members) ? g.members : [];
  const recruits = Array.isArray(g.recruits) ? g.recruits : [];
  const onlineCount = members.filter((m) => m.online).length;
  const totalCount = Math.max(members.length, Number(g.memberCount) || 0);
  const maxMembers = Number(g.maxMembers) || 0;

  dom.rpgGuildContent.innerHTML = `
    <div class="rpg-guild-hero">
      <div class="rpg-guild-stat">
        <div class="rpg-guild-stat-lbl">Líder</div>
        <div class="rpg-guild-stat-val">${escapeHtml(g.masterName || '—')}</div>
      </div>
      <div class="rpg-guild-stat">
        <div class="rpg-guild-stat-lbl">Membros</div>
        <div class="rpg-guild-stat-val">${onlineCount} on · ${totalCount}${maxMembers > 0 ? `/${maxMembers}` : ''}</div>
      </div>
      <div class="rpg-guild-stat">
        <div class="rpg-guild-stat-lbl">Nível / EXP</div>
        <div class="rpg-guild-stat-val">Nv.${g.level || 1} · ${Number(g.exp || 0).toLocaleString('pt-BR')}</div>
      </div>
    </div>
    <div class="rpg-guild-motto-bar">
      <span style="flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap"><strong>Lema:</strong> ${escapeHtml(g.motto || 'Sem lema definido')}</span>
      ${g.isLeader ? '<button id="btn-guild-edit-motto" class="rpg-mini-act" type="button">Editar</button>' : ''}
    </div>
    <div class="rpg-social-tabs">
      <button class="rpg-filter-pill${mobRpgGuildTab === 'members' ? ' active' : ''}" data-guild-tab="members" type="button">Membros <span class="rpg-tab-cnt">${members.length}</span></button>
      ${g.isManager ? `<button class="rpg-filter-pill${mobRpgGuildTab === 'recruits' ? ' active' : ''}" data-guild-tab="recruits" type="button">Candidatos <span class="rpg-tab-cnt">${recruits.length}</span></button>` : ''}
    </div>
    <div id="rpg-guild-list" class="rpg-guild-members"></div>
    <div class="rpg-guild-footer">
      <button id="btn-guild-chat" class="rpg-mini-act" type="button">Chat da Guilda</button>
      <button id="btn-guild-leave" class="rpg-mini-act danger" type="button">${mobRpgGuildLeaveArmed ? 'Confirmar Saída?' : 'Sair da Guilda'}</button>
    </div>
  `;

  dom.rpgGuildContent.querySelectorAll('[data-guild-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      mobRpgGuildTab = btn.getAttribute('data-guild-tab') || 'members';
      if (mobRpgGuildTab === 'recruits') {
        state.wasmApi?.guildAction?.('refresh_recruits', '', 0);
      }
      renderRpgGuild();
    });
  });

  dom.rpgGuildContent.querySelector('#btn-guild-edit-motto')?.addEventListener('click', () => {
    const next = window.prompt('Novo lema da guilda:', g.motto || '');
    if (next !== null) {
      state.wasmApi?.guildAction?.('motto', next.trim(), 0);
      window.setTimeout(renderRpgGuild, 350);
    }
  });

  dom.rpgGuildContent.querySelector('#btn-guild-chat')?.addEventListener('click', () => {
    closeRpgWindow('guild');
    openChatPrefilled('! ');
  });

  dom.rpgGuildContent.querySelector('#btn-guild-leave')?.addEventListener('click', () => {
    if (!mobRpgGuildLeaveArmed) {
      mobRpgGuildLeaveArmed = true;
      renderRpgGuild();
      return;
    }
    mobRpgGuildLeaveArmed = false;
    state.wasmApi?.guildAction?.('leave', '', 0);
    showToast('Solicitação para sair da guilda enviada.');
    window.setTimeout(renderRpgGuild, 450);
  });

  const listEl = dom.rpgGuildContent.querySelector('#rpg-guild-list');
  if (!listEl) return;

  if (mobRpgGuildTab === 'recruits' && g.isManager) {
    if (recruits.length === 0) {
      listEl.innerHTML = '<div class="rpg-empty">Nenhum pedido de entrada pendente.</div>';
      return;
    }
    for (const r of recruits) {
      const row = document.createElement('div');
      row.className = 'rpg-member-row';
      row.innerHTML = `
        <div class="rpg-member-main">
          <div class="rpg-member-head">
            <span class="rpg-member-name">${escapeHtml(r.name)}</span>
            <span class="rpg-role-tag">Nv.${r.lv}</span>
          </div>
          <div class="rpg-member-meta">${escapeHtml(r.job || 'Aventureiro')}</div>
        </div>
        <div class="rpg-member-actions">
          <button class="rpg-mini-act" data-act="approve" type="button">Aprovar</button>
          <button class="rpg-mini-act danger" data-act="reject" type="button">Recusar</button>
        </div>
      `;
      row.querySelector('[data-act="approve"]')?.addEventListener('click', () => {
        state.wasmApi?.guildAction?.('approve', '', r.id);
        window.setTimeout(renderRpgGuild, 350);
      });
      row.querySelector('[data-act="reject"]')?.addEventListener('click', () => {
        state.wasmApi?.guildAction?.('reject', '', r.id);
        window.setTimeout(renderRpgGuild, 350);
      });
      listEl.appendChild(row);
    }
    return;
  }

  if (members.length === 0) {
    listEl.innerHTML = '<div class="rpg-empty">Lista de membros carregando...</div>';
    return;
  }
  const sorted = [...members].sort((a, b) => Number(b.online) - Number(a.online) || Number(b.isLeader) - Number(a.isLeader));
  for (const m of sorted) {
    const roleTag = m.isLeader ? 'Líder' : (m.isManager ? 'Oficial' : '');
    const row = document.createElement('div');
    row.className = 'rpg-member-row';
    row.innerHTML = `
      <div class="rpg-member-main">
        <div class="rpg-member-head">
          <span class="rpg-status-dot${m.online ? ' online' : ''}"></span>
          <span class="rpg-member-name">${escapeHtml(m.name)}</span>
          ${roleTag ? `<span class="rpg-role-tag">${roleTag}</span>` : ''}
          ${m.lv > 0 ? `<span class="rpg-role-tag">Nv.${m.lv}</span>` : ''}
        </div>
        <div class="rpg-member-meta">${m.online ? 'Online' : 'Offline'}${m.job ? ` · ${escapeHtml(m.job)}` : ''}${m.motto ? ` · "${escapeHtml(m.motto)}"` : ''}</div>
      </div>
      <div class="rpg-member-actions">
        ${m.id !== g.selfId ? '<button class="rpg-mini-act" data-act="whisper" type="button" title="Sussurrar">@</button>' : ''}
        ${m.id !== g.selfId ? '<button class="rpg-mini-act" data-act="party" type="button" title="Convidar Grupo">+Grp</button>' : ''}
        ${g.isManager && !m.isLeader && m.id !== g.selfId ? '<button class="rpg-mini-act danger" data-act="kick" type="button">×</button>' : ''}
      </div>
    `;
    row.querySelector('[data-act="whisper"]')?.addEventListener('click', () => {
      closeRpgWindow('guild');
      openChatPrefilled(`@${m.name} `);
    });
    row.querySelector('[data-act="party"]')?.addEventListener('click', () => {
      state.wasmApi?.socialAction?.('party_invite', m.name, 0);
      showToast(`Convite de grupo enviado para ${m.name}`);
    });
    row.querySelector('[data-act="kick"]')?.addEventListener('click', () => {
      state.wasmApi?.guildAction?.('kick', '', m.id);
      window.setTimeout(renderRpgGuild, 350);
    });
    listEl.appendChild(row);
  }
}

function wireMobileRpgModal() {
  // Close buttons on each individual floating window
  document.querySelectorAll('[data-win-close]').forEach((btn) => {
    btn.addEventListener('click', (ev) => {
      ev.preventDefault();
      ev.stopPropagation();
      const winName = btn.getAttribute('data-win-close');
      if (winName) closeRpgWindow(winName);
    });
  });

  // Social window tabs & quick invite/add actions
  document.querySelectorAll('[data-social-tab]').forEach((btn) => {
    btn.addEventListener('click', (ev) => {
      ev.preventDefault();
      mobRpgSocialTab = btn.getAttribute('data-social-tab') || 'party';
      renderRpgSocial();
    });
  });
  dom.btnSocialPartyInvite?.addEventListener('click', (ev) => {
    ev.preventDefault();
    const name = (dom.rpgSocialInput?.value || '').trim();
    if (!name) { dom.rpgSocialInput?.focus(); return; }
    state.wasmApi?.socialAction?.('party_invite', name, 0);
    showToast(`Convite de grupo enviado para ${name}`);
    dom.rpgSocialInput.value = '';
  });
  dom.btnSocialFriendAdd?.addEventListener('click', (ev) => {
    ev.preventDefault();
    const name = (dom.rpgSocialInput?.value || '').trim();
    if (!name) { dom.rpgSocialInput?.focus(); return; }
    state.wasmApi?.socialAction?.('friend_add', name, 0);
    showToast(`Pedido de amizade enviado para ${name}`);
    dom.rpgSocialInput.value = '';
  });
  dom.mtfClear?.addEventListener('click', (ev) => {
    ev.preventDefault();
    ev.stopPropagation();
    state.wasmApi?.clearTarget?.();
    dom.modernTargetFrame?.classList.add('hidden');
  });
  document.getElementById('rpg-social-form')?.addEventListener('submit', (ev) => {
    ev.preventDefault();
    if (mobRpgSocialTab === 'friends') dom.btnSocialFriendAdd?.click();
    else dom.btnSocialPartyInvite?.click();
  });

  // Bring floating window to front when interacted with + draggable title bars!
  document.querySelectorAll('.rpg-float-win').forEach((winEl) => {
    const winName = winEl.getAttribute('data-rpg-win');
    winEl.addEventListener('pointerdown', () => {
      if (winName) bringRpgWindowToFront(winName);
    });
  });

  document.querySelectorAll('[data-win-drag]').forEach((hdr) => {
    const winName = hdr.getAttribute('data-win-drag');
    let dragging = false;
    let startX = 0, startY = 0, origL = 0, origT = 0;
    hdr.addEventListener('pointerdown', (ev) => {
      if (ev.target.closest('button')) return;
      const winEl = getRpgWinEl(winName);
      if (!winEl) return;
      ev.preventDefault();
      bringRpgWindowToFront(winName);
      const r = winEl.getBoundingClientRect();
      dragging = true;
      startX = ev.clientX;
      startY = ev.clientY;
      origL = r.left;
      origT = r.top;
      winEl.style.left = `${origL}px`;
      winEl.style.top = `${origT}px`;
      winEl.style.right = 'auto';
      winEl.style.bottom = 'auto';
      try { hdr.setPointerCapture?.(ev.pointerId); } catch {}
    });
    hdr.addEventListener('pointermove', (ev) => {
      if (!dragging) return;
      const winEl = getRpgWinEl(winName);
      if (!winEl) return;
      const r = winEl.getBoundingClientRect();
      const nl = Math.max(4, Math.min(window.innerWidth - Math.min(120, r.width), origL + (ev.clientX - startX)));
      const nt = Math.max(4, Math.min(window.innerHeight - 44, origT + (ev.clientY - startY)));
      winEl.style.left = `${nl}px`;
      winEl.style.top = `${nt}px`;
    });
    const endWinDrag = () => {
      if (dragging) {
        dragging = false;
        const winEl = getRpgWinEl(winName);
        if (winEl && !winEl.classList.contains('hidden')) {
          const r = winEl.getBoundingClientRect();
          if (r.width >= 100 && r.height >= 100) {
            const curScale = Number(winEl.dataset.menuScale) || 1;
            saveModernMenuEntry(winName, { scale: curScale, left: r.left, top: r.top });
          }
        }
      }
    };
    hdr.addEventListener('pointerup', endWinDrag);
    hdr.addEventListener('pointercancel', endWinDrag);
  });

  // Direct Dynamic Resizing for ALL Modern Menus (PC & Mobile — NO HUD Editor needed!)
  wireModernMenuResizers();

  // 360-degree drag rotation on the Live 3D Character Preview in Bolsa
  if (dom.bagCharViewport) {
    let rotDrag = false;
    let rotStartX = 0;
    let rotStartYaw = 0;
    dom.bagCharViewport.addEventListener('pointerdown', (ev) => {
      ev.preventDefault();
      rotDrag = true;
      rotStartX = ev.clientX;
      rotStartYaw = bagCharYaw;
      try { dom.bagCharViewport.setPointerCapture?.(ev.pointerId); } catch {}
    });
    dom.bagCharViewport.addEventListener('pointermove', (ev) => {
      if (!rotDrag) return;
      bagCharYaw = rotStartYaw + (ev.clientX - rotStartX) * 1.45;
      renderBagCharPreview(false);
    });
    const endRot = () => { rotDrag = false; };
    dom.bagCharViewport.addEventListener('pointerup', endRot);
    dom.bagCharViewport.addEventListener('pointercancel', endRot);
  }

  // Global pointer listeners for Bag / Equip / TempBag Drag & Drop
  window.addEventListener('pointermove', handleBagDragMove, { passive: true });
  window.addEventListener('pointerup', handleBagDragEnd);
  window.addEventListener('pointercancel', handleBagDragEnd);

  // Storage sub-tabs (Mochila vs Bolsa Temporária)
  document.querySelectorAll('[data-bag-storage]').forEach((btn) => {
    btn.addEventListener('click', (ev) => {
      ev.preventDefault();
      bagStorageTab = btn.getAttribute('data-bag-storage') || 'main';
      document.querySelectorAll('[data-bag-storage]').forEach((b) => {
        b.classList.toggle('active', b === btn);
      });
      renderRpgBag();
    });
  });

  document.querySelectorAll('[data-bag-cat]').forEach((btn) => {
    btn.addEventListener('click', (ev) => {
      ev.preventDefault();
      mobRpgBagFilter = btn.getAttribute('data-bag-cat') || 'all';
      document.querySelectorAll('[data-bag-cat]').forEach((b) => {
        b.classList.toggle('active', b === btn);
      });
      renderRpgBag();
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

  // C++ CForm::Show() / ShowModal() interception callback
  window.__TOP_ON_MODERN_OPEN__ = (target) => {
    if (!state.running) return;
    if (target === 'settings' || target === 'settings:video' || target === 'settings:audio' || target === 'settings:game') {
      const sub = target.includes(':') ? target.split(':')[1] : null;
      if (dom.settingsModal && !dom.settingsModal.classList.contains('hidden') && !sub) {
        dom.settingsModal.classList.add('hidden');
      } else {
        openSettingsModal(sub);
      }
      return;
    }
    if (target === 'map') {
      if (fullMapOpen) closeFullMapModal();
      else openFullMapModal();
      return;
    }
    if (target === 'bag' || target === 'status' || target === 'skills' || target === 'quests') {
      toggleRpgWindow(target);
    }
  };
}

// ============================================================================
// Direct Dynamic Resizing for All Modern Menus (PC & Mobile — Drag Corner Grip
// or 2-Finger Pinch on Floating Menus; Double-Tap/Click Handle to Reset!)
// - Bag/Status/Skills/Quests/Settings use crisp proportional scaling so the
//   3D character preview & equipment slots NEVER squish, clip, or overflow!
// - Full Map resizes true width & height and redraws its HD canvas live!
// ============================================================================
const MODERN_MENU_SIZE_KEY = 'arquipelago_modern_menu_sizes_v2';
const MODERN_MENU_BOUNDS = {
  bag:      { mode: 'scale', minScale: 0.58, maxScale: 1.45, modal: false, getEl: () => dom.winBag },
  status:   { mode: 'scale', minScale: 0.58, maxScale: 1.45, modal: false, getEl: () => dom.winStatus },
  skills:   { mode: 'scale', minScale: 0.58, maxScale: 1.45, modal: false, getEl: () => dom.winSkills },
  quests:   { mode: 'scale', minScale: 0.58, maxScale: 1.45, modal: false, getEl: () => dom.winQuests },
  friends:  { mode: 'scale', minScale: 0.58, maxScale: 1.45, modal: false, getEl: () => dom.winSocial },
  guild:    { mode: 'scale', minScale: 0.58, maxScale: 1.45, modal: false, getEl: () => dom.winGuild },
  npctalk:  { mode: 'scale', minScale: 0.58, maxScale: 1.45, modal: false, getEl: () => dom.winNpcTalk },
  npcshop:  { mode: 'scale', minScale: 0.58, maxScale: 1.45, modal: false, getEl: () => dom.winNpcShop },
  bank:     { mode: 'scale', minScale: 0.58, maxScale: 1.45, modal: false, getEl: () => dom.winBank },
  trade:    { mode: 'scale', minScale: 0.58, maxScale: 1.45, modal: false, getEl: () => dom.winTrade },
  booth:    { mode: 'scale', minScale: 0.58, maxScale: 1.45, modal: false, getEl: () => dom.winBooth },
  settings: { mode: 'scale', minScale: 0.62, maxScale: 1.35, modal: true,  getEl: () => dom.settingsCard },
  fullmap:  { mode: 'box',   minW: 320, minH: 220, modal: true,  getEl: () => dom.fullmapCard },
};

function getModernMenuBucketKey() {
  return isMobileViewport() ? 'mobile' : 'pc';
}

function loadModernMenuSizes() {
  try {
    const raw = localStorage.getItem(MODERN_MENU_SIZE_KEY);
    if (!raw) return { pc: {}, mobile: {} };
    const parsed = JSON.parse(raw);
    return {
      pc: (parsed && typeof parsed.pc === 'object' && parsed.pc) || {},
      mobile: (parsed && typeof parsed.mobile === 'object' && parsed.mobile) || {},
    };
  } catch {
    return { pc: {}, mobile: {} };
  }
}

function saveModernMenuEntry(menuKey, entry) {
  const spec = MODERN_MENU_BOUNDS[menuKey];
  if (!spec) return;
  const store = loadModernMenuSizes();
  const bucket = getModernMenuBucketKey();
  if (!entry) {
    delete store[bucket][menuKey];
  } else if (spec.mode === 'scale') {
    const sc = Number(entry.scale);
    if (!Number.isFinite(sc) || sc < 0.4 || sc > 2.0) return;
    store[bucket][menuKey] = {
      scale: Number(sc.toFixed(3)),
      ...(typeof entry.left === 'number' && Number.isFinite(entry.left) ? { left: Math.round(entry.left) } : {}),
      ...(typeof entry.top === 'number' && Number.isFinite(entry.top) ? { top: Math.round(entry.top) } : {}),
    };
  } else {
    const w = Math.round(Number(entry.w) || 0);
    const h = Math.round(Number(entry.h) || 0);
    if (w < 200 || h < 160) return; // never persist hidden/zero rect!
    store[bucket][menuKey] = { w, h };
  }
  try {
    localStorage.setItem(MODERN_MENU_SIZE_KEY, JSON.stringify(store));
  } catch {}
}

function clampScaleToViewport(el, spec, desiredScale, leftPx, topPx) {
  const vw = Math.max(320, window.innerWidth || 1280);
  const vh = Math.max(200, window.innerHeight || 720);
  const baseW = Math.max(120, el.offsetWidth || 420);
  const baseH = Math.max(120, el.offsetHeight || 280);
  const availW = spec.modal ? vw * 0.96 : Math.max(160, vw - Math.max(4, leftPx) - 4);
  const availH = spec.modal ? vh * 0.94 : Math.max(140, vh - Math.max(4, topPx) - 4);
  const maxFitScale = Math.min(availW / baseW, availH / baseH, spec.maxScale);
  const lo = Math.min(spec.minScale, maxFitScale);
  return Math.max(lo, Math.min(maxFitScale, desiredScale));
}

function applyModernMenuSize(menuKey) {
  const spec = MODERN_MENU_BOUNDS[menuKey];
  if (!spec) return;
  const el = spec.getEl();
  if (!el) return;
  const store = loadModernMenuSizes();
  const entry = store[getModernMenuBucketKey()]?.[menuKey];
  if (!entry) {
    el.classList.remove('user-resized');
    el.style.width = '';
    el.style.height = '';
    el.style.transform = '';
    el.style.transformOrigin = '';
    delete el.dataset.menuScale;
    return;
  }

  const vw = Math.max(320, window.innerWidth || 1280);
  const vh = Math.max(200, window.innerHeight || 720);

  if (spec.mode === 'scale') {
    const rawScale = Number(entry.scale) || 1;
    let left = typeof entry.left === 'number' ? entry.left : null;
    let top = typeof entry.top === 'number' ? entry.top : null;
    const baseW = Math.max(120, el.offsetWidth || 420);
    const baseH = Math.max(120, el.offsetHeight || 280);
    const sc = clampScaleToViewport(el, spec, rawScale, left ?? 16, top ?? 16);
    el.dataset.menuScale = String(sc);
    el.classList.add('user-resized');
    el.style.transformOrigin = spec.modal ? 'center center' : 'top left';
    el.style.transform = Math.abs(sc - 1) < 0.005 ? '' : `scale(${sc.toFixed(3)})`;
    if (!spec.modal && left !== null && top !== null) {
      const visW = baseW * sc;
      const visH = baseH * sc;
      const cl = Math.max(4, Math.min(Math.max(4, vw - visW - 4), left));
      const ct = Math.max(4, Math.min(Math.max(4, vh - Math.min(visH, 80) - 4), top));
      el.style.left = `${Math.round(cl)}px`;
      el.style.top = `${Math.round(ct)}px`;
      el.style.right = 'auto';
      el.style.bottom = 'auto';
    }
    return;
  }

  // Box resize mode (Full Map canvas)
  if (typeof entry.w !== 'number' || typeof entry.h !== 'number' || entry.w < 200 || entry.h < 160) return;
  const maxW = Math.floor(vw * 0.96);
  const maxH = Math.floor(vh * 0.94);
  const w = Math.max(Math.min(spec.minW, maxW), Math.min(maxW, entry.w));
  const h = Math.max(Math.min(spec.minH, maxH), Math.min(maxH, entry.h));
  el.classList.add('user-resized');
  el.style.width = `${w}px`;
  el.style.height = `${h}px`;
}

function resetModernMenuSize(menuKey) {
  const spec = MODERN_MENU_BOUNDS[menuKey];
  if (!spec) return;
  const el = spec.getEl();
  if (!el) return;
  saveModernMenuEntry(menuKey, null);
  el.classList.remove('user-resized');
  el.style.width = '';
  el.style.height = '';
  el.style.transform = '';
  el.style.transformOrigin = '';
  delete el.dataset.menuScale;
  if (!spec.modal) {
    el.style.left = '';
    el.style.top = '';
    el.style.right = '';
    el.style.bottom = '';
  }
  if (menuKey === 'fullmap' && fullMapOpen) renderFullMap(false);
  if (menuKey === 'bag' && openRpgWindows.has('bag')) renderBagCharPreview(false);
}

function clampAllOpenModernMenus() {
  for (const key of Object.keys(MODERN_MENU_BOUNDS)) {
    const spec = MODERN_MENU_BOUNDS[key];
    const el = spec.getEl();
    if (!el || !el.classList.contains('user-resized')) continue;
    applyModernMenuSize(key);
  }
  if (fullMapOpen) renderFullMap(false);
}

function wireModernMenuResizers() {
  document.querySelectorAll('[data-resize-win]').forEach((handle) => {
    const menuKey = handle.getAttribute('data-resize-win');
    const spec = MODERN_MENU_BOUNDS[menuKey];
    if (!spec) return;

    let resizing = false;
    let startX = 0, startY = 0, startW = 0, startH = 0, origL = 0, origT = 0, startScale = 1;
    let moved = false;
    let lastTapMs = 0;
    let rafPending = false;

    handle.addEventListener('pointerdown', (ev) => {
      const el = spec.getEl();
      if (!el) return;
      ev.preventDefault();
      ev.stopPropagation();

      const now = performance.now();
      if (now - lastTapMs < 320) {
        lastTapMs = 0;
        resetModernMenuSize(menuKey);
        return;
      }
      lastTapMs = now;

      if (!spec.modal) bringRpgWindowToFront(menuKey);
      const r = el.getBoundingClientRect();
      resizing = true;
      moved = false;
      startX = ev.clientX;
      startY = ev.clientY;
      startW = r.width;
      startH = r.height;
      origL = r.left;
      origT = r.top;
      startScale = Number(el.dataset.menuScale) || 1;

      el.classList.add('user-resized', 'is-resizing');
      if (spec.mode === 'scale') {
        el.style.transformOrigin = spec.modal ? 'center center' : 'top left';
        if (!spec.modal) {
          el.style.left = `${Math.round(origL)}px`;
          el.style.top = `${Math.round(origT)}px`;
          el.style.right = 'auto';
          el.style.bottom = 'auto';
        }
      } else {
        el.style.width = `${Math.round(startW)}px`;
        el.style.height = `${Math.round(startH)}px`;
      }
      try { handle.setPointerCapture?.(ev.pointerId); } catch {}
    });

    handle.addEventListener('pointermove', (ev) => {
      if (!resizing) return;
      const el = spec.getEl();
      if (!el) return;
      ev.preventDefault();
      ev.stopPropagation();
      const dx = ev.clientX - startX;
      const dy = ev.clientY - startY;
      if (Math.hypot(dx, dy) > 4) moved = true;

      if (spec.mode === 'scale') {
        const mult = spec.modal ? 2 : 1;
        const baseDiag = Math.max(180, Math.hypot(el.offsetWidth || 420, el.offsetHeight || 280));
        // Project pointer movement along diagonal (1, 1) for intuitive corner drag scaling!
        const projDelta = ((dx + dy) * 0.7071 * mult) / baseDiag;
        const desired = startScale + projDelta;
        const nextScale = clampScaleToViewport(el, spec, desired, origL, origT);
        el.dataset.menuScale = String(nextScale);
        el.style.transform = `scale(${nextScale.toFixed(3)})`;
        return;
      }

      const vw = Math.max(320, window.innerWidth || 1280);
      const vh = Math.max(200, window.innerHeight || 720);
      const mult = spec.modal ? 2 : 1;
      const maxW = Math.floor(vw * 0.96);
      const maxH = Math.floor(vh * 0.94);
      const minW = Math.min(spec.minW, maxW);
      const minH = Math.min(spec.minH, maxH);
      const nextW = Math.round(Math.max(minW, Math.min(maxW, startW + dx * mult)));
      const nextH = Math.round(Math.max(minH, Math.min(maxH, startH + dy * mult)));
      el.style.width = `${nextW}px`;
      el.style.height = `${nextH}px`;

      if (menuKey === 'fullmap' && fullMapOpen && !rafPending) {
        rafPending = true;
        requestAnimationFrame(() => {
          rafPending = false;
          if (fullMapOpen) renderFullMap(false);
        });
      }
    });

    const endResize = (ev) => {
      if (!resizing) return;
      resizing = false;
      const el = spec.getEl();
      if (!el) return;
      el.classList.remove('is-resizing');
      if (moved && !el.classList.contains('hidden')) {
        lastTapMs = 0;
        if (spec.mode === 'scale') {
          const sc = Number(el.dataset.menuScale) || 1;
          const r = el.getBoundingClientRect();
          saveModernMenuEntry(menuKey, spec.modal
            ? { scale: sc }
            : { scale: sc, left: r.left, top: r.top });
        } else {
          const r = el.getBoundingClientRect();
          saveModernMenuEntry(menuKey, { w: r.width, h: r.height });
          if (menuKey === 'fullmap' && fullMapOpen) renderFullMap(false);
        }
      }
      try { handle.releasePointerCapture?.(ev.pointerId); } catch {}
    };

    handle.addEventListener('pointerup', endResize);
    handle.addEventListener('pointercancel', endResize);
  });

  // Mobile 2-finger pinch-to-resize directly on floating RPG windows (proportional scale!)
  document.querySelectorAll('.rpg-float-win').forEach((winEl) => {
    const menuKey = winEl.getAttribute('data-rpg-win');
    const spec = MODERN_MENU_BOUNDS[menuKey];
    if (!spec || spec.mode !== 'scale') return;
    let pinchStartDist = 0;
    let pinchStartScale = 1;
    let pinchOrigL = 0, pinchOrigT = 0;
    let pinchActive = false;

    winEl.addEventListener('touchstart', (ev) => {
      if (ev.touches.length === 2) {
        ev.preventDefault();
        const t0 = ev.touches[0], t1 = ev.touches[1];
        pinchStartDist = Math.max(20, Math.hypot(t1.clientX - t0.clientX, t1.clientY - t0.clientY));
        const r = winEl.getBoundingClientRect();
        pinchStartScale = Number(winEl.dataset.menuScale) || 1;
        pinchOrigL = r.left;
        pinchOrigT = r.top;
        pinchActive = true;
        winEl.classList.add('user-resized', 'is-resizing');
        winEl.style.transformOrigin = 'top left';
        winEl.style.left = `${Math.round(r.left)}px`;
        winEl.style.top = `${Math.round(r.top)}px`;
        winEl.style.right = 'auto';
        winEl.style.bottom = 'auto';
      }
    }, { passive: false });

    winEl.addEventListener('touchmove', (ev) => {
      if (!pinchActive || ev.touches.length !== 2) return;
      ev.preventDefault();
      const t0 = ev.touches[0], t1 = ev.touches[1];
      const curDist = Math.hypot(t1.clientX - t0.clientX, t1.clientY - t0.clientY);
      const ratio = curDist / pinchStartDist;
      const nextScale = clampScaleToViewport(winEl, spec, pinchStartScale * ratio, pinchOrigL, pinchOrigT);
      winEl.dataset.menuScale = String(nextScale);
      winEl.style.transform = `scale(${nextScale.toFixed(3)})`;
    }, { passive: false });

    const endPinch = (ev) => {
      if (!pinchActive || ev.touches.length >= 2) return;
      pinchActive = false;
      winEl.classList.remove('is-resizing');
      if (!winEl.classList.contains('hidden')) {
        const sc = Number(winEl.dataset.menuScale) || 1;
        const r = winEl.getBoundingClientRect();
        if (r.width >= 100 && r.height >= 100) {
          saveModernMenuEntry(menuKey, { scale: sc, left: r.left, top: r.top });
        }
      }
    };
    winEl.addEventListener('touchend', endPinch);
    winEl.addEventListener('touchcancel', endPinch);
  });

  window.addEventListener('resize', clampAllOpenModernMenus);
  window.addEventListener('orientationchange', () => window.setTimeout(clampAllOpenModernMenus, 150));
}

// ============================================================================
// Modern Handcrafted Obsidian-Brass Player Unit Frame (Portrait + HP/SP/EXP)
// ============================================================================
let lastMufPortraitKey = '';
function refreshModernUnitFrame(inWorld) {
  if (!dom.modernUnitFrame) return;
  const enabled = state.settings?.modernUnitFrame !== false && inWorld;
  dom.modernUnitFrame.classList.toggle('hidden', !enabled);
  if (enabled) renderModernUnitFrame();
}

function renderModernUnitFrame() {
  if (!dom.modernUnitFrame || !state.wasmApi?.getCharStatus) return;
  const st = state.wasmApi.getCharStatus();
  if (!st || !st.ok) return;
  const hpPct = Math.max(0, Math.min(100, (st.hp / Math.max(1, st.maxHp)) * 100));
  const spPct = Math.max(0, Math.min(100, (st.sp / Math.max(1, st.maxSp)) * 100));
  const expPct = Math.max(0, Math.min(100, Math.round((st.exp / Math.max(1, st.expMax)) * 100)));

  if (dom.mufName) dom.mufName.textContent = st.name || 'Pirata';
  if (dom.mufJob) dom.mufJob.textContent = st.job || 'Novato';
  if (dom.mufLevel) dom.mufLevel.textContent = String(st.lv || 1);
  if (dom.mufHpFill) dom.mufHpFill.style.width = `${hpPct.toFixed(1)}%`;
  if (dom.mufHpText) dom.mufHpText.textContent = `${st.hp} / ${st.maxHp}`;
  if (dom.mufSpFill) dom.mufSpFill.style.width = `${spPct.toFixed(1)}%`;
  if (dom.mufSpText) dom.mufSpText.textContent = `${st.sp} / ${st.maxSp}`;
  if (dom.mufXpFill) dom.mufXpFill.style.width = `${expPct}%`;
  if (dom.mufXpText) dom.mufXpText.textContent = `${expPct}%`;

  const tid = Math.max(1, Math.min(4, Number(st.typeId) || 1));
  const pKey = `texture/ui/HEAD/${tid}.tga`;
  if (dom.mufPortraitImg && lastMufPortraitKey !== pKey) {
    lastMufPortraitKey = pKey;
    requestGameIconUrl(pKey, (url) => {
      if (url && dom.mufPortraitImg) dom.mufPortraitImg.src = url;
    });
  }
}

// ============================================================================
// Modern Minimap & Modern Full Map Engines (Real CMiniPack Tiles + Live Radar)
// ============================================================================
const mapTileBitmapCache = new Map(); // key: `${mapFile}:${tx}:${ty}` -> ImageBitmap | 'miss' | 'pending'
const mapOverviewCache = new Map();   // mapFile -> HTMLImageElement | 'miss'
let minimapZoom = 1.25;
let fullMapOpen = false;
let fullMapCamX = 2200;
let fullMapCamY = 2700;
let fullMapZoom = 0.72; // pixels per game unit (tile = 40 units)
let fullMapPin = null;  // { x, y }
let fullMapLastState = null;

function requestMapOverviewImage(mapFile) {
  if (!mapFile) return null;
  const key = mapFile.toLowerCase();
  if (mapOverviewCache.has(key)) {
    const v = mapOverviewCache.get(key);
    return v === 'miss' || v === 'pending' ? null : v;
  }
  mapOverviewCache.set(key, 'pending');
  const img = new Image();
  img.crossOrigin = 'anonymous';
  img.onload = () => {
    mapOverviewCache.set(key, img);
    if (fullMapOpen) renderFullMap();
  };
  img.onerror = () => {
    mapOverviewCache.set(key, 'miss');
  };
  const baseRoot = SITE_ROOT.endsWith('/') ? SITE_ROOT : `${SITE_ROOT}/`;
  img.src = `${baseRoot}assets/maps/${encodeURIComponent(key)}_minimap.webp`;
  return null;
}

let fullMapRedrawScheduled = false;
function scheduleFullMapRedraw() {
  if (!fullMapOpen || fullMapRedrawScheduled) return;
  fullMapRedrawScheduled = true;
  requestAnimationFrame(() => {
    fullMapRedrawScheduled = false;
    if (fullMapOpen) renderFullMap(false);
  });
}

function getOrLoadMapTile(mapFile, tx, ty) {
  if (!mapFile || tx < 0 || ty < 0) return null;
  const key = `${mapFile}:${tx}:${ty}`;
  const existing = mapTileBitmapCache.get(key);
  if (existing) {
    return (existing === 'miss' || existing === 'pending') ? null : existing;
  }
  const bytes = state.wasmApi?.readMapTileBytes?.(tx, ty);
  if (!bytes || bytes.length < 32) {
    mapTileBitmapCache.set(key, 'miss');
    return null;
  }
  mapTileBitmapCache.set(key, 'pending');
  const blob = new Blob([bytes], { type: 'image/bmp' });
  if (typeof createImageBitmap === 'function') {
    createImageBitmap(blob)
      .then((bmp) => {
        mapTileBitmapCache.set(key, bmp);
        if (mapTileBitmapCache.size > 1400) {
          const oldest = mapTileBitmapCache.keys().next().value;
          const oldVal = mapTileBitmapCache.get(oldest);
          if (oldVal && typeof oldVal.close === 'function') oldVal.close();
          mapTileBitmapCache.delete(oldest);
        }
        if (fullMapOpen) scheduleFullMapRedraw();
      })
      .catch(() => mapTileBitmapCache.set(key, 'miss'));
  } else {
    const url = URL.createObjectURL(blob);
    const img = new Image();
    img.onload = () => {
      mapTileBitmapCache.set(key, img);
      URL.revokeObjectURL(url);
      if (fullMapOpen) scheduleFullMapRedraw();
    };
    img.onerror = () => {
      mapTileBitmapCache.set(key, 'miss');
      URL.revokeObjectURL(url);
    };
    img.src = url;
  }
  return null;
}

function drawPlayerAndCone(ctx, sx, sy, playerYawDeg, camYawDeg, scale = 1.0) {
  // 1. Translucent Camera Field-of-View Vision Cone
  const camRad = (camYawDeg * Math.PI) / 180;
  const coneLen = 46 * scale;
  const halfFov = 0.56; // ~32 deg each side
  ctx.save();
  ctx.translate(sx, sy);
  const grad = ctx.createRadialGradient(0, 0, 2, 0, 0, coneLen);
  grad.addColorStop(0, 'rgba(72, 224, 255, 0.36)');
  grad.addColorStop(0.65, 'rgba(72, 224, 255, 0.14)');
  grad.addColorStop(1, 'rgba(72, 224, 255, 0.0)');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.arc(0, 0, coneLen, camRad - halfFov, camRad + halfFov);
  ctx.closePath();
  ctx.fill();

  // Subtle cone edge lines
  ctx.strokeStyle = 'rgba(130, 236, 255, 0.42)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(Math.cos(camRad - halfFov) * coneLen * 0.82, Math.sin(camRad - halfFov) * coneLen * 0.82);
  ctx.moveTo(0, 0);
  ctx.lineTo(Math.cos(camRad + halfFov) * coneLen * 0.82, Math.sin(camRad + halfFov) * coneLen * 0.82);
  ctx.stroke();

  // 2. Crisp Glowing Directional Player Arrow (ToP yaw=0 points North/-Y, clockwise)
  const pRad = ((playerYawDeg - 90) * Math.PI) / 180;
  ctx.rotate(pRad);
  const r = 7.5 * scale;
  ctx.shadowColor = 'rgba(56, 232, 255, 0.85)';
  ctx.shadowBlur = 7;
  ctx.fillStyle = '#38e8ff';
  ctx.strokeStyle = '#071426';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(r * 1.25, 0);
  ctx.lineTo(-r * 0.85, -r * 0.78);
  ctx.lineTo(-r * 0.35, 0);
  ctx.lineTo(-r * 0.85, r * 0.78);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Bright center highlight dot
  ctx.shadowBlur = 0;
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(0, 0, 1.8 * scale, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function refreshModernMinimapVisibility(inWorld) {
  if (!dom.modernMinimap) return;
  const enabled = Boolean(state.settings?.modernMinimap) && inWorld;
  dom.modernMinimap.classList.toggle('hidden', !enabled);
}

function renderModernMinimap() {
  const canvas = dom.modernMinimapCanvas;
  if (!canvas || !state.wasmApi?.getMapState) return;
  const st = state.wasmApi.getMapState();
  if (!st || !st.ok) return;

  if (dom.mmMapName) dom.mmMapName.textContent = st.mapName || st.mapFile || 'Mapa';
  if (dom.mmCoords) dom.mmCoords.textContent = `${Math.round(st.px)}, ${Math.round(st.py)}`;
  dom.btnMmStopNav?.classList.toggle('hidden', !st.autoWalk);

  const wrap = dom.mmRadarWrap;
  const cssW = Math.max(120, Math.round(wrap?.clientWidth || 164));
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  const pxW = Math.round(cssW * dpr);
  if (canvas.width !== pxW || canvas.height !== pxW) {
    canvas.width = pxW;
    canvas.height = pxW;
  }

  const ctx = canvas.getContext('2d');
  ctx.save();
  ctx.scale(dpr, dpr);

  const half = cssW * 0.5;
  const tileUnits = st.tileSize || 40;
  const pxPerUnit = (cssW / 160) * minimapZoom; // default ~160 game units visible across radar
  const tilePx = tileUnits * pxPerUnit;

  // Deep ocean background
  ctx.fillStyle = '#071529';
  ctx.fillRect(0, 0, cssW, cssW);

  // Draw optional overview underneath for seamless coverage
  const ov = requestMapOverviewImage(st.mapFile);
  if (ov) {
    const ox = half - st.px * pxPerUnit;
    const oy = half - st.py * pxPerUnit;
    ctx.drawImage(ov, ox, oy, st.mapW * pxPerUnit, st.mapH * pxPerUnit);
  }

  // Draw real CMiniPack high-res tiles covering the radar window
  const minTx = Math.max(0, Math.floor((st.px - half / pxPerUnit) / tileUnits) - 1);
  const maxTx = Math.floor((st.px + half / pxPerUnit) / tileUnits) + 1;
  const minTy = Math.max(0, Math.floor((st.py - half / pxPerUnit) / tileUnits) - 1);
  const maxTy = Math.floor((st.py + half / pxPerUnit) / tileUnits) + 1;
  for (let ty = minTy; ty <= maxTy; ty++) {
    for (let tx = minTx; tx <= maxTx; tx++) {
      const bmp = getOrLoadMapTile(st.mapFile, tx, ty);
      if (!bmp) continue;
      const dx = half + (tx * tileUnits - st.px) * pxPerUnit;
      const dy = half + (ty * tileUnits - st.py) * pxPerUnit;
      ctx.drawImage(bmp, dx, dy, tilePx + 0.6, tilePx + 0.6);
    }
  }

  // Subtle modern tactical range ring
  ctx.strokeStyle = 'rgba(230, 186, 97, 0.18)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.arc(half, half, half * 0.58, 0, Math.PI * 2);
  ctx.stroke();

  // Active auto-walk route line & pin
  if (st.autoWalk && st.targetX >= 0 && st.targetY >= 0) {
    const tx = half + (st.targetX - st.px) * pxPerUnit;
    const ty = half + (st.targetY - st.py) * pxPerUnit;
    ctx.save();
    ctx.setLineDash([4, 3]);
    ctx.strokeStyle = '#ffe07d';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(half, half);
    ctx.lineTo(tx, ty);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = '#ffe07d';
    ctx.strokeStyle = '#121004';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(tx, ty, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  // Entities (monsters, players, party, portals, NPCs on top)
  for (const ent of st.entities || []) {
    const ex = half + (ent.x - st.px) * pxPerUnit;
    const ey = half + (ent.y - st.py) * pxPerUnit;
    if (ex < -6 || ex > cssW + 6 || ey < -6 || ey > cssW + 6) continue;
    ctx.save();
    if (ent.kind === 'npc') {
      ctx.fillStyle = '#ffd859';
      ctx.strokeStyle = '#181002';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(ex, ey - 4.2);
      ctx.lineTo(ex + 3.6, ey);
      ctx.lineTo(ex, ey + 4.2);
      ctx.lineTo(ex - 3.6, ey);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else if (ent.kind === 'portal') {
      ctx.strokeStyle = '#d38cff';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.arc(ex, ey, 4.2, 0, Math.PI * 2);
      ctx.stroke();
    } else {
      ctx.fillStyle = ent.kind === 'party' ? '#45e88a'
                    : ent.kind === 'monster' ? '#ff5b6b'
                    : ent.kind === 'resource' ? '#ffa940'
                    : '#5ad8ff';
      ctx.strokeStyle = 'rgba(5,12,24,0.85)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(ex, ey, ent.kind === 'party' ? 3.5 : 2.6, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
    ctx.restore();
  }

  // Player indicator + Camera Vision Cone
  drawPlayerAndCone(ctx, half, half, st.playerYaw || 0, st.camYaw || 0, 1.0);

  // Soft edge vignette for high contrast
  const vig = ctx.createRadialGradient(half, half, half * 0.72, half, half, half);
  vig.addColorStop(0, 'rgba(0,0,0,0)');
  vig.addColorStop(1, 'rgba(3,10,20,0.42)');
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, cssW, cssW);
  ctx.restore();
}

function openFullMapModal() {
  if (!dom.modernFullmapModal || !state.running) return;
  const st = state.wasmApi?.getMapState?.();
  if (st && st.ok) {
    fullMapLastState = st;
    fullMapCamX = st.px;
    fullMapCamY = st.py;
  }
  fullMapPin = null;
  fullMapOpen = true;
  dom.modernFullmapModal.classList.remove('hidden');
  applyModernMenuSize('fullmap');
  if (isMobileViewport() && dom.fullmapSidebar) {
    dom.fullmapSidebar.classList.add('hidden');
  }
  renderFullMap(true);
}

function closeFullMapModal() {
  fullMapOpen = false;
  dom.modernFullmapModal?.classList.add('hidden');
  if (state.running) dom.canvas.focus({ preventScroll: true });
}

function fullMapScreenToWorld(clientX, clientY) {
  const wrap = dom.fullmapCanvasWrap;
  if (!wrap) return { x: 0, y: 0 };
  const r = wrap.getBoundingClientRect();
  const sx = clientX - r.left;
  const sy = clientY - r.top;
  const wx = fullMapCamX + (sx - r.width * 0.5) / fullMapZoom;
  const wy = fullMapCamY + (sy - r.height * 0.5) / fullMapZoom;
  return { x: Math.round(wx), y: Math.round(wy) };
}

function renderFullMapSidebar(st) {
  if (!dom.fullmapPoiList) return;
  const pois = (st.entities || [])
    .filter((e) => e.kind === 'npc' || e.kind === 'portal' || e.kind === 'party')
    .sort((a, b) => {
      const da = Math.hypot(a.x - st.px, a.y - st.py);
      const db = Math.hypot(b.x - st.px, b.y - st.py);
      return da - db;
    });
  if (pois.length === 0) {
    dom.fullmapPoiList.innerHTML = '<div class="rpg-empty" style="padding:14px 6px;font-size:.74rem">Nenhum NPC ou portal visível por perto.</div>';
    return;
  }
  dom.fullmapPoiList.innerHTML = '';
  for (const p of pois.slice(0, 40)) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'fullmap-poi-btn';
    const ico = p.kind === 'portal' ? hudIco('portal', 13) : p.kind === 'party' ? hudIco('users', 13) : hudIco('star', 13);
    btn.innerHTML = `
      <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${ico} ${escapeHtml(p.name || 'NPC')}</span>
      <span class="fullmap-poi-coord">${Math.round(p.x)},${Math.round(p.y)}</span>
    `;
    btn.addEventListener('click', (ev) => {
      ev.preventDefault();
      const wx = Math.round(p.x);
      const wy = Math.round(p.y);
      fullMapCamX = wx;
      fullMapCamY = wy;
      fullMapPin = { x: wx, y: wy, label: p.name || '' };
      state.wasmApi?.mapWalkTo?.(wx, wy);
      updateFullMapFooter();
      renderFullMap();
    });
    dom.fullmapPoiList.appendChild(btn);
  }
}

function updateFullMapFooter() {
  const st = fullMapLastState;
  dom.btnFmStopWalk?.classList.toggle('hidden', !(st && st.autoWalk));
  if (fullMapPin) {
    if (dom.fullmapCursorInfo) {
      dom.fullmapCursorInfo.textContent = `Caminhando até ${fullMapPin.label ? `${fullMapPin.label} ` : ''}(${fullMapPin.x}, ${fullMapPin.y})`;
    }
  } else {
    if (dom.fullmapCursorInfo) {
      dom.fullmapCursorInfo.textContent = 'Clique ou toque no mapa para caminhar · Arraste para mover · Pinça para zoom';
    }
  }
}

function renderFullMap(rebuildSidebar = false) {
  if (!fullMapOpen || !dom.fullmapCanvas || !dom.fullmapCanvasWrap) return;
  const st = state.wasmApi?.getMapState?.();
  if (!st || !st.ok) return;
  fullMapLastState = st;

  if (dom.fullmapTitle) dom.fullmapTitle.textContent = st.mapName || st.mapFile || 'Mapa';
  if (dom.fullmapPlayerPos) dom.fullmapPlayerPos.textContent = `Você: (${Math.round(st.px)}, ${Math.round(st.py)}) · ${st.mapW}×${st.mapH}`;
  updateFullMapFooter();
  if (rebuildSidebar) renderFullMapSidebar(st);

  const wrap = dom.fullmapCanvasWrap;
  const cssW = Math.max(200, Math.round(wrap.clientWidth || 640));
  const cssH = Math.max(160, Math.round(wrap.clientHeight || 420));
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  if (dom.fullmapCanvas.width !== Math.round(cssW * dpr) || dom.fullmapCanvas.height !== Math.round(cssH * dpr)) {
    dom.fullmapCanvas.width = Math.round(cssW * dpr);
    dom.fullmapCanvas.height = Math.round(cssH * dpr);
  }

  const ctx = dom.fullmapCanvas.getContext('2d');
  ctx.save();
  ctx.scale(dpr, dpr);

  ctx.fillStyle = '#051020';
  ctx.fillRect(0, 0, cssW, cssH);

  const halfW = cssW * 0.5;
  const halfH = cssH * 0.5;
  const tileUnits = st.tileSize || 40;
  const tilePx = tileUnits * fullMapZoom;

  // Seamless ocean fill inside the map bounds so empty ocean tiles blend naturally
  ctx.fillStyle = '#123d75';
  ctx.fillRect(
    halfW + (0 - fullMapCamX) * fullMapZoom,
    halfH + (0 - fullMapCamY) * fullMapZoom,
    st.mapW * fullMapZoom,
    st.mapH * fullMapZoom,
  );

  // Map overview background if available
  const ov = requestMapOverviewImage(st.mapFile);
  if (ov) {
    const ox = halfW + (0 - fullMapCamX) * fullMapZoom;
    const oy = halfH + (0 - fullMapCamY) * fullMapZoom;
    ctx.drawImage(ov, ox, oy, st.mapW * fullMapZoom, st.mapH * fullMapZoom);
  }

  // Real high-resolution CMiniPack tiles across visible bounds
  const minTx = Math.max(0, Math.floor((fullMapCamX - halfW / fullMapZoom) / tileUnits) - 1);
  const maxTx = Math.min(Math.ceil(st.mapW / tileUnits), Math.floor((fullMapCamX + halfW / fullMapZoom) / tileUnits) + 1);
  const minTy = Math.max(0, Math.floor((fullMapCamY - halfH / fullMapZoom) / tileUnits) - 1);
  const maxTy = Math.min(Math.ceil(st.mapH / tileUnits), Math.floor((fullMapCamY + halfH / fullMapZoom) / tileUnits) + 1);
  const totalVisTiles = (maxTx - minTx + 1) * (maxTy - minTy + 1);
  if (totalVisTiles <= 1600) {
    // Load at most 48 new uncached tiles per frame so dragging/opening stays silky smooth
    let newLoads = 0;
    for (let ty = minTy; ty <= maxTy; ty++) {
      for (let tx = minTx; tx <= maxTx; tx++) {
        const key = `${st.mapFile}:${tx}:${ty}`;
        const cached = mapTileBitmapCache.get(key);
        let bmp = (cached && cached !== 'miss' && cached !== 'pending') ? cached : null;
        if (!cached && newLoads < 48) {
          newLoads++;
          bmp = getOrLoadMapTile(st.mapFile, tx, ty);
        }
        if (!bmp) continue;
        const dx = halfW + (tx * tileUnits - fullMapCamX) * fullMapZoom;
        const dy = halfH + (ty * tileUnits - fullMapCamY) * fullMapZoom;
        ctx.drawImage(bmp, dx, dy, tilePx + 0.6, tilePx + 0.6);
      }
    }
    if (newLoads > 0) scheduleFullMapRedraw();
  } else if (!ov) {
    // Zoomed-out fallback without overview image: NEVER clip to a tiny 20x14 box — draw ALL cached tiles
    // across the full visible map bounds and progressively stream remaining tiles!
    let newLoads = 0;
    for (let ty = minTy; ty <= maxTy; ty++) {
      for (let tx = minTx; tx <= maxTx; tx++) {
        const key = `${st.mapFile}:${tx}:${ty}`;
        const cached = mapTileBitmapCache.get(key);
        let bmp = (cached && cached !== 'miss' && cached !== 'pending') ? cached : null;
        if (!cached && newLoads < 60) {
          newLoads++;
          bmp = getOrLoadMapTile(st.mapFile, tx, ty);
        }
        if (!bmp) continue;
        const dx = halfW + (tx * tileUnits - fullMapCamX) * fullMapZoom;
        const dy = halfH + (ty * tileUnits - fullMapCamY) * fullMapZoom;
        ctx.drawImage(bmp, dx, dy, tilePx + 0.8, tilePx + 0.8);
      }
    }
    if (newLoads > 0) scheduleFullMapRedraw();
  }

  // Subtle coordinate grid lines every 200 units
  ctx.strokeStyle = 'rgba(145, 186, 224, 0.1)';
  ctx.lineWidth = 1;
  const step = fullMapZoom < 0.3 ? 400 : 200;
  const gx0 = Math.max(0, Math.floor((fullMapCamX - halfW / fullMapZoom) / step) * step);
  const gx1 = Math.min(st.mapW, Math.ceil((fullMapCamX + halfW / fullMapZoom) / step) * step);
  const gy0 = Math.max(0, Math.floor((fullMapCamY - halfH / fullMapZoom) / step) * step);
  const gy1 = Math.min(st.mapH, Math.ceil((fullMapCamY + halfH / fullMapZoom) / step) * step);
  ctx.beginPath();
  for (let gx = gx0; gx <= gx1; gx += step) {
    const sx = halfW + (gx - fullMapCamX) * fullMapZoom;
    ctx.moveTo(sx, 0);
    ctx.lineTo(sx, cssH);
  }
  for (let gy = gy0; gy <= gy1; gy += step) {
    const sy = halfH + (gy - fullMapCamY) * fullMapZoom;
    ctx.moveTo(0, sy);
    ctx.lineTo(cssW, sy);
  }
  ctx.stroke();

  // Map outer border
  ctx.strokeStyle = 'rgba(230, 186, 97, 0.45)';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(
    halfW + (0 - fullMapCamX) * fullMapZoom,
    halfH + (0 - fullMapCamY) * fullMapZoom,
    st.mapW * fullMapZoom,
    st.mapH * fullMapZoom,
  );

  const pxScreen = halfW + (st.px - fullMapCamX) * fullMapZoom;
  const pyScreen = halfH + (st.py - fullMapCamY) * fullMapZoom;

  // Active auto-walk line
  if (st.autoWalk && st.targetX >= 0 && st.targetY >= 0) {
    const tx = halfW + (st.targetX - fullMapCamX) * fullMapZoom;
    const ty = halfH + (st.targetY - fullMapCamY) * fullMapZoom;
    ctx.save();
    ctx.setLineDash([6, 4]);
    ctx.strokeStyle = '#ffe07d';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(pxScreen, pyScreen);
    ctx.lineTo(tx, ty);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = '#ffe07d';
    ctx.strokeStyle = '#120e02';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(tx, ty, 5.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  // Entities + crisp non-overlapping labels for NPCs/Portals
  ctx.font = '700 11px system-ui, -apple-system, sans-serif';
  ctx.textAlign = 'center';
  const placedLabelBoxes = [];
  for (const ent of st.entities || []) {
    const ex = halfW + (ent.x - fullMapCamX) * fullMapZoom;
    const ey = halfH + (ent.y - fullMapCamY) * fullMapZoom;
    if (ex < -20 || ex > cssW + 20 || ey < -20 || ey > cssH + 20) continue;
    if (ent.kind === 'npc') {
      ctx.fillStyle = '#ffd859';
      ctx.strokeStyle = '#181002';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(ex, ey - 5.5);
      ctx.lineTo(ex + 4.8, ey);
      ctx.lineTo(ex, ey + 5.5);
      ctx.lineTo(ex - 4.8, ey);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      if (ent.name && fullMapZoom >= 1.15) {
        const tw = ctx.measureText(ent.name).width;
        const bx = ex - tw * 0.5 - 4;
        const by = ey - 21;
        const bw = tw + 8;
        const bh = 15;
        const overlaps = placedLabelBoxes.some(
          (b) => bx < b.x + b.w && bx + bw > b.x && by < b.y + b.h && by + bh > b.y,
        );
        if (!overlaps) {
          placedLabelBoxes.push({ x: bx, y: by, w: bw, h: bh });
          ctx.fillStyle = 'rgba(4, 11, 22, 0.84)';
          ctx.fillRect(bx, by, bw, bh);
          ctx.fillStyle = '#ffe89c';
          ctx.fillText(ent.name, ex, ey - 10);
        }
      }
    } else if (ent.kind === 'portal') {
      ctx.strokeStyle = '#d38cff';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(ex, ey, 5.5, 0, Math.PI * 2);
      ctx.stroke();
    } else {
      ctx.fillStyle = ent.kind === 'party' ? '#45e88a'
                    : ent.kind === 'monster' ? '#ff5b6b'
                    : ent.kind === 'resource' ? '#ffa940'
                    : '#5ad8ff';
      ctx.strokeStyle = '#071426';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(ex, ey, ent.kind === 'party' ? 4.5 : 3.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
  }

  // Selected destination pin
  if (fullMapPin) {
    const sx = halfW + (fullMapPin.x - fullMapCamX) * fullMapZoom;
    const sy = halfH + (fullMapPin.y - fullMapCamY) * fullMapZoom;
    ctx.save();
    ctx.fillStyle = '#ff6b6b';
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(sx, sy, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = 'rgba(6, 15, 30, 0.88)';
    const lbl = `${fullMapPin.x}, ${fullMapPin.y}`;
    const tw = ctx.measureText(lbl).width;
    ctx.fillRect(sx - tw * 0.5 - 5, sy - 24, tw + 10, 15);
    ctx.fillStyle = '#ffffff';
    ctx.fillText(lbl, sx, sy - 13);
    ctx.restore();
  }

  // Player indicator + Camera Vision Cone
  drawPlayerAndCone(ctx, pxScreen, pyScreen, st.playerYaw || 0, st.camYaw || 0, 1.25);
  ctx.restore();
}

function wireModernMapWidgets() {
  // Modern Minimap controls:
  // - Top bar shows ONLY location name (zero buttons on top!)
  // - Bottom bar has Coordinates + Zoom (-/+) right beside coords
  // - Tap/Click radar opens Full Map directly; 2-finger pinch (and mouse wheel) zooms minimap!
  dom.btnMmZoomIn?.addEventListener('click', (ev) => {
    ev.preventDefault();
    ev.stopPropagation();
    minimapZoom = Math.min(2.6, Number((minimapZoom + 0.25).toFixed(2)));
    renderModernMinimap();
  });
  dom.btnMmZoomOut?.addEventListener('click', (ev) => {
    ev.preventDefault();
    ev.stopPropagation();
    minimapZoom = Math.max(0.65, Number((minimapZoom - 0.25).toFixed(2)));
    renderModernMinimap();
  });
  dom.btnMmStopNav?.addEventListener('click', (ev) => {
    ev.preventDefault();
    ev.stopPropagation();
    state.wasmApi?.cancelMapWalk?.();
    renderModernMinimap();
  });

  if (dom.mmRadarWrap) {
    const mmPointers = new Map();
    let mmPinchStartDist = 0;
    let mmPinchStartZoom = minimapZoom;
    let mmDidPinch = false;
    let mmTapStartX = 0;
    let mmTapStartY = 0;

    dom.mmRadarWrap.addEventListener('wheel', (ev) => {
      ev.preventDefault();
      ev.stopPropagation();
      const delta = ev.deltaY < 0 ? 0.18 : -0.18;
      minimapZoom = Math.max(0.65, Math.min(2.6, Number((minimapZoom + delta).toFixed(2))));
      renderModernMinimap();
    }, { passive: false });

    dom.mmRadarWrap.addEventListener('pointerdown', (ev) => {
      ev.preventDefault();
      ev.stopPropagation();
      mmPointers.set(ev.pointerId, { x: ev.clientX, y: ev.clientY });
      try { dom.mmRadarWrap.setPointerCapture?.(ev.pointerId); } catch {}
      if (mmPointers.size === 1) {
        mmDidPinch = false;
        mmTapStartX = ev.clientX;
        mmTapStartY = ev.clientY;
      } else if (mmPointers.size === 2) {
        const pts = Array.from(mmPointers.values());
        mmPinchStartDist = Math.max(10, Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y));
        mmPinchStartZoom = minimapZoom;
        mmDidPinch = true;
      }
    });

    dom.mmRadarWrap.addEventListener('pointermove', (ev) => {
      if (!mmPointers.has(ev.pointerId)) return;
      mmPointers.set(ev.pointerId, { x: ev.clientX, y: ev.clientY });
      if (mmPointers.size >= 2 && mmPinchStartDist > 0) {
        const pts = Array.from(mmPointers.values());
        const dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
        const ratio = dist / mmPinchStartDist;
        minimapZoom = Math.max(0.65, Math.min(2.6, Number((mmPinchStartZoom * ratio).toFixed(2))));
        mmDidPinch = true;
        renderModernMinimap();
      }
    });

    const endMmPtr = (ev) => {
      const had = mmPointers.has(ev.pointerId);
      mmPointers.delete(ev.pointerId);
      if (mmPointers.size < 2) mmPinchStartDist = 0;
      if (had && mmPointers.size === 0 && !mmDidPinch) {
        const moved = Math.hypot(ev.clientX - mmTapStartX, ev.clientY - mmTapStartY);
        if (moved < 12) {
          if (state.settings?.modernBigmap) openFullMapModal();
          else state.wasmApi?.toggleWindow?.('map');
        }
      }
    };
    dom.mmRadarWrap.addEventListener('pointerup', endMmPtr);
    dom.mmRadarWrap.addEventListener('pointercancel', endMmPtr);
  }

  // Modern Full Map controls
  dom.btnCloseFullmap?.addEventListener('click', closeFullMapModal);
  dom.modernFullmapModal?.addEventListener('click', (ev) => {
    if (ev.target === dom.modernFullmapModal) closeFullMapModal();
  });
  dom.btnFmZoomIn?.addEventListener('click', () => {
    fullMapZoom = Math.min(3.5, Number((fullMapZoom * 1.28).toFixed(3)));
    renderFullMap();
  });
  dom.btnFmZoomOut?.addEventListener('click', () => {
    fullMapZoom = Math.max(0.14, Number((fullMapZoom / 1.28).toFixed(3)));
    renderFullMap();
  });
  dom.btnFmCenter?.addEventListener('click', () => {
    const st = state.wasmApi?.getMapState?.();
    if (st && st.ok) {
      fullMapCamX = st.px;
      fullMapCamY = st.py;
      renderFullMap(true);
    }
  });
  dom.btnFmSidebar?.addEventListener('click', () => {
    dom.fullmapSidebar?.classList.toggle('hidden');
    window.setTimeout(() => renderFullMap(true), 40);
  });
  dom.fullmapGotoForm?.addEventListener('submit', (ev) => {
    ev.preventDefault();
    const x = Number(dom.fullmapGotoX?.value);
    const y = Number(dom.fullmapGotoY?.value);
    if (!Number.isFinite(x) || !Number.isFinite(y) || x < 0 || y < 0) return;
    fullMapCamX = x;
    fullMapCamY = y;
    fullMapPin = { x: Math.round(x), y: Math.round(y), label: '' };
    state.wasmApi?.mapWalkTo?.(Math.round(x), Math.round(y));
    updateFullMapFooter();
    renderFullMap();
  });
  dom.btnFmStopWalk?.addEventListener('click', () => {
    state.wasmApi?.cancelMapWalk?.();
    fullMapPin = null;
    updateFullMapFooter();
    renderFullMap();
  });

  // Full Map: 1-Finger/Mouse Drag Pan, 2-Finger Pinch-to-Zoom, Wheel Zoom, & 1-Click/Tap Instant Walk-to-Pin!
  if (dom.fullmapCanvasWrap) {
    const fmPointers = new Map();
    let dragging = false;
    let didPinch = false;
    let movedDist = 0;
    let startX = 0, startY = 0, startCamX = 0, startCamY = 0;
    let pinchStartDist = 0;
    let pinchStartZoom = fullMapZoom;
    let pinchMidWorldX = 0;
    let pinchMidWorldY = 0;

    dom.fullmapCanvasWrap.addEventListener('wheel', (ev) => {
      ev.preventDefault();
      const factor = ev.deltaY < 0 ? 1.18 : 1 / 1.18;
      fullMapZoom = Math.max(0.14, Math.min(3.5, fullMapZoom * factor));
      renderFullMap();
    }, { passive: false });

    dom.fullmapCanvasWrap.addEventListener('pointerdown', (ev) => {
      ev.preventDefault();
      fmPointers.set(ev.pointerId, { x: ev.clientX, y: ev.clientY });
      try { dom.fullmapCanvasWrap.setPointerCapture?.(ev.pointerId); } catch {}
      if (fmPointers.size === 1) {
        dragging = true;
        didPinch = false;
        movedDist = 0;
        startX = ev.clientX;
        startY = ev.clientY;
        startCamX = fullMapCamX;
        startCamY = fullMapCamY;
        dom.fullmapCanvasWrap.classList.add('dragging');
      } else if (fmPointers.size === 2) {
        dragging = false;
        didPinch = true;
        dom.fullmapCanvasWrap.classList.remove('dragging');
        const pts = Array.from(fmPointers.values());
        pinchStartDist = Math.max(10, Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y));
        pinchStartZoom = fullMapZoom;
        const mid = fullMapScreenToWorld((pts[0].x + pts[1].x) * 0.5, (pts[0].y + pts[1].y) * 0.5);
        pinchMidWorldX = mid.x;
        pinchMidWorldY = mid.y;
      }
    });

    dom.fullmapCanvasWrap.addEventListener('pointermove', (ev) => {
      if (!fmPointers.has(ev.pointerId)) return;
      fmPointers.set(ev.pointerId, { x: ev.clientX, y: ev.clientY });
      if (fmPointers.size >= 2 && pinchStartDist > 0) {
        const pts = Array.from(fmPointers.values());
        const dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
        const newZoom = Math.max(0.14, Math.min(3.5, pinchStartZoom * (dist / pinchStartDist)));
        const r = dom.fullmapCanvasWrap.getBoundingClientRect();
        const midSx = (pts[0].x + pts[1].x) * 0.5 - r.left;
        const midSy = (pts[0].y + pts[1].y) * 0.5 - r.top;
        fullMapZoom = newZoom;
        fullMapCamX = pinchMidWorldX - (midSx - r.width * 0.5) / fullMapZoom;
        fullMapCamY = pinchMidWorldY - (midSy - r.height * 0.5) / fullMapZoom;
        didPinch = true;
        renderFullMap();
        return;
      }
      if (!dragging) return;
      const dx = ev.clientX - startX;
      const dy = ev.clientY - startY;
      movedDist = Math.max(movedDist, Math.hypot(dx, dy));
      fullMapCamX = startCamX - dx / fullMapZoom;
      fullMapCamY = startCamY - dy / fullMapZoom;
      renderFullMap();
    });

    const endDrag = (ev) => {
      const had = fmPointers.has(ev.pointerId);
      fmPointers.delete(ev.pointerId);
      if (fmPointers.size < 2) pinchStartDist = 0;
      if (!had) return;
      if (fmPointers.size === 0) {
        const wasDragging = dragging;
        dragging = false;
        dom.fullmapCanvasWrap.classList.remove('dragging');
        if (wasDragging && !didPinch && movedDist < 9) {
          const pt = fullMapScreenToWorld(ev.clientX, ev.clientY);
          if (pt.x >= 0 && pt.y >= 0) {
            fullMapPin = { x: pt.x, y: pt.y, label: '' };
            state.wasmApi?.mapWalkTo?.(pt.x, pt.y);
            updateFullMapFooter();
            renderFullMap();
          }
        }
        didPinch = false;
      }
    };
    dom.fullmapCanvasWrap.addEventListener('pointerup', endDrag);
    dom.fullmapCanvasWrap.addEventListener('pointercancel', endDrag);
  }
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
      state.accountMeta = {
        displayName: ticket.displayName,
        provider: ticket.provider,
        baseCharSlots: ticket.baseCharSlots,
        extraCharSlots: ticket.extraCharSlots,
        unlockedCharSlots: ticket.unlockedCharSlots,
        totalCharSlots: ticket.totalCharSlots,
      };
      window.__TOP_AUTOLOGIN__ = {
        username: ticket.username,
        password: ticket.password,
        secondaryPin: ticket.secondaryPin,
        region: ticket.region,
        server: ticket.server,
        baseCharSlots: ticket.baseCharSlots,
        extraCharSlots: ticket.extraCharSlots,
        unlockedCharSlots: ticket.unlockedCharSlots,
        totalCharSlots: ticket.totalCharSlots,
        ...(urlChar ? { autoChar: urlChar } : {}),
      };
      window.__TOP_WS_URL__ = `${wsBase}/ws-raw?token=${encodeURIComponent(state.sessionToken)}`;
      appendLog(`Ticket WASM pronto para conta ${ticket.username}.`);
    } else {
      // Localhost / Dev mode
      const devUser = (dom.devUser.value || '').trim();
      const devPass = dom.devPass.value || '';
      const urlChar = new URLSearchParams(window.location.search).get('char') || '';
      if (devUser && devPass) {
        window.__TOP_AUTOLOGIN__ = {
          username: devUser,
          password: devPass,
          region: '1',
          server: '1',
          ...(urlChar ? { autoChar: urlChar } : {}),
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
    // This model is encountered immediately after entering the current world.
    // Its synchronous first-use animation and three meshes cost a full frame on Android.
    for (const relPath of [
      'animation/0109.lab',
      'model/character/0109000000.lgo',
      'model/character/0109000001.lgo',
      'model/character/0109000002.lgo',
    ]) {
      const canonical = window.__TOP_ASSET_INDEX__?.[relPath];
      if (!canonical || downloadedFiles.has(canonical)) continue;
      const cached = await activeAssetCache?.get(`v1::${relPath}`);
      if (cached) {
        downloadedFiles.set(canonical, cached);
        continue;
      }
      const res = await fetch(`${assetBase}/${canonical.split('/').map(encodeURIComponent).join('/')}`);
      if (!res.ok) throw new Error(`Asset inicial ${canonical}: HTTP ${res.status}`);
      const bytes = new Uint8Array(await res.arrayBuffer());
      downloadedFiles.set(canonical, bytes);
      activeAssetCache?.queuePut(`v1::${relPath}`, bytes, bytes.byteLength, canonical);
    }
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
    state.wasmApi?.setMobileMode?.(0);
    return;
  }
  state.touchEnabled = Boolean(visible);
  dom.touchOverlay.classList.toggle('hidden', !state.touchEnabled);
  state.wasmApi?.setMobileMode?.(1);
  if (state.touchEnabled) {
    refreshMobileDynamicButtons();
  }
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
    const nextMuted = !state.audioMuted;
    state.audioMuted = nextMuted;
    if (state.settings) {
      state.settings.audioMuted = nextMuted;
      savePlayerSettings(state.settings);
    }
    audioEngine.setMuted(nextMuted);
    dom.btnToggleAudio.innerHTML = nextMuted ? hudIco('volumeOff', 14) : hudIco('volumeOn', 14);
    dom.btnToggleAudio.classList.toggle('active', !nextMuted);
    if (dom.setAudioMute) dom.setAudioMute.checked = nextMuted;
  });

  const returnToPortal = () => {
    try { state.wasmApi?.logoutToPortal?.(); } catch {}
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
  wireModernMapWidgets();
  wireModernCharSelectUi();
  installInputBridge();
  applySettingsLive();
  syncSettingsModalUi();

  await loadConfig();
  await Promise.all([checkGatewayHealth(), restoreAuthSession()]);

  const params = new URLSearchParams(window.location.search);
  const fromPortal = params.get('portal') === '1' || IS_PLAY_SUBROUTE;
  const devMode = params.get('dev') === '1';

  // Portal-first architecture: login happens on the Portal (/), NEVER flash Discord login inside /play!
  if (state.sessionToken && (fromPortal || params.get('autostart') === '1')) {
    dom.authSection?.classList.add('hidden');
    dom.loadingSection?.classList.remove('hidden');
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

  if (params.get('autostart') === '1') {
    dom.authSection?.classList.add('hidden');
    dom.loadingSection?.classList.remove('hidden');
    startBootSequence({ mode: state.sessionToken ? 'oauth' : 'dev' });
    return;
  }

  // Only reveal interactive auth UI in standalone dev/manual mode
  dom.loadingSection?.classList.add('hidden');
  dom.authSection?.classList.remove('hidden');
  await initGoogleSignIn();
}

main();
