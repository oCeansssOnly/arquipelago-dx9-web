var Ar=Object.defineProperty;var kr=(a,e,s)=>e in a?Ar(a,e,{enumerable:!0,configurable:!0,writable:!0,value:s}):a[e]=s;var Ma=(a,e,s)=>kr(a,typeof e!="symbol"?e+"":e,s);import{W as zn,S as Fn,A as Vn,a as jn,P as Wn,H as Cr,D as Ss,G as As,C as Mr,M as ks,b as Pa,T as Er,B as _r,V as rn,c as Lr,d as Xn,e as fa,f as Pr,g as Yn,h as Tr,R as on,i as Nr,j as Cs,k as ln,l as Dr,m as Ir}from"./three--dbq_LOM.js";import{g as Ot}from"./gsap-DdEiTQuA.js";(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))t(n);new MutationObserver(n=>{for(const r of n)if(r.type==="childList")for(const i of r.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&t(i)}).observe(document,{childList:!0,subtree:!0});function s(n){const r={};return n.integrity&&(r.integrity=n.integrity),n.referrerPolicy&&(r.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?r.credentials="include":n.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function t(n){if(n.ep)return;n.ep=!0;const r=s(n);fetch(n.href,r)}})();const Ms="arquipelago_api_override",Es="arquipelago_ws_override",Ea={apiBaseUrl:"",wsUrl:"",googleClientId:"301774544276-7ncpcotidvuuh5qods5ofb2099918tpo.apps.googleusercontent.com",discordClientId:"1576391849801818202",serverName:"Arquipélago DX9"};function Ta(a){return a.trim().replace(/\/+$/,"")}function Rr(a){const e=Ta(a);return e?e.startsWith("https://")?`wss://${e.slice(8)}/ws`:e.startsWith("http://")?`ws://${e.slice(7)}/ws`:e.startsWith("ws://")||e.startsWith("wss://")?e:`wss://${e}/ws`:""}async function qr(){let a={};try{const w=await fetch("./config.json",{cache:"no-store"});w.ok&&(a=await w.json())}catch{}const e=new URLSearchParams(window.location.search),s=e.get("api")??e.get("gateway"),t=e.get("ws");if(s!==null){const b=Ta(s);b?sessionStorage.setItem(Ms,b):sessionStorage.removeItem(Ms)}if(t!==null){const b=Ta(t);b?sessionStorage.setItem(Es,b):sessionStorage.removeItem(Es)}const n=sessionStorage.getItem(Ms),r=sessionStorage.getItem(Es),i=Ta(s??n??a.apiBaseUrl??a.gatewayUrl??Ea.apiBaseUrl),p=Ta(t??r??a.wsUrl??Ea.wsUrl)||Rr(i);return{apiBaseUrl:i,wsUrl:p,googleClientId:a.googleClientId||Ea.googleClientId,discordClientId:a.discordClientId||Ea.discordClientId,serverName:a.serverName||Ea.serverName}}const cn={swords:'<polyline points="14.5 17.5 3 6 3 3 6 3 17.5 14.5"/><line x1="13" y1="19" x2="19" y2="13"/><line x1="16" y1="16" x2="20" y2="20"/><line x1="19" y1="21" x2="21" y2="19"/><polyline points="14.5 6.5 18 3 21 3 21 6 17.5 9.5"/><line x1="5" y1="14" x2="9" y2="18"/><line x1="7" y1="17" x2="4" y2="20"/><line x1="3" y1="19" x2="5" y2="21"/>',shield:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',shieldCheck:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',crown:'<path d="m2 4 3 12h14l3-12-6 7-4-7-4 7-6-7zm3 16h14"/>',heart:'<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',heartPulse:'<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/><path d="M3.22 12H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27"/>',droplet:'<path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/>',sparkles:'<path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/>',zap:'<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',flame:'<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',target:'<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',wind:'<path d="M17.7 7.7a2.5 2.5 0 1 1 1.8 4.3H2"/><path d="M9.6 4.6A2 2 0 1 1 11 8H2"/><path d="M12.6 19.4A2 2 0 1 0 14 16H2"/>',footprints:'<path d="M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0Z"/><path d="M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z"/>',hexagon:'<path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>',clover:'<path d="M16.17 7.83 2 22"/><path d="M4.02 12a2.827 2.827 0 1 1 3.81-4.17A2.827 2.827 0 1 1 12 4.02a2.827 2.827 0 1 1 4.17 3.81A2.827 2.827 0 1 1 19.98 12a2.827 2.827 0 1 1-3.81 4.17A2.827 2.827 0 1 1 12 19.98a2.827 2.827 0 0 1-4.17-3.81A1 1 0 1 1 4 12"/>',coins:'<circle cx="8" cy="8" r="6"/><path d="M18.09 10.37A6 6 0 1 1 10.34 18"/><path d="M7 6h1v4"/><path d="m16.71 13.88.7.71-2.82 2.82"/>',trophy:'<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/>',anchor:'<circle cx="12" cy="5" r="3"/><line x1="12" y1="22" x2="12" y2="8"/><path d="M5 12H2a10 10 0 0 0 20 0h-3"/>',ship:'<path d="M2 21c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1 .6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M19.38 20A11.6 11.6 0 0 0 21 14l-9-4-9 4c0 2.9.94 5.34 2.81 7.76"/><path d="M19 13V7a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v6"/><path d="M12 10v4"/><path d="M12 2v3"/>',leaf:'<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>',home:'<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',hash:'<line x1="4" y1="9" x2="20" y2="9"/><line x1="4" y1="15" x2="20" y2="15"/><line x1="10" y1="3" x2="8" y2="21"/><line x1="16" y1="3" x2="14" y2="21"/>',mapPin:'<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',compass:'<circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>',flag:'<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/>',clock:'<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',lock:'<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',unlock:'<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/>',link:'<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',play:'<polygon points="6 3 20 12 6 21 6 3"/>',refresh:'<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',rotateCcw:'<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',arrowLeft:'<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',arrowRight:'<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',barChart:'<line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>',users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',user:'<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',scroll:'<path d="M8 21h12a2 2 0 0 0 2-2v-2H10v2a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v3h4"/><path d="M19 17V5a2 2 0 0 0-2-2H4"/>',server:'<rect width="20" height="8" x="2" y="2" rx="2" ry="2"/><rect width="20" height="8" x="2" y="14" rx="2" ry="2"/><line x1="6" y1="6" x2="6.01" y2="6"/><line x1="6" y1="18" x2="6.01" y2="18"/>',megaphone:'<path d="m3 11 18-5v12L3 14v-3z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/>',alert:'<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>',search:'<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>',ban:'<circle cx="12" cy="12" r="10"/><line x1="4.93" y1="4.93" x2="19.07" y2="19.07"/>',check:'<polyline points="20 6 9 17 4 12"/>',x:'<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',scale:'<path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="M7 21h10"/><path d="M12 3v18"/><path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"/>',fileText:'<path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>',globe:'<circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',key:'<circle cx="7.5" cy="15.5" r="5.5"/><path d="m21 2-9.6 9.6"/><path d="m15.5 7.5 3 3L22 7l-3-3"/>',download:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>',settings:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.604.852.997 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',plus:'<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>',trash:'<polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',save:'<path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/>',flask:'<path d="M10 2v7.31"/><path d="M14 9.3V2"/><path d="M8.5 2h7"/><path d="M14 9.3a6.5 6.5 0 1 1-4 0"/>',castle:'<path d="M22 20v-9H2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2Z"/><path d="M18 11V4H6v7"/><path d="M15 22v-4a3 3 0 0 0-6 0v4"/><path d="M22 11V9"/><path d="M2 11V9"/><path d="M6 4V2"/><path d="M18 4V2"/><path d="M10 4V2"/><path d="M14 4V2"/>',newspaper:'<path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2"/><path d="M10 6h8"/><path d="M10 10h8"/><path d="M10 14h4"/>',copy:'<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',box:'<path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/>',backpack:'<path d="M4 10a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2Z"/><path d="M9 6V4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"/><path d="M8 21v-5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v5"/><path d="M8 10h8"/>',waves:'<path d="M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/>',star:'<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',dot:'<circle cx="12" cy="12" r="5" fill="currentColor" stroke="none"/>',cube:'<path d="M12 2 2 7l10 5 10-5-10-5Z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/>',slotHead:'<path d="M5 13a7 7 0 0 1 14 0v4l-3 2v-4H8v4l-3-2v-4Z"/><path d="M12 6V3"/><path d="M8 13h8"/>',slotFace:'<path d="M4 10c0-3 3.5-5 8-5s8 2 8 5c0 4-2.5 8-8 9-5.5-1-8-5-8-9Z"/><circle cx="9" cy="11" r="1.2"/><circle cx="15" cy="11" r="1.2"/>',slotBody:'<path d="M8 4 5 7l2 3v10h10V10l2-3-3-3-2 2h-4L8 4Z"/><path d="M12 6v14"/>',slotGlove:'<path d="M7 11V6a1.5 1.5 0 0 1 3 0v4"/><path d="M10 10V5a1.5 1.5 0 0 1 3 0v5"/><path d="M13 10V6a1.5 1.5 0 0 1 3 0v5"/><path d="M16 11V8a1.5 1.5 0 0 1 3 0v6a6 6 0 0 1-6 6h-2a5 5 0 0 1-5-5v-3a1.5 1.5 0 0 1 1-1Z"/>',slotShoes:'<path d="M7 4h5v9l5 2.5a2 2 0 0 1 1 1.7V19H5v-3l2-2V4Z"/><path d="M5 19h13"/>',slotNeck:'<path d="M6 5a6 6 0 0 0 12 0"/><path d="M12 11v3"/><polygon points="12 14 15 17.5 12 21 9 17.5 12 14"/>',slotLhand:'<path d="M19 4 9 14"/><path d="M15 4h4v4"/><path d="M7 12l5 5"/><path d="M5 19l3-3"/>',slotRhand:'<path d="M12 3 5 6v6c0 4.5 3 7.5 7 9 4-1.5 7-4.5 7-9V6l-7-3Z"/><path d="M12 7v9"/><path d="M8.5 11h7"/>',slotRing:'<circle cx="12" cy="14" r="6"/><polygon points="12 4 15 8 12 10 9 8 12 4"/>',slotFairy:'<path d="M12 12c-3-4-7-5-8-2s2 6 8 4c6 2 9-1 8-4s-5-2-8 2Z"/><circle cx="12" cy="8" r="2"/><path d="M12 10v7"/>',slotWing:'<path d="M4 18C4 10 9 5 19 4c-1 5-4 8-8 9 3 1 5 2 6 4-4 1-8 2-13 1Z"/>',slotCloak:'<path d="M8 4h8l3 16-7-2-7 2L8 4Z"/><path d="M9 4a3 3 0 0 0 6 0"/>',slotMount:'<path d="M5 19v-5l3-4 4-4 3 1 2 3-2 2h-3l4 3v4"/><path d="M9 14h5"/><circle cx="14.5" cy="8.5" r="0.8"/>'};function u(a,e=15,s=""){const t=cn[a]||cn.sparkles;return`<svg class="${s?`ui-ico ${s}`:"ui-ico"}" width="${e}" height="${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${t}</svg>`}const dn=new Map;function Or(a){const e=new Uint8Array(a);if(e.length<18)return null;const s=e[0],t=e[1],n=e[2],r=e[12]|e[13]<<8,i=e[14]|e[15]<<8,c=e[16],p=e[17];if(!r||!i||r>1024||i>1024||t!==0||n!==2&&n!==10)return null;const b=c>>3;if(b!==3&&b!==4&&b!==2)return null;const w=r*i,S=new Uint8ClampedArray(w*4);let y=18+s;const m=(p&32)!==0,E=(T,H)=>{const Y=T%r,v=Math.floor(T/r),A=((m?v:i-1-v)*r+Y)*4;if(b===4)S[A]=e[H+2],S[A+1]=e[H+1],S[A+2]=e[H],S[A+3]=e[H+3];else if(b===3)S[A]=e[H+2],S[A+1]=e[H+1],S[A+2]=e[H],S[A+3]=255;else{const I=e[H]|e[H+1]<<8;S[A]=(I>>10&31)<<3,S[A+1]=(I>>5&31)<<3,S[A+2]=(I&31)<<3,S[A+3]=255}};if(n===2)for(let T=0;T<w&&y+b<=e.length;T++)E(T,y),y+=b;else{let T=0;for(;T<w&&y<e.length;){const H=e[y++],Y=(H&127)+1;if(H&128){const v=y;if(y+=b,v+b>e.length)break;for(let V=0;V<Y&&T<w;V++,T++)E(T,v)}else for(let v=0;v<Y&&T<w&&!(y+b>e.length);v++,T++)E(T,y),y+=b}}const B=document.createElement("canvas");B.width=r,B.height=i;const U=B.getContext("2d");return U?(U.putImageData(new ImageData(S,r,i),0,0),B.toDataURL("image/png")):null}function Xa(a,e){const s=a.replace(/\/+$/,""),t=e.replace(/^\/+/,""),n=`${s}/assets/${t}`;let r=dn.get(n);return r||(r=fetch(n).then(i=>i.ok?i.arrayBuffer():null).then(i=>i?Or(i):null).catch(()=>null),dn.set(n,r)),r}function Hr(a,e){const s=a.replace(/\/+$/,""),t=String(e||"").replace(/\.(png|tga)$/i,"").trim();return t?`${s}/assets/texture/icon/${encodeURIComponent(t)}.png`:""}function Jn(a,e,s){const t=String(s||"").replace(/\.(png|tga)$/i,"").trim();if(!t){a.style.display="none";return}a.src=Hr(e,t),a.addEventListener("error",()=>{Xa(e,`texture/icon/${t}.tga`).then(n=>{n?a.src=n:a.style.display="none"})},{once:!0})}const Br=[{label:"Argent City",map:"garner",x:222300,y:278500},{label:"Shaitan City",map:"magicsea",x:84e3,y:359300},{label:"Icicle Castle",map:"darkblue",x:131800,y:51e3},{label:"Arquipélago",map:"arquipelago",x:68700,y:68700}];function D(a){return String(a??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function ze(a){if(!a)return"—";const e=new Date(a);return Number.isNaN(e.getTime())?String(a).slice(0,19).replace("T"," "):e.toLocaleString("pt-BR",{day:"2-digit",month:"2-digit",year:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit"})}function pn(a){const e=Math.max(0,Math.floor(a||0)),s=Math.floor(e/3600),t=Math.floor(e%3600/60);return s>0?`${s}h ${t}m`:t>0?`${t}m ${e%60}s`:`${e}s`}function Ur(a){const e=document.createElement("section");e.className="portal-section admin-section";let s=a.initialSubTab||"overview",t=null,n=[],r="",i="all",c=null,p=null,b="logins",w="all",S="",y="",m="",E=null,B=null,U=[],T=null,H="",Y=[],v=0,V=0;e.innerHTML=`
    <div class="admin-topbar glass-panel">
      <div class="admin-title-block">
        <span class="eyebrow-pill">Central de Comando · GM &amp; Operações</span>
        <h2>${u("shieldCheck",14)} Painel Administrativo</h2>
        <p class="muted">Logado como <strong>${D(a.user.displayName)}</strong> (<code class="mono-sm">${D(a.user.gameAccount)}</code> · GM ${a.user.gmLevel})</p>
      </div>
      <div class="admin-topbar-actions">
        <button type="button" class="btn btn-ghost btn-sm" data-act="refresh-all">↻ Atualizar</button>
      </div>
    </div>

    <div class="admin-subnav" role="tablist">
      <button type="button" class="admin-subtab${s==="overview"?" active":""}" data-sub="overview">${u("barChart",14)} Visão Geral</button>
      <button type="button" class="admin-subtab${s==="players"?" active":""}" data-sub="players">${u("users",14)} Jogadores &amp; Contas</button>
      <button type="button" class="admin-subtab${s==="debug"?" active":""}" data-sub="debug">${u("zap",14)} Rates &amp; Debug</button>
      <button type="button" class="admin-subtab${s==="logs"?" active":""}" data-sub="logs">${u("scroll",14)} Logs Gerais &amp; Jogador</button>
      <button type="button" class="admin-subtab${s==="server"?" active":""}" data-sub="server">${u("server",14)} Servidor</button>
      <button type="button" class="admin-subtab${s==="announcements"?" active":""}" data-sub="announcements">${u("megaphone",14)} Anúncios</button>
    </div>

    <div class="admin-toast hidden" data-ref="toast"></div>
    <div class="admin-stage" data-ref="stage">
      <div class="glass-panel admin-loading">Carregando telemetria do servidor...</div>
    </div>
  `;const A=e.querySelector('[data-ref="stage"]'),I=e.querySelector('[data-ref="toast"]');function O(d,g="ok"){I.textContent=d,I.className=`admin-toast ${g}`,V&&window.clearTimeout(V),V=window.setTimeout(()=>{I.classList.add("hidden")},4200)}function ne(d){s=d,e.querySelectorAll("[data-sub]").forEach(g=>{g.classList.toggle("active",g.dataset.sub===d)}),a.onSubTabChange?.(d),P()}e.querySelectorAll("[data-sub]").forEach(d=>{d.addEventListener("click",()=>{const g=d.dataset.sub;g&&ne(g)})}),e.querySelector('[data-act="refresh-all"]')?.addEventListener("click",()=>{P()});async function P(){try{if(s==="overview")t=await a.api.getOverview(),z();else if(s==="players")n=(await a.api.listPlayers(r,i)).players||[],c&&(p=await a.api.getPlayerDetail(c).catch(()=>null)),be();else if(s==="debug"){const[d,g,l]=await Promise.all([a.api.getServerRates(),a.api.listPlayers("","all"),a.api.searchGameItems(H,24)]);T=d.rates,n=g.players||[],Y=l.items||[],pe()}else s==="logs"?(w==="player"?m.trim()&&(B=await a.api.getPlayerLogs(m.trim())):(E=await a.api.getGeneralLogs({source:w,file:S,q:y,limit:150}),!S&&E.serverFiles?.length&&(S=E.serverFiles[0].id)),oe()):s==="server"?(t=await a.api.getOverview(),C()):s==="announcements"&&(U=(await a.api.listAnnouncements()).announcements||[],W())}catch(d){const g=d instanceof Error?d.message:String(d);O(`Erro: ${g}`,"err"),A.innerHTML=`<div class="glass-panel admin-error-box">${u("alert",14)} ${D(g)}</div>`}}async function L(d){c=d,b="logins",s="players",e.querySelectorAll("[data-sub]").forEach(g=>{g.classList.toggle("active",g.dataset.sub==="players")});try{const[g,l]=await Promise.all([a.api.listPlayers(r,i),a.api.getPlayerDetail(d)]);n=g.players||[],p=l,be()}catch(g){O(`Erro ao carregar dossiê: ${g instanceof Error?g.message:String(g)}`,"err")}}function z(){const d=t;if(!d)return;const g=d.processes.reduce((l,k)=>l+(k.ramMb||0),0);A.innerHTML=`
      <div class="admin-kpi-grid">
        <div class="glass-panel admin-kpi kpi-teal">
          <span>Jogadores Online</span>
          <strong>${d.kpi.onlinePlayers}</strong>
          <small>${d.kpi.liveWebSockets} WebSocket(s) ativos</small>
        </div>
        <div class="glass-panel admin-kpi kpi-gold">
          <span>Contas Registradas</span>
          <strong>${d.kpi.totalAccounts}</strong>
          <small>${d.kpi.totalCharacters} personagens no mundo</small>
        </div>
        <div class="glass-panel admin-kpi kpi-blue">
          <span>Administradores / GMs</span>
          <strong>${d.kpi.adminAccounts}</strong>
          <small>Permissão total ativa</small>
        </div>
        <div class="glass-panel admin-kpi kpi-red">
          <span>Contas Banidas</span>
          <strong>${d.kpi.bannedAccounts}</strong>
          <small>Bloqueio em Login + WS</small>
        </div>
        <div class="glass-panel admin-kpi">
          <span>Processos do Jogo</span>
          <strong>${d.processes.length} / 6</strong>
          <small>${g.toFixed(1)} MB RAM total</small>
        </div>
        <div class="glass-panel admin-kpi">
          <span>Gateway Web</span>
          <strong>${pn(d.gateway.uptimeSec)}</strong>
          <small>RAM ${d.gateway.rssMb} MB · ${D(d.gateway.nodeVersion)}</small>
        </div>
      </div>

      <div class="admin-two-col">
        <article class="glass-panel admin-card">
          <div class="admin-card-head">
            <h3>${u("dot",10,"ico-online")} Jogadores Online Agora (${d.onlinePlayers.length})</h3>
          </div>
          ${d.onlinePlayers.length===0?'<p class="muted admin-empty">Nenhum jogador online neste momento.</p>':`<div class="admin-table-wrap">
                  <table class="admin-table">
                    <thead>
                      <tr><th>Jogador</th><th>Conta</th><th>Personagens</th><th>IP</th><th>Ações</th></tr>
                    </thead>
                    <tbody>
                      ${d.onlinePlayers.map(l=>`
                        <tr>
                          <td><strong>${D(l.displayName)}</strong> ${l.isAdmin?'<span class="badge badge-gold">ADMIN</span>':""}</td>
                          <td><code class="mono-sm">${D(l.gameAccount)}</code></td>
                          <td>${l.characters.map(k=>`${D(k.name)} (Nv.${k.level})`).join(", ")||"—"}</td>
                          <td class="mono-sm">${D(l.lastIp||"—")}</td>
                          <td class="admin-row-actions">
                            <button type="button" class="btn btn-ghost btn-xs" data-inspect="${D(l.gameAccount)}">${u("search",13)} Dossiê</button>
                            <button type="button" class="btn btn-danger btn-xs" data-quick-kick="${D(l.gameAccount)}">${u("zap",14)} Kick</button>
                          </td>
                        </tr>
                      `).join("")}
                    </tbody>
                  </table>
                </div>`}
        </article>

        <article class="glass-panel admin-card">
          <div class="admin-card-head">
            <h3>${u("server",14)} Status dos Executáveis</h3>
          </div>
          <div class="admin-proc-list">
            ${d.processes.length===0?'<p class="muted admin-empty">Nenhum processo de servidor detectado.</p>':d.processes.map(l=>`
                  <div class="admin-proc-row">
                    <div>
                      <span class="status-dot online-dot"></span>
                      <strong>${D(l.name)}.exe</strong>
                      <span class="muted">PID ${l.pid}</span>
                    </div>
                    <div class="admin-proc-metrics">
                      <span>${l.ramMb} MB</span>
                      <span>CPU ${l.cpuSec}s</span>
                    </div>
                  </div>
                `).join("")}
          </div>
        </article>
      </div>

      <div class="admin-two-col">
        <article class="glass-panel admin-card">
          <div class="admin-card-head">
            <h3>${u("shieldCheck",14)} Últimas Ações de Auditoria</h3>
          </div>
          <div class="admin-feed">
            ${d.recentAudit.length===0?'<p class="muted admin-empty">Nenhuma ação administrativa registrada ainda.</p>':d.recentAudit.map(l=>`
                  <div class="admin-feed-row">
                    <div class="admin-feed-head">
                      <span class="badge badge-gold">${D(l.action)}</span>
                      <span class="muted">${ze(l.createdAt)}</span>
                    </div>
                    <div class="admin-feed-body">
                      <strong>${D(l.actorName||l.actorAccount)}</strong>
                      ${l.targetAccount?`→ <code class="mono-sm">${D(l.targetAccount)}</code>`:""}
                      ${l.targetChar?`(${D(l.targetChar)})`:""}
                      ${l.details?`· <span class="muted">${D(l.details)}</span>`:""}
                    </div>
                  </div>
                `).join("")}
          </div>
        </article>

        <article class="glass-panel admin-card">
          <div class="admin-card-head">
            <h3>${u("zap",14)} Eventos em Tempo Real (Gateway)</h3>
          </div>
          <div class="admin-feed">
            ${d.recentEvents.length===0?'<p class="muted admin-empty">Sem eventos recentes.</p>':d.recentEvents.map(l=>`
                  <div class="admin-feed-row lvl-${D(l.level)}">
                    <div class="admin-feed-head">
                      <span class="badge badge-${l.level==="error"?"red":l.level==="warn"?"gold":"teal"}">${D(l.category)}</span>
                      <span class="muted">${ze(l.ts)}</span>
                    </div>
                    <div class="admin-feed-body">${D(l.message)} ${l.ip?`<span class="muted mono-sm">(${D(l.ip)})</span>`:""}</div>
                  </div>
                `).join("")}
          </div>
        </article>
      </div>
    `,A.querySelectorAll("[data-inspect]").forEach(l=>{l.addEventListener("click",()=>{const k=l.getAttribute("data-inspect");k&&L(k)})}),A.querySelectorAll("[data-quick-kick]").forEach(l=>{l.addEventListener("click",async()=>{const k=l.getAttribute("data-quick-kick");if(k)try{await a.api.kickPlayer(k,"Kick rápido via Dashboard"),O(`Jogador ${k} desconectado com sucesso.`),P()}catch(R){O(R instanceof Error?R.message:String(R),"err")}})})}function be(){A.innerHTML=`
      <div class="glass-panel admin-toolbar">
        <input type="search" class="admin-input" data-ref="playerSearch" placeholder="Buscar por conta, nome Discord/Google, e-mail, IP ou personagem..." value="${D(r)}" />
        <div class="admin-filter-pills">
          ${["all","online","banned","admins"].map(l=>`
            <button type="button" class="admin-pill${i===l?" active":""}" data-pfilter="${l}">
              ${l==="all"?"Todos":l==="online"?`${u("dot",10,"ico-online")} Online`:l==="banned"?`${u("ban",12)} Banidos`:`${u("crown",12)} Admins/GMs`}
            </button>
          `).join("")}
        </div>
      </div>

      <div class="admin-players-layout${p?" has-detail":""}">
        <article class="glass-panel admin-card">
          <div class="admin-card-head">
            <h3>Contas &amp; Jogadores (${n.length})</h3>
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
                ${n.length===0?'<tr><td colspan="6" class="muted" style="text-align:center;padding:24px;">Nenhuma conta encontrada.</td></tr>':n.map(l=>`
                      <tr class="${c===l.gameAccount?"row-selected":""}">
                        <td>
                          ${l.banned?'<span class="badge badge-red">BANIDO</span>':l.online?'<span class="badge badge-teal">ONLINE</span>':'<span class="badge badge-muted">Offline</span>'}
                        </td>
                        <td>
                          <div class="admin-player-cell">
                            <strong>${D(l.displayName)}</strong>
                            <span class="mono-sm muted">${D(l.gameAccount)} · ${D(l.provider)}</span>
                          </div>
                        </td>
                        <td>
                          <span class="badge ${l.isAdmin?"badge-gold":l.role==="mod"?"badge-blue":"badge-muted"}">
                            ${l.role.toUpperCase()} · GM ${l.gmLevel}
                          </span>
                        </td>
                        <td>
                          ${l.characters.length>0?l.characters.map(k=>`<span class="admin-char-chip${k.deleted?" deleted":""}">${D(k.name)} <small>Nv.${k.level}</small></span>`).join(" "):'<span class="muted">—</span>'}
                        </td>
                        <td class="muted">${ze(l.lastLogin)}</td>
                        <td class="admin-row-actions">
                          <button type="button" class="btn btn-primary btn-xs" data-open-dossier="${D(l.gameAccount)}">Gerenciar</button>
                        </td>
                      </tr>
                    `).join("")}
              </tbody>
            </table>
          </div>
        </article>

        ${p?re(p):""}
      </div>
    `;const d=A.querySelector('[data-ref="playerSearch"]');let g=0;d?.addEventListener("input",()=>{r=d.value,window.clearTimeout(g),g=window.setTimeout(()=>void P(),260)}),A.querySelectorAll("[data-pfilter]").forEach(l=>{l.addEventListener("click",()=>{i=l.dataset.pfilter||"all",P()})}),A.querySelectorAll("[data-open-dossier]").forEach(l=>{l.addEventListener("click",()=>{const k=l.getAttribute("data-open-dossier");k&&L(k)})}),p&&J(p)}function re(d){const g=d.player;return`
      <aside class="glass-panel admin-dossier">
        <div class="admin-card-head">
          <div>
            <h3>${u("user",14)} ${D(g.displayName)}</h3>
            <span class="mono-sm muted">${D(g.gameAccount)} · ${D(g.provider)} · ID #${g.accountId}</span>
          </div>
          <button type="button" class="btn btn-ghost btn-xs" data-act="close-dossier">${u("x",13)}</button>
        </div>

        <div class="admin-dossier-meta">
          <div><span>Status</span><strong>${g.banned?`${u("ban",12)} BANIDO`:g.online?`${u("dot",10,"ico-online")} ONLINE`:"Offline"}</strong></div>
          <div><span>Último IP</span><strong class="mono-sm">${D(g.lastIp||"—")}</strong></div>
          <div><span>Tempo Jogado</span><strong>${pn(g.totalPlaySeconds)}</strong></div>
          <div><span>IMP / Crédito</span><strong>${g.imp} / ${g.credit}</strong></div>
          ${g.email?`<div><span>E-mail</span><strong class="mono-sm">${D(g.email)}</strong></div>`:""}
          ${g.banReason?`<div><span>Motivo Ban</span><strong style="color:#ff9aa6">${D(g.banReason)}</strong></div>`:""}
        </div>

        <div class="admin-box">
          <h4>${u("crown",13)} Cargo &amp; Permissão de Admin / GM</h4>
          <div class="admin-inline-form">
            <select class="admin-input" data-ref="roleSelect">
              <option value="user" ${g.role==="user"?"selected":""}>Jogador (user)</option>
              <option value="mod" ${g.role==="mod"?"selected":""}>Moderador (mod)</option>
              <option value="admin" ${g.role==="admin"?"selected":""}>Administrador (admin)</option>
            </select>
            <input type="number" class="admin-input admin-input-sm" data-ref="gmInput" min="0" max="99" value="${g.gmLevel}" title="GM Level (0-99)" />
            <button type="button" class="btn btn-primary btn-xs" data-act="save-role">Salvar Cargo</button>
          </div>
        </div>

        <div class="admin-box">
          <h4>${u("scale",14)} Moderação Imediata</h4>
          <input type="text" class="admin-input" data-ref="modReason" placeholder="Motivo do kick ou banimento (opcional)" value="${D(g.banReason||"")}" />
          <div class="admin-mod-buttons">
            <button type="button" class="btn btn-ghost btn-xs" data-act="kick-player">${u("zap",14)} Kickar Agora</button>
            <button type="button" class="btn btn-ghost btn-xs" data-act="unlock-player">${u("unlock",13)} Destravar Sessão</button>
            ${g.banned?`<button type="button" class="btn btn-primary btn-xs" data-act="unban-player">${u("check",13)} Desbanir Conta</button>`:`<button type="button" class="btn btn-danger btn-xs" data-act="ban-player">${u("ban",13)} Banir Conta</button>`}
          </div>
        </div>

        <div class="admin-box">
          <h4>${u("swords",14)} Personagens (${g.characters.length})</h4>
          ${g.characters.length===0?'<p class="muted">Nenhum personagem nesta conta.</p>':g.characters.map(l=>ee(l)).join("")}
        </div>

        <div class="admin-box">
          <div class="admin-card-head" style="margin-bottom:8px;">
            <h4>${u("fileText",14)} Logs Individuais do Jogador</h4>
            <div class="admin-filter-pills">
              <button type="button" class="admin-pill${b==="logins"?" active":""}" data-dlog="logins">Logins (${d.logs.logins.length})</button>
              <button type="button" class="admin-pill${b==="audit"?" active":""}" data-dlog="audit">Auditoria (${d.logs.audit.length})</button>
              <button type="button" class="admin-pill${b==="server"?" active":""}" data-dlog="server">Servidor (${d.logs.serverFiles.length+d.logs.gateway.length})</button>
            </div>
          </div>
          <div class="admin-mini-logs">
            ${ce(d)}
          </div>
        </div>
      </aside>
    `}function ee(d){return`
      <div class="admin-char-editor" data-char-id="${d.id}">
        <div class="admin-char-editor-head">
          <strong>${D(d.name)}</strong>
          <span class="badge badge-teal">${D(d.job)} · Nv.${d.level}</span>
          ${d.deleted?'<span class="badge badge-red">DELETADO</span>':""}
        </div>
        <div class="muted mono-sm" style="margin-bottom:6px;">
          Mapa: ${D(d.map)} (${d.x}, ${d.y}) · Ouro: ${Number(d.gold).toLocaleString("pt-BR")} · IMP: ${d.imp} · AP/TP: ${d.ap}/${d.tp}
        </div>
        <div class="admin-tp-bar">
          ${Br.map(g=>`<button type="button" class="admin-tp-btn" data-tp-char="${d.id}" data-tp-map="${g.map}" data-tp-x="${g.x}" data-tp-y="${g.y}">${u("mapPin",12)} ${g.label}</button>`).join("")}
        </div>
        <div class="admin-char-inputs">
          <label>Nível<input type="number" class="admin-input admin-input-sm" data-cf="level" value="${d.level}" min="1" max="200" /></label>
          <label>Ouro<input type="number" class="admin-input admin-input-sm" data-cf="gold" value="${d.gold}" min="0" /></label>
          <label>IMP<input type="number" class="admin-input admin-input-sm" data-cf="imp" value="${d.imp}" min="0" /></label>
          <label>AP<input type="number" class="admin-input admin-input-sm" data-cf="ap" value="${d.ap}" min="0" /></label>
          <label>TP<input type="number" class="admin-input admin-input-sm" data-cf="tp" value="${d.tp}" min="0" /></label>
        </div>
        <div class="admin-row-actions" style="margin-top:6px;">
          <button type="button" class="btn btn-primary btn-xs" data-save-char="${d.id}">Salvar Atributos</button>
          ${d.deleted?`<button type="button" class="btn btn-ghost btn-xs" data-restore-char="${d.id}">${u("refresh",13)} Restaurar Personagem</button>`:""}
        </div>
      </div>
    `}function ce(d){if(b==="logins")return d.logs.logins.length===0?'<p class="muted">Sem registros de login no SQL.</p>':d.logs.logins.map(l=>`
          <div class="admin-log-line">
            <span class="badge badge-teal">LOGIN</span>
            <span>${ze(l.loginTime)} → ${l.logoutTime?ze(l.logoutTime):"<strong>Ativo</strong>"}</span>
            <span class="mono-sm muted">${D(l.ip)}</span>
          </div>
        `).join("");if(b==="audit")return d.logs.audit.length===0?'<p class="muted">Sem ações administrativas nesta conta.</p>':d.logs.audit.map(l=>`
          <div class="admin-log-line">
            <span class="badge badge-gold">${D(l.action)}</span>
            <span>${ze(l.createdAt)} · <strong>${D(l.actorName||l.actorAccount)}</strong>: ${D(l.details||"")}</span>
          </div>
        `).join("");const g=[...d.logs.gateway.map(l=>({tag:`GW/${l.category}`,text:`[${ze(l.ts)}] ${l.message}`})),...d.logs.serverFiles.map(l=>({tag:l.file,text:l.text}))];return g.length===0?'<p class="muted">Nenhuma ocorrência encontrada nos logs dos servidores.</p>':g.map(l=>`
        <div class="admin-log-line mono-sm">
          <span class="badge badge-blue">${D(l.tag)}</span>
          <span>${D(l.text)}</span>
        </div>
      `).join("")}function J(d){const g=d.player.gameAccount,l=A.querySelector('[data-ref="roleSelect"]'),k=A.querySelector('[data-ref="gmInput"]'),R=A.querySelector('[data-ref="modReason"]');l?.addEventListener("change",()=>{k&&(l.value==="admin"?k.value="99":l.value==="mod"?k.value="50":k.value="0")}),A.querySelector('[data-act="close-dossier"]')?.addEventListener("click",()=>{c=null,p=null,be()}),A.querySelector('[data-act="save-role"]')?.addEventListener("click",async()=>{try{const x=l?.value||"user",N=Number(k?.value||0);await a.api.setPlayerRole(g,x,N),O(`Cargo de ${g} atualizado para ${x.toUpperCase()} (GM ${N}).`),await L(g)}catch(x){O(x instanceof Error?x.message:String(x),"err")}}),A.querySelector('[data-act="kick-player"]')?.addEventListener("click",async()=>{try{await a.api.kickPlayer(g,R?.value||""),O(`Jogador ${g} kickado com sucesso.`),await L(g)}catch(x){O(x instanceof Error?x.message:String(x),"err")}}),A.querySelector('[data-act="unlock-player"]')?.addEventListener("click",async()=>{try{await a.api.unlockPlayer(g),O(`Sessão de ${g} destravada (login_status=0).`),await L(g)}catch(x){O(x instanceof Error?x.message:String(x),"err")}}),A.querySelector('[data-act="ban-player"]')?.addEventListener("click",async()=>{try{await a.api.setPlayerBan(g,!0,R?.value||"Banido pela administração"),O(`Conta ${g} BANIDA e desconectada.`),await L(g)}catch(x){O(x instanceof Error?x.message:String(x),"err")}}),A.querySelector('[data-act="unban-player"]')?.addEventListener("click",async()=>{try{await a.api.setPlayerBan(g,!1,""),O(`Banimento de ${g} removido.`),await L(g)}catch(x){O(x instanceof Error?x.message:String(x),"err")}}),A.querySelectorAll("[data-tp-char]").forEach(x=>{x.addEventListener("click",async()=>{const N=Number(x.getAttribute("data-tp-char")),M=x.getAttribute("data-tp-map")||"garner",h=Number(x.getAttribute("data-tp-x")),$=Number(x.getAttribute("data-tp-y"));try{await a.api.updateCharacter(N,{map:M,x:h,y:$}),O(`Personagem #${N} teleportado para ${M} (${h}, ${$}).`),await L(g)}catch(F){O(F instanceof Error?F.message:String(F),"err")}})}),A.querySelectorAll("[data-save-char]").forEach(x=>{x.addEventListener("click",async()=>{const N=Number(x.getAttribute("data-save-char")),M=x.closest("[data-char-id]");if(!M)return;const h={};M.querySelectorAll("[data-cf]").forEach($=>{const F=$.getAttribute("data-cf");F&&(h[F]=Number($.value))});try{await a.api.updateCharacter(N,h),O(`Atributos do personagem #${N} atualizados no banco de dados.`),await L(g)}catch($){O($ instanceof Error?$.message:String($),"err")}})}),A.querySelectorAll("[data-restore-char]").forEach(x=>{x.addEventListener("click",async()=>{const N=Number(x.getAttribute("data-restore-char"));try{await a.api.updateCharacter(N,{deleted:0}),O(`Personagem #${N} restaurado.`),await L(g)}catch(M){O(M instanceof Error?M.message:String(M),"err")}})}),A.querySelectorAll("[data-dlog]").forEach(x=>{x.addEventListener("click",()=>{b=x.dataset.dlog||"logins",be()})})}function oe(){const d=E?.serverFiles||[];A.innerHTML=`
      <div class="glass-panel admin-toolbar">
        <div class="admin-filter-pills">
          ${[["all",`${u("fileText",13)} Todos`],["audit",`${u("shieldCheck",13)} Auditoria`],["gateway",`${u("globe",13)} Gateway Ao Vivo`],["logins",`${u("key",13)} Logins SQL`],["server",`${u("server",13)} Arquivos .log`],["player",`${u("search",13)} Por Jogador`]].map(([R,x])=>`<button type="button" class="admin-pill${w===R?" active":""}" data-lsrc="${R}">${x}</button>`).join("")}
        </div>

        <div class="admin-inline-form" style="width:100%;margin-top:8px;">
          ${w==="player"?`
                <input type="search" class="admin-input" data-ref="logsPlayerQ" placeholder="Digite a conta (ex: dc42788024bf) ou nick do personagem (ex: TesteRobert)..." value="${D(m)}" />
                <button type="button" class="btn btn-primary btn-sm" data-act="run-player-logs">Buscar Logs do Jogador</button>
              `:`
                ${w==="server"?`<select class="admin-input" data-ref="logFileSelect" style="max-width:300px;">
                        ${d.map(R=>`<option value="${D(R.id)}" ${R.id===S?"selected":""}>${D(R.id)} (${(R.sizeBytes/1024).toFixed(1)} KB)</option>`).join("")}
                      </select>`:""}
                <input type="search" class="admin-input" data-ref="logsQ" placeholder="Filtrar linhas por texto, IP, ação ou conta..." value="${D(y)}" />
                <button type="button" class="btn btn-primary btn-sm" data-act="run-logs">Filtrar</button>
                <button type="button" class="btn btn-ghost btn-sm" data-act="export-logs">${u("download",13)} Exportar .txt</button>
              `}
        </div>
      </div>

      <article class="glass-panel admin-card">
        ${_()}
      </article>
    `,A.querySelectorAll("[data-lsrc]").forEach(R=>{R.addEventListener("click",()=>{w=R.dataset.lsrc||"all",P()})});const g=A.querySelector('[data-ref="logsQ"]'),l=A.querySelector('[data-ref="logFileSelect"]'),k=A.querySelector('[data-ref="logsPlayerQ"]');l?.addEventListener("change",()=>{S=l.value,P()}),A.querySelector('[data-act="run-logs"]')?.addEventListener("click",()=>{y=g?.value||"",P()}),g?.addEventListener("keydown",R=>{R.key==="Enter"&&(y=g.value,P())}),A.querySelector('[data-act="run-player-logs"]')?.addEventListener("click",()=>{m=k?.value||"",P()}),k?.addEventListener("keydown",R=>{R.key==="Enter"&&(m=k.value,P())}),A.querySelector('[data-act="export-logs"]')?.addEventListener("click",()=>{const R=o(),x=new Blob([R],{type:"text/plain;charset=utf-8"}),N=URL.createObjectURL(x),M=document.createElement("a");M.href=N,M.download=`arquipelago-logs-${w}-${Date.now()}.txt`,M.click(),URL.revokeObjectURL(N)})}function _(){if(w==="player"){if(!B)return'<p class="muted admin-empty">Digite uma conta ou nome de personagem acima para ver todos os logs cruzados (Logins SQL + Auditoria + Gateway + Arquivos dos Servidores).</p>';const l=B;return`
        <div class="admin-card-head">
          <h3>${u("search",13)} Resultado para "${D(l.query)}" ${l.matchedAccount?`· Conta <code class="mono-sm">${D(l.matchedAccount)}</code>`:""}</h3>
        </div>
        <div class="admin-logs-stream">
          <h4 class="admin-log-group-title">${u("key",14)} Logins SQL (${l.logs.logins.length})</h4>
          ${l.logs.logins.length===0?'<p class="muted">Nenhum login encontrado.</p>':l.logs.logins.map(k=>`<div class="admin-log-line mono-sm"><span class="badge badge-teal">LOGIN</span><span>${ze(k.loginTime)} → ${k.logoutTime?ze(k.logoutTime):"ATIVO"} · IP ${D(k.ip)}</span></div>`).join("")}

          <h4 class="admin-log-group-title">${u("shieldCheck",14)} Auditoria (${l.logs.audit.length})</h4>
          ${l.logs.audit.length===0?'<p class="muted">Nenhuma auditoria encontrada.</p>':l.logs.audit.map(k=>`<div class="admin-log-line mono-sm"><span class="badge badge-gold">${D(k.action)}</span><span>[${ze(k.createdAt)}] ${D(k.actorName||k.actorAccount)} → ${D(k.targetAccount||"")} ${D(k.details||"")}</span></div>`).join("")}

          <h4 class="admin-log-group-title">${u("globe",14)} Gateway &amp; ${u("server",14)} Arquivos dos Servidores (${l.logs.gateway.length+l.logs.serverFiles.length})</h4>
          ${l.logs.gateway.map(k=>`<div class="admin-log-line mono-sm"><span class="badge badge-blue">GW/${D(k.category)}</span><span>[${ze(k.ts)}] ${D(k.message)}</span></div>`).join("")}
          ${l.logs.serverFiles.map(k=>`<div class="admin-log-line mono-sm"><span class="badge badge-muted">${D(k.file)}</span><span>${D(k.text)}</span></div>`).join("")}
        </div>
      `}const d=E;if(!d)return'<p class="muted admin-empty">Carregando logs...</p>';const g=[];return(w==="all"||w==="audit")&&g.push(`
        <h4 class="admin-log-group-title">${u("shieldCheck",14)} Auditoria Administrativa (${d.audit.length})</h4>
        ${d.audit.length===0?'<p class="muted">Nenhum registro de auditoria.</p>':d.audit.map(l=>`<div class="admin-log-line mono-sm"><span class="badge badge-gold">${D(l.action)}</span><span>[${ze(l.createdAt)}] <strong>${D(l.actorName||l.actorAccount)}</strong> ${l.targetAccount?`→ ${D(l.targetAccount)}`:""} ${l.targetChar?`(${D(l.targetChar)})`:""} ${D(l.details||"")}</span></div>`).join("")}
      `),(w==="all"||w==="gateway")&&g.push(`
        <h4 class="admin-log-group-title">${u("globe",14)} Gateway em Tempo Real (${d.gateway.length})</h4>
        ${d.gateway.length===0?'<p class="muted">Sem eventos de gateway.</p>':d.gateway.map(l=>`<div class="admin-log-line mono-sm"><span class="badge badge-${l.level==="error"?"red":l.level==="warn"?"gold":"teal"}">${D(l.category)}</span><span>[${ze(l.ts)}] ${D(l.message)} ${l.ip?`(${D(l.ip)})`:""}</span></div>`).join("")}
      `),(w==="all"||w==="logins")&&g.push(`
        <h4 class="admin-log-group-title">${u("key",14)} Logins / Sessões SQL (${d.logins.length})</h4>
        ${d.logins.length===0?'<p class="muted">Sem logins no filtro atual.</p>':d.logins.map(l=>`<div class="admin-log-line mono-sm"><span class="badge badge-teal">${D(l.gameAccount)}</span><span>${ze(l.loginTime)} → ${l.logoutTime?ze(l.logoutTime):"ATIVO"} · IP ${D(l.ip)}</span></div>`).join("")}
      `),w==="server"&&g.push(`
        <h4 class="admin-log-group-title">${u("server",14)} ${D(S||"Log do Servidor")} (${d.serverLines.length} linhas)</h4>
        ${d.serverLines.length===0?'<p class="muted">Arquivo vazio ou sem correspondências.</p>':d.serverLines.map(l=>`<div class="admin-log-line mono-sm"><span>${D(l.text)}</span></div>`).join("")}
      `),`<div class="admin-logs-stream">${g.join("")}</div>`}function o(){const d=E;if(!d)return"";const g=[];for(const l of d.audit)g.push(`[AUDIT] [${l.createdAt}] ${l.action} ${l.actorAccount} -> ${l.targetAccount||""} ${l.details||""}`);for(const l of d.gateway)g.push(`[GW/${l.category}] [${l.ts}] ${l.message}`);for(const l of d.logins)g.push(`[LOGIN] ${l.gameAccount} ${l.loginTime} -> ${l.logoutTime||"ACTIVE"} IP=${l.ip}`);for(const l of d.serverLines)g.push(`[${l.file}] ${l.text}`);return g.join(`
`)}function C(){const d=t;d&&(A.innerHTML=`
      <div class="admin-two-col">
        <article class="glass-panel admin-card">
          <div class="admin-card-head">
            <h3>${u("server",14)} Processos do Servidor Ativos (${d.processes.length})</h3>
          </div>
          <div class="admin-table-wrap">
            <table class="admin-table">
              <thead><tr><th>Processo</th><th>PID</th><th>RAM</th><th>CPU</th><th>Iniciado</th></tr></thead>
              <tbody>
                ${d.processes.map(g=>`
                  <tr>
                    <td><span class="status-dot online-dot"></span> <strong>${D(g.name)}.exe</strong></td>
                    <td class="mono-sm">${g.pid}</td>
                    <td>${g.ramMb} MB</td>
                    <td>${g.cpuSec}s</td>
                    <td class="muted">${ze(g.started)}</td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        </article>

        <article class="glass-panel admin-card">
          <div class="admin-card-head">
            <h3>${u("settings",14)} Controle de Reinicialização</h3>
          </div>
          <p class="muted" style="margin:0 0 14px;">
            Todas as ações são gravadas na auditoria do sistema. Use com cuidado quando houver jogadores online.
          </p>
          <div class="admin-server-actions">
            <button type="button" class="btn btn-ghost" data-srv-act="restart_gate">↻ Reiniciar GateServer</button>
            <button type="button" class="btn btn-ghost" data-srv-act="restart_game">↻ Reiniciar GameServers (00 / 01 / 02)</button>
            <button type="button" class="btn btn-danger" data-srv-act="restart_all">${u("alert",14)} Reiniciar Stack Completa do Jogo</button>
          </div>
        </article>
      </div>
    `,A.querySelectorAll("[data-srv-act]").forEach(g=>{g.addEventListener("click",async()=>{const l=g.getAttribute("data-srv-act");if(l&&window.confirm(`Confirmar ação "${l}" no servidor do jogo?`)){g.disabled=!0;try{await a.api.controlServer(l),O(`Comando ${l} executado com sucesso.`),window.setTimeout(()=>void P(),2500)}catch(k){O(k instanceof Error?k.message:String(k),"err")}finally{g.disabled=!1}}})}))}function W(){A.innerHTML=`
      <div class="admin-two-col">
        <article class="glass-panel admin-card">
          <div class="admin-card-head"><h3>${u("plus",14)} Publicar Novo Anúncio no Portal</h3></div>
          <form class="admin-ann-form" data-ref="annForm">
            <div class="admin-inline-form">
              <input type="text" class="admin-input" name="tag" placeholder="Tag (ex: EVENTO, PATCH)" value="NOVIDADE" required />
              <select class="admin-input" name="tagKind">
                <option value="gold">Dourado</option>
                <option value="teal">Turquesa</option>
                <option value="blue">Azul</option>
                <option value="red">Alerta Vermelho</option>
              </select>
              <input type="text" class="admin-input" name="dateLabel" placeholder="Data / Subtítulo" value="${D(new Date().toLocaleDateString("pt-BR"))}" />
            </div>
            <input type="text" class="admin-input" name="title" placeholder="Título do anúncio" required />
            <textarea class="admin-input admin-textarea" name="summary" rows="3" placeholder="Resumo principal..." required></textarea>
            <textarea class="admin-input admin-textarea" name="highlights" rows="3" placeholder="Destaques (1 por linha, opcional)"></textarea>
            <button type="submit" class="btn btn-primary">${u("megaphone",14)} Publicar Agora</button>
          </form>
        </article>

        <article class="glass-panel admin-card">
          <div class="admin-card-head"><h3>${u("newspaper",14)} Anúncios Publicados (${U.length})</h3></div>
          <div class="admin-feed">
            ${U.map(g=>`
              <div class="admin-feed-row">
                <div class="admin-feed-head">
                  <span><span class="badge badge-${D(g.tagKind)}">${D(g.tag)}</span> <strong>${D(g.title)}</strong></span>
                  ${g.id?`<button type="button" class="btn btn-danger btn-xs" data-del-ann="${g.id}">${u("trash",13)}</button>`:""}
                </div>
                <div class="admin-feed-body muted">${D(g.summary)}</div>
              </div>
            `).join("")}
          </div>
        </article>
      </div>
    `;const d=A.querySelector('[data-ref="annForm"]');d?.addEventListener("submit",async g=>{g.preventDefault();const l=new FormData(d),k=String(l.get("highlights")||"").split(/\r?\n/).map(R=>R.trim()).filter(Boolean);try{await a.api.createAnnouncement({tag:String(l.get("tag")||"NOVIDADE"),tagKind:String(l.get("tagKind")||"gold"),dateLabel:String(l.get("dateLabel")||""),title:String(l.get("title")||""),summary:String(l.get("summary")||""),highlights:k}),O("Anúncio publicado ao vivo no portal!"),await P()}catch(R){O(R instanceof Error?R.message:String(R),"err")}}),A.querySelectorAll("[data-del-ann]").forEach(g=>{g.addEventListener("click",async()=>{const l=Number(g.getAttribute("data-del-ann"));if(l)try{await a.api.deleteAnnouncement(l),O(`Anúncio #${l} removido.`),await P()}catch(k){O(k instanceof Error?k.message:String(k),"err")}})})}function pe(){const d=T||{exp:1,teamExp:1,drop:1,shipExp:1,fairyExp:1,missionGold:1,resource:1,maxLevel:80,extraExpMult:1,noDeathPenalty:!1,freeGuildCreate:!1,noticeSeq:0,noticeText:"",updatedBy:"Sistema",updatedAt:null},g=[];for(const h of n)for(const $ of h.characters||[])$.deleted||g.push({id:$.id,name:$.name,level:$.level,job:$.job,account:h.gameAccount});g.sort((h,$)=>$.level-h.level||h.name.localeCompare($.name)),!v&&g.length>0&&(v=g[0].id);const l=Math.round(d.exp*d.extraExpMult*100)/100,k=[{label:"1× Oficial",exp:1,teamExp:1,drop:1,shipExp:1,fairyExp:1,missionGold:1,resource:1,extraExpMult:1},{label:"2× Weekend",exp:2,teamExp:2,drop:1.5,shipExp:2,fairyExp:2,missionGold:2,resource:1.5,extraExpMult:1},{label:"5× Evento",exp:5,teamExp:5,drop:3,shipExp:5,fairyExp:5,missionGold:3,resource:3,extraExpMult:1},{label:"10× Fast",exp:10,teamExp:10,drop:5,shipExp:10,fairyExp:10,missionGold:5,resource:5,extraExpMult:1},{label:"50× Turbo",exp:50,teamExp:50,drop:10,shipExp:25,fairyExp:25,missionGold:10,resource:10,extraExpMult:1},{label:"100× Debug",exp:100,teamExp:100,drop:20,shipExp:50,fairyExp:50,missionGold:20,resource:20,extraExpMult:1},{label:"500× Max",exp:500,teamExp:500,drop:50,shipExp:100,fairyExp:100,missionGold:50,resource:50,extraExpMult:1}];A.innerHTML=`
      <div class="admin-two-col">
        <!-- Live Multipliers Form -->
        <article class="glass-panel admin-card">
          <div class="admin-card-head">
            <div>
              <h3>${u("zap",14)} Multiplicadores do Servidor (Ao Vivo)</h3>
              <p class="muted" style="margin:2px 0 0;font-size:0.78rem">
                Hot-reload automático nos GameServers em até 5s · Última atualização: <strong>${D(d.updatedBy)}</strong> (${ze(d.updatedAt)})
              </p>
            </div>
            <span class="badge badge-gold">EXP Efetivo: ${l}×</span>
          </div>

          <div class="admin-preset-bar">
            ${k.map((h,$)=>`<button type="button" class="btn btn-ghost btn-xs" data-rate-preset="${$}">${D(h.label)}</button>`).join("")}
          </div>

          <form class="admin-rates-form" data-ref="ratesForm">
            <div class="admin-rates-grid">
              <label class="admin-field">
                <span>EXP Solo (×)</span>
                <input type="number" step="0.1" min="0.1" max="10000" name="exp" class="admin-input" value="${d.exp}" />
              </label>
              <label class="admin-field">
                <span>EXP em Grupo (×)</span>
                <input type="number" step="0.1" min="0.1" max="10000" name="teamExp" class="admin-input" value="${d.teamExp}" />
              </label>
              <label class="admin-field">
                <span>Drop Rate (×)</span>
                <input type="number" step="0.1" min="0.1" max="1000" name="drop" class="admin-input" value="${d.drop}" />
              </label>
              <label class="admin-field">
                <span>EXP de Navio (×)</span>
                <input type="number" step="0.1" min="0.1" max="10000" name="shipExp" class="admin-input" value="${d.shipExp}" />
              </label>
              <label class="admin-field">
                <span>EXP de Fada (×)</span>
                <input type="number" step="0.1" min="0.1" max="10000" name="fairyExp" class="admin-input" value="${d.fairyExp}" />
              </label>
              <label class="admin-field">
                <span>Ouro de Missões (×)</span>
                <input type="number" step="0.1" min="0.1" max="10000" name="missionGold" class="admin-input" value="${d.missionGold}" />
              </label>
              <label class="admin-field">
                <span>Coleta / Recursos (×)</span>
                <input type="number" step="0.1" min="0.1" max="1000" name="resource" class="admin-input" value="${d.resource}" />
              </label>
              <label class="admin-field">
                <span>Mult. Extra de EXP (×)</span>
                <input type="number" step="0.1" min="0.1" max="10000" name="extraExpMult" class="admin-input" value="${d.extraExpMult}" />
              </label>
              <label class="admin-field">
                <span>Nível Máximo</span>
                <input type="number" step="1" min="1" max="255" name="maxLevel" class="admin-input" value="${d.maxLevel}" />
              </label>
            </div>

            <div class="admin-debug-toggles">
              <label class="admin-check-row">
                <input type="checkbox" name="noDeathPenalty"${d.noDeathPenalty?" checked":""} />
                <span><strong>${u("shieldCheck",14)} Sem Penalidade de Morte</strong> <small class="muted">(0% perda de EXP ao morrer — ideal para testes/debug)</small></span>
              </label>
              <label class="admin-check-row">
                <input type="checkbox" name="freeGuildCreate"${d.freeGuildCreate?" checked":""} />
                <span><strong>${u("castle",14)} Criação de Guilda Livre (Debug)</strong> <small class="muted">(dispensa nível 40, ouro e itens para testar guildas)</small></span>
              </label>
              <label class="admin-check-row">
                <input type="checkbox" name="announceInGame" checked />
                <span><strong>${u("megaphone",14)} Anunciar mudança no chat global do jogo</strong> <small class="muted">(exibe aviso dourado para todos online)</small></span>
              </label>
            </div>

            <div class="admin-inline-actions">
              <button type="submit" class="btn btn-primary">${u("save",14)} Aplicar Rates Ao Vivo</button>
              <button type="button" class="btn btn-ghost btn-sm" data-act="reset-rates-1x">↺ Restaurar Padrão 1×</button>
            </div>
          </form>
        </article>

        <!-- Live Broadcast + Quick Character Debug Presets -->
        <div class="admin-stack-col">
          <article class="glass-panel admin-card">
            <div class="admin-card-head">
              <h3>${u("megaphone",14)} Broadcast Ao Vivo no Jogo (Notice)</h3>
              <span class="badge badge-teal">Seq #${d.noticeSeq}</span>
            </div>
            <p class="muted" style="font-size:0.8rem;margin:0 0 8px">
              Envia um aviso global dourado instantâneo dentro do mundo do jogo para todos os jogadores online.
            </p>
            <form class="admin-inline-form" data-ref="broadcastForm">
              <input type="text" name="message" class="admin-input" placeholder="Ex: Evento 10x EXP ativado por 2 horas! Bom jogo!" maxlength="200" required style="flex:1" />
              <button type="submit" class="btn btn-primary btn-sm">Enviar Notice</button>
            </form>
            ${d.noticeText?`<div class="muted" style="font-size:0.74rem;margin-top:6px">Último notice: <code>${D(d.noticeText)}</code></div>`:""}
          </article>

          <article class="glass-panel admin-card">
            <div class="admin-card-head">
              <h3>${u("flask",14)} Presets Rápidos de Debug por Personagem</h3>
            </div>
            <p class="muted" style="font-size:0.8rem;margin:0 0 8px">
              Aplique ajustes instantâneos em qualquer personagem para testar classes, builds ou economia (reentre com o personagem se ele estiver online).
            </p>
            <div class="admin-inline-form" style="margin-bottom:10px">
              <select class="admin-input" data-ref="debugCharSelect" style="flex:1">
                ${g.length===0?'<option value="0">Nenhum personagem disponível</option>':g.map(h=>`<option value="${h.id}"${h.id===v?" selected":""}>${D(h.name)} — Nv.${h.level} ${D(h.job)} (${D(h.account)})</option>`).join("")}
              </select>
            </div>
            <div class="admin-debug-preset-grid">
              <button type="button" class="btn btn-primary btn-xs" data-debug-preset="boost_lv80">${u("zap",14)} Boost Teste Lv80 + 10M + 999 IMP</button>
              <button type="button" class="btn btn-ghost btn-xs" data-debug-preset="add_10_levels">${u("zap",13)} +10 Níveis (+15 AP / +10 TP)</button>
              <button type="button" class="btn btn-ghost btn-xs" data-debug-preset="add_1m_gold">${u("coins",13)} +1.000.000 Ouro</button>
              <button type="button" class="btn btn-ghost btn-xs" data-debug-preset="add_500_imp">${u("sparkles",13)} +500 IMP</button>
              <button type="button" class="btn btn-ghost btn-xs" data-debug-preset="full_hp_sp">${u("heart",13)} Full HP / SP</button>
              <button type="button" class="btn btn-danger btn-xs" data-debug-preset="reset_stats_refund_ap">${u("refresh",13)} Resetar Atributos (Devolver AP)</button>
            </div>
          </article>
        </div>
      </div>

      <!-- ItemInfo.txt Search & GM Command Helper -->
      <article class="glass-panel admin-card" style="margin-top:14px">
        <div class="admin-card-head">
          <div>
            <h3>${u("search",13)} Buscador de Itens &amp; Comandos GM (ItemInfo.txt)</h3>
            <p class="muted" style="font-size:0.78rem;margin:2px 0 0">Busque qualquer item por ID ou nome e copie o comando GM <code>&amp;make ID QTD</code> para spawnar dentro do jogo.</p>
          </div>
          <div class="admin-inline-form">
            <input type="search" class="admin-input" data-ref="itemSearchInput" placeholder="Buscar item (ex: Sword, 831, Fairy)..." value="${D(H)}" />
            <button type="button" class="btn btn-primary btn-xs" data-act="search-items">Buscar</button>
          </div>
        </div>
        <div class="admin-items-grid" data-ref="itemsGrid">
          ${Y.map(h=>`
            <div class="admin-item-card">
              <div class="admin-item-ico"><img data-gm-icon="${D(h.icon)}" alt="" /></div>
              <div class="admin-item-meta">
                <strong>#${h.id} · ${D(h.name)}</strong>
                <small class="muted">Nv.${h.needLv} · ${Number(h.price||0).toLocaleString("pt-BR")} G</small>
              </div>
              <button type="button" class="btn btn-ghost btn-xs" data-copy-make="${h.id}" title="Copiar comando GM">&amp;make</button>
            </div>
          `).join("")}
        </div>
      </article>
    `,a.apiBaseUrl&&A.querySelectorAll("img[data-gm-icon]").forEach(h=>{Jn(h,a.apiBaseUrl,h.dataset.gmIcon||"")});const R=A.querySelector('[data-ref="ratesForm"]');A.querySelectorAll("[data-rate-preset]").forEach(h=>{h.addEventListener("click",()=>{const $=k[Number(h.dataset.ratePreset)];if(!(!$||!R)){for(const[F,me]of Object.entries($)){if(F==="label")continue;const Me=R.elements.namedItem(F);Me&&(Me.value=String(me))}O(`Preset "${$.label}" preenchido! Clique em "Aplicar Rates Ao Vivo" para ativar.`)}})}),R?.addEventListener("submit",async h=>{h.preventDefault();const $=new FormData(R);try{const F=await a.api.updateServerRates({exp:Number($.get("exp")),teamExp:Number($.get("teamExp")),drop:Number($.get("drop")),shipExp:Number($.get("shipExp")),fairyExp:Number($.get("fairyExp")),missionGold:Number($.get("missionGold")),resource:Number($.get("resource")),extraExpMult:Number($.get("extraExpMult")),maxLevel:Number($.get("maxLevel")),noDeathPenalty:$.get("noDeathPenalty")==="on",freeGuildCreate:$.get("freeGuildCreate")==="on",announceInGame:$.get("announceInGame")==="on"});T=F.rates,O(`Rates atualizados ao vivo! (EXP ${F.rates.exp}× · Drop ${F.rates.drop}×)`),pe()}catch(F){O(F instanceof Error?F.message:String(F),"err")}}),A.querySelector('[data-act="reset-rates-1x"]')?.addEventListener("click",async()=>{try{T=(await a.api.updateServerRates({exp:1,teamExp:1,drop:1,shipExp:1,fairyExp:1,missionGold:1,resource:1,extraExpMult:1,maxLevel:80,noDeathPenalty:!1,freeGuildCreate:!1,announceInGame:!0})).rates,O("Rates restaurados para o padrão 1× oficial!"),pe()}catch(h){O(h instanceof Error?h.message:String(h),"err")}});const x=A.querySelector('[data-ref="broadcastForm"]');x?.addEventListener("submit",async h=>{h.preventDefault();const $=new FormData(x),F=String($.get("message")||"").trim();if(F)try{const me=await a.api.sendLiveBroadcast(F);T&&(T.noticeSeq=me.noticeSeq,T.noticeText=me.message),O(`Broadcast #${me.noticeSeq} enviado para os GameServers!`),pe()}catch(me){O(me instanceof Error?me.message:String(me),"err")}});const N=A.querySelector('[data-ref="debugCharSelect"]');N?.addEventListener("change",()=>{v=Number(N.value)||0}),A.querySelectorAll("[data-debug-preset]").forEach(h=>{h.addEventListener("click",async()=>{const $=h.dataset.debugPreset;if(!v){O("Selecione um personagem primeiro.","err");return}h.disabled=!0;try{await a.api.applyDebugCharPreset(v,$),O(`Preset "${$}" aplicado ao personagem #${v}!`),await P()}catch(F){O(F instanceof Error?F.message:String(F),"err")}finally{h.disabled=!1}})});const M=async()=>{H=A.querySelector('[data-ref="itemSearchInput"]')?.value.trim()||"";try{Y=(await a.api.searchGameItems(H,24)).items||[],pe()}catch($){O($ instanceof Error?$.message:String($),"err")}};A.querySelector('[data-act="search-items"]')?.addEventListener("click",()=>void M()),A.querySelector('[data-ref="itemSearchInput"]')?.addEventListener("keydown",h=>{h.key==="Enter"&&(h.preventDefault(),M())}),A.querySelectorAll("[data-copy-make]").forEach(h=>{h.addEventListener("click",async()=>{const $=`&make ${h.dataset.copyMake} 1`;try{await navigator.clipboard.writeText($),O(`Comando "${$}" copiado! Cole no chat do jogo com sua conta GM.`)}catch{window.prompt("Comando GM:",$)}})})}return P(),e}class Ys{constructor(e){Ma(this,"base");this.base=e.replace(/\/+$/,"")}async listMyCharacters(e){const s=await fetch(`${this.base}/api/me/characters`,{headers:{Authorization:`Bearer ${e}`},cache:"no-store"}),t=await s.json().catch(()=>({}));if(!s.ok)throw new Error(t.error||`Erro HTTP ${s.status}`);return t}async getCharacter(e){const s=await fetch(`${this.base}/api/characters/${encodeURIComponent(e)}`,{cache:"no-store"}),t=await s.json().catch(()=>({}));if(!s.ok)throw new Error(t.error||`Personagem não encontrado (${s.status})`);return t.character}}const un=new Map,mn=new Map;function gn(a,e,s){let t=e;const n=Math.min(a.length,e+s);for(;t<n&&a[t]!==0;)t++;let r="";for(let i=e;i<t;i++)r+=String.fromCharCode(a[i]);return r.trim()}function Gr(a){if(a.byteLength<120)return null;const e=new DataView(a),s=new Uint8Array(a),t=e.getUint32(0,!0),n=e.getUint32(104,!0),r=e.getUint32(108,!0),i=e.getUint32(112,!0);if(r===0||120+n+r>a.byteLength)return null;const c=[];if(n>4){let L=120,z=t;t===0&&(z=e.getUint32(L,!0),L+=4);const be=e.getUint32(L,!0);L+=4;const re=be>0?Math.floor((120+n-L)/be):0;for(let ee=0;ee<be;ee++){const ce=L+ee*re;if(ce+172>120+n)break;const J=z===0?1:e.getFloat32(ce,!0),oe=z===0?0:e.getUint32(ce+4,!0);let _="",o=0,C=[0,0,0,0];if(re>=1004&&z>=4096){const W=ce+4+4+68+96;o=e.getUint32(W+36,!0),C=[s[W+40],s[W+41],s[W+42],s[W+43]],_=gn(s,W+44,64)}else{const pe=gn(s,ce,re).match(/[A-Za-z0-9_\\/-]+\.(bmp|tga|dds|png)/i);pe&&(_=pe[0])}c.push({opacity:Number.isFinite(J)?J:1,transpType:oe,texFile:_,colorkeyType:o,colorkey:C})}}let p=120+n,b=t;t===0&&(b=e.getUint32(p,!0),p+=4);const w=e.getUint32(p,!0),S=e.getUint32(p+8,!0),y=e.getUint32(p+12,!0),m=e.getUint32(p+16,!0),E=e.getUint32(p+20,!0),B=b>=4100,U=B?e.getUint32(p+28,!0):0;p+=B?128:120,B&&U>0&&(p+=U*8);let T=[];if(!B&&m>0)for(let L=0;L<m;L++)T.push({primitiveNum:e.getUint32(p,!0),startIndex:e.getUint32(p+4,!0),vertexNum:e.getUint32(p+8,!0),minIndex:e.getUint32(p+12,!0)}),p+=16;if(S<=0||p+S*12>a.byteLength)return null;const H=new Float32Array(S*3);for(let L=0;L<S*3;L++)H[L]=e.getFloat32(p,!0),p+=4;let Y=null;if(w&16){Y=new Float32Array(S*3);for(let L=0;L<S*3;L++)Y[L]=e.getFloat32(p,!0),p+=4}let v=null;const V=(w&3840)>>8;if(V>=1){v=new Float32Array(S*2);for(let L=0;L<S*2;L++)v[L]=e.getFloat32(p,!0),p+=4;V>1&&(p+=(V-1)*S*8)}w&64&&(p+=S*4);let A=null,I=null,O=null;if(E>0){A=new Uint8Array(S*4),I=new Float32Array(S*4);for(let L=0;L<S;L++)A[L*4]=s[p],A[L*4+1]=s[p+1],A[L*4+2]=s[p+2],A[L*4+3]=s[p+3],p+=4,I[L*4]=e.getFloat32(p,!0),I[L*4+1]=e.getFloat32(p+4,!0),I[L*4+2]=e.getFloat32(p+8,!0),I[L*4+3]=e.getFloat32(p+12,!0),p+=16;O=new Uint32Array(E);for(let L=0;L<E;L++)O[L]=B?e.getUint32(p,!0):s[p],p+=B?4:1}const ne=new Uint32Array(y);for(let L=0;L<y;L++)ne[L]=e.getUint32(p,!0),p+=4;if(B&&m>0)for(let L=0;L<m&&!(p+16>120+n+r);L++)T.push({primitiveNum:e.getUint32(p,!0),startIndex:e.getUint32(p+4,!0),vertexNum:e.getUint32(p+8,!0),minIndex:e.getUint32(p+12,!0)}),p+=16;let P=null;if(i>=8){let L=120+n+r;t===0&&(L+=4);const z=e.getUint32(L,!0);if(L+=4,z&1){const be=e.getUint32(L,!0);L+=4;const re=t>=4097?140:68;for(let ee=0;ee<be&&L+re<=a.byteLength;ee++){const ce=e.getUint32(L,!0);if(ce===0||P===null){const J=new Float32Array(16);for(let oe=0;oe<16;oe++)J[oe]=e.getFloat32(L+4+oe*4,!0);if(P=J,ce===0)break}L+=re}}}return{materials:c,vertexNum:S,positions:H,normals:Y,uvs:v,blendIdx:A,blendWeights:I,boneMap:O,indices:ne,subsets:T,dummy0Mat:P}}function vn(a,e){const s=`${a}::${e}`,t=mn.get(s);if(t)return t;const n=(async()=>{try{const r=a.replace(/\/+$/,""),i=await fetch(`${r}/assets/${e}`);if(!i.ok)return null;const c=await i.arrayBuffer();return Gr(c)}catch{return null}})();return mn.set(s,n),n}function zr(a,e){const s=`${a}::${e}`,t=un.get(s);if(t)return t;const n=(async()=>{try{const r=a.replace(/\/+$/,""),i=await fetch(`${r}/api/armory/pose/${e}`);if(!i.ok)return null;const c=await i.json();return c?.ok&&Array.isArray(c.frames)&&c.frames.length>0?c:null}catch{return null}})();return un.set(s,n),n}async function Fr(a,e,s,t,n){if(!s)return null;const r=s.replace(/\\/g,"/").split("/").pop()||s,i=a.replace(/\/+$/,""),c=`texture/${e}/${r}`;let p=null;return/\.tga$/i.test(r)?p=await Xa(a,c):p=`${i}/assets/${c}`,p?new Promise(b=>{const w=new Image;w.crossOrigin="anonymous",w.onload=()=>{try{const S=w.naturalWidth||w.width,y=w.naturalHeight||w.height,m=document.createElement("canvas");m.width=S,m.height=y;const E=m.getContext("2d");if(!E){b(null);return}E.drawImage(w,0,0);let B=!1;if(t===1||t===2){const T=E.getImageData(0,0,S,y),H=T.data,Y=t===2?H[0]:n[2],v=t===2?H[1]:n[1],V=t===2?H[2]:n[0];for(let A=0;A<H.length;A+=4)Math.abs(H[A]-Y)<=10&&Math.abs(H[A+1]-v)<=10&&Math.abs(H[A+2]-V)<=10&&(H[A+3]=0,B=!0);B&&E.putImageData(T,0,0)}const U=new Tr(m);U.flipY=!1,U.colorSpace=Fn,U.wrapS=on,U.wrapT=on,U.needsUpdate=!0,b({texture:U,hasAlpha:B})}catch{b(null)}},w.onerror=()=>b(null),w.src=p}):null}function Vr(a,e){const s=new Float32Array(16);for(let t=0;t<4;t++){const n=t*4,r=a[n],i=a[n+1],c=a[n+2],p=a[n+3];for(let b=0;b<4;b++)s[n+b]=r*e[b]+i*e[4+b]+c*e[8+b]+p*e[12+b]}return s}function jr(a){const e=new Yn().set(a[0],a[4],a[8],a[12],a[1],a[5],a[9],a[13],a[2],a[6],a[10],a[14],a[3],a[7],a[11],a[15]);if(Math.abs(e.determinant())<1e-8)return null;e.invert();const s=e.elements;return new Float32Array([s[0],s[1],s[2],s[3],s[4],s[5],s[6],s[7],s[8],s[9],s[10],s[11],s[12],s[13],s[14],s[15]])}function Wr(a){return new Yn().set(a[0],a[8],a[4],a[12],a[2],a[10],a[6],a[14],a[1],a[9],a[5],a[13],a[3],a[11],a[7],a[15])}function Zn(a,e,s,t){let n=!1,r=0;const i=Math.max(200,a.clientWidth||260),c=Math.max(240,a.clientHeight||320);let p;try{p=new zn({antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{return t?.onError?.(),{dispose:()=>{},resetRotation:()=>{}}}p.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),p.setSize(i,c,!1),p.outputColorSpace=Fn,p.toneMapping=Vn,p.toneMappingExposure=1.08;const b=p.domElement;b.className="char3d-canvas",a.innerHTML="",a.appendChild(b);const w=new jn,S=new Wn(34,i/c,.1,40);S.position.set(0,1.25,4.3),S.lookAt(0,1.08,0);const y=new Cr(16182486,1779256,1.25);w.add(y);const m=new Ss(16773590,1.55);m.position.set(2.4,3.8,4.2),w.add(m);const E=new Ss(5425116,.9);E.position.set(-2.8,2.2,-3),w.add(E);const B=new Ss(14261829,.45);B.position.set(-2,1,2.5),w.add(B);const U=new As,T=new Mr(.68,.76,.06,40),H=new ks({color:1449257,metalness:.65,roughness:.35}),Y=new Pa(T,H);Y.position.y=-.04,U.add(Y);const v=new Er(.7,.018,12,48),V=new ks({color:13935700,metalness:.85,roughness:.25,emissive:6044688,emissiveIntensity:.45}),A=new Pa(v,V);A.rotation.x=Math.PI/2,A.position.y=-.005,U.add(A),w.add(U);const I=new As;w.add(I);let O=0,ne=0,P=!1,L=0,z=!1;const be=d=>{P=!0,z=!0,ne=0,L=d.clientX,b.setPointerCapture?.(d.pointerId),b.classList.add("dragging")},re=d=>{if(!P)return;const g=d.clientX-L;L=d.clientX;const l=g*.012;O+=l,ne=l},ee=d=>{P&&(P=!1,b.releasePointerCapture?.(d.pointerId),b.classList.remove("dragging"))};b.addEventListener("pointerdown",be),window.addEventListener("pointermove",re),window.addEventListener("pointerup",ee),window.addEventListener("pointercancel",ee);const ce=new ResizeObserver(()=>{if(n)return;const d=Math.max(160,a.clientWidth||260),g=Math.max(200,a.clientHeight||320);p.setSize(d,g,!1),S.aspect=d/g,S.updateProjectionMatrix()});ce.observe(a);const J=[],oe=[],_=[T,H,v,V];let o=null;function C(d){if(!o||o.frames.length===0)return;const g=o.frames[d%o.frames.length],l=g.skin;for(const k of J){const{parsed:R,posAttr:x,normAttr:N}=k,M=x.array,h=R.positions,$=R.blendIdx,F=R.blendWeights,me=R.boneMap;if($&&F&&me){const Me=N?N.array:null,f=R.normals;for(let qe=0;qe<R.vertexNum;qe++){const Ee=qe*3,$t=qe*4,$e=h[Ee],pt=h[Ee+1],ft=h[Ee+2];let Et=0,Le=0,xt=0,Se=0,rt=0,Ze=0;const ot=!!(Me&&f),It=ot?f[Ee]:0,Ae=ot?f[Ee+1]:0,Gt=ot?f[Ee+2]:0;for(let it=0;it<4;it++){const lt=F[$t+it];if(lt<=0)continue;const zt=me[$[$t+it]],ge=l[zt];ge&&(Et+=lt*($e*ge[0]+pt*ge[4]+ft*ge[8]+ge[12]),Le+=lt*($e*ge[1]+pt*ge[5]+ft*ge[9]+ge[13]),xt+=lt*($e*ge[2]+pt*ge[6]+ft*ge[10]+ge[14]),ot&&(Se+=lt*(It*ge[0]+Ae*ge[4]+Gt*ge[8]),rt+=lt*(It*ge[1]+Ae*ge[5]+Gt*ge[9]),Ze+=lt*(It*ge[2]+Ae*ge[6]+Gt*ge[10])))}M[Ee]=Et,M[Ee+1]=xt,M[Ee+2]=Le,Me&&(Me[Ee]=Se,Me[Ee+1]=Ze,Me[Ee+2]=rt)}x.needsUpdate=!0,N&&(N.needsUpdate=!0)}}for(const k of oe){const R=g.dummies[String(k.dummyId)];if(!R)continue;const x=k.invDummy0?Vr(k.invDummy0,R):R,N=Wr(x);k.group.matrixAutoUpdate=!1,k.group.matrix.copy(N),k.group.matrixWorldNeedsUpdate=!0}}async function W(d,g){const l=new Xn,k=new Float32Array(d.vertexNum*3);for(let h=0;h<d.vertexNum;h++){const $=h*3;k[$]=d.positions[$],k[$+1]=d.positions[$+2],k[$+2]=d.positions[$+1]}const R=new fa(k,3);l.setAttribute("position",R);let x=null;if(d.normals){const h=new Float32Array(d.vertexNum*3);for(let $=0;$<d.vertexNum;$++){const F=$*3;h[F]=d.normals[F],h[F+1]=d.normals[F+2],h[F+2]=d.normals[F+1]}x=new fa(h,3),l.setAttribute("normal",x)}if(d.uvs&&l.setAttribute("uv",new fa(new Float32Array(d.uvs),2)),l.setIndex(new fa(new Uint32Array(d.indices),1)),d.subsets.length>0){l.clearGroups();for(let h=0;h<d.subsets.length;h++){const $=d.subsets[h];l.addGroup($.startIndex,$.primitiveNum*3,Math.min(h,Math.max(0,d.materials.length-1)))}}x||l.computeVertexNormals(),_.push(l);const N=[],M=d.materials.length>0?d.materials:[{opacity:1,transpType:0,texFile:"",colorkeyType:0,colorkey:[0,0,0,0]}];for(const h of M){const $=h.texFile?await Fr(e,g,h.texFile,h.colorkeyType,h.colorkey):null;$?.texture&&_.push($.texture);const F=h.opacity<.98||h.transpType>0,me=new ks({map:$?.texture||null,color:$?.texture?16777215:13154458,roughness:.72,metalness:g==="item"?.35:.08,side:Pr,alphaTest:$?.hasAlpha?.35:0,transparent:F,opacity:F?Math.max(.25,Math.min(1,h.opacity)):1});_.push(me),N.push(me)}return{geometry:l,posAttr:R,normAttr:x,materials:N}}let pe=!1;return(async()=>{const[d,g,l]=await Promise.all([zr(e,s.raceId),Promise.all(s.parts.map(M=>vn(e,M.lgo).then(h=>({...M,parsed:h})))),Promise.all(s.weapons.map(M=>vn(e,M.lgo).then(h=>({...M,parsed:h}))))]);if(n)return;o=d;for(const M of g){if(!M.parsed)continue;const h=await W(M.parsed,"character");if(n)return;const $=new Pa(h.geometry,h.materials.length===1?h.materials[0]:h.materials);I.add($),J.push({parsed:M.parsed,geometry:h.geometry,posAttr:h.posAttr,normAttr:h.normAttr,mesh:$}),pe=!0}for(const M of l){if(!M.parsed)continue;const h=await W(M.parsed,"item");if(n)return;const $=new As,F=new Pa(h.geometry,h.materials.length===1?h.materials[0]:h.materials);$.add(F),I.add($),oe.push({dummyId:M.dummyId,invDummy0:M.parsed.dummy0Mat?jr(M.parsed.dummy0Mat):null,group:$})}if(!pe){t?.onError?.();return}C(0);const k=new _r;for(const M of J)M.geometry.computeBoundingBox(),M.geometry.boundingBox&&k.union(M.geometry.boundingBox);if(!k.isEmpty()){const M=new rn,h=new rn;k.getSize(M),k.getCenter(h),I.position.set(-h.x,-k.min.y,-h.z);const $=Math.max(1.3,M.y),F=$*.52,me=$/(2*Math.tan(Lr.degToRad(S.fov*.5)))*1.24;S.position.set(0,F+$*.04,Math.max(2.6,me)),S.lookAt(0,F,0)}t?.onReady?.();const R=performance.now();let x=0;const N=M=>{if(!n){if(r=window.requestAnimationFrame(N),o&&o.frames.length>1){const h=(M-R)/1e3,$=Math.floor(h*(o.fps||10))%o.frames.length;$!==x&&(x=$,C($))}P||(Math.abs(ne)>4e-4?(O+=ne,ne*=.92):z||(O+=.0045)),I.rotation.y=O,U.rotation.y=O*.25,p.render(w,S)}};r=window.requestAnimationFrame(N)})(),{resetRotation(){O=0,ne=0,z=!0},dispose(){n=!0,r&&window.cancelAnimationFrame(r),ce.disconnect(),b.removeEventListener("pointerdown",be),window.removeEventListener("pointermove",re),window.removeEventListener("pointerup",ee),window.removeEventListener("pointercancel",ee);for(const d of _)try{d.dispose()}catch{}try{p.dispose()}catch{}}}}const Xr={head:"slotHead",face:"slotFace",body:"slotBody",glove:"slotGlove",shoes:"slotShoes",neck:"slotNeck",lhand:"slotLhand",rhand:"slotRhand",ring1:"slotRing",ring2:"slotRing",fairy:"slotFairy",wing:"slotWing",cloak:"slotCloak",mount:"slotMount"};function we(a){return String(a??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function Qe(a){return Number(a||0).toLocaleString("pt-BR")}function ht(a){return a>=1e6?`${(a/1e6).toFixed(1)}M`:a>=1e4?`${(a/1e3).toFixed(1)}K`:Qe(a)}function Os(a){if(!a)return"Sem registro";const e=new Date(a);return Number.isNaN(e.getTime())?String(a).slice(0,16).replace("T"," "):e.toLocaleString("pt-BR",{day:"2-digit",month:"2-digit",year:"2-digit",hour:"2-digit",minute:"2-digit"})}function hn(a,e){const s=e===a.link&&a.filled,t=Xr[a.key]||"shield";return a.filled&&a.item?`
      <button type="button" class="rpg-eq-socket filled${s?" selected":""}" data-eq-link="${a.link}" title="${we(a.label)}: ${we(a.item.name)}">
        <img class="rpg-eq-img" data-item-icon="${we(a.item.icon)}" alt="${we(a.item.name)}" />
        ${a.item.forgeLv>0?`<span class="rpg-eq-forge">+${a.item.forgeLv}</span>`:""}
      </button>
    `:`
    <div class="rpg-eq-socket empty" title="${we(a.label)} (vazio)">
      <span class="rpg-eq-silhouette">${u(t,20)}</span>
    </div>
  `}function _s(a){if(!a?.item)return'<div class="rpg-tip-empty">Selecione um equipamento nos slots ao lado do personagem para inspecionar seus bônus.</div>';const e=a.item;return`
    <div class="rpg-tip-ico">
      <img data-item-icon="${we(e.icon)}" alt="" />
      ${e.forgeLv>0?`<span class="rpg-eq-forge">+${e.forgeLv}</span>`:""}
    </div>
    <div class="rpg-tip-body">
      <div class="rpg-tip-head">
        <strong>${we(e.name)}</strong>
        <span class="rpg-tip-sub">${we(a.label)}${e.needLv>0?` · Req. Nv.${e.needLv}`:""}</span>
      </div>
      <div class="rpg-tip-attrs">
        ${e.bonuses.length>0?e.bonuses.map(s=>`<span class="rpg-tip-bonus">${we(s.label)} <b>${s.value>0?"+":""}${s.value}${s.pct?"%":""}</b></span>`).join(""):`<span class="rpg-tip-desc">${we(e.desc||"Item equipado")}</span>`}
        ${e.durMax>0?`<span class="rpg-tip-dur">Dur. ${e.durCur}/${e.durMax}</span>`:""}
      </div>
    </div>
  `}function Yr(a,e){const s=e.character,t=s.stats,n=e.buildShareUrl(s.name),r=s.look.slots.filter(v=>v.side==="left"),i=s.look.slots.filter(v=>v.side==="right"),c=s.look.slots.find(v=>v.filled);let p=c?c.link:null,b=null;const w=e.backLabel.replace(/^[←\s]+/,""),S=s.look.slots.find(v=>v.link===p&&v.filled)||null;document.body.classList.add("sheet-single-screen");async function y(){try{await navigator.clipboard.writeText(n),e.onToast?.(`Link de ${s.name} copiado!`)}catch{window.prompt("Copie o link compartilhável:",n)}}function m(v){v.querySelectorAll("img[data-item-icon]").forEach(V=>{Jn(V,e.apiBaseUrl,V.dataset.itemIcon||"")})}a.innerHTML=`
    <div class="rpg-sheet-frame">
      <!-- Chamfered Antique-Brass Top Window Bar (Inspired by Images 5 & 7) -->
      <header class="rpg-sheet-topbar">
        <div class="rpg-tb-left">
          <button type="button" class="rpg-btn-icon" data-act="back-sheet" title="${we(w)}">
            ${u("arrowLeft",15)}
            <span class="rpg-tb-back-lbl">${we(w)}</span>
          </button>
          <div class="rpg-tb-identity">
            <div class="rpg-tb-name-row">
              <h1>${we(s.name)}</h1>
              <span class="rpg-presence ${s.online?"on":"off"}">${u("dot",8)} ${s.online?"Online":"Offline"}</span>
            </div>
            <div class="rpg-tb-sub">
              <span>${we(s.job)}</span>
              <span class="rpg-sep">·</span>
              <span>${we(s.race.name)}</span>
              ${s.guildName?`<span class="rpg-sep">·</span><span class="rpg-guild">${u("shield",11)} ${we(s.guildName)}</span>`:""}
              <span class="rpg-sep hide-mob">·</span>
              <span class="hide-mob">${u("mapPin",11)} ${we(s.mapLabel)} (${s.x}, ${s.y})</span>
            </div>
          </div>
        </div>

        <div class="rpg-tb-right">
          <span class="rpg-lock-tag hide-mob">${u("lock",11)} Somente Leitura</span>
          ${e.onLaunchGame?`<button type="button" class="rpg-btn-brass" data-act="play-char">${u("play",12)} <span>Jogar</span></button>`:""}
          <button type="button" class="rpg-btn-gold" data-act="copy-share" title="Copiar link compartilhável">${u("link",13)} <span class="hide-mob">Compartilhar</span></button>
          <div class="rpg-lv-crest" title="Nível ${s.level}">
            <small>LV.</small>
            <strong>${String(s.level).padStart(2,"0")}</strong>
          </div>
        </div>
      </header>

      <!-- Main Engraved 2-Panel RPG Window (PC: Left Paper-Doll / Right Open Stats+Skills | Mobile: Top Paper-Doll / Bottom Tabbed) -->
      <div class="rpg-sheet-body">
        <!-- PANEL 1: Authentic Paper-Doll (7 Left Sockets + 3D Rotatable Character + 7 Right Sockets + Tooltip + Currency) -->
        <section class="rpg-doll-pane">
          <div class="rpg-paperdoll-arena">
            <div class="rpg-eq-rail left">
              ${r.map(v=>hn(v,p)).join("")}
            </div>

            <div class="rpg-3d-alcove">
              <div class="rpg-alcove-glow" aria-hidden="true"></div>
              <div class="rpg-3d-viewport" data-ref="viewer3d" title="Arraste na horizontal para girar em 360°">
                <div class="char3d-loading" data-ref="viewer-loading">Carregando modelo 3D...</div>
              </div>
              <div class="sheet-char3d-fallback hidden" data-ref="viewer-fallback">
                <div class="sheet-medallion">
                  <div class="sheet-medallion-ring">
                    <img class="sheet-char-art" data-char-artwork="texture/ui/HEAD/${Math.max(1,Math.min(4,s.race.id))}.tga" alt="${we(s.name)}" />
                  </div>
                </div>
              </div>
              <div class="rpg-3d-hud-bar">
                <span class="rpg-3d-hint">${u("rotateCcw",11)} Girar 360°</span>
                <button type="button" class="rpg-3d-reset" data-act="reset-3d" title="Centralizar de frente">${u("refresh",11)} Frente</button>
              </div>
            </div>

            <div class="rpg-eq-rail right">
              ${i.map(v=>hn(v,p)).join("")}
            </div>
          </div>

          <!-- Desktop Engraved Item Tooltip + Currency Strip (Images 5 & 7!) -->
          <div class="rpg-doll-bottom-pc">
            <div class="rpg-tooltip-box" data-ref="equip-inspector-pc">
              ${_s(S)}
            </div>
            <div class="rpg-currency-bar">
              <span>${u("coins",13,"ico-gold")} <strong>${Qe(s.gold)} G</strong></span>
              <span>${u("trophy",12,"ico-amber")} <strong>${ht(s.fame)}</strong> <small>Fama</small></span>
              <span>${u("ship",12,"ico-teal")} <strong>Nv.${s.sailLv}</strong> <small>Naval</small></span>
              <span>${u("leaf",12,"ico-green")} <strong>Nv.${s.liveLv}</strong> <small>Vida</small></span>
              <span class="rpg-saved-stamp">${u("clock",11)} ${Os(s.lastSeen)}</span>
            </div>
          </div>
        </section>

        <!-- PANEL 2: Authentic Open RPG Stats & Skills Panel (Inspired by Image 0 & Image 7!) -->
        <section class="rpg-stats-pane">
          <!-- Classic RPG Inside-Bar Health, Mana & EXP -->
          <div class="rpg-vitals-block">
            <div class="rpg-vitals-two">
              <div class="rpg-vital-item">
                <div class="rpg-vital-lbl">${u("heart",12,"ico-hp")} <span>Vida</span></div>
                <div class="rpg-bar-track hp">
                  <div class="rpg-bar-fill hp" style="width:${t.hpPct}%"></div>
                  <span class="rpg-bar-text">${Qe(t.hp)} / ${Qe(t.maxHp)} (${t.hpPct}%)</span>
                </div>
              </div>
              <div class="rpg-vital-item">
                <div class="rpg-vital-lbl">${u("droplet",12,"ico-sp")} <span>Mana</span></div>
                <div class="rpg-bar-track sp">
                  <div class="rpg-bar-fill sp" style="width:${t.spPct}%"></div>
                  <span class="rpg-bar-text">${Qe(t.sp)} / ${Qe(t.maxSp)} (${t.spPct}%)</span>
                </div>
              </div>
            </div>
            <div class="rpg-xp-row">
              <span class="rpg-xp-lbl">${u("sparkles",11,"ico-gold")} EXP</span>
              <div class="rpg-bar-track xp">
                <div class="rpg-bar-fill xp" style="width:${t.expPct}%"></div>
              </div>
              <span class="rpg-xp-val">${t.expPct}%</span>
            </div>
          </div>

          <!-- Mobile Engraved Sub-Tab Strip -->
          <div class="rpg-mob-tabs" role="tablist">
            <button type="button" class="rpg-mob-tab active" data-mob-tab="stats">${u("barChart",12)} Atributos</button>
            <button type="button" class="rpg-mob-tab" data-mob-tab="skills">${u("sparkles",12)} Skills (${s.skills.length})</button>
            <button type="button" class="rpg-mob-tab" data-mob-tab="item">${u("shield",12)} Item &amp; Info</button>
          </div>

          <!-- Open Stats Content (Zero gray box soup — clean Image-0 open rows + engraved hairlines!) -->
          <div class="rpg-pane-slot active" data-mob-pane="stats">
            <!-- Base Attributes Engraved Strip -->
            <div class="rpg-base-strip">
              <div class="rpg-base-cell"><small>FOR</small><strong>${t.base.str}${t.base.gearStr?`<em>+${t.base.gearStr}</em>`:""}</strong></div>
              <div class="rpg-base-cell"><small>AGI</small><strong>${t.base.agi}${t.base.gearAgi?`<em>+${t.base.gearAgi}</em>`:""}</strong></div>
              <div class="rpg-base-cell"><small>ACC</small><strong>${t.base.dex}${t.base.gearDex?`<em>+${t.base.gearDex}</em>`:""}</strong></div>
              <div class="rpg-base-cell"><small>CON</small><strong>${t.base.con}${t.base.gearCon?`<em>+${t.base.gearCon}</em>`:""}</strong></div>
              <div class="rpg-base-cell"><small>ESP</small><strong>${t.base.sta}${t.base.gearSta?`<em>+${t.base.gearSta}</em>`:""}</strong></div>
              <div class="rpg-base-cell"><small>SOR</small><strong>${t.base.luk}${t.base.gearLuk?`<em>+${t.base.gearLuk}</em>`:""}</strong></div>
            </div>

            <div class="rpg-engraved-rule"></div>

            <!-- Group 1: Combat (Open 2-col Icon + Label / Bold Value — Image 0 exact DNA!) -->
            <div class="rpg-open-grid">
              <div class="rpg-stat-pair">
                <span class="rpg-stat-ico ico-atk">${u("swords",15)}</span>
                <div><small>Ataque</small><strong>${Qe(t.combat.minAtk)} – ${Qe(t.combat.maxAtk)}</strong></div>
              </div>
              <div class="rpg-stat-pair">
                <span class="rpg-stat-ico ico-amber">${u("flame",15)}</span>
                <div><small>Chance Crítico</small><strong>${t.combat.critRate}%</strong></div>
              </div>
              <div class="rpg-stat-pair">
                <span class="rpg-stat-ico ico-gold">${u("zap",15)}</span>
                <div><small>Vel. Ataque (ASPD)</small><strong>${Qe(t.combat.aspd)}</strong></div>
              </div>
              <div class="rpg-stat-pair">
                <span class="rpg-stat-ico ico-teal">${u("target",15)}</span>
                <div><small>Acerto (HIT)</small><strong>${Qe(t.combat.hit)}</strong></div>
              </div>
              <div class="rpg-stat-pair">
                <span class="rpg-stat-ico ico-sky">${u("wind",15)}</span>
                <div><small>Esquiva (FLEE)</small><strong>${Qe(t.combat.flee)}</strong></div>
              </div>
              <div class="rpg-stat-pair">
                <span class="rpg-stat-ico ico-ivory">${u("footprints",15)}</span>
                <div><small>Vel. Movimento</small><strong>${Qe(t.combat.mspd)}</strong></div>
              </div>
            </div>

            <div class="rpg-engraved-rule"></div>

            <!-- Group 2: Defense & Survival (Open 2-col) -->
            <div class="rpg-open-grid">
              <div class="rpg-stat-pair">
                <span class="rpg-stat-ico ico-sky">${u("shield",15)}</span>
                <div><small>Defesa</small><strong>${Qe(t.combat.def)}</strong></div>
              </div>
              <div class="rpg-stat-pair">
                <span class="rpg-stat-ico ico-teal">${u("hexagon",15)}</span>
                <div><small>Resistência Física</small><strong>${t.combat.physResist}%</strong></div>
              </div>
              <div class="rpg-stat-pair">
                <span class="rpg-stat-ico ico-hp">${u("heartPulse",15)}</span>
                <div><small>Regen. de Vida</small><strong>${Qe(t.combat.hpRegen)} /s</strong></div>
              </div>
              <div class="rpg-stat-pair">
                <span class="rpg-stat-ico ico-sp">${u("droplet",15)}</span>
                <div><small>Regen. de Mana</small><strong>${Qe(t.combat.spRegen)} /s</strong></div>
              </div>
              <div class="rpg-stat-pair">
                <span class="rpg-stat-ico ico-green">${u("clover",15)}</span>
                <div><small>Bônus de Drop (MF)</small><strong>${t.combat.dropBonus}%</strong></div>
              </div>
              <div class="rpg-stat-pair">
                <span class="rpg-stat-ico ico-gold">${u("sparkles",15)}</span>
                <div><small>Pontos AP / TP</small><strong>${t.ap} AP · ${t.tp} TP</strong></div>
              </div>
            </div>
          </div>

          <!-- Skills Block (Always visible at bottom on PC; dedicated tab on Mobile) -->
          <div class="rpg-pane-slot rpg-skills-slot" data-mob-pane="skills">
            <div class="rpg-engraved-rule hide-mob"></div>
            <div class="rpg-section-caption">
              <span>${u("sparkles",12,"ico-gold")} Habilidades (${s.skills.length})</span>
              <span class="rpg-cap-meta">Equipamentos: ${s.equippedCount}/14</span>
            </div>
            ${s.skills.length===0?'<div class="rpg-tip-empty">Nenhuma habilidade registrada ainda.</div>':`<div class="rpg-skills-rack">
                    ${s.skills.map(v=>`
                      <div class="rpg-skill-item" title="${we(v.name)} Nv.${v.level}${v.desc?` — ${we(v.desc)}`:""}">
                        <div class="rpg-skill-socket">
                          ${v.icon?`<img data-item-icon="${we(v.icon)}" alt="" />`:`<span class="sheet-sk-fallback">${v.isLife?u("leaf",14):u("sparkles",14)}</span>`}
                          <span class="rpg-skill-rank">${v.level}</span>
                        </div>
                        <div class="rpg-skill-txt">
                          <strong>${we(v.name)}</strong>
                          <span>${v.isPassive?"Passiva":v.isLife?"Vida":"Ativa"}</span>
                        </div>
                      </div>
                    `).join("")}
                  </div>`}
          </div>

          <!-- Mobile-only Item & Info Tab -->
          <div class="rpg-pane-slot rpg-mob-item-slot" data-mob-pane="item">
            <div class="rpg-tooltip-box" data-ref="equip-inspector-mob">
              ${_s(S)}
            </div>
            <div class="rpg-currency-bar mob">
              <span>${u("coins",12,"ico-gold")} <strong>${ht(s.gold)} G</strong></span>
              <span>${u("trophy",12,"ico-amber")} <strong>${ht(s.fame)}</strong></span>
              <span>${u("ship",12,"ico-teal")} <strong>Nv.${s.sailLv}</strong></span>
              <span>${u("leaf",12,"ico-green")} <strong>Nv.${s.liveLv}</strong></span>
            </div>
            <div class="rpg-mob-meta-strip">
              <span>${u("mapPin",12)} ${we(s.mapLabel)} (${s.x}, ${s.y})</span>
              <span>${u("clock",12)} ${Os(s.lastSeen)} · #${s.id}</span>
            </div>
            <div class="rpg-share-strip">
              <input type="text" readonly value="${we(n)}" class="rpg-share-input" data-ref="share-input" />
              <button type="button" class="rpg-btn-gold" data-act="copy-share">${u("copy",12)} Copiar</button>
            </div>
          </div>
        </section>
      </div>
    </div>
  `,m(a);const E=a.querySelector('[data-ref="viewer3d"]'),B=a.querySelector('[data-ref="viewer-fallback"]'),U=()=>{E?.classList.add("hidden"),B?.classList.remove("hidden");const v=B?.querySelector("img[data-char-artwork]");v?.dataset.charArtwork&&Xa(e.apiBaseUrl,v.dataset.charArtwork).then(V=>{V&&(v.src=V)})};E&&s.look.model3d&&s.look.model3d.parts.length>0?b=Zn(E,e.apiBaseUrl,s.look.model3d,{onError:U}):U();function T(v){a.querySelectorAll("[data-mob-tab]").forEach(V=>{V.classList.toggle("active",V.dataset.mobTab===v)}),a.querySelectorAll("[data-mob-pane]").forEach(V=>{V.classList.toggle("active",V.dataset.mobPane===v)})}a.querySelectorAll("[data-mob-tab]").forEach(v=>{v.addEventListener("click",()=>{v.dataset.mobTab&&T(v.dataset.mobTab)})}),a.querySelectorAll('[data-act="back-sheet"]').forEach(v=>v.addEventListener("click",()=>e.onBack())),a.querySelectorAll('[data-act="play-char"]').forEach(v=>v.addEventListener("click",()=>e.onLaunchGame?.(s.name))),a.querySelectorAll('[data-act="copy-share"]').forEach(v=>v.addEventListener("click",()=>void y())),a.querySelectorAll('[data-act="reset-3d"]').forEach(v=>v.addEventListener("click",()=>b?.resetRotation())),a.querySelectorAll('[data-ref="share-input"]').forEach(v=>{v.addEventListener("click",()=>v.select())});const H=a.querySelector('[data-ref="equip-inspector-pc"]'),Y=a.querySelector('[data-ref="equip-inspector-mob"]');return a.querySelectorAll("[data-eq-link]").forEach(v=>{v.addEventListener("click",()=>{p=Number(v.dataset.eqLink),a.querySelectorAll("[data-eq-link]").forEach(I=>{I.classList.toggle("selected",Number(I.dataset.eqLink)===p)});const V=s.look.slots.find(I=>I.link===p&&I.filled)||null,A=_s(V);H&&(H.innerHTML=A,m(H)),Y&&(Y.innerHTML=A,m(Y)),window.innerWidth<=959&&T("item")})}),()=>{document.body.classList.remove("sheet-single-screen"),b?.dispose(),b=null}}function Jr(a){const e=new Ys(a.apiBaseUrl),s=document.createElement("section");s.className="portal-section armory-section armory-onepage-host";const t={disposeSheet:null};let n=0;s.innerHTML=`
    <div class="armory-toast hidden" data-ref="toast"></div>
    <div class="armory-stage armory-onepage-stage" data-ref="stage">
      <div class="glass-panel armory-loading">Carregando ficha de <strong>${we(a.charName)}</strong>...</div>
    </div>
  `;const r=s.querySelector('[data-ref="stage"]'),i=s.querySelector('[data-ref="toast"]');function c(p){i.textContent=p,i.classList.remove("hidden"),n&&window.clearTimeout(n),n=window.setTimeout(()=>i.classList.add("hidden"),2600)}return(async()=>{try{const p=await e.getCharacter(a.charName);t.disposeSheet?.(),t.disposeSheet=Yr(r,{apiBaseUrl:a.apiBaseUrl,character:p,buildShareUrl:a.buildShareUrl,backLabel:a.isLoggedIn?"Minha Conta":"Portal",onBack:a.onBack,onToast:c})}catch(p){r.innerHTML=`
        <div class="glass-panel armory-empty">
          <p><strong>Personagem não encontrado:</strong> ${we(a.charName)}</p>
          <p class="muted">${we(p.message)}</p>
          <button type="button" class="btn btn-primary btn-sm" data-act="back-home">${u("arrowLeft",13)} ${a.isLoggedIn?"Voltar para Minha Conta":"Ir para o Portal"}</button>
        </div>
      `,r.querySelector('[data-act="back-home"]')?.addEventListener("click",a.onBack)}})(),{element:s,dispose(){n&&window.clearTimeout(n),t.disposeSheet?.(),t.disposeSheet=null}}}class Zr{constructor(e,s){this.apiBaseUrl=e,this.getToken=s}async request(e,s={}){const t=this.getToken();if(!t)throw new Error("Sessão de administrador não encontrada.");const n={Authorization:`Bearer ${t}`,...s.headers};s.body&&!n["Content-Type"]&&(n["Content-Type"]="application/json");const r=await fetch(`${this.apiBaseUrl}${e}`,{...s,headers:n,cache:"no-store"}),i=await r.json().catch(()=>({}));if(!r.ok)throw new Error(String(i.error??`HTTP ${r.status}`));return i}getOverview(){return this.request("/api/admin/overview")}listPlayers(e="",s="all"){const t=new URLSearchParams;return e&&t.set("q",e),s&&t.set("filter",s),this.request(`/api/admin/players?${t.toString()}`)}getPlayerDetail(e){return this.request(`/api/admin/players/${encodeURIComponent(e)}`)}setPlayerRole(e,s,t){return this.request(`/api/admin/players/${encodeURIComponent(e)}/role`,{method:"POST",body:JSON.stringify({role:s,gmLevel:t})})}setPlayerBan(e,s,t=""){return this.request(`/api/admin/players/${encodeURIComponent(e)}/ban`,{method:"POST",body:JSON.stringify({banned:s,reason:t})})}kickPlayer(e,s=""){return this.request(`/api/admin/players/${encodeURIComponent(e)}/kick`,{method:"POST",body:JSON.stringify({reason:s})})}unlockPlayer(e){return this.request(`/api/admin/players/${encodeURIComponent(e)}/unlock`,{method:"POST",body:JSON.stringify({})})}updateCharacter(e,s){return this.request(`/api/admin/characters/${e}/update`,{method:"POST",body:JSON.stringify(s)})}getGeneralLogs(e={}){const s=new URLSearchParams;return e.source&&s.set("source",e.source),e.file&&s.set("file",e.file),e.q&&s.set("q",e.q),e.limit&&s.set("limit",String(e.limit)),this.request(`/api/admin/logs/general?${s.toString()}`)}getPlayerLogs(e){return this.request(`/api/admin/logs/player/${encodeURIComponent(e)}`)}controlServer(e){return this.request("/api/admin/server/control",{method:"POST",body:JSON.stringify({action:e})})}listAnnouncements(){return this.request("/api/admin/announcements")}createAnnouncement(e){return this.request("/api/admin/announcements",{method:"POST",body:JSON.stringify(e)})}deleteAnnouncement(e){return this.request(`/api/admin/announcements/${e}`,{method:"DELETE"})}getServerRates(){return this.request("/api/admin/rates")}updateServerRates(e){return this.request("/api/admin/rates",{method:"POST",body:JSON.stringify(e)})}sendLiveBroadcast(e){return this.request("/api/admin/debug/broadcast",{method:"POST",body:JSON.stringify({message:e})})}applyDebugCharPreset(e,s){return this.request("/api/admin/debug/char-preset",{method:"POST",body:JSON.stringify({charId:e,preset:s})})}searchGameItems(e,s=40){const t=new URLSearchParams({q:e,limit:String(s)});return this.request(`/api/admin/debug/items?${t.toString()}`)}}async function Kn(a){if(!a)return[];const e=await fetch(`${a}/api/announcements`,{cache:"no-store"});if(!e.ok)return[];const s=await e.json();return Array.isArray(s.announcements)?s.announcements:[]}const Za="arquipelago_session_token",Ls="arquipelago_session_user",fn="https://accounts.google.com/gsi/client";let Ka=null;function Ps(a,e,s){const t=a.user&&typeof a.user=="object"?a.user:a,r=String(t.provider??a.provider??s??"google").toLowerCase()==="discord"?"discord":"google",i=String(t.displayName??t.name??t.username??t.global_name??a.displayName??a.name??"Navegador"),c=String(t.gameAccount??t.accountName??t.game_account??t.actName??a.gameAccount??a.accountName??i),p=typeof t.avatarUrl=="string"?t.avatarUrl:typeof t.avatar=="string"?t.avatar:typeof t.picture=="string"?t.picture:void 0,b=typeof t.email=="string"?t.email:void 0,w=String(a.sessionToken??a.token??t.sessionToken??e),S=String(t.id??t.sub??a.id??c),y=Number(t.gmLevel??a.gmLevel??0)||0,m=String(t.role??a.role??(y>=99?"admin":"user")).toLowerCase(),E=!!(t.isAdmin??a.isAdmin)||m==="admin"||y>=99,B=E?"admin":m==="mod"?"mod":"user",U=a.account&&typeof a.account=="object"?a.account:{},T=Array.isArray(U.characters)?U.characters:Array.isArray(t.characters)?t.characters:void 0;return{id:S,provider:r,displayName:i,avatarUrl:p,email:b,gameAccount:c,sessionToken:w,role:B,isAdmin:E,gmLevel:y,imp:typeof U.imp=="number"?U.imp:void 0,credit:typeof U.credit=="number"?U.credit:void 0,characters:T}}class Kr{constructor(e){Ma(this,"config");Ma(this,"user",null);Ma(this,"listeners",new Set);this.config=e}get currentUser(){return this.user}get sessionToken(){return this.user?.sessionToken??localStorage.getItem(Za)}subscribe(e){return this.listeners.add(e),()=>this.listeners.delete(e)}setUser(e){this.user=e,e?(localStorage.setItem(Za,e.sessionToken),localStorage.setItem(Ls,JSON.stringify(e))):(localStorage.removeItem(Za),localStorage.removeItem(Ls));for(const s of this.listeners)s(e)}async initialize(){const e=this.consumeDiscordHashToken();if(e)try{return{user:await this.loginWithDiscordToken(e)}}catch(t){return{user:null,error:t instanceof Error?t.message:"Falha ao autenticar com Discord."}}const s=localStorage.getItem(Za);if(!s)return{user:null};if(!this.config.apiBaseUrl){const t=this.readCachedUser();return t?(this.user=t,{user:t}):{user:null}}try{const t=await fetch(`${this.config.apiBaseUrl}/api/me`,{method:"GET",headers:{Authorization:`Bearer ${s}`}});if(!t.ok){const i=await t.json().catch(()=>({}));return(t.status===401||t.status===403)&&this.setUser(null),{user:null,error:t.status===403&&i.error?String(i.error):void 0}}const n=await t.json(),r=Ps(n,s);return this.setUser(r),{user:r}}catch{const t=this.readCachedUser();return t?(this.user=t,{user:t}):{user:null}}}readCachedUser(){try{const e=localStorage.getItem(Ls);return e?JSON.parse(e):null}catch{return null}}consumeDiscordHashToken(){const e=window.location.hash;if(!e||!e.includes("access_token="))return null;const t=new URLSearchParams(e.slice(1)).get("access_token");if(t){const n=`${window.location.pathname}${window.location.search}`;window.history.replaceState(null,"",n)}return t}getCleanRedirectUri(){return window.location.pathname.includes("/arquipelago-dx9-web")?`${window.location.origin}/arquipelago-dx9-web/`:`${window.location.origin}/`}startDiscordLogin(){try{sessionStorage.setItem("arquipelago_post_login_path",window.location.pathname+window.location.search)}catch{}const e=encodeURIComponent(this.getCleanRedirectUri()),s=`https://discord.com/oauth2/authorize?client_id=${encodeURIComponent(this.config.discordClientId)}&response_type=token&redirect_uri=${e}&scope=identify`;window.location.assign(s)}async loginWithDiscordToken(e){this.assertApiConfigured();const s=await fetch(`${this.config.apiBaseUrl}/api/auth/discord`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({accessToken:e})}),t=await s.json().catch(()=>({}));if(!s.ok)throw new Error(String(t.error??t.message??`Erro Discord (${s.status})`));const n=Ps(t,"","discord");if(!n.sessionToken)throw new Error("Servidor não retornou token de sessão.");return this.setUser(n),n}async loginWithGoogleIdToken(e){this.assertApiConfigured();const s=await fetch(`${this.config.apiBaseUrl}/api/auth/google`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({idToken:e})}),t=await s.json().catch(()=>({}));if(!s.ok)throw new Error(String(t.error??t.message??`Erro Google (${s.status})`));const n=Ps(t,"","google");if(!n.sessionToken)throw new Error("Servidor não retornou token de sessão.");return this.setUser(n),n}loadGoogleScript(){return window.google?.accounts?.id?Promise.resolve():Ka||(Ka=new Promise((e,s)=>{const t=document.querySelector(`script[src="${fn}"]`);if(t){t.addEventListener("load",()=>e(),{once:!0}),t.addEventListener("error",()=>s(new Error("Falha ao carregar Google Sign-In.")),{once:!0});return}const n=document.createElement("script");n.src=fn,n.async=!0,n.defer=!0,n.onload=()=>e(),n.onerror=()=>s(new Error("Falha ao carregar Google Sign-In.")),document.head.appendChild(n)}),Ka)}async mountGoogleButton(e,s,t){try{await this.loadGoogleScript();const n=window.google?.accounts?.id;return n?(n.initialize({client_id:this.config.googleClientId,ux_mode:"popup",callback:async r=>{if(!r.credential){t("Credencial do Google não recebida.");return}try{const i=await this.loginWithGoogleIdToken(r.credential);s(i)}catch(i){t(i instanceof Error?i.message:"Falha na autenticação Google.")}}}),e.innerHTML="",n.renderButton(e,{theme:"filled_black",size:"large",text:"signin_with",shape:"rectangular",width:Math.min(340,Math.max(240,e.clientWidth||300)),locale:"pt-BR"}),!0):!1}catch{return!1}}triggerGooglePrompt(){window.google?.accounts?.id?.prompt()}logout(){this.setUser(null)}async checkServerStatus(){if(!this.config.apiBaseUrl)return{online:!1,configured:!1,latencyMs:null,detail:"Gateway aguardando configuração (config.json ou ?api=)"};const e=performance.now();try{const s=await fetch(`${this.config.apiBaseUrl}/api/health`,{method:"GET",cache:"no-store"}),t=Math.round(performance.now()-e);if(!s.ok)return{online:!1,configured:!0,latencyMs:t,detail:`Servidor respondeu HTTP ${s.status}`};const n=await s.json().catch(()=>({})),r=String(n.status??"ok").toLowerCase(),i=r==="ok"||r==="online"||n.ok===!0;return{online:i,configured:!0,latencyMs:t,detail:i?"Online — Cross-Play Ativo":"Servidor em manutenção",playersOnline:typeof n.playersOnline=="number"?n.playersOnline:void 0}}catch{return{online:!1,configured:!0,latencyMs:null,detail:"Servidor temporariamente inacessível"}}}assertApiConfigured(){if(!this.config.apiBaseUrl)throw new Error("O servidor gateway ainda não está configurado neste portal. Configure public/config.json ou use ?api=URL.")}}function Qr(a){const e=window.matchMedia("(pointer: coarse)").matches||window.innerWidth<820,s=new zn({canvas:a,antialias:!e,alpha:!0,powerPreference:"high-performance"});s.setPixelRatio(Math.min(window.devicePixelRatio||1,e?1.25:1.5)),s.setSize(window.innerWidth,window.innerHeight,!1),s.setClearColor(395534,0),s.toneMapping=Vn,s.toneMappingExposure=1.05;const t=new jn,n=new Wn(42,window.innerWidth/Math.max(1,window.innerHeight),.1,120);n.position.set(0,1.8,8.8),n.lookAt(0,-.35,0),window.__NEXT_HERO_3D__={renderer:s,scene:t,camera:n};const r=new Nr(76,56,e?48:88,e?40:72);r.rotateX(-Math.PI/2);const i={uTime:{value:0},uAccent:{value:new Cs(5752788)},uGold:{value:new Cs(14202484)}},c=new ln({uniforms:i,transparent:!0,depthWrite:!1,vertexShader:`
      uniform float uTime;
      varying vec3 vWorldPos;
      varying float vWave;
      varying vec3 vNorm;

      float waveHeight(vec2 p, float t) {
        float w1 = sin(p.x * 0.28 + t * 0.55) * cos(p.y * 0.24 + t * 0.42) * 0.22;
        float w2 = sin((p.x * 0.62 - p.y * 0.48) + t * 0.85) * 0.08;
        float w3 = cos((p.x * 1.15 + p.y * 0.92) - t * 1.1) * 0.035;
        return w1 + w2 + w3;
      }

      void main() {
        vec3 pos = position;
        float h = waveHeight(pos.xz, uTime);
        float hx = waveHeight(pos.xz + vec2(0.2, 0.0), uTime);
        float hz = waveHeight(pos.xz + vec2(0.0, 0.2), uTime);
        pos.y += h;
        vWave = h;
        vNorm = normalize(vec3(h - hx, 0.34, h - hz));
        vec4 wp = modelMatrix * vec4(pos, 1.0);
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform vec3 uAccent;
      uniform vec3 uGold;
      varying vec3 vWorldPos;
      varying float vWave;
      varying vec3 vNorm;

      void main() {
        vec3 N = normalize(vNorm);
        vec3 V = normalize(cameraPosition - vWorldPos);
        float fresnel = pow(1.0 - max(dot(N, V), 0.0), 4.0);

        vec3 moonDir = normalize(vec3(0.0, 0.36, -0.93));
        vec3 goldDir = normalize(vec3(0.18, 0.28, -0.94));
        float specMoon = pow(max(dot(reflect(-moonDir, N), V), 0.0), 54.0);
        float specGold = pow(max(dot(reflect(-goldDir, N), V), 0.0), 34.0);

        vec3 base = vec3(0.024, 0.036, 0.056);
        vec3 col = base + uAccent * (fresnel * 0.16 + specMoon * 0.38) + uGold * (specGold * 0.32);

        float dist = length(vWorldPos.xz);
        float alpha = (1.0 - smoothstep(8.0, 32.0, dist)) * smoothstep(-26.0, -4.0, vWorldPos.z);
        gl_FragColor = vec4(col, clamp(alpha * 0.34, 0.0, 0.34));
      }
    `}),p=new Pa(r,c);p.position.set(0,-1.9,-4),t.add(p);const b=e?42:76,w=new Float32Array(b*3),S=new Float32Array(b);for(let v=0;v<b;v++)w[v*3+0]=(Math.random()-.5)*18,w[v*3+1]=-2.2+Math.random()*8.2,w[v*3+2]=-6+Math.random()*9,S[v]=Math.random()*Math.PI*2;const y=new Xn;y.setAttribute("position",new fa(w,3)),y.setAttribute("aSeed",new fa(S,1));const m={uTime:{value:0},uPixelRatio:{value:s.getPixelRatio()}},E=new ln({uniforms:m,transparent:!0,depthWrite:!1,blending:Dr,vertexShader:`
      attribute float aSeed;
      uniform float uTime;
      uniform float uPixelRatio;
      varying float vAlpha;

      void main() {
        vec3 p = position;
        float y = mod(p.y + uTime * (0.14 + fract(aSeed) * 0.1) + 2.2, 8.2) - 2.2;
        p.y = y;
        p.x += sin(uTime * 0.38 + aSeed) * 0.24;
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = (12.0 + fract(aSeed * 4.7) * 12.0) * uPixelRatio / max(1.0, -mv.z);
        float fade = smoothstep(-2.2, -0.6, y) * (1.0 - smoothstep(4.6, 6.0, y));
        vAlpha = fade * (0.24 + 0.32 * sin(uTime * 1.4 + aSeed * 3.0));
      }
    `,fragmentShader:`
      varying float vAlpha;
      void main() {
        float d = length(gl_PointCoord - vec2(0.5));
        float glow = smoothstep(0.5, 0.04, d);
        vec3 col = mix(vec3(0.84, 0.71, 0.45), vec3(0.98, 0.94, 0.84), glow);
        gl_FragColor = vec4(col, glow * vAlpha);
      }
    `}),B=new Ir(y,E);t.add(B);const U=new Cs(5752788),T={scroll:0,smoothScroll:0,px:0,py:0,spx:0,spy:0,elapsed:0,lastMs:performance.now(),disposed:!1};function H(){if(T.disposed)return;const v=window.innerWidth,V=Math.max(1,window.innerHeight),A=window.matchMedia("(pointer: coarse)").matches||v<820;n.aspect=v/V,n.updateProjectionMatrix(),s.setPixelRatio(Math.min(window.devicePixelRatio||1,A?1.25:1.5)),s.setSize(v,V,!1),m.uPixelRatio.value=s.getPixelRatio()}window.addEventListener("resize",H);const Y=v=>v.preventDefault();return a.addEventListener("webglcontextlost",Y,!1),s.setAnimationLoop(v=>{if(T.disposed||document.hidden){T.lastMs=v;return}const V=Math.min(Math.max((v-T.lastMs)/1e3,0),.05);T.lastMs=v,T.elapsed+=V;const A=1-Math.exp(-4.5*V);T.smoothScroll+=(T.scroll-T.smoothScroll)*A,T.spx+=(T.px-T.spx)*A,T.spy+=(T.py-T.spy)*A,i.uTime.value=T.elapsed,m.uTime.value=T.elapsed,i.uAccent.value.lerp(U,A),n.position.set(T.spx*.35,1.8-T.smoothScroll*.7-T.spy*.2,8.8+T.smoothScroll*1.4),n.lookAt(0,-.35-T.smoothScroll*.25,-4),s.render(t,n)}),{setScrollProgress(v){T.scroll=Math.max(0,Math.min(1,v))},setPointerTarget(v,V){T.px=Math.max(-1,Math.min(1,v)),T.py=Math.max(-1,Math.min(1,V))},pulseAccent(v){typeof v=="number"&&U.setHex(v)},dispose(){T.disposed=!0,s.setAnimationLoop(null),window.removeEventListener("resize",H),a.removeEventListener("webglcontextlost",Y),r.dispose(),c.dispose(),y.dispose(),E.dispose(),s.dispose()}}}function eo(a,e){for(var s=0;s<e.length;s++){var t=e[s];t.enumerable=t.enumerable||!1,t.configurable=!0,"value"in t&&(t.writable=!0),Object.defineProperty(a,t.key,t)}}function to(a,e,s){return e&&eo(a.prototype,e),a}/*!
 * Observer 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Fe,ps,dt,jt,Wt,ya,Qn,ta,wa,er,Bt,Mt,tr,ar=function(){return Fe||typeof window<"u"&&(Fe=window.gsap)&&Fe.registerPlugin&&Fe},sr=1,ba=[],se=[],Dt=[],Oa=Date.now,Hs=function(e,s){return s},ao=function(){var e=wa.core,s=e.bridge||{},t=e._scrollers,n=e._proxies;t.push.apply(t,se),n.push.apply(n,Dt),se=t,Dt=n,Hs=function(i,c){return s[i](c)}},Xt=function(e,s){return~Dt.indexOf(e)&&Dt[Dt.indexOf(e)+1][s]},Ha=function(e){return!!~er.indexOf(e)},et=function(e,s,t,n,r){return e.addEventListener(s,t,{passive:n!==!1,capture:!!r})},Ke=function(e,s,t,n){return e.removeEventListener(s,t,!!n)},Qa="scrollLeft",es="scrollTop",Bs=function(){return Bt&&Bt.isPressed||se.cache++},fs=function(e,s){var t=function n(r){if(r||r===0){sr&&dt.history.scrollRestoration!=="manual"&&(dt.history.scrollRestoration="manual");var i=Bt&&Bt.isPressed;r=n.v=Math.round(r)||(Bt&&Bt.iOS?1:0),e(r),n.cacheID=se.cache,i&&Hs("ss",r)}else(s||se.cache!==n.cacheID||Hs("ref"))&&(n.cacheID=se.cache,n.v=e());return n.v+n.offset};return t.offset=0,e&&t},nt={s:Qa,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:fs(function(a){return arguments.length?dt.scrollTo(a,Re.sc()):dt.pageXOffset||jt[Qa]||Wt[Qa]||ya[Qa]||0})},Re={s:es,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:nt,sc:fs(function(a){return arguments.length?dt.scrollTo(nt.sc(),a):dt.pageYOffset||jt[es]||Wt[es]||ya[es]||0})},ct=function(e,s){return(s&&s._ctx&&s._ctx.selector||Fe.utils.toArray)(e)[0]||(typeof e=="string"&&Fe.config().nullTargetWarn!==!1?console.warn("Element not found:",e):null)},so=function(e,s){for(var t=s.length;t--;)if(s[t]===e||s[t].contains(e))return!0;return!1},Jt=function(e,s){var t=s.s,n=s.sc;Ha(e)&&(e=jt.scrollingElement||Wt);var r=se.indexOf(e),i=n===Re.sc?1:2;!~r&&(r=se.push(e)-1),se[r+i]||et(e,"scroll",Bs);var c=se[r+i],p=c||(se[r+i]=fs(Xt(e,t),!0)||(Ha(e)?n:fs(function(b){return arguments.length?e[t]=b:e[t]})));return p.target=e,c||(p.smooth=Fe.getProperty(e,"scrollBehavior")==="smooth"),p},Us=function(e,s,t){var n=e,r=e,i=Oa(),c=i,p=s||50,b=Math.max(500,p*3),w=function(E,B){var U=Oa();B||U-i>p?(r=n,n=E,c=i,i=U):t?n+=E:n=r+(E-r)/(U-c)*(i-c)},S=function(){r=n=t?0:n,c=i=0},y=function(E){var B=c,U=r,T=Oa();return(E||E===0)&&E!==n&&w(E),i===c||T-c>b?0:(n+(t?U:-U))/((t?T:i)-B)*1e3};return{update:w,reset:S,getVelocity:y}},_a=function(e,s){return s&&!e._gsapAllow&&e.cancelable!==!1&&e.preventDefault(),e.changedTouches?e.changedTouches[0]:e},bn=function(e){var s=Math.max.apply(Math,e),t=Math.min.apply(Math,e);return Math.abs(s)>=Math.abs(t)?s:t},nr=function(){wa=Fe.core.globals().ScrollTrigger,wa&&wa.core&&ao()},rr=function(e){return Fe=e||ar(),!ps&&Fe&&typeof document<"u"&&document.body&&(dt=window,jt=document,Wt=jt.documentElement,ya=jt.body,er=[dt,jt,Wt,ya],Fe.utils.clamp,tr=Fe.core.context||function(){},ta="onpointerenter"in ya?"pointer":"mouse",Qn=Te.isTouch=dt.matchMedia&&dt.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in dt||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,Mt=Te.eventTypes=("ontouchstart"in Wt?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in Wt?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return sr=0},500),ps=1),wa||nr(),ps};nt.op=Re;se.cache=0;var Te=(function(){function a(s){this.init(s)}var e=a.prototype;return e.init=function(t){ps||rr(Fe)||console.warn("Please gsap.registerPlugin(Observer)"),wa||nr();var n=t.tolerance,r=t.dragMinimum,i=t.type,c=t.target,p=t.lineHeight,b=t.debounce,w=t.preventDefault,S=t.onStop,y=t.onStopDelay,m=t.ignore,E=t.wheelSpeed,B=t.event,U=t.onDragStart,T=t.onDragEnd,H=t.onDrag,Y=t.onPress,v=t.onRelease,V=t.onRight,A=t.onLeft,I=t.onUp,O=t.onDown,ne=t.onChangeX,P=t.onChangeY,L=t.onChange,z=t.onToggleX,be=t.onToggleY,re=t.onHover,ee=t.onHoverEnd,ce=t.onMove,J=t.ignoreCheck,oe=t.isNormalizer,_=t.onGestureStart,o=t.onGestureEnd,C=t.onWheel,W=t.onEnable,pe=t.onDisable,d=t.onClick,g=t.scrollSpeed,l=t.capture,k=t.allowClicks,R=t.lockAxis,x=t.onLockAxis;this.target=c=ct(c)||Wt,this.vars=t,m&&(m=Fe.utils.toArray(m)),n=n||1e-9,r=r||0,E=E||1,g=g||1,i=i||"wheel,touch,pointer",b=b!==!1,p||(p=parseFloat(dt.getComputedStyle(ya).lineHeight)||22);var N,M,h,$,F,me,Me,f=this,qe=0,Ee=0,$t=t.passive||!w&&t.passive!==!1,$e=Jt(c,nt),pt=Jt(c,Re),ft=$e(),Et=pt(),Le=~i.indexOf("touch")&&!~i.indexOf("pointer")&&Mt[0]==="pointerdown",xt=Ha(c),Se=c.ownerDocument||jt,rt=[0,0,0],Ze=[0,0,0],ot=0,It=function(){return ot=Oa()},Ae=function(X,ve){return(f.event=X)&&m&&so(X.target,m)||ve&&Le&&X.pointerType!=="touch"||J&&J(X,ve)},Gt=function(){f._vx.reset(),f._vy.reset(),M.pause(),S&&S(f)},it=function(){var X=f.deltaX=bn(rt),ve=f.deltaY=bn(Ze),q=Math.abs(X)>=n,Z=Math.abs(ve)>=n;L&&(q||Z)&&L(f,X,ve,rt,Ze),q&&(V&&f.deltaX>0&&V(f),A&&f.deltaX<0&&A(f),ne&&ne(f),z&&f.deltaX<0!=qe<0&&z(f),qe=f.deltaX,rt[0]=rt[1]=rt[2]=0),Z&&(O&&f.deltaY>0&&O(f),I&&f.deltaY<0&&I(f),P&&P(f),be&&f.deltaY<0!=Ee<0&&be(f),Ee=f.deltaY,Ze[0]=Ze[1]=Ze[2]=0),($||h)&&(ce&&ce(f),h&&(U&&h===1&&U(f),H&&H(f),h=0),$=!1),me&&!(me=!1)&&x&&x(f),F&&(C(f),F=!1),N=0},lt=function(X,ve,q){rt[q]+=X,Ze[q]+=ve,f._vx.update(X),f._vy.update(ve),b?N||(N=requestAnimationFrame(it)):it()},zt=function(X,ve){R&&!Me&&(f.axis=Me=Math.abs(X)>Math.abs(ve)?"x":"y",me=!0),Me!=="y"&&(rt[2]+=X,f._vx.update(X,!0)),Me!=="x"&&(Ze[2]+=ve,f._vy.update(ve,!0)),b?N||(N=requestAnimationFrame(it)):it()},ge=function(X){if(!Ae(X,1)){X=_a(X,w);var ve=X.clientX,q=X.clientY,Z=ve-f.x,j=q-f.y,K=f.isDragging;f.x=ve,f.y=q,(K||(Z||j)&&(Math.abs(f.startX-ve)>=r||Math.abs(f.startY-q)>=r))&&(h||(h=K?2:1),K||(f.isDragging=!0),zt(Z,j))}},Zt=f.onPress=function(Q){Ae(Q,1)||Q&&Q.button||(f.axis=Me=null,M.pause(),f.isPressed=!0,Q=_a(Q),qe=Ee=0,f.startX=f.x=Q.clientX,f.startY=f.y=Q.clientY,f._vx.reset(),f._vy.reset(),et(oe?c:Se,Mt[1],ge,$t,!0),f.deltaX=f.deltaY=0,Y&&Y(f))},ie=f.onRelease=function(Q){if(!Ae(Q,1)){Ke(oe?c:Se,Mt[1],ge,!0);var X=!isNaN(f.y-f.startY),ve=f.isDragging,q=ve&&(Math.abs(f.x-f.startX)>3||Math.abs(f.y-f.startY)>3),Z=_a(Q);!q&&X&&(f._vx.reset(),f._vy.reset(),w&&k&&Fe.delayedCall(.08,function(){if(Oa()-ot>300&&!Q.defaultPrevented){if(Q.target.click)Q.target.click();else if(Se.createEvent){var j=Se.createEvent("MouseEvents");j.initMouseEvent("click",!0,!0,dt,1,Z.screenX,Z.screenY,Z.clientX,Z.clientY,!1,!1,!1,!1,0,null),Q.target.dispatchEvent(j)}}})),f.isDragging=f.isGesturing=f.isPressed=!1,S&&ve&&!oe&&M.restart(!0),h&&it(),T&&ve&&T(f),v&&v(f,q)}},Kt=function(X){return X.touches&&X.touches.length>1&&(f.isGesturing=!0)&&_(X,f.isDragging)},St=function(){return(f.isGesturing=!1)||o(f)},At=function(X){if(!Ae(X)){var ve=$e(),q=pt();lt((ve-ft)*g,(q-Et)*g,1),ft=ve,Et=q,S&&M.restart(!0)}},kt=function(X){if(!Ae(X)){X=_a(X,w),C&&(F=!0);var ve=(X.deltaMode===1?p:X.deltaMode===2?dt.innerHeight:1)*E;lt(X.deltaX*ve,X.deltaY*ve,0),S&&!oe&&M.restart(!0)}},Qt=function(X){if(!Ae(X)){var ve=X.clientX,q=X.clientY,Z=ve-f.x,j=q-f.y;f.x=ve,f.y=q,$=!0,S&&M.restart(!0),(Z||j)&&zt(Z,j)}},da=function(X){f.event=X,re(f)},Rt=function(X){f.event=X,ee(f)},Aa=function(X){return Ae(X)||_a(X,w)&&d(f)};M=f._dc=Fe.delayedCall(y||.25,Gt).pause(),f.deltaX=f.deltaY=0,f._vx=Us(0,50,!0),f._vy=Us(0,50,!0),f.scrollX=$e,f.scrollY=pt,f.isDragging=f.isGesturing=f.isPressed=!1,tr(this),f.enable=function(Q){return f.isEnabled||(et(xt?Se:c,"scroll",Bs),i.indexOf("scroll")>=0&&et(xt?Se:c,"scroll",At,$t,l),i.indexOf("wheel")>=0&&et(c,"wheel",kt,$t,l),(i.indexOf("touch")>=0&&Qn||i.indexOf("pointer")>=0)&&(et(c,Mt[0],Zt,$t,l),et(Se,Mt[2],ie),et(Se,Mt[3],ie),k&&et(c,"click",It,!0,!0),d&&et(c,"click",Aa),_&&et(Se,"gesturestart",Kt),o&&et(Se,"gestureend",St),re&&et(c,ta+"enter",da),ee&&et(c,ta+"leave",Rt),ce&&et(c,ta+"move",Qt)),f.isEnabled=!0,f.isDragging=f.isGesturing=f.isPressed=$=h=!1,f._vx.reset(),f._vy.reset(),ft=$e(),Et=pt(),Q&&Q.type&&Zt(Q),W&&W(f)),f},f.disable=function(){f.isEnabled&&(ba.filter(function(Q){return Q!==f&&Ha(Q.target)}).length||Ke(xt?Se:c,"scroll",Bs),f.isPressed&&(f._vx.reset(),f._vy.reset(),Ke(oe?c:Se,Mt[1],ge,!0)),Ke(xt?Se:c,"scroll",At,l),Ke(c,"wheel",kt,l),Ke(c,Mt[0],Zt,l),Ke(Se,Mt[2],ie),Ke(Se,Mt[3],ie),Ke(c,"click",It,!0),Ke(c,"click",Aa),Ke(Se,"gesturestart",Kt),Ke(Se,"gestureend",St),Ke(c,ta+"enter",da),Ke(c,ta+"leave",Rt),Ke(c,ta+"move",Qt),f.isEnabled=f.isPressed=f.isDragging=!1,pe&&pe(f))},f.kill=f.revert=function(){f.disable();var Q=ba.indexOf(f);Q>=0&&ba.splice(Q,1),Bt===f&&(Bt=0)},ba.push(f),oe&&Ha(c)&&(Bt=f),f.enable(B)},to(a,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),a})();Te.version="3.15.1";Te.create=function(a){return new Te(a)};Te.register=rr;Te.getAll=function(){return ba.slice()};Te.getById=function(a){return ba.filter(function(e){return e.vars.id===a})[0]};ar()&&Fe.registerPlugin(Te);/*!
 * ScrollTrigger 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var G,va,ae,fe,vt,he,Js,bs,ja,Ba,Na,ts,Xe,$s,Gs,at,yn,wn,ha,or,Ts,ir,tt,zs,lr,cr,Vt,Fs,Zs,$a,Ks,Yt,Vs,Ns,as=1,Ye=Date.now,Ds=Ye(),wt=0,Da=0,$n=function(e,s,t){var n=gt(e)&&(e.substr(0,6)==="clamp("||e.indexOf("max")>-1);return t["_"+s+"Clamp"]=n,n?e.substr(6,e.length-7):e},xn=function(e,s){return s&&(!gt(e)||e.substr(0,6)!=="clamp(")?"clamp("+e+")":e},no=function a(){return Da&&requestAnimationFrame(a)},Sn=function(){return $s=1},An=function(){return $s=0},Tt=function(e){return e},Ia=function(e){return Math.round(e*1e5)/1e5||0},dr=function(){return typeof window<"u"},pr=function(){return G||dr()&&(G=window.gsap)&&G.registerPlugin&&G},ia=function(e){return!!~Js.indexOf(e)},ur=function(e){return(e==="Height"?Ks:ae["inner"+e])||vt["client"+e]||he["client"+e]},mr=function(e){return Xt(e,"getBoundingClientRect")||(ia(e)?function(){return hs.width=ae.innerWidth,hs.height=Ks,hs}:function(){return Ht(e)})},ro=function(e,s,t){var n=t.d,r=t.d2,i=t.a;return(i=Xt(e,"getBoundingClientRect"))?function(){return i()[n]}:function(){return(s?ur(r):e["client"+r])||0}},oo=function(e,s){return!s||~Dt.indexOf(e)?mr(e):function(){return hs}},Nt=function(e,s){var t=s.s,n=s.d2,r=s.d,i=s.a;return Math.max(0,(t="scroll"+n)&&(i=Xt(e,t))?i()-mr(e)()[r]:ia(e)?(vt[t]||he[t])-ur(n):e[t]-e["offset"+n])},ss=function(e,s){for(var t=0;t<ha.length;t+=3)(!s||~s.indexOf(ha[t+1]))&&e(ha[t],ha[t+1],ha[t+2])},gt=function(e){return typeof e=="string"},Je=function(e){return typeof e=="function"},Ra=function(e){return typeof e=="number"},aa=function(e){return typeof e=="object"},La=function(e,s,t){return e&&e.progress(s?0:1)&&t&&e.pause()},pa=function(e,s,t){if(e.enabled){var n=e._ctx?e._ctx.add(function(){return s(e,t)}):s(e,t);n&&n.totalTime&&(e.callbackAnimation=n)}},ua=Math.abs,gr="left",vr="top",Qs="right",en="bottom",na="width",ra="height",Ua="Right",Ga="Left",za="Top",Fa="Bottom",Ne="padding",bt="margin",Sa="Width",tn="Height",Ie="px",yt=function(e){return ae.getComputedStyle(e.nodeType===Node.DOCUMENT_NODE?e.scrollingElement:e)},io=function(e){var s=yt(e).position;e.style.position=s==="absolute"||s==="fixed"?s:"relative"},kn=function(e,s){for(var t in s)t in e||(e[t]=s[t]);return e},Ht=function(e,s){var t=s&&yt(e)[Gs]!=="matrix(1, 0, 0, 1, 0, 0)"&&G.to(e,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),n=e.getBoundingClientRect?e.getBoundingClientRect():e.scrollingElement.getBoundingClientRect();return t&&t.progress(0).kill(),n},ys=function(e,s){var t=s.d2;return e["offset"+t]||e["client"+t]||0},hr=function(e){var s=[],t=e.labels,n=e.duration(),r;for(r in t)s.push(t[r]/n);return s},lo=function(e){return function(s){return G.utils.snap(hr(e),s)}},an=function(e){var s=G.utils.snap(e),t=Array.isArray(e)&&e.slice(0).sort(function(n,r){return n-r});return t?function(n,r,i){i===void 0&&(i=.001);var c;if(!r)return s(n);if(r>0){for(n-=i,c=0;c<t.length;c++)if(t[c]>=n)return t[c];return t[c-1]}else for(c=t.length,n+=i;c--;)if(t[c]<=n)return t[c];return t[0]}:function(n,r,i){i===void 0&&(i=.001);var c=s(n);return!r||Math.abs(c-n)<i||c-n<0==r<0?c:s(r<0?n-e:n+e)}},co=function(e){return function(s,t){return an(hr(e))(s,t.direction)}},ns=function(e,s,t,n){return t.split(",").forEach(function(r){return e(s,r,n)})},Be=function(e,s,t,n,r){return e.addEventListener(s,t,{passive:!n,capture:!!r})},He=function(e,s,t,n){return e.removeEventListener(s,t,!!n)},rs=function(e,s,t){t=t&&t.wheelHandler,t&&(e(s,"wheel",t),e(s,"touchmove",t))},Cn={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},os={toggleActions:"play",anticipatePin:0},ws={top:0,left:0,center:.5,bottom:1,right:1},us=function(e,s){if(gt(e)){var t=e.indexOf("="),n=~t?+(e.charAt(t-1)+1)*parseFloat(e.substr(t+1)):0;~t&&(e.indexOf("%")>t&&(n*=s/100),e=e.substr(0,t-1)),e=n+(e in ws?ws[e]*s:~e.indexOf("%")?parseFloat(e)*s/100:parseFloat(e)||0)}return e},is=function(e,s,t,n,r,i,c,p){var b=r.startColor,w=r.endColor,S=r.fontSize,y=r.indent,m=r.fontWeight,E=fe.createElement("div"),B=ia(t)||Xt(t,"pinType")==="fixed",U=e.indexOf("scroller")!==-1,T=B?he:t.tagName==="IFRAME"?t.contentDocument.body:t,H=e.indexOf("start")!==-1,Y=H?b:w,v="border-color:"+Y+";font-size:"+S+";color:"+Y+";font-weight:"+m+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return v+="position:"+((U||p)&&B?"fixed;":"absolute;"),(U||p||!B)&&(v+=(n===Re?Qs:en)+":"+(i+parseFloat(y))+"px;"),c&&(v+="box-sizing:border-box;text-align:left;width:"+c.offsetWidth+"px;"),E._isStart=H,E.setAttribute("class","gsap-marker-"+e+(s?" marker-"+s:"")),E.style.cssText=v,E.innerText=s||s===0?e+"-"+s:e,T.children[0]?T.insertBefore(E,T.children[0]):T.appendChild(E),E._offset=E["offset"+n.op.d2],ms(E,0,n,H),E},ms=function(e,s,t,n){var r={display:"block"},i=t[n?"os2":"p2"],c=t[n?"p2":"os2"];e._isFlipped=n,r[t.a+"Percent"]=n?-100:0,r[t.a]=n?"1px":0,r["border"+i+Sa]=1,r["border"+c+Sa]=0,r[t.p]=s+"px",G.set(e,r)},te=[],js={},Wa,Mn=function(){return Ye()-wt>34&&(Wa||(Wa=requestAnimationFrame(Ut)))},ma=function(){(!tt||!tt.isPressed||tt.startX>he.clientWidth)&&(se.cache++,tt?Wa||(Wa=requestAnimationFrame(Ut)):Ut(),wt||ca("scrollStart"),wt=Ye())},Is=function(){cr=ae.innerWidth,lr=ae.innerHeight},qa=function(e){se.cache++,(e===!0||!Xe&&!ir&&!fe.fullscreenElement&&!fe.webkitFullscreenElement&&(!zs||cr!==ae.innerWidth||Math.abs(ae.innerHeight-lr)>ae.innerHeight*.25))&&bs.restart(!0)},la={},po=[],fr=function a(){return He(le,"scrollEnd",a)||sa(!0)},ca=function(e){return la[e]&&la[e].map(function(s){return s()})||po},mt=[],br=function(e){for(var s=0;s<mt.length;s+=5)(!e||mt[s+4]&&mt[s+4].query===e)&&(mt[s].style.cssText=mt[s+1],mt[s].getBBox&&mt[s].setAttribute("transform",mt[s+2]||""),mt[s+3].uncache=1)},yr=function(){se.cache++,se.forEach(function(e){return Je(e)&&(e.rec=e())})},sn=function(e,s){var t;for(at=0;at<te.length;at++)t=te[at],t&&(!s||t._ctx===s)&&(e?t.kill(1):t.revert(!0,!0));Yt=!0,s&&br(s),s||ca("revert")},wr=function(e,s){se.cache++,(s||!st)&&se.forEach(function(t){return Je(t)&&t.cacheID++&&(t.rec=0)}),gt(e)&&(Zs=e,ae.history.scrollRestoration!==e&&(ae.history.scrollRestoration=e))},st,oa=0,En,uo=function(){if(En!==oa){var e=En=oa;requestAnimationFrame(function(){return e===oa&&sa(!0)})}},$r=function(){he.appendChild($a),Ks=!tt&&$a.offsetHeight||ae.innerHeight,he.removeChild($a)},_n=function(e){return ja(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(s){return s.style.display=e?"none":"block"})},sa=function(e,s){if(vt=fe.documentElement,he=fe.body,Js=[ae,fe,vt,he],wt&&!e&&!Yt){Be(le,"scrollEnd",fr);return}$r(),st=le.isRefreshing=!0,Yt||yr();var t=ca("refreshInit");or&&le.sort(),s||sn(),se.forEach(function(n){Je(n)&&(n.smooth&&(n.target.style.scrollBehavior="auto"),n(0))}),te.slice(0).forEach(function(n){return n.refresh()}),Yt=!1,te.forEach(function(n){if(n._subPinOffset&&n.pin){var r=n.vars.horizontal?"offsetWidth":"offsetHeight",i=n.pin[r];n.revert(!0,1),n.adjustPinSpacing(n.pin[r]-i),n.refresh()}}),Vs=1,_n(!0),te.forEach(function(n){var r=Nt(n.scroller,n._dir),i=n.vars.end==="max"||n._endClamp&&n.end>r,c=n._startClamp&&n.start>=r;(i||c)&&n.setPositions(c?r-1:n.start,i?Math.max(c?r:n.start+1,r):n.end,!0)}),_n(!1),Vs=0,t.forEach(function(n){return n&&n.render&&n.render(-1)}),se.forEach(function(n){Je(n)&&(n.smooth&&requestAnimationFrame(function(){return n.target.style.scrollBehavior="smooth"}),n.rec&&n(n.rec))}),wr(Zs,1),bs.pause(),oa++,st=2,Ut(2),te.forEach(function(n){return Je(n.vars.onRefresh)&&n.vars.onRefresh(n)}),st=le.isRefreshing=!1,ca("refresh")},Ws=0,gs=1,Va,Ut=function(e){if(e===2||!st&&!Yt){le.isUpdating=!0,Va&&Va.update(0);var s=te.length,t=Ye(),n=t-Ds>=50,r=s&&te[0].scroll();if(gs=Ws>r?-1:1,st||(Ws=r),n&&(wt&&!$s&&t-wt>200&&(wt=0,ca("scrollEnd")),Na=Ds,Ds=t),gs<0){for(at=s;at-- >0;)te[at]&&te[at].update(0,n);gs=1}else for(at=0;at<s;at++)te[at]&&te[at].update(0,n);le.isUpdating=!1}Wa=0},Xs=[gr,vr,en,Qs,bt+Fa,bt+Ua,bt+za,bt+Ga,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],vs=Xs.concat([na,ra,"boxSizing","max"+Sa,"max"+tn,"position",bt,Ne,Ne+za,Ne+Ua,Ne+Fa,Ne+Ga]),mo=function(e,s,t){xa(t);var n=e._gsap;if(n.spacerIsNative)xa(n.spacerState);else if(e._gsap.swappedIn){var r=s.parentNode;r&&(r.insertBefore(e,s),r.removeChild(s))}e._gsap.swappedIn=!1},Rs=function(e,s,t,n){if(!e._gsap.swappedIn){for(var r=Xs.length,i=s.style,c=e.style,p;r--;)p=Xs[r],i[p]=t[p];i.position=t.position==="absolute"?"absolute":"relative",t.display==="inline"&&(i.display="inline-block"),c[en]=c[Qs]="auto",i.flexBasis=t.flexBasis||"auto",i.overflow="visible",i.boxSizing="border-box",i[na]=ys(e,nt)+Ie,i[ra]=ys(e,Re)+Ie,i[Ne]=c[bt]=c[vr]=c[gr]="0",xa(n),c[na]=c["max"+Sa]=t[na],c[ra]=c["max"+tn]=t[ra],c[Ne]=t[Ne],e.parentNode!==s&&(e.parentNode.insertBefore(s,e),s.appendChild(e)),e._gsap.swappedIn=!0}},go=/([A-Z])/g,xa=function(e){if(e){var s=e.t.style,t=e.length,n=0,r,i;for((e.t._gsap||G.core.getCache(e.t)).uncache=1;n<t;n+=2)i=e[n+1],r=e[n],i?s[r]=i:s[r]&&s.removeProperty(r.replace(go,"-$1").toLowerCase())}},ls=function(e){for(var s=vs.length,t=e.style,n=[],r=0;r<s;r++)n.push(vs[r],t[vs[r]]);return n.t=e,n},vo=function(e,s,t){for(var n=[],r=e.length,i=t?8:0,c;i<r;i+=2)c=e[i],n.push(c,c in s?s[c]:e[i+1]);return n.t=e.t,n},hs={left:0,top:0},Ln=function(e,s,t,n,r,i,c,p,b,w,S,y,m,E){Je(e)&&(e=e(p)),gt(e)&&e.substr(0,3)==="max"&&(e=y+(e.charAt(4)==="="?us("0"+e.substr(3),t):0));var B=m?m.time():0,U,T,H;if(m&&m.seek(0),isNaN(e)||(e=+e),Ra(e))m&&(e=G.utils.mapRange(m.scrollTrigger.start,m.scrollTrigger.end,0,y,e)),c&&ms(c,t,n,!0);else{Je(s)&&(s=s(p));var Y=(e||"0").split(" "),v,V,A,I;H=ct(s,p)||he,v=Ht(H)||{},(!v||!v.left&&!v.top)&&yt(H).display==="none"&&(I=H.style.display,H.style.display="block",v=Ht(H),I?H.style.display=I:H.style.removeProperty("display")),V=us(Y[0],v[n.d]),A=us(Y[1]||"0",t),e=v[n.p]-b[n.p]-w+V+r-A,c&&ms(c,A,n,t-A<20||c._isStart&&A>20),t-=t-A}if(E&&(p[E]=e||-.001,e<0&&(e=0)),i){var O=e+t,ne=i._isStart;U="scroll"+n.d2,ms(i,O,n,ne&&O>20||!ne&&(S?Math.max(he[U],vt[U]):i.parentNode[U])<=O+1),S&&(b=Ht(c),S&&(i.style[n.op.p]=b[n.op.p]-n.op.m-i._offset+Ie))}return m&&H&&(U=Ht(H),m.seek(y),T=Ht(H),m._caScrollDist=U[n.p]-T[n.p],e=e/m._caScrollDist*y),m&&m.seek(B),m?e:Math.round(e)},ho=/(webkit|moz|length|cssText|inset)/i,Pn=function(e,s,t,n){if(e.parentNode!==s){var r=e.style,i,c;if(s===he){e._stOrig=r.cssText,c=yt(e);for(i in c)!+i&&!ho.test(i)&&c[i]&&typeof r[i]=="string"&&i!=="0"&&(r[i]=c[i]);r.top=t,r.left=n}else r.cssText=e._stOrig;G.core.getCache(e).uncache=1,s.appendChild(e)}},xr=function(e,s,t){var n=s,r=n;return function(i){var c=Math.round(e());return c!==n&&c!==r&&Math.abs(c-n)>3&&Math.abs(c-r)>3&&(i=c,t&&t()),r=n,n=Math.round(i),n}},cs=function(e,s,t){var n={};n[s.p]="+="+t,G.set(e,n)},Tn=function(e,s){var t=Jt(e,s),n="_scroll"+s.p2,r=function i(c,p,b,w,S){var y=i.tween,m=p.onComplete,E={};b=b||t();var B=xr(t,b,function(){y.kill(),i.tween=0});return S=w&&S||0,w=w||c-b,y&&y.kill(),p[n]=c,p.inherit=!1,p.modifiers=E,E[n]=function(){return B(b+w*y.ratio+S*y.ratio*y.ratio)},p.onUpdate=function(){se.cache++,i.tween&&Ut()},p.onComplete=function(){i.tween=0,m&&m.call(y)},y=i.tween=G.to(e,p),y};return e[n]=t,t.wheelHandler=function(){return r.tween&&r.tween.kill()&&(r.tween=0)},Be(e,"wheel",t.wheelHandler),le.isTouch&&Be(e,"touchmove",t.wheelHandler),r},le=(function(){function a(s,t){va||a.register(G)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),Fs(this),this.init(s,t)}var e=a.prototype;return e.init=function(t,n){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!Da){this.update=this.refresh=this.kill=Tt;return}t=kn(gt(t)||Ra(t)||t.nodeType?{trigger:t}:t,os);var r=t,i=r.onUpdate,c=r.toggleClass,p=r.id,b=r.onToggle,w=r.onRefresh,S=r.scrub,y=r.trigger,m=r.pin,E=r.pinSpacing,B=r.invalidateOnRefresh,U=r.anticipatePin,T=r.onScrubComplete,H=r.onSnapComplete,Y=r.once,v=r.snap,V=r.pinReparent,A=r.pinSpacer,I=r.containerAnimation,O=r.fastScrollEnd,ne=r.preventOverlaps,P=t.horizontal||t.containerAnimation&&t.horizontal!==!1?nt:Re,L=!S&&S!==0,z=ct(t.scroller||ae),be=G.core.getCache(z),re=ia(z),ee=("pinType"in t?t.pinType:Xt(z,"pinType")||re&&"fixed")==="fixed",ce=[t.onEnter,t.onLeave,t.onEnterBack,t.onLeaveBack],J=L&&t.toggleActions.split(" "),oe="markers"in t?t.markers:os.markers,_=re?0:parseFloat(yt(z)["border"+P.p2+Sa])||0,o=this,C=t.onRefreshInit&&function(){return t.onRefreshInit(o)},W=ro(z,re,P),pe=oo(z,re),d=0,g=0,l=0,k=Jt(z,P),R,x,N,M,h,$,F,me,Me,f,qe,Ee,$t,$e,pt,ft,Et,Le,xt,Se,rt,Ze,ot,It,Ae,Gt,it,lt,zt,ge,Zt,ie,Kt,St,At,kt,Qt,da,Rt;if(o._startClamp=o._endClamp=!1,o._dir=P,U*=45,o.scroller=z,o.scroll=I?I.time.bind(I):k,M=k(),Yt&&k.rec==null&&(k.rec=M),o.vars=t,n=n||t.animation,"refreshPriority"in t&&(or=1,t.refreshPriority===-9999&&(Va=o)),be.tweenScroll=be.tweenScroll||{top:Tn(z,Re),left:Tn(z,nt)},o.tweenTo=R=be.tweenScroll[P.p],o.scrubDuration=function(q){Kt=Ra(q)&&q,Kt?ie?ie.duration(q):ie=G.to(n,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:Kt,paused:!0,onComplete:function(){return T&&T(o)}}):(ie&&ie.progress(1).kill(),ie=0)},n&&(n.vars.lazy=!1,n._initted&&!o.isReverted||n.vars.immediateRender!==!1&&t.immediateRender!==!1&&n.duration()&&n.render(0,!0,!0),o.animation=n.pause(),n.scrollTrigger=o,o.scrubDuration(S),ge=0,p||(p=n.vars.id)),v&&((!aa(v)||v.push)&&(v={snapTo:v}),"scrollBehavior"in he.style&&G.set(re?[he,vt]:z,{scrollBehavior:"auto"}),se.forEach(function(q){return Je(q)&&q.target===(re?fe.scrollingElement||vt:z)&&(q.smooth=!1)}),N=Je(v.snapTo)?v.snapTo:v.snapTo==="labels"?lo(n):v.snapTo==="labelsDirectional"?co(n):v.directional!==!1?function(q,Z){return an(v.snapTo)(q,Ye()-g<500?0:Z.direction)}:G.utils.snap(v.snapTo),St=v.duration||{min:.1,max:2},St=aa(St)?Ba(St.min,St.max):Ba(St,St),At=G.delayedCall(v.delay||Kt/2||.1,function(){var q=k(),Z=Ye()-g<500,j=R.tween;if((Z||Math.abs(o.getVelocity())<10)&&!j&&!$s&&d!==q){var K=(q-$)/$e,Oe=n&&!L?n.totalProgress():K,ue=Z?0:(Oe-Zt)/(Ye()-Na)*1e3||0,Pe=G.utils.clamp(-K,1-K,ua(ue/2)*ue/.185),Ve=K+(v.inertia===!1?0:Pe),_e,ke,ye=v,Ct=ye.onStart,Ce=ye.onInterrupt,ut=ye.onComplete;if(_e=N(Ve,o),Ra(_e)||(_e=Ve),ke=Math.max(0,Math.round($+_e*$e)),q<=F&&q>=$&&ke!==q){if(j&&!j._initted&&j.data<=ua(ke-q))return;v.inertia===!1&&(Pe=_e-K),R(ke,{duration:St(ua(Math.max(ua(Ve-Oe),ua(_e-Oe))*.185/ue/.05||0)),ease:v.ease||"power3",data:ua(ke-q),onInterrupt:function(){return At.restart(!0)&&Ce&&pa(o,Ce)},onComplete:function(){o.update(),d=k(),n&&!L&&(ie?ie.resetTo("totalProgress",_e,n._tTime/n._tDur):n.progress(_e)),ge=Zt=n&&!L?n.totalProgress():o.progress,H&&H(o),ut&&pa(o,ut)}},q,Pe*$e,ke-q-Pe*$e),Ct&&pa(o,Ct,R.tween)}}else o.isActive&&d!==q&&At.restart(!0)}).pause()),p&&(js[p]=o),y=o.trigger=ct(y||m!==!0&&m),Rt=y&&y._gsap&&y._gsap.stRevert,Rt&&(Rt=Rt(o)),m=m===!0?y:ct(m),gt(c)&&(c={targets:y,className:c}),m&&(E===!1||E===bt||(E=!E&&m.parentNode&&m.parentNode.style&&yt(m.parentNode).display==="flex"?!1:Ne),o.pin=m,x=G.core.getCache(m),x.spacer?pt=x.pinState:(A&&(A=ct(A),A&&!A.nodeType&&(A=A.current||A.nativeElement),x.spacerIsNative=!!A,A&&(x.spacerState=ls(A))),x.spacer=Le=A||fe.createElement("div"),Le.classList.add("pin-spacer"),p&&Le.classList.add("pin-spacer-"+p),x.pinState=pt=ls(m)),t.force3D!==!1&&G.set(m,{force3D:!0}),o.spacer=Le=x.spacer,zt=yt(m),It=zt[E+P.os2],Se=G.getProperty(m),rt=G.quickSetter(m,P.a,Ie),Rs(m,Le,zt),Et=ls(m)),oe){Ee=aa(oe)?kn(oe,Cn):Cn,f=is("scroller-start",p,z,P,Ee,0),qe=is("scroller-end",p,z,P,Ee,0,f),xt=f["offset"+P.op.d2];var Aa=ct(Xt(z,"content")||z);me=this.markerStart=is("start",p,Aa,P,Ee,xt,0,I),Me=this.markerEnd=is("end",p,Aa,P,Ee,xt,0,I),I&&(da=G.quickSetter([me,Me],P.a,Ie)),!ee&&!(Dt.length&&Xt(z,"fixedMarkers")===!0)&&(io(re?he:z),G.set([f,qe],{force3D:!0}),Gt=G.quickSetter(f,P.a,Ie),lt=G.quickSetter(qe,P.a,Ie))}if(I){var Q=I.vars.onUpdate,X=I.vars.onUpdateParams;I.eventCallback("onUpdate",function(){o.update(0,0,1),Q&&Q.apply(I,X||[])})}if(o.previous=function(){return te[te.indexOf(o)-1]},o.next=function(){return te[te.indexOf(o)+1]},o.revert=function(q,Z){if(!Z)return o.kill(!0);var j=q!==!1||!o.enabled,K=Xe;j!==o.isReverted&&(j&&(kt=Math.max(k(),o.scroll.rec||0),l=o.progress,Qt=n&&n.progress()),me&&[me,Me,f,qe].forEach(function(Oe){return Oe.style.display=j?"none":"block"}),j&&(Xe=o,o.update(j)),m&&(!V||!o.isActive)&&(j?mo(m,Le,pt):Rs(m,Le,yt(m),Ae)),j||o.update(j),Xe=K,o.isReverted=j)},o.refresh=function(q,Z,j,K){if(!((Xe||!o.enabled)&&!Z)){if(m&&q&&wt){Be(a,"scrollEnd",fr);return}!st&&C&&C(o),Xe=o,R.tween&&!j&&(R.tween.kill(),R.tween=0),ie&&ie.pause(),B&&n&&(n.revert({kill:!1}).invalidate(),n.getChildren?n.getChildren(!0,!0,!1).forEach(function(Ft){return Ft.vars.immediateRender&&Ft.render(0,!0,!0)}):n.vars.immediateRender&&n.render(0,!0,!0)),o.isReverted||o.revert(!0,!0),o._subPinOffset=!1;var Oe=W(),ue=pe(),Pe=I?I.duration():Nt(z,P),Ve=$e<=.01||!$e,_e=0,ke=K||0,ye=aa(j)?j.end:t.end,Ct=t.endTrigger||y,Ce=aa(j)?j.start:t.start||(t.start===0||!y?0:m?"0 0":"0 100%"),ut=o.pinnedContainer=t.pinnedContainer&&ct(t.pinnedContainer,o),_t=y&&Math.max(0,te.indexOf(o))||0,Ue=_t,Ge,je,ea,Ya,We,De,Lt,xs,nn,ka,Pt,Ca,Ja;for(oe&&aa(j)&&(Ca=G.getProperty(f,P.p),Ja=G.getProperty(qe,P.p));Ue-- >0;)De=te[Ue],De.end||De.refresh(0,1)||(Xe=o),Lt=De.pin,Lt&&(Lt===y||Lt===m||Lt===ut)&&!De.isReverted&&(ka||(ka=[]),ka.unshift(De),De.revert(!0,!0)),De!==te[Ue]&&(_t--,Ue--);for(Je(Ce)&&(Ce=Ce(o)),Ce=$n(Ce,"start",o),$=Ln(Ce,y,Oe,P,k(),me,f,o,ue,_,ee,Pe,I,o._startClamp&&"_startClamp")||(m?-.001:0),Je(ye)&&(ye=ye(o)),gt(ye)&&!ye.indexOf("+=")&&(~ye.indexOf(" ")?ye=(gt(Ce)?Ce.split(" ")[0]:"")+ye:(_e=us(ye.substr(2),Oe),ye=gt(Ce)?Ce:(I?G.utils.mapRange(0,I.duration(),I.scrollTrigger.start,I.scrollTrigger.end,$):$)+_e,Ct=y)),ye=$n(ye,"end",o),F=Math.max($,Ln(ye||(Ct?"100% 0":Pe),Ct,Oe,P,k()+_e,Me,qe,o,ue,_,ee,Pe,I,o._endClamp&&"_endClamp"))||-.001,_e=0,Ue=_t;Ue--;)De=te[Ue]||{},Lt=De.pin,Lt&&De.start-De._pinPush<=$&&!I&&De.end>0&&(Ge=De.end-(o._startClamp?Math.max(0,De.start):De.start),(Lt===y&&De.start-De._pinPush<$||Lt===ut)&&isNaN(Ce)&&(_e+=Ge*(1-De.progress)),Lt===m&&(ke+=Ge));if($+=_e,F+=_e,o._startClamp&&(o._startClamp+=_e),o._endClamp&&!st&&(o._endClamp=F||-.001,F=Math.min(F,Nt(z,P))),$e=F-$||($-=.01)&&.001,Ve&&(l=G.utils.clamp(0,1,G.utils.normalize($,F,kt))),o._pinPush=ke,me&&_e&&(Ge={},Ge[P.a]="+="+_e,ut&&(Ge[P.p]="-="+k()),G.set([me,Me],Ge)),m&&!(Vs&&o.end>=Nt(z,P)))Ge=yt(m),Ya=P===Re,ea=k(),Ze=parseFloat(Se(P.a))+ke,!Pe&&F>1&&(Pt=(re?fe.scrollingElement||vt:z).style,Pt={style:Pt,value:Pt["overflow"+P.a.toUpperCase()]},re&&yt(he)["overflow"+P.a.toUpperCase()]!=="scroll"&&(Pt.style["overflow"+P.a.toUpperCase()]="scroll")),Rs(m,Le,Ge),Et=ls(m),je=Ht(m,!0),xs=ee&&Jt(z,Ya?nt:Re)(),E?(Ae=[E+P.os2,$e+ke+Ie],Ae.t=Le,Ue=E===Ne?ys(m,P)+$e+ke:0,Ue&&(Ae.push(P.d,Ue+Ie),Le.style.flexBasis!=="auto"&&(Le.style.flexBasis=Ue+Ie)),xa(Ae),ut&&te.forEach(function(Ft){Ft.pin===ut&&Ft.vars.pinSpacing!==!1&&(Ft._subPinOffset=!0)}),ee&&k(kt)):(Ue=ys(m,P),Ue&&Le.style.flexBasis!=="auto"&&(Le.style.flexBasis=Ue+Ie)),ee&&(We={top:je.top+(Ya?ea-$:xs)+Ie,left:je.left+(Ya?xs:ea-$)+Ie,boxSizing:"border-box",position:"fixed"},We[na]=We["max"+Sa]=Math.ceil(je.width)+Ie,We[ra]=We["max"+tn]=Math.ceil(je.height)+Ie,We[bt]=We[bt+za]=We[bt+Ua]=We[bt+Fa]=We[bt+Ga]="0",We[Ne]=Ge[Ne],We[Ne+za]=Ge[Ne+za],We[Ne+Ua]=Ge[Ne+Ua],We[Ne+Fa]=Ge[Ne+Fa],We[Ne+Ga]=Ge[Ne+Ga],ft=vo(pt,We,V),st&&k(0)),n?(nn=n._initted,Ts(1),n.render(n.duration(),!0,!0),ot=Se(P.a)-Ze+$e+ke,it=Math.abs($e-ot)>1,ee&&it&&ft.splice(ft.length-2,2),n.render(0,!0,!0),nn||n.invalidate(!0),n.parent||n.totalTime(n.totalTime()),Ts(0)):ot=$e,Pt&&(Pt.value?Pt.style["overflow"+P.a.toUpperCase()]=Pt.value:Pt.style.removeProperty("overflow-"+P.a));else if(y&&k()&&!I)for(je=y.parentNode;je&&je!==he;)je._pinOffset&&($-=je._pinOffset,F-=je._pinOffset),je=je.parentNode;ka&&ka.forEach(function(Ft){return Ft.revert(!1,!0)}),o.start=$,o.end=F,M=h=st?kt:k(),!I&&!st&&!Yt&&(M<kt&&k(kt),o.scroll.rec=0),o.revert(!1,!0),g=Ye(),At&&(d=-1,At.restart(!0)),Xe=0,n&&L&&(n._initted||Qt)&&n.progress()!==Qt&&n.progress(Qt||0,!0).render(n.time(),!0,!0),(Ve||l!==o.progress||I||B||n&&!n._initted)&&(n&&!L&&(n._initted||l||n.vars.immediateRender!==!1)&&n.totalProgress(I&&$<-.001&&!l?G.utils.normalize($,F,0):l,!0),o.progress=Ve||(M-$)/$e===l?0:l),m&&E&&(Le._pinOffset=Math.round(o.progress*ot)),ie&&ie.invalidate(),isNaN(Ca)||(Ca-=G.getProperty(f,P.p),Ja-=G.getProperty(qe,P.p),cs(f,P,Ca),cs(me,P,Ca-(K||0)),cs(qe,P,Ja),cs(Me,P,Ja-(K||0))),Ve&&!st&&o.update(),w&&!st&&!$t&&($t=!0,w(o),$t=!1)}},o.getVelocity=function(){return(k()-h)/(Ye()-Na)*1e3||0},o.endAnimation=function(){La(o.callbackAnimation),n&&(ie?ie.progress(1):n.paused()?L||La(n,o.direction<0,1):La(n,n.reversed()))},o.labelToScroll=function(q){return n&&n.labels&&($||o.refresh()||$)+n.labels[q]/n.duration()*$e||0},o.getTrailing=function(q){var Z=te.indexOf(o),j=o.direction>0?te.slice(0,Z).reverse():te.slice(Z+1);return(gt(q)?j.filter(function(K){return K.vars.preventOverlaps===q}):j).filter(function(K){return o.direction>0?K.end<=$:K.start>=F})},o.update=function(q,Z,j){if(!(I&&!j&&!q)){var K=st===!0?kt:o.scroll(),Oe=q?0:(K-$)/$e,ue=Oe<0?0:Oe>1?1:Oe||0,Pe=o.progress,Ve,_e,ke,ye,Ct,Ce,ut,_t;if(Z&&(h=M,M=I?k():K,v&&(Zt=ge,ge=n&&!L?n.totalProgress():ue)),U&&m&&!Xe&&!as&&wt&&(!ue&&$<K+(K-h)/(Ye()-Na)*U?ue=1e-4:ue===1&&F>K+(K-h)/(Ye()-Na)*U&&(ue=.9999)),ue!==Pe&&o.enabled){if(Ve=o.isActive=!!ue&&ue<1,_e=!!Pe&&Pe<1,Ce=Ve!==_e,Ct=Ce||!!ue!=!!Pe,o.direction=ue>Pe?1:-1,o.progress=ue,Ct&&!Xe&&(ke=ue&&!Pe?0:ue===1?1:Pe===1?2:3,L&&(ye=!Ce&&J[ke+1]!=="none"&&J[ke+1]||J[ke],_t=n&&(ye==="complete"||ye==="reset"||ye in n))),ne&&(Ce||_t)&&(_t||S||!n)&&(Je(ne)?ne(o):o.getTrailing(ne).forEach(function(ea){return ea.endAnimation()})),L||(ie&&!Xe&&!as?(ie._dp._time-ie._start!==ie._time&&ie.render(ie._dp._time-ie._start),ie.resetTo?ie.resetTo("totalProgress",ue,n._tTime/n._tDur):(ie.vars.totalProgress=ue,ie.invalidate().restart())):n&&n.totalProgress(ue,!!(Xe&&(g||q)))),m){if(q&&E&&(Le.style[E+P.os2]=It),!ee)rt(Ia(Ze+ot*ue));else if(Ct){if(ut=!q&&ue>Pe&&F+1>K&&K+1>=Nt(z,P),V)if(!q&&(Ve||ut)){var Ue=Ht(m,!0),Ge=K-$;Pn(m,he,Ue.top+(P===Re?Ge:0)+Ie,Ue.left+(P===Re?0:Ge)+Ie)}else Pn(m,Le);xa(Ve||ut?ft:Et),it&&ue<1&&Ve||rt(Ze+(ue===1&&!ut?ot:0))}}v&&!R.tween&&!Xe&&!as&&At.restart(!0),c&&(Ce||Y&&ue&&(ue<1||!Ns))&&ja(c.targets).forEach(function(ea){return ea.classList[Ve||Y?"add":"remove"](c.className)}),i&&!L&&!q&&i(o),Ct&&!Xe?(L&&(_t&&(ye==="complete"?n.pause().totalProgress(1):ye==="reset"?n.restart(!0).pause():ye==="restart"?n.restart(!0):n[ye]()),i&&i(o)),(Ce||!Ns)&&(b&&Ce&&pa(o,b),ce[ke]&&pa(o,ce[ke]),Y&&(ue===1?o.kill(!1,1):ce[ke]=0),Ce||(ke=ue===1?1:3,ce[ke]&&pa(o,ce[ke]))),O&&!Ve&&Math.abs(o.getVelocity())>(Ra(O)?O:2500)&&(La(o.callbackAnimation),ie?ie.progress(1):La(n,ye==="reverse"?1:!ue,1))):L&&i&&!Xe&&i(o)}if(lt){var je=I?K/I.duration()*(I._caScrollDist||0):K;Gt(je+(f._isFlipped?1:0)),lt(je)}da&&da(-K/I.duration()*(I._caScrollDist||0))}},o.enable=function(q,Z){o.enabled||(o.enabled=!0,Be(z,"resize",qa),re||Be(z,"scroll",ma),C&&Be(a,"refreshInit",C),q!==!1&&(o.progress=l=0,M=h=d=k()),Z!==!1&&o.refresh())},o.getTween=function(q){return q&&R?R.tween:ie},o.setPositions=function(q,Z,j,K){if(I){var Oe=I.scrollTrigger,ue=I.duration(),Pe=Oe.end-Oe.start;q=Oe.start+Pe*q/ue,Z=Oe.start+Pe*Z/ue}o.refresh(!1,!1,{start:xn(q,j&&!!o._startClamp),end:xn(Z,j&&!!o._endClamp)},K),o.update()},o.adjustPinSpacing=function(q){if(Ae&&q){var Z=Ae.indexOf(P.d)+1;Ae[Z]=parseFloat(Ae[Z])+q+Ie,Ae[1]=parseFloat(Ae[1])+q+Ie,xa(Ae)}},o.disable=function(q,Z){if(q!==!1&&o.revert(!0,!0),o.enabled&&(o.enabled=o.isActive=!1,Z||ie&&ie.pause(),kt=0,x&&(x.uncache=1),C&&He(a,"refreshInit",C),At&&(At.pause(),R.tween&&R.tween.kill()&&(R.tween=0)),!re)){for(var j=te.length;j--;)if(te[j].scroller===z&&te[j]!==o)return;He(z,"resize",qa),re||He(z,"scroll",ma)}},o.kill=function(q,Z){o.disable(q,Z),ie&&!Z&&ie.kill(),p&&delete js[p];var j=te.indexOf(o);j>=0&&te.splice(j,1),j===at&&gs>0&&at--,j=0,te.forEach(function(K){return K.scroller===o.scroller&&(j=1)}),j||st||Yt||(o.scroll.rec=0),n&&(n.scrollTrigger=null,q&&n.revert({kill:!1}),Z||n.kill()),me&&[me,Me,f,qe].forEach(function(K){return K.parentNode&&K.parentNode.removeChild(K)}),Va===o&&(Va=0),m&&(x&&(x.uncache=1),j=0,te.forEach(function(K){return K.pin===m&&j++}),j||(x.spacer=0)),t.onKill&&t.onKill(o)},te.push(o),o.enable(!1,!1),Rt&&Rt(o),n&&n.add&&!$e){var ve=o.update;o.update=function(){o.update=ve,se.cache++,$||F||o.refresh()},G.delayedCall(.01,o.update),$e=.01,$=F=0}else o.refresh();m&&uo()},a.register=function(t){return va||(G=t||pr(),dr()&&window.document&&a.enable(),va=Da),va},a.defaults=function(t){if(t)for(var n in t)os[n]=t[n];return os},a.disable=function(t,n){Da=0,te.forEach(function(i){return i[n?"kill":"disable"](t)}),He(ae,"wheel",ma),He(fe,"scroll",ma),clearInterval(ts),He(fe,"touchcancel",Tt),He(he,"touchstart",Tt),ns(He,fe,"pointerdown,touchstart,mousedown",Sn),ns(He,fe,"pointerup,touchend,mouseup",An),bs.kill(),ss(He);for(var r=0;r<se.length;r+=3)rs(He,se[r],se[r+1]),rs(He,se[r],se[r+2])},a.enable=function(){if(ae=window,fe=document,vt=fe.documentElement,he=fe.body,G){if(ja=G.utils.toArray,Ba=G.utils.clamp,Fs=G.core.context||Tt,Ts=G.core.suppressOverwrites||Tt,Zs=ae.history.scrollRestoration||"auto",Ws=ae.pageYOffset||0,G.core.globals("ScrollTrigger",a),he){Da=1,$a=document.createElement("div"),$a.style.height="100vh",$a.style.position="absolute",$r(),no(),Te.register(G),a.isTouch=Te.isTouch,Vt=Te.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),zs=Te.isTouch===1,Be(ae,"wheel",ma),Js=[ae,fe,vt,he],G.matchMedia?(a.matchMedia=function(w){var S=G.matchMedia(),y;for(y in w)S.add(y,w[y]);return S},G.addEventListener("matchMediaInit",function(){yr(),sn()}),G.addEventListener("matchMediaRevert",function(){return br()}),G.addEventListener("matchMedia",function(){sa(0,1),ca("matchMedia")}),G.matchMedia().add("(orientation: portrait)",function(){return Is(),Is})):console.warn("Requires GSAP 3.11.0 or later"),Is(),Be(fe,"scroll",ma);var t=he.hasAttribute("style"),n=he.style,r=n.borderTopStyle,i=G.core.Animation.prototype,c,p;for(i.revert||Object.defineProperty(i,"revert",{value:function(){return this.time(-.01,!0)}}),n.borderTopStyle="solid",c=Ht(he),Re.m=Math.round(c.top+Re.sc())||0,nt.m=Math.round(c.left+nt.sc())||0,r?n.borderTopStyle=r:n.removeProperty("border-top-style"),t||(he.setAttribute("style",""),he.removeAttribute("style")),ts=setInterval(Mn,250),G.delayedCall(.5,function(){return as=0}),Be(fe,"touchcancel",Tt),Be(he,"touchstart",Tt),ns(Be,fe,"pointerdown,touchstart,mousedown",Sn),ns(Be,fe,"pointerup,touchend,mouseup",An),Gs=G.utils.checkPrefix("transform"),vs.push(Gs),va=Ye(),bs=G.delayedCall(.2,sa).pause(),ha=[fe,"visibilitychange",function(){var w=ae.innerWidth,S=ae.innerHeight;fe.hidden?(yn=w,wn=S):(yn!==w||wn!==S)&&qa()},fe,"DOMContentLoaded",sa,ae,"load",sa,ae,"resize",qa],ss(Be),te.forEach(function(w){return w.enable(0,1)}),p=0;p<se.length;p+=3)rs(He,se[p],se[p+1]),rs(He,se[p],se[p+2])}else if(fe){var b=function w(){a.enable(),fe.removeEventListener("DOMContentLoaded",w)};fe.addEventListener("DOMContentLoaded",b)}}},a.config=function(t){"limitCallbacks"in t&&(Ns=!!t.limitCallbacks);var n=t.syncInterval;n&&clearInterval(ts)||(ts=n)&&setInterval(Mn,n),"ignoreMobileResize"in t&&(zs=a.isTouch===1&&t.ignoreMobileResize),"autoRefreshEvents"in t&&(ss(He)||ss(Be,t.autoRefreshEvents||"none"),ir=(t.autoRefreshEvents+"").indexOf("resize")===-1)},a.scrollerProxy=function(t,n){var r=ct(t),i=se.indexOf(r),c=ia(r);~i&&se.splice(i,c?6:2),n&&(c?Dt.unshift(ae,n,he,n,vt,n):Dt.unshift(r,n))},a.clearMatchMedia=function(t){te.forEach(function(n){return n._ctx&&n._ctx.query===t&&n._ctx.kill(!0,!0)})},a.isInViewport=function(t,n,r){var i=(gt(t)?ct(t):t).getBoundingClientRect(),c=i[r?na:ra]*n||0;return r?i.right-c>0&&i.left+c<ae.innerWidth:i.bottom-c>0&&i.top+c<ae.innerHeight},a.positionInViewport=function(t,n,r){gt(t)&&(t=ct(t));var i=t.getBoundingClientRect(),c=i[r?na:ra],p=n==null?c/2:n in ws?ws[n]*c:~n.indexOf("%")?parseFloat(n)*c/100:parseFloat(n)||0;return r?(i.left+p)/ae.innerWidth:(i.top+p)/ae.innerHeight},a.killAll=function(t){if(te.slice(0).forEach(function(r){return r.vars.id!=="ScrollSmoother"&&r.kill()}),t!==!0){var n=la.killAll||[];la={},n.forEach(function(r){return r()})}},a})();le.version="3.15.1";le.saveStyles=function(a){return a?ja(a).forEach(function(e){if(e&&e.style){var s=mt.indexOf(e);s>=0&&mt.splice(s,5),mt.push(e,e.style.cssText,e.getBBox&&e.getAttribute("transform"),G.core.getCache(e),Fs())}}):mt};le.revert=function(a,e){return sn(!a,e)};le.create=function(a,e){return new le(a,e)};le.refresh=function(a){return a?qa(!0):(va||le.register())&&sa(!0)};le.update=function(a){return++se.cache&&Ut(a===!0?2:0)};le.clearScrollMemory=wr;le.maxScroll=function(a,e){return Nt(a,e?nt:Re)};le.getScrollFunc=function(a,e){return Jt(ct(a),e?nt:Re)};le.getById=function(a){return js[a]};le.getAll=function(){return te.filter(function(a){return a.vars.id!=="ScrollSmoother"})};le.isScrolling=function(){return!!wt};le.snapDirectional=an;le.addEventListener=function(a,e){var s=la[a]||(la[a]=[]);~s.indexOf(e)||s.push(e)};le.removeEventListener=function(a,e){var s=la[a],t=s&&s.indexOf(e);t>=0&&s.splice(t,1)};le.batch=function(a,e){var s=[],t={},n=e.interval||.016,r=e.batchMax||1e9,i=function(b,w){var S=[],y=[],m=G.delayedCall(n,function(){w(S,y),S=[],y=[]}).pause();return function(E){S.length||m.restart(!0),S.push(E.trigger),y.push(E),r<=S.length&&m.progress(1)}},c;for(c in e)t[c]=c.substr(0,2)==="on"&&Je(e[c])&&c!=="onRefreshInit"?i(c,e[c]):e[c];return Je(r)&&(r=r(),Be(le,"refresh",function(){return r=e.batchMax()})),ja(a).forEach(function(p){var b={};for(c in t)b[c]=t[c];b.trigger=p,s.push(le.create(b))}),s};var Nn=function(e,s,t,n){return s>n?e(n):s<0&&e(0),t>n?(n-s)/(t-s):t<0?s/(s-t):1},qs=function a(e,s){s===!0?e.style.removeProperty("touch-action"):e.style.touchAction=s===!0?"auto":s?"pan-"+s+(Te.isTouch?" pinch-zoom":""):"none",e===vt&&a(he,s)},ds={auto:1,scroll:1},fo=function(e){var s=e.event,t=e.target,n=e.axis,r=(s.changedTouches?s.changedTouches[0]:s).target,i=r._gsap||G.core.getCache(r),c=Ye(),p;if(!i._isScrollT||c-i._isScrollT>2e3){for(;r&&r!==he&&(r.scrollHeight<=r.clientHeight&&r.scrollWidth<=r.clientWidth||!(ds[(p=yt(r)).overflowY]||ds[p.overflowX]));)r=r.parentNode;i._isScroll=r&&r!==t&&!ia(r)&&(ds[(p=yt(r)).overflowY]||ds[p.overflowX]),i._isScrollT=c}(i._isScroll||n==="x")&&(s.stopPropagation(),s._gsapAllow=!0)},Sr=function(e,s,t,n){return Te.create({target:e,capture:!0,debounce:!1,lockAxis:!0,type:s,onWheel:n=n&&fo,onPress:n,onDrag:n,onScroll:n,onEnable:function(){return t&&Be(fe,Te.eventTypes[0],In,!1,!0)},onDisable:function(){return He(fe,Te.eventTypes[0],In,!0)}})},bo=/(input|label|select|textarea)/i,Dn,In=function(e){var s=bo.test(e.target.tagName);(s||Dn)&&(e._gsapAllow=!0,Dn=s)},yo=function(e){aa(e)||(e={}),e.preventDefault=e.isNormalizer=e.allowClicks=!0,e.type||(e.type="wheel,touch"),e.debounce=!!e.debounce,e.id=e.id||"normalizer";var s=e,t=s.normalizeScrollX,n=s.momentum,r=s.allowNestedScroll,i=s.onRelease,c,p,b=ct(e.target)||vt,w=G.core.globals().ScrollSmoother,S=w&&w.get(),y=Vt&&(e.content&&ct(e.content)||S&&e.content!==!1&&!S.smooth()&&S.content()),m=Jt(b,Re),E=Jt(b,nt),B=1,U=(Te.isTouch&&ae.visualViewport?ae.visualViewport.scale*ae.visualViewport.width:ae.outerWidth)/ae.innerWidth,T=0,H=Je(n)?function(){return n(c)}:function(){return n||2.8},Y,v,V=Sr(b,e.type,!0,r),A=function(){return v=!1},I=Tt,O=Tt,ne=function(){p=Nt(b,Re),O=Ba(Vt?1:0,p),t&&(I=Ba(0,Nt(b,nt))),Y=oa},P=function(){y._gsap.y=Ia(parseFloat(y._gsap.y)+m.offset)+"px",y.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(y._gsap.y)+", 0, 1)",m.offset=m.cacheID=0},L=function(){if(v){requestAnimationFrame(A);var oe=Ia(c.deltaY/2),_=O(m.v-oe);if(y&&_!==m.v+m.offset){m.offset=_-m.v;var o=Ia((parseFloat(y&&y._gsap.y)||0)-m.offset);y.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+o+", 0, 1)",y._gsap.y=o+"px",m.cacheID=se.cache,Ut()}return!0}m.offset&&P(),v=!0},z,be,re,ee,ce=function(){ne(),z.isActive()&&z.vars.scrollY>p&&(m()>p?z.progress(1)&&m(p):z.resetTo("scrollY",p))};return y&&G.set(y,{y:"+=0"}),e.ignoreCheck=function(J){return Vt&&J.type==="touchmove"&&L()||B>1.05&&J.type!=="touchstart"||c.isGesturing||J.touches&&J.touches.length>1},e.onPress=function(){v=!1;var J=B;B=Ia((ae.visualViewport&&ae.visualViewport.scale||1)/U),z.pause(),J!==B&&qs(b,B>1.01?!0:t?!1:"x"),be=E(),re=m(),ne(),Y=oa},e.onRelease=e.onGestureStart=function(J,oe){if(m.offset&&P(),!oe)ee.restart(!0);else{se.cache++;var _=H(),o,C;t&&(o=E(),C=o+_*.05*-J.velocityX/.227,_*=Nn(E,o,C,Nt(b,nt)),z.vars.scrollX=I(C)),o=m(),C=o+_*.05*-J.velocityY/.227,_*=Nn(m,o,C,Nt(b,Re)),z.vars.scrollY=O(C),z.invalidate().duration(_).play(.01),(Vt&&z.vars.scrollY>=p||o>=p-1)&&G.to({},{onUpdate:ce,duration:_})}i&&i(J)},e.onWheel=function(){z._ts&&z.pause(),Ye()-T>1e3&&(Y=0,T=Ye())},e.onChange=function(J,oe,_,o,C){if(oa!==Y&&ne(),oe&&t&&E(I(o[2]===oe?be+(J.startX-J.x):E()+oe-o[1])),_){m.offset&&P();var W=C[2]===_,pe=W?re+J.startY-J.y:m()+_-C[1],d=O(pe);W&&pe!==d&&(re+=d-pe),m(d)}(_||oe)&&Ut()},e.onEnable=function(){qs(b,t?!1:"x"),le.addEventListener("refresh",ce),Be(ae,"resize",ce),m.smooth&&(m.target.style.scrollBehavior="auto",m.smooth=E.smooth=!1),V.enable()},e.onDisable=function(){qs(b,!0),He(ae,"resize",ce),le.removeEventListener("refresh",ce),V.kill()},e.lockAxis=e.lockAxis!==!1,c=new Te(e),c.iOS=Vt,Vt&&!m()&&m(1),Vt&&G.ticker.add(Tt),ee=c._dc,z=G.to(c,{ease:"power4",paused:!0,inherit:!1,scrollX:t?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:xr(m,m(),function(){return z.pause()})},onUpdate:Ut,onComplete:ee.vars.onComplete}),c};le.sort=function(a){if(Je(a))return te.sort(a);var e=ae.pageYOffset||0;return le.getAll().forEach(function(s){return s._sortY=s.trigger?e+s.trigger.getBoundingClientRect().top:s.start+ae.innerHeight}),te.sort(a||function(s,t){return(s.vars.refreshPriority||0)*-1e6+(s.vars.containerAnimation?1e6:s._sortY)-((t.vars.containerAnimation?1e6:t._sortY)+(t.vars.refreshPriority||0)*-1e6)})};le.observe=function(a){return new Te(a)};le.normalizeScroll=function(a){if(typeof a>"u")return tt;if(a===!0&&tt)return tt.enable();if(a===!1){tt&&tt.kill(),tt=a;return}var e=a instanceof Te?a:yo(a);return tt&&tt.target===e.target&&tt.kill(),ia(e.target)&&(tt=e),e};le.core={_getVelocityProp:Us,_inputObserver:Sr,_scrollers:se,_proxies:Dt,bridge:{ss:function(){wt||ca("scrollStart"),wt=Ye()},ref:function(){return Xe}}};pr()&&G.registerPlugin(le);Ot.registerPlugin(le);const Rn=[{id:"hud-v18",category:"patches",tag:"PATCH v18",highlight:!0,title:"Novo HUD moderno e mapa completo das 24 regiões",date:"11 Dez",summary:"Interface renovada no jogo com barra de vida moderna, minimapa com zoom total e configurações organizadas.",bullets:["Barra de Vida, Mana e EXP redesenhada no estilo Obsidiana & Latão.","Mapa completo de todas as 24 ilhas e oceanos com navegação direta por clique ou toque.","Menu de configurações unificado com Trocar Personagem e retorno direto ao portal."]},{id:"abissal",category:"eventos",tag:"EVENTO",title:"Invasão do Dragão Abissal nas águas de Ascaron",date:"10 Dez",summary:"Reúna sua guilda e navegue até as ruínas submersas para disputar drops lendários e baús de tesouro.",bullets:["Chefe mundial em mar aberto com recompensas de forja e gemas raras.","Bônus de experiência em grupo durante todo o fim de semana.","Acesso direto pelos portos de Argent City, Shaitan e Icicle."]},{id:"armory-3d",category:"patches",tag:"NOVIDADE",title:"Ficha 3D compartilhável com modelo girável em 360°",date:"09 Dez",summary:"Mostre seus equipamentos, atributos e habilidades em um link público que abre no PC e no celular.",bullets:["Inspeção completa dos 14 slots de equipamento e atributos de combate.","Modelo 3D real carregado direto do servidor com suas armas e armaduras.","Link curto pronto para compartilhar no Discord da sua guilda."]}],qn=[{id:"naval",tag:"Mar Aberto",title:"Batalhas Navais & Frotas",desc:"Construa seu galeão, equipe canhões arcanos e dispute rotas marítimas contra outras tripulações.",img:"assets/art/pillar-naval.webp"},{id:"boss",tag:"PvE & Guildas",title:"Chefes Abissais & Masmorras",desc:"Forme grupos para enfrentar dragões marinhos, saquear ruínas antigas e conquistar itens lendários.",img:"assets/art/pillar-boss.webp"},{id:"harbor",tag:"Economia Viva",title:"Portos Livres, Forja & Fadas",desc:"Negocie no cais de Argent City, evolua sua fada companheira e forje equipamentos de alto nível.",img:"assets/art/pillar-harbor.webp"}],ga=[{id:"antvok",tab:"antvok · 3D",role:"Jogador Real · Nível 80 · Argent City",name:"antvok",summary:"Sharpshooter equipado com Lance Kylin Armor e Bow of Enigma — modelo 3D real do servidor, girável em 360°.",paths:["Sharpshooter","Raça Lance","5.531 HP"],accentHex:14661740,glowCss:"rgba(223, 184, 108, 0.2)",iconName:"target",stats:[{label:"Ataque",value:94},{label:"Velocidade",value:86},{label:"Precisão",value:92},{label:"Defesa",value:78}],liveCharName:"antvok"},{id:"lance",tab:"Lance",role:"Espadachim · Mobilidade & Duelo",name:"Lance",summary:"Navegador ágil que domina espadas duplas em combate corpo a corpo, armas de fogo ou tempestades navais.",paths:["Crusader","Sharpshooter","Voyager"],accentHex:4834772,glowCss:"rgba(73, 197, 212, 0.22)",iconName:"swords",stats:[{label:"Ataque",value:88},{label:"Velocidade",value:92},{label:"Precisão",value:85},{label:"Defesa",value:72}]},{id:"carsise",tab:"Carsise",role:"Vanguarda · Espada de Duas Mãos",name:"Carsise",summary:"Guerreiro de linha de frente feito para segurar chefes mundiais e romper formações inimigas com golpes pesados.",paths:["Champion","Tanque de Raid","PvP Naval"],accentHex:15046740,glowCss:"rgba(229, 152, 84, 0.22)",iconName:"shield",stats:[{label:"Ataque",value:86},{label:"Velocidade",value:58},{label:"Precisão",value:70},{label:"Defesa",value:98}]},{id:"phyllis",tab:"Phyllis",role:"Sentinela · Precisão & Suporte",name:"Phyllis",summary:"Especialista versátil em combate à distância, selos de controle e bênçãos decisivas para grupos e guildas.",paths:["Sharpshooter","Cleric","Seal Master","Voyager"],accentHex:5428896,glowCss:"rgba(82, 214, 160, 0.2)",iconName:"target",stats:[{label:"Ataque",value:82},{label:"Velocidade",value:94},{label:"Precisão",value:96},{label:"Defesa",value:68}]},{id:"ami",tab:"Ami",role:"Mística · Tempestades & Cura",name:"Ami",summary:"Canaliza relâmpagos marinhos em área e magias de sustentação essenciais em guerras navais e masmorras.",paths:["Voyager","Cleric","Seal Master"],accentHex:10980346,glowCss:"rgba(167, 139, 250, 0.22)",iconName:"sparkles",stats:[{label:"Ataque",value:84},{label:"Velocidade",value:78},{label:"Precisão",value:80},{label:"Defesa",value:74}]}],qt=[{id:"ascaron",tab:"Ascaron",name:"Ascaron",tags:["Porto Principal","Nv. 1–80"],meta:"Argent City · 2208, 2790 · Mercado, Guildas e Cais Central",img:"assets/maps/garner_minimap.webp",accentHex:4834772,pins:[{label:"Argent City",x:58,y:52},{label:"Thundoria",x:22,y:34}]},{id:"shaitan",tab:"Magical Ocean",name:"Magical Ocean",tags:["Deserto & Piratas","Rotas PvP"],meta:"Shaitan City · 901, 3557 · Ilhas Tropicais e Caça ao Tesouro",img:"assets/maps/magicsea_minimap.webp",accentHex:14661740,pins:[{label:"Shaitan City",x:28,y:48},{label:"Zephyr Isle",x:74,y:46}]},{id:"icicle",tab:"Deep Blue",name:"Deep Blue",tags:["Mares Gélidos","Chefes Mundiais"],meta:"Icicle Castle · 1315, 507 · Expedições de Alto Nível",img:"assets/maps/darkblue_minimap.webp",accentHex:8246268,pins:[{label:"Icicle Castle",x:33,y:24},{label:"Spring Town",x:76,y:42}]},{id:"arquipelago",tab:"Ilhas do Sul",name:"Ilhas do Sul",tags:["Exploração","Mar Aberto"],meta:"Porto Livre · 1024, 1024 · Navegação Livre & Combate Naval",img:"assets/maps/arquipelago_minimap.webp",accentHex:5428896,pins:[{label:"Porto Livre",x:50,y:46}]}],On={garner:"Argent City",magicsea:"Shaitan City",darkblue:"Icicle Castle",arquipelago:"Arquipélago",lonetower:"Lone Tower",darkswamp:"Dark Swamp"},wo="https://oceansssonly.github.io/arquipelago-dx9-web/";function de(a){return String(a??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function $o(a,e){const s=(a.tag||"AVISO").toUpperCase(),t=/EVENT|BOSS|INVAS|TORNEIO/i.test(s+" "+a.title);return{id:`live-${a.id??e}`,category:t?"eventos":"patches",tag:s,highlight:e===0||a.tagKind==="gold",title:a.title,date:a.dateLabel||"Ao vivo",summary:a.summary||"",bullets:a.highlights?.length?a.highlights:[a.summary||"Confira no portal de anúncios."]}}function xo(a){const e=document.createElement("div");let s=!1,t=null,n=null,r=[...Rn],i="todos";const c=new Ys(a.config.apiBaseUrl);let p=null;function b(_){const o=_.paths.map(W=>`<span class="vm-path-tag">${de(W)}</span>`).join(""),C=_.stats.map(W=>`
          <div class="vm-stat-row">
            <div class="vm-stat-top">
              <span>${de(W.label)}</span>
              <span class="vm-stat-val">${W.value}</span>
            </div>
            <div class="vm-stat-track">
              <div class="vm-stat-fill" style="transform: scaleX(${W.value/100})"></div>
            </div>
          </div>
        `).join("");return`
      <span class="vm-role-chip">${de(_.role)}</span>
      <h3 class="vm-class-name">${de(_.name)}</h3>
      <p class="vm-class-summary">${de(_.summary)}</p>
      <div class="vm-paths">${o}</div>
      <div class="vm-stats">${C}</div>
      <div class="vm-dossier-actions">
        <button type="button" class="vm-btn vm-btn-gold" data-home-play>
          ${u("play",14)} Jogar Agora
        </button>
        ${_.liveCharName?`<button type="button" class="vm-btn vm-btn-link" data-inspect-char="${de(_.liveCharName)}">Ver Ficha 3D Completa ${u("arrowRight",14)}</button>`:`<button type="button" class="vm-btn vm-btn-link" data-select-live>Ver Modelo 3D Ao Vivo ${u("arrowRight",14)}</button>`}
      </div>
    `}function w(){const _=(i==="todos"?r:r.filter(o=>o.category===i)).slice(0,3);return _.length===0?'<div style="padding:18px 14px;font-size:0.78rem;color:var(--text-dim)">Nenhum registro nesta categoria.</div>':_.map(o=>`
          <button type="button" class="vm-feed-item" data-news-id="${de(o.id)}">
            <span class="vm-feed-item-left">
              <span class="vm-feed-tag${o.highlight?" is-gold":""}">${de(o.tag)}</span>
              <span class="vm-feed-title">${de(o.title)}</span>
            </span>
            <span class="vm-feed-date">${de(o.date)}</span>
          </button>
        `).join("")}e.innerHTML=`
    <!-- SECTION 1 · CINEMATIC HERO + LAUNCHER HUB -->
    <section id="inicio" class="vm-hero">
      <div class="vm-hero-art-wrap" aria-hidden="true">
        <img
          class="vm-hero-art"
          data-ref="hero-art"
          src="assets/art/hero-keyart.webp"
          alt=""
          decoding="async"
          fetchpriority="high"
        />
        <div class="vm-hero-scrim"></div>
      </div>

      <div class="vm-container">
        <div class="vm-hero-grid">
          <div class="vm-hero-left">
            <span class="vm-genre-pill" data-hero-in>
              ${u("anchor",12)} ${a.user?`Bem-vindo, ${de(a.user.displayName)}`:"MMORPG Pirata 3D · Grátis no Navegador"}
            </span>

            <div class="vm-hero-brand" data-hero-in>
              <img
                class="vm-hero-emblem"
                src="assets/brand/valemar-emblem.webp"
                alt="Emblema Valemar"
                width="66"
                height="66"
              />
              <h1 class="vm-wordmark">VALEMAR</h1>
            </div>

            <p class="vm-hero-lead" data-hero-in>
              Explore arquipélagos vivos, comande seu galeão, enfrente chefes abissais e forje sua lenda em mar aberto.
            </p>

            <div class="vm-launch-bar" data-hero-in>
              <button type="button" class="vm-btn vm-btn-gold vm-btn-lg" data-home-play data-magnetic>
                ${u("play",15)} ${a.user?"Entrar no Jogo":"Jogar Agora"}
              </button>
              <a class="vm-btn vm-btn-glass vm-btn-lg" href="${a.user?"#tripulacao":"#jogo"}">
                ${a.user?"Meus Personagens":"Conhecer o Jogo"}
              </a>
            </div>

            <div class="vm-platforms" data-hero-in>
              <span class="vm-plat-item">${u("globe",14)} PC · Android · iOS</span>
              <span class="vm-plat-sep" aria-hidden="true"></span>
              <span class="vm-plat-item">${u("zap",14)} Sem download</span>
              <span class="vm-plat-sep" aria-hidden="true"></span>
              <span class="vm-plat-item">${u("users",14)} Cross-Play</span>
            </div>
          </div>

          <!-- HoYoPlay-Style Launcher News & Patch Card -->
          <div class="vm-launcher-feed" data-hero-in>
            <div class="vm-feed-head">
              <div class="vm-feed-tabs" data-ref="feed-tabs">
                <button type="button" class="vm-feed-tab is-active" data-feed-filter="todos">Novidades</button>
                <button type="button" class="vm-feed-tab" data-feed-filter="patches">Patches</button>
                <button type="button" class="vm-feed-tab" data-feed-filter="eventos">Eventos</button>
              </div>
              <button type="button" class="vm-feed-version" data-open-news-tab style="color:var(--gold)">Ver todos →</button>
            </div>
            <div class="vm-feed-list" data-ref="feed-list">
              ${w()}
            </div>
          </div>
        </div>
      </div>
    </section>

    ${a.user?`
      <!-- LOGGED-IN CREW LAUNCHER SECTION -->
      <section id="tripulacao" class="vm-section">
        <div class="vm-container">
          <div class="vm-section-head">
            <div>
              <span class="vm-eyebrow">Tripulação Sincronizada</span>
              <h2 class="vm-section-title">Seus Personagens</h2>
              <p class="vm-section-sub">Entre direto com um clique ou abra a ficha 3D compartilhável.</p>
            </div>
          </div>
          <div data-ref="crew-slot">
            <div class="vm-card" style="color:var(--text-muted);font-size:0.86rem">Sincronizando seus personagens...</div>
          </div>
        </div>
      </section>
    `:""}

    <!-- SECTION 2 · O JOGO (ILLUSTRATED PILLARS) -->
    <section id="jogo" class="vm-section">
      <div class="vm-container">
        <div class="vm-section-head" data-reveal>
          <div>
            <span class="vm-eyebrow">01 · O Jogo</span>
            <h2 class="vm-section-title">Um Oceano Vivo para Conquistar</h2>
            <p class="vm-section-sub">Combate naval, chefes em grupo e portos livres no mesmo servidor.</p>
          </div>
        </div>

        <div class="vm-pillars">
          ${qn.map(_=>`
              <button type="button" class="vm-pillar-card" data-pillar-id="${_.id}" data-reveal>
                <div class="vm-pillar-media">
                  <span class="vm-pillar-tag">${de(_.tag)}</span>
                  <img src="${_.img}" alt="${de(_.title)}" loading="lazy" />
                </div>
                <div class="vm-pillar-body">
                  <h3>${de(_.title)}</h3>
                  <p>${de(_.desc)}</p>
                </div>
              </button>
            `).join("")}
        </div>
      </div>
    </section>

    <!-- SECTION 3 · CLASSES & 3D HERO SHOWCASE -->
    <section id="classes" class="vm-section">
      <div class="vm-container">
        <div class="vm-section-head" data-reveal>
          <div>
            <span class="vm-eyebrow">02 · Tripulação</span>
            <h2 class="vm-section-title">Classes &amp; Herói 3D Ao Vivo</h2>
            <p class="vm-section-sub">Gire um personagem real do servidor ou explore as 4 raças jogáveis.</p>
          </div>

          <div class="vm-pills" data-ref="class-pills" role="tablist" aria-label="Classes">
            <span class="vm-pill-indicator" data-ref="class-indicator" aria-hidden="true"></span>
            ${ga.map((_,o)=>`
                <button
                  type="button"
                  role="tab"
                  aria-selected="${o===0?"true":"false"}"
                  class="vm-pill${o===0?" is-active":""}"
                  data-class-id="${_.id}"
                >${de(_.tab)}</button>
              `).join("")}
          </div>
        </div>

        <div class="vm-class-grid" data-reveal>
          <div class="vm-stage" data-ref="class-stage" style="--stage-glow:${ga[0].glowCss}">
            <span class="vm-stage-badge" data-ref="stage-badge">${u("sparkles",12)} Modelo 3D Real</span>
            <div class="vm-stage-host" data-ref="char3d-host"></div>
            <span class="vm-stage-hint" data-ref="stage-hint">Arraste · 360°</span>
          </div>

          <div class="vm-dossier" data-ref="class-dossier">
            ${b(ga[0])}
          </div>
        </div>
      </div>
    </section>

    <!-- SECTION 4 · ATLAS DOS MARES -->
    <section id="mares" class="vm-section">
      <div class="vm-container">
        <div class="vm-section-head" data-reveal>
          <div>
            <span class="vm-eyebrow">03 · Cartografia</span>
            <h2 class="vm-section-title">Explore os 4 Oceanos</h2>
            <p class="vm-section-sub">Mapas reais do mundo de Valemar com portos, rotas e chefes.</p>
          </div>

          <div class="vm-pills" data-ref="region-pills" role="tablist" aria-label="Oceanos">
            <span class="vm-pill-indicator" data-ref="region-indicator" aria-hidden="true"></span>
            ${qt.map((_,o)=>`
                <button
                  type="button"
                  role="tab"
                  aria-selected="${o===0?"true":"false"}"
                  class="vm-pill${o===0?" is-active":""}"
                  data-region-id="${_.id}"
                >${de(_.tab)}</button>
              `).join("")}
          </div>
        </div>

        <div class="vm-map-frame" data-reveal>
          <img
            class="vm-map-img"
            data-ref="map-img"
            src="${qt[0].img}"
            alt="${de(qt[0].name)}"
            loading="lazy"
          />
          <div class="vm-map-scrim" aria-hidden="true"></div>
          <div class="vm-map-pins" data-ref="map-pins"></div>
          <div class="vm-map-bar">
            <div>
              <div class="vm-map-tags" data-ref="map-tags">
                ${qt[0].tags.map(_=>`<span class="vm-map-tag">${de(_)}</span>`).join("")}
              </div>
              <div class="vm-map-title" data-ref="map-title">${de(qt[0].name)}</div>
              <div class="vm-map-meta" data-ref="map-meta">${de(qt[0].meta)}</div>
            </div>
            <button type="button" class="vm-btn vm-btn-gold vm-btn-sm" data-home-play>
              Zarpar Agora ${u("arrowRight",13)}
            </button>
          </div>
        </div>
      </div>
    </section>

    <!-- FINAL LAUNCHER CALLOUT -->
    <section class="vm-section" style="padding-top: 24px">
      <div class="vm-container">
        <div class="vm-cta-strip" data-reveal>
          <div class="vm-cta-left">
            <img src="assets/brand/valemar-emblem.webp" alt="" width="52" height="52" />
            <div>
              <h3>Pronto para levantar âncora?</h3>
              <p>Entre direto no navegador pelo PC ou celular — sem instalar nada.</p>
            </div>
          </div>
          <div class="vm-cta-actions">
            <button type="button" class="vm-btn vm-btn-gold" data-home-play>
              ${u("play",14)} Jogar Agora
            </button>
            <button type="button" class="vm-btn vm-btn-glass" data-open-store-tab>
              Loja Naval
            </button>
            <a class="vm-btn vm-btn-glass" href="${wo}" target="_blank" rel="noopener">
              Site Original
            </a>
          </div>
        </div>
      </div>
    </section>
  `;function S(_,o,C){const W=_.getBoundingClientRect(),pe=C.getBoundingClientRect(),d=pe.left-W.left+_.scrollLeft-4;o.style.width=`${pe.width}px`,o.style.transform=`translateX(${d}px)`}const y=e.querySelector('[data-ref="feed-tabs"]'),m=e.querySelector('[data-ref="feed-list"]');a.config.apiBaseUrl&&Kn(a.config.apiBaseUrl).then(_=>{if(s||!_.length)return;r=[..._.map($o),...Rn],m.innerHTML=w()}).catch(()=>{}),y.addEventListener("click",_=>{const o=_.target.closest("[data-feed-filter]");o?.dataset.feedFilter&&(i=o.dataset.feedFilter,y.querySelectorAll(".vm-feed-tab").forEach(C=>C.classList.toggle("is-active",C===o)),m.innerHTML=w())});const E=e.querySelector('[data-ref="crew-slot"]');if(a.user&&E){const _=o=>{s||!E||(o&&o.length>0?(E.innerHTML=`
          <div class="vm-crew-grid">
            ${o.map(C=>`
                <article class="vm-crew-card${C.online?" is-online":""}">
                  <div class="vm-crew-top">
                    <div class="vm-crew-avatar">
                      <img data-head-icon="${C.race.id}" alt="${de(C.name)}" />
                      <span class="vm-crew-lv">Nv.${C.level}</span>
                    </div>
                    <div class="vm-crew-id">
                      <div class="vm-crew-name-row">
                        <h3>${de(C.name)}</h3>
                        <span class="vm-dot" style="background:${C.online?"var(--green)":"var(--text-dim)"};box-shadow:${C.online?"0 0 8px rgba(74,222,128,0.8)":"none"}"></span>
                      </div>
                      <div class="vm-crew-sub">${de(C.job)} · ${u("mapPin",12)} ${de(On[C.map]||C.mapLabel||C.map)}</div>
                    </div>
                  </div>
                  <div class="vm-crew-bars">
                    <div class="vm-crew-bar-row">
                      <span>HP</span>
                      <div class="vm-crew-track"><div class="vm-crew-fill hp" style="width:${C.stats.hpPct}%"></div></div>
                      <strong>${ht(C.stats.hp)}/${ht(C.stats.maxHp)}</strong>
                    </div>
                    <div class="vm-crew-bar-row">
                      <span>SP</span>
                      <div class="vm-crew-track"><div class="vm-crew-fill sp" style="width:${C.stats.spPct}%"></div></div>
                      <strong>${ht(C.stats.sp)}/${ht(C.stats.maxSp)}</strong>
                    </div>
                  </div>
                  <div class="vm-crew-metrics">
                    <div><small>ATQ</small><strong>${C.stats.combat.minAtk}-${C.stats.combat.maxAtk}</strong></div>
                    <div><small>DEF</small><strong>${C.stats.combat.def}</strong></div>
                    <div><small>OURO</small><strong>${ht(C.gold)}</strong></div>
                  </div>
                  <div class="vm-crew-actions">
                    <button type="button" class="vm-btn vm-btn-gold vm-btn-sm" data-play-char="${de(C.name)}">
                      ${u("play",12)} Jogar
                    </button>
                    <button type="button" class="vm-btn vm-btn-glass vm-btn-sm" data-inspect-char="${de(C.name)}">
                      ${u("cube",13)} Ficha 3D
                    </button>
                    <button type="button" class="vm-btn vm-btn-glass vm-btn-sm vm-btn-icon" data-copy-char="${de(C.name)}" title="Copiar link compartilhável">
                      ${u("link",13)}
                    </button>
                  </div>
                </article>
              `).join("")}
          </div>
        `,E.querySelectorAll("img[data-head-icon]").forEach(C=>{const W=Math.max(1,Math.min(4,Number(C.dataset.headIcon)||1));Xa(a.config.apiBaseUrl,`texture/ui/HEAD/${W}.tga`).then(pe=>{pe&&!s&&(C.src=pe)})})):a.user?.characters&&a.user.characters.length>0?E.innerHTML=`
          <div class="vm-crew-grid">
            ${a.user.characters.map(C=>`
                <article class="vm-crew-card">
                  <div class="vm-crew-top">
                    <div class="vm-crew-id">
                      <div class="vm-crew-name-row"><h3>${de(C.name)}</h3></div>
                      <div class="vm-crew-sub">${de(C.job||"Aventureiro")} · Nv. ${C.level} · ${de(On[C.map]||C.map)}</div>
                    </div>
                  </div>
                  <div class="vm-crew-actions">
                    <button type="button" class="vm-btn vm-btn-gold vm-btn-sm" data-play-char="${de(C.name)}">${u("play",12)} Jogar</button>
                    <button type="button" class="vm-btn vm-btn-glass vm-btn-sm" data-inspect-char="${de(C.name)}">${u("cube",13)} Ficha 3D</button>
                  </div>
                </article>
              `).join("")}
          </div>
        `:E.innerHTML=`
          <div class="vm-card" style="display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap">
            <p style="font-size:0.9rem;color:var(--text-muted)">Nenhum personagem criado nesta conta ainda. Entre no jogo para criar seu primeiro pirata!</p>
            <button type="button" class="vm-btn vm-btn-gold vm-btn-sm" data-home-play>${u("play",12)} Criar Personagem</button>
          </div>
        `)};_(null),a.sessionToken&&a.config.apiBaseUrl&&c.listMyCharacters(a.sessionToken).then(o=>_(o.characters||[])).catch(()=>{})}const B=e.querySelector('[data-ref="class-pills"]'),U=e.querySelector('[data-ref="class-indicator"]'),T=e.querySelector('[data-ref="class-stage"]'),H=e.querySelector('[data-ref="stage-badge"]'),Y=e.querySelector('[data-ref="stage-hint"]'),v=e.querySelector('[data-ref="char3d-host"]'),V=e.querySelector('[data-ref="class-dossier"]');function A(_){H.innerHTML=`${u("shield",12)} Raça Jogável`,Y.textContent=_.paths[0]??"",v.innerHTML=`
      <div class="vm-archetype-view">
        <div class="vm-archetype-medallion">${u(_.iconName,44)}</div>
        <div style="font-family:var(--font-display);font-size:1.2rem;font-weight:700">${de(_.name)}</div>
        <button type="button" class="vm-btn vm-btn-glass vm-btn-sm" data-select-live>
          Ver antvok em 3D ao vivo
        </button>
      </div>
    `}async function I(_){if(t?.dispose(),t=null,!_.liveCharName){A(_);return}H.innerHTML=`${u("sparkles",12)} Modelo 3D Real · Ao Vivo`,Y.textContent="Arraste · 360°",v.innerHTML='<div class="vm-archetype-view" style="color:var(--text-dim);font-size:0.82rem">Carregando modelo 3D real...</div>';try{if(p||(p=(await c.getCharacter(_.liveCharName)).look.model3d),!s&&p&&p.parts.length>0){v.innerHTML="",t=Zn(v,a.config.apiBaseUrl,p,{onError:()=>A(_)});return}}catch{}s||A(_)}function O(_){const o=ga.find(C=>C.id===_)??ga[0];B.querySelectorAll("[data-class-id]").forEach(C=>{const W=C.dataset.classId===o.id;C.classList.toggle("is-active",W),C.setAttribute("aria-selected",W?"true":"false"),W&&S(B,U,C)}),T.style.setProperty("--stage-glow",o.glowCss),a.hero3d?.pulseAccent(o.accentHex),V.innerHTML=b(o),Ot.fromTo(V.querySelectorAll(".vm-stat-fill"),{scaleX:0},{scaleX:(C,W)=>Number(W.style.transform.replace(/[^0-9.]/g,"")||1),duration:.44,stagger:.04,ease:"power3.out",overwrite:"auto"}),I(o)}B.addEventListener("click",_=>{const o=_.target.closest("[data-class-id]");o?.dataset.classId&&O(o.dataset.classId)});const ne=e.querySelector('[data-ref="region-pills"]'),P=e.querySelector('[data-ref="region-indicator"]'),L=e.querySelector('[data-ref="map-img"]'),z=e.querySelector('[data-ref="map-pins"]'),be=e.querySelector('[data-ref="map-tags"]'),re=e.querySelector('[data-ref="map-title"]'),ee=e.querySelector('[data-ref="map-meta"]');function ce(_){z.innerHTML=_.pins.map(o=>`
          <div class="vm-pin" style="left:${o.x}%;top:${o.y}%">
            <span class="vm-pin-dot"></span>
            <span class="vm-pin-label">${de(o.label)}</span>
          </div>
        `).join("")}function J(_){const o=qt.find(C=>C.id===_)??qt[0];ne.querySelectorAll("[data-region-id]").forEach(C=>{const W=C.dataset.regionId===o.id;C.classList.toggle("is-active",W),C.setAttribute("aria-selected",W?"true":"false"),W&&S(ne,P,C)}),a.hero3d?.pulseAccent(o.accentHex),L.style.opacity="0.25",L.style.transform="scale(1.03)",window.setTimeout(()=>{s||(L.src=o.img,L.alt=o.name,be.innerHTML=o.tags.map(C=>`<span class="vm-map-tag">${de(C)}</span>`).join(""),re.textContent=o.name,ee.textContent=o.meta,ce(o),L.style.opacity="1",L.style.transform="scale(1)")},100)}ne.addEventListener("click",_=>{const o=_.target.closest("[data-region-id]");o?.dataset.regionId&&J(o.dataset.regionId)}),e.addEventListener("click",_=>{const o=_.target,C=o.closest("[data-play-char]");if(C?.dataset.playChar){a.onPlayClick(C.dataset.playChar);return}if(o.closest("[data-home-play]")){a.onPlayClick();return}const W=o.closest("[data-inspect-char]");if(W?.dataset.inspectChar){a.onInspectChar(W.dataset.inspectChar);return}const pe=o.closest("[data-copy-char]");if(pe?.dataset.copyChar){a.onCopyShareLink(pe.dataset.copyChar);return}if(o.closest("[data-select-live]")){O("antvok");return}if(o.closest("[data-open-news-tab]")){a.onOpenNewsTab();return}if(o.closest("[data-open-store-tab]")){a.onOpenStoreTab();return}const d=o.closest("[data-news-id]");if(d?.dataset.newsId){const l=r.find(k=>k.id===d.dataset.newsId);l&&a.onOpenNewsModal(l);return}const g=o.closest("[data-pillar-id]");if(g?.dataset.pillarId){const l=qn.find(k=>k.id===g.dataset.pillarId);l&&a.onOpenPillarModal(l)}});const oe=()=>{const _=B.querySelector(".vm-pill.is-active"),o=ne.querySelector(".vm-pill.is-active");_&&S(B,U,_),o&&S(ne,P,o)};return window.addEventListener("resize",oe),requestAnimationFrame(()=>{if(s)return;const _=B.querySelector('[data-class-id="antvok"]'),o=ne.querySelector('[data-region-id="ascaron"]');_&&S(B,U,_),o&&S(ne,P,o),ce(qt[0]),I(ga[0]);const C=window.matchMedia("(prefers-reduced-motion: reduce)").matches,W=window.matchMedia("(hover: hover) and (pointer: fine)").matches,pe=e.querySelector('[data-ref="hero-art"]');C||(n=Ot.context(()=>{if(Ot.from("[data-hero-in]",{y:18,opacity:0,duration:.65,stagger:.08,ease:"power3.out",clearProps:"transform"}),pe&&Ot.to(pe,{yPercent:10,ease:"none",scrollTrigger:{trigger:"#inicio",start:"top top",end:"bottom top",scrub:!0}}),Ot.utils.toArray("[data-reveal]").forEach(d=>{Ot.from(d,{y:20,opacity:0,duration:.62,ease:"power3.out",clearProps:"transform",scrollTrigger:{trigger:d,start:"top 88%",once:!0}})}),W){const d=e.querySelector("[data-magnetic]");if(d){const g=Ot.quickTo(d,"x",{duration:.32,ease:"power3.out"}),l=Ot.quickTo(d,"y",{duration:.32,ease:"power3.out"});d.addEventListener("pointermove",k=>{const R=d.getBoundingClientRect();g(((k.clientX-R.left)/R.width-.5)*8),l(((k.clientY-R.top)/R.height-.5)*6)}),d.addEventListener("pointerleave",()=>{g(0),l(0)})}}},e))}),{element:e,dispose(){s=!0,window.removeEventListener("resize",oe),t?.dispose(),t=null,n?.revert(),n=null}}}function xe(a){return String(a??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}const So=[{id:1,tag:"PATCH v18",tagKind:"gold",dateLabel:"11 Dez · 2026",title:"Novo HUD moderno, mapa completo das 24 regiões e configurações unificadas",summary:"Renovamos toda a experiência dentro do cliente WebGL 2: barra de vida moderna, minimapa com zoom completo das 24 ilhas e menu de configurações reorganizado em 4 abas.",highlights:["Nova barra moderna de HP, SP e EXP integrada ao tema do jogo","Mapa grande completo em todas as 24 regiões sem recorte ao tirar zoom","Entrada direta no jogo sem telas intermediárias de região ou troca"]},{id:2,tag:"CROSS-PLAY",tagKind:"teal",dateLabel:"Servidor Unificado",title:"Mesmo mundo entre PC e Celular em tempo real",summary:"Todos os jogadores compartilham exatamente o mesmo servidor oficial. Personagens, níveis, equipamentos, guildas, chat e combates são sincronizados instantaneamente.",highlights:["Jogue direto do navegador sem instalar nada no PC, Android ou iOS","Editor livre de HUD no celular e no desktop (posição, escala e rotação)","Ficha 3D compartilhável com link público para mostrar sua build"]},{id:3,tag:"EVENTO",tagKind:"gold",dateLabel:"Semanal · Ascaron",title:"Invasão do Dragão Abissal nas águas de Ascaron",summary:"Reúna sua tripulação no cais de Argent City e navegue até as ruínas submersas para enfrentar o chefe mundial e disputar gemas raras e equipamentos de forja.",highlights:["Drops exclusivos de forja, gemas e baús de tesouro em grupo","Bônus de experiência em mar aberto durante o fim de semana"]}];function Ao(a,e){const s=document.createElement("section");s.className="vm-page";let t=!1,n=[...So],r="todos";s.innerHTML=`
    <div class="vm-container">
      <div class="vm-page-banner">
        <img class="vm-page-banner-bg" src="assets/art/pillar-naval.webp" alt="" />
        <div class="vm-page-banner-inner">
          <div>
            <span class="vm-eyebrow">Diário de Bordo</span>
            <h1>Anúncios &amp; Notas de Patch</h1>
            <p>Atualizações do servidor, eventos navais e novidades do cliente 3D em tempo real.</p>
          </div>
          <div class="vm-pills" data-ref="news-pills">
            <button type="button" class="vm-pill is-active" data-nf="todos">Todos</button>
            <button type="button" class="vm-pill" data-nf="atualizacoes">Atualizações</button>
            <button type="button" class="vm-pill" data-nf="eventos">Eventos</button>
          </div>
        </div>
      </div>

      <div class="vm-news-grid" data-ref="news-grid"></div>
    </div>
  `;const i=s.querySelector('[data-ref="news-grid"]'),c=s.querySelector('[data-ref="news-pills"]');function p(){const b=n.filter(w=>{if(r==="todos")return!0;const S=`${w.tag||""} ${w.title||""}`.toUpperCase(),y=/EVENT|BOSS|INVAS|TORNEIO/.test(S);return r==="eventos"?y:!y});if(b.length===0){i.innerHTML='<div class="vm-card" style="grid-column:1/-1;color:var(--text-muted)">Nenhum anúncio publicado nesta categoria ainda.</div>';return}i.innerHTML=b.map((w,S)=>`
          <article class="vm-news-card">
            <div class="vm-news-meta">
              <span class="vm-tag-pill${w.tagKind==="teal"?" is-teal":""}">${xe(w.tag||"AVISO")}</span>
              <span style="font-size:0.78rem;color:var(--text-dim)">${xe(w.dateLabel||"")}</span>
            </div>
            <h3>${xe(w.title)}</h3>
            <p>${xe(w.summary)}</p>
            ${w.highlights?.length?`<ul class="vm-patch-list" style="margin-bottom:4px">${w.highlights.map(y=>`<li>${xe(y)}</li>`).join("")}</ul>`:""}
            ${S===0?`<div style="padding-top:4px"><button type="button" class="vm-btn vm-btn-gold vm-btn-sm" data-news-play>${u("play",12)} Entrar no Jogo</button></div>`:""}
          </article>
        `).join("")}return c.addEventListener("click",b=>{const w=b.target.closest("[data-nf]");w?.dataset.nf&&(r=w.dataset.nf,c.querySelectorAll(".vm-pill").forEach(S=>S.classList.toggle("is-active",S===w)),p())}),s.addEventListener("click",b=>{b.target.closest("[data-news-play]")&&e()}),p(),a&&Kn(a).then(b=>{!t&&b.length>0&&(n=b,p())}).catch(()=>{}),{element:s,dispose(){t=!0}}}const Hn=[{name:"Velas do Corsário Dourado",catId:"navio",category:"Visual de Navio",description:"Conjunto de velas bordadas com o brasão dourado de Valemar para qualquer embarcação.",iconName:"ship",accent:"#dfb86c"},{name:"Casco Ébano Real",catId:"navio",category:"Visual de Navio",description:"Madeira abissal escurecida com detalhes turquesa fosforescentes sob o luar do mar.",iconName:"anchor",accent:"#49c5d4"},{name:"Traje do Almirante",catId:"traje",category:"Aparência",description:"Casaco náutico cerimonial e tricórnio clássico — 100% cosmético, sem atributos extras.",iconName:"compass",accent:"#60a5fa"},{name:"Bandeira Pioneiro Beta",catId:"emblema",category:"Emblema",description:"Flâmula comemorativa exclusiva para capitães presentes na temporada inaugural.",iconName:"flag",accent:"#f59e0b"}];function ko(){const a=document.createElement("section");a.className="vm-page";let e="todos";a.innerHTML=`
    <div class="vm-container">
      <div class="vm-page-banner">
        <img class="vm-page-banner-bg" src="assets/art/pillar-harbor.webp" alt="" />
        <div class="vm-page-banner-inner">
          <div>
            <span class="vm-eyebrow">Temporada 1 · 100% Cosmético</span>
            <h1>Loja Naval</h1>
            <p>Personalize seu galeão e sua tripulação com velas, cascos e trajes exclusivos — nenhuma vantagem competitiva.</p>
          </div>
          <div class="vm-pills" data-ref="store-pills">
            <button type="button" class="vm-pill is-active" data-sc="todos">Todos</button>
            <button type="button" class="vm-pill" data-sc="navio">Navios</button>
            <button type="button" class="vm-pill" data-sc="traje">Trajes</button>
            <button type="button" class="vm-pill" data-sc="emblema">Emblemas</button>
          </div>
        </div>
      </div>

      <div class="vm-store-grid" data-ref="store-grid"></div>
    </div>
  `;const s=a.querySelector('[data-ref="store-grid"]'),t=a.querySelector('[data-ref="store-pills"]');function n(){const r=e==="todos"?Hn:Hn.filter(i=>i.catId===e);s.innerHTML=r.map(i=>`
          <article class="vm-store-card">
            <div class="vm-store-icon" style="--item-accent:${i.accent}">${u(i.iconName,26)}</div>
            <span class="vm-store-cat">${xe(i.category)}</span>
            <h3>${xe(i.name)}</h3>
            <p>${xe(i.description)}</p>
            <button type="button" class="vm-btn vm-btn-glass vm-btn-sm" disabled style="opacity:0.65;cursor:default">
              Disponível na Temporada 1
            </button>
          </article>
        `).join("")}return t.addEventListener("click",r=>{const i=r.target.closest("[data-sc]");i?.dataset.sc&&(e=i.dataset.sc,t.querySelectorAll(".vm-pill").forEach(c=>c.classList.toggle("is-active",c===i)),n())}),n(),{element:a,dispose:()=>{}}}function Co(a){const e=document.createElement("section");e.className="vm-page";let s=!1;if(!a.user){e.innerHTML=`
      <div class="vm-container">
        <div class="vm-auth-shell">
          <div class="vm-auth-card">
            <span class="vm-eyebrow">Acesso Unificado</span>
            <h2>Entrar em Valemar</h2>
            <p style="font-size:0.88rem;color:var(--text-muted)">
              Conecte com Google ou Discord para acessar sua conta de jogo, gerenciar seus personagens 3D e entrar direto sem senha.
            </p>

            <div class="vm-auth-error${a.authError?"":" hidden"}" data-ref="auth-err">${xe(a.authError||"")}</div>

            <div class="vm-google-slot" data-ref="google-slot">
              <span style="font-size:0.8rem;color:var(--text-dim)">Carregando Google Sign-In...</span>
            </div>

            <button type="button" class="vm-btn vm-btn-discord" data-act="discord" style="width:100%">
              ${u("users",16)} Continuar com Discord
            </button>

            <div style="font-size:0.75rem;color:var(--text-dim);text-align:center">
              Sua sessão é compartilhada automaticamente com o cliente 3D.
            </div>
          </div>

          <div class="vm-card" style="display:flex;flex-direction:column;justify-content:space-between;gap:20px">
            <div>
              <span class="vm-eyebrow">Estado do Reino</span>
              <h3 style="font-family:var(--font-display);font-size:1.3rem;margin-bottom:10px">Reino Principal</h3>
              <div class="vm-realm-pill" style="margin-bottom:16px">
                <span class="vm-dot" style="background:${a.status.online?"var(--green)":"#ef4444"}"></span>
                <span>${xe(a.status.detail)}${a.status.latencyMs!==null?` · ${a.status.latencyMs}ms`:""}</span>
              </div>
              <dl class="vm-dl">
                <div>
                  <dt>Plataformas</dt>
                  <dd>PC · Android · iOS</dd>
                </div>
                <div>
                  <dt>Progresso</dt>
                  <dd>Cross-Play Real</dd>
                </div>
              </dl>
            </div>
            <button type="button" class="vm-btn vm-btn-glass vm-btn-sm" data-inspect-antvok>
              ${u("cube",14)} Ver Exemplo de Ficha 3D (antvok)
            </button>
          </div>
        </div>
      </div>
    `;const w=e.querySelector('[data-ref="auth-err"]'),S=e.querySelector('[data-ref="google-slot"]'),y=m=>{w.textContent=m,w.classList.remove("hidden")};return a.auth.mountGoogleButton(S,m=>{s||a.onAuthenticated(m)},m=>{s||y(m)}).then(m=>{!m&&!s&&(S.innerHTML='<button type="button" class="vm-btn vm-btn-glass" style="width:100%" data-act="google-retry">Entrar com Google</button>',S.querySelector('[data-act="google-retry"]')?.addEventListener("click",()=>{a.auth.triggerGooglePrompt()}))}),e.querySelector('[data-act="discord"]')?.addEventListener("click",()=>a.auth.startDiscordLogin()),e.querySelector("[data-inspect-antvok]")?.addEventListener("click",()=>a.onInspectChar("antvok")),{element:e,dispose(){s=!0}}}const t=a.user,n=t.provider==="discord"?"Discord":"Google",r=(t.displayName||"V").slice(0,2).toUpperCase(),i=new Ys(a.config.apiBaseUrl);e.innerHTML=`
    <div class="vm-container">
      <div class="vm-page-banner">
        <img class="vm-page-banner-bg" src="assets/art/pillar-boss.webp" alt="" />
        <div class="vm-page-banner-inner">
          <div>
            <span class="vm-eyebrow">Perfil do Capitão</span>
            <h1>Minha Conta</h1>
            <p>Gerencie sua sessão vinculada, acompanhe o servidor e inspecione seus personagens em 3D.</p>
          </div>
          <div style="display:flex;gap:10px;flex-wrap:wrap">
            <button type="button" class="vm-btn vm-btn-gold vm-btn-sm" data-act="play">${u("play",13)} Jogar Agora</button>
            ${t.isAdmin&&a.onOpenAdmin?`<button type="button" class="vm-btn vm-btn-glass vm-btn-sm" data-act="admin">${u("shieldCheck",14)} Painel Admin</button>`:""}
            <button type="button" class="vm-btn vm-btn-danger vm-btn-sm" data-act="logout">Sair</button>
          </div>
        </div>
      </div>

      <div class="vm-account-grid">
        <article class="vm-card">
          <div style="display:flex;align-items:center;gap:16px">
            ${t.avatarUrl?`<img src="${xe(t.avatarUrl)}" alt="${xe(t.displayName)}" referrerpolicy="no-referrer" style="width:62px;height:62px;border-radius:14px;object-fit:cover;box-shadow:inset 0 0 0 1px var(--hairline-gold)" />`:`<div style="width:62px;height:62px;border-radius:14px;display:grid;place-items:center;background:rgba(223,184,108,0.16);color:var(--gold-bright);font-family:var(--font-display);font-weight:700;font-size:1.3rem">${xe(r)}</div>`}
            <div>
              <h3 style="font-family:var(--font-display);font-size:1.3rem">${xe(t.displayName)}</h3>
              <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:6px">
                <span class="vm-tag-pill is-teal">Via ${n}</span>
                ${t.isAdmin?`<span class="vm-tag-pill">${u("crown",11)} ADMIN · GM ${t.gmLevel}</span>`:""}
              </div>
            </div>
          </div>

          <dl class="vm-dl">
            <div>
              <dt>Conta de Jogo</dt>
              <dd>${xe(t.gameAccount)}</dd>
            </div>
            <div>
              <dt>Personagens</dt>
              <dd data-ref="char-count">${t.characters?.length??0}</dd>
            </div>
            ${t.email?`<div><dt>E-mail</dt><dd>${xe(t.email)}</dd></div>`:""}
          </dl>
        </article>

        <article class="vm-card">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:12px">
            <h3 style="font-family:var(--font-display);font-size:1.2rem">Status do Servidor</h3>
            <button type="button" class="vm-btn vm-btn-glass vm-btn-sm" data-act="refresh">${u("refresh",13)} Atualizar</button>
          </div>
          <div class="vm-realm-pill">
            <span class="vm-dot" style="background:${a.status.online?"var(--green)":"#ef4444"}"></span>
            <span>${xe(a.status.detail)}${a.status.latencyMs!==null?` · ${a.status.latencyMs}ms`:""}</span>
          </div>
          <dl class="vm-dl">
            <div>
              <dt>Reino</dt>
              <dd>Valemar · Principal</dd>
            </div>
            <div>
              <dt>Latência</dt>
              <dd>${a.status.latencyMs!==null?`${a.status.latencyMs} ms`:"--"}</dd>
            </div>
          </dl>
        </article>
      </div>

      <div class="vm-section-head" style="margin-bottom:20px">
        <div>
          <span class="vm-eyebrow">Preview 3D Compartilhável</span>
          <h2 class="vm-section-title">Meus Personagens</h2>
        </div>
      </div>

      <div data-ref="my-chars-slot">
        <div class="vm-card" style="color:var(--text-muted);font-size:0.88rem">Carregando seus personagens...</div>
      </div>
    </div>
  `;const c=e.querySelector('[data-ref="my-chars-slot"]'),p=e.querySelector('[data-ref="char-count"]');function b(w,S){if(!s){if(S){c.innerHTML=`<div class="vm-card" style="color:var(--text-muted)">Não foi possível carregar seus personagens: ${xe(S)}</div>`;return}if(p.textContent=String(w.length),w.length===0){c.innerHTML=`
        <div class="vm-card" style="display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap">
          <p style="color:var(--text-muted);font-size:0.9rem">Você ainda não possui personagens criados nesta conta.</p>
          <button type="button" class="vm-btn vm-btn-gold vm-btn-sm" data-act="play">${u("play",12)} Entrar para Criar</button>
        </div>
      `;return}c.innerHTML=`
      <div class="vm-crew-grid">
        ${w.map(y=>`
            <article class="vm-crew-card${y.online?" is-online":""}">
              <div class="vm-crew-top">
                <div class="vm-crew-avatar">
                  <img data-head-icon="${y.race.id}" alt="${xe(y.name)}" />
                  <span class="vm-crew-lv">Nv.${y.level}</span>
                </div>
                <div class="vm-crew-id">
                  <div class="vm-crew-name-row">
                    <h3>${xe(y.name)}</h3>
                    <span class="vm-tag-pill${y.online?" is-teal":""}" style="font-size:0.6rem;padding:2px 7px">${y.online?"Online":"Offline"}</span>
                  </div>
                  <div class="vm-crew-sub">${xe(y.job)} · ${xe(y.race.name)} · ${u("mapPin",11)} ${xe(y.mapLabel)}</div>
                </div>
              </div>

              <div class="vm-crew-bars">
                <div class="vm-crew-bar-row">
                  <span>HP</span>
                  <div class="vm-crew-track"><div class="vm-crew-fill hp" style="width:${y.stats.hpPct}%"></div></div>
                  <strong>${ht(y.stats.hp)}/${ht(y.stats.maxHp)}</strong>
                </div>
                <div class="vm-crew-bar-row">
                  <span>SP</span>
                  <div class="vm-crew-track"><div class="vm-crew-fill sp" style="width:${y.stats.spPct}%"></div></div>
                  <strong>${ht(y.stats.sp)}/${ht(y.stats.maxSp)}</strong>
                </div>
              </div>

              <div class="vm-crew-metrics">
                <div><small>ATQ</small><strong>${y.stats.combat.minAtk}-${y.stats.combat.maxAtk}</strong></div>
                <div><small>EQUIP</small><strong>${y.equippedCount}/14</strong></div>
                <div><small>OURO</small><strong>${ht(y.gold)}</strong></div>
              </div>

              <div style="font-size:0.72rem;color:var(--text-dim)">Atualizado: ${Os(y.lastSeen)}</div>

              <div class="vm-crew-actions">
                <button type="button" class="vm-btn vm-btn-gold vm-btn-sm" data-play-char="${xe(y.name)}">${u("play",12)} Jogar</button>
                <button type="button" class="vm-btn vm-btn-glass vm-btn-sm" data-open-char="${xe(y.name)}">${u("cube",13)} Ficha 3D</button>
                <button type="button" class="vm-btn vm-btn-glass vm-btn-sm vm-btn-icon" data-copy-char="${xe(y.name)}" title="Copiar link">${u("link",13)}</button>
              </div>
            </article>
          `).join("")}
      </div>
    `,c.querySelectorAll("img[data-head-icon]").forEach(y=>{const m=Math.max(1,Math.min(4,Number(y.dataset.headIcon)||1));Xa(a.config.apiBaseUrl,`texture/ui/HEAD/${m}.tga`).then(E=>{E&&!s&&(y.src=E)})})}}return e.addEventListener("click",w=>{const S=w.target,y=S.closest("[data-play-char]");if(y?.dataset.playChar){a.onLaunchGame(y.dataset.playChar);return}const m=S.closest("[data-open-char]");if(m?.dataset.openChar){a.onInspectChar(m.dataset.openChar);return}const E=S.closest("[data-copy-char]");if(E?.dataset.copyChar){a.onCopyShareLink(E.dataset.copyChar);return}const B=S.closest("[data-act]")?.dataset.act;B==="play"?a.onLaunchGame():B==="admin"?a.onOpenAdmin?.():B==="logout"?a.onLogout():B==="refresh"&&a.onRefreshStatus()}),a.auth.sessionToken&&a.config.apiBaseUrl?i.listMyCharacters(a.auth.sessionToken).then(w=>b(w.characters||[])).catch(w=>b([],w.message)):b([]),{element:e,dispose(){s=!0}}}const Mo={"":"overview",jogadores:"players",players:"players",debug:"debug",logs:"logs",servidor:"server",anuncios:"announcements"},Eo={overview:"",players:"jogadores",debug:"debug",logs:"logs",server:"servidor",announcements:"anuncios"};function Bn(){const a=new URLSearchParams(window.location.search),e=a.get("char");if(e)return{tab:"personagem",charName:e,adminSub:"overview"};const s=window.location.hash.replace(/^#\/?/,"").trim();if(s&&!s.includes("access_token=")){const n=s.split("/").filter(Boolean),r=(n[0]||"").toLowerCase();if(r==="personagem"||r==="personagens"){const i=n[1]?decodeURIComponent(n[1]):null;return i?{tab:"personagem",charName:i,adminSub:"overview"}:{tab:"conta",charName:null,adminSub:"overview"}}if(r==="anuncios"||r==="news")return{tab:"anuncios",adminSub:"overview"};if(r==="loja"||r==="store")return{tab:"loja",adminSub:"overview"};if(r==="conta"||r==="account"){const i=(n[1]||"").toLowerCase();return(i==="personagem"||i==="personagens")&&n[2]?{tab:"personagem",charName:decodeURIComponent(n[2]),adminSub:"overview"}:{tab:"conta",adminSub:"overview"}}if(r==="admin")return{tab:"admin",adminSub:Mo[(n[1]||"").toLowerCase()]||"overview"};if(["inicio","jogo","classes","mares","tripulacao"].includes(r))return{tab:"inicio",adminSub:"overview"}}const t=(a.get("tab")||"").toLowerCase();return t==="anuncios"?{tab:"anuncios",adminSub:"overview"}:t==="loja"?{tab:"loja",adminSub:"overview"}:t==="conta"?{tab:"conta",adminSub:"overview"}:t==="admin"?{tab:"admin",adminSub:"overview"}:{tab:"inicio",adminSub:"overview"}}function Un(a,e="overview",s){if(a==="inicio")return"#inicio";if(a==="personagem"&&s)return`#personagem/${encodeURIComponent(s)}`;if(a==="admin"){const t=Eo[e];return t?`#admin/${t}`:"#admin"}return`#${a}`}async function _o(a){const e=await qr(),s=new Kr(e),t=new Zr(e.apiBaseUrl,()=>s.sessionToken),n=document.getElementById("hero-3d-canvas");let r=null;if(n)try{r=Qr(n)}catch{r=null}let i=null,c,p={online:!1,configured:!!e.apiBaseUrl,latencyMs:null,detail:"Verificando servidor..."},b=Bn(),w=null,S=0;a.innerHTML=`
    <div class="vm-shell">
      <!-- Top Bar -->
      <header class="vm-header" data-ref="header">
        <div class="vm-header-inner">
          <a class="vm-brand" href="#inicio" data-nav="inicio" aria-label="VALEMAR">
            <img src="assets/brand/valemar-mark.webp" alt="" width="28" height="28" />
            <span>VALEMAR</span>
          </a>

          <nav class="vm-nav" aria-label="Navegação principal">
            <a href="#inicio" data-nav="inicio">Início</a>
            <a href="#anuncios" data-nav="anuncios">Anúncios</a>
            <a href="#loja" data-nav="loja">Loja</a>
            <a href="#conta" data-nav="conta">Conta</a>
            <a href="#admin" data-nav="admin" data-admin-only class="hidden">Admin</a>
          </nav>

          <div class="vm-header-right">
            <span class="vm-realm-pill">
              <span class="vm-dot" data-ref="realm-dot" aria-hidden="true"></span>
              <span data-ref="realm-ping">Online</span>
            </span>
            <button type="button" class="vm-btn vm-btn-glass vm-btn-sm" data-act="open-auth" data-ref="header-auth-btn">
              Entrar
            </button>
            <button type="button" class="vm-btn vm-btn-gold vm-btn-sm vm-header-play" data-act="play-now">
              ${u("play",12)} Jogar
            </button>
          </div>
        </div>
      </header>

      <!-- Desktop Left Launcher Rail (HoYoPlay / Riot Client Pattern) -->
      <aside class="vm-rail" aria-label="Atalhos rápidos">
        <a class="vm-rail-btn" href="#inicio" data-nav="inicio" aria-label="Início">
          ${u("compass",17)}<span class="vm-rail-tip">Início</span>
        </a>
        <a class="vm-rail-btn" href="#anuncios" data-nav="anuncios" aria-label="Anúncios">
          ${u("newspaper",17)}<span class="vm-rail-tip">Anúncios</span>
        </a>
        <a class="vm-rail-btn" href="#loja" data-nav="loja" aria-label="Loja">
          ${u("coins",17)}<span class="vm-rail-tip">Loja</span>
        </a>
        <a class="vm-rail-btn" href="#conta" data-nav="conta" aria-label="Conta">
          ${u("user",17)}<span class="vm-rail-tip">Conta</span>
        </a>
        <a class="vm-rail-btn hidden" href="#admin" data-nav="admin" data-admin-only aria-label="Admin">
          ${u("shieldCheck",17)}<span class="vm-rail-tip">Admin</span>
        </a>
        <button type="button" class="vm-rail-btn is-play" data-act="play-now" aria-label="Jogar Agora">
          ${u("play",16)}<span class="vm-rail-tip">Jogar Agora</span>
        </button>
      </aside>

      <!-- Dynamic Active View Slot -->
      <main data-ref="view-slot"></main>

      <!-- Persistent Minimal Footer -->
      <footer class="vm-footer" data-ref="footer">
        <div class="vm-footer-inner">
          <span class="vm-footer-brand">
            <img src="assets/brand/valemar-mark.webp" alt="" width="20" height="20" />
            VALEMAR
          </span>
          <span>MMORPG Pirata 3D · PC &amp; Mobile</span>
        </div>
      </footer>

      <!-- Native Mobile Floating Launcher Dock -->
      <nav class="vm-mobile-dock" aria-label="Navegação rápida">
        <a class="vm-dock-item" href="#inicio" data-nav="inicio">${u("compass",15)}<span>Início</span></a>
        <a class="vm-dock-item" href="#anuncios" data-nav="anuncios">${u("newspaper",15)}<span>Avisos</span></a>
        <a class="vm-dock-item" href="#loja" data-nav="loja">${u("coins",15)}<span>Loja</span></a>
        <a class="vm-dock-item" href="#conta" data-nav="conta">${u("user",15)}<span>Conta</span></a>
        <a class="vm-dock-item hidden" href="#admin" data-nav="admin" data-admin-only>${u("shieldCheck",15)}</a>
        <button type="button" class="vm-dock-item is-primary" data-act="play-now">
          ${u("play",14)}<span>Jogar</span>
        </button>
      </nav>
    </div>

    <!-- Real Auth / Launch Modal -->
    <div class="vm-modal-backdrop" data-ref="auth-modal" role="dialog" aria-modal="true" aria-label="Entrar em Valemar">
      <div class="vm-modal">
        <div class="vm-modal-top">
          <span class="vm-modal-brand">
            <img src="assets/brand/valemar-mark.webp" alt="" width="24" height="24" />
            VALEMAR
          </span>
          <button type="button" class="vm-modal-close" data-act="close-modals" aria-label="Fechar">
            ${u("x",15)}
          </button>
        </div>
        <p class="vm-modal-sub">Conecte sua conta para entrar direto no Reino Principal.</p>
        <div class="vm-auth-error hidden" data-ref="modal-auth-err" style="margin-bottom:14px"></div>
        <div class="vm-modal-stack">
          <div class="vm-google-slot" data-ref="modal-google-slot">
            <span style="font-size:0.78rem;color:var(--text-dim)">Carregando Google Sign-In...</span>
          </div>
          <button type="button" class="vm-btn vm-btn-discord" data-act="modal-discord">
            ${u("users",15)} Continuar com Discord
          </button>
          <button type="button" class="vm-btn vm-btn-glass" data-act="launch-direct-play">
            ${u("play",14)} Abrir Cliente WebGL 2 Direto
          </button>
        </div>
      </div>
    </div>

    <!-- Patch Notes / Artwork Detail Modal -->
    <div class="vm-modal-backdrop" data-ref="detail-modal" role="dialog" aria-modal="true" aria-label="Detalhes">
      <div class="vm-modal" data-ref="detail-card">
        <div class="vm-modal-top">
          <span class="vm-modal-brand" data-ref="detail-title">Atualização</span>
          <button type="button" class="vm-modal-close" data-act="close-modals" aria-label="Fechar">
            ${u("x",15)}
          </button>
        </div>
        <div data-ref="detail-body"></div>
      </div>
    </div>

    <div class="vm-toast" data-ref="toast"></div>
  `;const y=a.querySelector('[data-ref="header"]'),m=a.querySelector('[data-ref="view-slot"]'),E=a.querySelector('[data-ref="footer"]'),B=a.querySelector('[data-ref="realm-ping"]'),U=a.querySelector('[data-ref="realm-dot"]'),T=a.querySelector('[data-ref="header-auth-btn"]'),H=a.querySelector('[data-ref="auth-modal"]'),Y=a.querySelector('[data-ref="modal-google-slot"]'),v=a.querySelector('[data-ref="modal-auth-err"]'),V=a.querySelector('[data-ref="detail-modal"]'),A=a.querySelector('[data-ref="detail-card"]'),I=a.querySelector('[data-ref="detail-title"]'),O=a.querySelector('[data-ref="detail-body"]'),ne=a.querySelector('[data-ref="toast"]');function P(x){ne.textContent=x,ne.classList.add("is-visible"),S&&window.clearTimeout(S),S=window.setTimeout(()=>ne.classList.remove("is-visible"),2800)}function L(x){return`${`${window.location.origin}${window.location.pathname}`}#personagem/${encodeURIComponent(x)}`}async function z(x){const N=L(x);try{await navigator.clipboard.writeText(N),P(`Link de ${x} copiado!`)}catch{window.prompt("Copie o link compartilhável:",N)}}function be(x){const N=new URLSearchParams;N.set("autostart","1");const M=new URLSearchParams(window.location.search).get("api");M&&N.set("gateway",M),x&&N.set("char",x);const h=N.toString();return window.location.pathname.includes("/arquipelago-dx9-web")?`${window.location.origin}/arquipelago-dx9-web/play/?${h}`:`https://oceansssonly.github.io/arquipelago-dx9-web/play/?${h}`}function re(x){if(!i){J();return}window.location.assign(be(x))}function ee(){H.classList.remove("is-open"),V.classList.remove("is-open")}let ce=!1;function J(){ee(),v.classList.add("hidden"),H.classList.add("is-open"),ce||(ce=!0,s.mountGoogleButton(Y,x=>{ee(),pe(x)},x=>{v.textContent=x,v.classList.remove("hidden")}).then(x=>{x||(ce=!1,Y.innerHTML='<button type="button" class="vm-btn vm-btn-gold" style="width:100%" data-act="retry-google">Entrar com Google</button>')}))}function oe(x){ee(),A.classList.remove("is-wide"),I.textContent=`${x.tag} · ${x.date}`,O.innerHTML=`
      <h3 style="font-family:var(--font-display);font-size:1.15rem;margin-bottom:8px">${x.title}</h3>
      <p class="vm-modal-sub">${x.summary}</p>
      <ul class="vm-patch-list">${x.bullets.map(N=>`<li>${N}</li>`).join("")}</ul>
      <button type="button" class="vm-btn vm-btn-gold" data-act="play-now" style="width:100%">
        ${u("play",14)} Jogar Agora
      </button>
    `,V.classList.add("is-open")}function _(x){ee(),A.classList.add("is-wide"),I.textContent=x.title,O.innerHTML=`
      <img class="vm-lightbox-img" src="${x.img}" alt="${x.title}" />
      <p class="vm-modal-sub" style="margin-bottom:16px">${x.desc}</p>
      <button type="button" class="vm-btn vm-btn-gold" data-act="play-now">
        ${u("play",14)} Jogar Agora
      </button>
    `,V.classList.add("is-open")}function o(){const x=!!i?.isAdmin;a.querySelectorAll("[data-admin-only]").forEach(M=>{M.classList.toggle("hidden",!x)}),T.classList.toggle("hidden",!!i);const N=b.tab==="personagem"?"conta":b.tab;a.querySelectorAll("[data-nav]").forEach(M=>{M.classList.toggle("is-active",M.dataset.nav===N)}),U.style.background=p.online?"var(--green)":"#ef4444",U.style.boxShadow=p.online?"0 0 10px rgba(74, 222, 128, 0.8)":"none",B.textContent=p.online?`Online${p.latencyMs!==null?` · ${p.latencyMs}ms`:""}`:"Offline"}function C(x,N="overview",M=null,h=!0){if(x==="admin"&&!i?.isAdmin&&(x="inicio",N="overview"),b={tab:x,adminSub:N,charName:M},h){const $=Un(x,N,M);window.location.hash!==$&&window.history.pushState(null,"",$)}W()}function W(){w?.(),w=null,m.innerHTML="";const x=b.tab==="personagem"&&!!b.charName;switch(document.body.classList.toggle("vm-sheet-active",x),E.classList.toggle("hidden",x),o(),x||window.scrollTo({top:0,behavior:"auto"}),b.tab){case"inicio":{const N=xo({config:e,user:i,sessionToken:s.sessionToken,status:p,hero3d:r,onPlayClick:M=>re(M),onInspectChar:M=>C("personagem","overview",M),onOpenNewsTab:()=>C("anuncios"),onOpenStoreTab:()=>C("loja"),onOpenNewsModal:M=>oe(M),onOpenPillarModal:M=>_(M),onCopyShareLink:M=>void z(M)});m.appendChild(N.element),w=N.dispose;break}case"anuncios":{const N=Ao(e.apiBaseUrl,()=>re());m.appendChild(N.element),w=N.dispose;break}case"loja":{const N=ko();m.appendChild(N.element),w=N.dispose;break}case"conta":{const N=Co({auth:s,config:e,user:i,status:p,authError:c,onAuthenticated:M=>void pe(M),onLaunchGame:M=>re(M),onInspectChar:M=>C("personagem","overview",M),onCopyShareLink:M=>void z(M),onOpenAdmin:i?.isAdmin?()=>C("admin"):void 0,onLogout:()=>{s.logout(),i=null,P("Sessão encerrada."),C("inicio")},onRefreshStatus:()=>void d()});m.appendChild(N.element),w=N.dispose;break}case"personagem":{const N=b.charName;if(!N){C("conta");return}const M=document.createElement("div");M.className="vm-sheet-stage";const h=Jr({apiBaseUrl:e.apiBaseUrl,charName:N,isLoggedIn:!!i,buildShareUrl:L,onBack:()=>C(i?"conta":"inicio")});M.appendChild(h.element),m.appendChild(M),w=h.dispose;break}case"admin":{if(!i?.isAdmin){C("inicio");return}const N=document.createElement("div");N.className="vm-admin-wrap";const M=Ur({api:t,apiBaseUrl:e.apiBaseUrl,user:i,initialSubTab:b.adminSub,onSubTabChange:h=>{b.adminSub=h;const $=Un("admin",h);window.location.hash!==$&&window.history.replaceState(null,"",$)}});N.appendChild(M),m.appendChild(N);break}}}async function pe(x){i=x,c=void 0;const N=await s.initialize();N.user&&(i=N.user),P(`Bem-vindo, ${i.displayName}!`),W()}async function d(){p=await s.checkServerStatus(),o()}a.addEventListener("click",x=>{const N=x.target,M=N.closest("[data-nav]");if(M?.dataset.nav){x.preventDefault(),C(M.dataset.nav);return}const h=N.closest("[data-act]")?.dataset.act;if(h==="play-now"){ee(),re();return}if(h==="open-auth"){J();return}if(h==="close-modals"){ee();return}if(h==="modal-discord"){s.startDiscordLogin();return}if(h==="retry-google"){s.triggerGooglePrompt();return}if(h==="launch-direct-play"){window.location.assign(be());return}(N===H||N===V)&&ee()}),window.addEventListener("keydown",x=>{x.key==="Escape"&&ee()}),window.addEventListener("hashchange",()=>{const x=Bn(),N=window.location.hash.replace(/^#\/?/,"").toLowerCase();if(b.tab==="inicio"&&["jogo","classes","mares","tripulacao"].includes(N)){document.getElementById(N)?.scrollIntoView({behavior:"smooth"});return}b=x,W()});const g=()=>y.classList.toggle("is-scrolled",window.scrollY>24||b.tab!=="inicio");window.addEventListener("scroll",g,{passive:!0}),window.matchMedia("(hover: hover) and (pointer: fine)").matches&&window.addEventListener("pointermove",x=>{r?.setPointerTarget(x.clientX/Math.max(1,window.innerWidth)*2-1,x.clientY/Math.max(1,window.innerHeight)*2-1)},{passive:!0});const[k,R]=await Promise.all([s.checkServerStatus(),s.initialize()]);p=k,i=R.user,c=R.error,b.tab==="admin"&&!i?.isAdmin&&(b={tab:"inicio",adminSub:"overview"}),W(),g(),window.setInterval(()=>{d()},3e4)}const Gn=document.getElementById("app");Gn&&_o(Gn);
