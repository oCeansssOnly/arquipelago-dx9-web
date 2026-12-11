var ha=Object.defineProperty;var ga=(a,e,t)=>e in a?ha(a,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):a[e]=t;var j=(a,e,t)=>ga(a,typeof e!="symbol"?e+"":e,t);import{W as va,S as la,A as ba,a as ya,P as fa,H as $a,D as Te,G as Ne,C as wa,M as qe,b as we,T as Sa,B as xa,V as Ze,c as ka,d as Aa,e as Se,f as Ea,g as ca,h as La,R as Ke}from"./three-CtW0Yggx.js";(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))s(o);new MutationObserver(o=>{for(const u of o)if(u.type==="childList")for(const m of u.addedNodes)m.tagName==="LINK"&&m.rel==="modulepreload"&&s(m)}).observe(document,{childList:!0,subtree:!0});function t(o){const u={};return o.integrity&&(u.integrity=o.integrity),o.referrerPolicy&&(u.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?u.credentials="include":o.crossOrigin==="anonymous"?u.credentials="omit":u.credentials="same-origin",u}function s(o){if(o.ep)return;o.ep=!0;const u=t(o);fetch(o.href,u)}})();const Ie="arquipelago_api_override",Ue="arquipelago_ws_override",me={apiBaseUrl:"",wsUrl:"",googleClientId:"301774544276-7ncpcotidvuuh5qods5ofb2099918tpo.apps.googleusercontent.com",discordClientId:"1576391849801818202",serverName:"Arquipélago DX9"};function ge(a){return a.trim().replace(/\/+$/,"")}function Ma(a){const e=ge(a);return e?e.startsWith("https://")?`wss://${e.slice(8)}/ws`:e.startsWith("http://")?`ws://${e.slice(7)}/ws`:e.startsWith("ws://")||e.startsWith("wss://")?e:`wss://${e}/ws`:""}async function Ca(){let a={};try{const S=await fetch("/arquipelago-dx9-web/config.json",{cache:"no-store"});S.ok&&(a=await S.json())}catch{}const e=new URLSearchParams(window.location.search),t=e.get("api")??e.get("gateway"),s=e.get("ws");if(t!==null){const y=ge(t);y?sessionStorage.setItem(Ie,y):sessionStorage.removeItem(Ie)}if(s!==null){const y=ge(s);y?sessionStorage.setItem(Ue,y):sessionStorage.removeItem(Ue)}const o=sessionStorage.getItem(Ie),u=sessionStorage.getItem(Ue),m=ge(t??o??a.apiBaseUrl??a.gatewayUrl??me.apiBaseUrl),d=ge(s??u??a.wsUrl??me.wsUrl)||Ma(m);return{apiBaseUrl:m,wsUrl:d,googleClientId:a.googleClientId||me.googleClientId,discordClientId:a.discordClientId||me.discordClientId,serverName:a.serverName||me.serverName}}class je{constructor(e){j(this,"base");this.base=e.replace(/\/+$/,"")}async listMyCharacters(e){const t=await fetch(`${this.base}/api/me/characters`,{headers:{Authorization:`Bearer ${e}`},cache:"no-store"}),s=await t.json().catch(()=>({}));if(!t.ok)throw new Error(s.error||`Erro HTTP ${t.status}`);return s}async getCharacter(e){const t=await fetch(`${this.base}/api/characters/${encodeURIComponent(e)}`,{cache:"no-store"}),s=await t.json().catch(()=>({}));if(!t.ok)throw new Error(s.error||`Personagem não encontrado (${t.status})`);return s.character}}const Xe={swords:'<polyline points="14.5 17.5 3 6 3 3 6 3 17.5 14.5"/><line x1="13" y1="19" x2="19" y2="13"/><line x1="16" y1="16" x2="20" y2="20"/><line x1="19" y1="21" x2="21" y2="19"/><polyline points="14.5 6.5 18 3 21 3 21 6 17.5 9.5"/><line x1="5" y1="14" x2="9" y2="18"/><line x1="7" y1="17" x2="4" y2="20"/><line x1="3" y1="19" x2="5" y2="21"/>',shield:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',shieldCheck:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',crown:'<path d="m2 4 3 12h14l3-12-6 7-4-7-4 7-6-7zm3 16h14"/>',heart:'<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',heartPulse:'<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/><path d="M3.22 12H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27"/>',droplet:'<path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/>',sparkles:'<path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/>',zap:'<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',flame:'<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',target:'<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',wind:'<path d="M17.7 7.7a2.5 2.5 0 1 1 1.8 4.3H2"/><path d="M9.6 4.6A2 2 0 1 1 11 8H2"/><path d="M12.6 19.4A2 2 0 1 0 14 16H2"/>',footprints:'<path d="M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0Z"/><path d="M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z"/>',hexagon:'<path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>',clover:'<path d="M16.17 7.83 2 22"/><path d="M4.02 12a2.827 2.827 0 1 1 3.81-4.17A2.827 2.827 0 1 1 12 4.02a2.827 2.827 0 1 1 4.17 3.81A2.827 2.827 0 1 1 19.98 12a2.827 2.827 0 1 1-3.81 4.17A2.827 2.827 0 1 1 12 19.98a2.827 2.827 0 0 1-4.17-3.81A1 1 0 1 1 4 12"/>',coins:'<circle cx="8" cy="8" r="6"/><path d="M18.09 10.37A6 6 0 1 1 10.34 18"/><path d="M7 6h1v4"/><path d="m16.71 13.88.7.71-2.82 2.82"/>',trophy:'<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/>',anchor:'<circle cx="12" cy="5" r="3"/><line x1="12" y1="22" x2="12" y2="8"/><path d="M5 12H2a10 10 0 0 0 20 0h-3"/>',ship:'<path d="M2 21c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1 .6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M19.38 20A11.6 11.6 0 0 0 21 14l-9-4-9 4c0 2.9.94 5.34 2.81 7.76"/><path d="M19 13V7a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v6"/><path d="M12 10v4"/><path d="M12 2v3"/>',leaf:'<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>',home:'<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',hash:'<line x1="4" y1="9" x2="20" y2="9"/><line x1="4" y1="15" x2="20" y2="15"/><line x1="10" y1="3" x2="8" y2="21"/><line x1="16" y1="3" x2="14" y2="21"/>',mapPin:'<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',compass:'<circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>',flag:'<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/>',clock:'<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',lock:'<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',unlock:'<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/>',link:'<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',play:'<polygon points="6 3 20 12 6 21 6 3"/>',refresh:'<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',rotateCcw:'<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',arrowLeft:'<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',arrowRight:'<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',barChart:'<line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>',users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',user:'<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',scroll:'<path d="M8 21h12a2 2 0 0 0 2-2v-2H10v2a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v3h4"/><path d="M19 17V5a2 2 0 0 0-2-2H4"/>',server:'<rect width="20" height="8" x="2" y="2" rx="2" ry="2"/><rect width="20" height="8" x="2" y="14" rx="2" ry="2"/><line x1="6" y1="6" x2="6.01" y2="6"/><line x1="6" y1="18" x2="6.01" y2="18"/>',megaphone:'<path d="m3 11 18-5v12L3 14v-3z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/>',alert:'<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>',search:'<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>',ban:'<circle cx="12" cy="12" r="10"/><line x1="4.93" y1="4.93" x2="19.07" y2="19.07"/>',check:'<polyline points="20 6 9 17 4 12"/>',x:'<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',scale:'<path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="M7 21h10"/><path d="M12 3v18"/><path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"/>',fileText:'<path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>',globe:'<circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',key:'<circle cx="7.5" cy="15.5" r="5.5"/><path d="m21 2-9.6 9.6"/><path d="m15.5 7.5 3 3L22 7l-3-3"/>',download:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>',settings:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.604.852.997 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',plus:'<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>',trash:'<polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',save:'<path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/>',flask:'<path d="M10 2v7.31"/><path d="M14 9.3V2"/><path d="M8.5 2h7"/><path d="M14 9.3a6.5 6.5 0 1 1-4 0"/>',castle:'<path d="M22 20v-9H2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2Z"/><path d="M18 11V4H6v7"/><path d="M15 22v-4a3 3 0 0 0-6 0v4"/><path d="M22 11V9"/><path d="M2 11V9"/><path d="M6 4V2"/><path d="M18 4V2"/><path d="M10 4V2"/><path d="M14 4V2"/>',newspaper:'<path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2"/><path d="M10 6h8"/><path d="M10 10h8"/><path d="M10 14h4"/>',copy:'<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',box:'<path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/>',backpack:'<path d="M4 10a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2Z"/><path d="M9 6V4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"/><path d="M8 21v-5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v5"/><path d="M8 10h8"/>',waves:'<path d="M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/>',star:'<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',dot:'<circle cx="12" cy="12" r="5" fill="currentColor" stroke="none"/>',cube:'<path d="M12 2 2 7l10 5 10-5-10-5Z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/>'};function c(a,e=15,t=""){const s=Xe[a]||Xe.sparkles;return`<svg class="${t?`ui-ico ${t}`:"ui-ico"}" width="${e}" height="${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${s}</svg>`}const Qe=new Map;function Pa(a){const e=new Uint8Array(a);if(e.length<18)return null;const t=e[0],s=e[1],o=e[2],u=e[12]|e[13]<<8,m=e[14]|e[15]<<8,h=e[16],d=e[17];if(!u||!m||u>1024||m>1024||s!==0||o!==2&&o!==10)return null;const y=h>>3;if(y!==3&&y!==4&&y!==2)return null;const S=u*m,x=new Uint8ClampedArray(S*4);let q=18+t;const M=(d&32)!==0,D=(L,T)=>{const f=L%u,C=Math.floor(L/u),l=((M?C:m-1-C)*u+f)*4;if(y===4)x[l]=e[T+2],x[l+1]=e[T+1],x[l+2]=e[T],x[l+3]=e[T+3];else if(y===3)x[l]=e[T+2],x[l+1]=e[T+1],x[l+2]=e[T],x[l+3]=255;else{const I=e[T]|e[T+1]<<8;x[l]=(I>>10&31)<<3,x[l+1]=(I>>5&31)<<3,x[l+2]=(I&31)<<3,x[l+3]=255}};if(o===2)for(let L=0;L<S&&q+y<=e.length;L++)D(L,q),q+=y;else{let L=0;for(;L<S&&q<e.length;){const T=e[q++],f=(T&127)+1;if(T&128){const C=q;if(q+=y,C+y>e.length)break;for(let N=0;N<f&&L<S;N++,L++)D(L,C)}else for(let C=0;C<f&&L<S&&!(q+y>e.length);C++,L++)D(L,q),q+=y}}const B=document.createElement("canvas");B.width=u,B.height=m;const U=B.getContext("2d");return U?(U.putImageData(new ImageData(x,u,m),0,0),B.toDataURL("image/png")):null}function ve(a,e){const t=a.replace(/\/+$/,""),s=e.replace(/^\/+/,""),o=`${t}/assets/${s}`;let u=Qe.get(o);return u||(u=fetch(o).then(m=>m.ok?m.arrayBuffer():null).then(m=>m?Pa(m):null).catch(()=>null),Qe.set(o,u)),u}function Ta(a,e){const t=a.replace(/\/+$/,""),s=String(e||"").replace(/\.(png|tga)$/i,"").trim();return s?`${t}/assets/texture/icon/${encodeURIComponent(s)}.png`:""}function da(a,e,t){const s=String(t||"").replace(/\.(png|tga)$/i,"").trim();if(!s){a.style.display="none";return}a.src=Ta(e,s),a.addEventListener("error",()=>{ve(e,`texture/icon/${s}.tga`).then(o=>{o?a.src=o:a.style.display="none"})},{once:!0})}function ua(a){const e=document.createElement("section");e.className="portal-center-stage";const t=document.createElement("div");t.className="auth-card glass-panel",t.innerHTML=`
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
  `;const s=t.querySelector('[data-ref="errorBox"]'),o=d=>{s.textContent=d,s.classList.remove("hidden")};a.initialError&&o(a.initialError);const u=t.querySelector('[data-ref="googleSlot"]'),m=t.querySelector('[data-ref="googleFallback"]'),h=t.querySelector('[data-ref="discordBtn"]');return m.addEventListener("click",()=>{a.auth.triggerGooglePrompt()}),a.auth.mountGoogleButton(u,d=>a.onAuthenticated(d),d=>o(d)).then(d=>{d||m.addEventListener("click",()=>{o("Não foi possível carregar o Google Sign-In. Verifique sua conexão e tente novamente.")})}),h.addEventListener("click",()=>{if(!a.config.apiBaseUrl){o("Gateway do servidor não configurado. Defina apiBaseUrl em public/config.json ou passe ?api=https://seu-servidor na URL.");return}a.auth.startDiscordLogin()}),e.appendChild(t),e}const Ye=new Map,ea=new Map;function aa(a,e,t){let s=e;const o=Math.min(a.length,e+t);for(;s<o&&a[s]!==0;)s++;let u="";for(let m=e;m<s;m++)u+=String.fromCharCode(a[m]);return u.trim()}function Na(a){if(a.byteLength<120)return null;const e=new DataView(a),t=new Uint8Array(a),s=e.getUint32(0,!0),o=e.getUint32(104,!0),u=e.getUint32(108,!0),m=e.getUint32(112,!0);if(u===0||120+o+u>a.byteLength)return null;const h=[];if(o>4){let $=120,Y=s;s===0&&(Y=e.getUint32($,!0),$+=4);const K=e.getUint32($,!0);$+=4;const te=K>0?Math.floor((120+o-$)/K):0;for(let X=0;X<K;X++){const Q=$+X*te;if(Q+172>120+o)break;const se=Y===0?1:e.getFloat32(Q,!0),ne=Y===0?0:e.getUint32(Q+4,!0);let oe="",J=0,ce=[0,0,0,0];if(te>=1004&&Y>=4096){const ee=Q+4+4+68+96;J=e.getUint32(ee+36,!0),ce=[t[ee+40],t[ee+41],t[ee+42],t[ee+43]],oe=aa(t,ee+44,64)}else{const ie=aa(t,Q,te).match(/[A-Za-z0-9_\\/-]+\.(bmp|tga|dds|png)/i);ie&&(oe=ie[0])}h.push({opacity:Number.isFinite(se)?se:1,transpType:ne,texFile:oe,colorkeyType:J,colorkey:ce})}}let d=120+o,y=s;s===0&&(y=e.getUint32(d,!0),d+=4);const S=e.getUint32(d,!0),x=e.getUint32(d+8,!0),q=e.getUint32(d+12,!0),M=e.getUint32(d+16,!0),D=e.getUint32(d+20,!0),B=y>=4100,U=B?e.getUint32(d+28,!0):0;d+=B?128:120,B&&U>0&&(d+=U*8);let L=[];if(!B&&M>0)for(let $=0;$<M;$++)L.push({primitiveNum:e.getUint32(d,!0),startIndex:e.getUint32(d+4,!0),vertexNum:e.getUint32(d+8,!0),minIndex:e.getUint32(d+12,!0)}),d+=16;if(x<=0||d+x*12>a.byteLength)return null;const T=new Float32Array(x*3);for(let $=0;$<x*3;$++)T[$]=e.getFloat32(d,!0),d+=4;let f=null;if(S&16){f=new Float32Array(x*3);for(let $=0;$<x*3;$++)f[$]=e.getFloat32(d,!0),d+=4}let C=null;const N=(S&3840)>>8;if(N>=1){C=new Float32Array(x*2);for(let $=0;$<x*2;$++)C[$]=e.getFloat32(d,!0),d+=4;N>1&&(d+=(N-1)*x*8)}S&64&&(d+=x*4);let l=null,I=null,w=null;if(D>0){l=new Uint8Array(x*4),I=new Float32Array(x*4);for(let $=0;$<x;$++)l[$*4]=t[d],l[$*4+1]=t[d+1],l[$*4+2]=t[d+2],l[$*4+3]=t[d+3],d+=4,I[$*4]=e.getFloat32(d,!0),I[$*4+1]=e.getFloat32(d+4,!0),I[$*4+2]=e.getFloat32(d+8,!0),I[$*4+3]=e.getFloat32(d+12,!0),d+=16;w=new Uint32Array(D);for(let $=0;$<D;$++)w[$]=B?e.getUint32(d,!0):t[d],d+=B?4:1}const W=new Uint32Array(q);for(let $=0;$<q;$++)W[$]=e.getUint32(d,!0),d+=4;if(B&&M>0)for(let $=0;$<M&&!(d+16>120+o+u);$++)L.push({primitiveNum:e.getUint32(d,!0),startIndex:e.getUint32(d+4,!0),vertexNum:e.getUint32(d+8,!0),minIndex:e.getUint32(d+12,!0)}),d+=16;let O=null;if(m>=8){let $=120+o+u;s===0&&($+=4);const Y=e.getUint32($,!0);if($+=4,Y&1){const K=e.getUint32($,!0);$+=4;const te=s>=4097?140:68;for(let X=0;X<K&&$+te<=a.byteLength;X++){const Q=e.getUint32($,!0);if(Q===0||O===null){const se=new Float32Array(16);for(let ne=0;ne<16;ne++)se[ne]=e.getFloat32($+4+ne*4,!0);if(O=se,Q===0)break}$+=te}}}return{materials:h,vertexNum:x,positions:T,normals:f,uvs:C,blendIdx:l,blendWeights:I,boneMap:w,indices:W,subsets:L,dummy0Mat:O}}function ta(a,e){const t=`${a}::${e}`,s=ea.get(t);if(s)return s;const o=(async()=>{try{const u=a.replace(/\/+$/,""),m=await fetch(`${u}/assets/${e}`);if(!m.ok)return null;const h=await m.arrayBuffer();return Na(h)}catch{return null}})();return ea.set(t,o),o}function qa(a,e){const t=`${a}::${e}`,s=Ye.get(t);if(s)return s;const o=(async()=>{try{const u=a.replace(/\/+$/,""),m=await fetch(`${u}/api/armory/pose/${e}`);if(!m.ok)return null;const h=await m.json();return h?.ok&&Array.isArray(h.frames)&&h.frames.length>0?h:null}catch{return null}})();return Ye.set(t,o),o}async function Ia(a,e,t,s,o){if(!t)return null;const u=t.replace(/\\/g,"/").split("/").pop()||t,m=a.replace(/\/+$/,""),h=`texture/${e}/${u}`;let d=null;return/\.tga$/i.test(u)?d=await ve(a,h):d=`${m}/assets/${h}`,d?new Promise(y=>{const S=new Image;S.crossOrigin="anonymous",S.onload=()=>{try{const x=S.naturalWidth||S.width,q=S.naturalHeight||S.height,M=document.createElement("canvas");M.width=x,M.height=q;const D=M.getContext("2d");if(!D){y(null);return}D.drawImage(S,0,0);let B=!1;if(s===1||s===2){const L=D.getImageData(0,0,x,q),T=L.data,f=s===2?T[0]:o[2],C=s===2?T[1]:o[1],N=s===2?T[2]:o[0];for(let l=0;l<T.length;l+=4)Math.abs(T[l]-f)<=10&&Math.abs(T[l+1]-C)<=10&&Math.abs(T[l+2]-N)<=10&&(T[l+3]=0,B=!0);B&&D.putImageData(L,0,0)}const U=new La(M);U.flipY=!1,U.colorSpace=la,U.wrapS=Ke,U.wrapT=Ke,U.needsUpdate=!0,y({texture:U,hasAlpha:B})}catch{y(null)}},S.onerror=()=>y(null),S.src=d}):null}function Ua(a,e){const t=new Float32Array(16);for(let s=0;s<4;s++){const o=s*4,u=a[o],m=a[o+1],h=a[o+2],d=a[o+3];for(let y=0;y<4;y++)t[o+y]=u*e[y]+m*e[4+y]+h*e[8+y]+d*e[12+y]}return t}function Da(a){const e=new ca().set(a[0],a[4],a[8],a[12],a[1],a[5],a[9],a[13],a[2],a[6],a[10],a[14],a[3],a[7],a[11],a[15]);if(Math.abs(e.determinant())<1e-8)return null;e.invert();const t=e.elements;return new Float32Array([t[0],t[1],t[2],t[3],t[4],t[5],t[6],t[7],t[8],t[9],t[10],t[11],t[12],t[13],t[14],t[15]])}function Ba(a){return new ca().set(a[0],a[8],a[4],a[12],a[2],a[10],a[6],a[14],a[1],a[9],a[5],a[13],a[3],a[11],a[7],a[15])}function Ra(a,e,t,s){let o=!1,u=0;const m=Math.max(200,a.clientWidth||260),h=Math.max(240,a.clientHeight||320);let d;try{d=new va({antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{return s?.onError?.(),{dispose:()=>{},resetRotation:()=>{}}}d.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),d.setSize(m,h,!1),d.outputColorSpace=la,d.toneMapping=ba,d.toneMappingExposure=1.08;const y=d.domElement;y.className="char3d-canvas",a.innerHTML="",a.appendChild(y);const S=new ya,x=new fa(34,m/h,.1,40);x.position.set(0,1.25,4.3),x.lookAt(0,1.08,0);const q=new $a(16182486,1779256,1.25);S.add(q);const M=new Te(16773590,1.55);M.position.set(2.4,3.8,4.2),S.add(M);const D=new Te(5425116,.9);D.position.set(-2.8,2.2,-3),S.add(D);const B=new Te(14261829,.45);B.position.set(-2,1,2.5),S.add(B);const U=new Ne,L=new wa(.68,.76,.06,40),T=new qe({color:1449257,metalness:.65,roughness:.35}),f=new we(L,T);f.position.y=-.04,U.add(f);const C=new Sa(.7,.018,12,48),N=new qe({color:13935700,metalness:.85,roughness:.25,emissive:6044688,emissiveIntensity:.45}),l=new we(C,N);l.rotation.x=Math.PI/2,l.position.y=-.005,U.add(l),S.add(U);const I=new Ne;S.add(I);let w=0,W=0,O=!1,$=0,Y=!1;const K=i=>{O=!0,Y=!0,W=0,$=i.clientX,y.setPointerCapture?.(i.pointerId),y.classList.add("dragging")},te=i=>{if(!O)return;const r=i.clientX-$;$=i.clientX;const n=r*.012;w+=n,W=n},X=i=>{O&&(O=!1,y.releasePointerCapture?.(i.pointerId),y.classList.remove("dragging"))};y.addEventListener("pointerdown",K),window.addEventListener("pointermove",te),window.addEventListener("pointerup",X),window.addEventListener("pointercancel",X);const Q=new ResizeObserver(()=>{if(o)return;const i=Math.max(160,a.clientWidth||260),r=Math.max(200,a.clientHeight||320);d.setSize(i,r,!1),x.aspect=i/r,x.updateProjectionMatrix()});Q.observe(a);const se=[],ne=[],oe=[L,T,C,N];let J=null;function ce(i){if(!J||J.frames.length===0)return;const r=J.frames[i%J.frames.length],n=r.skin;for(const b of se){const{parsed:A,posAttr:k,normAttr:G}=b,E=k.array,p=A.positions,g=A.blendIdx,P=A.blendWeights,V=A.boneMap;if(g&&P&&V){const le=G?G.array:null,be=A.normals;for(let ye=0;ye<A.vertexNum;ye++){const ae=ye*3,He=ye*4,Ae=p[ae],Ee=p[ae+1],Le=p[ae+2];let Fe=0,Ve=0,_e=0,ze=0,We=0,Je=0;const fe=!!(le&&be),Me=fe?be[ae]:0,Ce=fe?be[ae+1]:0,Pe=fe?be[ae+2]:0;for(let $e=0;$e<4;$e++){const de=P[He+$e];if(de<=0)continue;const ma=V[g[He+$e]],H=n[ma];H&&(Fe+=de*(Ae*H[0]+Ee*H[4]+Le*H[8]+H[12]),Ve+=de*(Ae*H[1]+Ee*H[5]+Le*H[9]+H[13]),_e+=de*(Ae*H[2]+Ee*H[6]+Le*H[10]+H[14]),fe&&(ze+=de*(Me*H[0]+Ce*H[4]+Pe*H[8]),We+=de*(Me*H[1]+Ce*H[5]+Pe*H[9]),Je+=de*(Me*H[2]+Ce*H[6]+Pe*H[10])))}E[ae]=Fe,E[ae+1]=_e,E[ae+2]=Ve,le&&(le[ae]=ze,le[ae+1]=Je,le[ae+2]=We)}k.needsUpdate=!0,G&&(G.needsUpdate=!0)}}for(const b of ne){const A=r.dummies[String(b.dummyId)];if(!A)continue;const k=b.invDummy0?Ua(b.invDummy0,A):A,G=Ba(k);b.group.matrixAutoUpdate=!1,b.group.matrix.copy(G),b.group.matrixWorldNeedsUpdate=!0}}async function ee(i,r){const n=new Aa,b=new Float32Array(i.vertexNum*3);for(let p=0;p<i.vertexNum;p++){const g=p*3;b[g]=i.positions[g],b[g+1]=i.positions[g+2],b[g+2]=i.positions[g+1]}const A=new Se(b,3);n.setAttribute("position",A);let k=null;if(i.normals){const p=new Float32Array(i.vertexNum*3);for(let g=0;g<i.vertexNum;g++){const P=g*3;p[P]=i.normals[P],p[P+1]=i.normals[P+2],p[P+2]=i.normals[P+1]}k=new Se(p,3),n.setAttribute("normal",k)}if(i.uvs&&n.setAttribute("uv",new Se(new Float32Array(i.uvs),2)),n.setIndex(new Se(new Uint32Array(i.indices),1)),i.subsets.length>0){n.clearGroups();for(let p=0;p<i.subsets.length;p++){const g=i.subsets[p];n.addGroup(g.startIndex,g.primitiveNum*3,Math.min(p,Math.max(0,i.materials.length-1)))}}k||n.computeVertexNormals(),oe.push(n);const G=[],E=i.materials.length>0?i.materials:[{opacity:1,transpType:0,texFile:"",colorkeyType:0,colorkey:[0,0,0,0]}];for(const p of E){const g=p.texFile?await Ia(e,r,p.texFile,p.colorkeyType,p.colorkey):null;g?.texture&&oe.push(g.texture);const P=p.opacity<.98||p.transpType>0,V=new qe({map:g?.texture||null,color:g?.texture?16777215:13154458,roughness:.72,metalness:r==="item"?.35:.08,side:Ea,alphaTest:g?.hasAlpha?.35:0,transparent:P,opacity:P?Math.max(.25,Math.min(1,p.opacity)):1});oe.push(V),G.push(V)}return{geometry:n,posAttr:A,normAttr:k,materials:G}}let ie=!1;return(async()=>{const[i,r,n]=await Promise.all([qa(e,t.raceId),Promise.all(t.parts.map(E=>ta(e,E.lgo).then(p=>({...E,parsed:p})))),Promise.all(t.weapons.map(E=>ta(e,E.lgo).then(p=>({...E,parsed:p}))))]);if(o)return;J=i;for(const E of r){if(!E.parsed)continue;const p=await ee(E.parsed,"character");if(o)return;const g=new we(p.geometry,p.materials.length===1?p.materials[0]:p.materials);I.add(g),se.push({parsed:E.parsed,geometry:p.geometry,posAttr:p.posAttr,normAttr:p.normAttr,mesh:g}),ie=!0}for(const E of n){if(!E.parsed)continue;const p=await ee(E.parsed,"item");if(o)return;const g=new Ne,P=new we(p.geometry,p.materials.length===1?p.materials[0]:p.materials);g.add(P),I.add(g),ne.push({dummyId:E.dummyId,invDummy0:E.parsed.dummy0Mat?Da(E.parsed.dummy0Mat):null,group:g})}if(!ie){s?.onError?.();return}ce(0);const b=new xa;for(const E of se)E.geometry.computeBoundingBox(),E.geometry.boundingBox&&b.union(E.geometry.boundingBox);if(!b.isEmpty()){const E=new Ze,p=new Ze;b.getSize(E),b.getCenter(p),I.position.set(-p.x,-b.min.y,-p.z);const g=Math.max(1.3,E.y),P=g*.52,V=g/(2*Math.tan(ka.degToRad(x.fov*.5)))*1.24;x.position.set(0,P+g*.04,Math.max(2.6,V)),x.lookAt(0,P,0)}s?.onReady?.();const A=performance.now();let k=0;const G=E=>{if(!o){if(u=window.requestAnimationFrame(G),J&&J.frames.length>1){const p=(E-A)/1e3,g=Math.floor(p*(J.fps||10))%J.frames.length;g!==k&&(k=g,ce(g))}O||(Math.abs(W)>4e-4?(w+=W,W*=.92):Y||(w+=.0045)),I.rotation.y=w,U.rotation.y=w*.25,d.render(S,x)}};u=window.requestAnimationFrame(G)})(),{resetRotation(){w=0,W=0,Y=!0},dispose(){o=!0,u&&window.cancelAnimationFrame(u),Q.disconnect(),y.removeEventListener("pointerdown",K),window.removeEventListener("pointermove",te),window.removeEventListener("pointerup",X),window.removeEventListener("pointercancel",X);for(const i of oe)try{i.dispose()}catch{}try{d.dispose()}catch{}}}}function R(a){return String(a??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function re(a){return Number(a||0).toLocaleString("pt-BR")}function z(a){return a>=1e6?`${(a/1e6).toFixed(1)}M`:a>=1e4?`${(a/1e3).toFixed(1)}K`:re(a)}function Oe(a){if(!a)return"Sem registro";const e=new Date(a);return Number.isNaN(e.getTime())?String(a).slice(0,16).replace("T"," "):e.toLocaleString("pt-BR",{day:"2-digit",month:"2-digit",year:"2-digit",hour:"2-digit",minute:"2-digit"})}function sa(a,e){const t=e===a.link&&a.filled;return a.filled&&a.item?`
      <button type="button" class="sheet-eq-slot filled${t?" selected":""}" data-eq-link="${a.link}" title="${R(a.label)}: ${R(a.item.name)}">
        <img class="sheet-eq-ico" data-item-icon="${R(a.item.icon)}" alt="${R(a.item.name)}" />
        ${a.item.forgeLv>0?`<span class="sheet-eq-forge">+${a.item.forgeLv}</span>`:""}
        <span class="sheet-eq-slotname">${R(a.label)}</span>
      </button>
    `:`
    <div class="sheet-eq-slot empty" title="${R(a.label)} (vazio)">
      <span class="sheet-eq-ghost">${R(a.label)}</span>
    </div>
  `}function De(a){if(!a?.item)return'<div class="muted sheet-insp-empty">Toque em qualquer equipamento para inspecionar seus atributos.</div>';const e=a.item;return`
    <div class="sheet-insp-ico">
      <img data-item-icon="${R(e.icon)}" alt="" />
    </div>
    <div class="sheet-insp-body">
      <div class="sheet-insp-title">
        <strong>${R(e.name)}${e.forgeLv>0?` +${e.forgeLv}`:""}</strong>
        <span class="sheet-insp-slot-tag">${R(a.label)}${e.needLv>0?` · Req. Nv.${e.needLv}`:""}</span>
      </div>
      <div class="sheet-insp-bonuses">
        ${e.bonuses.length>0?e.bonuses.map(t=>`<span class="sheet-bonus-pill">${R(t.label)} ${t.value>0?"+":""}${t.value}${t.pct?"%":""}</span>`).join(""):`<span class="muted">${R(e.desc||"Sem atributos extras")}</span>`}
        ${e.durMax>0?`<span class="sheet-dur-pill">Dur. ${e.durCur}/${e.durMax}</span>`:""}
      </div>
    </div>
  `}function pa(a,e){const t=e.character,s=t.stats,o=e.buildShareUrl(t.name),u=t.look.slots.filter(f=>f.side==="left"),m=t.look.slots.filter(f=>f.side==="right"),h=t.look.slots.find(f=>f.filled);let d=h?h.link:null,y=null;document.body.classList.add("sheet-single-screen");async function S(){try{await navigator.clipboard.writeText(o),e.onToast?.(`Link de ${t.name} copiado!`)}catch{window.prompt("Copie o link compartilhável:",o)}}const x=e.backLabel.replace(/^[←\s]+/,"");a.innerHTML=`
    <div class="sheet-onepage">
      <!-- Compact 1-line Header Bar -->
      <div class="sheet-one-header">
        <div class="sheet-one-head-left">
          <button type="button" class="btn btn-ghost btn-xs sheet-back-btn" data-act="back-sheet" title="${R(x)}">
            ${c("arrowLeft",14)} <span class="sheet-back-lbl">${R(x)}</span>
          </button>
          <div class="sheet-one-identity">
            <div class="sheet-one-name-row">
              <h2>${R(t.name)}</h2>
              <span class="sheet-lv-pill">Nv.${t.level}</span>
              <span class="armory-state-pill ${t.online?"on":"off"}">${c("dot",8)} ${t.online?"Online":"Offline"}</span>
            </div>
            <div class="sheet-one-sub">
              <span>${R(t.job)}</span>
              <span class="dot">·</span>
              <span>${R(t.race.name)}</span>
              ${t.guildName?`<span class="dot">·</span><span class="sheet-guild-tag">${c("shield",11)} ${R(t.guildName)}</span>`:""}
              <span class="dot hide-sm">·</span>
              <span class="hide-sm">${c("mapPin",11)} ${R(t.mapLabel)} (${t.x}, ${t.y})</span>
            </div>
          </div>
        </div>
        <div class="sheet-one-head-right">
          <span class="sheet-readonly-pill hide-md">${c("lock",12)} Somente Leitura</span>
          ${e.onLaunchGame?`<button type="button" class="btn btn-ghost btn-xs" data-act="play-char">${c("play",12)} Jogar</button>`:""}
          <button type="button" class="btn btn-primary btn-xs" data-act="copy-share">${c("link",12)} <span>Compartilhar</span></button>
        </div>
      </div>

      <!-- Main Zero-Scroll 2-Zone Grid (Desktop: Left/Right | Mobile: Top 3D / Bottom Tabbed) -->
      <div class="sheet-one-body">
        <!-- ZONE 1: 3D Rotatable Character + 14 Equipment Slots + Desktop Item Inspector -->
        <div class="sheet-one-doll-card">
          <div class="sheet-one-paperdoll">
            <div class="sheet-eq-col left">
              ${u.map(f=>sa(f,d)).join("")}
            </div>

            <div class="sheet-one-3d-wrap">
              <div class="sheet-char-aura" aria-hidden="true"></div>
              <div class="sheet-one-3d-viewport" data-ref="viewer3d" title="Arraste na horizontal para girar em 360°">
                <div class="char3d-loading" data-ref="viewer-loading">Carregando modelo 3D...</div>
              </div>
              <div class="sheet-char3d-fallback hidden" data-ref="viewer-fallback">
                <div class="sheet-medallion">
                  <div class="sheet-medallion-ring">
                    <img class="sheet-char-art" data-char-artwork="texture/ui/HEAD/${Math.max(1,Math.min(4,t.race.id))}.tga" alt="${R(t.name)}" />
                  </div>
                </div>
              </div>
              <div class="sheet-3d-overlay-bar">
                <span class="char3d-hint">${c("rotateCcw",11)} Girar 360°</span>
                <button type="button" class="char3d-reset-btn" data-act="reset-3d" title="Centralizar de frente">${c("refresh",11)} Frente</button>
              </div>
            </div>

            <div class="sheet-eq-col right">
              ${m.map(f=>sa(f,d)).join("")}
            </div>
          </div>

          <!-- Desktop inline inspector (hidden on narrow mobile where Item tab handles it cleanly) -->
          <div class="sheet-equip-inspector sheet-insp-desktop" data-ref="equip-inspector-pc">
            ${De(t.look.slots.find(f=>f.link===d&&f.filled)||null)}
          </div>
        </div>

        <!-- ZONE 2: Vitals + Base Stats + Combat/Defense/Economy + Learned Skills -->
        <div class="sheet-one-info-card">
          <!-- Always-visible compact Vitals (HP / SP / EXP) -->
          <div class="sheet-one-vitals">
            <div class="sheet-vital-mini">
              <div class="sheet-vital-mini-head">
                <span class="vital-lbl hp">${c("heart",11)} HP</span>
                <strong>${z(s.hp)} / ${z(s.maxHp)}</strong>
              </div>
              <div class="sheet-vital-bar sm"><div class="sheet-vital-fill hp" style="width:${s.hpPct}%"></div></div>
            </div>
            <div class="sheet-vital-mini">
              <div class="sheet-vital-mini-head">
                <span class="vital-lbl sp">${c("droplet",11)} SP</span>
                <strong>${z(s.sp)} / ${z(s.maxSp)}</strong>
              </div>
              <div class="sheet-vital-bar sm"><div class="sheet-vital-fill sp" style="width:${s.spPct}%"></div></div>
            </div>
            <div class="sheet-vital-mini">
              <div class="sheet-vital-mini-head">
                <span class="vital-lbl exp">${c("sparkles",11)} EXP</span>
                <strong>${s.expPct}%</strong>
              </div>
              <div class="sheet-vital-bar sm"><div class="sheet-vital-fill exp" style="width:${s.expPct}%"></div></div>
            </div>
          </div>

          <!-- Mobile-only Sub-Tab Switcher (keeps everything 1 tap away with ZERO scroll!) -->
          <div class="sheet-mob-tabs" role="tablist">
            <button type="button" class="sheet-mob-tab active" data-mob-tab="stats">${c("barChart",12)} Atributos</button>
            <button type="button" class="sheet-mob-tab" data-mob-tab="skills">${c("sparkles",12)} Skills (${t.skills.length})</button>
            <button type="button" class="sheet-mob-tab" data-mob-tab="item">${c("shield",12)} Item &amp; Info</button>
          </div>

          <!-- Pane A: Attributes + Combat + Defense + Economy -->
          <div class="sheet-one-pane active" data-mob-pane="stats">
            <div class="sheet-one-base-row">
              <div class="sheet-base-chip sm"><small>FOR</small><strong>${s.base.str}${s.base.gearStr?`<em>+${s.base.gearStr}</em>`:""}</strong></div>
              <div class="sheet-base-chip sm"><small>AGI</small><strong>${s.base.agi}${s.base.gearAgi?`<em>+${s.base.gearAgi}</em>`:""}</strong></div>
              <div class="sheet-base-chip sm"><small>ACC</small><strong>${s.base.dex}${s.base.gearDex?`<em>+${s.base.gearDex}</em>`:""}</strong></div>
              <div class="sheet-base-chip sm"><small>CON</small><strong>${s.base.con}${s.base.gearCon?`<em>+${s.base.gearCon}</em>`:""}</strong></div>
              <div class="sheet-base-chip sm"><small>ESP</small><strong>${s.base.sta}${s.base.gearSta?`<em>+${s.base.gearSta}</em>`:""}</strong></div>
              <div class="sheet-base-chip sm"><small>SOR</small><strong>${s.base.luk}${s.base.gearLuk?`<em>+${s.base.gearLuk}</em>`:""}</strong></div>
            </div>

            <div class="sheet-one-kv-grid">
              <div class="sheet-kv-compact"><span class="kv-svg">${c("swords",13)}</span><small>Ataque</small><strong>${re(s.combat.minAtk)}–${re(s.combat.maxAtk)}</strong></div>
              <div class="sheet-kv-compact"><span class="kv-svg">${c("shield",13)}</span><small>Defesa</small><strong>${re(s.combat.def)}</strong></div>
              <div class="sheet-kv-compact"><span class="kv-svg">${c("coins",13)}</span><small>Ouro</small><strong class="gold-val">${z(t.gold)} G</strong></div>

              <div class="sheet-kv-compact"><span class="kv-svg">${c("flame",13)}</span><small>Crítico</small><strong>${s.combat.critRate}%</strong></div>
              <div class="sheet-kv-compact"><span class="kv-svg">${c("hexagon",13)}</span><small>Res. Física</small><strong>${s.combat.physResist}%</strong></div>
              <div class="sheet-kv-compact"><span class="kv-svg">${c("trophy",13)}</span><small>Fama</small><strong>${z(t.fame)}</strong></div>

              <div class="sheet-kv-compact"><span class="kv-svg">${c("zap",13)}</span><small>ASPD</small><strong>${re(s.combat.aspd)}</strong></div>
              <div class="sheet-kv-compact"><span class="kv-svg">${c("heartPulse",13)}</span><small>Regen HP</small><strong>${re(s.combat.hpRegen)}/s</strong></div>
              <div class="sheet-kv-compact"><span class="kv-svg">${c("ship",13)}</span><small>Naval</small><strong>Nv.${t.sailLv}</strong></div>

              <div class="sheet-kv-compact"><span class="kv-svg">${c("target",13)}</span><small>Acerto</small><strong>${re(s.combat.hit)}</strong></div>
              <div class="sheet-kv-compact"><span class="kv-svg">${c("droplet",13)}</span><small>Regen SP</small><strong>${re(s.combat.spRegen)}/s</strong></div>
              <div class="sheet-kv-compact"><span class="kv-svg">${c("leaf",13)}</span><small>Vida</small><strong>Nv.${t.liveLv}</strong></div>

              <div class="sheet-kv-compact"><span class="kv-svg">${c("wind",13)}</span><small>Esquiva</small><strong>${re(s.combat.flee)}</strong></div>
              <div class="sheet-kv-compact"><span class="kv-svg">${c("clover",13)}</span><small>Drop (MF)</small><strong>${s.combat.dropBonus}%</strong></div>
              <div class="sheet-kv-compact"><span class="kv-svg">${c("home",13)}</span><small>Origem</small><strong>${R(t.birth)}</strong></div>

              <div class="sheet-kv-compact"><span class="kv-svg">${c("footprints",13)}</span><small>Vel. Mov.</small><strong>${re(s.combat.mspd)}</strong></div>
              <div class="sheet-kv-compact"><span class="kv-svg">${c("sparkles",13)}</span><small>AP / TP</small><strong>${s.ap} / ${s.tp}</strong></div>
              <div class="sheet-kv-compact"><span class="kv-svg">${c("clock",13)}</span><small>Salvo</small><strong>${Oe(t.lastSeen)}</strong></div>
            </div>
          </div>

          <!-- Pane B: Learned Skills (shown simultaneously at bottom on PC; dedicated tab on Mobile) -->
          <div class="sheet-one-pane sheet-one-skills-pane" data-mob-pane="skills">
            <div class="sheet-one-subhead">
              <span>${c("sparkles",13)} Habilidades Aprendidas (${t.skills.length})</span>
              <span class="muted">Equipados: ${t.equippedCount}/14</span>
            </div>
            ${t.skills.length===0?'<div class="muted" style="font-size:0.78rem">Nenhuma habilidade registrada ainda.</div>':`<div class="sheet-one-skills-grid">
                    ${t.skills.map(f=>`
                      <div class="sheet-skill-chip" title="${R(f.name)} Nv.${f.level}${f.desc?` — ${R(f.desc)}`:""}">
                        <div class="sheet-sk-ico sm">
                          ${f.icon?`<img data-item-icon="${R(f.icon)}" alt="" />`:`<span class="sheet-sk-fallback">${f.isLife?c("leaf",14):c("sparkles",14)}</span>`}
                        </div>
                        <div class="sheet-sk-info">
                          <strong>${R(f.name)}</strong>
                          <span>Nv.${f.level}${f.isPassive?" · Passiva":f.isLife?" · Vida":""}</span>
                        </div>
                      </div>
                    `).join("")}
                  </div>`}
          </div>

          <!-- Desktop compact bottom share bar (eliminates dead space and aligns cards cleanly!) -->
          <div class="sheet-pc-share-foot">
            <span class="sheet-pc-share-lbl">${c("link",12)} Link compartilhável:</span>
            <input type="text" readonly value="${R(o)}" class="sheet-share-input" data-ref="share-input-pc" />
            <button type="button" class="btn btn-primary btn-xs" data-act="copy-share-pc">${c("copy",12)} Copiar</button>
          </div>

          <!-- Pane C: Mobile-only Selected Item Inspector & Meta -->
          <div class="sheet-one-pane sheet-one-item-pane" data-mob-pane="item">
            <div class="sheet-equip-inspector" data-ref="equip-inspector-mob">
              ${De(t.look.slots.find(f=>f.link===d&&f.filled)||null)}
            </div>
            <div class="sheet-mob-meta-list">
              <span>${c("mapPin",12)} ${R(t.mapLabel)} (${t.x}, ${t.y})</span>
              <span>${c("clock",12)} Salvo em ${Oe(t.lastSeen)}</span>
              <span>${c("hash",12)} ID #${t.id} · Equipamentos ${t.equippedCount}/14</span>
            </div>
            <div class="sheet-share-row">
              <input type="text" readonly value="${R(o)}" class="sheet-share-input" data-ref="share-input" />
              <button type="button" class="btn btn-primary btn-xs" data-act="copy-share-inline">${c("copy",12)} Copiar</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;const q=f=>{f.querySelectorAll("img[data-item-icon]").forEach(C=>{da(C,e.apiBaseUrl,C.dataset.itemIcon||"")})};q(a);const M=a.querySelector('[data-ref="viewer3d"]'),D=a.querySelector('[data-ref="viewer-fallback"]'),B=()=>{M?.classList.add("hidden"),D?.classList.remove("hidden");const f=D?.querySelector("img[data-char-artwork]");f?.dataset.charArtwork&&ve(e.apiBaseUrl,f.dataset.charArtwork).then(C=>{C&&(f.src=C)})};M&&t.look.model3d&&t.look.model3d.parts.length>0?y=Ra(M,e.apiBaseUrl,t.look.model3d,{onError:B}):B();function U(f){a.querySelectorAll("[data-mob-tab]").forEach(C=>{C.classList.toggle("active",C.dataset.mobTab===f)}),a.querySelectorAll("[data-mob-pane]").forEach(C=>{C.classList.toggle("active",C.dataset.mobPane===f)})}a.querySelectorAll("[data-mob-tab]").forEach(f=>{f.addEventListener("click",()=>{f.dataset.mobTab&&U(f.dataset.mobTab)})}),a.querySelector('[data-act="back-sheet"]')?.addEventListener("click",()=>e.onBack()),a.querySelector('[data-act="play-char"]')?.addEventListener("click",()=>e.onLaunchGame?.(t.name)),a.querySelector('[data-act="copy-share"]')?.addEventListener("click",()=>void S()),a.querySelector('[data-act="copy-share-inline"]')?.addEventListener("click",()=>void S()),a.querySelector('[data-act="copy-share-pc"]')?.addEventListener("click",()=>void S()),a.querySelector('[data-act="reset-3d"]')?.addEventListener("click",()=>y?.resetRotation()),a.querySelectorAll('[data-ref="share-input"], [data-ref="share-input-pc"]').forEach(f=>{f.addEventListener("click",()=>f.select())});const L=a.querySelector('[data-ref="equip-inspector-pc"]'),T=a.querySelector('[data-ref="equip-inspector-mob"]');return a.querySelectorAll("[data-eq-link]").forEach(f=>{f.addEventListener("click",()=>{d=Number(f.dataset.eqLink),a.querySelectorAll("[data-eq-link]").forEach(l=>{l.classList.toggle("selected",Number(l.dataset.eqLink)===d)});const C=t.look.slots.find(l=>l.link===d&&l.filled)||null,N=De(C);L&&(L.innerHTML=N,q(L)),T&&(T.innerHTML=N,q(T)),window.innerWidth<=959&&U("item")})}),()=>{document.body.classList.remove("sheet-single-screen"),y?.dispose(),y=null}}function Ga(a){const e=new je(a.apiBaseUrl),t=document.createElement("section");t.className="portal-section armory-section armory-onepage-host";const s={disposeSheet:null};let o=0;t.innerHTML=`
    <div class="armory-toast hidden" data-ref="toast"></div>
    <div class="armory-stage armory-onepage-stage" data-ref="stage">
      <div class="glass-panel armory-loading">Carregando ficha de <strong>${R(a.charName)}</strong>...</div>
    </div>
  `;const u=t.querySelector('[data-ref="stage"]'),m=t.querySelector('[data-ref="toast"]');function h(d){m.textContent=d,m.classList.remove("hidden"),o&&window.clearTimeout(o),o=window.setTimeout(()=>m.classList.add("hidden"),2600)}return(async()=>{try{const d=await e.getCharacter(a.charName);s.disposeSheet?.(),s.disposeSheet=pa(u,{apiBaseUrl:a.apiBaseUrl,character:d,buildShareUrl:a.buildShareUrl,backLabel:a.isLoggedIn?"Minha Conta":"Portal",onBack:a.onBack,onToast:h})}catch(d){u.innerHTML=`
        <div class="glass-panel armory-empty">
          <p><strong>Personagem não encontrado:</strong> ${R(a.charName)}</p>
          <p class="muted">${R(d.message)}</p>
          <button type="button" class="btn btn-primary btn-sm" data-act="back-home">${c("arrowLeft",13)} ${a.isLoggedIn?"Voltar para Minha Conta":"Ir para o Portal"}</button>
        </div>
      `,u.querySelector('[data-act="back-home"]')?.addEventListener("click",a.onBack)}})(),{element:t,dispose(){o&&window.clearTimeout(o),s.disposeSheet?.(),s.disposeSheet=null}}}function Oa(a){if(!a.user)return{element:ua({auth:a.auth,config:a.config,status:a.status,onAuthenticated:a.onAuthenticated}),dispose:()=>{}};const e=a.user,t=new je(a.config.apiBaseUrl),s=document.createElement("section");s.className="portal-section account-section";const o=e.provider==="discord"?"Discord":"Google",u=(e.displayName||"N").slice(0,2).toUpperCase();let m=[],h=!0,d=null,y=a.initialCharName||null,S=null,x=0,q=!1;s.innerHTML=`
    <div class="armory-toast hidden" data-ref="toast"></div>
    <div data-ref="root"></div>
  `;const M=s.querySelector('[data-ref="root"]'),D=s.querySelector('[data-ref="toast"]');function B(N){D.textContent=N,D.classList.remove("hidden"),x&&window.clearTimeout(x),x=window.setTimeout(()=>D.classList.add("hidden"),2600)}async function U(N){const l=a.buildShareUrl(N);try{await navigator.clipboard.writeText(l),B(`Link de ${N} copiado! Compartilhe com outros jogadores.`)}catch{window.prompt("Copie o link compartilhável:",l)}}function L(){S?.(),S=null;const N=m.length>0?m.length:a.characterCount;M.innerHTML=`
      <div class="section-header-row">
        <div>
          <span class="eyebrow-pill">Perfil do Navegador</span>
          <h2>Minha Conta</h2>
        </div>
      </div>

      <div class="account-grid">
        <article class="glass-panel account-profile-card">
          <div class="account-avatar-row">
            ${e.avatarUrl?`<img class="account-avatar" src="${F(e.avatarUrl)}" alt="${F(e.displayName)}" referrerpolicy="no-referrer" />`:`<div class="account-avatar account-avatar-fallback">${F(u)}</div>`}
            <div>
              <h3>${F(e.displayName)}</h3>
              <span class="badge ${e.provider==="discord"?"badge-blue":"badge-gold"}">
                Conectado via ${o}
              </span>
              ${e.isAdmin?`<span class="badge badge-gold" style="margin-left:6px;">${c("crown",12)} ADMIN · GM ${e.gmLevel}</span>`:""}
            </div>
          </div>

          <dl class="account-dl">
            <div>
              <dt>Conta de Jogo Vinculada</dt>
              <dd>${F(e.gameAccount)}</dd>
            </div>
            ${e.email?`<div><dt>E-mail</dt><dd>${F(e.email)}</dd></div>`:""}
            <div>
              <dt>Seus Personagens</dt>
              <dd>${N}</dd>
            </div>
          </dl>

          <div class="account-actions">
            <button type="button" class="btn btn-primary" data-action="play">${c("play",14)} Jogar Agora</button>
            ${e.isAdmin&&a.onOpenAdmin?`<button type="button" class="btn btn-admin" data-action="admin">${c("shieldCheck",14)} Painel Admin</button>`:""}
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
            <span>${F(a.status.detail)}</span>
          </div>

          <dl class="account-dl">
            <div>
              <dt>Servidor</dt>
              <dd>${F(a.config.serverName)}</dd>
            </div>
            <div>
              <dt>Latência (Ping)</dt>
              <dd>${a.pingMs>0?`${a.pingMs} ms (WebSocket)`:a.status.latencyMs!==null?`${a.status.latencyMs} ms (HTTP)`:"--"}</dd>
            </div>
            <div>
              <dt>Gateway API</dt>
              <dd class="mono-sm">${F(a.config.apiBaseUrl||"Não configurado")}</dd>
            </div>
          </dl>
        </article>
      </div>

      <!-- Integrated "Meus Personagens" inside Conta -->
      <div class="account-chars-section">
        <div class="section-header-row" style="margin-bottom: 12px;">
          <div>
            <span class="eyebrow-pill">Somente Seus Personagens · Preview 3D Compartilhável</span>
            <h2>${c("swords",18)} Meus Personagens</h2>
          </div>
        </div>

        ${h?'<div class="glass-panel armory-loading">Carregando seus personagens...</div>':d?`<div class="glass-panel armory-empty">Não foi possível carregar seus personagens: ${F(d)}</div>`:m.length===0?`<div class="glass-panel armory-empty">
                    <p>Você ainda não possui personagens criados nesta conta.</p>
                    <button type="button" class="btn btn-primary btn-sm" data-action="go-play-create">${c("play",13)} Entrar no Jogo para Criar</button>
                  </div>`:`<div class="armory-grid">
                    ${m.map(l=>`
                      <article class="armory-card${l.online?" is-online":""}" data-char-card="${F(l.name)}">
                        <div class="armory-card-head">
                          <div class="armory-avatar-wrap">
                            <img class="armory-head-img" data-head-icon="${l.race.id}" alt="${F(l.name)}" />
                            <span class="armory-lv-badge">Nv.${l.level}</span>
                          </div>
                          <div class="armory-card-title">
                            <div class="armory-name-row">
                              <h3>${F(l.name)}</h3>
                              <span class="armory-state-pill ${l.online?"on":"off"}">${l.online?"Online":"Offline"}</span>
                            </div>
                            <div class="armory-sub">${F(l.job)} · ${F(l.race.name)}${l.guildName?` · ${c("shield",12)} ${F(l.guildName)}`:""}</div>
                            <div class="armory-map-tag">${c("mapPin",12)} ${F(l.mapLabel)} (${l.x}, ${l.y})</div>
                          </div>
                        </div>

                        <div class="armory-card-bars">
                          <div class="armory-bar-row">
                            <span>HP</span>
                            <div class="armory-bar"><div class="armory-bar-fill hp" style="width:${l.stats.hpPct}%"></div></div>
                            <strong>${z(l.stats.hp)} / ${z(l.stats.maxHp)}</strong>
                          </div>
                          <div class="armory-bar-row">
                            <span>SP</span>
                            <div class="armory-bar"><div class="armory-bar-fill sp" style="width:${l.stats.spPct}%"></div></div>
                            <strong>${z(l.stats.sp)} / ${z(l.stats.maxSp)}</strong>
                          </div>
                        </div>

                        <div class="armory-card-stats">
                          <span><small>ATQ</small><strong>${l.stats.combat.minAtk}-${l.stats.combat.maxAtk}</strong></span>
                          <span><small>DEF</small><strong>${l.stats.combat.def}</strong></span>
                          <span><small>EQUIP</small><strong>${l.equippedCount}/14</strong></span>
                          <span><small>OURO</small><strong>${z(l.gold)}</strong></span>
                        </div>

                        <div class="armory-card-foot">
                          <span class="armory-seen">Salvo: ${Oe(l.lastSeen)}</span>
                          <div class="armory-card-actions">
                            <button type="button" class="btn btn-ghost btn-xs" data-copy-char="${F(l.name)}" title="Copiar link compartilhável">${c("link",12)} Link</button>
                            <button type="button" class="btn btn-primary btn-xs" data-open-char="${F(l.name)}">${c("cube",12)} Ficha 3D</button>
                          </div>
                        </div>
                      </article>
                    `).join("")}
                  </div>`}
      </div>
    `,M.querySelectorAll("img[data-head-icon]").forEach(l=>{const I=Number(l.dataset.headIcon)||1,w=Math.max(1,Math.min(4,I));ve(a.config.apiBaseUrl,`texture/ui/HEAD/${w}.tga`).then(W=>{W&&!q&&(l.src=W)})}),M.querySelector('[data-action="play"]')?.addEventListener("click",a.onGoPlay),M.querySelector('[data-action="go-play-create"]')?.addEventListener("click",()=>a.onLaunchGame()),M.querySelector('[data-action="admin"]')?.addEventListener("click",()=>a.onOpenAdmin?.()),M.querySelector('[data-action="logout"]')?.addEventListener("click",a.onLogout),M.querySelector('[data-action="refresh"]')?.addEventListener("click",a.onRefreshStatus),M.querySelectorAll("[data-copy-char]").forEach(l=>{l.addEventListener("click",I=>{I.stopPropagation();const w=l.dataset.copyChar;w&&U(w)})}),M.querySelectorAll("[data-open-char]").forEach(l=>{l.addEventListener("click",I=>{I.stopPropagation();const w=l.dataset.openChar;w&&T(w,!0)})}),M.querySelectorAll("[data-char-card]").forEach(l=>{l.addEventListener("click",()=>{const I=l.dataset.charCard;I&&T(I,!0)})})}function T(N,l){y=N,l&&a.onSelectChar?.(N);const I=m.find(w=>w.name.toLowerCase()===N.toLowerCase());if(I){f(I);return}S?.(),S=null,M.innerHTML=`<div class="glass-panel armory-loading">Carregando ficha 3D de <strong>${F(N)}</strong>...</div>`,t.getCharacter(N).then(w=>{q||y?.toLowerCase()!==N.toLowerCase()||f(w)}).catch(w=>{q||(M.innerHTML=`
          <div class="glass-panel armory-empty">
            <p><strong>Personagem não encontrado:</strong> ${F(N)}</p>
            <p class="muted">${F(w.message)}</p>
            <button type="button" class="btn btn-primary btn-sm" data-act="back-acc">← Voltar para Minha Conta</button>
          </div>
        `,M.querySelector('[data-act="back-acc"]')?.addEventListener("click",()=>{y=null,a.onSelectChar?.(null),L()}))})}function f(N){S?.(),S=pa(M,{apiBaseUrl:a.config.apiBaseUrl,character:N,buildShareUrl:a.buildShareUrl,backLabel:"← Voltar para Minha Conta",onBack:()=>{y=null,a.onSelectChar?.(null),L()},onLaunchGame:a.status.online?l=>a.onLaunchGame(l):void 0,onToast:B})}y?T(y,!1):L();const C=a.auth.sessionToken;return C?t.listMyCharacters(C).then(N=>{if(!q)if(m=N.characters||[],h=!1,d=null,y){const l=m.find(I=>I.name.toLowerCase()===y.toLowerCase());l&&f(l)}else L()}).catch(N=>{q||(h=!1,d=N.message,y||L())}):(h=!1,y||L()),{element:s,dispose(){q=!0,x&&window.clearTimeout(x),S?.(),S=null}}}function F(a){return String(a??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}const ja=[{label:"Argent City",map:"garner",x:222300,y:278500},{label:"Shaitan City",map:"magicsea",x:84e3,y:359300},{label:"Icicle Castle",map:"darkblue",x:131800,y:51e3},{label:"Arquipélago",map:"arquipelago",x:68700,y:68700}];function v(a){return String(a??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function _(a){if(!a)return"—";const e=new Date(a);return Number.isNaN(e.getTime())?String(a).slice(0,19).replace("T"," "):e.toLocaleString("pt-BR",{day:"2-digit",month:"2-digit",year:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit"})}function na(a){const e=Math.max(0,Math.floor(a||0)),t=Math.floor(e/3600),s=Math.floor(e%3600/60);return t>0?`${t}h ${s}m`:s>0?`${s}m ${e%60}s`:`${e}s`}function Ha(a){const e=document.createElement("section");e.className="portal-section admin-section";let t=a.initialSubTab||"overview",s=null,o=[],u="",m="all",h=null,d=null,y="logins",S="all",x="",q="",M="",D=null,B=null,U=[],L=null,T="",f=[],C=0,N=0;e.innerHTML=`
    <div class="admin-topbar glass-panel">
      <div class="admin-title-block">
        <span class="eyebrow-pill">Central de Comando · GM &amp; Operações</span>
        <h2>${c("shieldCheck",14)} Painel Administrativo</h2>
        <p class="muted">Logado como <strong>${v(a.user.displayName)}</strong> (<code class="mono-sm">${v(a.user.gameAccount)}</code> · GM ${a.user.gmLevel})</p>
      </div>
      <div class="admin-topbar-actions">
        <button type="button" class="btn btn-ghost btn-sm" data-act="refresh-all">↻ Atualizar</button>
      </div>
    </div>

    <div class="admin-subnav" role="tablist">
      <button type="button" class="admin-subtab${t==="overview"?" active":""}" data-sub="overview">${c("barChart",14)} Visão Geral</button>
      <button type="button" class="admin-subtab${t==="players"?" active":""}" data-sub="players">${c("users",14)} Jogadores &amp; Contas</button>
      <button type="button" class="admin-subtab${t==="debug"?" active":""}" data-sub="debug">${c("zap",14)} Rates &amp; Debug</button>
      <button type="button" class="admin-subtab${t==="logs"?" active":""}" data-sub="logs">${c("scroll",14)} Logs Gerais &amp; Jogador</button>
      <button type="button" class="admin-subtab${t==="server"?" active":""}" data-sub="server">${c("server",14)} Servidor</button>
      <button type="button" class="admin-subtab${t==="announcements"?" active":""}" data-sub="announcements">${c("megaphone",14)} Anúncios</button>
    </div>

    <div class="admin-toast hidden" data-ref="toast"></div>
    <div class="admin-stage" data-ref="stage">
      <div class="glass-panel admin-loading">Carregando telemetria do servidor...</div>
    </div>
  `;const l=e.querySelector('[data-ref="stage"]'),I=e.querySelector('[data-ref="toast"]');function w(i,r="ok"){I.textContent=i,I.className=`admin-toast ${r}`,N&&window.clearTimeout(N),N=window.setTimeout(()=>{I.classList.add("hidden")},4200)}function W(i){t=i,e.querySelectorAll("[data-sub]").forEach(r=>{r.classList.toggle("active",r.dataset.sub===i)}),a.onSubTabChange?.(i),O()}e.querySelectorAll("[data-sub]").forEach(i=>{i.addEventListener("click",()=>{const r=i.dataset.sub;r&&W(r)})}),e.querySelector('[data-act="refresh-all"]')?.addEventListener("click",()=>{O()});async function O(){try{if(t==="overview")s=await a.api.getOverview(),Y();else if(t==="players")o=(await a.api.listPlayers(u,m)).players||[],h&&(d=await a.api.getPlayerDetail(h).catch(()=>null)),K();else if(t==="debug"){const[i,r,n]=await Promise.all([a.api.getServerRates(),a.api.listPlayers("","all"),a.api.searchGameItems(T,24)]);L=i.rates,o=r.players||[],f=n.items||[],ie()}else t==="logs"?(S==="player"?M.trim()&&(B=await a.api.getPlayerLogs(M.trim())):(D=await a.api.getGeneralLogs({source:S,file:x,q,limit:150}),!x&&D.serverFiles?.length&&(x=D.serverFiles[0].id)),ne()):t==="server"?(s=await a.api.getOverview(),ce()):t==="announcements"&&(U=(await a.api.listAnnouncements()).announcements||[],ee())}catch(i){const r=i instanceof Error?i.message:String(i);w(`Erro: ${r}`,"err"),l.innerHTML=`<div class="glass-panel admin-error-box">${c("alert",14)} ${v(r)}</div>`}}async function $(i){h=i,y="logins",t="players",e.querySelectorAll("[data-sub]").forEach(r=>{r.classList.toggle("active",r.dataset.sub==="players")});try{const[r,n]=await Promise.all([a.api.listPlayers(u,m),a.api.getPlayerDetail(i)]);o=r.players||[],d=n,K()}catch(r){w(`Erro ao carregar dossiê: ${r instanceof Error?r.message:String(r)}`,"err")}}function Y(){const i=s;if(!i)return;const r=i.processes.reduce((n,b)=>n+(b.ramMb||0),0);l.innerHTML=`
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
          <small>${r.toFixed(1)} MB RAM total</small>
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
            <h3>${c("dot",10,"ico-online")} Jogadores Online Agora (${i.onlinePlayers.length})</h3>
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
                          <td>${n.characters.map(b=>`${v(b.name)} (Nv.${b.level})`).join(", ")||"—"}</td>
                          <td class="mono-sm">${v(n.lastIp||"—")}</td>
                          <td class="admin-row-actions">
                            <button type="button" class="btn btn-ghost btn-xs" data-inspect="${v(n.gameAccount)}">${c("search",13)} Dossiê</button>
                            <button type="button" class="btn btn-danger btn-xs" data-quick-kick="${v(n.gameAccount)}">${c("zap",14)} Kick</button>
                          </td>
                        </tr>
                      `).join("")}
                    </tbody>
                  </table>
                </div>`}
        </article>

        <article class="glass-panel admin-card">
          <div class="admin-card-head">
            <h3>${c("server",14)} Status dos Executáveis</h3>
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
            <h3>${c("shieldCheck",14)} Últimas Ações de Auditoria</h3>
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
            <h3>${c("zap",14)} Eventos em Tempo Real (Gateway)</h3>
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
    `,l.querySelectorAll("[data-inspect]").forEach(n=>{n.addEventListener("click",()=>{const b=n.getAttribute("data-inspect");b&&$(b)})}),l.querySelectorAll("[data-quick-kick]").forEach(n=>{n.addEventListener("click",async()=>{const b=n.getAttribute("data-quick-kick");if(b)try{await a.api.kickPlayer(b,"Kick rápido via Dashboard"),w(`Jogador ${b} desconectado com sucesso.`),O()}catch(A){w(A instanceof Error?A.message:String(A),"err")}})})}function K(){l.innerHTML=`
      <div class="glass-panel admin-toolbar">
        <input type="search" class="admin-input" data-ref="playerSearch" placeholder="Buscar por conta, nome Discord/Google, e-mail, IP ou personagem..." value="${v(u)}" />
        <div class="admin-filter-pills">
          ${["all","online","banned","admins"].map(n=>`
            <button type="button" class="admin-pill${m===n?" active":""}" data-pfilter="${n}">
              ${n==="all"?"Todos":n==="online"?`${c("dot",10,"ico-online")} Online`:n==="banned"?`${c("ban",12)} Banidos`:`${c("crown",12)} Admins/GMs`}
            </button>
          `).join("")}
        </div>
      </div>

      <div class="admin-players-layout${d?" has-detail":""}">
        <article class="glass-panel admin-card">
          <div class="admin-card-head">
            <h3>Contas &amp; Jogadores (${o.length})</h3>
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
                ${o.length===0?'<tr><td colspan="6" class="muted" style="text-align:center;padding:24px;">Nenhuma conta encontrada.</td></tr>':o.map(n=>`
                      <tr class="${h===n.gameAccount?"row-selected":""}">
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
                          ${n.characters.length>0?n.characters.map(b=>`<span class="admin-char-chip${b.deleted?" deleted":""}">${v(b.name)} <small>Nv.${b.level}</small></span>`).join(" "):'<span class="muted">—</span>'}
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

        ${d?te(d):""}
      </div>
    `;const i=l.querySelector('[data-ref="playerSearch"]');let r=0;i?.addEventListener("input",()=>{u=i.value,window.clearTimeout(r),r=window.setTimeout(()=>void O(),260)}),l.querySelectorAll("[data-pfilter]").forEach(n=>{n.addEventListener("click",()=>{m=n.dataset.pfilter||"all",O()})}),l.querySelectorAll("[data-open-dossier]").forEach(n=>{n.addEventListener("click",()=>{const b=n.getAttribute("data-open-dossier");b&&$(b)})}),d&&se(d)}function te(i){const r=i.player;return`
      <aside class="glass-panel admin-dossier">
        <div class="admin-card-head">
          <div>
            <h3>${c("user",14)} ${v(r.displayName)}</h3>
            <span class="mono-sm muted">${v(r.gameAccount)} · ${v(r.provider)} · ID #${r.accountId}</span>
          </div>
          <button type="button" class="btn btn-ghost btn-xs" data-act="close-dossier">${c("x",13)}</button>
        </div>

        <div class="admin-dossier-meta">
          <div><span>Status</span><strong>${r.banned?`${c("ban",12)} BANIDO`:r.online?`${c("dot",10,"ico-online")} ONLINE`:"Offline"}</strong></div>
          <div><span>Último IP</span><strong class="mono-sm">${v(r.lastIp||"—")}</strong></div>
          <div><span>Tempo Jogado</span><strong>${na(r.totalPlaySeconds)}</strong></div>
          <div><span>IMP / Crédito</span><strong>${r.imp} / ${r.credit}</strong></div>
          ${r.email?`<div><span>E-mail</span><strong class="mono-sm">${v(r.email)}</strong></div>`:""}
          ${r.banReason?`<div><span>Motivo Ban</span><strong style="color:#ff9aa6">${v(r.banReason)}</strong></div>`:""}
        </div>

        <div class="admin-box">
          <h4>${c("crown",13)} Cargo &amp; Permissão de Admin / GM</h4>
          <div class="admin-inline-form">
            <select class="admin-input" data-ref="roleSelect">
              <option value="user" ${r.role==="user"?"selected":""}>Jogador (user)</option>
              <option value="mod" ${r.role==="mod"?"selected":""}>Moderador (mod)</option>
              <option value="admin" ${r.role==="admin"?"selected":""}>Administrador (admin)</option>
            </select>
            <input type="number" class="admin-input admin-input-sm" data-ref="gmInput" min="0" max="99" value="${r.gmLevel}" title="GM Level (0-99)" />
            <button type="button" class="btn btn-primary btn-xs" data-act="save-role">Salvar Cargo</button>
          </div>
        </div>

        <div class="admin-box">
          <h4>${c("scale",14)} Moderação Imediata</h4>
          <input type="text" class="admin-input" data-ref="modReason" placeholder="Motivo do kick ou banimento (opcional)" value="${v(r.banReason||"")}" />
          <div class="admin-mod-buttons">
            <button type="button" class="btn btn-ghost btn-xs" data-act="kick-player">${c("zap",14)} Kickar Agora</button>
            <button type="button" class="btn btn-ghost btn-xs" data-act="unlock-player">${c("unlock",13)} Destravar Sessão</button>
            ${r.banned?`<button type="button" class="btn btn-primary btn-xs" data-act="unban-player">${c("check",13)} Desbanir Conta</button>`:`<button type="button" class="btn btn-danger btn-xs" data-act="ban-player">${c("ban",13)} Banir Conta</button>`}
          </div>
        </div>

        <div class="admin-box">
          <h4>${c("swords",14)} Personagens (${r.characters.length})</h4>
          ${r.characters.length===0?'<p class="muted">Nenhum personagem nesta conta.</p>':r.characters.map(n=>X(n)).join("")}
        </div>

        <div class="admin-box">
          <div class="admin-card-head" style="margin-bottom:8px;">
            <h4>${c("fileText",14)} Logs Individuais do Jogador</h4>
            <div class="admin-filter-pills">
              <button type="button" class="admin-pill${y==="logins"?" active":""}" data-dlog="logins">Logins (${i.logs.logins.length})</button>
              <button type="button" class="admin-pill${y==="audit"?" active":""}" data-dlog="audit">Auditoria (${i.logs.audit.length})</button>
              <button type="button" class="admin-pill${y==="server"?" active":""}" data-dlog="server">Servidor (${i.logs.serverFiles.length+i.logs.gateway.length})</button>
            </div>
          </div>
          <div class="admin-mini-logs">
            ${Q(i)}
          </div>
        </div>
      </aside>
    `}function X(i){return`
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
          ${ja.map(r=>`<button type="button" class="admin-tp-btn" data-tp-char="${i.id}" data-tp-map="${r.map}" data-tp-x="${r.x}" data-tp-y="${r.y}">${c("mapPin",12)} ${r.label}</button>`).join("")}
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
          ${i.deleted?`<button type="button" class="btn btn-ghost btn-xs" data-restore-char="${i.id}">${c("refresh",13)} Restaurar Personagem</button>`:""}
        </div>
      </div>
    `}function Q(i){if(y==="logins")return i.logs.logins.length===0?'<p class="muted">Sem registros de login no SQL.</p>':i.logs.logins.map(n=>`
          <div class="admin-log-line">
            <span class="badge badge-teal">LOGIN</span>
            <span>${_(n.loginTime)} → ${n.logoutTime?_(n.logoutTime):"<strong>Ativo</strong>"}</span>
            <span class="mono-sm muted">${v(n.ip)}</span>
          </div>
        `).join("");if(y==="audit")return i.logs.audit.length===0?'<p class="muted">Sem ações administrativas nesta conta.</p>':i.logs.audit.map(n=>`
          <div class="admin-log-line">
            <span class="badge badge-gold">${v(n.action)}</span>
            <span>${_(n.createdAt)} · <strong>${v(n.actorName||n.actorAccount)}</strong>: ${v(n.details||"")}</span>
          </div>
        `).join("");const r=[...i.logs.gateway.map(n=>({tag:`GW/${n.category}`,text:`[${_(n.ts)}] ${n.message}`})),...i.logs.serverFiles.map(n=>({tag:n.file,text:n.text}))];return r.length===0?'<p class="muted">Nenhuma ocorrência encontrada nos logs dos servidores.</p>':r.map(n=>`
        <div class="admin-log-line mono-sm">
          <span class="badge badge-blue">${v(n.tag)}</span>
          <span>${v(n.text)}</span>
        </div>
      `).join("")}function se(i){const r=i.player.gameAccount,n=l.querySelector('[data-ref="roleSelect"]'),b=l.querySelector('[data-ref="gmInput"]'),A=l.querySelector('[data-ref="modReason"]');n?.addEventListener("change",()=>{b&&(n.value==="admin"?b.value="99":n.value==="mod"?b.value="50":b.value="0")}),l.querySelector('[data-act="close-dossier"]')?.addEventListener("click",()=>{h=null,d=null,K()}),l.querySelector('[data-act="save-role"]')?.addEventListener("click",async()=>{try{const k=n?.value||"user",G=Number(b?.value||0);await a.api.setPlayerRole(r,k,G),w(`Cargo de ${r} atualizado para ${k.toUpperCase()} (GM ${G}).`),await $(r)}catch(k){w(k instanceof Error?k.message:String(k),"err")}}),l.querySelector('[data-act="kick-player"]')?.addEventListener("click",async()=>{try{await a.api.kickPlayer(r,A?.value||""),w(`Jogador ${r} kickado com sucesso.`),await $(r)}catch(k){w(k instanceof Error?k.message:String(k),"err")}}),l.querySelector('[data-act="unlock-player"]')?.addEventListener("click",async()=>{try{await a.api.unlockPlayer(r),w(`Sessão de ${r} destravada (login_status=0).`),await $(r)}catch(k){w(k instanceof Error?k.message:String(k),"err")}}),l.querySelector('[data-act="ban-player"]')?.addEventListener("click",async()=>{try{await a.api.setPlayerBan(r,!0,A?.value||"Banido pela administração"),w(`Conta ${r} BANIDA e desconectada.`),await $(r)}catch(k){w(k instanceof Error?k.message:String(k),"err")}}),l.querySelector('[data-act="unban-player"]')?.addEventListener("click",async()=>{try{await a.api.setPlayerBan(r,!1,""),w(`Banimento de ${r} removido.`),await $(r)}catch(k){w(k instanceof Error?k.message:String(k),"err")}}),l.querySelectorAll("[data-tp-char]").forEach(k=>{k.addEventListener("click",async()=>{const G=Number(k.getAttribute("data-tp-char")),E=k.getAttribute("data-tp-map")||"garner",p=Number(k.getAttribute("data-tp-x")),g=Number(k.getAttribute("data-tp-y"));try{await a.api.updateCharacter(G,{map:E,x:p,y:g}),w(`Personagem #${G} teleportado para ${E} (${p}, ${g}).`),await $(r)}catch(P){w(P instanceof Error?P.message:String(P),"err")}})}),l.querySelectorAll("[data-save-char]").forEach(k=>{k.addEventListener("click",async()=>{const G=Number(k.getAttribute("data-save-char")),E=k.closest("[data-char-id]");if(!E)return;const p={};E.querySelectorAll("[data-cf]").forEach(g=>{const P=g.getAttribute("data-cf");P&&(p[P]=Number(g.value))});try{await a.api.updateCharacter(G,p),w(`Atributos do personagem #${G} atualizados no banco de dados.`),await $(r)}catch(g){w(g instanceof Error?g.message:String(g),"err")}})}),l.querySelectorAll("[data-restore-char]").forEach(k=>{k.addEventListener("click",async()=>{const G=Number(k.getAttribute("data-restore-char"));try{await a.api.updateCharacter(G,{deleted:0}),w(`Personagem #${G} restaurado.`),await $(r)}catch(E){w(E instanceof Error?E.message:String(E),"err")}})}),l.querySelectorAll("[data-dlog]").forEach(k=>{k.addEventListener("click",()=>{y=k.dataset.dlog||"logins",K()})})}function ne(){const i=D?.serverFiles||[];l.innerHTML=`
      <div class="glass-panel admin-toolbar">
        <div class="admin-filter-pills">
          ${[["all",`${c("fileText",13)} Todos`],["audit",`${c("shieldCheck",13)} Auditoria`],["gateway",`${c("globe",13)} Gateway Ao Vivo`],["logins",`${c("key",13)} Logins SQL`],["server",`${c("server",13)} Arquivos .log`],["player",`${c("search",13)} Por Jogador`]].map(([A,k])=>`<button type="button" class="admin-pill${S===A?" active":""}" data-lsrc="${A}">${k}</button>`).join("")}
        </div>

        <div class="admin-inline-form" style="width:100%;margin-top:8px;">
          ${S==="player"?`
                <input type="search" class="admin-input" data-ref="logsPlayerQ" placeholder="Digite a conta (ex: dc42788024bf) ou nick do personagem (ex: TesteRobert)..." value="${v(M)}" />
                <button type="button" class="btn btn-primary btn-sm" data-act="run-player-logs">Buscar Logs do Jogador</button>
              `:`
                ${S==="server"?`<select class="admin-input" data-ref="logFileSelect" style="max-width:300px;">
                        ${i.map(A=>`<option value="${v(A.id)}" ${A.id===x?"selected":""}>${v(A.id)} (${(A.sizeBytes/1024).toFixed(1)} KB)</option>`).join("")}
                      </select>`:""}
                <input type="search" class="admin-input" data-ref="logsQ" placeholder="Filtrar linhas por texto, IP, ação ou conta..." value="${v(q)}" />
                <button type="button" class="btn btn-primary btn-sm" data-act="run-logs">Filtrar</button>
                <button type="button" class="btn btn-ghost btn-sm" data-act="export-logs">${c("download",13)} Exportar .txt</button>
              `}
        </div>
      </div>

      <article class="glass-panel admin-card">
        ${oe()}
      </article>
    `,l.querySelectorAll("[data-lsrc]").forEach(A=>{A.addEventListener("click",()=>{S=A.dataset.lsrc||"all",O()})});const r=l.querySelector('[data-ref="logsQ"]'),n=l.querySelector('[data-ref="logFileSelect"]'),b=l.querySelector('[data-ref="logsPlayerQ"]');n?.addEventListener("change",()=>{x=n.value,O()}),l.querySelector('[data-act="run-logs"]')?.addEventListener("click",()=>{q=r?.value||"",O()}),r?.addEventListener("keydown",A=>{A.key==="Enter"&&(q=r.value,O())}),l.querySelector('[data-act="run-player-logs"]')?.addEventListener("click",()=>{M=b?.value||"",O()}),b?.addEventListener("keydown",A=>{A.key==="Enter"&&(M=b.value,O())}),l.querySelector('[data-act="export-logs"]')?.addEventListener("click",()=>{const A=J(),k=new Blob([A],{type:"text/plain;charset=utf-8"}),G=URL.createObjectURL(k),E=document.createElement("a");E.href=G,E.download=`arquipelago-logs-${S}-${Date.now()}.txt`,E.click(),URL.revokeObjectURL(G)})}function oe(){if(S==="player"){if(!B)return'<p class="muted admin-empty">Digite uma conta ou nome de personagem acima para ver todos os logs cruzados (Logins SQL + Auditoria + Gateway + Arquivos dos Servidores).</p>';const n=B;return`
        <div class="admin-card-head">
          <h3>${c("search",13)} Resultado para "${v(n.query)}" ${n.matchedAccount?`· Conta <code class="mono-sm">${v(n.matchedAccount)}</code>`:""}</h3>
        </div>
        <div class="admin-logs-stream">
          <h4 class="admin-log-group-title">${c("key",14)} Logins SQL (${n.logs.logins.length})</h4>
          ${n.logs.logins.length===0?'<p class="muted">Nenhum login encontrado.</p>':n.logs.logins.map(b=>`<div class="admin-log-line mono-sm"><span class="badge badge-teal">LOGIN</span><span>${_(b.loginTime)} → ${b.logoutTime?_(b.logoutTime):"ATIVO"} · IP ${v(b.ip)}</span></div>`).join("")}

          <h4 class="admin-log-group-title">${c("shieldCheck",14)} Auditoria (${n.logs.audit.length})</h4>
          ${n.logs.audit.length===0?'<p class="muted">Nenhuma auditoria encontrada.</p>':n.logs.audit.map(b=>`<div class="admin-log-line mono-sm"><span class="badge badge-gold">${v(b.action)}</span><span>[${_(b.createdAt)}] ${v(b.actorName||b.actorAccount)} → ${v(b.targetAccount||"")} ${v(b.details||"")}</span></div>`).join("")}

          <h4 class="admin-log-group-title">${c("globe",14)} Gateway &amp; ${c("server",14)} Arquivos dos Servidores (${n.logs.gateway.length+n.logs.serverFiles.length})</h4>
          ${n.logs.gateway.map(b=>`<div class="admin-log-line mono-sm"><span class="badge badge-blue">GW/${v(b.category)}</span><span>[${_(b.ts)}] ${v(b.message)}</span></div>`).join("")}
          ${n.logs.serverFiles.map(b=>`<div class="admin-log-line mono-sm"><span class="badge badge-muted">${v(b.file)}</span><span>${v(b.text)}</span></div>`).join("")}
        </div>
      `}const i=D;if(!i)return'<p class="muted admin-empty">Carregando logs...</p>';const r=[];return(S==="all"||S==="audit")&&r.push(`
        <h4 class="admin-log-group-title">${c("shieldCheck",14)} Auditoria Administrativa (${i.audit.length})</h4>
        ${i.audit.length===0?'<p class="muted">Nenhum registro de auditoria.</p>':i.audit.map(n=>`<div class="admin-log-line mono-sm"><span class="badge badge-gold">${v(n.action)}</span><span>[${_(n.createdAt)}] <strong>${v(n.actorName||n.actorAccount)}</strong> ${n.targetAccount?`→ ${v(n.targetAccount)}`:""} ${n.targetChar?`(${v(n.targetChar)})`:""} ${v(n.details||"")}</span></div>`).join("")}
      `),(S==="all"||S==="gateway")&&r.push(`
        <h4 class="admin-log-group-title">${c("globe",14)} Gateway em Tempo Real (${i.gateway.length})</h4>
        ${i.gateway.length===0?'<p class="muted">Sem eventos de gateway.</p>':i.gateway.map(n=>`<div class="admin-log-line mono-sm"><span class="badge badge-${n.level==="error"?"red":n.level==="warn"?"gold":"teal"}">${v(n.category)}</span><span>[${_(n.ts)}] ${v(n.message)} ${n.ip?`(${v(n.ip)})`:""}</span></div>`).join("")}
      `),(S==="all"||S==="logins")&&r.push(`
        <h4 class="admin-log-group-title">${c("key",14)} Logins / Sessões SQL (${i.logins.length})</h4>
        ${i.logins.length===0?'<p class="muted">Sem logins no filtro atual.</p>':i.logins.map(n=>`<div class="admin-log-line mono-sm"><span class="badge badge-teal">${v(n.gameAccount)}</span><span>${_(n.loginTime)} → ${n.logoutTime?_(n.logoutTime):"ATIVO"} · IP ${v(n.ip)}</span></div>`).join("")}
      `),S==="server"&&r.push(`
        <h4 class="admin-log-group-title">${c("server",14)} ${v(x||"Log do Servidor")} (${i.serverLines.length} linhas)</h4>
        ${i.serverLines.length===0?'<p class="muted">Arquivo vazio ou sem correspondências.</p>':i.serverLines.map(n=>`<div class="admin-log-line mono-sm"><span>${v(n.text)}</span></div>`).join("")}
      `),`<div class="admin-logs-stream">${r.join("")}</div>`}function J(){const i=D;if(!i)return"";const r=[];for(const n of i.audit)r.push(`[AUDIT] [${n.createdAt}] ${n.action} ${n.actorAccount} -> ${n.targetAccount||""} ${n.details||""}`);for(const n of i.gateway)r.push(`[GW/${n.category}] [${n.ts}] ${n.message}`);for(const n of i.logins)r.push(`[LOGIN] ${n.gameAccount} ${n.loginTime} -> ${n.logoutTime||"ACTIVE"} IP=${n.ip}`);for(const n of i.serverLines)r.push(`[${n.file}] ${n.text}`);return r.join(`
`)}function ce(){const i=s;i&&(l.innerHTML=`
      <div class="admin-two-col">
        <article class="glass-panel admin-card">
          <div class="admin-card-head">
            <h3>${c("server",14)} Processos do Servidor Ativos (${i.processes.length})</h3>
          </div>
          <div class="admin-table-wrap">
            <table class="admin-table">
              <thead><tr><th>Processo</th><th>PID</th><th>RAM</th><th>CPU</th><th>Iniciado</th></tr></thead>
              <tbody>
                ${i.processes.map(r=>`
                  <tr>
                    <td><span class="status-dot online-dot"></span> <strong>${v(r.name)}.exe</strong></td>
                    <td class="mono-sm">${r.pid}</td>
                    <td>${r.ramMb} MB</td>
                    <td>${r.cpuSec}s</td>
                    <td class="muted">${_(r.started)}</td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        </article>

        <article class="glass-panel admin-card">
          <div class="admin-card-head">
            <h3>${c("settings",14)} Controle de Reinicialização</h3>
          </div>
          <p class="muted" style="margin:0 0 14px;">
            Todas as ações são gravadas na auditoria do sistema. Use com cuidado quando houver jogadores online.
          </p>
          <div class="admin-server-actions">
            <button type="button" class="btn btn-ghost" data-srv-act="restart_gate">↻ Reiniciar GateServer</button>
            <button type="button" class="btn btn-ghost" data-srv-act="restart_game">↻ Reiniciar GameServers (00 / 01 / 02)</button>
            <button type="button" class="btn btn-danger" data-srv-act="restart_all">${c("alert",14)} Reiniciar Stack Completa do Jogo</button>
          </div>
        </article>
      </div>
    `,l.querySelectorAll("[data-srv-act]").forEach(r=>{r.addEventListener("click",async()=>{const n=r.getAttribute("data-srv-act");if(n&&window.confirm(`Confirmar ação "${n}" no servidor do jogo?`)){r.disabled=!0;try{await a.api.controlServer(n),w(`Comando ${n} executado com sucesso.`),window.setTimeout(()=>void O(),2500)}catch(b){w(b instanceof Error?b.message:String(b),"err")}finally{r.disabled=!1}}})}))}function ee(){l.innerHTML=`
      <div class="admin-two-col">
        <article class="glass-panel admin-card">
          <div class="admin-card-head"><h3>${c("plus",14)} Publicar Novo Anúncio no Portal</h3></div>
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
            <button type="submit" class="btn btn-primary">${c("megaphone",14)} Publicar Agora</button>
          </form>
        </article>

        <article class="glass-panel admin-card">
          <div class="admin-card-head"><h3>${c("newspaper",14)} Anúncios Publicados (${U.length})</h3></div>
          <div class="admin-feed">
            ${U.map(r=>`
              <div class="admin-feed-row">
                <div class="admin-feed-head">
                  <span><span class="badge badge-${v(r.tagKind)}">${v(r.tag)}</span> <strong>${v(r.title)}</strong></span>
                  ${r.id?`<button type="button" class="btn btn-danger btn-xs" data-del-ann="${r.id}">${c("trash",13)}</button>`:""}
                </div>
                <div class="admin-feed-body muted">${v(r.summary)}</div>
              </div>
            `).join("")}
          </div>
        </article>
      </div>
    `;const i=l.querySelector('[data-ref="annForm"]');i?.addEventListener("submit",async r=>{r.preventDefault();const n=new FormData(i),b=String(n.get("highlights")||"").split(/\r?\n/).map(A=>A.trim()).filter(Boolean);try{await a.api.createAnnouncement({tag:String(n.get("tag")||"NOVIDADE"),tagKind:String(n.get("tagKind")||"gold"),dateLabel:String(n.get("dateLabel")||""),title:String(n.get("title")||""),summary:String(n.get("summary")||""),highlights:b}),w("Anúncio publicado ao vivo no portal!"),await O()}catch(A){w(A instanceof Error?A.message:String(A),"err")}}),l.querySelectorAll("[data-del-ann]").forEach(r=>{r.addEventListener("click",async()=>{const n=Number(r.getAttribute("data-del-ann"));if(n)try{await a.api.deleteAnnouncement(n),w(`Anúncio #${n} removido.`),await O()}catch(b){w(b instanceof Error?b.message:String(b),"err")}})})}function ie(){const i=L||{exp:1,teamExp:1,drop:1,shipExp:1,fairyExp:1,missionGold:1,resource:1,maxLevel:80,extraExpMult:1,noDeathPenalty:!1,freeGuildCreate:!1,noticeSeq:0,noticeText:"",updatedBy:"Sistema",updatedAt:null},r=[];for(const p of o)for(const g of p.characters||[])g.deleted||r.push({id:g.id,name:g.name,level:g.level,job:g.job,account:p.gameAccount});r.sort((p,g)=>g.level-p.level||p.name.localeCompare(g.name)),!C&&r.length>0&&(C=r[0].id);const n=Math.round(i.exp*i.extraExpMult*100)/100,b=[{label:"1× Oficial",exp:1,teamExp:1,drop:1,shipExp:1,fairyExp:1,missionGold:1,resource:1,extraExpMult:1},{label:"2× Weekend",exp:2,teamExp:2,drop:1.5,shipExp:2,fairyExp:2,missionGold:2,resource:1.5,extraExpMult:1},{label:"5× Evento",exp:5,teamExp:5,drop:3,shipExp:5,fairyExp:5,missionGold:3,resource:3,extraExpMult:1},{label:"10× Fast",exp:10,teamExp:10,drop:5,shipExp:10,fairyExp:10,missionGold:5,resource:5,extraExpMult:1},{label:"50× Turbo",exp:50,teamExp:50,drop:10,shipExp:25,fairyExp:25,missionGold:10,resource:10,extraExpMult:1},{label:"100× Debug",exp:100,teamExp:100,drop:20,shipExp:50,fairyExp:50,missionGold:20,resource:20,extraExpMult:1},{label:"500× Max",exp:500,teamExp:500,drop:50,shipExp:100,fairyExp:100,missionGold:50,resource:50,extraExpMult:1}];l.innerHTML=`
      <div class="admin-two-col">
        <!-- Live Multipliers Form -->
        <article class="glass-panel admin-card">
          <div class="admin-card-head">
            <div>
              <h3>${c("zap",14)} Multiplicadores do Servidor (Ao Vivo)</h3>
              <p class="muted" style="margin:2px 0 0;font-size:0.78rem">
                Hot-reload automático nos GameServers em até 5s · Última atualização: <strong>${v(i.updatedBy)}</strong> (${_(i.updatedAt)})
              </p>
            </div>
            <span class="badge badge-gold">EXP Efetivo: ${n}×</span>
          </div>

          <div class="admin-preset-bar">
            ${b.map((p,g)=>`<button type="button" class="btn btn-ghost btn-xs" data-rate-preset="${g}">${v(p.label)}</button>`).join("")}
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
                <span><strong>${c("shieldCheck",14)} Sem Penalidade de Morte</strong> <small class="muted">(0% perda de EXP ao morrer — ideal para testes/debug)</small></span>
              </label>
              <label class="admin-check-row">
                <input type="checkbox" name="freeGuildCreate"${i.freeGuildCreate?" checked":""} />
                <span><strong>${c("castle",14)} Criação de Guilda Livre (Debug)</strong> <small class="muted">(dispensa nível 40, ouro e itens para testar guildas)</small></span>
              </label>
              <label class="admin-check-row">
                <input type="checkbox" name="announceInGame" checked />
                <span><strong>${c("megaphone",14)} Anunciar mudança no chat global do jogo</strong> <small class="muted">(exibe aviso dourado para todos online)</small></span>
              </label>
            </div>

            <div class="admin-inline-actions">
              <button type="submit" class="btn btn-primary">${c("save",14)} Aplicar Rates Ao Vivo</button>
              <button type="button" class="btn btn-ghost btn-sm" data-act="reset-rates-1x">↺ Restaurar Padrão 1×</button>
            </div>
          </form>
        </article>

        <!-- Live Broadcast + Quick Character Debug Presets -->
        <div class="admin-stack-col">
          <article class="glass-panel admin-card">
            <div class="admin-card-head">
              <h3>${c("megaphone",14)} Broadcast Ao Vivo no Jogo (Notice)</h3>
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
              <h3>${c("flask",14)} Presets Rápidos de Debug por Personagem</h3>
            </div>
            <p class="muted" style="font-size:0.8rem;margin:0 0 8px">
              Aplique ajustes instantâneos em qualquer personagem para testar classes, builds ou economia (reentre com o personagem se ele estiver online).
            </p>
            <div class="admin-inline-form" style="margin-bottom:10px">
              <select class="admin-input" data-ref="debugCharSelect" style="flex:1">
                ${r.length===0?'<option value="0">Nenhum personagem disponível</option>':r.map(p=>`<option value="${p.id}"${p.id===C?" selected":""}>${v(p.name)} — Nv.${p.level} ${v(p.job)} (${v(p.account)})</option>`).join("")}
              </select>
            </div>
            <div class="admin-debug-preset-grid">
              <button type="button" class="btn btn-primary btn-xs" data-debug-preset="boost_lv80">${c("zap",14)} Boost Teste Lv80 + 10M + 999 IMP</button>
              <button type="button" class="btn btn-ghost btn-xs" data-debug-preset="add_10_levels">${c("zap",13)} +10 Níveis (+15 AP / +10 TP)</button>
              <button type="button" class="btn btn-ghost btn-xs" data-debug-preset="add_1m_gold">${c("coins",13)} +1.000.000 Ouro</button>
              <button type="button" class="btn btn-ghost btn-xs" data-debug-preset="add_500_imp">${c("sparkles",13)} +500 IMP</button>
              <button type="button" class="btn btn-ghost btn-xs" data-debug-preset="full_hp_sp">${c("heart",13)} Full HP / SP</button>
              <button type="button" class="btn btn-danger btn-xs" data-debug-preset="reset_stats_refund_ap">${c("refresh",13)} Resetar Atributos (Devolver AP)</button>
            </div>
          </article>
        </div>
      </div>

      <!-- ItemInfo.txt Search & GM Command Helper -->
      <article class="glass-panel admin-card" style="margin-top:14px">
        <div class="admin-card-head">
          <div>
            <h3>${c("search",13)} Buscador de Itens &amp; Comandos GM (ItemInfo.txt)</h3>
            <p class="muted" style="font-size:0.78rem;margin:2px 0 0">Busque qualquer item por ID ou nome e copie o comando GM <code>&amp;make ID QTD</code> para spawnar dentro do jogo.</p>
          </div>
          <div class="admin-inline-form">
            <input type="search" class="admin-input" data-ref="itemSearchInput" placeholder="Buscar item (ex: Sword, 831, Fairy)..." value="${v(T)}" />
            <button type="button" class="btn btn-primary btn-xs" data-act="search-items">Buscar</button>
          </div>
        </div>
        <div class="admin-items-grid" data-ref="itemsGrid">
          ${f.map(p=>`
            <div class="admin-item-card">
              <div class="admin-item-ico"><img data-gm-icon="${v(p.icon)}" alt="" /></div>
              <div class="admin-item-meta">
                <strong>#${p.id} · ${v(p.name)}</strong>
                <small class="muted">Nv.${p.needLv} · ${Number(p.price||0).toLocaleString("pt-BR")} G</small>
              </div>
              <button type="button" class="btn btn-ghost btn-xs" data-copy-make="${p.id}" title="Copiar comando GM">&amp;make</button>
            </div>
          `).join("")}
        </div>
      </article>
    `,a.apiBaseUrl&&l.querySelectorAll("img[data-gm-icon]").forEach(p=>{da(p,a.apiBaseUrl,p.dataset.gmIcon||"")});const A=l.querySelector('[data-ref="ratesForm"]');l.querySelectorAll("[data-rate-preset]").forEach(p=>{p.addEventListener("click",()=>{const g=b[Number(p.dataset.ratePreset)];if(!(!g||!A)){for(const[P,V]of Object.entries(g)){if(P==="label")continue;const le=A.elements.namedItem(P);le&&(le.value=String(V))}w(`Preset "${g.label}" preenchido! Clique em "Aplicar Rates Ao Vivo" para ativar.`)}})}),A?.addEventListener("submit",async p=>{p.preventDefault();const g=new FormData(A);try{const P=await a.api.updateServerRates({exp:Number(g.get("exp")),teamExp:Number(g.get("teamExp")),drop:Number(g.get("drop")),shipExp:Number(g.get("shipExp")),fairyExp:Number(g.get("fairyExp")),missionGold:Number(g.get("missionGold")),resource:Number(g.get("resource")),extraExpMult:Number(g.get("extraExpMult")),maxLevel:Number(g.get("maxLevel")),noDeathPenalty:g.get("noDeathPenalty")==="on",freeGuildCreate:g.get("freeGuildCreate")==="on",announceInGame:g.get("announceInGame")==="on"});L=P.rates,w(`Rates atualizados ao vivo! (EXP ${P.rates.exp}× · Drop ${P.rates.drop}×)`),ie()}catch(P){w(P instanceof Error?P.message:String(P),"err")}}),l.querySelector('[data-act="reset-rates-1x"]')?.addEventListener("click",async()=>{try{L=(await a.api.updateServerRates({exp:1,teamExp:1,drop:1,shipExp:1,fairyExp:1,missionGold:1,resource:1,extraExpMult:1,maxLevel:80,noDeathPenalty:!1,freeGuildCreate:!1,announceInGame:!0})).rates,w("Rates restaurados para o padrão 1× oficial!"),ie()}catch(p){w(p instanceof Error?p.message:String(p),"err")}});const k=l.querySelector('[data-ref="broadcastForm"]');k?.addEventListener("submit",async p=>{p.preventDefault();const g=new FormData(k),P=String(g.get("message")||"").trim();if(P)try{const V=await a.api.sendLiveBroadcast(P);L&&(L.noticeSeq=V.noticeSeq,L.noticeText=V.message),w(`Broadcast #${V.noticeSeq} enviado para os GameServers!`),ie()}catch(V){w(V instanceof Error?V.message:String(V),"err")}});const G=l.querySelector('[data-ref="debugCharSelect"]');G?.addEventListener("change",()=>{C=Number(G.value)||0}),l.querySelectorAll("[data-debug-preset]").forEach(p=>{p.addEventListener("click",async()=>{const g=p.dataset.debugPreset;if(!C){w("Selecione um personagem primeiro.","err");return}p.disabled=!0;try{await a.api.applyDebugCharPreset(C,g),w(`Preset "${g}" aplicado ao personagem #${C}!`),await O()}catch(P){w(P instanceof Error?P.message:String(P),"err")}finally{p.disabled=!1}})});const E=async()=>{T=l.querySelector('[data-ref="itemSearchInput"]')?.value.trim()||"";try{f=(await a.api.searchGameItems(T,24)).items||[],ie()}catch(g){w(g instanceof Error?g.message:String(g),"err")}};l.querySelector('[data-act="search-items"]')?.addEventListener("click",()=>void E()),l.querySelector('[data-ref="itemSearchInput"]')?.addEventListener("keydown",p=>{p.key==="Enter"&&(p.preventDefault(),E())}),l.querySelectorAll("[data-copy-make]").forEach(p=>{p.addEventListener("click",async()=>{const g=`&make ${p.dataset.copyMake} 1`;try{await navigator.clipboard.writeText(g),w(`Comando "${g}" copiado! Cole no chat do jogo com sua conta GM.`)}catch{window.prompt("Comando GM:",g)}})})}return O(),e}class Fa{constructor(e,t){this.apiBaseUrl=e,this.getToken=t}async request(e,t={}){const s=this.getToken();if(!s)throw new Error("Sessão de administrador não encontrada.");const o={Authorization:`Bearer ${s}`,...t.headers};t.body&&!o["Content-Type"]&&(o["Content-Type"]="application/json");const u=await fetch(`${this.apiBaseUrl}${e}`,{...t,headers:o,cache:"no-store"}),m=await u.json().catch(()=>({}));if(!u.ok)throw new Error(String(m.error??`HTTP ${u.status}`));return m}getOverview(){return this.request("/api/admin/overview")}listPlayers(e="",t="all"){const s=new URLSearchParams;return e&&s.set("q",e),t&&s.set("filter",t),this.request(`/api/admin/players?${s.toString()}`)}getPlayerDetail(e){return this.request(`/api/admin/players/${encodeURIComponent(e)}`)}setPlayerRole(e,t,s){return this.request(`/api/admin/players/${encodeURIComponent(e)}/role`,{method:"POST",body:JSON.stringify({role:t,gmLevel:s})})}setPlayerBan(e,t,s=""){return this.request(`/api/admin/players/${encodeURIComponent(e)}/ban`,{method:"POST",body:JSON.stringify({banned:t,reason:s})})}kickPlayer(e,t=""){return this.request(`/api/admin/players/${encodeURIComponent(e)}/kick`,{method:"POST",body:JSON.stringify({reason:t})})}unlockPlayer(e){return this.request(`/api/admin/players/${encodeURIComponent(e)}/unlock`,{method:"POST",body:JSON.stringify({})})}updateCharacter(e,t){return this.request(`/api/admin/characters/${e}/update`,{method:"POST",body:JSON.stringify(t)})}getGeneralLogs(e={}){const t=new URLSearchParams;return e.source&&t.set("source",e.source),e.file&&t.set("file",e.file),e.q&&t.set("q",e.q),e.limit&&t.set("limit",String(e.limit)),this.request(`/api/admin/logs/general?${t.toString()}`)}getPlayerLogs(e){return this.request(`/api/admin/logs/player/${encodeURIComponent(e)}`)}controlServer(e){return this.request("/api/admin/server/control",{method:"POST",body:JSON.stringify({action:e})})}listAnnouncements(){return this.request("/api/admin/announcements")}createAnnouncement(e){return this.request("/api/admin/announcements",{method:"POST",body:JSON.stringify(e)})}deleteAnnouncement(e){return this.request(`/api/admin/announcements/${e}`,{method:"DELETE"})}getServerRates(){return this.request("/api/admin/rates")}updateServerRates(e){return this.request("/api/admin/rates",{method:"POST",body:JSON.stringify(e)})}sendLiveBroadcast(e){return this.request("/api/admin/debug/broadcast",{method:"POST",body:JSON.stringify({message:e})})}applyDebugCharPreset(e,t){return this.request("/api/admin/debug/char-preset",{method:"POST",body:JSON.stringify({charId:e,preset:t})})}searchGameItems(e,t=40){const s=new URLSearchParams({q:e,limit:String(t)});return this.request(`/api/admin/debug/items?${s.toString()}`)}}async function Va(a){if(!a)return[];const e=await fetch(`${a}/api/announcements`,{cache:"no-store"});if(!e.ok)return[];const t=await e.json();return Array.isArray(t.announcements)?t.announcements:[]}const _a=[{tag:"NOVIDADE",tagKind:"gold",dateLabel:"Beta Aberto · 2026",title:"Arquipélago DX9 agora jogável direto do navegador!",summary:"Lançamos o Portal Web e o Cliente Nativo C++ em WebAssembly + WebGL 2 para PC, Android e iOS. Entre com um toque usando Google ou Discord sem baixar instaladores.",highlights:["HUD móvel nativo com joystick 360°, arco de habilidades, poções e menus otimizados","Editor livre de HUD no PC e no celular (posição, tamanho até 220% e rotação horizontal/vertical)","Desempenho suave em 60 FPS com streaming de assets sob demanda"]},{tag:"CROSS-PLAY",tagKind:"teal",dateLabel:"Servidor Unificado",title:"Mesmo mundo entre Cliente PC DX9 e Web Mobile",summary:"Todos os jogadores compartilham exatamente o mesmo servidor oficial em tempo real. Personagens, níveis, equipamentos, chat, missões e combates são sincronizados.",highlights:["Encontre amigos do cliente Windows diretamente em Argent City, Shaitan e Icicle","Chat minimalista, padrão ou imersivo e controle moderno WASD no PC","Keepalive em segundo plano para manter sua sessão estável"]}];function ue(a){return String(a??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function za(a=""){const e=document.createElement("section");e.className="portal-section";const t=s=>{const o=e.querySelector('[data-ref="newsGrid"]');o&&(o.innerHTML=s.map(u=>`
        <article class="glass-panel news-card">
          <div class="news-meta">
            <span class="badge badge-${ue(u.tagKind||"gold")}">${ue(u.tag)}</span>
            <span class="muted">${ue(u.dateLabel||"")}</span>
          </div>
          <h3>${ue(u.title)}</h3>
          <p class="news-summary">${ue(u.summary)}</p>
          ${u.highlights?.length?`<ul class="news-list">${u.highlights.map(m=>`<li>${ue(m)}</li>`).join("")}</ul>`:""}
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
  `,t(_a),a&&Va(a).then(s=>{s.length>0&&t(s)}).catch(()=>{}),e}const ia={garner:"Argent City",magicsea:"Shaitan City",darkblue:"Icicle Castle",arquipelago:"Arquipélago",lonetower:"Lone Tower",darkswamp:"Dark Swamp"};function Z(a){return String(a??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function Wa(a){const e=document.createElement("section");e.className="portal-section play-hub-section";const t=a.user.characters||[],s=a.user.provider==="discord"?"Discord":"Google";let o=null;e.innerHTML=`
    <div class="play-hero glass-panel">
      <div class="play-hero-content">
        <div class="play-hero-badges">
          <span class="eyebrow-pill">WebAssembly + WebGL 2 Nativo</span>
          ${a.user.isAdmin?`<span class="badge badge-gold">${c("crown",13)} Administrador</span>`:""}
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
            ${c("play",16)} Entrar no Arquipélago (Jogar Agora)
          </button>
          ${a.user.isAdmin&&a.onOpenAdmin?`<button type="button" class="btn btn-admin" data-action="open-admin">${c("shieldCheck",15)} Painel Admin</button>`:""}
          <button type="button" class="btn btn-ghost" data-action="refresh">${c("refresh",14)} Status</button>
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
  `;const u=e.querySelector('[data-ref="chars-slot"]');function m(){o&&o.length>0?u.innerHTML=`
        <div class="play-chars-grid">
          ${o.map(h=>`
            <article class="glass-panel play-char-card">
              <div class="play-char-mini-top">
                <div class="play-char-mini-avatar">
                  <img data-head-icon="${h.race.id}" alt="${Z(h.name)}" />
                  <span class="play-char-mini-lv">Nv.${h.level}</span>
                </div>
                <div class="play-char-mini-id">
                  <div class="play-char-mini-name">
                    <h3>${Z(h.name)}</h3>
                    <span class="play-char-dot ${h.online?"on":"off"}" title="${h.online?"Online":"Offline"}"></span>
                  </div>
                  <div class="play-char-mini-sub">${Z(h.job)} · ${c("mapPin",12)} ${Z(ia[h.map]||h.mapLabel||h.map)}</div>
                </div>
              </div>

              <div class="play-char-mini-bars">
                <div class="play-mini-bar-row">
                  <span>HP</span>
                  <div class="play-mini-bar"><div class="play-mini-bar-fill hp" style="width:${h.stats.hpPct}%"></div></div>
                  <strong>${z(h.stats.hp)}/${z(h.stats.maxHp)}</strong>
                </div>
                <div class="play-mini-bar-row">
                  <span>SP</span>
                  <div class="play-mini-bar"><div class="play-mini-bar-fill sp" style="width:${h.stats.spPct}%"></div></div>
                  <strong>${z(h.stats.sp)}/${z(h.stats.maxSp)}</strong>
                </div>
              </div>

              <div class="play-char-mini-stats">
                <span><small>ATQ</small><strong>${h.stats.combat.minAtk}-${h.stats.combat.maxAtk}</strong></span>
                <span><small>DEF</small><strong>${h.stats.combat.def}</strong></span>
                <span><small>OURO</small><strong>${z(h.gold)}</strong></span>
              </div>

              <div class="play-char-mini-actions">
                <button type="button" class="btn btn-primary btn-sm" data-launch-char="${Z(h.name)}" ${a.status.online?"":"disabled"}>
                  ${c("play",13)} Jogar
                </button>
                <button type="button" class="btn btn-ghost btn-sm" data-inspect-char="${Z(h.name)}">
                  ${c("cube",13)} Ficha 3D
                </button>
              </div>
            </article>
          `).join("")}
        </div>
      `:t.length>0?u.innerHTML=`
        <div class="play-chars-grid">
          ${t.map(h=>`
            <article class="glass-panel play-char-card">
              <div class="play-char-head">
                <div>
                  <h3>${Z(h.name)}</h3>
                  <span class="badge badge-teal">${Z(h.job||"Newbie")} · Nv. ${h.level}</span>
                </div>
                <span class="play-char-gold">${c("coins",13)} ${z(Number(h.gold||0))}</span>
              </div>
              <div class="play-char-loc muted">
                ${c("mapPin",12)} ${Z(ia[h.map]||h.map)} (${Math.round(h.x/100)}, ${Math.round(h.y/100)})
              </div>
              <div class="play-char-mini-actions">
                <button type="button" class="btn btn-primary btn-sm" data-launch-char="${Z(h.name)}" ${a.status.online?"":"disabled"}>
                  ${c("play",13)} Jogar
                </button>
                <button type="button" class="btn btn-ghost btn-sm" data-inspect-char="${Z(h.name)}">
                  ${c("cube",13)} Ficha 3D
                </button>
              </div>
            </article>
          `).join("")}
        </div>
      `:u.innerHTML=`
        <div class="glass-panel play-empty-chars">
          <p class="muted">Nenhum personagem criado ainda nesta conta. Clique em <strong>Entrar no Arquipélago</strong> para criar seu primeiro pirata dentro do jogo!</p>
        </div>
      `,u.querySelectorAll("img[data-head-icon]").forEach(h=>{const d=Math.max(1,Math.min(4,Number(h.dataset.headIcon)||1));ve(a.config.apiBaseUrl,`texture/ui/HEAD/${d}.tga`).then(y=>{y&&(h.src=y)})}),u.querySelectorAll("[data-launch-char]").forEach(h=>{h.addEventListener("click",()=>{const d=h.getAttribute("data-launch-char")||void 0;a.onLaunchGame(d)})}),u.querySelectorAll("[data-inspect-char]").forEach(h=>{h.addEventListener("click",()=>{const d=h.getAttribute("data-inspect-char");d&&a.onInspectChar(d)})})}return m(),a.sessionToken&&a.config.apiBaseUrl&&new je(a.config.apiBaseUrl).listMyCharacters(a.sessionToken).then(d=>{Array.isArray(d.characters)&&d.characters.length>0&&(o=d.characters,m())}).catch(()=>{}),e.querySelector('[data-action="launch-main"]')?.addEventListener("click",()=>a.onLaunchGame()),e.querySelector('[data-action="open-admin"]')?.addEventListener("click",()=>a.onOpenAdmin?.()),e.querySelector('[data-action="refresh"]')?.addEventListener("click",a.onRefreshStatus),e}const oa=[{id:"jogar",label:"Jogar",icon:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><polygon points="6 3 20 12 6 21 6 3"/></svg>'},{id:"anuncios",label:"Anúncios",icon:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2"/><path d="M10 6h8"/><path d="M10 10h8"/><path d="M10 14h4"/></svg>'},{id:"loja",label:"Loja",icon:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>'},{id:"conta",label:"Conta",icon:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>'},{id:"admin",label:"Admin",adminOnly:!0,icon:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>'}];class Ja{constructor(e,t){j(this,"root");j(this,"mainSlot");j(this,"topNav");j(this,"bottomNav");j(this,"statusEl");j(this,"userBadgeEl");j(this,"callbacks");this.callbacks=t,this.root=document.createElement("div"),this.root.className="portal-shell",this.topNav=document.createElement("header"),this.topNav.className="portal-header",this.topNav.innerHTML=`
      <div class="portal-header-inner">
        <div class="brand-lockup">
          <img src="/arquipelago-dx9-web/icon.svg" alt="" width="30" height="30" />
          <div class="brand-text">
            <strong>${e.serverName}</strong>
            <span>Portal Web 3D</span>
          </div>
        </div>
        <nav class="desktop-nav" aria-label="Navegação principal">
          ${oa.map(s=>`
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
    `,this.statusEl=this.topNav.querySelector('[data-ref="status"]'),this.userBadgeEl=this.topNav.querySelector('[data-ref="userBadge"]'),this.userBadgeEl.addEventListener("click",()=>this.callbacks.onTabChange("conta")),this.mainSlot=document.createElement("main"),this.mainSlot.className="portal-main",this.bottomNav=document.createElement("nav"),this.bottomNav.className="mobile-bottom-nav",this.bottomNav.setAttribute("aria-label","Navegação móvel"),this.bottomNav.innerHTML=oa.map(s=>`
      <button type="button" class="mobile-nav-tab${s.adminOnly?" nav-tab-admin hidden":""}" data-tab="${s.id}"${s.adminOnly?' data-admin-only="1"':""}>
        ${s.icon}
        <span>${s.label}</span>
      </button>
    `).join(""),this.root.append(this.topNav,this.mainSlot,this.bottomNav),this.root.querySelectorAll("[data-tab]").forEach(s=>{s.addEventListener("click",()=>{const o=s.dataset.tab;o&&this.callbacks.onTabChange(o)})})}setActiveTab(e){this.root.querySelectorAll("[data-tab]").forEach(t=>{t.classList.toggle("active",t.dataset.tab===e)})}setImmersiveMode(e){document.body.classList.toggle("in-world",e),this.root.classList.toggle("immersive",e)}updateStatus(e){this.statusEl.classList.toggle("online",e.online),this.statusEl.classList.toggle("offline",!e.online);const t=e.online?`Online${e.latencyMs!==null?` · ${e.latencyMs}ms`:""}`:e.configured?"Offline":"Sem Gateway";this.statusEl.innerHTML=`<span class="status-dot"></span><span>${t}</span>`}updateUser(e){const t=!!e?.isAdmin;if(this.root.querySelectorAll('[data-admin-only="1"]').forEach(s=>{s.classList.toggle("hidden",!t)}),!e){this.userBadgeEl.textContent="Entrar",this.userBadgeEl.classList.remove("logged-in","is-admin");return}this.userBadgeEl.innerHTML=t?`<span class="admin-crown-pill">ADMIN</span><span>${e.displayName.slice(0,14)}</span>`:e.displayName.slice(0,16),this.userBadgeEl.classList.add("logged-in"),this.userBadgeEl.classList.toggle("is-admin",t)}setContent(e){this.mainSlot.innerHTML="",this.mainSlot.appendChild(e)}}const Za=[{name:"Velas do Corsário Dourado",category:"Visual de Navio",description:"Conjunto de velas bordadas com brasão dourado do Arquipélago para qualquer embarcação.",iconName:"ship",accent:"#E8B84B"},{name:"Casco Ébano Real",category:"Visual de Navio",description:"Acabamento em madeira escura com detalhes turquesa fosforescentes sob a luz do mar.",iconName:"anchor",accent:"#2DD4BF"},{name:"Traje do Almirante",category:"Aparência",description:"Casaco náutico cerimonial e tricórnio clássico — puramente estético.",iconName:"compass",accent:"#38BDF8"},{name:"Bandeira Pioneiro Beta",category:"Emblema",description:"Flâmula comemorativa exclusiva para navegadores da temporada inaugural.",iconName:"flag",accent:"#F59E0B"}];function Ka(){const a=document.createElement("section");return a.className="portal-section",a.innerHTML=`
    <div class="store-hero glass-panel">
      <div>
        <span class="badge badge-gold">Em breve — Temporada 1</span>
        <h2>Loja Naval de Cosméticos</h2>
        <p class="muted">
          Personalize seu navio e sua tripulação com velas, cascos e trajes exclusivos.
          Todos os itens serão <strong>100% cosméticos</strong> — nenhuma vantagem competitiva.
        </p>
      </div>
      <div class="store-hero-badge">${c("ship",18)} T1</div>
    </div>

    <div class="store-grid">
      ${Za.map(e=>`
        <article class="glass-panel store-card">
          <div class="store-icon" style="--item-accent:${e.accent}">${c(e.iconName,26)}</div>
          <span class="store-cat">${e.category}</span>
          <h3>${e.name}</h3>
          <p class="muted">${e.description}</p>
          <button type="button" class="btn btn-ghost btn-block" disabled>
            Disponível na Temporada 1
          </button>
        </article>
      `).join("")}
    </div>
  `,a}const xe="arquipelago_session_token",Be="arquipelago_session_user",ra="https://accounts.google.com/gsi/client";let ke=null;function Re(a,e,t){const s=a.user&&typeof a.user=="object"?a.user:a,u=String(s.provider??a.provider??t??"google").toLowerCase()==="discord"?"discord":"google",m=String(s.displayName??s.name??s.username??s.global_name??a.displayName??a.name??"Navegador"),h=String(s.gameAccount??s.accountName??s.game_account??s.actName??a.gameAccount??a.accountName??m),d=typeof s.avatarUrl=="string"?s.avatarUrl:typeof s.avatar=="string"?s.avatar:typeof s.picture=="string"?s.picture:void 0,y=typeof s.email=="string"?s.email:void 0,S=String(a.sessionToken??a.token??s.sessionToken??e),x=String(s.id??s.sub??a.id??h),q=Number(s.gmLevel??a.gmLevel??0)||0,M=String(s.role??a.role??(q>=99?"admin":"user")).toLowerCase(),D=!!(s.isAdmin??a.isAdmin)||M==="admin"||q>=99,B=D?"admin":M==="mod"?"mod":"user",U=a.account&&typeof a.account=="object"?a.account:{},L=Array.isArray(U.characters)?U.characters:Array.isArray(s.characters)?s.characters:void 0;return{id:x,provider:u,displayName:m,avatarUrl:d,email:y,gameAccount:h,sessionToken:S,role:B,isAdmin:D,gmLevel:q,imp:typeof U.imp=="number"?U.imp:void 0,credit:typeof U.credit=="number"?U.credit:void 0,characters:L}}class Xa{constructor(e){j(this,"config");j(this,"user",null);j(this,"listeners",new Set);this.config=e}get currentUser(){return this.user}get sessionToken(){return this.user?.sessionToken??localStorage.getItem(xe)}subscribe(e){return this.listeners.add(e),()=>this.listeners.delete(e)}setUser(e){this.user=e,e?(localStorage.setItem(xe,e.sessionToken),localStorage.setItem(Be,JSON.stringify(e))):(localStorage.removeItem(xe),localStorage.removeItem(Be));for(const t of this.listeners)t(e)}async initialize(){const e=this.consumeDiscordHashToken();if(e)try{return{user:await this.loginWithDiscordToken(e)}}catch(s){return{user:null,error:s instanceof Error?s.message:"Falha ao autenticar com Discord."}}const t=localStorage.getItem(xe);if(!t)return{user:null};if(!this.config.apiBaseUrl){const s=this.readCachedUser();return s?(this.user=s,{user:s}):{user:null}}try{const s=await fetch(`${this.config.apiBaseUrl}/api/me`,{method:"GET",headers:{Authorization:`Bearer ${t}`}});if(!s.ok){const m=await s.json().catch(()=>({}));return(s.status===401||s.status===403)&&this.setUser(null),{user:null,error:s.status===403&&m.error?String(m.error):void 0}}const o=await s.json(),u=Re(o,t);return this.setUser(u),{user:u}}catch{const s=this.readCachedUser();return s?(this.user=s,{user:s}):{user:null}}}readCachedUser(){try{const e=localStorage.getItem(Be);return e?JSON.parse(e):null}catch{return null}}consumeDiscordHashToken(){const e=window.location.hash;if(!e||!e.includes("access_token="))return null;const s=new URLSearchParams(e.slice(1)).get("access_token");if(s){const o=`${window.location.pathname}${window.location.search}`;window.history.replaceState(null,"",o)}return s}getCleanRedirectUri(){const e="/arquipelago-dx9-web/";return`${window.location.origin}${e.endsWith("/")?e:`${e}/`}`}startDiscordLogin(){try{sessionStorage.setItem("arquipelago_post_login_path",window.location.pathname+window.location.search)}catch{}const e=encodeURIComponent(this.getCleanRedirectUri()),t=`https://discord.com/oauth2/authorize?client_id=${encodeURIComponent(this.config.discordClientId)}&response_type=token&redirect_uri=${e}&scope=identify`;window.location.assign(t)}async loginWithDiscordToken(e){this.assertApiConfigured();const t=await fetch(`${this.config.apiBaseUrl}/api/auth/discord`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({accessToken:e})}),s=await t.json().catch(()=>({}));if(!t.ok)throw new Error(String(s.error??s.message??`Erro Discord (${t.status})`));const o=Re(s,"","discord");if(!o.sessionToken)throw new Error("Servidor não retornou token de sessão.");return this.setUser(o),o}async loginWithGoogleIdToken(e){this.assertApiConfigured();const t=await fetch(`${this.config.apiBaseUrl}/api/auth/google`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({idToken:e})}),s=await t.json().catch(()=>({}));if(!t.ok)throw new Error(String(s.error??s.message??`Erro Google (${t.status})`));const o=Re(s,"","google");if(!o.sessionToken)throw new Error("Servidor não retornou token de sessão.");return this.setUser(o),o}loadGoogleScript(){return window.google?.accounts?.id?Promise.resolve():ke||(ke=new Promise((e,t)=>{const s=document.querySelector(`script[src="${ra}"]`);if(s){s.addEventListener("load",()=>e(),{once:!0}),s.addEventListener("error",()=>t(new Error("Falha ao carregar Google Sign-In.")),{once:!0});return}const o=document.createElement("script");o.src=ra,o.async=!0,o.defer=!0,o.onload=()=>e(),o.onerror=()=>t(new Error("Falha ao carregar Google Sign-In.")),document.head.appendChild(o)}),ke)}async mountGoogleButton(e,t,s){try{await this.loadGoogleScript();const o=window.google?.accounts?.id;return o?(o.initialize({client_id:this.config.googleClientId,ux_mode:"popup",callback:async u=>{if(!u.credential){s("Credencial do Google não recebida.");return}try{const m=await this.loginWithGoogleIdToken(u.credential);t(m)}catch(m){s(m instanceof Error?m.message:"Falha na autenticação Google.")}}}),e.innerHTML="",o.renderButton(e,{theme:"filled_black",size:"large",text:"signin_with",shape:"rectangular",width:Math.min(340,Math.max(240,e.clientWidth||300)),locale:"pt-BR"}),!0):!1}catch{return!1}}triggerGooglePrompt(){window.google?.accounts?.id?.prompt()}logout(){this.setUser(null)}async checkServerStatus(){if(!this.config.apiBaseUrl)return{online:!1,configured:!1,latencyMs:null,detail:"Gateway aguardando configuração (config.json ou ?api=)"};const e=performance.now();try{const t=await fetch(`${this.config.apiBaseUrl}/api/health`,{method:"GET",cache:"no-store"}),s=Math.round(performance.now()-e);if(!t.ok)return{online:!1,configured:!0,latencyMs:s,detail:`Servidor respondeu HTTP ${t.status}`};const o=await t.json().catch(()=>({})),u=String(o.status??"ok").toLowerCase(),m=u==="ok"||u==="online"||o.ok===!0;return{online:m,configured:!0,latencyMs:s,detail:m?"Online — Cross-Play Ativo":"Servidor em manutenção",playersOnline:typeof o.playersOnline=="number"?o.playersOnline:void 0}}catch{return{online:!1,configured:!0,latencyMs:null,detail:"Servidor temporariamente inacessível"}}}assertApiConfigured(){if(!this.config.apiBaseUrl)throw new Error("O servidor gateway ainda não está configurado neste portal. Configure public/config.json ou use ?api=URL.")}}const pe="/arquipelago-dx9-web/".replace(/\/+$/,""),Qa={overview:"",players:"jogadores",debug:"debug",logs:"logs",server:"servidor",announcements:"anuncios"},Ya={"":"overview",jogadores:"players",players:"players",debug:"debug",rates:"debug",logs:"logs",servidor:"server",server:"server",anuncios:"announcements",announcements:"announcements"};function Ge(a,e){let t=a;pe&&t.startsWith(pe)&&(t=t.slice(pe.length));const s=t.replace(/^\/+|\/+$/g,"").split("/").filter(Boolean),o=(s[0]||"").toLowerCase();if(o==="personagens"||o==="personagem"||o==="characters"||o==="armory"){const m=s[1]?decodeURIComponent(s[1]):null;return m?{tab:"char_share",adminSub:"overview",charName:m}:{tab:"conta",adminSub:"overview",charName:null}}if(o==="anuncios"||o==="news")return{tab:"anuncios",adminSub:"overview",charName:null};if(o==="loja"||o==="store")return{tab:"loja",adminSub:"overview",charName:null};if(o==="conta"||o==="account"){const m=(s[1]||"").toLowerCase();return{tab:"conta",adminSub:"overview",charName:(m==="personagem"||m==="personagens")&&s[2]?decodeURIComponent(s[2]):null}}if(o==="admin")return{tab:"admin",adminSub:Ya[(s[1]||"").toLowerCase()]||"overview",charName:null};const u=new URLSearchParams(e).get("tab");return u==="personagens"?{tab:"conta",adminSub:"overview",charName:null}:u&&["jogar","anuncios","loja","conta","admin"].includes(u)?{tab:u,adminSub:"overview",charName:null}:{tab:"jogar",adminSub:"overview",charName:null}}function he(a,e="overview",t){const s=pe||"",o=window.location.search;if(a==="jogar")return`${s}/${o}`;if(a==="char_share")return t?`${s}/personagens/${encodeURIComponent(t)}${o}`:`${s}/conta${o}`;if(a==="conta")return t?`${s}/conta/personagem/${encodeURIComponent(t)}${o}`:`${s}/conta${o}`;if(a==="admin"){const u=Qa[e];return u?`${s}/admin/${u}${o}`:`${s}/admin${o}`}return`${s}/${a}${o}`}class et{constructor(){j(this,"config");j(this,"auth");j(this,"adminApi");j(this,"shell");j(this,"activeTab","jogar");j(this,"activeAdminSub","overview");j(this,"activeCharName",null);j(this,"activeDispose",null);j(this,"user",null);j(this,"status",{online:!1,configured:!1,latencyMs:null,detail:"Verificando servidor..."});j(this,"authError")}async start(){const e=document.getElementById("app");if(!e)return;const t=Ge(window.location.pathname,window.location.search);this.activeTab=t.tab,this.activeAdminSub=t.adminSub,this.activeCharName=t.charName||null,this.config=await Ca(),this.auth=new Xa(this.config),this.adminApi=new Fa(this.config.apiBaseUrl,()=>this.auth.sessionToken),this.shell=new Ja(this.config,{onTabChange:m=>{this.navigateTo(m,"overview",!0,null)}}),e.appendChild(this.shell.root),this.shell.setActiveTab(this.activeTab==="char_share"?"conta":this.activeTab),window.addEventListener("popstate",()=>{const m=Ge(window.location.pathname,window.location.search);this.navigateTo(m.tab,m.adminSub,!1,m.charName||null)});const s=window.location.hash.includes("access_token="),[o,u]=await Promise.all([this.auth.checkServerStatus(),this.auth.initialize()]);if(this.status=o,this.shell.updateStatus(this.status),this.user=u.user,this.authError=u.error,this.shell.updateUser(this.user),this.user&&s)try{const m=sessionStorage.getItem("arquipelago_post_login_path");if(m){if(sessionStorage.removeItem("arquipelago_post_login_path"),m.includes("/play")){window.location.replace(m);return}const h=new URL(m,window.location.origin),d=Ge(h.pathname,h.search);(d.tab!=="admin"||this.user.isAdmin)&&(this.activeTab=d.tab,this.activeAdminSub=d.adminSub,this.activeCharName=d.charName||null,window.history.replaceState(null,"",he(this.activeTab,this.activeAdminSub,this.activeCharName)))}}catch{}this.activeTab==="admin"&&!this.user?.isAdmin&&(this.activeTab="jogar",this.activeAdminSub="overview",window.history.replaceState(null,"",he("jogar"))),this.shell.setActiveTab(this.activeTab==="char_share"?"conta":this.activeTab),this.renderActiveTab(),window.setInterval(()=>{this.refreshServerStatus()},3e4)}buildShareUrl(e){const t=pe||"";return`${window.location.origin}${t}/personagens/${encodeURIComponent(e)}`}navigateTo(e,t="overview",s=!0,o=null){if(e==="admin"&&!this.user?.isAdmin&&(e="jogar",t="overview"),this.activeTab=e,this.activeAdminSub=t,this.activeCharName=e==="conta"||e==="char_share"?o:null,this.shell.setActiveTab(e==="char_share"?"conta":e),s){const u=he(e,t,this.activeCharName);window.location.pathname+window.location.search!==u&&window.history.pushState(null,"",u)}this.renderActiveTab()}async refreshServerStatus(){this.status=await this.auth.checkServerStatus(),this.shell.updateStatus(this.status),(this.activeTab==="jogar"||this.activeTab==="conta"&&!this.activeCharName)&&this.renderActiveTab()}async handleAuthenticated(e){this.user=e,this.authError=void 0,this.shell.updateUser(e);const t=await this.auth.initialize();t.user&&(this.user=t.user,this.shell.updateUser(t.user));try{const o=sessionStorage.getItem("arquipelago_post_login_path");if(o&&(sessionStorage.removeItem("arquipelago_post_login_path"),o.includes("/play"))){window.location.assign(o);return}}catch{}const s=this.activeTab==="admin"&&this.user?.isAdmin?"admin":this.activeTab==="conta"?"conta":"jogar";this.navigateTo(s,this.activeAdminSub,!0,this.activeCharName)}launchWasmGame(e){if(!this.user){this.navigateTo("jogar","overview",!0);return}const t=new URLSearchParams;t.set("autostart","1");const s=new URLSearchParams(window.location.search).get("api");s&&t.set("gateway",s),e&&t.set("char",e);const o=pe||"",u=t.toString();window.location.assign(`${o}/play/${u?`?${u}`:""}`)}handleLogout(){this.auth.logout(),this.user=null,this.shell.updateUser(null),this.navigateTo("jogar","overview",!0)}mountContent(e,t){this.activeDispose?.(),this.activeDispose=t||null,this.shell.setContent(e)}renderActiveTab(){switch(this.activeTab){case"jogar":this.user?this.mountContent(Wa({user:this.user,config:this.config,status:this.status,sessionToken:this.auth.sessionToken,onLaunchGame:e=>this.launchWasmGame(e),onInspectChar:e=>this.navigateTo("conta","overview",!0,e),onOpenAdmin:this.user.isAdmin?()=>this.navigateTo("admin","overview",!0):void 0,onRefreshStatus:()=>void this.refreshServerStatus()})):this.mountContent(ua({auth:this.auth,config:this.config,status:this.status,initialError:this.authError,onAuthenticated:e=>void this.handleAuthenticated(e)}));break;case"char_share":{const e=this.activeCharName;if(!e){this.navigateTo("conta","overview",!0,null);return}const t=Ga({apiBaseUrl:this.config.apiBaseUrl,charName:e,isLoggedIn:!!this.user,buildShareUrl:s=>this.buildShareUrl(s),onBack:()=>this.navigateTo(this.user?"conta":"jogar","overview",!0,null)});this.mountContent(t.element,t.dispose);break}case"anuncios":this.mountContent(za(this.config.apiBaseUrl));break;case"loja":this.mountContent(Ka());break;case"conta":{const e=Oa({auth:this.auth,config:this.config,user:this.user,status:this.status,characterCount:this.user?.characters?.length??0,pingMs:this.status.latencyMs??0,initialCharName:this.activeCharName,buildShareUrl:t=>this.buildShareUrl(t),onSelectChar:t=>{this.activeCharName=t;const s=he("conta","overview",t);window.location.pathname+window.location.search!==s&&window.history.pushState(null,"",s)},onAuthenticated:t=>void this.handleAuthenticated(t),onGoPlay:()=>this.navigateTo("jogar","overview",!0),onLaunchGame:t=>this.launchWasmGame(t),onOpenAdmin:this.user?.isAdmin?()=>this.navigateTo("admin","overview",!0):void 0,onLogout:()=>this.handleLogout(),onRefreshStatus:()=>void this.refreshServerStatus()});this.mountContent(e.element,e.dispose);break}case"admin":if(!this.user||!this.user.isAdmin){this.navigateTo("jogar","overview",!0);return}this.mountContent(Ha({api:this.adminApi,apiBaseUrl:this.config.apiBaseUrl,user:this.user,initialSubTab:this.activeAdminSub,onSubTabChange:e=>{this.activeAdminSub=e;const t=he("admin",e);window.location.pathname+window.location.search!==t&&window.history.pushState(null,"",t)}}));break}}}const at=new et;at.start();
