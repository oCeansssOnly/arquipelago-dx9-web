var ha=Object.defineProperty;var ga=(a,e,t)=>e in a?ha(a,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):a[e]=t;var j=(a,e,t)=>ga(a,typeof e!="symbol"?e+"":e,t);import{W as va,S as la,A as ba,a as ya,P as fa,H as $a,D as Ne,G as qe,C as wa,M as Ie,b as we,T as Sa,B as xa,V as Ze,c as ka,d as Aa,e as Se,f as Ea,g as ca,h as La,R as Xe}from"./three-CtW0Yggx.js";(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))s(r);new MutationObserver(r=>{for(const p of r)if(p.type==="childList")for(const m of p.addedNodes)m.tagName==="LINK"&&m.rel==="modulepreload"&&s(m)}).observe(document,{childList:!0,subtree:!0});function t(r){const p={};return r.integrity&&(p.integrity=r.integrity),r.referrerPolicy&&(p.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?p.credentials="include":r.crossOrigin==="anonymous"?p.credentials="omit":p.credentials="same-origin",p}function s(r){if(r.ep)return;r.ep=!0;const p=t(r);fetch(r.href,p)}})();const Ue="arquipelago_api_override",De="arquipelago_ws_override",me={apiBaseUrl:"",wsUrl:"",googleClientId:"301774544276-7ncpcotidvuuh5qods5ofb2099918tpo.apps.googleusercontent.com",discordClientId:"1576391849801818202",serverName:"Arquipélago DX9"};function ge(a){return a.trim().replace(/\/+$/,"")}function Ca(a){const e=ge(a);return e?e.startsWith("https://")?`wss://${e.slice(8)}/ws`:e.startsWith("http://")?`ws://${e.slice(7)}/ws`:e.startsWith("ws://")||e.startsWith("wss://")?e:`wss://${e}/ws`:""}async function Ma(){let a={};try{const w=await fetch("/arquipelago-dx9-web/config.json",{cache:"no-store"});w.ok&&(a=await w.json())}catch{}const e=new URLSearchParams(window.location.search),t=e.get("api")??e.get("gateway"),s=e.get("ws");if(t!==null){const f=ge(t);f?sessionStorage.setItem(Ue,f):sessionStorage.removeItem(Ue)}if(s!==null){const f=ge(s);f?sessionStorage.setItem(De,f):sessionStorage.removeItem(De)}const r=sessionStorage.getItem(Ue),p=sessionStorage.getItem(De),m=ge(t??r??a.apiBaseUrl??a.gatewayUrl??me.apiBaseUrl),d=ge(s??p??a.wsUrl??me.wsUrl)||Ca(m);return{apiBaseUrl:m,wsUrl:d,googleClientId:a.googleClientId||me.googleClientId,discordClientId:a.discordClientId||me.discordClientId,serverName:a.serverName||me.serverName}}class He{constructor(e){j(this,"base");this.base=e.replace(/\/+$/,"")}async listMyCharacters(e){const t=await fetch(`${this.base}/api/me/characters`,{headers:{Authorization:`Bearer ${e}`},cache:"no-store"}),s=await t.json().catch(()=>({}));if(!t.ok)throw new Error(s.error||`Erro HTTP ${t.status}`);return s}async getCharacter(e){const t=await fetch(`${this.base}/api/characters/${encodeURIComponent(e)}`,{cache:"no-store"}),s=await t.json().catch(()=>({}));if(!t.ok)throw new Error(s.error||`Personagem não encontrado (${t.status})`);return s.character}}const Qe={swords:'<polyline points="14.5 17.5 3 6 3 3 6 3 17.5 14.5"/><line x1="13" y1="19" x2="19" y2="13"/><line x1="16" y1="16" x2="20" y2="20"/><line x1="19" y1="21" x2="21" y2="19"/><polyline points="14.5 6.5 18 3 21 3 21 6 17.5 9.5"/><line x1="5" y1="14" x2="9" y2="18"/><line x1="7" y1="17" x2="4" y2="20"/><line x1="3" y1="19" x2="5" y2="21"/>',shield:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',shieldCheck:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',crown:'<path d="m2 4 3 12h14l3-12-6 7-4-7-4 7-6-7zm3 16h14"/>',heart:'<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',heartPulse:'<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/><path d="M3.22 12H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27"/>',droplet:'<path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/>',sparkles:'<path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/>',zap:'<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',flame:'<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',target:'<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',wind:'<path d="M17.7 7.7a2.5 2.5 0 1 1 1.8 4.3H2"/><path d="M9.6 4.6A2 2 0 1 1 11 8H2"/><path d="M12.6 19.4A2 2 0 1 0 14 16H2"/>',footprints:'<path d="M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0Z"/><path d="M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z"/>',hexagon:'<path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>',clover:'<path d="M16.17 7.83 2 22"/><path d="M4.02 12a2.827 2.827 0 1 1 3.81-4.17A2.827 2.827 0 1 1 12 4.02a2.827 2.827 0 1 1 4.17 3.81A2.827 2.827 0 1 1 19.98 12a2.827 2.827 0 1 1-3.81 4.17A2.827 2.827 0 1 1 12 19.98a2.827 2.827 0 0 1-4.17-3.81A1 1 0 1 1 4 12"/>',coins:'<circle cx="8" cy="8" r="6"/><path d="M18.09 10.37A6 6 0 1 1 10.34 18"/><path d="M7 6h1v4"/><path d="m16.71 13.88.7.71-2.82 2.82"/>',trophy:'<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/>',anchor:'<circle cx="12" cy="5" r="3"/><line x1="12" y1="22" x2="12" y2="8"/><path d="M5 12H2a10 10 0 0 0 20 0h-3"/>',ship:'<path d="M2 21c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1 .6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M19.38 20A11.6 11.6 0 0 0 21 14l-9-4-9 4c0 2.9.94 5.34 2.81 7.76"/><path d="M19 13V7a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v6"/><path d="M12 10v4"/><path d="M12 2v3"/>',leaf:'<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>',home:'<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',hash:'<line x1="4" y1="9" x2="20" y2="9"/><line x1="4" y1="15" x2="20" y2="15"/><line x1="10" y1="3" x2="8" y2="21"/><line x1="16" y1="3" x2="14" y2="21"/>',mapPin:'<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',compass:'<circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>',flag:'<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/>',clock:'<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',lock:'<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',unlock:'<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/>',link:'<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',play:'<polygon points="6 3 20 12 6 21 6 3"/>',refresh:'<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',rotateCcw:'<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',arrowLeft:'<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',arrowRight:'<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',barChart:'<line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>',users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',user:'<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',scroll:'<path d="M8 21h12a2 2 0 0 0 2-2v-2H10v2a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v3h4"/><path d="M19 17V5a2 2 0 0 0-2-2H4"/>',server:'<rect width="20" height="8" x="2" y="2" rx="2" ry="2"/><rect width="20" height="8" x="2" y="14" rx="2" ry="2"/><line x1="6" y1="6" x2="6.01" y2="6"/><line x1="6" y1="18" x2="6.01" y2="18"/>',megaphone:'<path d="m3 11 18-5v12L3 14v-3z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/>',alert:'<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>',search:'<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>',ban:'<circle cx="12" cy="12" r="10"/><line x1="4.93" y1="4.93" x2="19.07" y2="19.07"/>',check:'<polyline points="20 6 9 17 4 12"/>',x:'<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',scale:'<path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="M7 21h10"/><path d="M12 3v18"/><path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"/>',fileText:'<path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>',globe:'<circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',key:'<circle cx="7.5" cy="15.5" r="5.5"/><path d="m21 2-9.6 9.6"/><path d="m15.5 7.5 3 3L22 7l-3-3"/>',download:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>',settings:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.604.852.997 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',plus:'<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>',trash:'<polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',save:'<path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/>',flask:'<path d="M10 2v7.31"/><path d="M14 9.3V2"/><path d="M8.5 2h7"/><path d="M14 9.3a6.5 6.5 0 1 1-4 0"/>',castle:'<path d="M22 20v-9H2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2Z"/><path d="M18 11V4H6v7"/><path d="M15 22v-4a3 3 0 0 0-6 0v4"/><path d="M22 11V9"/><path d="M2 11V9"/><path d="M6 4V2"/><path d="M18 4V2"/><path d="M10 4V2"/><path d="M14 4V2"/>',newspaper:'<path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2"/><path d="M10 6h8"/><path d="M10 10h8"/><path d="M10 14h4"/>',copy:'<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',box:'<path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/>',backpack:'<path d="M4 10a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2Z"/><path d="M9 6V4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"/><path d="M8 21v-5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v5"/><path d="M8 10h8"/>',waves:'<path d="M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/>',star:'<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',dot:'<circle cx="12" cy="12" r="5" fill="currentColor" stroke="none"/>',cube:'<path d="M12 2 2 7l10 5 10-5-10-5Z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/>'};function o(a,e=15,t=""){const s=Qe[a]||Qe.sparkles;return`<svg class="${t?`ui-ico ${t}`:"ui-ico"}" width="${e}" height="${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${s}</svg>`}const Ye=new Map;function Pa(a){const e=new Uint8Array(a);if(e.length<18)return null;const t=e[0],s=e[1],r=e[2],p=e[12]|e[13]<<8,m=e[14]|e[15]<<8,h=e[16],d=e[17];if(!p||!m||p>1024||m>1024||s!==0||r!==2&&r!==10)return null;const f=h>>3;if(f!==3&&f!==4&&f!==2)return null;const w=p*m,k=new Uint8ClampedArray(w*4);let U=18+t;const q=(d&32)!==0,B=(T,A)=>{const C=T%p,M=Math.floor(T/p),c=((q?M:m-1-M)*p+C)*4;if(f===4)k[c]=e[A+2],k[c+1]=e[A+1],k[c+2]=e[A],k[c+3]=e[A+3];else if(f===3)k[c]=e[A+2],k[c+1]=e[A+1],k[c+2]=e[A],k[c+3]=255;else{const S=e[A]|e[A+1]<<8;k[c]=(S>>10&31)<<3,k[c+1]=(S>>5&31)<<3,k[c+2]=(S&31)<<3,k[c+3]=255}};if(r===2)for(let T=0;T<w&&U+f<=e.length;T++)B(T,U),U+=f;else{let T=0;for(;T<w&&U<e.length;){const A=e[U++],C=(A&127)+1;if(A&128){const M=U;if(U+=f,M+f>e.length)break;for(let I=0;I<C&&T<w;I++,T++)B(T,M)}else for(let M=0;M<C&&T<w&&!(U+f>e.length);M++,T++)B(T,U),U+=f}}const D=document.createElement("canvas");D.width=p,D.height=m;const R=D.getContext("2d");return R?(R.putImageData(new ImageData(k,p,m),0,0),D.toDataURL("image/png")):null}function ve(a,e){const t=a.replace(/\/+$/,""),s=e.replace(/^\/+/,""),r=`${t}/assets/${s}`;let p=Ye.get(r);return p||(p=fetch(r).then(m=>m.ok?m.arrayBuffer():null).then(m=>m?Pa(m):null).catch(()=>null),Ye.set(r,p)),p}function Ta(a,e){const t=a.replace(/\/+$/,""),s=String(e||"").replace(/\.(png|tga)$/i,"").trim();return s?`${t}/assets/texture/icon/${encodeURIComponent(s)}.png`:""}function da(a,e,t){const s=String(t||"").replace(/\.(png|tga)$/i,"").trim();if(!s){a.style.display="none";return}a.src=Ta(e,s),a.addEventListener("error",()=>{ve(e,`texture/icon/${s}.tga`).then(r=>{r?a.src=r:a.style.display="none"})},{once:!0})}function pa(a){const e=document.createElement("section");e.className="portal-center-stage";const t=document.createElement("div");t.className="auth-card glass-panel",t.innerHTML=`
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
  `;const s=t.querySelector('[data-ref="errorBox"]'),r=d=>{s.textContent=d,s.classList.remove("hidden")};a.initialError&&r(a.initialError);const p=t.querySelector('[data-ref="googleSlot"]'),m=t.querySelector('[data-ref="googleFallback"]'),h=t.querySelector('[data-ref="discordBtn"]');return m.addEventListener("click",()=>{a.auth.triggerGooglePrompt()}),a.auth.mountGoogleButton(p,d=>a.onAuthenticated(d),d=>r(d)).then(d=>{d||m.addEventListener("click",()=>{r("Não foi possível carregar o Google Sign-In. Verifique sua conexão e tente novamente.")})}),h.addEventListener("click",()=>{if(!a.config.apiBaseUrl){r("Gateway do servidor não configurado. Defina apiBaseUrl em public/config.json ou passe ?api=https://seu-servidor na URL.");return}a.auth.startDiscordLogin()}),e.appendChild(t),e}const ea=new Map,aa=new Map;function ta(a,e,t){let s=e;const r=Math.min(a.length,e+t);for(;s<r&&a[s]!==0;)s++;let p="";for(let m=e;m<s;m++)p+=String.fromCharCode(a[m]);return p.trim()}function Na(a){if(a.byteLength<120)return null;const e=new DataView(a),t=new Uint8Array(a),s=e.getUint32(0,!0),r=e.getUint32(104,!0),p=e.getUint32(108,!0),m=e.getUint32(112,!0);if(p===0||120+r+p>a.byteLength)return null;const h=[];if(r>4){let $=120,ee=s;s===0&&(ee=e.getUint32($,!0),$+=4);const X=e.getUint32($,!0);$+=4;const se=X>0?Math.floor((120+r-$)/X):0;for(let Q=0;Q<X;Q++){const Y=$+Q*se;if(Y+172>120+r)break;const ne=ee===0?1:e.getFloat32(Y,!0),ie=ee===0?0:e.getUint32(Y+4,!0);let oe="",K=0,ce=[0,0,0,0];if(se>=1004&&ee>=4096){const ae=Y+4+4+68+96;K=e.getUint32(ae+36,!0),ce=[t[ae+40],t[ae+41],t[ae+42],t[ae+43]],oe=ta(t,ae+44,64)}else{const re=ta(t,Y,se).match(/[A-Za-z0-9_\\/-]+\.(bmp|tga|dds|png)/i);re&&(oe=re[0])}h.push({opacity:Number.isFinite(ne)?ne:1,transpType:ie,texFile:oe,colorkeyType:K,colorkey:ce})}}let d=120+r,f=s;s===0&&(f=e.getUint32(d,!0),d+=4);const w=e.getUint32(d,!0),k=e.getUint32(d+8,!0),U=e.getUint32(d+12,!0),q=e.getUint32(d+16,!0),B=e.getUint32(d+20,!0),D=f>=4100,R=D?e.getUint32(d+28,!0):0;d+=D?128:120,D&&R>0&&(d+=R*8);let T=[];if(!D&&q>0)for(let $=0;$<q;$++)T.push({primitiveNum:e.getUint32(d,!0),startIndex:e.getUint32(d+4,!0),vertexNum:e.getUint32(d+8,!0),minIndex:e.getUint32(d+12,!0)}),d+=16;if(k<=0||d+k*12>a.byteLength)return null;const A=new Float32Array(k*3);for(let $=0;$<k*3;$++)A[$]=e.getFloat32(d,!0),d+=4;let C=null;if(w&16){C=new Float32Array(k*3);for(let $=0;$<k*3;$++)C[$]=e.getFloat32(d,!0),d+=4}let M=null;const I=(w&3840)>>8;if(I>=1){M=new Float32Array(k*2);for(let $=0;$<k*2;$++)M[$]=e.getFloat32(d,!0),d+=4;I>1&&(d+=(I-1)*k*8)}w&64&&(d+=k*4);let c=null,S=null,y=null;if(B>0){c=new Uint8Array(k*4),S=new Float32Array(k*4);for(let $=0;$<k;$++)c[$*4]=t[d],c[$*4+1]=t[d+1],c[$*4+2]=t[d+2],c[$*4+3]=t[d+3],d+=4,S[$*4]=e.getFloat32(d,!0),S[$*4+1]=e.getFloat32(d+4,!0),S[$*4+2]=e.getFloat32(d+8,!0),S[$*4+3]=e.getFloat32(d+12,!0),d+=16;y=new Uint32Array(B);for(let $=0;$<B;$++)y[$]=D?e.getUint32(d,!0):t[d],d+=D?4:1}const _=new Uint32Array(U);for(let $=0;$<U;$++)_[$]=e.getUint32(d,!0),d+=4;if(D&&q>0)for(let $=0;$<q&&!(d+16>120+r+p);$++)T.push({primitiveNum:e.getUint32(d,!0),startIndex:e.getUint32(d+4,!0),vertexNum:e.getUint32(d+8,!0),minIndex:e.getUint32(d+12,!0)}),d+=16;let O=null;if(m>=8){let $=120+r+p;s===0&&($+=4);const ee=e.getUint32($,!0);if($+=4,ee&1){const X=e.getUint32($,!0);$+=4;const se=s>=4097?140:68;for(let Q=0;Q<X&&$+se<=a.byteLength;Q++){const Y=e.getUint32($,!0);if(Y===0||O===null){const ne=new Float32Array(16);for(let ie=0;ie<16;ie++)ne[ie]=e.getFloat32($+4+ie*4,!0);if(O=ne,Y===0)break}$+=se}}}return{materials:h,vertexNum:k,positions:A,normals:C,uvs:M,blendIdx:c,blendWeights:S,boneMap:y,indices:_,subsets:T,dummy0Mat:O}}function sa(a,e){const t=`${a}::${e}`,s=aa.get(t);if(s)return s;const r=(async()=>{try{const p=a.replace(/\/+$/,""),m=await fetch(`${p}/assets/${e}`);if(!m.ok)return null;const h=await m.arrayBuffer();return Na(h)}catch{return null}})();return aa.set(t,r),r}function qa(a,e){const t=`${a}::${e}`,s=ea.get(t);if(s)return s;const r=(async()=>{try{const p=a.replace(/\/+$/,""),m=await fetch(`${p}/api/armory/pose/${e}`);if(!m.ok)return null;const h=await m.json();return h?.ok&&Array.isArray(h.frames)&&h.frames.length>0?h:null}catch{return null}})();return ea.set(t,r),r}async function Ia(a,e,t,s,r){if(!t)return null;const p=t.replace(/\\/g,"/").split("/").pop()||t,m=a.replace(/\/+$/,""),h=`texture/${e}/${p}`;let d=null;return/\.tga$/i.test(p)?d=await ve(a,h):d=`${m}/assets/${h}`,d?new Promise(f=>{const w=new Image;w.crossOrigin="anonymous",w.onload=()=>{try{const k=w.naturalWidth||w.width,U=w.naturalHeight||w.height,q=document.createElement("canvas");q.width=k,q.height=U;const B=q.getContext("2d");if(!B){f(null);return}B.drawImage(w,0,0);let D=!1;if(s===1||s===2){const T=B.getImageData(0,0,k,U),A=T.data,C=s===2?A[0]:r[2],M=s===2?A[1]:r[1],I=s===2?A[2]:r[0];for(let c=0;c<A.length;c+=4)Math.abs(A[c]-C)<=10&&Math.abs(A[c+1]-M)<=10&&Math.abs(A[c+2]-I)<=10&&(A[c+3]=0,D=!0);D&&B.putImageData(T,0,0)}const R=new La(q);R.flipY=!1,R.colorSpace=la,R.wrapS=Xe,R.wrapT=Xe,R.needsUpdate=!0,f({texture:R,hasAlpha:D})}catch{f(null)}},w.onerror=()=>f(null),w.src=d}):null}function Ua(a,e){const t=new Float32Array(16);for(let s=0;s<4;s++){const r=s*4,p=a[r],m=a[r+1],h=a[r+2],d=a[r+3];for(let f=0;f<4;f++)t[r+f]=p*e[f]+m*e[4+f]+h*e[8+f]+d*e[12+f]}return t}function Da(a){const e=new ca().set(a[0],a[4],a[8],a[12],a[1],a[5],a[9],a[13],a[2],a[6],a[10],a[14],a[3],a[7],a[11],a[15]);if(Math.abs(e.determinant())<1e-8)return null;e.invert();const t=e.elements;return new Float32Array([t[0],t[1],t[2],t[3],t[4],t[5],t[6],t[7],t[8],t[9],t[10],t[11],t[12],t[13],t[14],t[15]])}function Ra(a){return new ca().set(a[0],a[8],a[4],a[12],a[2],a[10],a[6],a[14],a[1],a[9],a[5],a[13],a[3],a[11],a[7],a[15])}function Ba(a,e,t,s){let r=!1,p=0;const m=Math.max(200,a.clientWidth||260),h=Math.max(240,a.clientHeight||320);let d;try{d=new va({antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{return s?.onError?.(),{dispose:()=>{},resetRotation:()=>{}}}d.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),d.setSize(m,h,!1),d.outputColorSpace=la,d.toneMapping=ba,d.toneMappingExposure=1.08;const f=d.domElement;f.className="char3d-canvas",a.innerHTML="",a.appendChild(f);const w=new ya,k=new fa(34,m/h,.1,40);k.position.set(0,1.25,4.3),k.lookAt(0,1.08,0);const U=new $a(16182486,1779256,1.25);w.add(U);const q=new Ne(16773590,1.55);q.position.set(2.4,3.8,4.2),w.add(q);const B=new Ne(5425116,.9);B.position.set(-2.8,2.2,-3),w.add(B);const D=new Ne(14261829,.45);D.position.set(-2,1,2.5),w.add(D);const R=new qe,T=new wa(.68,.76,.06,40),A=new Ie({color:1449257,metalness:.65,roughness:.35}),C=new we(T,A);C.position.y=-.04,R.add(C);const M=new Sa(.7,.018,12,48),I=new Ie({color:13935700,metalness:.85,roughness:.25,emissive:6044688,emissiveIntensity:.45}),c=new we(M,I);c.rotation.x=Math.PI/2,c.position.y=-.005,R.add(c),w.add(R);const S=new qe;w.add(S);let y=0,_=0,O=!1,$=0,ee=!1;const X=i=>{O=!0,ee=!0,_=0,$=i.clientX,f.setPointerCapture?.(i.pointerId),f.classList.add("dragging")},se=i=>{if(!O)return;const l=i.clientX-$;$=i.clientX;const n=l*.012;y+=n,_=n},Q=i=>{O&&(O=!1,f.releasePointerCapture?.(i.pointerId),f.classList.remove("dragging"))};f.addEventListener("pointerdown",X),window.addEventListener("pointermove",se),window.addEventListener("pointerup",Q),window.addEventListener("pointercancel",Q);const Y=new ResizeObserver(()=>{if(r)return;const i=Math.max(160,a.clientWidth||260),l=Math.max(200,a.clientHeight||320);d.setSize(i,l,!1),k.aspect=i/l,k.updateProjectionMatrix()});Y.observe(a);const ne=[],ie=[],oe=[T,A,M,I];let K=null;function ce(i){if(!K||K.frames.length===0)return;const l=K.frames[i%K.frames.length],n=l.skin;for(const b of ne){const{parsed:L,posAttr:x,normAttr:G}=b,P=x.array,u=L.positions,g=L.blendIdx,N=L.blendWeights,W=L.boneMap;if(g&&N&&W){const le=G?G.array:null,be=L.normals;for(let ye=0;ye<L.vertexNum;ye++){const te=ye*3,Fe=ye*4,Ee=u[te],Le=u[te+1],Ce=u[te+2];let ze=0,Ve=0,_e=0,We=0,Je=0,Ke=0;const fe=!!(le&&be),Me=fe?be[te]:0,Pe=fe?be[te+1]:0,Te=fe?be[te+2]:0;for(let $e=0;$e<4;$e++){const de=N[Fe+$e];if(de<=0)continue;const ma=W[g[Fe+$e]],F=n[ma];F&&(ze+=de*(Ee*F[0]+Le*F[4]+Ce*F[8]+F[12]),Ve+=de*(Ee*F[1]+Le*F[5]+Ce*F[9]+F[13]),_e+=de*(Ee*F[2]+Le*F[6]+Ce*F[10]+F[14]),fe&&(We+=de*(Me*F[0]+Pe*F[4]+Te*F[8]),Je+=de*(Me*F[1]+Pe*F[5]+Te*F[9]),Ke+=de*(Me*F[2]+Pe*F[6]+Te*F[10])))}P[te]=ze,P[te+1]=_e,P[te+2]=Ve,le&&(le[te]=We,le[te+1]=Ke,le[te+2]=Je)}x.needsUpdate=!0,G&&(G.needsUpdate=!0)}}for(const b of ie){const L=l.dummies[String(b.dummyId)];if(!L)continue;const x=b.invDummy0?Ua(b.invDummy0,L):L,G=Ra(x);b.group.matrixAutoUpdate=!1,b.group.matrix.copy(G),b.group.matrixWorldNeedsUpdate=!0}}async function ae(i,l){const n=new Aa,b=new Float32Array(i.vertexNum*3);for(let u=0;u<i.vertexNum;u++){const g=u*3;b[g]=i.positions[g],b[g+1]=i.positions[g+2],b[g+2]=i.positions[g+1]}const L=new Se(b,3);n.setAttribute("position",L);let x=null;if(i.normals){const u=new Float32Array(i.vertexNum*3);for(let g=0;g<i.vertexNum;g++){const N=g*3;u[N]=i.normals[N],u[N+1]=i.normals[N+2],u[N+2]=i.normals[N+1]}x=new Se(u,3),n.setAttribute("normal",x)}if(i.uvs&&n.setAttribute("uv",new Se(new Float32Array(i.uvs),2)),n.setIndex(new Se(new Uint32Array(i.indices),1)),i.subsets.length>0){n.clearGroups();for(let u=0;u<i.subsets.length;u++){const g=i.subsets[u];n.addGroup(g.startIndex,g.primitiveNum*3,Math.min(u,Math.max(0,i.materials.length-1)))}}x||n.computeVertexNormals(),oe.push(n);const G=[],P=i.materials.length>0?i.materials:[{opacity:1,transpType:0,texFile:"",colorkeyType:0,colorkey:[0,0,0,0]}];for(const u of P){const g=u.texFile?await Ia(e,l,u.texFile,u.colorkeyType,u.colorkey):null;g?.texture&&oe.push(g.texture);const N=u.opacity<.98||u.transpType>0,W=new Ie({map:g?.texture||null,color:g?.texture?16777215:13154458,roughness:.72,metalness:l==="item"?.35:.08,side:Ea,alphaTest:g?.hasAlpha?.35:0,transparent:N,opacity:N?Math.max(.25,Math.min(1,u.opacity)):1});oe.push(W),G.push(W)}return{geometry:n,posAttr:L,normAttr:x,materials:G}}let re=!1;return(async()=>{const[i,l,n]=await Promise.all([qa(e,t.raceId),Promise.all(t.parts.map(P=>sa(e,P.lgo).then(u=>({...P,parsed:u})))),Promise.all(t.weapons.map(P=>sa(e,P.lgo).then(u=>({...P,parsed:u}))))]);if(r)return;K=i;for(const P of l){if(!P.parsed)continue;const u=await ae(P.parsed,"character");if(r)return;const g=new we(u.geometry,u.materials.length===1?u.materials[0]:u.materials);S.add(g),ne.push({parsed:P.parsed,geometry:u.geometry,posAttr:u.posAttr,normAttr:u.normAttr,mesh:g}),re=!0}for(const P of n){if(!P.parsed)continue;const u=await ae(P.parsed,"item");if(r)return;const g=new qe,N=new we(u.geometry,u.materials.length===1?u.materials[0]:u.materials);g.add(N),S.add(g),ie.push({dummyId:P.dummyId,invDummy0:P.parsed.dummy0Mat?Da(P.parsed.dummy0Mat):null,group:g})}if(!re){s?.onError?.();return}ce(0);const b=new xa;for(const P of ne)P.geometry.computeBoundingBox(),P.geometry.boundingBox&&b.union(P.geometry.boundingBox);if(!b.isEmpty()){const P=new Ze,u=new Ze;b.getSize(P),b.getCenter(u),S.position.set(-u.x,-b.min.y,-u.z);const g=Math.max(1.3,P.y),N=g*.52,W=g/(2*Math.tan(ka.degToRad(k.fov*.5)))*1.24;k.position.set(0,N+g*.04,Math.max(2.6,W)),k.lookAt(0,N,0)}s?.onReady?.();const L=performance.now();let x=0;const G=P=>{if(!r){if(p=window.requestAnimationFrame(G),K&&K.frames.length>1){const u=(P-L)/1e3,g=Math.floor(u*(K.fps||10))%K.frames.length;g!==x&&(x=g,ce(g))}O||(Math.abs(_)>4e-4?(y+=_,_*=.92):ee||(y+=.0045)),S.rotation.y=y,R.rotation.y=y*.25,d.render(w,k)}};p=window.requestAnimationFrame(G)})(),{resetRotation(){y=0,_=0,ee=!0},dispose(){r=!0,p&&window.cancelAnimationFrame(p),Y.disconnect(),f.removeEventListener("pointerdown",X),window.removeEventListener("pointermove",se),window.removeEventListener("pointerup",Q),window.removeEventListener("pointercancel",Q);for(const i of oe)try{i.dispose()}catch{}try{d.dispose()}catch{}}}}function E(a){return String(a??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function H(a){return Number(a||0).toLocaleString("pt-BR")}function V(a){return a>=1e6?`${(a/1e6).toFixed(1)}M`:a>=1e4?`${(a/1e3).toFixed(1)}K`:H(a)}function Ae(a){if(!a)return"Sem registro";const e=new Date(a);return Number.isNaN(e.getTime())?String(a).slice(0,16).replace("T"," "):e.toLocaleString("pt-BR",{day:"2-digit",month:"2-digit",year:"2-digit",hour:"2-digit",minute:"2-digit"})}function Re(a,e,t=""){const s=e===a.link&&a.filled,r=t?` ${t}`:"";return t.includes("pc-gear-slot")?a.filled&&a.item?`
        <button type="button" class="pc-gear-slot filled${s?" selected":""}" data-eq-link="${a.link}" title="${E(a.label)}: ${E(a.item.name)}">
          <div class="pc-gear-ico-box">
            <img class="sheet-eq-ico" data-item-icon="${E(a.item.icon)}" alt="${E(a.item.name)}" />
            ${a.item.forgeLv>0?`<span class="sheet-eq-forge">+${a.item.forgeLv}</span>`:""}
          </div>
          <div class="pc-gear-text">
            <strong>${E(a.item.name)}</strong>
            <span>${E(a.label)}</span>
          </div>
        </button>
      `:`
      <div class="pc-gear-slot empty" title="${E(a.label)} (vazio)">
        <div class="pc-gear-ico-box empty"></div>
        <div class="pc-gear-text">
          <strong>${E(a.label)}</strong>
          <span>Vazio</span>
        </div>
      </div>
    `:a.filled&&a.item?`
      <button type="button" class="sheet-eq-slot filled${s?" selected":""}${r}" data-eq-link="${a.link}" title="${E(a.label)}: ${E(a.item.name)}">
        <img class="sheet-eq-ico" data-item-icon="${E(a.item.icon)}" alt="${E(a.item.name)}" />
        ${a.item.forgeLv>0?`<span class="sheet-eq-forge">+${a.item.forgeLv}</span>`:""}
        <span class="sheet-eq-slotname">${E(a.label)}</span>
      </button>
    `:`
    <div class="sheet-eq-slot empty${r}" title="${E(a.label)} (vazio)">
      <span class="sheet-eq-ghost">${E(a.label)}</span>
    </div>
  `}function Be(a){if(!a?.item)return'<div class="muted sheet-insp-empty">Selecione qualquer equipamento acima para inspecionar seus atributos.</div>';const e=a.item;return`
    <div class="sheet-insp-ico">
      <img data-item-icon="${E(e.icon)}" alt="" />
    </div>
    <div class="sheet-insp-body">
      <div class="sheet-insp-title">
        <strong>${E(e.name)}${e.forgeLv>0?` +${e.forgeLv}`:""}</strong>
        <span class="sheet-insp-slot-tag">${E(a.label)}${e.needLv>0?` · Req. Nv.${e.needLv}`:""}</span>
      </div>
      <div class="sheet-insp-bonuses">
        ${e.bonuses.length>0?e.bonuses.map(t=>`<span class="sheet-bonus-pill">${E(t.label)} ${t.value>0?"+":""}${t.value}${t.pct?"%":""}</span>`).join(""):`<span class="muted">${E(e.desc||"Sem atributos extras")}</span>`}
        ${e.durMax>0?`<span class="sheet-dur-pill">Dur. ${e.durCur}/${e.durMax}</span>`:""}
      </div>
    </div>
  `}function ua(a,e){const t=e.character,s=t.stats,r=e.buildShareUrl(t.name),p=t.look.slots.filter(A=>A.side==="left"),m=t.look.slots.filter(A=>A.side==="right"),h=t.look.slots.find(A=>A.filled);let d=h?h.link:null,f=null;const w=e.backLabel.replace(/^[←\s]+/,"");document.body.classList.add("sheet-single-screen");async function k(){try{await navigator.clipboard.writeText(r),e.onToast?.(`Link de ${t.name} copiado!`)}catch{window.prompt("Copie o link compartilhável:",r)}}function U(A){A.querySelectorAll("img[data-item-icon]").forEach(C=>{da(C,e.apiBaseUrl,C.dataset.itemIcon||"")})}function q(){const A=t.look.slots.find(M=>M.link===d&&M.filled)||null,C=[...p,...m];return`
      <div class="pc-armory">
        <!-- LEFT COLUMN: Hero Identity + Equipment Grid + Rich Item Inspector -->
        <aside class="pc-armory-col pc-armory-left">
          <div class="pc-hero-card">
            <div class="pc-hero-nav-row">
              <button type="button" class="btn btn-ghost btn-xs" data-act="back-sheet">
                ${o("arrowLeft",13)} ${E(w)}
              </button>
              <span class="pc-readonly-chip">${o("lock",11)} Somente Leitura</span>
            </div>

            <div class="pc-hero-title-block">
              <div class="pc-hero-name-row">
                <h2>${E(t.name)}</h2>
                <span class="armory-state-pill ${t.online?"on":"off"}">${o("dot",8)} ${t.online?"Online":"Offline"}</span>
              </div>
              <div class="pc-hero-class-row">
                <span class="sheet-lv-pill">Nv.${t.level}</span>
                <strong>${E(t.job)}</strong>
                <span class="dot">·</span>
                <span>${E(t.race.name)}</span>
                ${t.guildName?`<span class="dot">·</span><span class="sheet-guild-tag">${o("shield",11)} ${E(t.guildName)}</span>`:""}
              </div>
              ${t.motto?`<div class="pc-hero-motto">“${E(t.motto)}”</div>`:""}
            </div>

            <div class="pc-hero-meta-strip">
              <span title="Localização">${o("mapPin",12)} ${E(t.mapLabel)} (${t.x}, ${t.y})</span>
              <span title="Origem">${o("home",12)} ${E(t.birth)}</span>
            </div>
          </div>

          <div class="pc-gear-card">
            <div class="pc-panel-head">
              <span>${o("shield",13)} Equipamentos</span>
              <span class="pc-panel-count">${t.equippedCount} / 14</span>
            </div>
            <div class="pc-gear-grid">
              ${C.map(M=>Re(M,d,"pc-gear-slot")).join("")}
            </div>
            <div class="pc-gear-inspector" data-ref="equip-inspector">
              ${Be(A)}
            </div>
          </div>
        </aside>

        <!-- CENTER STAGE: Open Full-Height Interactive 3D Character Turntable + Hero Vitals -->
        <section class="pc-armory-stage">
          <div class="pc-stage-backdrop" aria-hidden="true">
            <div class="pc-stage-glow"></div>
            <div class="pc-stage-ring-outer"></div>
          </div>

          <div class="pc-stage-topbar">
            <span class="pc-stage-pill">${o("clock",12)} Último registro: ${Ae(t.lastSeen)}</span>
            <span class="pc-stage-pill">${o("hash",12)} ID #${t.id}</span>
          </div>

          <div class="pc-stage-3d-viewport" data-ref="viewer3d" title="Arraste na horizontal para girar o modelo 3D em 360°">
            <div class="char3d-loading" data-ref="viewer-loading">Carregando modelo 3D...</div>
          </div>

          <div class="sheet-char3d-fallback hidden" data-ref="viewer-fallback">
            <div class="sheet-medallion">
              <div class="sheet-medallion-ring">
                <img class="sheet-char-art" data-char-artwork="texture/ui/HEAD/${Math.max(1,Math.min(4,t.race.id))}.tga" alt="${E(t.name)}" />
              </div>
            </div>
          </div>

          <div class="pc-stage-footer">
            <div class="pc-stage-controls">
              <span class="char3d-hint">${o("rotateCcw",12)} Arraste na horizontal para girar 360°</span>
              <button type="button" class="char3d-reset-btn" data-act="reset-3d">${o("refresh",12)} Frente</button>
              ${e.onLaunchGame?`<button type="button" class="btn btn-primary btn-xs" data-act="play-char">${o("play",12)} Jogar</button>`:""}
            </div>

            <div class="pc-stage-vitals">
              <div class="pc-vital-box">
                <div class="pc-vital-head">
                  <span class="vital-lbl hp">${o("heart",12)} Vida (HP)</span>
                  <strong>${H(s.hp)} / ${H(s.maxHp)}</strong>
                </div>
                <div class="sheet-vital-bar"><div class="sheet-vital-fill hp" style="width:${s.hpPct}%"></div></div>
              </div>
              <div class="pc-vital-box">
                <div class="pc-vital-head">
                  <span class="vital-lbl sp">${o("droplet",12)} Mana (SP)</span>
                  <strong>${H(s.sp)} / ${H(s.maxSp)}</strong>
                </div>
                <div class="sheet-vital-bar"><div class="sheet-vital-fill sp" style="width:${s.spPct}%"></div></div>
              </div>
              <div class="pc-vital-box">
                <div class="pc-vital-head">
                  <span class="vital-lbl exp">${o("sparkles",12)} Experiência</span>
                  <strong>${s.expPct}%</strong>
                </div>
                <div class="sheet-vital-bar"><div class="sheet-vital-fill exp" style="width:${s.expPct}%"></div></div>
              </div>
            </div>
          </div>
        </section>

        <!-- RIGHT COLUMN: Primary Stats + Featured Combat KPIs + Skills + Economy & Share -->
        <aside class="pc-armory-col pc-armory-right">
          <div class="pc-stats-panel">
            <div class="pc-panel-head">
              <span>${o("barChart",13)} Atributos &amp; Combate</span>
              ${s.ap>0?`<span class="sheet-free-pts">${s.ap} AP livre</span>`:`<span class="pc-panel-count">TP ${s.tp}</span>`}
            </div>

            <!-- 6 Base Stat Crests -->
            <div class="pc-base-grid">
              <div class="pc-base-tile"><small>FOR</small><strong>${s.base.str}${s.base.gearStr?`<em>+${s.base.gearStr}</em>`:""}</strong></div>
              <div class="pc-base-tile"><small>AGI</small><strong>${s.base.agi}${s.base.gearAgi?`<em>+${s.base.gearAgi}</em>`:""}</strong></div>
              <div class="pc-base-tile"><small>ACC</small><strong>${s.base.dex}${s.base.gearDex?`<em>+${s.base.gearDex}</em>`:""}</strong></div>
              <div class="pc-base-tile"><small>CON</small><strong>${s.base.con}${s.base.gearCon?`<em>+${s.base.gearCon}</em>`:""}</strong></div>
              <div class="pc-base-tile"><small>ESP</small><strong>${s.base.sta}${s.base.gearSta?`<em>+${s.base.gearSta}</em>`:""}</strong></div>
              <div class="pc-base-tile"><small>SOR</small><strong>${s.base.luk}${s.base.gearLuk?`<em>+${s.base.gearLuk}</em>`:""}</strong></div>
            </div>

            <!-- 2 Featured Hero Power KPIs (Attack & Defense) -->
            <div class="pc-kpi-hero-row">
              <div class="pc-kpi-hero atk">
                <div class="pc-kpi-ico">${o("swords",18)}</div>
                <div>
                  <small>Poder de Ataque</small>
                  <strong>${H(s.combat.minAtk)} – ${H(s.combat.maxAtk)}</strong>
                </div>
              </div>
              <div class="pc-kpi-hero def">
                <div class="pc-kpi-ico">${o("shield",18)}</div>
                <div>
                  <small>Defesa Física</small>
                  <strong>${H(s.combat.def)} <em>(${s.combat.physResist}% Res.)</em></strong>
                </div>
              </div>
            </div>

            <!-- Clean 2-Column Combat & Survival Readout -->
            <div class="pc-stat-rows">
              <div class="pc-stat-line"><span>${o("flame",12)} Crítico</span><strong>${s.combat.critRate}%</strong></div>
              <div class="pc-stat-line"><span>${o("zap",12)} Vel. Ataque</span><strong>${H(s.combat.aspd)}</strong></div>
              <div class="pc-stat-line"><span>${o("target",12)} Acerto (HIT)</span><strong>${H(s.combat.hit)}</strong></div>
              <div class="pc-stat-line"><span>${o("wind",12)} Esquiva (FLEE)</span><strong>${H(s.combat.flee)}</strong></div>
              <div class="pc-stat-line"><span>${o("heartPulse",12)} Regen HP</span><strong>${H(s.combat.hpRegen)}/s</strong></div>
              <div class="pc-stat-line"><span>${o("droplet",12)} Regen SP</span><strong>${H(s.combat.spRegen)}/s</strong></div>
              <div class="pc-stat-line"><span>${o("footprints",12)} Vel. Mov.</span><strong>${H(s.combat.mspd)}</strong></div>
              <div class="pc-stat-line"><span>${o("clover",12)} Drop (MF)</span><strong>${s.combat.dropBonus}%</strong></div>
            </div>
          </div>

          <!-- Skills Panel -->
          <div class="pc-skills-panel">
            <div class="pc-panel-head">
              <span>${o("sparkles",13)} Habilidades Aprendidas</span>
              <span class="pc-panel-count">${t.skills.length}</span>
            </div>
            ${t.skills.length===0?'<div class="muted" style="font-size:0.78rem;padding:8px 0;">Nenhuma habilidade registrada ainda.</div>':`<div class="pc-skills-grid">
                    ${t.skills.map(M=>`
                      <div class="pc-skill-card" title="${E(M.name)} Nv.${M.level}${M.desc?` — ${E(M.desc)}`:""}">
                        <div class="pc-skill-ico">
                          ${M.icon?`<img data-item-icon="${E(M.icon)}" alt="" />`:`<span class="sheet-sk-fallback">${M.isLife?o("leaf",14):o("sparkles",14)}</span>`}
                          <span class="pc-skill-lv">${M.level}</span>
                        </div>
                        <div class="pc-skill-meta">
                          <strong>${E(M.name)}</strong>
                          <span>${M.isPassive?"Passiva":M.isLife?"Vida":"Ativa"}</span>
                        </div>
                      </div>
                    `).join("")}
                  </div>`}
          </div>

          <!-- Economy Ribbon + Share Link Card -->
          <div class="pc-bottom-panel">
            <div class="pc-econ-ribbon">
              <span>${o("coins",12)} <strong class="gold-val">${V(t.gold)} G</strong></span>
              <span>${o("trophy",12)} <strong>${V(t.fame)}</strong></span>
              <span>${o("ship",12)} <strong>Nv.${t.sailLv}</strong></span>
              <span>${o("leaf",12)} <strong>Nv.${t.liveLv}</strong></span>
              <span>${o("sparkles",12)} <strong>${s.tp} TP</strong></span>
            </div>
            <div class="pc-share-bar">
              <input type="text" readonly value="${E(r)}" class="sheet-share-input" data-ref="share-input" />
              <button type="button" class="btn btn-primary btn-xs" data-act="copy-share">${o("link",12)} Compartilhar</button>
            </div>
          </div>
        </aside>
      </div>
    `}function B(){const A=t.look.slots.find(C=>C.link===d&&C.filled)||null;return`
      <div class="sheet-onepage">
        <div class="sheet-one-header">
          <div class="sheet-one-head-left">
            <button type="button" class="btn btn-ghost btn-xs sheet-back-btn" data-act="back-sheet" title="${E(w)}">
              ${o("arrowLeft",14)} <span class="sheet-back-lbl">${E(w)}</span>
            </button>
            <div class="sheet-one-identity">
              <div class="sheet-one-name-row">
                <h2>${E(t.name)}</h2>
                <span class="sheet-lv-pill">Nv.${t.level}</span>
                <span class="armory-state-pill ${t.online?"on":"off"}">${o("dot",8)} ${t.online?"Online":"Offline"}</span>
              </div>
              <div class="sheet-one-sub">
                <span>${E(t.job)}</span>
                <span class="dot">·</span>
                <span>${E(t.race.name)}</span>
                ${t.guildName?`<span class="dot">·</span><span class="sheet-guild-tag">${o("shield",11)} ${E(t.guildName)}</span>`:""}
              </div>
            </div>
          </div>
          <div class="sheet-one-head-right">
            ${e.onLaunchGame?`<button type="button" class="btn btn-ghost btn-xs" data-act="play-char">${o("play",12)}</button>`:""}
            <button type="button" class="btn btn-primary btn-xs" data-act="copy-share">${o("link",12)} <span>Compartilhar</span></button>
          </div>
        </div>

        <div class="sheet-one-body">
          <div class="sheet-one-doll-card">
            <div class="sheet-one-paperdoll">
              <div class="sheet-eq-col left">
                ${p.map(C=>Re(C,d)).join("")}
              </div>

              <div class="sheet-one-3d-wrap">
                <div class="sheet-char-aura" aria-hidden="true"></div>
                <div class="sheet-one-3d-viewport" data-ref="viewer3d" title="Arraste na horizontal para girar em 360°">
                  <div class="char3d-loading" data-ref="viewer-loading">Carregando modelo 3D...</div>
                </div>
                <div class="sheet-char3d-fallback hidden" data-ref="viewer-fallback">
                  <div class="sheet-medallion">
                    <div class="sheet-medallion-ring">
                      <img class="sheet-char-art" data-char-artwork="texture/ui/HEAD/${Math.max(1,Math.min(4,t.race.id))}.tga" alt="${E(t.name)}" />
                    </div>
                  </div>
                </div>
                <div class="sheet-3d-overlay-bar">
                  <span class="char3d-hint">${o("rotateCcw",11)} Girar 360°</span>
                  <button type="button" class="char3d-reset-btn" data-act="reset-3d" title="Centralizar de frente">${o("refresh",11)} Frente</button>
                </div>
              </div>

              <div class="sheet-eq-col right">
                ${m.map(C=>Re(C,d)).join("")}
              </div>
            </div>
          </div>

          <div class="sheet-one-info-card">
            <div class="sheet-one-vitals">
              <div class="sheet-vital-mini">
                <div class="sheet-vital-mini-head">
                  <span class="vital-lbl hp">${o("heart",11)} HP</span>
                  <strong>${V(s.hp)} / ${V(s.maxHp)}</strong>
                </div>
                <div class="sheet-vital-bar sm"><div class="sheet-vital-fill hp" style="width:${s.hpPct}%"></div></div>
              </div>
              <div class="sheet-vital-mini">
                <div class="sheet-vital-mini-head">
                  <span class="vital-lbl sp">${o("droplet",11)} SP</span>
                  <strong>${V(s.sp)} / ${V(s.maxSp)}</strong>
                </div>
                <div class="sheet-vital-bar sm"><div class="sheet-vital-fill sp" style="width:${s.spPct}%"></div></div>
              </div>
              <div class="sheet-vital-mini">
                <div class="sheet-vital-mini-head">
                  <span class="vital-lbl exp">${o("sparkles",11)} EXP</span>
                  <strong>${s.expPct}%</strong>
                </div>
                <div class="sheet-vital-bar sm"><div class="sheet-vital-fill exp" style="width:${s.expPct}%"></div></div>
              </div>
            </div>

            <div class="sheet-mob-tabs" role="tablist">
              <button type="button" class="sheet-mob-tab active" data-mob-tab="stats">${o("barChart",12)} Atributos</button>
              <button type="button" class="sheet-mob-tab" data-mob-tab="skills">${o("sparkles",12)} Skills (${t.skills.length})</button>
              <button type="button" class="sheet-mob-tab" data-mob-tab="item">${o("shield",12)} Item &amp; Info</button>
            </div>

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
                <div class="sheet-kv-compact"><span class="kv-svg">${o("swords",13)}</span><small>Ataque</small><strong>${H(s.combat.minAtk)}–${H(s.combat.maxAtk)}</strong></div>
                <div class="sheet-kv-compact"><span class="kv-svg">${o("shield",13)}</span><small>Defesa</small><strong>${H(s.combat.def)}</strong></div>
                <div class="sheet-kv-compact"><span class="kv-svg">${o("coins",13)}</span><small>Ouro</small><strong class="gold-val">${V(t.gold)} G</strong></div>
                <div class="sheet-kv-compact"><span class="kv-svg">${o("flame",13)}</span><small>Crítico</small><strong>${s.combat.critRate}%</strong></div>
                <div class="sheet-kv-compact"><span class="kv-svg">${o("hexagon",13)}</span><small>Res. Física</small><strong>${s.combat.physResist}%</strong></div>
                <div class="sheet-kv-compact"><span class="kv-svg">${o("trophy",13)}</span><small>Fama</small><strong>${V(t.fame)}</strong></div>
                <div class="sheet-kv-compact"><span class="kv-svg">${o("zap",13)}</span><small>ASPD</small><strong>${H(s.combat.aspd)}</strong></div>
                <div class="sheet-kv-compact"><span class="kv-svg">${o("heartPulse",13)}</span><small>Regen HP</small><strong>${H(s.combat.hpRegen)}/s</strong></div>
                <div class="sheet-kv-compact"><span class="kv-svg">${o("ship",13)}</span><small>Naval</small><strong>Nv.${t.sailLv}</strong></div>
                <div class="sheet-kv-compact"><span class="kv-svg">${o("target",13)}</span><small>Acerto</small><strong>${H(s.combat.hit)}</strong></div>
                <div class="sheet-kv-compact"><span class="kv-svg">${o("droplet",13)}</span><small>Regen SP</small><strong>${H(s.combat.spRegen)}/s</strong></div>
                <div class="sheet-kv-compact"><span class="kv-svg">${o("leaf",13)}</span><small>Vida</small><strong>Nv.${t.liveLv}</strong></div>
                <div class="sheet-kv-compact"><span class="kv-svg">${o("wind",13)}</span><small>Esquiva</small><strong>${H(s.combat.flee)}</strong></div>
                <div class="sheet-kv-compact"><span class="kv-svg">${o("clover",13)}</span><small>Drop (MF)</small><strong>${s.combat.dropBonus}%</strong></div>
                <div class="sheet-kv-compact"><span class="kv-svg">${o("home",13)}</span><small>Origem</small><strong>${E(t.birth)}</strong></div>
                <div class="sheet-kv-compact"><span class="kv-svg">${o("footprints",13)}</span><small>Vel. Mov.</small><strong>${H(s.combat.mspd)}</strong></div>
                <div class="sheet-kv-compact"><span class="kv-svg">${o("sparkles",13)}</span><small>AP / TP</small><strong>${s.ap} / ${s.tp}</strong></div>
                <div class="sheet-kv-compact"><span class="kv-svg">${o("clock",13)}</span><small>Salvo</small><strong>${Ae(t.lastSeen)}</strong></div>
              </div>
            </div>

            <div class="sheet-one-pane sheet-one-skills-pane" data-mob-pane="skills">
              <div class="sheet-one-subhead">
                <span>${o("sparkles",13)} Habilidades Aprendidas (${t.skills.length})</span>
                <span class="muted">Equipados: ${t.equippedCount}/14</span>
              </div>
              ${t.skills.length===0?'<div class="muted" style="font-size:0.78rem">Nenhuma habilidade registrada ainda.</div>':`<div class="sheet-one-skills-grid">
                      ${t.skills.map(C=>`
                        <div class="sheet-skill-chip" title="${E(C.name)} Nv.${C.level}${C.desc?` — ${E(C.desc)}`:""}">
                          <div class="sheet-sk-ico sm">
                            ${C.icon?`<img data-item-icon="${E(C.icon)}" alt="" />`:`<span class="sheet-sk-fallback">${C.isLife?o("leaf",14):o("sparkles",14)}</span>`}
                          </div>
                          <div class="sheet-sk-info">
                            <strong>${E(C.name)}</strong>
                            <span>Nv.${C.level}${C.isPassive?" · Passiva":C.isLife?" · Vida":""}</span>
                          </div>
                        </div>
                      `).join("")}
                    </div>`}
            </div>

            <div class="sheet-one-pane sheet-one-item-pane" data-mob-pane="item">
              <div class="sheet-equip-inspector" data-ref="equip-inspector">
                ${Be(A)}
              </div>
              <div class="sheet-mob-meta-list">
                <span>${o("mapPin",12)} ${E(t.mapLabel)} (${t.x}, ${t.y})</span>
                <span>${o("clock",12)} Salvo em ${Ae(t.lastSeen)}</span>
                <span>${o("hash",12)} ID #${t.id} · Equipamentos ${t.equippedCount}/14</span>
              </div>
              <div class="sheet-share-row">
                <input type="text" readonly value="${E(r)}" class="sheet-share-input" data-ref="share-input" />
                <button type="button" class="btn btn-primary btn-xs" data-act="copy-share">${o("copy",12)} Copiar</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    `}let D=window.innerWidth>=960?"desktop":"mobile";function R(){f?.dispose(),f=null,a.innerHTML=D==="desktop"?q():B(),U(a);const A=a.querySelector('[data-ref="viewer3d"]'),C=a.querySelector('[data-ref="viewer-fallback"]'),M=()=>{A?.classList.add("hidden"),C?.classList.remove("hidden");const S=C?.querySelector("img[data-char-artwork]");S?.dataset.charArtwork&&ve(e.apiBaseUrl,S.dataset.charArtwork).then(y=>{y&&(S.src=y)})};A&&t.look.model3d&&t.look.model3d.parts.length>0?f=Ba(A,e.apiBaseUrl,t.look.model3d,{onError:M}):M();function I(S){a.querySelectorAll("[data-mob-tab]").forEach(y=>{y.classList.toggle("active",y.dataset.mobTab===S)}),a.querySelectorAll("[data-mob-pane]").forEach(y=>{y.classList.toggle("active",y.dataset.mobPane===S)})}a.querySelectorAll("[data-mob-tab]").forEach(S=>{S.addEventListener("click",()=>{S.dataset.mobTab&&I(S.dataset.mobTab)})}),a.querySelectorAll('[data-act="back-sheet"]').forEach(S=>S.addEventListener("click",()=>e.onBack())),a.querySelectorAll('[data-act="play-char"]').forEach(S=>S.addEventListener("click",()=>e.onLaunchGame?.(t.name))),a.querySelectorAll('[data-act="copy-share"]').forEach(S=>S.addEventListener("click",()=>void k())),a.querySelectorAll('[data-act="reset-3d"]').forEach(S=>S.addEventListener("click",()=>f?.resetRotation())),a.querySelectorAll('[data-ref="share-input"]').forEach(S=>{S.addEventListener("click",()=>S.select())});const c=a.querySelector('[data-ref="equip-inspector"]');a.querySelectorAll("[data-eq-link]").forEach(S=>{S.addEventListener("click",()=>{if(d=Number(S.dataset.eqLink),a.querySelectorAll("[data-eq-link]").forEach(y=>{y.classList.toggle("selected",Number(y.dataset.eqLink)===d)}),c){const y=t.look.slots.find(_=>_.link===d&&_.filled)||null;c.innerHTML=Be(y),U(c)}D==="mobile"&&I("item")})})}R();const T=()=>{const A=window.innerWidth>=960?"desktop":"mobile";A!==D&&(D=A,R())};return window.addEventListener("resize",T),()=>{window.removeEventListener("resize",T),document.body.classList.remove("sheet-single-screen"),f?.dispose(),f=null}}function Ga(a){const e=new He(a.apiBaseUrl),t=document.createElement("section");t.className="portal-section armory-section armory-onepage-host";const s={disposeSheet:null};let r=0;t.innerHTML=`
    <div class="armory-toast hidden" data-ref="toast"></div>
    <div class="armory-stage armory-onepage-stage" data-ref="stage">
      <div class="glass-panel armory-loading">Carregando ficha de <strong>${E(a.charName)}</strong>...</div>
    </div>
  `;const p=t.querySelector('[data-ref="stage"]'),m=t.querySelector('[data-ref="toast"]');function h(d){m.textContent=d,m.classList.remove("hidden"),r&&window.clearTimeout(r),r=window.setTimeout(()=>m.classList.add("hidden"),2600)}return(async()=>{try{const d=await e.getCharacter(a.charName);s.disposeSheet?.(),s.disposeSheet=ua(p,{apiBaseUrl:a.apiBaseUrl,character:d,buildShareUrl:a.buildShareUrl,backLabel:a.isLoggedIn?"Minha Conta":"Portal",onBack:a.onBack,onToast:h})}catch(d){p.innerHTML=`
        <div class="glass-panel armory-empty">
          <p><strong>Personagem não encontrado:</strong> ${E(a.charName)}</p>
          <p class="muted">${E(d.message)}</p>
          <button type="button" class="btn btn-primary btn-sm" data-act="back-home">${o("arrowLeft",13)} ${a.isLoggedIn?"Voltar para Minha Conta":"Ir para o Portal"}</button>
        </div>
      `,p.querySelector('[data-act="back-home"]')?.addEventListener("click",a.onBack)}})(),{element:t,dispose(){r&&window.clearTimeout(r),s.disposeSheet?.(),s.disposeSheet=null}}}function Oa(a){if(!a.user)return{element:pa({auth:a.auth,config:a.config,status:a.status,onAuthenticated:a.onAuthenticated}),dispose:()=>{}};const e=a.user,t=new He(a.config.apiBaseUrl),s=document.createElement("section");s.className="portal-section account-section";const r=e.provider==="discord"?"Discord":"Google",p=(e.displayName||"N").slice(0,2).toUpperCase();let m=[],h=!0,d=null,f=a.initialCharName||null,w=null,k=0,U=!1;s.innerHTML=`
    <div class="armory-toast hidden" data-ref="toast"></div>
    <div data-ref="root"></div>
  `;const q=s.querySelector('[data-ref="root"]'),B=s.querySelector('[data-ref="toast"]');function D(I){B.textContent=I,B.classList.remove("hidden"),k&&window.clearTimeout(k),k=window.setTimeout(()=>B.classList.add("hidden"),2600)}async function R(I){const c=a.buildShareUrl(I);try{await navigator.clipboard.writeText(c),D(`Link de ${I} copiado! Compartilhe com outros jogadores.`)}catch{window.prompt("Copie o link compartilhável:",c)}}function T(){w?.(),w=null;const I=m.length>0?m.length:a.characterCount;q.innerHTML=`
      <div class="section-header-row">
        <div>
          <span class="eyebrow-pill">Perfil do Navegador</span>
          <h2>Minha Conta</h2>
        </div>
      </div>

      <div class="account-grid">
        <article class="glass-panel account-profile-card">
          <div class="account-avatar-row">
            ${e.avatarUrl?`<img class="account-avatar" src="${z(e.avatarUrl)}" alt="${z(e.displayName)}" referrerpolicy="no-referrer" />`:`<div class="account-avatar account-avatar-fallback">${z(p)}</div>`}
            <div>
              <h3>${z(e.displayName)}</h3>
              <span class="badge ${e.provider==="discord"?"badge-blue":"badge-gold"}">
                Conectado via ${r}
              </span>
              ${e.isAdmin?`<span class="badge badge-gold" style="margin-left:6px;">${o("crown",12)} ADMIN · GM ${e.gmLevel}</span>`:""}
            </div>
          </div>

          <dl class="account-dl">
            <div>
              <dt>Conta de Jogo Vinculada</dt>
              <dd>${z(e.gameAccount)}</dd>
            </div>
            ${e.email?`<div><dt>E-mail</dt><dd>${z(e.email)}</dd></div>`:""}
            <div>
              <dt>Seus Personagens</dt>
              <dd>${I}</dd>
            </div>
          </dl>

          <div class="account-actions">
            <button type="button" class="btn btn-primary" data-action="play">${o("play",14)} Jogar Agora</button>
            ${e.isAdmin&&a.onOpenAdmin?`<button type="button" class="btn btn-admin" data-action="admin">${o("shieldCheck",14)} Painel Admin</button>`:""}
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
            <span>${z(a.status.detail)}</span>
          </div>

          <dl class="account-dl">
            <div>
              <dt>Servidor</dt>
              <dd>${z(a.config.serverName)}</dd>
            </div>
            <div>
              <dt>Latência (Ping)</dt>
              <dd>${a.pingMs>0?`${a.pingMs} ms (WebSocket)`:a.status.latencyMs!==null?`${a.status.latencyMs} ms (HTTP)`:"--"}</dd>
            </div>
            <div>
              <dt>Gateway API</dt>
              <dd class="mono-sm">${z(a.config.apiBaseUrl||"Não configurado")}</dd>
            </div>
          </dl>
        </article>
      </div>

      <!-- Integrated "Meus Personagens" inside Conta -->
      <div class="account-chars-section">
        <div class="section-header-row" style="margin-bottom: 12px;">
          <div>
            <span class="eyebrow-pill">Somente Seus Personagens · Preview 3D Compartilhável</span>
            <h2>${o("swords",18)} Meus Personagens</h2>
          </div>
        </div>

        ${h?'<div class="glass-panel armory-loading">Carregando seus personagens...</div>':d?`<div class="glass-panel armory-empty">Não foi possível carregar seus personagens: ${z(d)}</div>`:m.length===0?`<div class="glass-panel armory-empty">
                    <p>Você ainda não possui personagens criados nesta conta.</p>
                    <button type="button" class="btn btn-primary btn-sm" data-action="go-play-create">${o("play",13)} Entrar no Jogo para Criar</button>
                  </div>`:`<div class="armory-grid">
                    ${m.map(c=>`
                      <article class="armory-card${c.online?" is-online":""}" data-char-card="${z(c.name)}">
                        <div class="armory-card-head">
                          <div class="armory-avatar-wrap">
                            <img class="armory-head-img" data-head-icon="${c.race.id}" alt="${z(c.name)}" />
                            <span class="armory-lv-badge">Nv.${c.level}</span>
                          </div>
                          <div class="armory-card-title">
                            <div class="armory-name-row">
                              <h3>${z(c.name)}</h3>
                              <span class="armory-state-pill ${c.online?"on":"off"}">${c.online?"Online":"Offline"}</span>
                            </div>
                            <div class="armory-sub">${z(c.job)} · ${z(c.race.name)}${c.guildName?` · ${o("shield",12)} ${z(c.guildName)}`:""}</div>
                            <div class="armory-map-tag">${o("mapPin",12)} ${z(c.mapLabel)} (${c.x}, ${c.y})</div>
                          </div>
                        </div>

                        <div class="armory-card-bars">
                          <div class="armory-bar-row">
                            <span>HP</span>
                            <div class="armory-bar"><div class="armory-bar-fill hp" style="width:${c.stats.hpPct}%"></div></div>
                            <strong>${V(c.stats.hp)} / ${V(c.stats.maxHp)}</strong>
                          </div>
                          <div class="armory-bar-row">
                            <span>SP</span>
                            <div class="armory-bar"><div class="armory-bar-fill sp" style="width:${c.stats.spPct}%"></div></div>
                            <strong>${V(c.stats.sp)} / ${V(c.stats.maxSp)}</strong>
                          </div>
                        </div>

                        <div class="armory-card-stats">
                          <span><small>ATQ</small><strong>${c.stats.combat.minAtk}-${c.stats.combat.maxAtk}</strong></span>
                          <span><small>DEF</small><strong>${c.stats.combat.def}</strong></span>
                          <span><small>EQUIP</small><strong>${c.equippedCount}/14</strong></span>
                          <span><small>OURO</small><strong>${V(c.gold)}</strong></span>
                        </div>

                        <div class="armory-card-foot">
                          <span class="armory-seen">Salvo: ${Ae(c.lastSeen)}</span>
                          <div class="armory-card-actions">
                            <button type="button" class="btn btn-ghost btn-xs" data-copy-char="${z(c.name)}" title="Copiar link compartilhável">${o("link",12)} Link</button>
                            <button type="button" class="btn btn-primary btn-xs" data-open-char="${z(c.name)}">${o("cube",12)} Ficha 3D</button>
                          </div>
                        </div>
                      </article>
                    `).join("")}
                  </div>`}
      </div>
    `,q.querySelectorAll("img[data-head-icon]").forEach(c=>{const S=Number(c.dataset.headIcon)||1,y=Math.max(1,Math.min(4,S));ve(a.config.apiBaseUrl,`texture/ui/HEAD/${y}.tga`).then(_=>{_&&!U&&(c.src=_)})}),q.querySelector('[data-action="play"]')?.addEventListener("click",a.onGoPlay),q.querySelector('[data-action="go-play-create"]')?.addEventListener("click",()=>a.onLaunchGame()),q.querySelector('[data-action="admin"]')?.addEventListener("click",()=>a.onOpenAdmin?.()),q.querySelector('[data-action="logout"]')?.addEventListener("click",a.onLogout),q.querySelector('[data-action="refresh"]')?.addEventListener("click",a.onRefreshStatus),q.querySelectorAll("[data-copy-char]").forEach(c=>{c.addEventListener("click",S=>{S.stopPropagation();const y=c.dataset.copyChar;y&&R(y)})}),q.querySelectorAll("[data-open-char]").forEach(c=>{c.addEventListener("click",S=>{S.stopPropagation();const y=c.dataset.openChar;y&&A(y,!0)})}),q.querySelectorAll("[data-char-card]").forEach(c=>{c.addEventListener("click",()=>{const S=c.dataset.charCard;S&&A(S,!0)})})}function A(I,c){f=I,c&&a.onSelectChar?.(I);const S=m.find(y=>y.name.toLowerCase()===I.toLowerCase());if(S){C(S);return}w?.(),w=null,q.innerHTML=`<div class="glass-panel armory-loading">Carregando ficha 3D de <strong>${z(I)}</strong>...</div>`,t.getCharacter(I).then(y=>{U||f?.toLowerCase()!==I.toLowerCase()||C(y)}).catch(y=>{U||(q.innerHTML=`
          <div class="glass-panel armory-empty">
            <p><strong>Personagem não encontrado:</strong> ${z(I)}</p>
            <p class="muted">${z(y.message)}</p>
            <button type="button" class="btn btn-primary btn-sm" data-act="back-acc">← Voltar para Minha Conta</button>
          </div>
        `,q.querySelector('[data-act="back-acc"]')?.addEventListener("click",()=>{f=null,a.onSelectChar?.(null),T()}))})}function C(I){w?.(),w=ua(q,{apiBaseUrl:a.config.apiBaseUrl,character:I,buildShareUrl:a.buildShareUrl,backLabel:"← Voltar para Minha Conta",onBack:()=>{f=null,a.onSelectChar?.(null),T()},onLaunchGame:a.status.online?c=>a.onLaunchGame(c):void 0,onToast:D})}f?A(f,!1):T();const M=a.auth.sessionToken;return M?t.listMyCharacters(M).then(I=>{if(!U)if(m=I.characters||[],h=!1,d=null,f){const c=m.find(S=>S.name.toLowerCase()===f.toLowerCase());c&&C(c)}else T()}).catch(I=>{U||(h=!1,d=I.message,f||T())}):(h=!1,f||T()),{element:s,dispose(){U=!0,k&&window.clearTimeout(k),w?.(),w=null}}}function z(a){return String(a??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}const ja=[{label:"Argent City",map:"garner",x:222300,y:278500},{label:"Shaitan City",map:"magicsea",x:84e3,y:359300},{label:"Icicle Castle",map:"darkblue",x:131800,y:51e3},{label:"Arquipélago",map:"arquipelago",x:68700,y:68700}];function v(a){return String(a??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function J(a){if(!a)return"—";const e=new Date(a);return Number.isNaN(e.getTime())?String(a).slice(0,19).replace("T"," "):e.toLocaleString("pt-BR",{day:"2-digit",month:"2-digit",year:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit"})}function na(a){const e=Math.max(0,Math.floor(a||0)),t=Math.floor(e/3600),s=Math.floor(e%3600/60);return t>0?`${t}h ${s}m`:s>0?`${s}m ${e%60}s`:`${e}s`}function Ha(a){const e=document.createElement("section");e.className="portal-section admin-section";let t=a.initialSubTab||"overview",s=null,r=[],p="",m="all",h=null,d=null,f="logins",w="all",k="",U="",q="",B=null,D=null,R=[],T=null,A="",C=[],M=0,I=0;e.innerHTML=`
    <div class="admin-topbar glass-panel">
      <div class="admin-title-block">
        <span class="eyebrow-pill">Central de Comando · GM &amp; Operações</span>
        <h2>${o("shieldCheck",14)} Painel Administrativo</h2>
        <p class="muted">Logado como <strong>${v(a.user.displayName)}</strong> (<code class="mono-sm">${v(a.user.gameAccount)}</code> · GM ${a.user.gmLevel})</p>
      </div>
      <div class="admin-topbar-actions">
        <button type="button" class="btn btn-ghost btn-sm" data-act="refresh-all">↻ Atualizar</button>
      </div>
    </div>

    <div class="admin-subnav" role="tablist">
      <button type="button" class="admin-subtab${t==="overview"?" active":""}" data-sub="overview">${o("barChart",14)} Visão Geral</button>
      <button type="button" class="admin-subtab${t==="players"?" active":""}" data-sub="players">${o("users",14)} Jogadores &amp; Contas</button>
      <button type="button" class="admin-subtab${t==="debug"?" active":""}" data-sub="debug">${o("zap",14)} Rates &amp; Debug</button>
      <button type="button" class="admin-subtab${t==="logs"?" active":""}" data-sub="logs">${o("scroll",14)} Logs Gerais &amp; Jogador</button>
      <button type="button" class="admin-subtab${t==="server"?" active":""}" data-sub="server">${o("server",14)} Servidor</button>
      <button type="button" class="admin-subtab${t==="announcements"?" active":""}" data-sub="announcements">${o("megaphone",14)} Anúncios</button>
    </div>

    <div class="admin-toast hidden" data-ref="toast"></div>
    <div class="admin-stage" data-ref="stage">
      <div class="glass-panel admin-loading">Carregando telemetria do servidor...</div>
    </div>
  `;const c=e.querySelector('[data-ref="stage"]'),S=e.querySelector('[data-ref="toast"]');function y(i,l="ok"){S.textContent=i,S.className=`admin-toast ${l}`,I&&window.clearTimeout(I),I=window.setTimeout(()=>{S.classList.add("hidden")},4200)}function _(i){t=i,e.querySelectorAll("[data-sub]").forEach(l=>{l.classList.toggle("active",l.dataset.sub===i)}),a.onSubTabChange?.(i),O()}e.querySelectorAll("[data-sub]").forEach(i=>{i.addEventListener("click",()=>{const l=i.dataset.sub;l&&_(l)})}),e.querySelector('[data-act="refresh-all"]')?.addEventListener("click",()=>{O()});async function O(){try{if(t==="overview")s=await a.api.getOverview(),ee();else if(t==="players")r=(await a.api.listPlayers(p,m)).players||[],h&&(d=await a.api.getPlayerDetail(h).catch(()=>null)),X();else if(t==="debug"){const[i,l,n]=await Promise.all([a.api.getServerRates(),a.api.listPlayers("","all"),a.api.searchGameItems(A,24)]);T=i.rates,r=l.players||[],C=n.items||[],re()}else t==="logs"?(w==="player"?q.trim()&&(D=await a.api.getPlayerLogs(q.trim())):(B=await a.api.getGeneralLogs({source:w,file:k,q:U,limit:150}),!k&&B.serverFiles?.length&&(k=B.serverFiles[0].id)),ie()):t==="server"?(s=await a.api.getOverview(),ce()):t==="announcements"&&(R=(await a.api.listAnnouncements()).announcements||[],ae())}catch(i){const l=i instanceof Error?i.message:String(i);y(`Erro: ${l}`,"err"),c.innerHTML=`<div class="glass-panel admin-error-box">${o("alert",14)} ${v(l)}</div>`}}async function $(i){h=i,f="logins",t="players",e.querySelectorAll("[data-sub]").forEach(l=>{l.classList.toggle("active",l.dataset.sub==="players")});try{const[l,n]=await Promise.all([a.api.listPlayers(p,m),a.api.getPlayerDetail(i)]);r=l.players||[],d=n,X()}catch(l){y(`Erro ao carregar dossiê: ${l instanceof Error?l.message:String(l)}`,"err")}}function ee(){const i=s;if(!i)return;const l=i.processes.reduce((n,b)=>n+(b.ramMb||0),0);c.innerHTML=`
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
          <small>${l.toFixed(1)} MB RAM total</small>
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
            <h3>${o("dot",10,"ico-online")} Jogadores Online Agora (${i.onlinePlayers.length})</h3>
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
                            <button type="button" class="btn btn-ghost btn-xs" data-inspect="${v(n.gameAccount)}">${o("search",13)} Dossiê</button>
                            <button type="button" class="btn btn-danger btn-xs" data-quick-kick="${v(n.gameAccount)}">${o("zap",14)} Kick</button>
                          </td>
                        </tr>
                      `).join("")}
                    </tbody>
                  </table>
                </div>`}
        </article>

        <article class="glass-panel admin-card">
          <div class="admin-card-head">
            <h3>${o("server",14)} Status dos Executáveis</h3>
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
            <h3>${o("shieldCheck",14)} Últimas Ações de Auditoria</h3>
          </div>
          <div class="admin-feed">
            ${i.recentAudit.length===0?'<p class="muted admin-empty">Nenhuma ação administrativa registrada ainda.</p>':i.recentAudit.map(n=>`
                  <div class="admin-feed-row">
                    <div class="admin-feed-head">
                      <span class="badge badge-gold">${v(n.action)}</span>
                      <span class="muted">${J(n.createdAt)}</span>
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
            <h3>${o("zap",14)} Eventos em Tempo Real (Gateway)</h3>
          </div>
          <div class="admin-feed">
            ${i.recentEvents.length===0?'<p class="muted admin-empty">Sem eventos recentes.</p>':i.recentEvents.map(n=>`
                  <div class="admin-feed-row lvl-${v(n.level)}">
                    <div class="admin-feed-head">
                      <span class="badge badge-${n.level==="error"?"red":n.level==="warn"?"gold":"teal"}">${v(n.category)}</span>
                      <span class="muted">${J(n.ts)}</span>
                    </div>
                    <div class="admin-feed-body">${v(n.message)} ${n.ip?`<span class="muted mono-sm">(${v(n.ip)})</span>`:""}</div>
                  </div>
                `).join("")}
          </div>
        </article>
      </div>
    `,c.querySelectorAll("[data-inspect]").forEach(n=>{n.addEventListener("click",()=>{const b=n.getAttribute("data-inspect");b&&$(b)})}),c.querySelectorAll("[data-quick-kick]").forEach(n=>{n.addEventListener("click",async()=>{const b=n.getAttribute("data-quick-kick");if(b)try{await a.api.kickPlayer(b,"Kick rápido via Dashboard"),y(`Jogador ${b} desconectado com sucesso.`),O()}catch(L){y(L instanceof Error?L.message:String(L),"err")}})})}function X(){c.innerHTML=`
      <div class="glass-panel admin-toolbar">
        <input type="search" class="admin-input" data-ref="playerSearch" placeholder="Buscar por conta, nome Discord/Google, e-mail, IP ou personagem..." value="${v(p)}" />
        <div class="admin-filter-pills">
          ${["all","online","banned","admins"].map(n=>`
            <button type="button" class="admin-pill${m===n?" active":""}" data-pfilter="${n}">
              ${n==="all"?"Todos":n==="online"?`${o("dot",10,"ico-online")} Online`:n==="banned"?`${o("ban",12)} Banidos`:`${o("crown",12)} Admins/GMs`}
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
                        <td class="muted">${J(n.lastLogin)}</td>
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
    `;const i=c.querySelector('[data-ref="playerSearch"]');let l=0;i?.addEventListener("input",()=>{p=i.value,window.clearTimeout(l),l=window.setTimeout(()=>void O(),260)}),c.querySelectorAll("[data-pfilter]").forEach(n=>{n.addEventListener("click",()=>{m=n.dataset.pfilter||"all",O()})}),c.querySelectorAll("[data-open-dossier]").forEach(n=>{n.addEventListener("click",()=>{const b=n.getAttribute("data-open-dossier");b&&$(b)})}),d&&ne(d)}function se(i){const l=i.player;return`
      <aside class="glass-panel admin-dossier">
        <div class="admin-card-head">
          <div>
            <h3>${o("user",14)} ${v(l.displayName)}</h3>
            <span class="mono-sm muted">${v(l.gameAccount)} · ${v(l.provider)} · ID #${l.accountId}</span>
          </div>
          <button type="button" class="btn btn-ghost btn-xs" data-act="close-dossier">${o("x",13)}</button>
        </div>

        <div class="admin-dossier-meta">
          <div><span>Status</span><strong>${l.banned?`${o("ban",12)} BANIDO`:l.online?`${o("dot",10,"ico-online")} ONLINE`:"Offline"}</strong></div>
          <div><span>Último IP</span><strong class="mono-sm">${v(l.lastIp||"—")}</strong></div>
          <div><span>Tempo Jogado</span><strong>${na(l.totalPlaySeconds)}</strong></div>
          <div><span>IMP / Crédito</span><strong>${l.imp} / ${l.credit}</strong></div>
          ${l.email?`<div><span>E-mail</span><strong class="mono-sm">${v(l.email)}</strong></div>`:""}
          ${l.banReason?`<div><span>Motivo Ban</span><strong style="color:#ff9aa6">${v(l.banReason)}</strong></div>`:""}
        </div>

        <div class="admin-box">
          <h4>${o("crown",13)} Cargo &amp; Permissão de Admin / GM</h4>
          <div class="admin-inline-form">
            <select class="admin-input" data-ref="roleSelect">
              <option value="user" ${l.role==="user"?"selected":""}>Jogador (user)</option>
              <option value="mod" ${l.role==="mod"?"selected":""}>Moderador (mod)</option>
              <option value="admin" ${l.role==="admin"?"selected":""}>Administrador (admin)</option>
            </select>
            <input type="number" class="admin-input admin-input-sm" data-ref="gmInput" min="0" max="99" value="${l.gmLevel}" title="GM Level (0-99)" />
            <button type="button" class="btn btn-primary btn-xs" data-act="save-role">Salvar Cargo</button>
          </div>
        </div>

        <div class="admin-box">
          <h4>${o("scale",14)} Moderação Imediata</h4>
          <input type="text" class="admin-input" data-ref="modReason" placeholder="Motivo do kick ou banimento (opcional)" value="${v(l.banReason||"")}" />
          <div class="admin-mod-buttons">
            <button type="button" class="btn btn-ghost btn-xs" data-act="kick-player">${o("zap",14)} Kickar Agora</button>
            <button type="button" class="btn btn-ghost btn-xs" data-act="unlock-player">${o("unlock",13)} Destravar Sessão</button>
            ${l.banned?`<button type="button" class="btn btn-primary btn-xs" data-act="unban-player">${o("check",13)} Desbanir Conta</button>`:`<button type="button" class="btn btn-danger btn-xs" data-act="ban-player">${o("ban",13)} Banir Conta</button>`}
          </div>
        </div>

        <div class="admin-box">
          <h4>${o("swords",14)} Personagens (${l.characters.length})</h4>
          ${l.characters.length===0?'<p class="muted">Nenhum personagem nesta conta.</p>':l.characters.map(n=>Q(n)).join("")}
        </div>

        <div class="admin-box">
          <div class="admin-card-head" style="margin-bottom:8px;">
            <h4>${o("fileText",14)} Logs Individuais do Jogador</h4>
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
          ${ja.map(l=>`<button type="button" class="admin-tp-btn" data-tp-char="${i.id}" data-tp-map="${l.map}" data-tp-x="${l.x}" data-tp-y="${l.y}">${o("mapPin",12)} ${l.label}</button>`).join("")}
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
          ${i.deleted?`<button type="button" class="btn btn-ghost btn-xs" data-restore-char="${i.id}">${o("refresh",13)} Restaurar Personagem</button>`:""}
        </div>
      </div>
    `}function Y(i){if(f==="logins")return i.logs.logins.length===0?'<p class="muted">Sem registros de login no SQL.</p>':i.logs.logins.map(n=>`
          <div class="admin-log-line">
            <span class="badge badge-teal">LOGIN</span>
            <span>${J(n.loginTime)} → ${n.logoutTime?J(n.logoutTime):"<strong>Ativo</strong>"}</span>
            <span class="mono-sm muted">${v(n.ip)}</span>
          </div>
        `).join("");if(f==="audit")return i.logs.audit.length===0?'<p class="muted">Sem ações administrativas nesta conta.</p>':i.logs.audit.map(n=>`
          <div class="admin-log-line">
            <span class="badge badge-gold">${v(n.action)}</span>
            <span>${J(n.createdAt)} · <strong>${v(n.actorName||n.actorAccount)}</strong>: ${v(n.details||"")}</span>
          </div>
        `).join("");const l=[...i.logs.gateway.map(n=>({tag:`GW/${n.category}`,text:`[${J(n.ts)}] ${n.message}`})),...i.logs.serverFiles.map(n=>({tag:n.file,text:n.text}))];return l.length===0?'<p class="muted">Nenhuma ocorrência encontrada nos logs dos servidores.</p>':l.map(n=>`
        <div class="admin-log-line mono-sm">
          <span class="badge badge-blue">${v(n.tag)}</span>
          <span>${v(n.text)}</span>
        </div>
      `).join("")}function ne(i){const l=i.player.gameAccount,n=c.querySelector('[data-ref="roleSelect"]'),b=c.querySelector('[data-ref="gmInput"]'),L=c.querySelector('[data-ref="modReason"]');n?.addEventListener("change",()=>{b&&(n.value==="admin"?b.value="99":n.value==="mod"?b.value="50":b.value="0")}),c.querySelector('[data-act="close-dossier"]')?.addEventListener("click",()=>{h=null,d=null,X()}),c.querySelector('[data-act="save-role"]')?.addEventListener("click",async()=>{try{const x=n?.value||"user",G=Number(b?.value||0);await a.api.setPlayerRole(l,x,G),y(`Cargo de ${l} atualizado para ${x.toUpperCase()} (GM ${G}).`),await $(l)}catch(x){y(x instanceof Error?x.message:String(x),"err")}}),c.querySelector('[data-act="kick-player"]')?.addEventListener("click",async()=>{try{await a.api.kickPlayer(l,L?.value||""),y(`Jogador ${l} kickado com sucesso.`),await $(l)}catch(x){y(x instanceof Error?x.message:String(x),"err")}}),c.querySelector('[data-act="unlock-player"]')?.addEventListener("click",async()=>{try{await a.api.unlockPlayer(l),y(`Sessão de ${l} destravada (login_status=0).`),await $(l)}catch(x){y(x instanceof Error?x.message:String(x),"err")}}),c.querySelector('[data-act="ban-player"]')?.addEventListener("click",async()=>{try{await a.api.setPlayerBan(l,!0,L?.value||"Banido pela administração"),y(`Conta ${l} BANIDA e desconectada.`),await $(l)}catch(x){y(x instanceof Error?x.message:String(x),"err")}}),c.querySelector('[data-act="unban-player"]')?.addEventListener("click",async()=>{try{await a.api.setPlayerBan(l,!1,""),y(`Banimento de ${l} removido.`),await $(l)}catch(x){y(x instanceof Error?x.message:String(x),"err")}}),c.querySelectorAll("[data-tp-char]").forEach(x=>{x.addEventListener("click",async()=>{const G=Number(x.getAttribute("data-tp-char")),P=x.getAttribute("data-tp-map")||"garner",u=Number(x.getAttribute("data-tp-x")),g=Number(x.getAttribute("data-tp-y"));try{await a.api.updateCharacter(G,{map:P,x:u,y:g}),y(`Personagem #${G} teleportado para ${P} (${u}, ${g}).`),await $(l)}catch(N){y(N instanceof Error?N.message:String(N),"err")}})}),c.querySelectorAll("[data-save-char]").forEach(x=>{x.addEventListener("click",async()=>{const G=Number(x.getAttribute("data-save-char")),P=x.closest("[data-char-id]");if(!P)return;const u={};P.querySelectorAll("[data-cf]").forEach(g=>{const N=g.getAttribute("data-cf");N&&(u[N]=Number(g.value))});try{await a.api.updateCharacter(G,u),y(`Atributos do personagem #${G} atualizados no banco de dados.`),await $(l)}catch(g){y(g instanceof Error?g.message:String(g),"err")}})}),c.querySelectorAll("[data-restore-char]").forEach(x=>{x.addEventListener("click",async()=>{const G=Number(x.getAttribute("data-restore-char"));try{await a.api.updateCharacter(G,{deleted:0}),y(`Personagem #${G} restaurado.`),await $(l)}catch(P){y(P instanceof Error?P.message:String(P),"err")}})}),c.querySelectorAll("[data-dlog]").forEach(x=>{x.addEventListener("click",()=>{f=x.dataset.dlog||"logins",X()})})}function ie(){const i=B?.serverFiles||[];c.innerHTML=`
      <div class="glass-panel admin-toolbar">
        <div class="admin-filter-pills">
          ${[["all",`${o("fileText",13)} Todos`],["audit",`${o("shieldCheck",13)} Auditoria`],["gateway",`${o("globe",13)} Gateway Ao Vivo`],["logins",`${o("key",13)} Logins SQL`],["server",`${o("server",13)} Arquivos .log`],["player",`${o("search",13)} Por Jogador`]].map(([L,x])=>`<button type="button" class="admin-pill${w===L?" active":""}" data-lsrc="${L}">${x}</button>`).join("")}
        </div>

        <div class="admin-inline-form" style="width:100%;margin-top:8px;">
          ${w==="player"?`
                <input type="search" class="admin-input" data-ref="logsPlayerQ" placeholder="Digite a conta (ex: dc42788024bf) ou nick do personagem (ex: TesteRobert)..." value="${v(q)}" />
                <button type="button" class="btn btn-primary btn-sm" data-act="run-player-logs">Buscar Logs do Jogador</button>
              `:`
                ${w==="server"?`<select class="admin-input" data-ref="logFileSelect" style="max-width:300px;">
                        ${i.map(L=>`<option value="${v(L.id)}" ${L.id===k?"selected":""}>${v(L.id)} (${(L.sizeBytes/1024).toFixed(1)} KB)</option>`).join("")}
                      </select>`:""}
                <input type="search" class="admin-input" data-ref="logsQ" placeholder="Filtrar linhas por texto, IP, ação ou conta..." value="${v(U)}" />
                <button type="button" class="btn btn-primary btn-sm" data-act="run-logs">Filtrar</button>
                <button type="button" class="btn btn-ghost btn-sm" data-act="export-logs">${o("download",13)} Exportar .txt</button>
              `}
        </div>
      </div>

      <article class="glass-panel admin-card">
        ${oe()}
      </article>
    `,c.querySelectorAll("[data-lsrc]").forEach(L=>{L.addEventListener("click",()=>{w=L.dataset.lsrc||"all",O()})});const l=c.querySelector('[data-ref="logsQ"]'),n=c.querySelector('[data-ref="logFileSelect"]'),b=c.querySelector('[data-ref="logsPlayerQ"]');n?.addEventListener("change",()=>{k=n.value,O()}),c.querySelector('[data-act="run-logs"]')?.addEventListener("click",()=>{U=l?.value||"",O()}),l?.addEventListener("keydown",L=>{L.key==="Enter"&&(U=l.value,O())}),c.querySelector('[data-act="run-player-logs"]')?.addEventListener("click",()=>{q=b?.value||"",O()}),b?.addEventListener("keydown",L=>{L.key==="Enter"&&(q=b.value,O())}),c.querySelector('[data-act="export-logs"]')?.addEventListener("click",()=>{const L=K(),x=new Blob([L],{type:"text/plain;charset=utf-8"}),G=URL.createObjectURL(x),P=document.createElement("a");P.href=G,P.download=`arquipelago-logs-${w}-${Date.now()}.txt`,P.click(),URL.revokeObjectURL(G)})}function oe(){if(w==="player"){if(!D)return'<p class="muted admin-empty">Digite uma conta ou nome de personagem acima para ver todos os logs cruzados (Logins SQL + Auditoria + Gateway + Arquivos dos Servidores).</p>';const n=D;return`
        <div class="admin-card-head">
          <h3>${o("search",13)} Resultado para "${v(n.query)}" ${n.matchedAccount?`· Conta <code class="mono-sm">${v(n.matchedAccount)}</code>`:""}</h3>
        </div>
        <div class="admin-logs-stream">
          <h4 class="admin-log-group-title">${o("key",14)} Logins SQL (${n.logs.logins.length})</h4>
          ${n.logs.logins.length===0?'<p class="muted">Nenhum login encontrado.</p>':n.logs.logins.map(b=>`<div class="admin-log-line mono-sm"><span class="badge badge-teal">LOGIN</span><span>${J(b.loginTime)} → ${b.logoutTime?J(b.logoutTime):"ATIVO"} · IP ${v(b.ip)}</span></div>`).join("")}

          <h4 class="admin-log-group-title">${o("shieldCheck",14)} Auditoria (${n.logs.audit.length})</h4>
          ${n.logs.audit.length===0?'<p class="muted">Nenhuma auditoria encontrada.</p>':n.logs.audit.map(b=>`<div class="admin-log-line mono-sm"><span class="badge badge-gold">${v(b.action)}</span><span>[${J(b.createdAt)}] ${v(b.actorName||b.actorAccount)} → ${v(b.targetAccount||"")} ${v(b.details||"")}</span></div>`).join("")}

          <h4 class="admin-log-group-title">${o("globe",14)} Gateway &amp; ${o("server",14)} Arquivos dos Servidores (${n.logs.gateway.length+n.logs.serverFiles.length})</h4>
          ${n.logs.gateway.map(b=>`<div class="admin-log-line mono-sm"><span class="badge badge-blue">GW/${v(b.category)}</span><span>[${J(b.ts)}] ${v(b.message)}</span></div>`).join("")}
          ${n.logs.serverFiles.map(b=>`<div class="admin-log-line mono-sm"><span class="badge badge-muted">${v(b.file)}</span><span>${v(b.text)}</span></div>`).join("")}
        </div>
      `}const i=B;if(!i)return'<p class="muted admin-empty">Carregando logs...</p>';const l=[];return(w==="all"||w==="audit")&&l.push(`
        <h4 class="admin-log-group-title">${o("shieldCheck",14)} Auditoria Administrativa (${i.audit.length})</h4>
        ${i.audit.length===0?'<p class="muted">Nenhum registro de auditoria.</p>':i.audit.map(n=>`<div class="admin-log-line mono-sm"><span class="badge badge-gold">${v(n.action)}</span><span>[${J(n.createdAt)}] <strong>${v(n.actorName||n.actorAccount)}</strong> ${n.targetAccount?`→ ${v(n.targetAccount)}`:""} ${n.targetChar?`(${v(n.targetChar)})`:""} ${v(n.details||"")}</span></div>`).join("")}
      `),(w==="all"||w==="gateway")&&l.push(`
        <h4 class="admin-log-group-title">${o("globe",14)} Gateway em Tempo Real (${i.gateway.length})</h4>
        ${i.gateway.length===0?'<p class="muted">Sem eventos de gateway.</p>':i.gateway.map(n=>`<div class="admin-log-line mono-sm"><span class="badge badge-${n.level==="error"?"red":n.level==="warn"?"gold":"teal"}">${v(n.category)}</span><span>[${J(n.ts)}] ${v(n.message)} ${n.ip?`(${v(n.ip)})`:""}</span></div>`).join("")}
      `),(w==="all"||w==="logins")&&l.push(`
        <h4 class="admin-log-group-title">${o("key",14)} Logins / Sessões SQL (${i.logins.length})</h4>
        ${i.logins.length===0?'<p class="muted">Sem logins no filtro atual.</p>':i.logins.map(n=>`<div class="admin-log-line mono-sm"><span class="badge badge-teal">${v(n.gameAccount)}</span><span>${J(n.loginTime)} → ${n.logoutTime?J(n.logoutTime):"ATIVO"} · IP ${v(n.ip)}</span></div>`).join("")}
      `),w==="server"&&l.push(`
        <h4 class="admin-log-group-title">${o("server",14)} ${v(k||"Log do Servidor")} (${i.serverLines.length} linhas)</h4>
        ${i.serverLines.length===0?'<p class="muted">Arquivo vazio ou sem correspondências.</p>':i.serverLines.map(n=>`<div class="admin-log-line mono-sm"><span>${v(n.text)}</span></div>`).join("")}
      `),`<div class="admin-logs-stream">${l.join("")}</div>`}function K(){const i=B;if(!i)return"";const l=[];for(const n of i.audit)l.push(`[AUDIT] [${n.createdAt}] ${n.action} ${n.actorAccount} -> ${n.targetAccount||""} ${n.details||""}`);for(const n of i.gateway)l.push(`[GW/${n.category}] [${n.ts}] ${n.message}`);for(const n of i.logins)l.push(`[LOGIN] ${n.gameAccount} ${n.loginTime} -> ${n.logoutTime||"ACTIVE"} IP=${n.ip}`);for(const n of i.serverLines)l.push(`[${n.file}] ${n.text}`);return l.join(`
`)}function ce(){const i=s;i&&(c.innerHTML=`
      <div class="admin-two-col">
        <article class="glass-panel admin-card">
          <div class="admin-card-head">
            <h3>${o("server",14)} Processos do Servidor Ativos (${i.processes.length})</h3>
          </div>
          <div class="admin-table-wrap">
            <table class="admin-table">
              <thead><tr><th>Processo</th><th>PID</th><th>RAM</th><th>CPU</th><th>Iniciado</th></tr></thead>
              <tbody>
                ${i.processes.map(l=>`
                  <tr>
                    <td><span class="status-dot online-dot"></span> <strong>${v(l.name)}.exe</strong></td>
                    <td class="mono-sm">${l.pid}</td>
                    <td>${l.ramMb} MB</td>
                    <td>${l.cpuSec}s</td>
                    <td class="muted">${J(l.started)}</td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        </article>

        <article class="glass-panel admin-card">
          <div class="admin-card-head">
            <h3>${o("settings",14)} Controle de Reinicialização</h3>
          </div>
          <p class="muted" style="margin:0 0 14px;">
            Todas as ações são gravadas na auditoria do sistema. Use com cuidado quando houver jogadores online.
          </p>
          <div class="admin-server-actions">
            <button type="button" class="btn btn-ghost" data-srv-act="restart_gate">↻ Reiniciar GateServer</button>
            <button type="button" class="btn btn-ghost" data-srv-act="restart_game">↻ Reiniciar GameServers (00 / 01 / 02)</button>
            <button type="button" class="btn btn-danger" data-srv-act="restart_all">${o("alert",14)} Reiniciar Stack Completa do Jogo</button>
          </div>
        </article>
      </div>
    `,c.querySelectorAll("[data-srv-act]").forEach(l=>{l.addEventListener("click",async()=>{const n=l.getAttribute("data-srv-act");if(n&&window.confirm(`Confirmar ação "${n}" no servidor do jogo?`)){l.disabled=!0;try{await a.api.controlServer(n),y(`Comando ${n} executado com sucesso.`),window.setTimeout(()=>void O(),2500)}catch(b){y(b instanceof Error?b.message:String(b),"err")}finally{l.disabled=!1}}})}))}function ae(){c.innerHTML=`
      <div class="admin-two-col">
        <article class="glass-panel admin-card">
          <div class="admin-card-head"><h3>${o("plus",14)} Publicar Novo Anúncio no Portal</h3></div>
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
            <button type="submit" class="btn btn-primary">${o("megaphone",14)} Publicar Agora</button>
          </form>
        </article>

        <article class="glass-panel admin-card">
          <div class="admin-card-head"><h3>${o("newspaper",14)} Anúncios Publicados (${R.length})</h3></div>
          <div class="admin-feed">
            ${R.map(l=>`
              <div class="admin-feed-row">
                <div class="admin-feed-head">
                  <span><span class="badge badge-${v(l.tagKind)}">${v(l.tag)}</span> <strong>${v(l.title)}</strong></span>
                  ${l.id?`<button type="button" class="btn btn-danger btn-xs" data-del-ann="${l.id}">${o("trash",13)}</button>`:""}
                </div>
                <div class="admin-feed-body muted">${v(l.summary)}</div>
              </div>
            `).join("")}
          </div>
        </article>
      </div>
    `;const i=c.querySelector('[data-ref="annForm"]');i?.addEventListener("submit",async l=>{l.preventDefault();const n=new FormData(i),b=String(n.get("highlights")||"").split(/\r?\n/).map(L=>L.trim()).filter(Boolean);try{await a.api.createAnnouncement({tag:String(n.get("tag")||"NOVIDADE"),tagKind:String(n.get("tagKind")||"gold"),dateLabel:String(n.get("dateLabel")||""),title:String(n.get("title")||""),summary:String(n.get("summary")||""),highlights:b}),y("Anúncio publicado ao vivo no portal!"),await O()}catch(L){y(L instanceof Error?L.message:String(L),"err")}}),c.querySelectorAll("[data-del-ann]").forEach(l=>{l.addEventListener("click",async()=>{const n=Number(l.getAttribute("data-del-ann"));if(n)try{await a.api.deleteAnnouncement(n),y(`Anúncio #${n} removido.`),await O()}catch(b){y(b instanceof Error?b.message:String(b),"err")}})})}function re(){const i=T||{exp:1,teamExp:1,drop:1,shipExp:1,fairyExp:1,missionGold:1,resource:1,maxLevel:80,extraExpMult:1,noDeathPenalty:!1,freeGuildCreate:!1,noticeSeq:0,noticeText:"",updatedBy:"Sistema",updatedAt:null},l=[];for(const u of r)for(const g of u.characters||[])g.deleted||l.push({id:g.id,name:g.name,level:g.level,job:g.job,account:u.gameAccount});l.sort((u,g)=>g.level-u.level||u.name.localeCompare(g.name)),!M&&l.length>0&&(M=l[0].id);const n=Math.round(i.exp*i.extraExpMult*100)/100,b=[{label:"1× Oficial",exp:1,teamExp:1,drop:1,shipExp:1,fairyExp:1,missionGold:1,resource:1,extraExpMult:1},{label:"2× Weekend",exp:2,teamExp:2,drop:1.5,shipExp:2,fairyExp:2,missionGold:2,resource:1.5,extraExpMult:1},{label:"5× Evento",exp:5,teamExp:5,drop:3,shipExp:5,fairyExp:5,missionGold:3,resource:3,extraExpMult:1},{label:"10× Fast",exp:10,teamExp:10,drop:5,shipExp:10,fairyExp:10,missionGold:5,resource:5,extraExpMult:1},{label:"50× Turbo",exp:50,teamExp:50,drop:10,shipExp:25,fairyExp:25,missionGold:10,resource:10,extraExpMult:1},{label:"100× Debug",exp:100,teamExp:100,drop:20,shipExp:50,fairyExp:50,missionGold:20,resource:20,extraExpMult:1},{label:"500× Max",exp:500,teamExp:500,drop:50,shipExp:100,fairyExp:100,missionGold:50,resource:50,extraExpMult:1}];c.innerHTML=`
      <div class="admin-two-col">
        <!-- Live Multipliers Form -->
        <article class="glass-panel admin-card">
          <div class="admin-card-head">
            <div>
              <h3>${o("zap",14)} Multiplicadores do Servidor (Ao Vivo)</h3>
              <p class="muted" style="margin:2px 0 0;font-size:0.78rem">
                Hot-reload automático nos GameServers em até 5s · Última atualização: <strong>${v(i.updatedBy)}</strong> (${J(i.updatedAt)})
              </p>
            </div>
            <span class="badge badge-gold">EXP Efetivo: ${n}×</span>
          </div>

          <div class="admin-preset-bar">
            ${b.map((u,g)=>`<button type="button" class="btn btn-ghost btn-xs" data-rate-preset="${g}">${v(u.label)}</button>`).join("")}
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
                <span><strong>${o("shieldCheck",14)} Sem Penalidade de Morte</strong> <small class="muted">(0% perda de EXP ao morrer — ideal para testes/debug)</small></span>
              </label>
              <label class="admin-check-row">
                <input type="checkbox" name="freeGuildCreate"${i.freeGuildCreate?" checked":""} />
                <span><strong>${o("castle",14)} Criação de Guilda Livre (Debug)</strong> <small class="muted">(dispensa nível 40, ouro e itens para testar guildas)</small></span>
              </label>
              <label class="admin-check-row">
                <input type="checkbox" name="announceInGame" checked />
                <span><strong>${o("megaphone",14)} Anunciar mudança no chat global do jogo</strong> <small class="muted">(exibe aviso dourado para todos online)</small></span>
              </label>
            </div>

            <div class="admin-inline-actions">
              <button type="submit" class="btn btn-primary">${o("save",14)} Aplicar Rates Ao Vivo</button>
              <button type="button" class="btn btn-ghost btn-sm" data-act="reset-rates-1x">↺ Restaurar Padrão 1×</button>
            </div>
          </form>
        </article>

        <!-- Live Broadcast + Quick Character Debug Presets -->
        <div class="admin-stack-col">
          <article class="glass-panel admin-card">
            <div class="admin-card-head">
              <h3>${o("megaphone",14)} Broadcast Ao Vivo no Jogo (Notice)</h3>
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
              <h3>${o("flask",14)} Presets Rápidos de Debug por Personagem</h3>
            </div>
            <p class="muted" style="font-size:0.8rem;margin:0 0 8px">
              Aplique ajustes instantâneos em qualquer personagem para testar classes, builds ou economia (reentre com o personagem se ele estiver online).
            </p>
            <div class="admin-inline-form" style="margin-bottom:10px">
              <select class="admin-input" data-ref="debugCharSelect" style="flex:1">
                ${l.length===0?'<option value="0">Nenhum personagem disponível</option>':l.map(u=>`<option value="${u.id}"${u.id===M?" selected":""}>${v(u.name)} — Nv.${u.level} ${v(u.job)} (${v(u.account)})</option>`).join("")}
              </select>
            </div>
            <div class="admin-debug-preset-grid">
              <button type="button" class="btn btn-primary btn-xs" data-debug-preset="boost_lv80">${o("zap",14)} Boost Teste Lv80 + 10M + 999 IMP</button>
              <button type="button" class="btn btn-ghost btn-xs" data-debug-preset="add_10_levels">${o("zap",13)} +10 Níveis (+15 AP / +10 TP)</button>
              <button type="button" class="btn btn-ghost btn-xs" data-debug-preset="add_1m_gold">${o("coins",13)} +1.000.000 Ouro</button>
              <button type="button" class="btn btn-ghost btn-xs" data-debug-preset="add_500_imp">${o("sparkles",13)} +500 IMP</button>
              <button type="button" class="btn btn-ghost btn-xs" data-debug-preset="full_hp_sp">${o("heart",13)} Full HP / SP</button>
              <button type="button" class="btn btn-danger btn-xs" data-debug-preset="reset_stats_refund_ap">${o("refresh",13)} Resetar Atributos (Devolver AP)</button>
            </div>
          </article>
        </div>
      </div>

      <!-- ItemInfo.txt Search & GM Command Helper -->
      <article class="glass-panel admin-card" style="margin-top:14px">
        <div class="admin-card-head">
          <div>
            <h3>${o("search",13)} Buscador de Itens &amp; Comandos GM (ItemInfo.txt)</h3>
            <p class="muted" style="font-size:0.78rem;margin:2px 0 0">Busque qualquer item por ID ou nome e copie o comando GM <code>&amp;make ID QTD</code> para spawnar dentro do jogo.</p>
          </div>
          <div class="admin-inline-form">
            <input type="search" class="admin-input" data-ref="itemSearchInput" placeholder="Buscar item (ex: Sword, 831, Fairy)..." value="${v(A)}" />
            <button type="button" class="btn btn-primary btn-xs" data-act="search-items">Buscar</button>
          </div>
        </div>
        <div class="admin-items-grid" data-ref="itemsGrid">
          ${C.map(u=>`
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
    `,a.apiBaseUrl&&c.querySelectorAll("img[data-gm-icon]").forEach(u=>{da(u,a.apiBaseUrl,u.dataset.gmIcon||"")});const L=c.querySelector('[data-ref="ratesForm"]');c.querySelectorAll("[data-rate-preset]").forEach(u=>{u.addEventListener("click",()=>{const g=b[Number(u.dataset.ratePreset)];if(!(!g||!L)){for(const[N,W]of Object.entries(g)){if(N==="label")continue;const le=L.elements.namedItem(N);le&&(le.value=String(W))}y(`Preset "${g.label}" preenchido! Clique em "Aplicar Rates Ao Vivo" para ativar.`)}})}),L?.addEventListener("submit",async u=>{u.preventDefault();const g=new FormData(L);try{const N=await a.api.updateServerRates({exp:Number(g.get("exp")),teamExp:Number(g.get("teamExp")),drop:Number(g.get("drop")),shipExp:Number(g.get("shipExp")),fairyExp:Number(g.get("fairyExp")),missionGold:Number(g.get("missionGold")),resource:Number(g.get("resource")),extraExpMult:Number(g.get("extraExpMult")),maxLevel:Number(g.get("maxLevel")),noDeathPenalty:g.get("noDeathPenalty")==="on",freeGuildCreate:g.get("freeGuildCreate")==="on",announceInGame:g.get("announceInGame")==="on"});T=N.rates,y(`Rates atualizados ao vivo! (EXP ${N.rates.exp}× · Drop ${N.rates.drop}×)`),re()}catch(N){y(N instanceof Error?N.message:String(N),"err")}}),c.querySelector('[data-act="reset-rates-1x"]')?.addEventListener("click",async()=>{try{T=(await a.api.updateServerRates({exp:1,teamExp:1,drop:1,shipExp:1,fairyExp:1,missionGold:1,resource:1,extraExpMult:1,maxLevel:80,noDeathPenalty:!1,freeGuildCreate:!1,announceInGame:!0})).rates,y("Rates restaurados para o padrão 1× oficial!"),re()}catch(u){y(u instanceof Error?u.message:String(u),"err")}});const x=c.querySelector('[data-ref="broadcastForm"]');x?.addEventListener("submit",async u=>{u.preventDefault();const g=new FormData(x),N=String(g.get("message")||"").trim();if(N)try{const W=await a.api.sendLiveBroadcast(N);T&&(T.noticeSeq=W.noticeSeq,T.noticeText=W.message),y(`Broadcast #${W.noticeSeq} enviado para os GameServers!`),re()}catch(W){y(W instanceof Error?W.message:String(W),"err")}});const G=c.querySelector('[data-ref="debugCharSelect"]');G?.addEventListener("change",()=>{M=Number(G.value)||0}),c.querySelectorAll("[data-debug-preset]").forEach(u=>{u.addEventListener("click",async()=>{const g=u.dataset.debugPreset;if(!M){y("Selecione um personagem primeiro.","err");return}u.disabled=!0;try{await a.api.applyDebugCharPreset(M,g),y(`Preset "${g}" aplicado ao personagem #${M}!`),await O()}catch(N){y(N instanceof Error?N.message:String(N),"err")}finally{u.disabled=!1}})});const P=async()=>{A=c.querySelector('[data-ref="itemSearchInput"]')?.value.trim()||"";try{C=(await a.api.searchGameItems(A,24)).items||[],re()}catch(g){y(g instanceof Error?g.message:String(g),"err")}};c.querySelector('[data-act="search-items"]')?.addEventListener("click",()=>void P()),c.querySelector('[data-ref="itemSearchInput"]')?.addEventListener("keydown",u=>{u.key==="Enter"&&(u.preventDefault(),P())}),c.querySelectorAll("[data-copy-make]").forEach(u=>{u.addEventListener("click",async()=>{const g=`&make ${u.dataset.copyMake} 1`;try{await navigator.clipboard.writeText(g),y(`Comando "${g}" copiado! Cole no chat do jogo com sua conta GM.`)}catch{window.prompt("Comando GM:",g)}})})}return O(),e}class Fa{constructor(e,t){this.apiBaseUrl=e,this.getToken=t}async request(e,t={}){const s=this.getToken();if(!s)throw new Error("Sessão de administrador não encontrada.");const r={Authorization:`Bearer ${s}`,...t.headers};t.body&&!r["Content-Type"]&&(r["Content-Type"]="application/json");const p=await fetch(`${this.apiBaseUrl}${e}`,{...t,headers:r,cache:"no-store"}),m=await p.json().catch(()=>({}));if(!p.ok)throw new Error(String(m.error??`HTTP ${p.status}`));return m}getOverview(){return this.request("/api/admin/overview")}listPlayers(e="",t="all"){const s=new URLSearchParams;return e&&s.set("q",e),t&&s.set("filter",t),this.request(`/api/admin/players?${s.toString()}`)}getPlayerDetail(e){return this.request(`/api/admin/players/${encodeURIComponent(e)}`)}setPlayerRole(e,t,s){return this.request(`/api/admin/players/${encodeURIComponent(e)}/role`,{method:"POST",body:JSON.stringify({role:t,gmLevel:s})})}setPlayerBan(e,t,s=""){return this.request(`/api/admin/players/${encodeURIComponent(e)}/ban`,{method:"POST",body:JSON.stringify({banned:t,reason:s})})}kickPlayer(e,t=""){return this.request(`/api/admin/players/${encodeURIComponent(e)}/kick`,{method:"POST",body:JSON.stringify({reason:t})})}unlockPlayer(e){return this.request(`/api/admin/players/${encodeURIComponent(e)}/unlock`,{method:"POST",body:JSON.stringify({})})}updateCharacter(e,t){return this.request(`/api/admin/characters/${e}/update`,{method:"POST",body:JSON.stringify(t)})}getGeneralLogs(e={}){const t=new URLSearchParams;return e.source&&t.set("source",e.source),e.file&&t.set("file",e.file),e.q&&t.set("q",e.q),e.limit&&t.set("limit",String(e.limit)),this.request(`/api/admin/logs/general?${t.toString()}`)}getPlayerLogs(e){return this.request(`/api/admin/logs/player/${encodeURIComponent(e)}`)}controlServer(e){return this.request("/api/admin/server/control",{method:"POST",body:JSON.stringify({action:e})})}listAnnouncements(){return this.request("/api/admin/announcements")}createAnnouncement(e){return this.request("/api/admin/announcements",{method:"POST",body:JSON.stringify(e)})}deleteAnnouncement(e){return this.request(`/api/admin/announcements/${e}`,{method:"DELETE"})}getServerRates(){return this.request("/api/admin/rates")}updateServerRates(e){return this.request("/api/admin/rates",{method:"POST",body:JSON.stringify(e)})}sendLiveBroadcast(e){return this.request("/api/admin/debug/broadcast",{method:"POST",body:JSON.stringify({message:e})})}applyDebugCharPreset(e,t){return this.request("/api/admin/debug/char-preset",{method:"POST",body:JSON.stringify({charId:e,preset:t})})}searchGameItems(e,t=40){const s=new URLSearchParams({q:e,limit:String(t)});return this.request(`/api/admin/debug/items?${s.toString()}`)}}async function za(a){if(!a)return[];const e=await fetch(`${a}/api/announcements`,{cache:"no-store"});if(!e.ok)return[];const t=await e.json();return Array.isArray(t.announcements)?t.announcements:[]}const Va=[{tag:"NOVIDADE",tagKind:"gold",dateLabel:"Beta Aberto · 2026",title:"Arquipélago DX9 agora jogável direto do navegador!",summary:"Lançamos o Portal Web e o Cliente Nativo C++ em WebAssembly + WebGL 2 para PC, Android e iOS. Entre com um toque usando Google ou Discord sem baixar instaladores.",highlights:["HUD móvel nativo com joystick 360°, arco de habilidades, poções e menus otimizados","Editor livre de HUD no PC e no celular (posição, tamanho até 220% e rotação horizontal/vertical)","Desempenho suave em 60 FPS com streaming de assets sob demanda"]},{tag:"CROSS-PLAY",tagKind:"teal",dateLabel:"Servidor Unificado",title:"Mesmo mundo entre Cliente PC DX9 e Web Mobile",summary:"Todos os jogadores compartilham exatamente o mesmo servidor oficial em tempo real. Personagens, níveis, equipamentos, chat, missões e combates são sincronizados.",highlights:["Encontre amigos do cliente Windows diretamente em Argent City, Shaitan e Icicle","Chat minimalista, padrão ou imersivo e controle moderno WASD no PC","Keepalive em segundo plano para manter sua sessão estável"]}];function pe(a){return String(a??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function _a(a=""){const e=document.createElement("section");e.className="portal-section";const t=s=>{const r=e.querySelector('[data-ref="newsGrid"]');r&&(r.innerHTML=s.map(p=>`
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
  `,t(Va),a&&za(a).then(s=>{s.length>0&&t(s)}).catch(()=>{}),e}const ia={garner:"Argent City",magicsea:"Shaitan City",darkblue:"Icicle Castle",arquipelago:"Arquipélago",lonetower:"Lone Tower",darkswamp:"Dark Swamp"};function Z(a){return String(a??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function Wa(a){const e=document.createElement("section");e.className="portal-section play-hub-section";const t=a.user.characters||[],s=a.user.provider==="discord"?"Discord":"Google";let r=null;e.innerHTML=`
    <div class="play-hero glass-panel">
      <div class="play-hero-content">
        <div class="play-hero-badges">
          <span class="eyebrow-pill">WebAssembly + WebGL 2 Nativo</span>
          ${a.user.isAdmin?`<span class="badge badge-gold">${o("crown",13)} Administrador</span>`:""}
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
            ${o("play",16)} Entrar no Arquipélago (Jogar Agora)
          </button>
          ${a.user.isAdmin&&a.onOpenAdmin?`<button type="button" class="btn btn-admin" data-action="open-admin">${o("shieldCheck",15)} Painel Admin</button>`:""}
          <button type="button" class="btn btn-ghost" data-action="refresh">${o("refresh",14)} Status</button>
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
          ${r.map(h=>`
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
                  <div class="play-char-mini-sub">${Z(h.job)} · ${o("mapPin",12)} ${Z(ia[h.map]||h.mapLabel||h.map)}</div>
                </div>
              </div>

              <div class="play-char-mini-bars">
                <div class="play-mini-bar-row">
                  <span>HP</span>
                  <div class="play-mini-bar"><div class="play-mini-bar-fill hp" style="width:${h.stats.hpPct}%"></div></div>
                  <strong>${V(h.stats.hp)}/${V(h.stats.maxHp)}</strong>
                </div>
                <div class="play-mini-bar-row">
                  <span>SP</span>
                  <div class="play-mini-bar"><div class="play-mini-bar-fill sp" style="width:${h.stats.spPct}%"></div></div>
                  <strong>${V(h.stats.sp)}/${V(h.stats.maxSp)}</strong>
                </div>
              </div>

              <div class="play-char-mini-stats">
                <span><small>ATQ</small><strong>${h.stats.combat.minAtk}-${h.stats.combat.maxAtk}</strong></span>
                <span><small>DEF</small><strong>${h.stats.combat.def}</strong></span>
                <span><small>OURO</small><strong>${V(h.gold)}</strong></span>
              </div>

              <div class="play-char-mini-actions">
                <button type="button" class="btn btn-primary btn-sm" data-launch-char="${Z(h.name)}" ${a.status.online?"":"disabled"}>
                  ${o("play",13)} Jogar
                </button>
                <button type="button" class="btn btn-ghost btn-sm" data-inspect-char="${Z(h.name)}">
                  ${o("cube",13)} Ficha 3D
                </button>
              </div>
            </article>
          `).join("")}
        </div>
      `:t.length>0?p.innerHTML=`
        <div class="play-chars-grid">
          ${t.map(h=>`
            <article class="glass-panel play-char-card">
              <div class="play-char-head">
                <div>
                  <h3>${Z(h.name)}</h3>
                  <span class="badge badge-teal">${Z(h.job||"Newbie")} · Nv. ${h.level}</span>
                </div>
                <span class="play-char-gold">${o("coins",13)} ${V(Number(h.gold||0))}</span>
              </div>
              <div class="play-char-loc muted">
                ${o("mapPin",12)} ${Z(ia[h.map]||h.map)} (${Math.round(h.x/100)}, ${Math.round(h.y/100)})
              </div>
              <div class="play-char-mini-actions">
                <button type="button" class="btn btn-primary btn-sm" data-launch-char="${Z(h.name)}" ${a.status.online?"":"disabled"}>
                  ${o("play",13)} Jogar
                </button>
                <button type="button" class="btn btn-ghost btn-sm" data-inspect-char="${Z(h.name)}">
                  ${o("cube",13)} Ficha 3D
                </button>
              </div>
            </article>
          `).join("")}
        </div>
      `:p.innerHTML=`
        <div class="glass-panel play-empty-chars">
          <p class="muted">Nenhum personagem criado ainda nesta conta. Clique em <strong>Entrar no Arquipélago</strong> para criar seu primeiro pirata dentro do jogo!</p>
        </div>
      `,p.querySelectorAll("img[data-head-icon]").forEach(h=>{const d=Math.max(1,Math.min(4,Number(h.dataset.headIcon)||1));ve(a.config.apiBaseUrl,`texture/ui/HEAD/${d}.tga`).then(f=>{f&&(h.src=f)})}),p.querySelectorAll("[data-launch-char]").forEach(h=>{h.addEventListener("click",()=>{const d=h.getAttribute("data-launch-char")||void 0;a.onLaunchGame(d)})}),p.querySelectorAll("[data-inspect-char]").forEach(h=>{h.addEventListener("click",()=>{const d=h.getAttribute("data-inspect-char");d&&a.onInspectChar(d)})})}return m(),a.sessionToken&&a.config.apiBaseUrl&&new He(a.config.apiBaseUrl).listMyCharacters(a.sessionToken).then(d=>{Array.isArray(d.characters)&&d.characters.length>0&&(r=d.characters,m())}).catch(()=>{}),e.querySelector('[data-action="launch-main"]')?.addEventListener("click",()=>a.onLaunchGame()),e.querySelector('[data-action="open-admin"]')?.addEventListener("click",()=>a.onOpenAdmin?.()),e.querySelector('[data-action="refresh"]')?.addEventListener("click",a.onRefreshStatus),e}const ra=[{id:"jogar",label:"Jogar",icon:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><polygon points="6 3 20 12 6 21 6 3"/></svg>'},{id:"anuncios",label:"Anúncios",icon:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2"/><path d="M10 6h8"/><path d="M10 10h8"/><path d="M10 14h4"/></svg>'},{id:"loja",label:"Loja",icon:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>'},{id:"conta",label:"Conta",icon:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>'},{id:"admin",label:"Admin",adminOnly:!0,icon:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>'}];class Ja{constructor(e,t){j(this,"root");j(this,"mainSlot");j(this,"topNav");j(this,"bottomNav");j(this,"statusEl");j(this,"userBadgeEl");j(this,"callbacks");this.callbacks=t,this.root=document.createElement("div"),this.root.className="portal-shell",this.topNav=document.createElement("header"),this.topNav.className="portal-header",this.topNav.innerHTML=`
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
    `).join(""),this.root.append(this.topNav,this.mainSlot,this.bottomNav),this.root.querySelectorAll("[data-tab]").forEach(s=>{s.addEventListener("click",()=>{const r=s.dataset.tab;r&&this.callbacks.onTabChange(r)})})}setActiveTab(e){this.root.querySelectorAll("[data-tab]").forEach(t=>{t.classList.toggle("active",t.dataset.tab===e)})}setImmersiveMode(e){document.body.classList.toggle("in-world",e),this.root.classList.toggle("immersive",e)}updateStatus(e){this.statusEl.classList.toggle("online",e.online),this.statusEl.classList.toggle("offline",!e.online);const t=e.online?`Online${e.latencyMs!==null?` · ${e.latencyMs}ms`:""}`:e.configured?"Offline":"Sem Gateway";this.statusEl.innerHTML=`<span class="status-dot"></span><span>${t}</span>`}updateUser(e){const t=!!e?.isAdmin;if(this.root.querySelectorAll('[data-admin-only="1"]').forEach(s=>{s.classList.toggle("hidden",!t)}),!e){this.userBadgeEl.textContent="Entrar",this.userBadgeEl.classList.remove("logged-in","is-admin");return}this.userBadgeEl.innerHTML=t?`<span class="admin-crown-pill">ADMIN</span><span>${e.displayName.slice(0,14)}</span>`:e.displayName.slice(0,16),this.userBadgeEl.classList.add("logged-in"),this.userBadgeEl.classList.toggle("is-admin",t)}setContent(e){this.mainSlot.innerHTML="",this.mainSlot.appendChild(e)}}const Ka=[{name:"Velas do Corsário Dourado",category:"Visual de Navio",description:"Conjunto de velas bordadas com brasão dourado do Arquipélago para qualquer embarcação.",iconName:"ship",accent:"#E8B84B"},{name:"Casco Ébano Real",category:"Visual de Navio",description:"Acabamento em madeira escura com detalhes turquesa fosforescentes sob a luz do mar.",iconName:"anchor",accent:"#2DD4BF"},{name:"Traje do Almirante",category:"Aparência",description:"Casaco náutico cerimonial e tricórnio clássico — puramente estético.",iconName:"compass",accent:"#38BDF8"},{name:"Bandeira Pioneiro Beta",category:"Emblema",description:"Flâmula comemorativa exclusiva para navegadores da temporada inaugural.",iconName:"flag",accent:"#F59E0B"}];function Za(){const a=document.createElement("section");return a.className="portal-section",a.innerHTML=`
    <div class="store-hero glass-panel">
      <div>
        <span class="badge badge-gold">Em breve — Temporada 1</span>
        <h2>Loja Naval de Cosméticos</h2>
        <p class="muted">
          Personalize seu navio e sua tripulação com velas, cascos e trajes exclusivos.
          Todos os itens serão <strong>100% cosméticos</strong> — nenhuma vantagem competitiva.
        </p>
      </div>
      <div class="store-hero-badge">${o("ship",18)} T1</div>
    </div>

    <div class="store-grid">
      ${Ka.map(e=>`
        <article class="glass-panel store-card">
          <div class="store-icon" style="--item-accent:${e.accent}">${o(e.iconName,26)}</div>
          <span class="store-cat">${e.category}</span>
          <h3>${e.name}</h3>
          <p class="muted">${e.description}</p>
          <button type="button" class="btn btn-ghost btn-block" disabled>
            Disponível na Temporada 1
          </button>
        </article>
      `).join("")}
    </div>
  `,a}const xe="arquipelago_session_token",Ge="arquipelago_session_user",oa="https://accounts.google.com/gsi/client";let ke=null;function Oe(a,e,t){const s=a.user&&typeof a.user=="object"?a.user:a,p=String(s.provider??a.provider??t??"google").toLowerCase()==="discord"?"discord":"google",m=String(s.displayName??s.name??s.username??s.global_name??a.displayName??a.name??"Navegador"),h=String(s.gameAccount??s.accountName??s.game_account??s.actName??a.gameAccount??a.accountName??m),d=typeof s.avatarUrl=="string"?s.avatarUrl:typeof s.avatar=="string"?s.avatar:typeof s.picture=="string"?s.picture:void 0,f=typeof s.email=="string"?s.email:void 0,w=String(a.sessionToken??a.token??s.sessionToken??e),k=String(s.id??s.sub??a.id??h),U=Number(s.gmLevel??a.gmLevel??0)||0,q=String(s.role??a.role??(U>=99?"admin":"user")).toLowerCase(),B=!!(s.isAdmin??a.isAdmin)||q==="admin"||U>=99,D=B?"admin":q==="mod"?"mod":"user",R=a.account&&typeof a.account=="object"?a.account:{},T=Array.isArray(R.characters)?R.characters:Array.isArray(s.characters)?s.characters:void 0;return{id:k,provider:p,displayName:m,avatarUrl:d,email:f,gameAccount:h,sessionToken:w,role:D,isAdmin:B,gmLevel:U,imp:typeof R.imp=="number"?R.imp:void 0,credit:typeof R.credit=="number"?R.credit:void 0,characters:T}}class Xa{constructor(e){j(this,"config");j(this,"user",null);j(this,"listeners",new Set);this.config=e}get currentUser(){return this.user}get sessionToken(){return this.user?.sessionToken??localStorage.getItem(xe)}subscribe(e){return this.listeners.add(e),()=>this.listeners.delete(e)}setUser(e){this.user=e,e?(localStorage.setItem(xe,e.sessionToken),localStorage.setItem(Ge,JSON.stringify(e))):(localStorage.removeItem(xe),localStorage.removeItem(Ge));for(const t of this.listeners)t(e)}async initialize(){const e=this.consumeDiscordHashToken();if(e)try{return{user:await this.loginWithDiscordToken(e)}}catch(s){return{user:null,error:s instanceof Error?s.message:"Falha ao autenticar com Discord."}}const t=localStorage.getItem(xe);if(!t)return{user:null};if(!this.config.apiBaseUrl){const s=this.readCachedUser();return s?(this.user=s,{user:s}):{user:null}}try{const s=await fetch(`${this.config.apiBaseUrl}/api/me`,{method:"GET",headers:{Authorization:`Bearer ${t}`}});if(!s.ok){const m=await s.json().catch(()=>({}));return(s.status===401||s.status===403)&&this.setUser(null),{user:null,error:s.status===403&&m.error?String(m.error):void 0}}const r=await s.json(),p=Oe(r,t);return this.setUser(p),{user:p}}catch{const s=this.readCachedUser();return s?(this.user=s,{user:s}):{user:null}}}readCachedUser(){try{const e=localStorage.getItem(Ge);return e?JSON.parse(e):null}catch{return null}}consumeDiscordHashToken(){const e=window.location.hash;if(!e||!e.includes("access_token="))return null;const s=new URLSearchParams(e.slice(1)).get("access_token");if(s){const r=`${window.location.pathname}${window.location.search}`;window.history.replaceState(null,"",r)}return s}getCleanRedirectUri(){const e="/arquipelago-dx9-web/";return`${window.location.origin}${e.endsWith("/")?e:`${e}/`}`}startDiscordLogin(){try{sessionStorage.setItem("arquipelago_post_login_path",window.location.pathname+window.location.search)}catch{}const e=encodeURIComponent(this.getCleanRedirectUri()),t=`https://discord.com/oauth2/authorize?client_id=${encodeURIComponent(this.config.discordClientId)}&response_type=token&redirect_uri=${e}&scope=identify`;window.location.assign(t)}async loginWithDiscordToken(e){this.assertApiConfigured();const t=await fetch(`${this.config.apiBaseUrl}/api/auth/discord`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({accessToken:e})}),s=await t.json().catch(()=>({}));if(!t.ok)throw new Error(String(s.error??s.message??`Erro Discord (${t.status})`));const r=Oe(s,"","discord");if(!r.sessionToken)throw new Error("Servidor não retornou token de sessão.");return this.setUser(r),r}async loginWithGoogleIdToken(e){this.assertApiConfigured();const t=await fetch(`${this.config.apiBaseUrl}/api/auth/google`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({idToken:e})}),s=await t.json().catch(()=>({}));if(!t.ok)throw new Error(String(s.error??s.message??`Erro Google (${t.status})`));const r=Oe(s,"","google");if(!r.sessionToken)throw new Error("Servidor não retornou token de sessão.");return this.setUser(r),r}loadGoogleScript(){return window.google?.accounts?.id?Promise.resolve():ke||(ke=new Promise((e,t)=>{const s=document.querySelector(`script[src="${oa}"]`);if(s){s.addEventListener("load",()=>e(),{once:!0}),s.addEventListener("error",()=>t(new Error("Falha ao carregar Google Sign-In.")),{once:!0});return}const r=document.createElement("script");r.src=oa,r.async=!0,r.defer=!0,r.onload=()=>e(),r.onerror=()=>t(new Error("Falha ao carregar Google Sign-In.")),document.head.appendChild(r)}),ke)}async mountGoogleButton(e,t,s){try{await this.loadGoogleScript();const r=window.google?.accounts?.id;return r?(r.initialize({client_id:this.config.googleClientId,ux_mode:"popup",callback:async p=>{if(!p.credential){s("Credencial do Google não recebida.");return}try{const m=await this.loginWithGoogleIdToken(p.credential);t(m)}catch(m){s(m instanceof Error?m.message:"Falha na autenticação Google.")}}}),e.innerHTML="",r.renderButton(e,{theme:"filled_black",size:"large",text:"signin_with",shape:"rectangular",width:Math.min(340,Math.max(240,e.clientWidth||300)),locale:"pt-BR"}),!0):!1}catch{return!1}}triggerGooglePrompt(){window.google?.accounts?.id?.prompt()}logout(){this.setUser(null)}async checkServerStatus(){if(!this.config.apiBaseUrl)return{online:!1,configured:!1,latencyMs:null,detail:"Gateway aguardando configuração (config.json ou ?api=)"};const e=performance.now();try{const t=await fetch(`${this.config.apiBaseUrl}/api/health`,{method:"GET",cache:"no-store"}),s=Math.round(performance.now()-e);if(!t.ok)return{online:!1,configured:!0,latencyMs:s,detail:`Servidor respondeu HTTP ${t.status}`};const r=await t.json().catch(()=>({})),p=String(r.status??"ok").toLowerCase(),m=p==="ok"||p==="online"||r.ok===!0;return{online:m,configured:!0,latencyMs:s,detail:m?"Online — Cross-Play Ativo":"Servidor em manutenção",playersOnline:typeof r.playersOnline=="number"?r.playersOnline:void 0}}catch{return{online:!1,configured:!0,latencyMs:null,detail:"Servidor temporariamente inacessível"}}}assertApiConfigured(){if(!this.config.apiBaseUrl)throw new Error("O servidor gateway ainda não está configurado neste portal. Configure public/config.json ou use ?api=URL.")}}const ue="/arquipelago-dx9-web/".replace(/\/+$/,""),Qa={overview:"",players:"jogadores",debug:"debug",logs:"logs",server:"servidor",announcements:"anuncios"},Ya={"":"overview",jogadores:"players",players:"players",debug:"debug",rates:"debug",logs:"logs",servidor:"server",server:"server",anuncios:"announcements",announcements:"announcements"};function je(a,e){let t=a;ue&&t.startsWith(ue)&&(t=t.slice(ue.length));const s=t.replace(/^\/+|\/+$/g,"").split("/").filter(Boolean),r=(s[0]||"").toLowerCase();if(r==="personagens"||r==="personagem"||r==="characters"||r==="armory"){const m=s[1]?decodeURIComponent(s[1]):null;return m?{tab:"char_share",adminSub:"overview",charName:m}:{tab:"conta",adminSub:"overview",charName:null}}if(r==="anuncios"||r==="news")return{tab:"anuncios",adminSub:"overview",charName:null};if(r==="loja"||r==="store")return{tab:"loja",adminSub:"overview",charName:null};if(r==="conta"||r==="account"){const m=(s[1]||"").toLowerCase();return{tab:"conta",adminSub:"overview",charName:(m==="personagem"||m==="personagens")&&s[2]?decodeURIComponent(s[2]):null}}if(r==="admin")return{tab:"admin",adminSub:Ya[(s[1]||"").toLowerCase()]||"overview",charName:null};const p=new URLSearchParams(e).get("tab");return p==="personagens"?{tab:"conta",adminSub:"overview",charName:null}:p&&["jogar","anuncios","loja","conta","admin"].includes(p)?{tab:p,adminSub:"overview",charName:null}:{tab:"jogar",adminSub:"overview",charName:null}}function he(a,e="overview",t){const s=ue||"",r=window.location.search;if(a==="jogar")return`${s}/${r}`;if(a==="char_share")return t?`${s}/personagens/${encodeURIComponent(t)}${r}`:`${s}/conta${r}`;if(a==="conta")return t?`${s}/conta/personagem/${encodeURIComponent(t)}${r}`:`${s}/conta${r}`;if(a==="admin"){const p=Qa[e];return p?`${s}/admin/${p}${r}`:`${s}/admin${r}`}return`${s}/${a}${r}`}class et{constructor(){j(this,"config");j(this,"auth");j(this,"adminApi");j(this,"shell");j(this,"activeTab","jogar");j(this,"activeAdminSub","overview");j(this,"activeCharName",null);j(this,"activeDispose",null);j(this,"user",null);j(this,"status",{online:!1,configured:!1,latencyMs:null,detail:"Verificando servidor..."});j(this,"authError")}async start(){const e=document.getElementById("app");if(!e)return;const t=je(window.location.pathname,window.location.search);this.activeTab=t.tab,this.activeAdminSub=t.adminSub,this.activeCharName=t.charName||null,this.config=await Ma(),this.auth=new Xa(this.config),this.adminApi=new Fa(this.config.apiBaseUrl,()=>this.auth.sessionToken),this.shell=new Ja(this.config,{onTabChange:m=>{this.navigateTo(m,"overview",!0,null)}}),e.appendChild(this.shell.root),this.shell.setActiveTab(this.activeTab==="char_share"?"conta":this.activeTab),window.addEventListener("popstate",()=>{const m=je(window.location.pathname,window.location.search);this.navigateTo(m.tab,m.adminSub,!1,m.charName||null)});const s=window.location.hash.includes("access_token="),[r,p]=await Promise.all([this.auth.checkServerStatus(),this.auth.initialize()]);if(this.status=r,this.shell.updateStatus(this.status),this.user=p.user,this.authError=p.error,this.shell.updateUser(this.user),this.user&&s)try{const m=sessionStorage.getItem("arquipelago_post_login_path");if(m){if(sessionStorage.removeItem("arquipelago_post_login_path"),m.includes("/play")){window.location.replace(m);return}const h=new URL(m,window.location.origin),d=je(h.pathname,h.search);(d.tab!=="admin"||this.user.isAdmin)&&(this.activeTab=d.tab,this.activeAdminSub=d.adminSub,this.activeCharName=d.charName||null,window.history.replaceState(null,"",he(this.activeTab,this.activeAdminSub,this.activeCharName)))}}catch{}this.activeTab==="admin"&&!this.user?.isAdmin&&(this.activeTab="jogar",this.activeAdminSub="overview",window.history.replaceState(null,"",he("jogar"))),this.shell.setActiveTab(this.activeTab==="char_share"?"conta":this.activeTab),this.renderActiveTab(),window.setInterval(()=>{this.refreshServerStatus()},3e4)}buildShareUrl(e){const t=ue||"";return`${window.location.origin}${t}/personagens/${encodeURIComponent(e)}`}navigateTo(e,t="overview",s=!0,r=null){if(e==="admin"&&!this.user?.isAdmin&&(e="jogar",t="overview"),this.activeTab=e,this.activeAdminSub=t,this.activeCharName=e==="conta"||e==="char_share"?r:null,this.shell.setActiveTab(e==="char_share"?"conta":e),s){const p=he(e,t,this.activeCharName);window.location.pathname+window.location.search!==p&&window.history.pushState(null,"",p)}this.renderActiveTab()}async refreshServerStatus(){this.status=await this.auth.checkServerStatus(),this.shell.updateStatus(this.status),(this.activeTab==="jogar"||this.activeTab==="conta"&&!this.activeCharName)&&this.renderActiveTab()}async handleAuthenticated(e){this.user=e,this.authError=void 0,this.shell.updateUser(e);const t=await this.auth.initialize();t.user&&(this.user=t.user,this.shell.updateUser(t.user));try{const r=sessionStorage.getItem("arquipelago_post_login_path");if(r&&(sessionStorage.removeItem("arquipelago_post_login_path"),r.includes("/play"))){window.location.assign(r);return}}catch{}const s=this.activeTab==="admin"&&this.user?.isAdmin?"admin":this.activeTab==="conta"?"conta":"jogar";this.navigateTo(s,this.activeAdminSub,!0,this.activeCharName)}launchWasmGame(e){if(!this.user){this.navigateTo("jogar","overview",!0);return}const t=new URLSearchParams;t.set("autostart","1");const s=new URLSearchParams(window.location.search).get("api");s&&t.set("gateway",s),e&&t.set("char",e);const r=ue||"",p=t.toString();window.location.assign(`${r}/play/${p?`?${p}`:""}`)}handleLogout(){this.auth.logout(),this.user=null,this.shell.updateUser(null),this.navigateTo("jogar","overview",!0)}mountContent(e,t){this.activeDispose?.(),this.activeDispose=t||null,this.shell.setContent(e)}renderActiveTab(){switch(this.activeTab){case"jogar":this.user?this.mountContent(Wa({user:this.user,config:this.config,status:this.status,sessionToken:this.auth.sessionToken,onLaunchGame:e=>this.launchWasmGame(e),onInspectChar:e=>this.navigateTo("conta","overview",!0,e),onOpenAdmin:this.user.isAdmin?()=>this.navigateTo("admin","overview",!0):void 0,onRefreshStatus:()=>void this.refreshServerStatus()})):this.mountContent(pa({auth:this.auth,config:this.config,status:this.status,initialError:this.authError,onAuthenticated:e=>void this.handleAuthenticated(e)}));break;case"char_share":{const e=this.activeCharName;if(!e){this.navigateTo("conta","overview",!0,null);return}const t=Ga({apiBaseUrl:this.config.apiBaseUrl,charName:e,isLoggedIn:!!this.user,buildShareUrl:s=>this.buildShareUrl(s),onBack:()=>this.navigateTo(this.user?"conta":"jogar","overview",!0,null)});this.mountContent(t.element,t.dispose);break}case"anuncios":this.mountContent(_a(this.config.apiBaseUrl));break;case"loja":this.mountContent(Za());break;case"conta":{const e=Oa({auth:this.auth,config:this.config,user:this.user,status:this.status,characterCount:this.user?.characters?.length??0,pingMs:this.status.latencyMs??0,initialCharName:this.activeCharName,buildShareUrl:t=>this.buildShareUrl(t),onSelectChar:t=>{this.activeCharName=t;const s=he("conta","overview",t);window.location.pathname+window.location.search!==s&&window.history.pushState(null,"",s)},onAuthenticated:t=>void this.handleAuthenticated(t),onGoPlay:()=>this.navigateTo("jogar","overview",!0),onLaunchGame:t=>this.launchWasmGame(t),onOpenAdmin:this.user?.isAdmin?()=>this.navigateTo("admin","overview",!0):void 0,onLogout:()=>this.handleLogout(),onRefreshStatus:()=>void this.refreshServerStatus()});this.mountContent(e.element,e.dispose);break}case"admin":if(!this.user||!this.user.isAdmin){this.navigateTo("jogar","overview",!0);return}this.mountContent(Ha({api:this.adminApi,apiBaseUrl:this.config.apiBaseUrl,user:this.user,initialSubTab:this.activeAdminSub,onSubTabChange:e=>{this.activeAdminSub=e;const t=he("admin",e);window.location.pathname+window.location.search!==t&&window.history.pushState(null,"",t)}}));break}}}const at=new et;at.start();
