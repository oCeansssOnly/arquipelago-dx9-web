var ga=Object.defineProperty;var ha=(a,e,t)=>e in a?ga(a,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):a[e]=t;var j=(a,e,t)=>ha(a,typeof e!="symbol"?e+"":e,t);import{W as va,S as la,A as ba,a as ya,P as fa,H as $a,D as Te,G as Ne,C as wa,M as qe,b as we,T as Sa,B as xa,V as Ze,c as Aa,d as ka,e as Se,f as Ea,g as ca,h as La,R as Ke}from"./three-CtW0Yggx.js";(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))s(r);new MutationObserver(r=>{for(const p of r)if(p.type==="childList")for(const m of p.addedNodes)m.tagName==="LINK"&&m.rel==="modulepreload"&&s(m)}).observe(document,{childList:!0,subtree:!0});function t(r){const p={};return r.integrity&&(p.integrity=r.integrity),r.referrerPolicy&&(p.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?p.credentials="include":r.crossOrigin==="anonymous"?p.credentials="omit":p.credentials="same-origin",p}function s(r){if(r.ep)return;r.ep=!0;const p=t(r);fetch(r.href,p)}})();const Ie="arquipelago_api_override",Ue="arquipelago_ws_override",me={apiBaseUrl:"",wsUrl:"",googleClientId:"301774544276-7ncpcotidvuuh5qods5ofb2099918tpo.apps.googleusercontent.com",discordClientId:"1576391849801818202",serverName:"Arquipélago DX9"};function he(a){return a.trim().replace(/\/+$/,"")}function Ma(a){const e=he(a);return e?e.startsWith("https://")?`wss://${e.slice(8)}/ws`:e.startsWith("http://")?`ws://${e.slice(7)}/ws`:e.startsWith("ws://")||e.startsWith("wss://")?e:`wss://${e}/ws`:""}async function Ca(){let a={};try{const S=await fetch("/arquipelago-dx9-web/config.json",{cache:"no-store"});S.ok&&(a=await S.json())}catch{}const e=new URLSearchParams(window.location.search),t=e.get("api")??e.get("gateway"),s=e.get("ws");if(t!==null){const f=he(t);f?sessionStorage.setItem(Ie,f):sessionStorage.removeItem(Ie)}if(s!==null){const f=he(s);f?sessionStorage.setItem(Ue,f):sessionStorage.removeItem(Ue)}const r=sessionStorage.getItem(Ie),p=sessionStorage.getItem(Ue),m=he(t??r??a.apiBaseUrl??a.gatewayUrl??me.apiBaseUrl),d=he(s??p??a.wsUrl??me.wsUrl)||Ma(m);return{apiBaseUrl:m,wsUrl:d,googleClientId:a.googleClientId||me.googleClientId,discordClientId:a.discordClientId||me.discordClientId,serverName:a.serverName||me.serverName}}class je{constructor(e){j(this,"base");this.base=e.replace(/\/+$/,"")}async listMyCharacters(e){const t=await fetch(`${this.base}/api/me/characters`,{headers:{Authorization:`Bearer ${e}`},cache:"no-store"}),s=await t.json().catch(()=>({}));if(!t.ok)throw new Error(s.error||`Erro HTTP ${t.status}`);return s}async getCharacter(e){const t=await fetch(`${this.base}/api/characters/${encodeURIComponent(e)}`,{cache:"no-store"}),s=await t.json().catch(()=>({}));if(!t.ok)throw new Error(s.error||`Personagem não encontrado (${t.status})`);return s.character}}const Xe={swords:'<polyline points="14.5 17.5 3 6 3 3 6 3 17.5 14.5"/><line x1="13" y1="19" x2="19" y2="13"/><line x1="16" y1="16" x2="20" y2="20"/><line x1="19" y1="21" x2="21" y2="19"/><polyline points="14.5 6.5 18 3 21 3 21 6 17.5 9.5"/><line x1="5" y1="14" x2="9" y2="18"/><line x1="7" y1="17" x2="4" y2="20"/><line x1="3" y1="19" x2="5" y2="21"/>',shield:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',shieldCheck:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',crown:'<path d="m2 4 3 12h14l3-12-6 7-4-7-4 7-6-7zm3 16h14"/>',heart:'<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',heartPulse:'<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/><path d="M3.22 12H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27"/>',droplet:'<path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/>',sparkles:'<path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/>',zap:'<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',flame:'<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',target:'<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',wind:'<path d="M17.7 7.7a2.5 2.5 0 1 1 1.8 4.3H2"/><path d="M9.6 4.6A2 2 0 1 1 11 8H2"/><path d="M12.6 19.4A2 2 0 1 0 14 16H2"/>',footprints:'<path d="M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0Z"/><path d="M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z"/>',hexagon:'<path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>',clover:'<path d="M16.17 7.83 2 22"/><path d="M4.02 12a2.827 2.827 0 1 1 3.81-4.17A2.827 2.827 0 1 1 12 4.02a2.827 2.827 0 1 1 4.17 3.81A2.827 2.827 0 1 1 19.98 12a2.827 2.827 0 1 1-3.81 4.17A2.827 2.827 0 1 1 12 19.98a2.827 2.827 0 0 1-4.17-3.81A1 1 0 1 1 4 12"/>',coins:'<circle cx="8" cy="8" r="6"/><path d="M18.09 10.37A6 6 0 1 1 10.34 18"/><path d="M7 6h1v4"/><path d="m16.71 13.88.7.71-2.82 2.82"/>',trophy:'<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/>',anchor:'<circle cx="12" cy="5" r="3"/><line x1="12" y1="22" x2="12" y2="8"/><path d="M5 12H2a10 10 0 0 0 20 0h-3"/>',ship:'<path d="M2 21c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1 .6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M19.38 20A11.6 11.6 0 0 0 21 14l-9-4-9 4c0 2.9.94 5.34 2.81 7.76"/><path d="M19 13V7a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v6"/><path d="M12 10v4"/><path d="M12 2v3"/>',leaf:'<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>',home:'<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',hash:'<line x1="4" y1="9" x2="20" y2="9"/><line x1="4" y1="15" x2="20" y2="15"/><line x1="10" y1="3" x2="8" y2="21"/><line x1="16" y1="3" x2="14" y2="21"/>',mapPin:'<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',compass:'<circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>',flag:'<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/>',clock:'<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',lock:'<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',unlock:'<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/>',link:'<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',play:'<polygon points="6 3 20 12 6 21 6 3"/>',refresh:'<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',rotateCcw:'<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',arrowLeft:'<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',arrowRight:'<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',barChart:'<line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>',users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',user:'<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',scroll:'<path d="M8 21h12a2 2 0 0 0 2-2v-2H10v2a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v3h4"/><path d="M19 17V5a2 2 0 0 0-2-2H4"/>',server:'<rect width="20" height="8" x="2" y="2" rx="2" ry="2"/><rect width="20" height="8" x="2" y="14" rx="2" ry="2"/><line x1="6" y1="6" x2="6.01" y2="6"/><line x1="6" y1="18" x2="6.01" y2="18"/>',megaphone:'<path d="m3 11 18-5v12L3 14v-3z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/>',alert:'<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>',search:'<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>',ban:'<circle cx="12" cy="12" r="10"/><line x1="4.93" y1="4.93" x2="19.07" y2="19.07"/>',check:'<polyline points="20 6 9 17 4 12"/>',x:'<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',scale:'<path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="M7 21h10"/><path d="M12 3v18"/><path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"/>',fileText:'<path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>',globe:'<circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',key:'<circle cx="7.5" cy="15.5" r="5.5"/><path d="m21 2-9.6 9.6"/><path d="m15.5 7.5 3 3L22 7l-3-3"/>',download:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>',settings:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.604.852.997 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',plus:'<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>',trash:'<polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',save:'<path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/>',flask:'<path d="M10 2v7.31"/><path d="M14 9.3V2"/><path d="M8.5 2h7"/><path d="M14 9.3a6.5 6.5 0 1 1-4 0"/>',castle:'<path d="M22 20v-9H2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2Z"/><path d="M18 11V4H6v7"/><path d="M15 22v-4a3 3 0 0 0-6 0v4"/><path d="M22 11V9"/><path d="M2 11V9"/><path d="M6 4V2"/><path d="M18 4V2"/><path d="M10 4V2"/><path d="M14 4V2"/>',newspaper:'<path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2"/><path d="M10 6h8"/><path d="M10 10h8"/><path d="M10 14h4"/>',copy:'<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',box:'<path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/>',backpack:'<path d="M4 10a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2Z"/><path d="M9 6V4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"/><path d="M8 21v-5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v5"/><path d="M8 10h8"/>',waves:'<path d="M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/>',star:'<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',dot:'<circle cx="12" cy="12" r="5" fill="currentColor" stroke="none"/>',cube:'<path d="M12 2 2 7l10 5 10-5-10-5Z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/>',slotHead:'<path d="M5 13a7 7 0 0 1 14 0v4l-3 2v-4H8v4l-3-2v-4Z"/><path d="M12 6V3"/><path d="M8 13h8"/>',slotFace:'<path d="M4 10c0-3 3.5-5 8-5s8 2 8 5c0 4-2.5 8-8 9-5.5-1-8-5-8-9Z"/><circle cx="9" cy="11" r="1.2"/><circle cx="15" cy="11" r="1.2"/>',slotBody:'<path d="M8 4 5 7l2 3v10h10V10l2-3-3-3-2 2h-4L8 4Z"/><path d="M12 6v14"/>',slotGlove:'<path d="M7 11V6a1.5 1.5 0 0 1 3 0v4"/><path d="M10 10V5a1.5 1.5 0 0 1 3 0v5"/><path d="M13 10V6a1.5 1.5 0 0 1 3 0v5"/><path d="M16 11V8a1.5 1.5 0 0 1 3 0v6a6 6 0 0 1-6 6h-2a5 5 0 0 1-5-5v-3a1.5 1.5 0 0 1 1-1Z"/>',slotShoes:'<path d="M7 4h5v9l5 2.5a2 2 0 0 1 1 1.7V19H5v-3l2-2V4Z"/><path d="M5 19h13"/>',slotNeck:'<path d="M6 5a6 6 0 0 0 12 0"/><path d="M12 11v3"/><polygon points="12 14 15 17.5 12 21 9 17.5 12 14"/>',slotLhand:'<path d="M19 4 9 14"/><path d="M15 4h4v4"/><path d="M7 12l5 5"/><path d="M5 19l3-3"/>',slotRhand:'<path d="M12 3 5 6v6c0 4.5 3 7.5 7 9 4-1.5 7-4.5 7-9V6l-7-3Z"/><path d="M12 7v9"/><path d="M8.5 11h7"/>',slotRing:'<circle cx="12" cy="14" r="6"/><polygon points="12 4 15 8 12 10 9 8 12 4"/>',slotFairy:'<path d="M12 12c-3-4-7-5-8-2s2 6 8 4c6 2 9-1 8-4s-5-2-8 2Z"/><circle cx="12" cy="8" r="2"/><path d="M12 10v7"/>',slotWing:'<path d="M4 18C4 10 9 5 19 4c-1 5-4 8-8 9 3 1 5 2 6 4-4 1-8 2-13 1Z"/>',slotCloak:'<path d="M8 4h8l3 16-7-2-7 2L8 4Z"/><path d="M9 4a3 3 0 0 0 6 0"/>',slotMount:'<path d="M5 19v-5l3-4 4-4 3 1 2 3-2 2h-3l4 3v4"/><path d="M9 14h5"/><circle cx="14.5" cy="8.5" r="0.8"/>'};function l(a,e=15,t=""){const s=Xe[a]||Xe.sparkles;return`<svg class="${t?`ui-ico ${t}`:"ui-ico"}" width="${e}" height="${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${s}</svg>`}const Qe=new Map;function Pa(a){const e=new Uint8Array(a);if(e.length<18)return null;const t=e[0],s=e[1],r=e[2],p=e[12]|e[13]<<8,m=e[14]|e[15]<<8,g=e[16],d=e[17];if(!p||!m||p>1024||m>1024||s!==0||r!==2&&r!==10)return null;const f=g>>3;if(f!==3&&f!==4&&f!==2)return null;const S=p*m,x=new Uint8ClampedArray(S*4);let q=18+t;const C=(d&32)!==0,I=(M,T)=>{const O=M%p,b=Math.floor(M/p),c=((C?b:m-1-b)*p+O)*4;if(f===4)x[c]=e[T+2],x[c+1]=e[T+1],x[c+2]=e[T],x[c+3]=e[T+3];else if(f===3)x[c]=e[T+2],x[c+1]=e[T+1],x[c+2]=e[T],x[c+3]=255;else{const N=e[T]|e[T+1]<<8;x[c]=(N>>10&31)<<3,x[c+1]=(N>>5&31)<<3,x[c+2]=(N&31)<<3,x[c+3]=255}};if(r===2)for(let M=0;M<S&&q+f<=e.length;M++)I(M,q),q+=f;else{let M=0;for(;M<S&&q<e.length;){const T=e[q++],O=(T&127)+1;if(T&128){const b=q;if(q+=f,b+f>e.length)break;for(let k=0;k<O&&M<S;k++,M++)I(M,b)}else for(let b=0;b<O&&M<S&&!(q+f>e.length);b++,M++)I(M,q),q+=f}}const D=document.createElement("canvas");D.width=p,D.height=m;const U=D.getContext("2d");return U?(U.putImageData(new ImageData(x,p,m),0,0),D.toDataURL("image/png")):null}function ve(a,e){const t=a.replace(/\/+$/,""),s=e.replace(/^\/+/,""),r=`${t}/assets/${s}`;let p=Qe.get(r);return p||(p=fetch(r).then(m=>m.ok?m.arrayBuffer():null).then(m=>m?Pa(m):null).catch(()=>null),Qe.set(r,p)),p}function Ta(a,e){const t=a.replace(/\/+$/,""),s=String(e||"").replace(/\.(png|tga)$/i,"").trim();return s?`${t}/assets/texture/icon/${encodeURIComponent(s)}.png`:""}function da(a,e,t){const s=String(t||"").replace(/\.(png|tga)$/i,"").trim();if(!s){a.style.display="none";return}a.src=Ta(e,s),a.addEventListener("error",()=>{ve(e,`texture/icon/${s}.tga`).then(r=>{r?a.src=r:a.style.display="none"})},{once:!0})}function pa(a){const e=document.createElement("section");e.className="portal-center-stage";const t=document.createElement("div");t.className="auth-card glass-panel",t.innerHTML=`
    <div class="auth-crest">
      <img src="/arquipelago-dx9-web/icon.svg" alt="Arquipélago DX9" width="56" height="56" />
    </div>
    <span class="eyebrow-pill">Cross-Play Web · Android · iOS · PC</span>
    <h1 class="auth-title">${a.config.serverName}</h1>
    <p class="auth-subtitle">
      Entre em segundos com sua conta Google ou Discord e navegue pelo mesmo mundo em tempo real com jogadores do PC e celular.
    </p>

    <div class="auth-status-banner ${a.status.online?"online":"offline"}">
      <span class="status-dot"></span>
      <span>${a.status.detail}${a.status.latencyMs!==null?` · ${a.status.latencyMs} ms`:""}</span>
    </div>

    <div class="auth-error ${a.initialError?"":"hidden"}" data-ref="errorBox"></div>

    <div class="auth-providers">
      <div class="google-btn-slot" data-ref="googleSlot">
        <button type="button" class="btn-oauth btn-google" data-ref="googleFallback">
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
            <path fill="#EA4335" d="M12 10.2v3.9h5.5c-.2 1.3-1.5 3.9-5.5 3.9-3.3 0-6-2.7-6-6s2.7-6 6-6c1.9 0 3.1.8 3.9 1.5l2.6-2.5C16.9 3.4 14.7 2.5 12 2.5 6.8 2.5 2.5 6.8 2.5 12s4.3 9.5 9.5 9.5c5.5 0 9.1-3.8 9.1-9.2 0-.6-.1-1.1-.2-1.6H12z"/>
          </svg>
          <span>Entrar com Google</span>
        </button>
      </div>

      <button type="button" class="btn-oauth btn-discord" data-ref="discordBtn">
        <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
          <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/>
        </svg>
        <span>Entrar com Discord</span>
      </button>
    </div>

    <div class="auth-footnote">
      Sem formulários manuais — sua conta de jogo é vinculada automaticamente ao primeiro acesso.
    </div>
  `;const s=t.querySelector('[data-ref="errorBox"]'),r=d=>{s.textContent=d,s.classList.remove("hidden")};a.initialError&&r(a.initialError);const p=t.querySelector('[data-ref="googleSlot"]'),m=t.querySelector('[data-ref="googleFallback"]'),g=t.querySelector('[data-ref="discordBtn"]');return m.addEventListener("click",()=>{a.auth.triggerGooglePrompt()}),a.auth.mountGoogleButton(p,d=>a.onAuthenticated(d),d=>r(d)).then(d=>{d||m.addEventListener("click",()=>{r("Não foi possível carregar o Google Sign-In. Verifique sua conexão e tente novamente.")})}),g.addEventListener("click",()=>{if(!a.config.apiBaseUrl){r("Gateway do servidor não configurado. Defina apiBaseUrl em public/config.json ou passe ?api=https://seu-servidor na URL.");return}a.auth.startDiscordLogin()}),e.appendChild(t),e}const Ye=new Map,ea=new Map;function aa(a,e,t){let s=e;const r=Math.min(a.length,e+t);for(;s<r&&a[s]!==0;)s++;let p="";for(let m=e;m<s;m++)p+=String.fromCharCode(a[m]);return p.trim()}function Na(a){if(a.byteLength<120)return null;const e=new DataView(a),t=new Uint8Array(a),s=e.getUint32(0,!0),r=e.getUint32(104,!0),p=e.getUint32(108,!0),m=e.getUint32(112,!0);if(p===0||120+r+p>a.byteLength)return null;const g=[];if(r>4){let $=120,ee=s;s===0&&(ee=e.getUint32($,!0),$+=4);const X=e.getUint32($,!0);$+=4;const se=X>0?Math.floor((120+r-$)/X):0;for(let Q=0;Q<X;Q++){const Y=$+Q*se;if(Y+172>120+r)break;const ne=ee===0?1:e.getFloat32(Y,!0),ie=ee===0?0:e.getUint32(Y+4,!0);let oe="",J=0,ce=[0,0,0,0];if(se>=1004&&ee>=4096){const ae=Y+4+4+68+96;J=e.getUint32(ae+36,!0),ce=[t[ae+40],t[ae+41],t[ae+42],t[ae+43]],oe=aa(t,ae+44,64)}else{const re=aa(t,Y,se).match(/[A-Za-z0-9_\\/-]+\.(bmp|tga|dds|png)/i);re&&(oe=re[0])}g.push({opacity:Number.isFinite(ne)?ne:1,transpType:ie,texFile:oe,colorkeyType:J,colorkey:ce})}}let d=120+r,f=s;s===0&&(f=e.getUint32(d,!0),d+=4);const S=e.getUint32(d,!0),x=e.getUint32(d+8,!0),q=e.getUint32(d+12,!0),C=e.getUint32(d+16,!0),I=e.getUint32(d+20,!0),D=f>=4100,U=D?e.getUint32(d+28,!0):0;d+=D?128:120,D&&U>0&&(d+=U*8);let M=[];if(!D&&C>0)for(let $=0;$<C;$++)M.push({primitiveNum:e.getUint32(d,!0),startIndex:e.getUint32(d+4,!0),vertexNum:e.getUint32(d+8,!0),minIndex:e.getUint32(d+12,!0)}),d+=16;if(x<=0||d+x*12>a.byteLength)return null;const T=new Float32Array(x*3);for(let $=0;$<x*3;$++)T[$]=e.getFloat32(d,!0),d+=4;let O=null;if(S&16){O=new Float32Array(x*3);for(let $=0;$<x*3;$++)O[$]=e.getFloat32(d,!0),d+=4}let b=null;const k=(S&3840)>>8;if(k>=1){b=new Float32Array(x*2);for(let $=0;$<x*2;$++)b[$]=e.getFloat32(d,!0),d+=4;k>1&&(d+=(k-1)*x*8)}S&64&&(d+=x*4);let c=null,N=null,w=null;if(I>0){c=new Uint8Array(x*4),N=new Float32Array(x*4);for(let $=0;$<x;$++)c[$*4]=t[d],c[$*4+1]=t[d+1],c[$*4+2]=t[d+2],c[$*4+3]=t[d+3],d+=4,N[$*4]=e.getFloat32(d,!0),N[$*4+1]=e.getFloat32(d+4,!0),N[$*4+2]=e.getFloat32(d+8,!0),N[$*4+3]=e.getFloat32(d+12,!0),d+=16;w=new Uint32Array(I);for(let $=0;$<I;$++)w[$]=D?e.getUint32(d,!0):t[d],d+=D?4:1}const W=new Uint32Array(q);for(let $=0;$<q;$++)W[$]=e.getUint32(d,!0),d+=4;if(D&&C>0)for(let $=0;$<C&&!(d+16>120+r+p);$++)M.push({primitiveNum:e.getUint32(d,!0),startIndex:e.getUint32(d+4,!0),vertexNum:e.getUint32(d+8,!0),minIndex:e.getUint32(d+12,!0)}),d+=16;let G=null;if(m>=8){let $=120+r+p;s===0&&($+=4);const ee=e.getUint32($,!0);if($+=4,ee&1){const X=e.getUint32($,!0);$+=4;const se=s>=4097?140:68;for(let Q=0;Q<X&&$+se<=a.byteLength;Q++){const Y=e.getUint32($,!0);if(Y===0||G===null){const ne=new Float32Array(16);for(let ie=0;ie<16;ie++)ne[ie]=e.getFloat32($+4+ie*4,!0);if(G=ne,Y===0)break}$+=se}}}return{materials:g,vertexNum:x,positions:T,normals:O,uvs:b,blendIdx:c,blendWeights:N,boneMap:w,indices:W,subsets:M,dummy0Mat:G}}function ta(a,e){const t=`${a}::${e}`,s=ea.get(t);if(s)return s;const r=(async()=>{try{const p=a.replace(/\/+$/,""),m=await fetch(`${p}/assets/${e}`);if(!m.ok)return null;const g=await m.arrayBuffer();return Na(g)}catch{return null}})();return ea.set(t,r),r}function qa(a,e){const t=`${a}::${e}`,s=Ye.get(t);if(s)return s;const r=(async()=>{try{const p=a.replace(/\/+$/,""),m=await fetch(`${p}/api/armory/pose/${e}`);if(!m.ok)return null;const g=await m.json();return g?.ok&&Array.isArray(g.frames)&&g.frames.length>0?g:null}catch{return null}})();return Ye.set(t,r),r}async function Ia(a,e,t,s,r){if(!t)return null;const p=t.replace(/\\/g,"/").split("/").pop()||t,m=a.replace(/\/+$/,""),g=`texture/${e}/${p}`;let d=null;return/\.tga$/i.test(p)?d=await ve(a,g):d=`${m}/assets/${g}`,d?new Promise(f=>{const S=new Image;S.crossOrigin="anonymous",S.onload=()=>{try{const x=S.naturalWidth||S.width,q=S.naturalHeight||S.height,C=document.createElement("canvas");C.width=x,C.height=q;const I=C.getContext("2d");if(!I){f(null);return}I.drawImage(S,0,0);let D=!1;if(s===1||s===2){const M=I.getImageData(0,0,x,q),T=M.data,O=s===2?T[0]:r[2],b=s===2?T[1]:r[1],k=s===2?T[2]:r[0];for(let c=0;c<T.length;c+=4)Math.abs(T[c]-O)<=10&&Math.abs(T[c+1]-b)<=10&&Math.abs(T[c+2]-k)<=10&&(T[c+3]=0,D=!0);D&&I.putImageData(M,0,0)}const U=new La(C);U.flipY=!1,U.colorSpace=la,U.wrapS=Ke,U.wrapT=Ke,U.needsUpdate=!0,f({texture:U,hasAlpha:D})}catch{f(null)}},S.onerror=()=>f(null),S.src=d}):null}function Ua(a,e){const t=new Float32Array(16);for(let s=0;s<4;s++){const r=s*4,p=a[r],m=a[r+1],g=a[r+2],d=a[r+3];for(let f=0;f<4;f++)t[r+f]=p*e[f]+m*e[4+f]+g*e[8+f]+d*e[12+f]}return t}function Da(a){const e=new ca().set(a[0],a[4],a[8],a[12],a[1],a[5],a[9],a[13],a[2],a[6],a[10],a[14],a[3],a[7],a[11],a[15]);if(Math.abs(e.determinant())<1e-8)return null;e.invert();const t=e.elements;return new Float32Array([t[0],t[1],t[2],t[3],t[4],t[5],t[6],t[7],t[8],t[9],t[10],t[11],t[12],t[13],t[14],t[15]])}function Ba(a){return new ca().set(a[0],a[8],a[4],a[12],a[2],a[10],a[6],a[14],a[1],a[9],a[5],a[13],a[3],a[11],a[7],a[15])}function Ra(a,e,t,s){let r=!1,p=0;const m=Math.max(200,a.clientWidth||260),g=Math.max(240,a.clientHeight||320);let d;try{d=new va({antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{return s?.onError?.(),{dispose:()=>{},resetRotation:()=>{}}}d.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),d.setSize(m,g,!1),d.outputColorSpace=la,d.toneMapping=ba,d.toneMappingExposure=1.08;const f=d.domElement;f.className="char3d-canvas",a.innerHTML="",a.appendChild(f);const S=new ya,x=new fa(34,m/g,.1,40);x.position.set(0,1.25,4.3),x.lookAt(0,1.08,0);const q=new $a(16182486,1779256,1.25);S.add(q);const C=new Te(16773590,1.55);C.position.set(2.4,3.8,4.2),S.add(C);const I=new Te(5425116,.9);I.position.set(-2.8,2.2,-3),S.add(I);const D=new Te(14261829,.45);D.position.set(-2,1,2.5),S.add(D);const U=new Ne,M=new wa(.68,.76,.06,40),T=new qe({color:1449257,metalness:.65,roughness:.35}),O=new we(M,T);O.position.y=-.04,U.add(O);const b=new Sa(.7,.018,12,48),k=new qe({color:13935700,metalness:.85,roughness:.25,emissive:6044688,emissiveIntensity:.45}),c=new we(b,k);c.rotation.x=Math.PI/2,c.position.y=-.005,U.add(c),S.add(U);const N=new Ne;S.add(N);let w=0,W=0,G=!1,$=0,ee=!1;const X=i=>{G=!0,ee=!0,W=0,$=i.clientX,f.setPointerCapture?.(i.pointerId),f.classList.add("dragging")},se=i=>{if(!G)return;const o=i.clientX-$;$=i.clientX;const n=o*.012;w+=n,W=n},Q=i=>{G&&(G=!1,f.releasePointerCapture?.(i.pointerId),f.classList.remove("dragging"))};f.addEventListener("pointerdown",X),window.addEventListener("pointermove",se),window.addEventListener("pointerup",Q),window.addEventListener("pointercancel",Q);const Y=new ResizeObserver(()=>{if(r)return;const i=Math.max(160,a.clientWidth||260),o=Math.max(200,a.clientHeight||320);d.setSize(i,o,!1),x.aspect=i/o,x.updateProjectionMatrix()});Y.observe(a);const ne=[],ie=[],oe=[M,T,b,k];let J=null;function ce(i){if(!J||J.frames.length===0)return;const o=J.frames[i%J.frames.length],n=o.skin;for(const y of ne){const{parsed:E,posAttr:A,normAttr:B}=y,L=A.array,u=E.positions,h=E.blendIdx,P=E.blendWeights,F=E.boneMap;if(h&&P&&F){const le=B?B.array:null,be=E.normals;for(let ye=0;ye<E.vertexNum;ye++){const te=ye*3,He=ye*4,ke=u[te],Ee=u[te+1],Le=u[te+2];let Ve=0,Fe=0,_e=0,ze=0,We=0,Je=0;const fe=!!(le&&be),Me=fe?be[te]:0,Ce=fe?be[te+1]:0,Pe=fe?be[te+2]:0;for(let $e=0;$e<4;$e++){const de=P[He+$e];if(de<=0)continue;const ma=F[h[He+$e]],H=n[ma];H&&(Ve+=de*(ke*H[0]+Ee*H[4]+Le*H[8]+H[12]),Fe+=de*(ke*H[1]+Ee*H[5]+Le*H[9]+H[13]),_e+=de*(ke*H[2]+Ee*H[6]+Le*H[10]+H[14]),fe&&(ze+=de*(Me*H[0]+Ce*H[4]+Pe*H[8]),We+=de*(Me*H[1]+Ce*H[5]+Pe*H[9]),Je+=de*(Me*H[2]+Ce*H[6]+Pe*H[10])))}L[te]=Ve,L[te+1]=_e,L[te+2]=Fe,le&&(le[te]=ze,le[te+1]=Je,le[te+2]=We)}A.needsUpdate=!0,B&&(B.needsUpdate=!0)}}for(const y of ie){const E=o.dummies[String(y.dummyId)];if(!E)continue;const A=y.invDummy0?Ua(y.invDummy0,E):E,B=Ba(A);y.group.matrixAutoUpdate=!1,y.group.matrix.copy(B),y.group.matrixWorldNeedsUpdate=!0}}async function ae(i,o){const n=new ka,y=new Float32Array(i.vertexNum*3);for(let u=0;u<i.vertexNum;u++){const h=u*3;y[h]=i.positions[h],y[h+1]=i.positions[h+2],y[h+2]=i.positions[h+1]}const E=new Se(y,3);n.setAttribute("position",E);let A=null;if(i.normals){const u=new Float32Array(i.vertexNum*3);for(let h=0;h<i.vertexNum;h++){const P=h*3;u[P]=i.normals[P],u[P+1]=i.normals[P+2],u[P+2]=i.normals[P+1]}A=new Se(u,3),n.setAttribute("normal",A)}if(i.uvs&&n.setAttribute("uv",new Se(new Float32Array(i.uvs),2)),n.setIndex(new Se(new Uint32Array(i.indices),1)),i.subsets.length>0){n.clearGroups();for(let u=0;u<i.subsets.length;u++){const h=i.subsets[u];n.addGroup(h.startIndex,h.primitiveNum*3,Math.min(u,Math.max(0,i.materials.length-1)))}}A||n.computeVertexNormals(),oe.push(n);const B=[],L=i.materials.length>0?i.materials:[{opacity:1,transpType:0,texFile:"",colorkeyType:0,colorkey:[0,0,0,0]}];for(const u of L){const h=u.texFile?await Ia(e,o,u.texFile,u.colorkeyType,u.colorkey):null;h?.texture&&oe.push(h.texture);const P=u.opacity<.98||u.transpType>0,F=new qe({map:h?.texture||null,color:h?.texture?16777215:13154458,roughness:.72,metalness:o==="item"?.35:.08,side:Ea,alphaTest:h?.hasAlpha?.35:0,transparent:P,opacity:P?Math.max(.25,Math.min(1,u.opacity)):1});oe.push(F),B.push(F)}return{geometry:n,posAttr:E,normAttr:A,materials:B}}let re=!1;return(async()=>{const[i,o,n]=await Promise.all([qa(e,t.raceId),Promise.all(t.parts.map(L=>ta(e,L.lgo).then(u=>({...L,parsed:u})))),Promise.all(t.weapons.map(L=>ta(e,L.lgo).then(u=>({...L,parsed:u}))))]);if(r)return;J=i;for(const L of o){if(!L.parsed)continue;const u=await ae(L.parsed,"character");if(r)return;const h=new we(u.geometry,u.materials.length===1?u.materials[0]:u.materials);N.add(h),ne.push({parsed:L.parsed,geometry:u.geometry,posAttr:u.posAttr,normAttr:u.normAttr,mesh:h}),re=!0}for(const L of n){if(!L.parsed)continue;const u=await ae(L.parsed,"item");if(r)return;const h=new Ne,P=new we(u.geometry,u.materials.length===1?u.materials[0]:u.materials);h.add(P),N.add(h),ie.push({dummyId:L.dummyId,invDummy0:L.parsed.dummy0Mat?Da(L.parsed.dummy0Mat):null,group:h})}if(!re){s?.onError?.();return}ce(0);const y=new xa;for(const L of ne)L.geometry.computeBoundingBox(),L.geometry.boundingBox&&y.union(L.geometry.boundingBox);if(!y.isEmpty()){const L=new Ze,u=new Ze;y.getSize(L),y.getCenter(u),N.position.set(-u.x,-y.min.y,-u.z);const h=Math.max(1.3,L.y),P=h*.52,F=h/(2*Math.tan(Aa.degToRad(x.fov*.5)))*1.24;x.position.set(0,P+h*.04,Math.max(2.6,F)),x.lookAt(0,P,0)}s?.onReady?.();const E=performance.now();let A=0;const B=L=>{if(!r){if(p=window.requestAnimationFrame(B),J&&J.frames.length>1){const u=(L-E)/1e3,h=Math.floor(u*(J.fps||10))%J.frames.length;h!==A&&(A=h,ce(h))}G||(Math.abs(W)>4e-4?(w+=W,W*=.92):ee||(w+=.0045)),N.rotation.y=w,U.rotation.y=w*.25,d.render(S,x)}};p=window.requestAnimationFrame(B)})(),{resetRotation(){w=0,W=0,ee=!0},dispose(){r=!0,p&&window.cancelAnimationFrame(p),Y.disconnect(),f.removeEventListener("pointerdown",X),window.removeEventListener("pointermove",se),window.removeEventListener("pointerup",Q),window.removeEventListener("pointercancel",Q);for(const i of oe)try{i.dispose()}catch{}try{d.dispose()}catch{}}}}const Ga={head:"slotHead",face:"slotFace",body:"slotBody",glove:"slotGlove",shoes:"slotShoes",neck:"slotNeck",lhand:"slotLhand",rhand:"slotRhand",ring1:"slotRing",ring2:"slotRing",fairy:"slotFairy",wing:"slotWing",cloak:"slotCloak",mount:"slotMount"};function R(a){return String(a??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function z(a){return Number(a||0).toLocaleString("pt-BR")}function K(a){return a>=1e6?`${(a/1e6).toFixed(1)}M`:a>=1e4?`${(a/1e3).toFixed(1)}K`:z(a)}function Oe(a){if(!a)return"Sem registro";const e=new Date(a);return Number.isNaN(e.getTime())?String(a).slice(0,16).replace("T"," "):e.toLocaleString("pt-BR",{day:"2-digit",month:"2-digit",year:"2-digit",hour:"2-digit",minute:"2-digit"})}function sa(a,e){const t=e===a.link&&a.filled,s=Ga[a.key]||"shield";return a.filled&&a.item?`
      <button type="button" class="rpg-eq-socket filled${t?" selected":""}" data-eq-link="${a.link}" title="${R(a.label)}: ${R(a.item.name)}">
        <img class="rpg-eq-img" data-item-icon="${R(a.item.icon)}" alt="${R(a.item.name)}" />
        ${a.item.forgeLv>0?`<span class="rpg-eq-forge">+${a.item.forgeLv}</span>`:""}
      </button>
    `:`
    <div class="rpg-eq-socket empty" title="${R(a.label)} (vazio)">
      <span class="rpg-eq-silhouette">${l(s,20)}</span>
    </div>
  `}function De(a){if(!a?.item)return'<div class="rpg-tip-empty">Selecione um equipamento nos slots ao lado do personagem para inspecionar seus bônus.</div>';const e=a.item;return`
    <div class="rpg-tip-ico">
      <img data-item-icon="${R(e.icon)}" alt="" />
      ${e.forgeLv>0?`<span class="rpg-eq-forge">+${e.forgeLv}</span>`:""}
    </div>
    <div class="rpg-tip-body">
      <div class="rpg-tip-head">
        <strong>${R(e.name)}</strong>
        <span class="rpg-tip-sub">${R(a.label)}${e.needLv>0?` · Req. Nv.${e.needLv}`:""}</span>
      </div>
      <div class="rpg-tip-attrs">
        ${e.bonuses.length>0?e.bonuses.map(t=>`<span class="rpg-tip-bonus">${R(t.label)} <b>${t.value>0?"+":""}${t.value}${t.pct?"%":""}</b></span>`).join(""):`<span class="rpg-tip-desc">${R(e.desc||"Item equipado")}</span>`}
        ${e.durMax>0?`<span class="rpg-tip-dur">Dur. ${e.durCur}/${e.durMax}</span>`:""}
      </div>
    </div>
  `}function ua(a,e){const t=e.character,s=t.stats,r=e.buildShareUrl(t.name),p=t.look.slots.filter(b=>b.side==="left"),m=t.look.slots.filter(b=>b.side==="right"),g=t.look.slots.find(b=>b.filled);let d=g?g.link:null,f=null;const S=e.backLabel.replace(/^[←\s]+/,""),x=t.look.slots.find(b=>b.link===d&&b.filled)||null;document.body.classList.add("sheet-single-screen");async function q(){try{await navigator.clipboard.writeText(r),e.onToast?.(`Link de ${t.name} copiado!`)}catch{window.prompt("Copie o link compartilhável:",r)}}function C(b){b.querySelectorAll("img[data-item-icon]").forEach(k=>{da(k,e.apiBaseUrl,k.dataset.itemIcon||"")})}a.innerHTML=`
    <div class="rpg-sheet-frame">
      <!-- Chamfered Antique-Brass Top Window Bar (Inspired by Images 5 & 7) -->
      <header class="rpg-sheet-topbar">
        <div class="rpg-tb-left">
          <button type="button" class="rpg-btn-icon" data-act="back-sheet" title="${R(S)}">
            ${l("arrowLeft",15)}
            <span class="rpg-tb-back-lbl">${R(S)}</span>
          </button>
          <div class="rpg-tb-identity">
            <div class="rpg-tb-name-row">
              <h1>${R(t.name)}</h1>
              <span class="rpg-presence ${t.online?"on":"off"}">${l("dot",8)} ${t.online?"Online":"Offline"}</span>
            </div>
            <div class="rpg-tb-sub">
              <span>${R(t.job)}</span>
              <span class="rpg-sep">·</span>
              <span>${R(t.race.name)}</span>
              ${t.guildName?`<span class="rpg-sep">·</span><span class="rpg-guild">${l("shield",11)} ${R(t.guildName)}</span>`:""}
              <span class="rpg-sep hide-mob">·</span>
              <span class="hide-mob">${l("mapPin",11)} ${R(t.mapLabel)} (${t.x}, ${t.y})</span>
            </div>
          </div>
        </div>

        <div class="rpg-tb-right">
          <span class="rpg-lock-tag hide-mob">${l("lock",11)} Somente Leitura</span>
          ${e.onLaunchGame?`<button type="button" class="rpg-btn-brass" data-act="play-char">${l("play",12)} <span>Jogar</span></button>`:""}
          <button type="button" class="rpg-btn-gold" data-act="copy-share" title="Copiar link compartilhável">${l("link",13)} <span class="hide-mob">Compartilhar</span></button>
          <div class="rpg-lv-crest" title="Nível ${t.level}">
            <small>LV.</small>
            <strong>${String(t.level).padStart(2,"0")}</strong>
          </div>
        </div>
      </header>

      <!-- Main Engraved 2-Panel RPG Window (PC: Left Paper-Doll / Right Open Stats+Skills | Mobile: Top Paper-Doll / Bottom Tabbed) -->
      <div class="rpg-sheet-body">
        <!-- PANEL 1: Authentic Paper-Doll (7 Left Sockets + 3D Rotatable Character + 7 Right Sockets + Tooltip + Currency) -->
        <section class="rpg-doll-pane">
          <div class="rpg-paperdoll-arena">
            <div class="rpg-eq-rail left">
              ${p.map(b=>sa(b,d)).join("")}
            </div>

            <div class="rpg-3d-alcove">
              <div class="rpg-alcove-glow" aria-hidden="true"></div>
              <div class="rpg-3d-viewport" data-ref="viewer3d" title="Arraste na horizontal para girar em 360°">
                <div class="char3d-loading" data-ref="viewer-loading">Carregando modelo 3D...</div>
              </div>
              <div class="sheet-char3d-fallback hidden" data-ref="viewer-fallback">
                <div class="sheet-medallion">
                  <div class="sheet-medallion-ring">
                    <img class="sheet-char-art" data-char-artwork="texture/ui/HEAD/${Math.max(1,Math.min(4,t.race.id))}.tga" alt="${R(t.name)}" />
                  </div>
                </div>
              </div>
              <div class="rpg-3d-hud-bar">
                <span class="rpg-3d-hint">${l("rotateCcw",11)} Girar 360°</span>
                <button type="button" class="rpg-3d-reset" data-act="reset-3d" title="Centralizar de frente">${l("refresh",11)} Frente</button>
              </div>
            </div>

            <div class="rpg-eq-rail right">
              ${m.map(b=>sa(b,d)).join("")}
            </div>
          </div>

          <!-- Desktop Engraved Item Tooltip + Currency Strip (Images 5 & 7!) -->
          <div class="rpg-doll-bottom-pc">
            <div class="rpg-tooltip-box" data-ref="equip-inspector-pc">
              ${De(x)}
            </div>
            <div class="rpg-currency-bar">
              <span>${l("coins",13,"ico-gold")} <strong>${z(t.gold)} G</strong></span>
              <span>${l("trophy",12,"ico-amber")} <strong>${K(t.fame)}</strong> <small>Fama</small></span>
              <span>${l("ship",12,"ico-teal")} <strong>Nv.${t.sailLv}</strong> <small>Naval</small></span>
              <span>${l("leaf",12,"ico-green")} <strong>Nv.${t.liveLv}</strong> <small>Vida</small></span>
              <span class="rpg-saved-stamp">${l("clock",11)} ${Oe(t.lastSeen)}</span>
            </div>
          </div>
        </section>

        <!-- PANEL 2: Authentic Open RPG Stats & Skills Panel (Inspired by Image 0 & Image 7!) -->
        <section class="rpg-stats-pane">
          <!-- Classic RPG Inside-Bar Health, Mana & EXP -->
          <div class="rpg-vitals-block">
            <div class="rpg-vitals-two">
              <div class="rpg-vital-item">
                <div class="rpg-vital-lbl">${l("heart",12,"ico-hp")} <span>Vida</span></div>
                <div class="rpg-bar-track hp">
                  <div class="rpg-bar-fill hp" style="width:${s.hpPct}%"></div>
                  <span class="rpg-bar-text">${z(s.hp)} / ${z(s.maxHp)} (${s.hpPct}%)</span>
                </div>
              </div>
              <div class="rpg-vital-item">
                <div class="rpg-vital-lbl">${l("droplet",12,"ico-sp")} <span>Mana</span></div>
                <div class="rpg-bar-track sp">
                  <div class="rpg-bar-fill sp" style="width:${s.spPct}%"></div>
                  <span class="rpg-bar-text">${z(s.sp)} / ${z(s.maxSp)} (${s.spPct}%)</span>
                </div>
              </div>
            </div>
            <div class="rpg-xp-row">
              <span class="rpg-xp-lbl">${l("sparkles",11,"ico-gold")} EXP</span>
              <div class="rpg-bar-track xp">
                <div class="rpg-bar-fill xp" style="width:${s.expPct}%"></div>
              </div>
              <span class="rpg-xp-val">${s.expPct}%</span>
            </div>
          </div>

          <!-- Mobile Engraved Sub-Tab Strip -->
          <div class="rpg-mob-tabs" role="tablist">
            <button type="button" class="rpg-mob-tab active" data-mob-tab="stats">${l("barChart",12)} Atributos</button>
            <button type="button" class="rpg-mob-tab" data-mob-tab="skills">${l("sparkles",12)} Skills (${t.skills.length})</button>
            <button type="button" class="rpg-mob-tab" data-mob-tab="item">${l("shield",12)} Item &amp; Info</button>
          </div>

          <!-- Open Stats Content (Zero gray box soup — clean Image-0 open rows + engraved hairlines!) -->
          <div class="rpg-pane-slot active" data-mob-pane="stats">
            <!-- Base Attributes Engraved Strip -->
            <div class="rpg-base-strip">
              <div class="rpg-base-cell"><small>FOR</small><strong>${s.base.str}${s.base.gearStr?`<em>+${s.base.gearStr}</em>`:""}</strong></div>
              <div class="rpg-base-cell"><small>AGI</small><strong>${s.base.agi}${s.base.gearAgi?`<em>+${s.base.gearAgi}</em>`:""}</strong></div>
              <div class="rpg-base-cell"><small>ACC</small><strong>${s.base.dex}${s.base.gearDex?`<em>+${s.base.gearDex}</em>`:""}</strong></div>
              <div class="rpg-base-cell"><small>CON</small><strong>${s.base.con}${s.base.gearCon?`<em>+${s.base.gearCon}</em>`:""}</strong></div>
              <div class="rpg-base-cell"><small>ESP</small><strong>${s.base.sta}${s.base.gearSta?`<em>+${s.base.gearSta}</em>`:""}</strong></div>
              <div class="rpg-base-cell"><small>SOR</small><strong>${s.base.luk}${s.base.gearLuk?`<em>+${s.base.gearLuk}</em>`:""}</strong></div>
            </div>

            <div class="rpg-engraved-rule"></div>

            <!-- Group 1: Combat (Open 2-col Icon + Label / Bold Value — Image 0 exact DNA!) -->
            <div class="rpg-open-grid">
              <div class="rpg-stat-pair">
                <span class="rpg-stat-ico ico-atk">${l("swords",15)}</span>
                <div><small>Ataque</small><strong>${z(s.combat.minAtk)} – ${z(s.combat.maxAtk)}</strong></div>
              </div>
              <div class="rpg-stat-pair">
                <span class="rpg-stat-ico ico-amber">${l("flame",15)}</span>
                <div><small>Chance Crítico</small><strong>${s.combat.critRate}%</strong></div>
              </div>
              <div class="rpg-stat-pair">
                <span class="rpg-stat-ico ico-gold">${l("zap",15)}</span>
                <div><small>Vel. Ataque (ASPD)</small><strong>${z(s.combat.aspd)}</strong></div>
              </div>
              <div class="rpg-stat-pair">
                <span class="rpg-stat-ico ico-teal">${l("target",15)}</span>
                <div><small>Acerto (HIT)</small><strong>${z(s.combat.hit)}</strong></div>
              </div>
              <div class="rpg-stat-pair">
                <span class="rpg-stat-ico ico-sky">${l("wind",15)}</span>
                <div><small>Esquiva (FLEE)</small><strong>${z(s.combat.flee)}</strong></div>
              </div>
              <div class="rpg-stat-pair">
                <span class="rpg-stat-ico ico-ivory">${l("footprints",15)}</span>
                <div><small>Vel. Movimento</small><strong>${z(s.combat.mspd)}</strong></div>
              </div>
            </div>

            <div class="rpg-engraved-rule"></div>

            <!-- Group 2: Defense & Survival (Open 2-col) -->
            <div class="rpg-open-grid">
              <div class="rpg-stat-pair">
                <span class="rpg-stat-ico ico-sky">${l("shield",15)}</span>
                <div><small>Defesa</small><strong>${z(s.combat.def)}</strong></div>
              </div>
              <div class="rpg-stat-pair">
                <span class="rpg-stat-ico ico-teal">${l("hexagon",15)}</span>
                <div><small>Resistência Física</small><strong>${s.combat.physResist}%</strong></div>
              </div>
              <div class="rpg-stat-pair">
                <span class="rpg-stat-ico ico-hp">${l("heartPulse",15)}</span>
                <div><small>Regen. de Vida</small><strong>${z(s.combat.hpRegen)} /s</strong></div>
              </div>
              <div class="rpg-stat-pair">
                <span class="rpg-stat-ico ico-sp">${l("droplet",15)}</span>
                <div><small>Regen. de Mana</small><strong>${z(s.combat.spRegen)} /s</strong></div>
              </div>
              <div class="rpg-stat-pair">
                <span class="rpg-stat-ico ico-green">${l("clover",15)}</span>
                <div><small>Bônus de Drop (MF)</small><strong>${s.combat.dropBonus}%</strong></div>
              </div>
              <div class="rpg-stat-pair">
                <span class="rpg-stat-ico ico-gold">${l("sparkles",15)}</span>
                <div><small>Pontos AP / TP</small><strong>${s.ap} AP · ${s.tp} TP</strong></div>
              </div>
            </div>
          </div>

          <!-- Skills Block (Always visible at bottom on PC; dedicated tab on Mobile) -->
          <div class="rpg-pane-slot rpg-skills-slot" data-mob-pane="skills">
            <div class="rpg-engraved-rule hide-mob"></div>
            <div class="rpg-section-caption">
              <span>${l("sparkles",12,"ico-gold")} Habilidades (${t.skills.length})</span>
              <span class="rpg-cap-meta">Equipamentos: ${t.equippedCount}/14</span>
            </div>
            ${t.skills.length===0?'<div class="rpg-tip-empty">Nenhuma habilidade registrada ainda.</div>':`<div class="rpg-skills-rack">
                    ${t.skills.map(b=>`
                      <div class="rpg-skill-item" title="${R(b.name)} Nv.${b.level}${b.desc?` — ${R(b.desc)}`:""}">
                        <div class="rpg-skill-socket">
                          ${b.icon?`<img data-item-icon="${R(b.icon)}" alt="" />`:`<span class="sheet-sk-fallback">${b.isLife?l("leaf",14):l("sparkles",14)}</span>`}
                          <span class="rpg-skill-rank">${b.level}</span>
                        </div>
                        <div class="rpg-skill-txt">
                          <strong>${R(b.name)}</strong>
                          <span>${b.isPassive?"Passiva":b.isLife?"Vida":"Ativa"}</span>
                        </div>
                      </div>
                    `).join("")}
                  </div>`}
          </div>

          <!-- Mobile-only Item & Info Tab -->
          <div class="rpg-pane-slot rpg-mob-item-slot" data-mob-pane="item">
            <div class="rpg-tooltip-box" data-ref="equip-inspector-mob">
              ${De(x)}
            </div>
            <div class="rpg-currency-bar mob">
              <span>${l("coins",12,"ico-gold")} <strong>${K(t.gold)} G</strong></span>
              <span>${l("trophy",12,"ico-amber")} <strong>${K(t.fame)}</strong></span>
              <span>${l("ship",12,"ico-teal")} <strong>Nv.${t.sailLv}</strong></span>
              <span>${l("leaf",12,"ico-green")} <strong>Nv.${t.liveLv}</strong></span>
            </div>
            <div class="rpg-mob-meta-strip">
              <span>${l("mapPin",12)} ${R(t.mapLabel)} (${t.x}, ${t.y})</span>
              <span>${l("clock",12)} ${Oe(t.lastSeen)} · #${t.id}</span>
            </div>
            <div class="rpg-share-strip">
              <input type="text" readonly value="${R(r)}" class="rpg-share-input" data-ref="share-input" />
              <button type="button" class="rpg-btn-gold" data-act="copy-share">${l("copy",12)} Copiar</button>
            </div>
          </div>

          <!-- Desktop Bottom Engraved Share Strip -->
          <div class="rpg-share-strip pc-only">
            <span class="rpg-share-lbl">${l("link",12,"ico-gold")} Link:</span>
            <input type="text" readonly value="${R(r)}" class="rpg-share-input" data-ref="share-input" />
            <button type="button" class="rpg-btn-gold" data-act="copy-share">${l("copy",12)} Copiar</button>
          </div>
        </section>
      </div>
    </div>
  `,C(a);const I=a.querySelector('[data-ref="viewer3d"]'),D=a.querySelector('[data-ref="viewer-fallback"]'),U=()=>{I?.classList.add("hidden"),D?.classList.remove("hidden");const b=D?.querySelector("img[data-char-artwork]");b?.dataset.charArtwork&&ve(e.apiBaseUrl,b.dataset.charArtwork).then(k=>{k&&(b.src=k)})};I&&t.look.model3d&&t.look.model3d.parts.length>0?f=Ra(I,e.apiBaseUrl,t.look.model3d,{onError:U}):U();function M(b){a.querySelectorAll("[data-mob-tab]").forEach(k=>{k.classList.toggle("active",k.dataset.mobTab===b)}),a.querySelectorAll("[data-mob-pane]").forEach(k=>{k.classList.toggle("active",k.dataset.mobPane===b)})}a.querySelectorAll("[data-mob-tab]").forEach(b=>{b.addEventListener("click",()=>{b.dataset.mobTab&&M(b.dataset.mobTab)})}),a.querySelectorAll('[data-act="back-sheet"]').forEach(b=>b.addEventListener("click",()=>e.onBack())),a.querySelectorAll('[data-act="play-char"]').forEach(b=>b.addEventListener("click",()=>e.onLaunchGame?.(t.name))),a.querySelectorAll('[data-act="copy-share"]').forEach(b=>b.addEventListener("click",()=>void q())),a.querySelectorAll('[data-act="reset-3d"]').forEach(b=>b.addEventListener("click",()=>f?.resetRotation())),a.querySelectorAll('[data-ref="share-input"]').forEach(b=>{b.addEventListener("click",()=>b.select())});const T=a.querySelector('[data-ref="equip-inspector-pc"]'),O=a.querySelector('[data-ref="equip-inspector-mob"]');return a.querySelectorAll("[data-eq-link]").forEach(b=>{b.addEventListener("click",()=>{d=Number(b.dataset.eqLink),a.querySelectorAll("[data-eq-link]").forEach(N=>{N.classList.toggle("selected",Number(N.dataset.eqLink)===d)});const k=t.look.slots.find(N=>N.link===d&&N.filled)||null,c=De(k);T&&(T.innerHTML=c,C(T)),O&&(O.innerHTML=c,C(O)),window.innerWidth<=959&&M("item")})}),()=>{document.body.classList.remove("sheet-single-screen"),f?.dispose(),f=null}}function Oa(a){const e=new je(a.apiBaseUrl),t=document.createElement("section");t.className="portal-section armory-section armory-onepage-host";const s={disposeSheet:null};let r=0;t.innerHTML=`
    <div class="armory-toast hidden" data-ref="toast"></div>
    <div class="armory-stage armory-onepage-stage" data-ref="stage">
      <div class="glass-panel armory-loading">Carregando ficha de <strong>${R(a.charName)}</strong>...</div>
    </div>
  `;const p=t.querySelector('[data-ref="stage"]'),m=t.querySelector('[data-ref="toast"]');function g(d){m.textContent=d,m.classList.remove("hidden"),r&&window.clearTimeout(r),r=window.setTimeout(()=>m.classList.add("hidden"),2600)}return(async()=>{try{const d=await e.getCharacter(a.charName);s.disposeSheet?.(),s.disposeSheet=ua(p,{apiBaseUrl:a.apiBaseUrl,character:d,buildShareUrl:a.buildShareUrl,backLabel:a.isLoggedIn?"Minha Conta":"Portal",onBack:a.onBack,onToast:g})}catch(d){p.innerHTML=`
        <div class="glass-panel armory-empty">
          <p><strong>Personagem não encontrado:</strong> ${R(a.charName)}</p>
          <p class="muted">${R(d.message)}</p>
          <button type="button" class="btn btn-primary btn-sm" data-act="back-home">${l("arrowLeft",13)} ${a.isLoggedIn?"Voltar para Minha Conta":"Ir para o Portal"}</button>
        </div>
      `,p.querySelector('[data-act="back-home"]')?.addEventListener("click",a.onBack)}})(),{element:t,dispose(){r&&window.clearTimeout(r),s.disposeSheet?.(),s.disposeSheet=null}}}function ja(a){if(!a.user)return{element:pa({auth:a.auth,config:a.config,status:a.status,onAuthenticated:a.onAuthenticated}),dispose:()=>{}};const e=a.user,t=new je(a.config.apiBaseUrl),s=document.createElement("section");s.className="portal-section account-section";const r=e.provider==="discord"?"Discord":"Google",p=(e.displayName||"N").slice(0,2).toUpperCase();let m=[],g=!0,d=null,f=a.initialCharName||null,S=null,x=0,q=!1;s.innerHTML=`
    <div class="armory-toast hidden" data-ref="toast"></div>
    <div data-ref="root"></div>
  `;const C=s.querySelector('[data-ref="root"]'),I=s.querySelector('[data-ref="toast"]');function D(k){I.textContent=k,I.classList.remove("hidden"),x&&window.clearTimeout(x),x=window.setTimeout(()=>I.classList.add("hidden"),2600)}async function U(k){const c=a.buildShareUrl(k);try{await navigator.clipboard.writeText(c),D(`Link de ${k} copiado! Compartilhe com outros jogadores.`)}catch{window.prompt("Copie o link compartilhável:",c)}}function M(){S?.(),S=null;const k=m.length>0?m.length:a.characterCount;C.innerHTML=`
      <div class="section-header-row">
        <div>
          <span class="eyebrow-pill">Perfil do Navegador</span>
          <h2>Minha Conta</h2>
        </div>
      </div>

      <div class="account-grid">
        <article class="glass-panel account-profile-card">
          <div class="account-avatar-row">
            ${e.avatarUrl?`<img class="account-avatar" src="${V(e.avatarUrl)}" alt="${V(e.displayName)}" referrerpolicy="no-referrer" />`:`<div class="account-avatar account-avatar-fallback">${V(p)}</div>`}
            <div>
              <h3>${V(e.displayName)}</h3>
              <span class="badge ${e.provider==="discord"?"badge-blue":"badge-gold"}">
                Conectado via ${r}
              </span>
              ${e.isAdmin?`<span class="badge badge-gold" style="margin-left:6px;">${l("crown",12)} ADMIN · GM ${e.gmLevel}</span>`:""}
            </div>
          </div>

          <dl class="account-dl">
            <div>
              <dt>Conta de Jogo Vinculada</dt>
              <dd>${V(e.gameAccount)}</dd>
            </div>
            ${e.email?`<div><dt>E-mail</dt><dd>${V(e.email)}</dd></div>`:""}
            <div>
              <dt>Seus Personagens</dt>
              <dd>${k}</dd>
            </div>
          </dl>

          <div class="account-actions">
            <button type="button" class="btn btn-primary" data-action="play">${l("play",14)} Jogar Agora</button>
            ${e.isAdmin&&a.onOpenAdmin?`<button type="button" class="btn btn-admin" data-action="admin">${l("shieldCheck",14)} Painel Admin</button>`:""}
            <button type="button" class="btn btn-danger" data-action="logout">Sair da Conta</button>
          </div>
        </article>

        <article class="glass-panel account-status-card">
          <div class="account-status-head">
            <h3>Status do Servidor</h3>
            <button type="button" class="btn btn-ghost btn-sm" data-action="refresh">Atualizar</button>
          </div>

          <div class="auth-status-banner ${a.status.online?"online":"offline"}">
            <span class="status-dot"></span>
            <span>${V(a.status.detail)}</span>
          </div>

          <dl class="account-dl">
            <div>
              <dt>Servidor</dt>
              <dd>${V(a.config.serverName)}</dd>
            </div>
            <div>
              <dt>Latência (Ping)</dt>
              <dd>${a.pingMs>0?`${a.pingMs} ms (WebSocket)`:a.status.latencyMs!==null?`${a.status.latencyMs} ms (HTTP)`:"--"}</dd>
            </div>
            <div>
              <dt>Gateway API</dt>
              <dd class="mono-sm">${V(a.config.apiBaseUrl||"Não configurado")}</dd>
            </div>
          </dl>
        </article>
      </div>

      <!-- Integrated "Meus Personagens" inside Conta -->
      <div class="account-chars-section">
        <div class="section-header-row" style="margin-bottom: 12px;">
          <div>
            <span class="eyebrow-pill">Somente Seus Personagens · Preview 3D Compartilhável</span>
            <h2>${l("swords",18)} Meus Personagens</h2>
          </div>
        </div>

        ${g?'<div class="glass-panel armory-loading">Carregando seus personagens...</div>':d?`<div class="glass-panel armory-empty">Não foi possível carregar seus personagens: ${V(d)}</div>`:m.length===0?`<div class="glass-panel armory-empty">
                    <p>Você ainda não possui personagens criados nesta conta.</p>
                    <button type="button" class="btn btn-primary btn-sm" data-action="go-play-create">${l("play",13)} Entrar no Jogo para Criar</button>
                  </div>`:`<div class="armory-grid">
                    ${m.map(c=>`
                      <article class="armory-card${c.online?" is-online":""}" data-char-card="${V(c.name)}">
                        <div class="armory-card-head">
                          <div class="armory-avatar-wrap">
                            <img class="armory-head-img" data-head-icon="${c.race.id}" alt="${V(c.name)}" />
                            <span class="armory-lv-badge">Nv.${c.level}</span>
                          </div>
                          <div class="armory-card-title">
                            <div class="armory-name-row">
                              <h3>${V(c.name)}</h3>
                              <span class="armory-state-pill ${c.online?"on":"off"}">${c.online?"Online":"Offline"}</span>
                            </div>
                            <div class="armory-sub">${V(c.job)} · ${V(c.race.name)}${c.guildName?` · ${l("shield",12)} ${V(c.guildName)}`:""}</div>
                            <div class="armory-map-tag">${l("mapPin",12)} ${V(c.mapLabel)} (${c.x}, ${c.y})</div>
                          </div>
                        </div>

                        <div class="armory-card-bars">
                          <div class="armory-bar-row">
                            <span>HP</span>
                            <div class="armory-bar"><div class="armory-bar-fill hp" style="width:${c.stats.hpPct}%"></div></div>
                            <strong>${K(c.stats.hp)} / ${K(c.stats.maxHp)}</strong>
                          </div>
                          <div class="armory-bar-row">
                            <span>SP</span>
                            <div class="armory-bar"><div class="armory-bar-fill sp" style="width:${c.stats.spPct}%"></div></div>
                            <strong>${K(c.stats.sp)} / ${K(c.stats.maxSp)}</strong>
                          </div>
                        </div>

                        <div class="armory-card-stats">
                          <span><small>ATQ</small><strong>${c.stats.combat.minAtk}-${c.stats.combat.maxAtk}</strong></span>
                          <span><small>DEF</small><strong>${c.stats.combat.def}</strong></span>
                          <span><small>EQUIP</small><strong>${c.equippedCount}/14</strong></span>
                          <span><small>OURO</small><strong>${K(c.gold)}</strong></span>
                        </div>

                        <div class="armory-card-foot">
                          <span class="armory-seen">Salvo: ${Oe(c.lastSeen)}</span>
                          <div class="armory-card-actions">
                            <button type="button" class="btn btn-ghost btn-xs" data-copy-char="${V(c.name)}" title="Copiar link compartilhável">${l("link",12)} Link</button>
                            <button type="button" class="btn btn-primary btn-xs" data-open-char="${V(c.name)}">${l("cube",12)} Ficha 3D</button>
                          </div>
                        </div>
                      </article>
                    `).join("")}
                  </div>`}
      </div>
    `,C.querySelectorAll("img[data-head-icon]").forEach(c=>{const N=Number(c.dataset.headIcon)||1,w=Math.max(1,Math.min(4,N));ve(a.config.apiBaseUrl,`texture/ui/HEAD/${w}.tga`).then(W=>{W&&!q&&(c.src=W)})}),C.querySelector('[data-action="play"]')?.addEventListener("click",a.onGoPlay),C.querySelector('[data-action="go-play-create"]')?.addEventListener("click",()=>a.onLaunchGame()),C.querySelector('[data-action="admin"]')?.addEventListener("click",()=>a.onOpenAdmin?.()),C.querySelector('[data-action="logout"]')?.addEventListener("click",a.onLogout),C.querySelector('[data-action="refresh"]')?.addEventListener("click",a.onRefreshStatus),C.querySelectorAll("[data-copy-char]").forEach(c=>{c.addEventListener("click",N=>{N.stopPropagation();const w=c.dataset.copyChar;w&&U(w)})}),C.querySelectorAll("[data-open-char]").forEach(c=>{c.addEventListener("click",N=>{N.stopPropagation();const w=c.dataset.openChar;w&&T(w,!0)})}),C.querySelectorAll("[data-char-card]").forEach(c=>{c.addEventListener("click",()=>{const N=c.dataset.charCard;N&&T(N,!0)})})}function T(k,c){f=k,c&&a.onSelectChar?.(k);const N=m.find(w=>w.name.toLowerCase()===k.toLowerCase());if(N){O(N);return}S?.(),S=null,C.innerHTML=`<div class="glass-panel armory-loading">Carregando ficha 3D de <strong>${V(k)}</strong>...</div>`,t.getCharacter(k).then(w=>{q||f?.toLowerCase()!==k.toLowerCase()||O(w)}).catch(w=>{q||(C.innerHTML=`
          <div class="glass-panel armory-empty">
            <p><strong>Personagem não encontrado:</strong> ${V(k)}</p>
            <p class="muted">${V(w.message)}</p>
            <button type="button" class="btn btn-primary btn-sm" data-act="back-acc">← Voltar para Minha Conta</button>
          </div>
        `,C.querySelector('[data-act="back-acc"]')?.addEventListener("click",()=>{f=null,a.onSelectChar?.(null),M()}))})}function O(k){S?.(),S=ua(C,{apiBaseUrl:a.config.apiBaseUrl,character:k,buildShareUrl:a.buildShareUrl,backLabel:"← Voltar para Minha Conta",onBack:()=>{f=null,a.onSelectChar?.(null),M()},onLaunchGame:a.status.online?c=>a.onLaunchGame(c):void 0,onToast:D})}f?T(f,!1):M();const b=a.auth.sessionToken;return b?t.listMyCharacters(b).then(k=>{if(!q)if(m=k.characters||[],g=!1,d=null,f){const c=m.find(N=>N.name.toLowerCase()===f.toLowerCase());c&&O(c)}else M()}).catch(k=>{q||(g=!1,d=k.message,f||M())}):(g=!1,f||M()),{element:s,dispose(){q=!0,x&&window.clearTimeout(x),S?.(),S=null}}}function V(a){return String(a??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}const Ha=[{label:"Argent City",map:"garner",x:222300,y:278500},{label:"Shaitan City",map:"magicsea",x:84e3,y:359300},{label:"Icicle Castle",map:"darkblue",x:131800,y:51e3},{label:"Arquipélago",map:"arquipelago",x:68700,y:68700}];function v(a){return String(a??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function _(a){if(!a)return"—";const e=new Date(a);return Number.isNaN(e.getTime())?String(a).slice(0,19).replace("T"," "):e.toLocaleString("pt-BR",{day:"2-digit",month:"2-digit",year:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit"})}function na(a){const e=Math.max(0,Math.floor(a||0)),t=Math.floor(e/3600),s=Math.floor(e%3600/60);return t>0?`${t}h ${s}m`:s>0?`${s}m ${e%60}s`:`${e}s`}function Va(a){const e=document.createElement("section");e.className="portal-section admin-section";let t=a.initialSubTab||"overview",s=null,r=[],p="",m="all",g=null,d=null,f="logins",S="all",x="",q="",C="",I=null,D=null,U=[],M=null,T="",O=[],b=0,k=0;e.innerHTML=`
    <div class="admin-topbar glass-panel">
      <div class="admin-title-block">
        <span class="eyebrow-pill">Central de Comando · GM &amp; Operações</span>
        <h2>${l("shieldCheck",14)} Painel Administrativo</h2>
        <p class="muted">Logado como <strong>${v(a.user.displayName)}</strong> (<code class="mono-sm">${v(a.user.gameAccount)}</code> · GM ${a.user.gmLevel})</p>
      </div>
      <div class="admin-topbar-actions">
        <button type="button" class="btn btn-ghost btn-sm" data-act="refresh-all">↻ Atualizar</button>
      </div>
    </div>

    <div class="admin-subnav" role="tablist">
      <button type="button" class="admin-subtab${t==="overview"?" active":""}" data-sub="overview">${l("barChart",14)} Visão Geral</button>
      <button type="button" class="admin-subtab${t==="players"?" active":""}" data-sub="players">${l("users",14)} Jogadores &amp; Contas</button>
      <button type="button" class="admin-subtab${t==="debug"?" active":""}" data-sub="debug">${l("zap",14)} Rates &amp; Debug</button>
      <button type="button" class="admin-subtab${t==="logs"?" active":""}" data-sub="logs">${l("scroll",14)} Logs Gerais &amp; Jogador</button>
      <button type="button" class="admin-subtab${t==="server"?" active":""}" data-sub="server">${l("server",14)} Servidor</button>
      <button type="button" class="admin-subtab${t==="announcements"?" active":""}" data-sub="announcements">${l("megaphone",14)} Anúncios</button>
    </div>

    <div class="admin-toast hidden" data-ref="toast"></div>
    <div class="admin-stage" data-ref="stage">
      <div class="glass-panel admin-loading">Carregando telemetria do servidor...</div>
    </div>
  `;const c=e.querySelector('[data-ref="stage"]'),N=e.querySelector('[data-ref="toast"]');function w(i,o="ok"){N.textContent=i,N.className=`admin-toast ${o}`,k&&window.clearTimeout(k),k=window.setTimeout(()=>{N.classList.add("hidden")},4200)}function W(i){t=i,e.querySelectorAll("[data-sub]").forEach(o=>{o.classList.toggle("active",o.dataset.sub===i)}),a.onSubTabChange?.(i),G()}e.querySelectorAll("[data-sub]").forEach(i=>{i.addEventListener("click",()=>{const o=i.dataset.sub;o&&W(o)})}),e.querySelector('[data-act="refresh-all"]')?.addEventListener("click",()=>{G()});async function G(){try{if(t==="overview")s=await a.api.getOverview(),ee();else if(t==="players")r=(await a.api.listPlayers(p,m)).players||[],g&&(d=await a.api.getPlayerDetail(g).catch(()=>null)),X();else if(t==="debug"){const[i,o,n]=await Promise.all([a.api.getServerRates(),a.api.listPlayers("","all"),a.api.searchGameItems(T,24)]);M=i.rates,r=o.players||[],O=n.items||[],re()}else t==="logs"?(S==="player"?C.trim()&&(D=await a.api.getPlayerLogs(C.trim())):(I=await a.api.getGeneralLogs({source:S,file:x,q,limit:150}),!x&&I.serverFiles?.length&&(x=I.serverFiles[0].id)),ie()):t==="server"?(s=await a.api.getOverview(),ce()):t==="announcements"&&(U=(await a.api.listAnnouncements()).announcements||[],ae())}catch(i){const o=i instanceof Error?i.message:String(i);w(`Erro: ${o}`,"err"),c.innerHTML=`<div class="glass-panel admin-error-box">${l("alert",14)} ${v(o)}</div>`}}async function $(i){g=i,f="logins",t="players",e.querySelectorAll("[data-sub]").forEach(o=>{o.classList.toggle("active",o.dataset.sub==="players")});try{const[o,n]=await Promise.all([a.api.listPlayers(p,m),a.api.getPlayerDetail(i)]);r=o.players||[],d=n,X()}catch(o){w(`Erro ao carregar dossiê: ${o instanceof Error?o.message:String(o)}`,"err")}}function ee(){const i=s;if(!i)return;const o=i.processes.reduce((n,y)=>n+(y.ramMb||0),0);c.innerHTML=`
      <div class="admin-kpi-grid">
        <div class="glass-panel admin-kpi kpi-teal">
          <span>Jogadores Online</span>
          <strong>${i.kpi.onlinePlayers}</strong>
          <small>${i.kpi.liveWebSockets} WebSocket(s) ativos</small>
        </div>
        <div class="glass-panel admin-kpi kpi-gold">
          <span>Contas Registradas</span>
          <strong>${i.kpi.totalAccounts}</strong>
          <small>${i.kpi.totalCharacters} personagens no mundo</small>
        </div>
        <div class="glass-panel admin-kpi kpi-blue">
          <span>Administradores / GMs</span>
          <strong>${i.kpi.adminAccounts}</strong>
          <small>Permissão total ativa</small>
        </div>
        <div class="glass-panel admin-kpi kpi-red">
          <span>Contas Banidas</span>
          <strong>${i.kpi.bannedAccounts}</strong>
          <small>Bloqueio em Login + WS</small>
        </div>
        <div class="glass-panel admin-kpi">
          <span>Processos do Jogo</span>
          <strong>${i.processes.length} / 6</strong>
          <small>${o.toFixed(1)} MB RAM total</small>
        </div>
        <div class="glass-panel admin-kpi">
          <span>Gateway Web</span>
          <strong>${na(i.gateway.uptimeSec)}</strong>
          <small>RAM ${i.gateway.rssMb} MB · ${v(i.gateway.nodeVersion)}</small>
        </div>
      </div>

      <div class="admin-two-col">
        <article class="glass-panel admin-card">
          <div class="admin-card-head">
            <h3>${l("dot",10,"ico-online")} Jogadores Online Agora (${i.onlinePlayers.length})</h3>
          </div>
          ${i.onlinePlayers.length===0?'<p class="muted admin-empty">Nenhum jogador online neste momento.</p>':`<div class="admin-table-wrap">
                  <table class="admin-table">
                    <thead>
                      <tr><th>Jogador</th><th>Conta</th><th>Personagens</th><th>IP</th><th>Ações</th></tr>
                    </thead>
                    <tbody>
                      ${i.onlinePlayers.map(n=>`
                        <tr>
                          <td><strong>${v(n.displayName)}</strong> ${n.isAdmin?'<span class="badge badge-gold">ADMIN</span>':""}</td>
                          <td><code class="mono-sm">${v(n.gameAccount)}</code></td>
                          <td>${n.characters.map(y=>`${v(y.name)} (Nv.${y.level})`).join(", ")||"—"}</td>
                          <td class="mono-sm">${v(n.lastIp||"—")}</td>
                          <td class="admin-row-actions">
                            <button type="button" class="btn btn-ghost btn-xs" data-inspect="${v(n.gameAccount)}">${l("search",13)} Dossiê</button>
                            <button type="button" class="btn btn-danger btn-xs" data-quick-kick="${v(n.gameAccount)}">${l("zap",14)} Kick</button>
                          </td>
                        </tr>
                      `).join("")}
                    </tbody>
                  </table>
                </div>`}
        </article>

        <article class="glass-panel admin-card">
          <div class="admin-card-head">
            <h3>${l("server",14)} Status dos Executáveis</h3>
          </div>
          <div class="admin-proc-list">
            ${i.processes.length===0?'<p class="muted admin-empty">Nenhum processo de servidor detectado.</p>':i.processes.map(n=>`
                  <div class="admin-proc-row">
                    <div>
                      <span class="status-dot online-dot"></span>
                      <strong>${v(n.name)}.exe</strong>
                      <span class="muted">PID ${n.pid}</span>
                    </div>
                    <div class="admin-proc-metrics">
                      <span>${n.ramMb} MB</span>
                      <span>CPU ${n.cpuSec}s</span>
                    </div>
                  </div>
                `).join("")}
          </div>
        </article>
      </div>

      <div class="admin-two-col">
        <article class="glass-panel admin-card">
          <div class="admin-card-head">
            <h3>${l("shieldCheck",14)} Últimas Ações de Auditoria</h3>
          </div>
          <div class="admin-feed">
            ${i.recentAudit.length===0?'<p class="muted admin-empty">Nenhuma ação administrativa registrada ainda.</p>':i.recentAudit.map(n=>`
                  <div class="admin-feed-row">
                    <div class="admin-feed-head">
                      <span class="badge badge-gold">${v(n.action)}</span>
                      <span class="muted">${_(n.createdAt)}</span>
                    </div>
                    <div class="admin-feed-body">
                      <strong>${v(n.actorName||n.actorAccount)}</strong>
                      ${n.targetAccount?`→ <code class="mono-sm">${v(n.targetAccount)}</code>`:""}
                      ${n.targetChar?`(${v(n.targetChar)})`:""}
                      ${n.details?`· <span class="muted">${v(n.details)}</span>`:""}
                    </div>
                  </div>
                `).join("")}
          </div>
        </article>

        <article class="glass-panel admin-card">
          <div class="admin-card-head">
            <h3>${l("zap",14)} Eventos em Tempo Real (Gateway)</h3>
          </div>
          <div class="admin-feed">
            ${i.recentEvents.length===0?'<p class="muted admin-empty">Sem eventos recentes.</p>':i.recentEvents.map(n=>`
                  <div class="admin-feed-row lvl-${v(n.level)}">
                    <div class="admin-feed-head">
                      <span class="badge badge-${n.level==="error"?"red":n.level==="warn"?"gold":"teal"}">${v(n.category)}</span>
                      <span class="muted">${_(n.ts)}</span>
                    </div>
                    <div class="admin-feed-body">${v(n.message)} ${n.ip?`<span class="muted mono-sm">(${v(n.ip)})</span>`:""}</div>
                  </div>
                `).join("")}
          </div>
        </article>
      </div>
    `,c.querySelectorAll("[data-inspect]").forEach(n=>{n.addEventListener("click",()=>{const y=n.getAttribute("data-inspect");y&&$(y)})}),c.querySelectorAll("[data-quick-kick]").forEach(n=>{n.addEventListener("click",async()=>{const y=n.getAttribute("data-quick-kick");if(y)try{await a.api.kickPlayer(y,"Kick rápido via Dashboard"),w(`Jogador ${y} desconectado com sucesso.`),G()}catch(E){w(E instanceof Error?E.message:String(E),"err")}})})}function X(){c.innerHTML=`
      <div class="glass-panel admin-toolbar">
        <input type="search" class="admin-input" data-ref="playerSearch" placeholder="Buscar por conta, nome Discord/Google, e-mail, IP ou personagem..." value="${v(p)}" />
        <div class="admin-filter-pills">
          ${["all","online","banned","admins"].map(n=>`
            <button type="button" class="admin-pill${m===n?" active":""}" data-pfilter="${n}">
              ${n==="all"?"Todos":n==="online"?`${l("dot",10,"ico-online")} Online`:n==="banned"?`${l("ban",12)} Banidos`:`${l("crown",12)} Admins/GMs`}
            </button>
          `).join("")}
        </div>
      </div>

      <div class="admin-players-layout${d?" has-detail":""}">
        <article class="glass-panel admin-card">
          <div class="admin-card-head">
            <h3>Contas &amp; Jogadores (${r.length})</h3>
          </div>
          <div class="admin-table-wrap">
            <table class="admin-table">
              <thead>
                <tr>
                  <th>Status</th>
                  <th>Jogador / Conta</th>
                  <th>Cargo / GM</th>
                  <th>Personagens</th>
                  <th>Último Login</th>
                  <th>Ações</th>
                </tr>
              </thead>
              <tbody>
                ${r.length===0?'<tr><td colspan="6" class="muted" style="text-align:center;padding:24px;">Nenhuma conta encontrada.</td></tr>':r.map(n=>`
                      <tr class="${g===n.gameAccount?"row-selected":""}">
                        <td>
                          ${n.banned?'<span class="badge badge-red">BANIDO</span>':n.online?'<span class="badge badge-teal">ONLINE</span>':'<span class="badge badge-muted">Offline</span>'}
                        </td>
                        <td>
                          <div class="admin-player-cell">
                            <strong>${v(n.displayName)}</strong>
                            <span class="mono-sm muted">${v(n.gameAccount)} · ${v(n.provider)}</span>
                          </div>
                        </td>
                        <td>
                          <span class="badge ${n.isAdmin?"badge-gold":n.role==="mod"?"badge-blue":"badge-muted"}">
                            ${n.role.toUpperCase()} · GM ${n.gmLevel}
                          </span>
                        </td>
                        <td>
                          ${n.characters.length>0?n.characters.map(y=>`<span class="admin-char-chip${y.deleted?" deleted":""}">${v(y.name)} <small>Nv.${y.level}</small></span>`).join(" "):'<span class="muted">—</span>'}
                        </td>
                        <td class="muted">${_(n.lastLogin)}</td>
                        <td class="admin-row-actions">
                          <button type="button" class="btn btn-primary btn-xs" data-open-dossier="${v(n.gameAccount)}">Gerenciar</button>
                        </td>
                      </tr>
                    `).join("")}
              </tbody>
            </table>
          </div>
        </article>

        ${d?se(d):""}
      </div>
    `;const i=c.querySelector('[data-ref="playerSearch"]');let o=0;i?.addEventListener("input",()=>{p=i.value,window.clearTimeout(o),o=window.setTimeout(()=>void G(),260)}),c.querySelectorAll("[data-pfilter]").forEach(n=>{n.addEventListener("click",()=>{m=n.dataset.pfilter||"all",G()})}),c.querySelectorAll("[data-open-dossier]").forEach(n=>{n.addEventListener("click",()=>{const y=n.getAttribute("data-open-dossier");y&&$(y)})}),d&&ne(d)}function se(i){const o=i.player;return`
      <aside class="glass-panel admin-dossier">
        <div class="admin-card-head">
          <div>
            <h3>${l("user",14)} ${v(o.displayName)}</h3>
            <span class="mono-sm muted">${v(o.gameAccount)} · ${v(o.provider)} · ID #${o.accountId}</span>
          </div>
          <button type="button" class="btn btn-ghost btn-xs" data-act="close-dossier">${l("x",13)}</button>
        </div>

        <div class="admin-dossier-meta">
          <div><span>Status</span><strong>${o.banned?`${l("ban",12)} BANIDO`:o.online?`${l("dot",10,"ico-online")} ONLINE`:"Offline"}</strong></div>
          <div><span>Último IP</span><strong class="mono-sm">${v(o.lastIp||"—")}</strong></div>
          <div><span>Tempo Jogado</span><strong>${na(o.totalPlaySeconds)}</strong></div>
          <div><span>IMP / Crédito</span><strong>${o.imp} / ${o.credit}</strong></div>
          ${o.email?`<div><span>E-mail</span><strong class="mono-sm">${v(o.email)}</strong></div>`:""}
          ${o.banReason?`<div><span>Motivo Ban</span><strong style="color:#ff9aa6">${v(o.banReason)}</strong></div>`:""}
        </div>

        <div class="admin-box">
          <h4>${l("crown",13)} Cargo &amp; Permissão de Admin / GM</h4>
          <div class="admin-inline-form">
            <select class="admin-input" data-ref="roleSelect">
              <option value="user" ${o.role==="user"?"selected":""}>Jogador (user)</option>
              <option value="mod" ${o.role==="mod"?"selected":""}>Moderador (mod)</option>
              <option value="admin" ${o.role==="admin"?"selected":""}>Administrador (admin)</option>
            </select>
            <input type="number" class="admin-input admin-input-sm" data-ref="gmInput" min="0" max="99" value="${o.gmLevel}" title="GM Level (0-99)" />
            <button type="button" class="btn btn-primary btn-xs" data-act="save-role">Salvar Cargo</button>
          </div>
        </div>

        <div class="admin-box">
          <h4>${l("scale",14)} Moderação Imediata</h4>
          <input type="text" class="admin-input" data-ref="modReason" placeholder="Motivo do kick ou banimento (opcional)" value="${v(o.banReason||"")}" />
          <div class="admin-mod-buttons">
            <button type="button" class="btn btn-ghost btn-xs" data-act="kick-player">${l("zap",14)} Kickar Agora</button>
            <button type="button" class="btn btn-ghost btn-xs" data-act="unlock-player">${l("unlock",13)} Destravar Sessão</button>
            ${o.banned?`<button type="button" class="btn btn-primary btn-xs" data-act="unban-player">${l("check",13)} Desbanir Conta</button>`:`<button type="button" class="btn btn-danger btn-xs" data-act="ban-player">${l("ban",13)} Banir Conta</button>`}
          </div>
        </div>

        <div class="admin-box">
          <h4>${l("swords",14)} Personagens (${o.characters.length})</h4>
          ${o.characters.length===0?'<p class="muted">Nenhum personagem nesta conta.</p>':o.characters.map(n=>Q(n)).join("")}
        </div>

        <div class="admin-box">
          <div class="admin-card-head" style="margin-bottom:8px;">
            <h4>${l("fileText",14)} Logs Individuais do Jogador</h4>
            <div class="admin-filter-pills">
              <button type="button" class="admin-pill${f==="logins"?" active":""}" data-dlog="logins">Logins (${i.logs.logins.length})</button>
              <button type="button" class="admin-pill${f==="audit"?" active":""}" data-dlog="audit">Auditoria (${i.logs.audit.length})</button>
              <button type="button" class="admin-pill${f==="server"?" active":""}" data-dlog="server">Servidor (${i.logs.serverFiles.length+i.logs.gateway.length})</button>
            </div>
          </div>
          <div class="admin-mini-logs">
            ${Y(i)}
          </div>
        </div>
      </aside>
    `}function Q(i){return`
      <div class="admin-char-editor" data-char-id="${i.id}">
        <div class="admin-char-editor-head">
          <strong>${v(i.name)}</strong>
          <span class="badge badge-teal">${v(i.job)} · Nv.${i.level}</span>
          ${i.deleted?'<span class="badge badge-red">DELETADO</span>':""}
        </div>
        <div class="muted mono-sm" style="margin-bottom:6px;">
          Mapa: ${v(i.map)} (${i.x}, ${i.y}) · Ouro: ${Number(i.gold).toLocaleString("pt-BR")} · IMP: ${i.imp} · AP/TP: ${i.ap}/${i.tp}
        </div>
        <div class="admin-tp-bar">
          ${Ha.map(o=>`<button type="button" class="admin-tp-btn" data-tp-char="${i.id}" data-tp-map="${o.map}" data-tp-x="${o.x}" data-tp-y="${o.y}">${l("mapPin",12)} ${o.label}</button>`).join("")}
        </div>
        <div class="admin-char-inputs">
          <label>Nível<input type="number" class="admin-input admin-input-sm" data-cf="level" value="${i.level}" min="1" max="200" /></label>
          <label>Ouro<input type="number" class="admin-input admin-input-sm" data-cf="gold" value="${i.gold}" min="0" /></label>
          <label>IMP<input type="number" class="admin-input admin-input-sm" data-cf="imp" value="${i.imp}" min="0" /></label>
          <label>AP<input type="number" class="admin-input admin-input-sm" data-cf="ap" value="${i.ap}" min="0" /></label>
          <label>TP<input type="number" class="admin-input admin-input-sm" data-cf="tp" value="${i.tp}" min="0" /></label>
        </div>
        <div class="admin-row-actions" style="margin-top:6px;">
          <button type="button" class="btn btn-primary btn-xs" data-save-char="${i.id}">Salvar Atributos</button>
          ${i.deleted?`<button type="button" class="btn btn-ghost btn-xs" data-restore-char="${i.id}">${l("refresh",13)} Restaurar Personagem</button>`:""}
        </div>
      </div>
    `}function Y(i){if(f==="logins")return i.logs.logins.length===0?'<p class="muted">Sem registros de login no SQL.</p>':i.logs.logins.map(n=>`
          <div class="admin-log-line">
            <span class="badge badge-teal">LOGIN</span>
            <span>${_(n.loginTime)} → ${n.logoutTime?_(n.logoutTime):"<strong>Ativo</strong>"}</span>
            <span class="mono-sm muted">${v(n.ip)}</span>
          </div>
        `).join("");if(f==="audit")return i.logs.audit.length===0?'<p class="muted">Sem ações administrativas nesta conta.</p>':i.logs.audit.map(n=>`
          <div class="admin-log-line">
            <span class="badge badge-gold">${v(n.action)}</span>
            <span>${_(n.createdAt)} · <strong>${v(n.actorName||n.actorAccount)}</strong>: ${v(n.details||"")}</span>
          </div>
        `).join("");const o=[...i.logs.gateway.map(n=>({tag:`GW/${n.category}`,text:`[${_(n.ts)}] ${n.message}`})),...i.logs.serverFiles.map(n=>({tag:n.file,text:n.text}))];return o.length===0?'<p class="muted">Nenhuma ocorrência encontrada nos logs dos servidores.</p>':o.map(n=>`
        <div class="admin-log-line mono-sm">
          <span class="badge badge-blue">${v(n.tag)}</span>
          <span>${v(n.text)}</span>
        </div>
      `).join("")}function ne(i){const o=i.player.gameAccount,n=c.querySelector('[data-ref="roleSelect"]'),y=c.querySelector('[data-ref="gmInput"]'),E=c.querySelector('[data-ref="modReason"]');n?.addEventListener("change",()=>{y&&(n.value==="admin"?y.value="99":n.value==="mod"?y.value="50":y.value="0")}),c.querySelector('[data-act="close-dossier"]')?.addEventListener("click",()=>{g=null,d=null,X()}),c.querySelector('[data-act="save-role"]')?.addEventListener("click",async()=>{try{const A=n?.value||"user",B=Number(y?.value||0);await a.api.setPlayerRole(o,A,B),w(`Cargo de ${o} atualizado para ${A.toUpperCase()} (GM ${B}).`),await $(o)}catch(A){w(A instanceof Error?A.message:String(A),"err")}}),c.querySelector('[data-act="kick-player"]')?.addEventListener("click",async()=>{try{await a.api.kickPlayer(o,E?.value||""),w(`Jogador ${o} kickado com sucesso.`),await $(o)}catch(A){w(A instanceof Error?A.message:String(A),"err")}}),c.querySelector('[data-act="unlock-player"]')?.addEventListener("click",async()=>{try{await a.api.unlockPlayer(o),w(`Sessão de ${o} destravada (login_status=0).`),await $(o)}catch(A){w(A instanceof Error?A.message:String(A),"err")}}),c.querySelector('[data-act="ban-player"]')?.addEventListener("click",async()=>{try{await a.api.setPlayerBan(o,!0,E?.value||"Banido pela administração"),w(`Conta ${o} BANIDA e desconectada.`),await $(o)}catch(A){w(A instanceof Error?A.message:String(A),"err")}}),c.querySelector('[data-act="unban-player"]')?.addEventListener("click",async()=>{try{await a.api.setPlayerBan(o,!1,""),w(`Banimento de ${o} removido.`),await $(o)}catch(A){w(A instanceof Error?A.message:String(A),"err")}}),c.querySelectorAll("[data-tp-char]").forEach(A=>{A.addEventListener("click",async()=>{const B=Number(A.getAttribute("data-tp-char")),L=A.getAttribute("data-tp-map")||"garner",u=Number(A.getAttribute("data-tp-x")),h=Number(A.getAttribute("data-tp-y"));try{await a.api.updateCharacter(B,{map:L,x:u,y:h}),w(`Personagem #${B} teleportado para ${L} (${u}, ${h}).`),await $(o)}catch(P){w(P instanceof Error?P.message:String(P),"err")}})}),c.querySelectorAll("[data-save-char]").forEach(A=>{A.addEventListener("click",async()=>{const B=Number(A.getAttribute("data-save-char")),L=A.closest("[data-char-id]");if(!L)return;const u={};L.querySelectorAll("[data-cf]").forEach(h=>{const P=h.getAttribute("data-cf");P&&(u[P]=Number(h.value))});try{await a.api.updateCharacter(B,u),w(`Atributos do personagem #${B} atualizados no banco de dados.`),await $(o)}catch(h){w(h instanceof Error?h.message:String(h),"err")}})}),c.querySelectorAll("[data-restore-char]").forEach(A=>{A.addEventListener("click",async()=>{const B=Number(A.getAttribute("data-restore-char"));try{await a.api.updateCharacter(B,{deleted:0}),w(`Personagem #${B} restaurado.`),await $(o)}catch(L){w(L instanceof Error?L.message:String(L),"err")}})}),c.querySelectorAll("[data-dlog]").forEach(A=>{A.addEventListener("click",()=>{f=A.dataset.dlog||"logins",X()})})}function ie(){const i=I?.serverFiles||[];c.innerHTML=`
      <div class="glass-panel admin-toolbar">
        <div class="admin-filter-pills">
          ${[["all",`${l("fileText",13)} Todos`],["audit",`${l("shieldCheck",13)} Auditoria`],["gateway",`${l("globe",13)} Gateway Ao Vivo`],["logins",`${l("key",13)} Logins SQL`],["server",`${l("server",13)} Arquivos .log`],["player",`${l("search",13)} Por Jogador`]].map(([E,A])=>`<button type="button" class="admin-pill${S===E?" active":""}" data-lsrc="${E}">${A}</button>`).join("")}
        </div>

        <div class="admin-inline-form" style="width:100%;margin-top:8px;">
          ${S==="player"?`
                <input type="search" class="admin-input" data-ref="logsPlayerQ" placeholder="Digite a conta (ex: dc42788024bf) ou nick do personagem (ex: TesteRobert)..." value="${v(C)}" />
                <button type="button" class="btn btn-primary btn-sm" data-act="run-player-logs">Buscar Logs do Jogador</button>
              `:`
                ${S==="server"?`<select class="admin-input" data-ref="logFileSelect" style="max-width:300px;">
                        ${i.map(E=>`<option value="${v(E.id)}" ${E.id===x?"selected":""}>${v(E.id)} (${(E.sizeBytes/1024).toFixed(1)} KB)</option>`).join("")}
                      </select>`:""}
                <input type="search" class="admin-input" data-ref="logsQ" placeholder="Filtrar linhas por texto, IP, ação ou conta..." value="${v(q)}" />
                <button type="button" class="btn btn-primary btn-sm" data-act="run-logs">Filtrar</button>
                <button type="button" class="btn btn-ghost btn-sm" data-act="export-logs">${l("download",13)} Exportar .txt</button>
              `}
        </div>
      </div>

      <article class="glass-panel admin-card">
        ${oe()}
      </article>
    `,c.querySelectorAll("[data-lsrc]").forEach(E=>{E.addEventListener("click",()=>{S=E.dataset.lsrc||"all",G()})});const o=c.querySelector('[data-ref="logsQ"]'),n=c.querySelector('[data-ref="logFileSelect"]'),y=c.querySelector('[data-ref="logsPlayerQ"]');n?.addEventListener("change",()=>{x=n.value,G()}),c.querySelector('[data-act="run-logs"]')?.addEventListener("click",()=>{q=o?.value||"",G()}),o?.addEventListener("keydown",E=>{E.key==="Enter"&&(q=o.value,G())}),c.querySelector('[data-act="run-player-logs"]')?.addEventListener("click",()=>{C=y?.value||"",G()}),y?.addEventListener("keydown",E=>{E.key==="Enter"&&(C=y.value,G())}),c.querySelector('[data-act="export-logs"]')?.addEventListener("click",()=>{const E=J(),A=new Blob([E],{type:"text/plain;charset=utf-8"}),B=URL.createObjectURL(A),L=document.createElement("a");L.href=B,L.download=`arquipelago-logs-${S}-${Date.now()}.txt`,L.click(),URL.revokeObjectURL(B)})}function oe(){if(S==="player"){if(!D)return'<p class="muted admin-empty">Digite uma conta ou nome de personagem acima para ver todos os logs cruzados (Logins SQL + Auditoria + Gateway + Arquivos dos Servidores).</p>';const n=D;return`
        <div class="admin-card-head">
          <h3>${l("search",13)} Resultado para "${v(n.query)}" ${n.matchedAccount?`· Conta <code class="mono-sm">${v(n.matchedAccount)}</code>`:""}</h3>
        </div>
        <div class="admin-logs-stream">
          <h4 class="admin-log-group-title">${l("key",14)} Logins SQL (${n.logs.logins.length})</h4>
          ${n.logs.logins.length===0?'<p class="muted">Nenhum login encontrado.</p>':n.logs.logins.map(y=>`<div class="admin-log-line mono-sm"><span class="badge badge-teal">LOGIN</span><span>${_(y.loginTime)} → ${y.logoutTime?_(y.logoutTime):"ATIVO"} · IP ${v(y.ip)}</span></div>`).join("")}

          <h4 class="admin-log-group-title">${l("shieldCheck",14)} Auditoria (${n.logs.audit.length})</h4>
          ${n.logs.audit.length===0?'<p class="muted">Nenhuma auditoria encontrada.</p>':n.logs.audit.map(y=>`<div class="admin-log-line mono-sm"><span class="badge badge-gold">${v(y.action)}</span><span>[${_(y.createdAt)}] ${v(y.actorName||y.actorAccount)} → ${v(y.targetAccount||"")} ${v(y.details||"")}</span></div>`).join("")}

          <h4 class="admin-log-group-title">${l("globe",14)} Gateway &amp; ${l("server",14)} Arquivos dos Servidores (${n.logs.gateway.length+n.logs.serverFiles.length})</h4>
          ${n.logs.gateway.map(y=>`<div class="admin-log-line mono-sm"><span class="badge badge-blue">GW/${v(y.category)}</span><span>[${_(y.ts)}] ${v(y.message)}</span></div>`).join("")}
          ${n.logs.serverFiles.map(y=>`<div class="admin-log-line mono-sm"><span class="badge badge-muted">${v(y.file)}</span><span>${v(y.text)}</span></div>`).join("")}
        </div>
      `}const i=I;if(!i)return'<p class="muted admin-empty">Carregando logs...</p>';const o=[];return(S==="all"||S==="audit")&&o.push(`
        <h4 class="admin-log-group-title">${l("shieldCheck",14)} Auditoria Administrativa (${i.audit.length})</h4>
        ${i.audit.length===0?'<p class="muted">Nenhum registro de auditoria.</p>':i.audit.map(n=>`<div class="admin-log-line mono-sm"><span class="badge badge-gold">${v(n.action)}</span><span>[${_(n.createdAt)}] <strong>${v(n.actorName||n.actorAccount)}</strong> ${n.targetAccount?`→ ${v(n.targetAccount)}`:""} ${n.targetChar?`(${v(n.targetChar)})`:""} ${v(n.details||"")}</span></div>`).join("")}
      `),(S==="all"||S==="gateway")&&o.push(`
        <h4 class="admin-log-group-title">${l("globe",14)} Gateway em Tempo Real (${i.gateway.length})</h4>
        ${i.gateway.length===0?'<p class="muted">Sem eventos de gateway.</p>':i.gateway.map(n=>`<div class="admin-log-line mono-sm"><span class="badge badge-${n.level==="error"?"red":n.level==="warn"?"gold":"teal"}">${v(n.category)}</span><span>[${_(n.ts)}] ${v(n.message)} ${n.ip?`(${v(n.ip)})`:""}</span></div>`).join("")}
      `),(S==="all"||S==="logins")&&o.push(`
        <h4 class="admin-log-group-title">${l("key",14)} Logins / Sessões SQL (${i.logins.length})</h4>
        ${i.logins.length===0?'<p class="muted">Sem logins no filtro atual.</p>':i.logins.map(n=>`<div class="admin-log-line mono-sm"><span class="badge badge-teal">${v(n.gameAccount)}</span><span>${_(n.loginTime)} → ${n.logoutTime?_(n.logoutTime):"ATIVO"} · IP ${v(n.ip)}</span></div>`).join("")}
      `),S==="server"&&o.push(`
        <h4 class="admin-log-group-title">${l("server",14)} ${v(x||"Log do Servidor")} (${i.serverLines.length} linhas)</h4>
        ${i.serverLines.length===0?'<p class="muted">Arquivo vazio ou sem correspondências.</p>':i.serverLines.map(n=>`<div class="admin-log-line mono-sm"><span>${v(n.text)}</span></div>`).join("")}
      `),`<div class="admin-logs-stream">${o.join("")}</div>`}function J(){const i=I;if(!i)return"";const o=[];for(const n of i.audit)o.push(`[AUDIT] [${n.createdAt}] ${n.action} ${n.actorAccount} -> ${n.targetAccount||""} ${n.details||""}`);for(const n of i.gateway)o.push(`[GW/${n.category}] [${n.ts}] ${n.message}`);for(const n of i.logins)o.push(`[LOGIN] ${n.gameAccount} ${n.loginTime} -> ${n.logoutTime||"ACTIVE"} IP=${n.ip}`);for(const n of i.serverLines)o.push(`[${n.file}] ${n.text}`);return o.join(`
`)}function ce(){const i=s;i&&(c.innerHTML=`
      <div class="admin-two-col">
        <article class="glass-panel admin-card">
          <div class="admin-card-head">
            <h3>${l("server",14)} Processos do Servidor Ativos (${i.processes.length})</h3>
          </div>
          <div class="admin-table-wrap">
            <table class="admin-table">
              <thead><tr><th>Processo</th><th>PID</th><th>RAM</th><th>CPU</th><th>Iniciado</th></tr></thead>
              <tbody>
                ${i.processes.map(o=>`
                  <tr>
                    <td><span class="status-dot online-dot"></span> <strong>${v(o.name)}.exe</strong></td>
                    <td class="mono-sm">${o.pid}</td>
                    <td>${o.ramMb} MB</td>
                    <td>${o.cpuSec}s</td>
                    <td class="muted">${_(o.started)}</td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        </article>

        <article class="glass-panel admin-card">
          <div class="admin-card-head">
            <h3>${l("settings",14)} Controle de Reinicialização</h3>
          </div>
          <p class="muted" style="margin:0 0 14px;">
            Todas as ações são gravadas na auditoria do sistema. Use com cuidado quando houver jogadores online.
          </p>
          <div class="admin-server-actions">
            <button type="button" class="btn btn-ghost" data-srv-act="restart_gate">↻ Reiniciar GateServer</button>
            <button type="button" class="btn btn-ghost" data-srv-act="restart_game">↻ Reiniciar GameServers (00 / 01 / 02)</button>
            <button type="button" class="btn btn-danger" data-srv-act="restart_all">${l("alert",14)} Reiniciar Stack Completa do Jogo</button>
          </div>
        </article>
      </div>
    `,c.querySelectorAll("[data-srv-act]").forEach(o=>{o.addEventListener("click",async()=>{const n=o.getAttribute("data-srv-act");if(n&&window.confirm(`Confirmar ação "${n}" no servidor do jogo?`)){o.disabled=!0;try{await a.api.controlServer(n),w(`Comando ${n} executado com sucesso.`),window.setTimeout(()=>void G(),2500)}catch(y){w(y instanceof Error?y.message:String(y),"err")}finally{o.disabled=!1}}})}))}function ae(){c.innerHTML=`
      <div class="admin-two-col">
        <article class="glass-panel admin-card">
          <div class="admin-card-head"><h3>${l("plus",14)} Publicar Novo Anúncio no Portal</h3></div>
          <form class="admin-ann-form" data-ref="annForm">
            <div class="admin-inline-form">
              <input type="text" class="admin-input" name="tag" placeholder="Tag (ex: EVENTO, PATCH)" value="NOVIDADE" required />
              <select class="admin-input" name="tagKind">
                <option value="gold">Dourado</option>
                <option value="teal">Turquesa</option>
                <option value="blue">Azul</option>
                <option value="red">Alerta Vermelho</option>
              </select>
              <input type="text" class="admin-input" name="dateLabel" placeholder="Data / Subtítulo" value="${v(new Date().toLocaleDateString("pt-BR"))}" />
            </div>
            <input type="text" class="admin-input" name="title" placeholder="Título do anúncio" required />
            <textarea class="admin-input admin-textarea" name="summary" rows="3" placeholder="Resumo principal..." required></textarea>
            <textarea class="admin-input admin-textarea" name="highlights" rows="3" placeholder="Destaques (1 por linha, opcional)"></textarea>
            <button type="submit" class="btn btn-primary">${l("megaphone",14)} Publicar Agora</button>
          </form>
        </article>

        <article class="glass-panel admin-card">
          <div class="admin-card-head"><h3>${l("newspaper",14)} Anúncios Publicados (${U.length})</h3></div>
          <div class="admin-feed">
            ${U.map(o=>`
              <div class="admin-feed-row">
                <div class="admin-feed-head">
                  <span><span class="badge badge-${v(o.tagKind)}">${v(o.tag)}</span> <strong>${v(o.title)}</strong></span>
                  ${o.id?`<button type="button" class="btn btn-danger btn-xs" data-del-ann="${o.id}">${l("trash",13)}</button>`:""}
                </div>
                <div class="admin-feed-body muted">${v(o.summary)}</div>
              </div>
            `).join("")}
          </div>
        </article>
      </div>
    `;const i=c.querySelector('[data-ref="annForm"]');i?.addEventListener("submit",async o=>{o.preventDefault();const n=new FormData(i),y=String(n.get("highlights")||"").split(/\r?\n/).map(E=>E.trim()).filter(Boolean);try{await a.api.createAnnouncement({tag:String(n.get("tag")||"NOVIDADE"),tagKind:String(n.get("tagKind")||"gold"),dateLabel:String(n.get("dateLabel")||""),title:String(n.get("title")||""),summary:String(n.get("summary")||""),highlights:y}),w("Anúncio publicado ao vivo no portal!"),await G()}catch(E){w(E instanceof Error?E.message:String(E),"err")}}),c.querySelectorAll("[data-del-ann]").forEach(o=>{o.addEventListener("click",async()=>{const n=Number(o.getAttribute("data-del-ann"));if(n)try{await a.api.deleteAnnouncement(n),w(`Anúncio #${n} removido.`),await G()}catch(y){w(y instanceof Error?y.message:String(y),"err")}})})}function re(){const i=M||{exp:1,teamExp:1,drop:1,shipExp:1,fairyExp:1,missionGold:1,resource:1,maxLevel:80,extraExpMult:1,noDeathPenalty:!1,freeGuildCreate:!1,noticeSeq:0,noticeText:"",updatedBy:"Sistema",updatedAt:null},o=[];for(const u of r)for(const h of u.characters||[])h.deleted||o.push({id:h.id,name:h.name,level:h.level,job:h.job,account:u.gameAccount});o.sort((u,h)=>h.level-u.level||u.name.localeCompare(h.name)),!b&&o.length>0&&(b=o[0].id);const n=Math.round(i.exp*i.extraExpMult*100)/100,y=[{label:"1× Oficial",exp:1,teamExp:1,drop:1,shipExp:1,fairyExp:1,missionGold:1,resource:1,extraExpMult:1},{label:"2× Weekend",exp:2,teamExp:2,drop:1.5,shipExp:2,fairyExp:2,missionGold:2,resource:1.5,extraExpMult:1},{label:"5× Evento",exp:5,teamExp:5,drop:3,shipExp:5,fairyExp:5,missionGold:3,resource:3,extraExpMult:1},{label:"10× Fast",exp:10,teamExp:10,drop:5,shipExp:10,fairyExp:10,missionGold:5,resource:5,extraExpMult:1},{label:"50× Turbo",exp:50,teamExp:50,drop:10,shipExp:25,fairyExp:25,missionGold:10,resource:10,extraExpMult:1},{label:"100× Debug",exp:100,teamExp:100,drop:20,shipExp:50,fairyExp:50,missionGold:20,resource:20,extraExpMult:1},{label:"500× Max",exp:500,teamExp:500,drop:50,shipExp:100,fairyExp:100,missionGold:50,resource:50,extraExpMult:1}];c.innerHTML=`
      <div class="admin-two-col">
        <!-- Live Multipliers Form -->
        <article class="glass-panel admin-card">
          <div class="admin-card-head">
            <div>
              <h3>${l("zap",14)} Multiplicadores do Servidor (Ao Vivo)</h3>
              <p class="muted" style="margin:2px 0 0;font-size:0.78rem">
                Hot-reload automático nos GameServers em até 5s · Última atualização: <strong>${v(i.updatedBy)}</strong> (${_(i.updatedAt)})
              </p>
            </div>
            <span class="badge badge-gold">EXP Efetivo: ${n}×</span>
          </div>

          <div class="admin-preset-bar">
            ${y.map((u,h)=>`<button type="button" class="btn btn-ghost btn-xs" data-rate-preset="${h}">${v(u.label)}</button>`).join("")}
          </div>

          <form class="admin-rates-form" data-ref="ratesForm">
            <div class="admin-rates-grid">
              <label class="admin-field">
                <span>EXP Solo (×)</span>
                <input type="number" step="0.1" min="0.1" max="10000" name="exp" class="admin-input" value="${i.exp}" />
              </label>
              <label class="admin-field">
                <span>EXP em Grupo (×)</span>
                <input type="number" step="0.1" min="0.1" max="10000" name="teamExp" class="admin-input" value="${i.teamExp}" />
              </label>
              <label class="admin-field">
                <span>Drop Rate (×)</span>
                <input type="number" step="0.1" min="0.1" max="1000" name="drop" class="admin-input" value="${i.drop}" />
              </label>
              <label class="admin-field">
                <span>EXP de Navio (×)</span>
                <input type="number" step="0.1" min="0.1" max="10000" name="shipExp" class="admin-input" value="${i.shipExp}" />
              </label>
              <label class="admin-field">
                <span>EXP de Fada (×)</span>
                <input type="number" step="0.1" min="0.1" max="10000" name="fairyExp" class="admin-input" value="${i.fairyExp}" />
              </label>
              <label class="admin-field">
                <span>Ouro de Missões (×)</span>
                <input type="number" step="0.1" min="0.1" max="10000" name="missionGold" class="admin-input" value="${i.missionGold}" />
              </label>
              <label class="admin-field">
                <span>Coleta / Recursos (×)</span>
                <input type="number" step="0.1" min="0.1" max="1000" name="resource" class="admin-input" value="${i.resource}" />
              </label>
              <label class="admin-field">
                <span>Mult. Extra de EXP (×)</span>
                <input type="number" step="0.1" min="0.1" max="10000" name="extraExpMult" class="admin-input" value="${i.extraExpMult}" />
              </label>
              <label class="admin-field">
                <span>Nível Máximo</span>
                <input type="number" step="1" min="1" max="255" name="maxLevel" class="admin-input" value="${i.maxLevel}" />
              </label>
            </div>

            <div class="admin-debug-toggles">
              <label class="admin-check-row">
                <input type="checkbox" name="noDeathPenalty"${i.noDeathPenalty?" checked":""} />
                <span><strong>${l("shieldCheck",14)} Sem Penalidade de Morte</strong> <small class="muted">(0% perda de EXP ao morrer — ideal para testes/debug)</small></span>
              </label>
              <label class="admin-check-row">
                <input type="checkbox" name="freeGuildCreate"${i.freeGuildCreate?" checked":""} />
                <span><strong>${l("castle",14)} Criação de Guilda Livre (Debug)</strong> <small class="muted">(dispensa nível 40, ouro e itens para testar guildas)</small></span>
              </label>
              <label class="admin-check-row">
                <input type="checkbox" name="announceInGame" checked />
                <span><strong>${l("megaphone",14)} Anunciar mudança no chat global do jogo</strong> <small class="muted">(exibe aviso dourado para todos online)</small></span>
              </label>
            </div>

            <div class="admin-inline-actions">
              <button type="submit" class="btn btn-primary">${l("save",14)} Aplicar Rates Ao Vivo</button>
              <button type="button" class="btn btn-ghost btn-sm" data-act="reset-rates-1x">↺ Restaurar Padrão 1×</button>
            </div>
          </form>
        </article>

        <!-- Live Broadcast + Quick Character Debug Presets -->
        <div class="admin-stack-col">
          <article class="glass-panel admin-card">
            <div class="admin-card-head">
              <h3>${l("megaphone",14)} Broadcast Ao Vivo no Jogo (Notice)</h3>
              <span class="badge badge-teal">Seq #${i.noticeSeq}</span>
            </div>
            <p class="muted" style="font-size:0.8rem;margin:0 0 8px">
              Envia um aviso global dourado instantâneo dentro do mundo do jogo para todos os jogadores online.
            </p>
            <form class="admin-inline-form" data-ref="broadcastForm">
              <input type="text" name="message" class="admin-input" placeholder="Ex: Evento 10x EXP ativado por 2 horas! Bom jogo!" maxlength="200" required style="flex:1" />
              <button type="submit" class="btn btn-primary btn-sm">Enviar Notice</button>
            </form>
            ${i.noticeText?`<div class="muted" style="font-size:0.74rem;margin-top:6px">Último notice: <code>${v(i.noticeText)}</code></div>`:""}
          </article>

          <article class="glass-panel admin-card">
            <div class="admin-card-head">
              <h3>${l("flask",14)} Presets Rápidos de Debug por Personagem</h3>
            </div>
            <p class="muted" style="font-size:0.8rem;margin:0 0 8px">
              Aplique ajustes instantâneos em qualquer personagem para testar classes, builds ou economia (reentre com o personagem se ele estiver online).
            </p>
            <div class="admin-inline-form" style="margin-bottom:10px">
              <select class="admin-input" data-ref="debugCharSelect" style="flex:1">
                ${o.length===0?'<option value="0">Nenhum personagem disponível</option>':o.map(u=>`<option value="${u.id}"${u.id===b?" selected":""}>${v(u.name)} — Nv.${u.level} ${v(u.job)} (${v(u.account)})</option>`).join("")}
              </select>
            </div>
            <div class="admin-debug-preset-grid">
              <button type="button" class="btn btn-primary btn-xs" data-debug-preset="boost_lv80">${l("zap",14)} Boost Teste Lv80 + 10M + 999 IMP</button>
              <button type="button" class="btn btn-ghost btn-xs" data-debug-preset="add_10_levels">${l("zap",13)} +10 Níveis (+15 AP / +10 TP)</button>
              <button type="button" class="btn btn-ghost btn-xs" data-debug-preset="add_1m_gold">${l("coins",13)} +1.000.000 Ouro</button>
              <button type="button" class="btn btn-ghost btn-xs" data-debug-preset="add_500_imp">${l("sparkles",13)} +500 IMP</button>
              <button type="button" class="btn btn-ghost btn-xs" data-debug-preset="full_hp_sp">${l("heart",13)} Full HP / SP</button>
              <button type="button" class="btn btn-danger btn-xs" data-debug-preset="reset_stats_refund_ap">${l("refresh",13)} Resetar Atributos (Devolver AP)</button>
            </div>
          </article>
        </div>
      </div>

      <!-- ItemInfo.txt Search & GM Command Helper -->
      <article class="glass-panel admin-card" style="margin-top:14px">
        <div class="admin-card-head">
          <div>
            <h3>${l("search",13)} Buscador de Itens &amp; Comandos GM (ItemInfo.txt)</h3>
            <p class="muted" style="font-size:0.78rem;margin:2px 0 0">Busque qualquer item por ID ou nome e copie o comando GM <code>&amp;make ID QTD</code> para spawnar dentro do jogo.</p>
          </div>
          <div class="admin-inline-form">
            <input type="search" class="admin-input" data-ref="itemSearchInput" placeholder="Buscar item (ex: Sword, 831, Fairy)..." value="${v(T)}" />
            <button type="button" class="btn btn-primary btn-xs" data-act="search-items">Buscar</button>
          </div>
        </div>
        <div class="admin-items-grid" data-ref="itemsGrid">
          ${O.map(u=>`
            <div class="admin-item-card">
              <div class="admin-item-ico"><img data-gm-icon="${v(u.icon)}" alt="" /></div>
              <div class="admin-item-meta">
                <strong>#${u.id} · ${v(u.name)}</strong>
                <small class="muted">Nv.${u.needLv} · ${Number(u.price||0).toLocaleString("pt-BR")} G</small>
              </div>
              <button type="button" class="btn btn-ghost btn-xs" data-copy-make="${u.id}" title="Copiar comando GM">&amp;make</button>
            </div>
          `).join("")}
        </div>
      </article>
    `,a.apiBaseUrl&&c.querySelectorAll("img[data-gm-icon]").forEach(u=>{da(u,a.apiBaseUrl,u.dataset.gmIcon||"")});const E=c.querySelector('[data-ref="ratesForm"]');c.querySelectorAll("[data-rate-preset]").forEach(u=>{u.addEventListener("click",()=>{const h=y[Number(u.dataset.ratePreset)];if(!(!h||!E)){for(const[P,F]of Object.entries(h)){if(P==="label")continue;const le=E.elements.namedItem(P);le&&(le.value=String(F))}w(`Preset "${h.label}" preenchido! Clique em "Aplicar Rates Ao Vivo" para ativar.`)}})}),E?.addEventListener("submit",async u=>{u.preventDefault();const h=new FormData(E);try{const P=await a.api.updateServerRates({exp:Number(h.get("exp")),teamExp:Number(h.get("teamExp")),drop:Number(h.get("drop")),shipExp:Number(h.get("shipExp")),fairyExp:Number(h.get("fairyExp")),missionGold:Number(h.get("missionGold")),resource:Number(h.get("resource")),extraExpMult:Number(h.get("extraExpMult")),maxLevel:Number(h.get("maxLevel")),noDeathPenalty:h.get("noDeathPenalty")==="on",freeGuildCreate:h.get("freeGuildCreate")==="on",announceInGame:h.get("announceInGame")==="on"});M=P.rates,w(`Rates atualizados ao vivo! (EXP ${P.rates.exp}× · Drop ${P.rates.drop}×)`),re()}catch(P){w(P instanceof Error?P.message:String(P),"err")}}),c.querySelector('[data-act="reset-rates-1x"]')?.addEventListener("click",async()=>{try{M=(await a.api.updateServerRates({exp:1,teamExp:1,drop:1,shipExp:1,fairyExp:1,missionGold:1,resource:1,extraExpMult:1,maxLevel:80,noDeathPenalty:!1,freeGuildCreate:!1,announceInGame:!0})).rates,w("Rates restaurados para o padrão 1× oficial!"),re()}catch(u){w(u instanceof Error?u.message:String(u),"err")}});const A=c.querySelector('[data-ref="broadcastForm"]');A?.addEventListener("submit",async u=>{u.preventDefault();const h=new FormData(A),P=String(h.get("message")||"").trim();if(P)try{const F=await a.api.sendLiveBroadcast(P);M&&(M.noticeSeq=F.noticeSeq,M.noticeText=F.message),w(`Broadcast #${F.noticeSeq} enviado para os GameServers!`),re()}catch(F){w(F instanceof Error?F.message:String(F),"err")}});const B=c.querySelector('[data-ref="debugCharSelect"]');B?.addEventListener("change",()=>{b=Number(B.value)||0}),c.querySelectorAll("[data-debug-preset]").forEach(u=>{u.addEventListener("click",async()=>{const h=u.dataset.debugPreset;if(!b){w("Selecione um personagem primeiro.","err");return}u.disabled=!0;try{await a.api.applyDebugCharPreset(b,h),w(`Preset "${h}" aplicado ao personagem #${b}!`),await G()}catch(P){w(P instanceof Error?P.message:String(P),"err")}finally{u.disabled=!1}})});const L=async()=>{T=c.querySelector('[data-ref="itemSearchInput"]')?.value.trim()||"";try{O=(await a.api.searchGameItems(T,24)).items||[],re()}catch(h){w(h instanceof Error?h.message:String(h),"err")}};c.querySelector('[data-act="search-items"]')?.addEventListener("click",()=>void L()),c.querySelector('[data-ref="itemSearchInput"]')?.addEventListener("keydown",u=>{u.key==="Enter"&&(u.preventDefault(),L())}),c.querySelectorAll("[data-copy-make]").forEach(u=>{u.addEventListener("click",async()=>{const h=`&make ${u.dataset.copyMake} 1`;try{await navigator.clipboard.writeText(h),w(`Comando "${h}" copiado! Cole no chat do jogo com sua conta GM.`)}catch{window.prompt("Comando GM:",h)}})})}return G(),e}class Fa{constructor(e,t){this.apiBaseUrl=e,this.getToken=t}async request(e,t={}){const s=this.getToken();if(!s)throw new Error("Sessão de administrador não encontrada.");const r={Authorization:`Bearer ${s}`,...t.headers};t.body&&!r["Content-Type"]&&(r["Content-Type"]="application/json");const p=await fetch(`${this.apiBaseUrl}${e}`,{...t,headers:r,cache:"no-store"}),m=await p.json().catch(()=>({}));if(!p.ok)throw new Error(String(m.error??`HTTP ${p.status}`));return m}getOverview(){return this.request("/api/admin/overview")}listPlayers(e="",t="all"){const s=new URLSearchParams;return e&&s.set("q",e),t&&s.set("filter",t),this.request(`/api/admin/players?${s.toString()}`)}getPlayerDetail(e){return this.request(`/api/admin/players/${encodeURIComponent(e)}`)}setPlayerRole(e,t,s){return this.request(`/api/admin/players/${encodeURIComponent(e)}/role`,{method:"POST",body:JSON.stringify({role:t,gmLevel:s})})}setPlayerBan(e,t,s=""){return this.request(`/api/admin/players/${encodeURIComponent(e)}/ban`,{method:"POST",body:JSON.stringify({banned:t,reason:s})})}kickPlayer(e,t=""){return this.request(`/api/admin/players/${encodeURIComponent(e)}/kick`,{method:"POST",body:JSON.stringify({reason:t})})}unlockPlayer(e){return this.request(`/api/admin/players/${encodeURIComponent(e)}/unlock`,{method:"POST",body:JSON.stringify({})})}updateCharacter(e,t){return this.request(`/api/admin/characters/${e}/update`,{method:"POST",body:JSON.stringify(t)})}getGeneralLogs(e={}){const t=new URLSearchParams;return e.source&&t.set("source",e.source),e.file&&t.set("file",e.file),e.q&&t.set("q",e.q),e.limit&&t.set("limit",String(e.limit)),this.request(`/api/admin/logs/general?${t.toString()}`)}getPlayerLogs(e){return this.request(`/api/admin/logs/player/${encodeURIComponent(e)}`)}controlServer(e){return this.request("/api/admin/server/control",{method:"POST",body:JSON.stringify({action:e})})}listAnnouncements(){return this.request("/api/admin/announcements")}createAnnouncement(e){return this.request("/api/admin/announcements",{method:"POST",body:JSON.stringify(e)})}deleteAnnouncement(e){return this.request(`/api/admin/announcements/${e}`,{method:"DELETE"})}getServerRates(){return this.request("/api/admin/rates")}updateServerRates(e){return this.request("/api/admin/rates",{method:"POST",body:JSON.stringify(e)})}sendLiveBroadcast(e){return this.request("/api/admin/debug/broadcast",{method:"POST",body:JSON.stringify({message:e})})}applyDebugCharPreset(e,t){return this.request("/api/admin/debug/char-preset",{method:"POST",body:JSON.stringify({charId:e,preset:t})})}searchGameItems(e,t=40){const s=new URLSearchParams({q:e,limit:String(t)});return this.request(`/api/admin/debug/items?${s.toString()}`)}}async function _a(a){if(!a)return[];const e=await fetch(`${a}/api/announcements`,{cache:"no-store"});if(!e.ok)return[];const t=await e.json();return Array.isArray(t.announcements)?t.announcements:[]}const za=[{tag:"NOVIDADE",tagKind:"gold",dateLabel:"Beta Aberto · 2026",title:"Arquipélago DX9 agora jogável direto do navegador!",summary:"Lançamos o Portal Web e o Cliente Nativo C++ em WebAssembly + WebGL 2 para PC, Android e iOS. Entre com um toque usando Google ou Discord sem baixar instaladores.",highlights:["HUD móvel nativo com joystick 360°, arco de habilidades, poções e menus otimizados","Editor livre de HUD no PC e no celular (posição, tamanho até 220% e rotação horizontal/vertical)","Desempenho suave em 60 FPS com streaming de assets sob demanda"]},{tag:"CROSS-PLAY",tagKind:"teal",dateLabel:"Servidor Unificado",title:"Mesmo mundo entre Cliente PC DX9 e Web Mobile",summary:"Todos os jogadores compartilham exatamente o mesmo servidor oficial em tempo real. Personagens, níveis, equipamentos, chat, missões e combates são sincronizados.",highlights:["Encontre amigos do cliente Windows diretamente em Argent City, Shaitan e Icicle","Chat minimalista, padrão ou imersivo e controle moderno WASD no PC","Keepalive em segundo plano para manter sua sessão estável"]}];function pe(a){return String(a??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function Wa(a=""){const e=document.createElement("section");e.className="portal-section";const t=s=>{const r=e.querySelector('[data-ref="newsGrid"]');r&&(r.innerHTML=s.map(p=>`
        <article class="glass-panel news-card">
          <div class="news-meta">
            <span class="badge badge-${pe(p.tagKind||"gold")}">${pe(p.tag)}</span>
            <span class="muted">${pe(p.dateLabel||"")}</span>
          </div>
          <h3>${pe(p.title)}</h3>
          <p class="news-summary">${pe(p.summary)}</p>
          ${p.highlights?.length?`<ul class="news-list">${p.highlights.map(m=>`<li>${pe(m)}</li>`).join("")}</ul>`:""}
        </article>
      `).join(""))};return e.innerHTML=`
    <div class="section-header-row">
      <div>
        <span class="eyebrow-pill">Diário de Bordo</span>
        <h2>Anúncios &amp; Notas do Servidor</h2>
        <p class="muted">Acompanhe atualizações do servidor, eventos navais e novidades do cliente WebGL 2.</p>
      </div>
    </div>
    <div class="news-grid" data-ref="newsGrid"></div>
  `,t(za),a&&_a(a).then(s=>{s.length>0&&t(s)}).catch(()=>{}),e}const ia={garner:"Argent City",magicsea:"Shaitan City",darkblue:"Icicle Castle",arquipelago:"Arquipélago",lonetower:"Lone Tower",darkswamp:"Dark Swamp"};function Z(a){return String(a??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function Ja(a){const e=document.createElement("section");e.className="portal-section play-hub-section";const t=a.user.characters||[],s=a.user.provider==="discord"?"Discord":"Google";let r=null;e.innerHTML=`
    <div class="play-hero glass-panel">
      <div class="play-hero-content">
        <div class="play-hero-badges">
          <span class="eyebrow-pill">WebAssembly + WebGL 2 Nativo</span>
          ${a.user.isAdmin?`<span class="badge badge-gold">${l("crown",13)} Administrador</span>`:""}
        </div>
        <h1>Pronto para zarpar, ${Z(a.user.displayName)}!</h1>
        <p class="muted">
          Sua sessão via <strong>${s}</strong> (<code class="mono-sm">${Z(a.user.gameAccount)}</code>) já está autenticada no portal.
          Ao clicar em <strong>Entrar no Jogo</strong>, o cliente 3D carrega direto no servidor sem precisar fazer login novamente.
        </p>

        <div class="auth-status-banner ${a.status.online?"online":"offline"}" style="margin: 14px 0 18px;">
          <span class="status-dot"></span>
          <span>${Z(a.status.detail)}${a.status.latencyMs!==null?` · ${a.status.latencyMs} ms`:""}</span>
        </div>

        <div class="play-hero-actions">
          <button type="button" class="btn btn-primary btn-lg" data-action="launch-main" ${a.status.online?"":"disabled"}>
            ${l("play",16)} Entrar no Arquipélago (Jogar Agora)
          </button>
          ${a.user.isAdmin&&a.onOpenAdmin?`<button type="button" class="btn btn-admin" data-action="open-admin">${l("shieldCheck",15)} Painel Admin</button>`:""}
          <button type="button" class="btn btn-ghost" data-action="refresh">${l("refresh",14)} Status</button>
        </div>
      </div>

      <div class="play-hero-features">
        <div class="play-feature-pill">
          <strong>60 FPS</strong>
          <span>PC &amp; Celular</span>
        </div>
        <div class="play-feature-pill">
          <strong>Cross-Play</strong>
          <span>Mesmo servidor PC</span>
        </div>
        <div class="play-feature-pill">
          <strong>HUD Livre</strong>
          <span>Editor completo</span>
        </div>
      </div>
    </div>

    <div class="play-chars-section">
      <div class="section-header-row" style="margin-bottom: 12px;">
        <div>
          <span class="eyebrow-pill">Tripulação Sincronizada</span>
          <h2>Seus Personagens</h2>
        </div>
      </div>
      <div data-ref="chars-slot"></div>
    </div>
  `;const p=e.querySelector('[data-ref="chars-slot"]');function m(){r&&r.length>0?p.innerHTML=`
        <div class="play-chars-grid">
          ${r.map(g=>`
            <article class="glass-panel play-char-card">
              <div class="play-char-mini-top">
                <div class="play-char-mini-avatar">
                  <img data-head-icon="${g.race.id}" alt="${Z(g.name)}" />
                  <span class="play-char-mini-lv">Nv.${g.level}</span>
                </div>
                <div class="play-char-mini-id">
                  <div class="play-char-mini-name">
                    <h3>${Z(g.name)}</h3>
                    <span class="play-char-dot ${g.online?"on":"off"}" title="${g.online?"Online":"Offline"}"></span>
                  </div>
                  <div class="play-char-mini-sub">${Z(g.job)} · ${l("mapPin",12)} ${Z(ia[g.map]||g.mapLabel||g.map)}</div>
                </div>
              </div>

              <div class="play-char-mini-bars">
                <div class="play-mini-bar-row">
                  <span>HP</span>
                  <div class="play-mini-bar"><div class="play-mini-bar-fill hp" style="width:${g.stats.hpPct}%"></div></div>
                  <strong>${K(g.stats.hp)}/${K(g.stats.maxHp)}</strong>
                </div>
                <div class="play-mini-bar-row">
                  <span>SP</span>
                  <div class="play-mini-bar"><div class="play-mini-bar-fill sp" style="width:${g.stats.spPct}%"></div></div>
                  <strong>${K(g.stats.sp)}/${K(g.stats.maxSp)}</strong>
                </div>
              </div>

              <div class="play-char-mini-stats">
                <span><small>ATQ</small><strong>${g.stats.combat.minAtk}-${g.stats.combat.maxAtk}</strong></span>
                <span><small>DEF</small><strong>${g.stats.combat.def}</strong></span>
                <span><small>OURO</small><strong>${K(g.gold)}</strong></span>
              </div>

              <div class="play-char-mini-actions">
                <button type="button" class="btn btn-primary btn-sm" data-launch-char="${Z(g.name)}" ${a.status.online?"":"disabled"}>
                  ${l("play",13)} Jogar
                </button>
                <button type="button" class="btn btn-ghost btn-sm" data-inspect-char="${Z(g.name)}">
                  ${l("cube",13)} Ficha 3D
                </button>
              </div>
            </article>
          `).join("")}
        </div>
      `:t.length>0?p.innerHTML=`
        <div class="play-chars-grid">
          ${t.map(g=>`
            <article class="glass-panel play-char-card">
              <div class="play-char-head">
                <div>
                  <h3>${Z(g.name)}</h3>
                  <span class="badge badge-teal">${Z(g.job||"Newbie")} · Nv. ${g.level}</span>
                </div>
                <span class="play-char-gold">${l("coins",13)} ${K(Number(g.gold||0))}</span>
              </div>
              <div class="play-char-loc muted">
                ${l("mapPin",12)} ${Z(ia[g.map]||g.map)} (${Math.round(g.x/100)}, ${Math.round(g.y/100)})
              </div>
              <div class="play-char-mini-actions">
                <button type="button" class="btn btn-primary btn-sm" data-launch-char="${Z(g.name)}" ${a.status.online?"":"disabled"}>
                  ${l("play",13)} Jogar
                </button>
                <button type="button" class="btn btn-ghost btn-sm" data-inspect-char="${Z(g.name)}">
                  ${l("cube",13)} Ficha 3D
                </button>
              </div>
            </article>
          `).join("")}
        </div>
      `:p.innerHTML=`
        <div class="glass-panel play-empty-chars">
          <p class="muted">Nenhum personagem criado ainda nesta conta. Clique em <strong>Entrar no Arquipélago</strong> para criar seu primeiro pirata dentro do jogo!</p>
        </div>
      `,p.querySelectorAll("img[data-head-icon]").forEach(g=>{const d=Math.max(1,Math.min(4,Number(g.dataset.headIcon)||1));ve(a.config.apiBaseUrl,`texture/ui/HEAD/${d}.tga`).then(f=>{f&&(g.src=f)})}),p.querySelectorAll("[data-launch-char]").forEach(g=>{g.addEventListener("click",()=>{const d=g.getAttribute("data-launch-char")||void 0;a.onLaunchGame(d)})}),p.querySelectorAll("[data-inspect-char]").forEach(g=>{g.addEventListener("click",()=>{const d=g.getAttribute("data-inspect-char");d&&a.onInspectChar(d)})})}return m(),a.sessionToken&&a.config.apiBaseUrl&&new je(a.config.apiBaseUrl).listMyCharacters(a.sessionToken).then(d=>{Array.isArray(d.characters)&&d.characters.length>0&&(r=d.characters,m())}).catch(()=>{}),e.querySelector('[data-action="launch-main"]')?.addEventListener("click",()=>a.onLaunchGame()),e.querySelector('[data-action="open-admin"]')?.addEventListener("click",()=>a.onOpenAdmin?.()),e.querySelector('[data-action="refresh"]')?.addEventListener("click",a.onRefreshStatus),e}const ra=[{id:"jogar",label:"Jogar",icon:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><polygon points="6 3 20 12 6 21 6 3"/></svg>'},{id:"anuncios",label:"Anúncios",icon:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2"/><path d="M10 6h8"/><path d="M10 10h8"/><path d="M10 14h4"/></svg>'},{id:"loja",label:"Loja",icon:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>'},{id:"conta",label:"Conta",icon:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>'},{id:"admin",label:"Admin",adminOnly:!0,icon:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>'}];class Za{constructor(e,t){j(this,"root");j(this,"mainSlot");j(this,"topNav");j(this,"bottomNav");j(this,"statusEl");j(this,"userBadgeEl");j(this,"callbacks");this.callbacks=t,this.root=document.createElement("div"),this.root.className="portal-shell",this.topNav=document.createElement("header"),this.topNav.className="portal-header",this.topNav.innerHTML=`
      <div class="portal-header-inner">
        <div class="brand-lockup">
          <img src="/arquipelago-dx9-web/icon.svg" alt="" width="30" height="30" />
          <div class="brand-text">
            <strong>${e.serverName}</strong>
            <span>Portal Web 3D</span>
          </div>
        </div>
        <nav class="desktop-nav" aria-label="Navegação principal">
          ${ra.map(s=>`
            <button type="button" class="nav-tab${s.adminOnly?" nav-tab-admin hidden":""}" data-tab="${s.id}"${s.adminOnly?' data-admin-only="1"':""}>
              ${s.icon}
              <span>${s.label}</span>
            </button>
          `).join("")}
        </nav>
        <div class="header-right">
          <div class="header-status-pill" data-ref="status">
            <span class="status-dot"></span>
            <span>Verificando...</span>
          </div>
          <button type="button" class="header-user-pill" data-ref="userBadge">Entrar</button>
        </div>
      </div>
    `,this.statusEl=this.topNav.querySelector('[data-ref="status"]'),this.userBadgeEl=this.topNav.querySelector('[data-ref="userBadge"]'),this.userBadgeEl.addEventListener("click",()=>this.callbacks.onTabChange("conta")),this.mainSlot=document.createElement("main"),this.mainSlot.className="portal-main",this.bottomNav=document.createElement("nav"),this.bottomNav.className="mobile-bottom-nav",this.bottomNav.setAttribute("aria-label","Navegação móvel"),this.bottomNav.innerHTML=ra.map(s=>`
      <button type="button" class="mobile-nav-tab${s.adminOnly?" nav-tab-admin hidden":""}" data-tab="${s.id}"${s.adminOnly?' data-admin-only="1"':""}>
        ${s.icon}
        <span>${s.label}</span>
      </button>
    `).join(""),this.root.append(this.topNav,this.mainSlot,this.bottomNav),this.root.querySelectorAll("[data-tab]").forEach(s=>{s.addEventListener("click",()=>{const r=s.dataset.tab;r&&this.callbacks.onTabChange(r)})})}setActiveTab(e){this.root.querySelectorAll("[data-tab]").forEach(t=>{t.classList.toggle("active",t.dataset.tab===e)})}setImmersiveMode(e){document.body.classList.toggle("in-world",e),this.root.classList.toggle("immersive",e)}updateStatus(e){this.statusEl.classList.toggle("online",e.online),this.statusEl.classList.toggle("offline",!e.online);const t=e.online?`Online${e.latencyMs!==null?` · ${e.latencyMs}ms`:""}`:e.configured?"Offline":"Sem Gateway";this.statusEl.innerHTML=`<span class="status-dot"></span><span>${t}</span>`}updateUser(e){const t=!!e?.isAdmin;if(this.root.querySelectorAll('[data-admin-only="1"]').forEach(s=>{s.classList.toggle("hidden",!t)}),!e){this.userBadgeEl.textContent="Entrar",this.userBadgeEl.classList.remove("logged-in","is-admin");return}this.userBadgeEl.innerHTML=t?`<span class="admin-crown-pill">ADMIN</span><span>${e.displayName.slice(0,14)}</span>`:e.displayName.slice(0,16),this.userBadgeEl.classList.add("logged-in"),this.userBadgeEl.classList.toggle("is-admin",t)}setContent(e){this.mainSlot.innerHTML="",this.mainSlot.appendChild(e)}}const Ka=[{name:"Velas do Corsário Dourado",category:"Visual de Navio",description:"Conjunto de velas bordadas com brasão dourado do Arquipélago para qualquer embarcação.",iconName:"ship",accent:"#E8B84B"},{name:"Casco Ébano Real",category:"Visual de Navio",description:"Acabamento em madeira escura com detalhes turquesa fosforescentes sob a luz do mar.",iconName:"anchor",accent:"#2DD4BF"},{name:"Traje do Almirante",category:"Aparência",description:"Casaco náutico cerimonial e tricórnio clássico — puramente estético.",iconName:"compass",accent:"#38BDF8"},{name:"Bandeira Pioneiro Beta",category:"Emblema",description:"Flâmula comemorativa exclusiva para navegadores da temporada inaugural.",iconName:"flag",accent:"#F59E0B"}];function Xa(){const a=document.createElement("section");return a.className="portal-section",a.innerHTML=`
    <div class="store-hero glass-panel">
      <div>
        <span class="badge badge-gold">Em breve — Temporada 1</span>
        <h2>Loja Naval de Cosméticos</h2>
        <p class="muted">
          Personalize seu navio e sua tripulação com velas, cascos e trajes exclusivos.
          Todos os itens serão <strong>100% cosméticos</strong> — nenhuma vantagem competitiva.
        </p>
      </div>
      <div class="store-hero-badge">${l("ship",18)} T1</div>
    </div>

    <div class="store-grid">
      ${Ka.map(e=>`
        <article class="glass-panel store-card">
          <div class="store-icon" style="--item-accent:${e.accent}">${l(e.iconName,26)}</div>
          <span class="store-cat">${e.category}</span>
          <h3>${e.name}</h3>
          <p class="muted">${e.description}</p>
          <button type="button" class="btn btn-ghost btn-block" disabled>
            Disponível na Temporada 1
          </button>
        </article>
      `).join("")}
    </div>
  `,a}const xe="arquipelago_session_token",Be="arquipelago_session_user",oa="https://accounts.google.com/gsi/client";let Ae=null;function Re(a,e,t){const s=a.user&&typeof a.user=="object"?a.user:a,p=String(s.provider??a.provider??t??"google").toLowerCase()==="discord"?"discord":"google",m=String(s.displayName??s.name??s.username??s.global_name??a.displayName??a.name??"Navegador"),g=String(s.gameAccount??s.accountName??s.game_account??s.actName??a.gameAccount??a.accountName??m),d=typeof s.avatarUrl=="string"?s.avatarUrl:typeof s.avatar=="string"?s.avatar:typeof s.picture=="string"?s.picture:void 0,f=typeof s.email=="string"?s.email:void 0,S=String(a.sessionToken??a.token??s.sessionToken??e),x=String(s.id??s.sub??a.id??g),q=Number(s.gmLevel??a.gmLevel??0)||0,C=String(s.role??a.role??(q>=99?"admin":"user")).toLowerCase(),I=!!(s.isAdmin??a.isAdmin)||C==="admin"||q>=99,D=I?"admin":C==="mod"?"mod":"user",U=a.account&&typeof a.account=="object"?a.account:{},M=Array.isArray(U.characters)?U.characters:Array.isArray(s.characters)?s.characters:void 0;return{id:x,provider:p,displayName:m,avatarUrl:d,email:f,gameAccount:g,sessionToken:S,role:D,isAdmin:I,gmLevel:q,imp:typeof U.imp=="number"?U.imp:void 0,credit:typeof U.credit=="number"?U.credit:void 0,characters:M}}class Qa{constructor(e){j(this,"config");j(this,"user",null);j(this,"listeners",new Set);this.config=e}get currentUser(){return this.user}get sessionToken(){return this.user?.sessionToken??localStorage.getItem(xe)}subscribe(e){return this.listeners.add(e),()=>this.listeners.delete(e)}setUser(e){this.user=e,e?(localStorage.setItem(xe,e.sessionToken),localStorage.setItem(Be,JSON.stringify(e))):(localStorage.removeItem(xe),localStorage.removeItem(Be));for(const t of this.listeners)t(e)}async initialize(){const e=this.consumeDiscordHashToken();if(e)try{return{user:await this.loginWithDiscordToken(e)}}catch(s){return{user:null,error:s instanceof Error?s.message:"Falha ao autenticar com Discord."}}const t=localStorage.getItem(xe);if(!t)return{user:null};if(!this.config.apiBaseUrl){const s=this.readCachedUser();return s?(this.user=s,{user:s}):{user:null}}try{const s=await fetch(`${this.config.apiBaseUrl}/api/me`,{method:"GET",headers:{Authorization:`Bearer ${t}`}});if(!s.ok){const m=await s.json().catch(()=>({}));return(s.status===401||s.status===403)&&this.setUser(null),{user:null,error:s.status===403&&m.error?String(m.error):void 0}}const r=await s.json(),p=Re(r,t);return this.setUser(p),{user:p}}catch{const s=this.readCachedUser();return s?(this.user=s,{user:s}):{user:null}}}readCachedUser(){try{const e=localStorage.getItem(Be);return e?JSON.parse(e):null}catch{return null}}consumeDiscordHashToken(){const e=window.location.hash;if(!e||!e.includes("access_token="))return null;const s=new URLSearchParams(e.slice(1)).get("access_token");if(s){const r=`${window.location.pathname}${window.location.search}`;window.history.replaceState(null,"",r)}return s}getCleanRedirectUri(){const e="/arquipelago-dx9-web/";return`${window.location.origin}${e.endsWith("/")?e:`${e}/`}`}startDiscordLogin(){try{sessionStorage.setItem("arquipelago_post_login_path",window.location.pathname+window.location.search)}catch{}const e=encodeURIComponent(this.getCleanRedirectUri()),t=`https://discord.com/oauth2/authorize?client_id=${encodeURIComponent(this.config.discordClientId)}&response_type=token&redirect_uri=${e}&scope=identify`;window.location.assign(t)}async loginWithDiscordToken(e){this.assertApiConfigured();const t=await fetch(`${this.config.apiBaseUrl}/api/auth/discord`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({accessToken:e})}),s=await t.json().catch(()=>({}));if(!t.ok)throw new Error(String(s.error??s.message??`Erro Discord (${t.status})`));const r=Re(s,"","discord");if(!r.sessionToken)throw new Error("Servidor não retornou token de sessão.");return this.setUser(r),r}async loginWithGoogleIdToken(e){this.assertApiConfigured();const t=await fetch(`${this.config.apiBaseUrl}/api/auth/google`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({idToken:e})}),s=await t.json().catch(()=>({}));if(!t.ok)throw new Error(String(s.error??s.message??`Erro Google (${t.status})`));const r=Re(s,"","google");if(!r.sessionToken)throw new Error("Servidor não retornou token de sessão.");return this.setUser(r),r}loadGoogleScript(){return window.google?.accounts?.id?Promise.resolve():Ae||(Ae=new Promise((e,t)=>{const s=document.querySelector(`script[src="${oa}"]`);if(s){s.addEventListener("load",()=>e(),{once:!0}),s.addEventListener("error",()=>t(new Error("Falha ao carregar Google Sign-In.")),{once:!0});return}const r=document.createElement("script");r.src=oa,r.async=!0,r.defer=!0,r.onload=()=>e(),r.onerror=()=>t(new Error("Falha ao carregar Google Sign-In.")),document.head.appendChild(r)}),Ae)}async mountGoogleButton(e,t,s){try{await this.loadGoogleScript();const r=window.google?.accounts?.id;return r?(r.initialize({client_id:this.config.googleClientId,ux_mode:"popup",callback:async p=>{if(!p.credential){s("Credencial do Google não recebida.");return}try{const m=await this.loginWithGoogleIdToken(p.credential);t(m)}catch(m){s(m instanceof Error?m.message:"Falha na autenticação Google.")}}}),e.innerHTML="",r.renderButton(e,{theme:"filled_black",size:"large",text:"signin_with",shape:"rectangular",width:Math.min(340,Math.max(240,e.clientWidth||300)),locale:"pt-BR"}),!0):!1}catch{return!1}}triggerGooglePrompt(){window.google?.accounts?.id?.prompt()}logout(){this.setUser(null)}async checkServerStatus(){if(!this.config.apiBaseUrl)return{online:!1,configured:!1,latencyMs:null,detail:"Gateway aguardando configuração (config.json ou ?api=)"};const e=performance.now();try{const t=await fetch(`${this.config.apiBaseUrl}/api/health`,{method:"GET",cache:"no-store"}),s=Math.round(performance.now()-e);if(!t.ok)return{online:!1,configured:!0,latencyMs:s,detail:`Servidor respondeu HTTP ${t.status}`};const r=await t.json().catch(()=>({})),p=String(r.status??"ok").toLowerCase(),m=p==="ok"||p==="online"||r.ok===!0;return{online:m,configured:!0,latencyMs:s,detail:m?"Online — Cross-Play Ativo":"Servidor em manutenção",playersOnline:typeof r.playersOnline=="number"?r.playersOnline:void 0}}catch{return{online:!1,configured:!0,latencyMs:null,detail:"Servidor temporariamente inacessível"}}}assertApiConfigured(){if(!this.config.apiBaseUrl)throw new Error("O servidor gateway ainda não está configurado neste portal. Configure public/config.json ou use ?api=URL.")}}const ue="/arquipelago-dx9-web/".replace(/\/+$/,""),Ya={overview:"",players:"jogadores",debug:"debug",logs:"logs",server:"servidor",announcements:"anuncios"},et={"":"overview",jogadores:"players",players:"players",debug:"debug",rates:"debug",logs:"logs",servidor:"server",server:"server",anuncios:"announcements",announcements:"announcements"};function Ge(a,e){let t=a;ue&&t.startsWith(ue)&&(t=t.slice(ue.length));const s=t.replace(/^\/+|\/+$/g,"").split("/").filter(Boolean),r=(s[0]||"").toLowerCase();if(r==="personagens"||r==="personagem"||r==="characters"||r==="armory"){const m=s[1]?decodeURIComponent(s[1]):null;return m?{tab:"char_share",adminSub:"overview",charName:m}:{tab:"conta",adminSub:"overview",charName:null}}if(r==="anuncios"||r==="news")return{tab:"anuncios",adminSub:"overview",charName:null};if(r==="loja"||r==="store")return{tab:"loja",adminSub:"overview",charName:null};if(r==="conta"||r==="account"){const m=(s[1]||"").toLowerCase();return{tab:"conta",adminSub:"overview",charName:(m==="personagem"||m==="personagens")&&s[2]?decodeURIComponent(s[2]):null}}if(r==="admin")return{tab:"admin",adminSub:et[(s[1]||"").toLowerCase()]||"overview",charName:null};const p=new URLSearchParams(e).get("tab");return p==="personagens"?{tab:"conta",adminSub:"overview",charName:null}:p&&["jogar","anuncios","loja","conta","admin"].includes(p)?{tab:p,adminSub:"overview",charName:null}:{tab:"jogar",adminSub:"overview",charName:null}}function ge(a,e="overview",t){const s=ue||"",r=window.location.search;if(a==="jogar")return`${s}/${r}`;if(a==="char_share")return t?`${s}/personagens/${encodeURIComponent(t)}${r}`:`${s}/conta${r}`;if(a==="conta")return t?`${s}/conta/personagem/${encodeURIComponent(t)}${r}`:`${s}/conta${r}`;if(a==="admin"){const p=Ya[e];return p?`${s}/admin/${p}${r}`:`${s}/admin${r}`}return`${s}/${a}${r}`}class at{constructor(){j(this,"config");j(this,"auth");j(this,"adminApi");j(this,"shell");j(this,"activeTab","jogar");j(this,"activeAdminSub","overview");j(this,"activeCharName",null);j(this,"activeDispose",null);j(this,"user",null);j(this,"status",{online:!1,configured:!1,latencyMs:null,detail:"Verificando servidor..."});j(this,"authError")}async start(){const e=document.getElementById("app");if(!e)return;const t=Ge(window.location.pathname,window.location.search);this.activeTab=t.tab,this.activeAdminSub=t.adminSub,this.activeCharName=t.charName||null,this.config=await Ca(),this.auth=new Qa(this.config),this.adminApi=new Fa(this.config.apiBaseUrl,()=>this.auth.sessionToken),this.shell=new Za(this.config,{onTabChange:m=>{this.navigateTo(m,"overview",!0,null)}}),e.appendChild(this.shell.root),this.shell.setActiveTab(this.activeTab==="char_share"?"conta":this.activeTab),window.addEventListener("popstate",()=>{const m=Ge(window.location.pathname,window.location.search);this.navigateTo(m.tab,m.adminSub,!1,m.charName||null)});const s=window.location.hash.includes("access_token="),[r,p]=await Promise.all([this.auth.checkServerStatus(),this.auth.initialize()]);if(this.status=r,this.shell.updateStatus(this.status),this.user=p.user,this.authError=p.error,this.shell.updateUser(this.user),this.user&&s)try{const m=sessionStorage.getItem("arquipelago_post_login_path");if(m){if(sessionStorage.removeItem("arquipelago_post_login_path"),m.includes("/play")){window.location.replace(m);return}const g=new URL(m,window.location.origin),d=Ge(g.pathname,g.search);(d.tab!=="admin"||this.user.isAdmin)&&(this.activeTab=d.tab,this.activeAdminSub=d.adminSub,this.activeCharName=d.charName||null,window.history.replaceState(null,"",ge(this.activeTab,this.activeAdminSub,this.activeCharName)))}}catch{}this.activeTab==="admin"&&!this.user?.isAdmin&&(this.activeTab="jogar",this.activeAdminSub="overview",window.history.replaceState(null,"",ge("jogar"))),this.shell.setActiveTab(this.activeTab==="char_share"?"conta":this.activeTab),this.renderActiveTab(),window.setInterval(()=>{this.refreshServerStatus()},3e4)}buildShareUrl(e){const t=ue||"";return`${window.location.origin}${t}/personagens/${encodeURIComponent(e)}`}navigateTo(e,t="overview",s=!0,r=null){if(e==="admin"&&!this.user?.isAdmin&&(e="jogar",t="overview"),this.activeTab=e,this.activeAdminSub=t,this.activeCharName=e==="conta"||e==="char_share"?r:null,this.shell.setActiveTab(e==="char_share"?"conta":e),s){const p=ge(e,t,this.activeCharName);window.location.pathname+window.location.search!==p&&window.history.pushState(null,"",p)}this.renderActiveTab()}async refreshServerStatus(){this.status=await this.auth.checkServerStatus(),this.shell.updateStatus(this.status),(this.activeTab==="jogar"||this.activeTab==="conta"&&!this.activeCharName)&&this.renderActiveTab()}async handleAuthenticated(e){this.user=e,this.authError=void 0,this.shell.updateUser(e);const t=await this.auth.initialize();t.user&&(this.user=t.user,this.shell.updateUser(t.user));try{const r=sessionStorage.getItem("arquipelago_post_login_path");if(r&&(sessionStorage.removeItem("arquipelago_post_login_path"),r.includes("/play"))){window.location.assign(r);return}}catch{}const s=this.activeTab==="admin"&&this.user?.isAdmin?"admin":this.activeTab==="conta"?"conta":"jogar";this.navigateTo(s,this.activeAdminSub,!0,this.activeCharName)}launchWasmGame(e){if(!this.user){this.navigateTo("jogar","overview",!0);return}const t=new URLSearchParams;t.set("autostart","1");const s=new URLSearchParams(window.location.search).get("api");s&&t.set("gateway",s),e&&t.set("char",e);const r=ue||"",p=t.toString();window.location.assign(`${r}/play/${p?`?${p}`:""}`)}handleLogout(){this.auth.logout(),this.user=null,this.shell.updateUser(null),this.navigateTo("jogar","overview",!0)}mountContent(e,t){this.activeDispose?.(),this.activeDispose=t||null,this.shell.setContent(e)}renderActiveTab(){switch(this.activeTab){case"jogar":this.user?this.mountContent(Ja({user:this.user,config:this.config,status:this.status,sessionToken:this.auth.sessionToken,onLaunchGame:e=>this.launchWasmGame(e),onInspectChar:e=>this.navigateTo("conta","overview",!0,e),onOpenAdmin:this.user.isAdmin?()=>this.navigateTo("admin","overview",!0):void 0,onRefreshStatus:()=>void this.refreshServerStatus()})):this.mountContent(pa({auth:this.auth,config:this.config,status:this.status,initialError:this.authError,onAuthenticated:e=>void this.handleAuthenticated(e)}));break;case"char_share":{const e=this.activeCharName;if(!e){this.navigateTo("conta","overview",!0,null);return}const t=Oa({apiBaseUrl:this.config.apiBaseUrl,charName:e,isLoggedIn:!!this.user,buildShareUrl:s=>this.buildShareUrl(s),onBack:()=>this.navigateTo(this.user?"conta":"jogar","overview",!0,null)});this.mountContent(t.element,t.dispose);break}case"anuncios":this.mountContent(Wa(this.config.apiBaseUrl));break;case"loja":this.mountContent(Xa());break;case"conta":{const e=ja({auth:this.auth,config:this.config,user:this.user,status:this.status,characterCount:this.user?.characters?.length??0,pingMs:this.status.latencyMs??0,initialCharName:this.activeCharName,buildShareUrl:t=>this.buildShareUrl(t),onSelectChar:t=>{this.activeCharName=t;const s=ge("conta","overview",t);window.location.pathname+window.location.search!==s&&window.history.pushState(null,"",s)},onAuthenticated:t=>void this.handleAuthenticated(t),onGoPlay:()=>this.navigateTo("jogar","overview",!0),onLaunchGame:t=>this.launchWasmGame(t),onOpenAdmin:this.user?.isAdmin?()=>this.navigateTo("admin","overview",!0):void 0,onLogout:()=>this.handleLogout(),onRefreshStatus:()=>void this.refreshServerStatus()});this.mountContent(e.element,e.dispose);break}case"admin":if(!this.user||!this.user.isAdmin){this.navigateTo("jogar","overview",!0);return}this.mountContent(Va({api:this.adminApi,apiBaseUrl:this.config.apiBaseUrl,user:this.user,initialSubTab:this.activeAdminSub,onSubTabChange:e=>{this.activeAdminSub=e;const t=ge("admin",e);window.location.pathname+window.location.search!==t&&window.history.pushState(null,"",t)}}));break}}}const tt=new at;tt.start();
