var ma=Object.defineProperty;var pa=(a,e,t)=>e in a?ma(a,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):a[e]=t;var G=(a,e,t)=>pa(a,typeof e!="symbol"?e+"":e,t);import{W as ga,S as ia,A as ha,a as va,P as ba,H as fa,D as Te,G as Ne,C as ya,M as qe,b as $e,T as $a,B as wa,V as Ve,c as Sa,d as xa,e as we,f as Aa,g as ra,h as Ea,R as We}from"./three-CtW0Yggx.js";(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))s(r);new MutationObserver(r=>{for(const d of r)if(d.type==="childList")for(const m of d.addedNodes)m.tagName==="LINK"&&m.rel==="modulepreload"&&s(m)}).observe(document,{childList:!0,subtree:!0});function t(r){const d={};return r.integrity&&(d.integrity=r.integrity),r.referrerPolicy&&(d.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?d.credentials="include":r.crossOrigin==="anonymous"?d.credentials="omit":d.credentials="same-origin",d}function s(r){if(r.ep)return;r.ep=!0;const d=t(r);fetch(r.href,d)}})();const Me="arquipelago_api_override",Ie="arquipelago_ws_override",me={apiBaseUrl:"",wsUrl:"",googleClientId:"301774544276-7ncpcotidvuuh5qods5ofb2099918tpo.apps.googleusercontent.com",discordClientId:"1576391849801818202",serverName:"Arquipélago DX9"};function ge(a){return a.trim().replace(/\/+$/,"")}function ka(a){const e=ge(a);return e?e.startsWith("https://")?`wss://${e.slice(8)}/ws`:e.startsWith("http://")?`ws://${e.slice(7)}/ws`:e.startsWith("ws://")||e.startsWith("wss://")?e:`wss://${e}/ws`:""}async function La(){let a={};try{const w=await fetch("/arquipelago-dx9-web/config.json",{cache:"no-store"});w.ok&&(a=await w.json())}catch{}const e=new URLSearchParams(window.location.search),t=e.get("api")??e.get("gateway"),s=e.get("ws");if(t!==null){const b=ge(t);b?sessionStorage.setItem(Me,b):sessionStorage.removeItem(Me)}if(s!==null){const b=ge(s);b?sessionStorage.setItem(Ie,b):sessionStorage.removeItem(Ie)}const r=sessionStorage.getItem(Me),d=sessionStorage.getItem(Ie),m=ge(t??r??a.apiBaseUrl??a.gatewayUrl??me.apiBaseUrl),c=ge(s??d??a.wsUrl??me.wsUrl)||ka(m);return{apiBaseUrl:m,wsUrl:c,googleClientId:a.googleClientId||me.googleClientId,discordClientId:a.discordClientId||me.discordClientId,serverName:a.serverName||me.serverName}}class Re{constructor(e){G(this,"base");this.base=e.replace(/\/+$/,"")}async listMyCharacters(e){const t=await fetch(`${this.base}/api/me/characters`,{headers:{Authorization:`Bearer ${e}`},cache:"no-store"}),s=await t.json().catch(()=>({}));if(!t.ok)throw new Error(s.error||`Erro HTTP ${t.status}`);return s}async getCharacter(e){const t=await fetch(`${this.base}/api/characters/${encodeURIComponent(e)}`,{cache:"no-store"}),s=await t.json().catch(()=>({}));if(!t.ok)throw new Error(s.error||`Personagem não encontrado (${t.status})`);return s.character}}const Je=new Map;function Ca(a){const e=new Uint8Array(a);if(e.length<18)return null;const t=e[0],s=e[1],r=e[2],d=e[12]|e[13]<<8,m=e[14]|e[15]<<8,p=e[16],c=e[17];if(!d||!m||d>1024||m>1024||s!==0||r!==2&&r!==10)return null;const b=p>>3;if(b!==3&&b!==4&&b!==2)return null;const w=d*m,S=new Uint8ClampedArray(w*4);let T=18+t;const C=(c&32)!==0,M=(A,P)=>{const F=A%d,D=Math.floor(A/d),l=((C?D:m-1-D)*d+F)*4;if(b===4)S[l]=e[P+2],S[l+1]=e[P+1],S[l+2]=e[P],S[l+3]=e[P+3];else if(b===3)S[l]=e[P+2],S[l+1]=e[P+1],S[l+2]=e[P],S[l+3]=255;else{const q=e[P]|e[P+1]<<8;S[l]=(q>>10&31)<<3,S[l+1]=(q>>5&31)<<3,S[l+2]=(q&31)<<3,S[l+3]=255}};if(r===2)for(let A=0;A<w&&T+b<=e.length;A++)M(A,T),T+=b;else{let A=0;for(;A<w&&T<e.length;){const P=e[T++],F=(P&127)+1;if(P&128){const D=T;if(T+=b,D+b>e.length)break;for(let N=0;N<F&&A<w;N++,A++)M(A,D)}else for(let D=0;D<F&&A<w&&!(T+b>e.length);D++,A++)M(A,T),T+=b}}const I=document.createElement("canvas");I.width=d,I.height=m;const y=I.getContext("2d");return y?(y.putImageData(new ImageData(S,d,m),0,0),I.toDataURL("image/png")):null}function he(a,e){const t=a.replace(/\/+$/,""),s=e.replace(/^\/+/,""),r=`${t}/assets/${s}`;let d=Je.get(r);return d||(d=fetch(r).then(m=>m.ok?m.arrayBuffer():null).then(m=>m?Ca(m):null).catch(()=>null),Je.set(r,d)),d}function Pa(a,e){const t=a.replace(/\/+$/,""),s=String(e||"").replace(/\.(png|tga)$/i,"").trim();return s?`${t}/assets/texture/icon/${encodeURIComponent(s)}.png`:""}function oa(a,e,t){const s=String(t||"").replace(/\.(png|tga)$/i,"").trim();if(!s){a.style.display="none";return}a.src=Pa(e,s),a.addEventListener("error",()=>{he(e,`texture/icon/${s}.tga`).then(r=>{r?a.src=r:a.style.display="none"})},{once:!0})}function la(a){const e=document.createElement("section");e.className="portal-center-stage";const t=document.createElement("div");t.className="auth-card glass-panel",t.innerHTML=`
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
  `;const s=t.querySelector('[data-ref="errorBox"]'),r=c=>{s.textContent=c,s.classList.remove("hidden")};a.initialError&&r(a.initialError);const d=t.querySelector('[data-ref="googleSlot"]'),m=t.querySelector('[data-ref="googleFallback"]'),p=t.querySelector('[data-ref="discordBtn"]');return m.addEventListener("click",()=>{a.auth.triggerGooglePrompt()}),a.auth.mountGoogleButton(d,c=>a.onAuthenticated(c),c=>r(c)).then(c=>{c||m.addEventListener("click",()=>{r("Não foi possível carregar o Google Sign-In. Verifique sua conexão e tente novamente.")})}),p.addEventListener("click",()=>{if(!a.config.apiBaseUrl){r("Gateway do servidor não configurado. Defina apiBaseUrl em public/config.json ou passe ?api=https://seu-servidor na URL.");return}a.auth.startDiscordLogin()}),e.appendChild(t),e}const Ke=new Map,Xe=new Map;function Qe(a,e,t){let s=e;const r=Math.min(a.length,e+t);for(;s<r&&a[s]!==0;)s++;let d="";for(let m=e;m<s;m++)d+=String.fromCharCode(a[m]);return d.trim()}function Ta(a){if(a.byteLength<120)return null;const e=new DataView(a),t=new Uint8Array(a),s=e.getUint32(0,!0),r=e.getUint32(104,!0),d=e.getUint32(108,!0),m=e.getUint32(112,!0);if(d===0||120+r+d>a.byteLength)return null;const p=[];if(r>4){let f=120,Y=s;s===0&&(Y=e.getUint32(f,!0),f+=4);const K=e.getUint32(f,!0);f+=4;const ae=K>0?Math.floor((120+r-f)/K):0;for(let X=0;X<K;X++){const Q=f+X*ae;if(Q+172>120+r)break;const te=Y===0?1:e.getFloat32(Q,!0),se=Y===0?0:e.getUint32(Q+4,!0);let re="",W=0,le=[0,0,0,0];if(ae>=1004&&Y>=4096){const Z=Q+4+4+68+96;W=e.getUint32(Z+36,!0),le=[t[Z+40],t[Z+41],t[Z+42],t[Z+43]],re=Qe(t,Z+44,64)}else{const ne=Qe(t,Q,ae).match(/[A-Za-z0-9_\\/-]+\.(bmp|tga|dds|png)/i);ne&&(re=ne[0])}p.push({opacity:Number.isFinite(te)?te:1,transpType:se,texFile:re,colorkeyType:W,colorkey:le})}}let c=120+r,b=s;s===0&&(b=e.getUint32(c,!0),c+=4);const w=e.getUint32(c,!0),S=e.getUint32(c+8,!0),T=e.getUint32(c+12,!0),C=e.getUint32(c+16,!0),M=e.getUint32(c+20,!0),I=b>=4100,y=I?e.getUint32(c+28,!0):0;c+=I?128:120,I&&y>0&&(c+=y*8);let A=[];if(!I&&C>0)for(let f=0;f<C;f++)A.push({primitiveNum:e.getUint32(c,!0),startIndex:e.getUint32(c+4,!0),vertexNum:e.getUint32(c+8,!0),minIndex:e.getUint32(c+12,!0)}),c+=16;if(S<=0||c+S*12>a.byteLength)return null;const P=new Float32Array(S*3);for(let f=0;f<S*3;f++)P[f]=e.getFloat32(c,!0),c+=4;let F=null;if(w&16){F=new Float32Array(S*3);for(let f=0;f<S*3;f++)F[f]=e.getFloat32(c,!0),c+=4}let D=null;const N=(w&3840)>>8;if(N>=1){D=new Float32Array(S*2);for(let f=0;f<S*2;f++)D[f]=e.getFloat32(c,!0),c+=4;N>1&&(c+=(N-1)*S*8)}w&64&&(c+=S*4);let l=null,q=null,$=null;if(M>0){l=new Uint8Array(S*4),q=new Float32Array(S*4);for(let f=0;f<S;f++)l[f*4]=t[c],l[f*4+1]=t[c+1],l[f*4+2]=t[c+2],l[f*4+3]=t[c+3],c+=4,q[f*4]=e.getFloat32(c,!0),q[f*4+1]=e.getFloat32(c+4,!0),q[f*4+2]=e.getFloat32(c+8,!0),q[f*4+3]=e.getFloat32(c+12,!0),c+=16;$=new Uint32Array(M);for(let f=0;f<M;f++)$[f]=I?e.getUint32(c,!0):t[c],c+=I?4:1}const V=new Uint32Array(T);for(let f=0;f<T;f++)V[f]=e.getUint32(c,!0),c+=4;if(I&&C>0)for(let f=0;f<C&&!(c+16>120+r+d);f++)A.push({primitiveNum:e.getUint32(c,!0),startIndex:e.getUint32(c+4,!0),vertexNum:e.getUint32(c+8,!0),minIndex:e.getUint32(c+12,!0)}),c+=16;let R=null;if(m>=8){let f=120+r+d;s===0&&(f+=4);const Y=e.getUint32(f,!0);if(f+=4,Y&1){const K=e.getUint32(f,!0);f+=4;const ae=s>=4097?140:68;for(let X=0;X<K&&f+ae<=a.byteLength;X++){const Q=e.getUint32(f,!0);if(Q===0||R===null){const te=new Float32Array(16);for(let se=0;se<16;se++)te[se]=e.getFloat32(f+4+se*4,!0);if(R=te,Q===0)break}f+=ae}}}return{materials:p,vertexNum:S,positions:P,normals:F,uvs:D,blendIdx:l,blendWeights:q,boneMap:$,indices:V,subsets:A,dummy0Mat:R}}function Ye(a,e){const t=`${a}::${e}`,s=Xe.get(t);if(s)return s;const r=(async()=>{try{const d=a.replace(/\/+$/,""),m=await fetch(`${d}/assets/${e}`);if(!m.ok)return null;const p=await m.arrayBuffer();return Ta(p)}catch{return null}})();return Xe.set(t,r),r}function Na(a,e){const t=`${a}::${e}`,s=Ke.get(t);if(s)return s;const r=(async()=>{try{const d=a.replace(/\/+$/,""),m=await fetch(`${d}/api/armory/pose/${e}`);if(!m.ok)return null;const p=await m.json();return p?.ok&&Array.isArray(p.frames)&&p.frames.length>0?p:null}catch{return null}})();return Ke.set(t,r),r}async function qa(a,e,t,s,r){if(!t)return null;const d=t.replace(/\\/g,"/").split("/").pop()||t,m=a.replace(/\/+$/,""),p=`texture/${e}/${d}`;let c=null;return/\.tga$/i.test(d)?c=await he(a,p):c=`${m}/assets/${p}`,c?new Promise(b=>{const w=new Image;w.crossOrigin="anonymous",w.onload=()=>{try{const S=w.naturalWidth||w.width,T=w.naturalHeight||w.height,C=document.createElement("canvas");C.width=S,C.height=T;const M=C.getContext("2d");if(!M){b(null);return}M.drawImage(w,0,0);let I=!1;if(s===1||s===2){const A=M.getImageData(0,0,S,T),P=A.data,F=s===2?P[0]:r[2],D=s===2?P[1]:r[1],N=s===2?P[2]:r[0];for(let l=0;l<P.length;l+=4)Math.abs(P[l]-F)<=10&&Math.abs(P[l+1]-D)<=10&&Math.abs(P[l+2]-N)<=10&&(P[l+3]=0,I=!0);I&&M.putImageData(A,0,0)}const y=new Ea(C);y.flipY=!1,y.colorSpace=ia,y.wrapS=We,y.wrapT=We,y.needsUpdate=!0,b({texture:y,hasAlpha:I})}catch{b(null)}},w.onerror=()=>b(null),w.src=c}):null}function Ma(a,e){const t=new Float32Array(16);for(let s=0;s<4;s++){const r=s*4,d=a[r],m=a[r+1],p=a[r+2],c=a[r+3];for(let b=0;b<4;b++)t[r+b]=d*e[b]+m*e[4+b]+p*e[8+b]+c*e[12+b]}return t}function Ia(a){const e=new ra().set(a[0],a[4],a[8],a[12],a[1],a[5],a[9],a[13],a[2],a[6],a[10],a[14],a[3],a[7],a[11],a[15]);if(Math.abs(e.determinant())<1e-8)return null;e.invert();const t=e.elements;return new Float32Array([t[0],t[1],t[2],t[3],t[4],t[5],t[6],t[7],t[8],t[9],t[10],t[11],t[12],t[13],t[14],t[15]])}function Ua(a){return new ra().set(a[0],a[8],a[4],a[12],a[2],a[10],a[6],a[14],a[1],a[9],a[5],a[13],a[3],a[11],a[7],a[15])}function Da(a,e,t,s){let r=!1,d=0;const m=Math.max(200,a.clientWidth||260),p=Math.max(240,a.clientHeight||320);let c;try{c=new ga({antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{return s?.onError?.(),{dispose:()=>{},resetRotation:()=>{}}}c.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),c.setSize(m,p,!1),c.outputColorSpace=ia,c.toneMapping=ha,c.toneMappingExposure=1.08;const b=c.domElement;b.className="char3d-canvas",a.innerHTML="",a.appendChild(b);const w=new va,S=new ba(34,m/p,.1,40);S.position.set(0,1.25,4.3),S.lookAt(0,1.08,0);const T=new fa(16182486,1779256,1.25);w.add(T);const C=new Te(16773590,1.55);C.position.set(2.4,3.8,4.2),w.add(C);const M=new Te(5425116,.9);M.position.set(-2.8,2.2,-3),w.add(M);const I=new Te(14261829,.45);I.position.set(-2,1,2.5),w.add(I);const y=new Ne,A=new ya(.68,.76,.06,40),P=new qe({color:1449257,metalness:.65,roughness:.35}),F=new $e(A,P);F.position.y=-.04,y.add(F);const D=new $a(.7,.018,12,48),N=new qe({color:13935700,metalness:.85,roughness:.25,emissive:6044688,emissiveIntensity:.45}),l=new $e(D,N);l.rotation.x=Math.PI/2,l.position.y=-.005,y.add(l),w.add(y);const q=new Ne;w.add(q);let $=0,V=0,R=!1,f=0,Y=!1;const K=i=>{R=!0,Y=!0,V=0,f=i.clientX,b.setPointerCapture?.(i.pointerId),b.classList.add("dragging")},ae=i=>{if(!R)return;const o=i.clientX-f;f=i.clientX;const n=o*.012;$+=n,V=n},X=i=>{R&&(R=!1,b.releasePointerCapture?.(i.pointerId),b.classList.remove("dragging"))};b.addEventListener("pointerdown",K),window.addEventListener("pointermove",ae),window.addEventListener("pointerup",X),window.addEventListener("pointercancel",X);const Q=new ResizeObserver(()=>{if(r)return;const i=Math.max(160,a.clientWidth||260),o=Math.max(200,a.clientHeight||320);c.setSize(i,o,!1),S.aspect=i/o,S.updateProjectionMatrix()});Q.observe(a);const te=[],se=[],re=[A,P,D,N];let W=null;function le(i){if(!W||W.frames.length===0)return;const o=W.frames[i%W.frames.length],n=o.skin;for(const v of te){const{parsed:E,posAttr:x,normAttr:U}=v,k=x.array,u=E.positions,g=E.blendIdx,L=E.blendWeights,H=E.boneMap;if(g&&L&&H){const oe=U?U.array:null,ve=E.normals;for(let be=0;be<E.vertexNum;be++){const ee=be*3,Ge=be*4,Ae=u[ee],Ee=u[ee+1],ke=u[ee+2];let Oe=0,je=0,Fe=0,_e=0,He=0,ze=0;const fe=!!(oe&&ve),Le=fe?ve[ee]:0,Ce=fe?ve[ee+1]:0,Pe=fe?ve[ee+2]:0;for(let ye=0;ye<4;ye++){const ce=L[Ge+ye];if(ce<=0)continue;const ua=H[g[Ge+ye]],O=n[ua];O&&(Oe+=ce*(Ae*O[0]+Ee*O[4]+ke*O[8]+O[12]),je+=ce*(Ae*O[1]+Ee*O[5]+ke*O[9]+O[13]),Fe+=ce*(Ae*O[2]+Ee*O[6]+ke*O[10]+O[14]),fe&&(_e+=ce*(Le*O[0]+Ce*O[4]+Pe*O[8]),He+=ce*(Le*O[1]+Ce*O[5]+Pe*O[9]),ze+=ce*(Le*O[2]+Ce*O[6]+Pe*O[10])))}k[ee]=Oe,k[ee+1]=Fe,k[ee+2]=je,oe&&(oe[ee]=_e,oe[ee+1]=ze,oe[ee+2]=He)}x.needsUpdate=!0,U&&(U.needsUpdate=!0)}}for(const v of se){const E=o.dummies[String(v.dummyId)];if(!E)continue;const x=v.invDummy0?Ma(v.invDummy0,E):E,U=Ua(x);v.group.matrixAutoUpdate=!1,v.group.matrix.copy(U),v.group.matrixWorldNeedsUpdate=!0}}async function Z(i,o){const n=new xa,v=new Float32Array(i.vertexNum*3);for(let u=0;u<i.vertexNum;u++){const g=u*3;v[g]=i.positions[g],v[g+1]=i.positions[g+2],v[g+2]=i.positions[g+1]}const E=new we(v,3);n.setAttribute("position",E);let x=null;if(i.normals){const u=new Float32Array(i.vertexNum*3);for(let g=0;g<i.vertexNum;g++){const L=g*3;u[L]=i.normals[L],u[L+1]=i.normals[L+2],u[L+2]=i.normals[L+1]}x=new we(u,3),n.setAttribute("normal",x)}if(i.uvs&&n.setAttribute("uv",new we(new Float32Array(i.uvs),2)),n.setIndex(new we(new Uint32Array(i.indices),1)),i.subsets.length>0){n.clearGroups();for(let u=0;u<i.subsets.length;u++){const g=i.subsets[u];n.addGroup(g.startIndex,g.primitiveNum*3,Math.min(u,Math.max(0,i.materials.length-1)))}}x||n.computeVertexNormals(),re.push(n);const U=[],k=i.materials.length>0?i.materials:[{opacity:1,transpType:0,texFile:"",colorkeyType:0,colorkey:[0,0,0,0]}];for(const u of k){const g=u.texFile?await qa(e,o,u.texFile,u.colorkeyType,u.colorkey):null;g?.texture&&re.push(g.texture);const L=u.opacity<.98||u.transpType>0,H=new qe({map:g?.texture||null,color:g?.texture?16777215:13154458,roughness:.72,metalness:o==="item"?.35:.08,side:Aa,alphaTest:g?.hasAlpha?.35:0,transparent:L,opacity:L?Math.max(.25,Math.min(1,u.opacity)):1});re.push(H),U.push(H)}return{geometry:n,posAttr:E,normAttr:x,materials:U}}let ne=!1;return(async()=>{const[i,o,n]=await Promise.all([Na(e,t.raceId),Promise.all(t.parts.map(k=>Ye(e,k.lgo).then(u=>({...k,parsed:u})))),Promise.all(t.weapons.map(k=>Ye(e,k.lgo).then(u=>({...k,parsed:u}))))]);if(r)return;W=i;for(const k of o){if(!k.parsed)continue;const u=await Z(k.parsed,"character");if(r)return;const g=new $e(u.geometry,u.materials.length===1?u.materials[0]:u.materials);q.add(g),te.push({parsed:k.parsed,geometry:u.geometry,posAttr:u.posAttr,normAttr:u.normAttr,mesh:g}),ne=!0}for(const k of n){if(!k.parsed)continue;const u=await Z(k.parsed,"item");if(r)return;const g=new Ne,L=new $e(u.geometry,u.materials.length===1?u.materials[0]:u.materials);g.add(L),q.add(g),se.push({dummyId:k.dummyId,invDummy0:k.parsed.dummy0Mat?Ia(k.parsed.dummy0Mat):null,group:g})}if(!ne){s?.onError?.();return}le(0);const v=new wa;for(const k of te)k.geometry.computeBoundingBox(),k.geometry.boundingBox&&v.union(k.geometry.boundingBox);if(!v.isEmpty()){const k=new Ve,u=new Ve;v.getSize(k),v.getCenter(u),q.position.set(-u.x,-v.min.y,-u.z);const g=Math.max(1.3,k.y),L=g*.52,H=g/(2*Math.tan(Sa.degToRad(S.fov*.5)))*1.24;S.position.set(0,L+g*.04,Math.max(2.6,H)),S.lookAt(0,L,0)}s?.onReady?.();const E=performance.now();let x=0;const U=k=>{if(!r){if(d=window.requestAnimationFrame(U),W&&W.frames.length>1){const u=(k-E)/1e3,g=Math.floor(u*(W.fps||10))%W.frames.length;g!==x&&(x=g,le(g))}R||(Math.abs(V)>4e-4?($+=V,V*=.92):Y||($+=.0045)),q.rotation.y=$,y.rotation.y=$*.25,c.render(w,S)}};d=window.requestAnimationFrame(U)})(),{resetRotation(){$=0,V=0,Y=!0},dispose(){r=!0,d&&window.cancelAnimationFrame(d),Q.disconnect(),b.removeEventListener("pointerdown",K),window.removeEventListener("pointermove",ae),window.removeEventListener("pointerup",X),window.removeEventListener("pointercancel",X);for(const i of re)try{i.dispose()}catch{}try{c.dispose()}catch{}}}}function B(a){return String(a??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function _(a){return Number(a||0).toLocaleString("pt-BR")}function ie(a){return a>=1e6?`${(a/1e6).toFixed(1)}M`:a>=1e4?`${(a/1e3).toFixed(1)}K`:_(a)}function ca(a){if(!a)return"Sem registro";const e=new Date(a);return Number.isNaN(e.getTime())?String(a).slice(0,19).replace("T"," "):e.toLocaleString("pt-BR",{day:"2-digit",month:"2-digit",year:"numeric",hour:"2-digit",minute:"2-digit"})}function Ze(a,e){const t=e===a.link&&a.filled;return a.filled&&a.item?`
      <button type="button" class="sheet-eq-slot filled${t?" selected":""}" data-eq-link="${a.link}" title="${B(a.label)}: ${B(a.item.name)}">
        <img class="sheet-eq-ico" data-item-icon="${B(a.item.icon)}" alt="${B(a.item.name)}" />
        ${a.item.forgeLv>0?`<span class="sheet-eq-forge">+${a.item.forgeLv}</span>`:""}
        <span class="sheet-eq-slotname">${B(a.label)}</span>
      </button>
    `:`
    <div class="sheet-eq-slot empty" title="${B(a.label)} (vazio)">
      <span class="sheet-eq-ghost">${B(a.label)}</span>
    </div>
  `}function ea(a){if(!a?.item)return'<div class="muted" style="text-align:center;width:100%;font-size:0.8rem">Clique em qualquer equipamento equipado acima para inspecionar seus atributos (somente leitura).</div>';const e=a.item;return`
    <div class="sheet-insp-ico">
      <img data-item-icon="${B(e.icon)}" alt="" />
    </div>
    <div class="sheet-insp-body">
      <div class="sheet-insp-title">
        <strong>${B(e.name)}${e.forgeLv>0?` +${e.forgeLv}`:""}</strong>
        <span class="sheet-insp-slot-tag">${B(a.label)}${e.needLv>0?` · Req. Nv.${e.needLv}`:""}</span>
      </div>
      <div class="sheet-insp-bonuses">
        ${e.bonuses.length>0?e.bonuses.map(t=>`<span class="sheet-bonus-pill">${B(t.label)} ${t.value>0?"+":""}${t.value}${t.pct?"%":""}</span>`).join(""):`<span class="muted">${B(e.desc||"Sem atributos extras")}</span>`}
        ${e.durMax>0?`<span class="sheet-dur-pill">Dur. ${e.durCur}/${e.durMax}</span>`:""}
      </div>
    </div>
  `}function da(a,e){const t=e.character,s=t.stats,r=e.buildShareUrl(t.name),d=t.look.slots.filter(y=>y.side==="left"),m=t.look.slots.filter(y=>y.side==="right"),p=t.look.slots.find(y=>y.filled);let c=p?p.link:null,b=null;async function w(){try{await navigator.clipboard.writeText(r),e.onToast?.(`Link de ${t.name} copiado! Compartilhe com outros jogadores.`)}catch{window.prompt("Copie o link compartilhável:",r)}}a.innerHTML=`
    <div class="sheet-topbar">
      <button type="button" class="btn btn-ghost btn-sm" data-act="back-sheet">${B(e.backLabel)}</button>
      <div class="sheet-readonly-pill">🔒 Preview Somente Leitura · Último Estado Salvo</div>
      <div class="sheet-topbar-actions">
        ${e.onLaunchGame?'<button type="button" class="btn btn-ghost btn-sm" data-act="play-char">▶ Jogar</button>':""}
        <button type="button" class="btn btn-primary btn-sm" data-act="copy-share">🔗 Compartilhar Link</button>
      </div>
    </div>

    <div class="sheet-layout">
      <!-- LEFT SHOWCASE: Paper-Doll Equipment + Real 3D Rotatable Character Model -->
      <div class="sheet-doll-card">
        <div class="sheet-identity-head">
          <div class="sheet-id-left">
            <div class="sheet-name-line">
              <h2>${B(t.name)}</h2>
              <span class="armory-state-pill ${t.online?"on":"off"}">${t.online?"● Online":"● Offline"}</span>
            </div>
            <div class="sheet-class-line">
              <span class="sheet-lv-pill">Nível ${t.level}</span>
              <span>${B(t.job)}</span>
              <span class="dot">·</span>
              <span>${B(t.race.name)}</span>
              ${t.guildName?`<span class="dot">·</span><span class="sheet-guild-tag">🛡️ ${B(t.guildName)} (Nv.${t.guildLevel})</span>`:""}
            </div>
            ${t.motto?`<div class="sheet-motto">“${B(t.motto)}”</div>`:""}
          </div>
          <div class="sheet-id-right">
            <span class="sheet-meta-chip">📍 ${B(t.mapLabel)} (${t.x}, ${t.y})</span>
            <span class="sheet-meta-chip">🕒 Último registro: ${ca(t.lastSeen)}</span>
          </div>
        </div>

        <div class="sheet-paperdoll-stage">
          <div class="sheet-eq-col left">
            ${d.map(y=>Ze(y,c)).join("")}
          </div>

          <div class="sheet-char-center sheet-char3d-center">
            <div class="sheet-char-aura" aria-hidden="true"></div>
            <div class="sheet-char3d-viewport" data-ref="viewer3d" title="Arraste na horizontal para girar o modelo 3D em 360°">
              <div class="char3d-loading" data-ref="viewer-loading">Carregando modelo 3D...</div>
            </div>
            <div class="sheet-char3d-fallback hidden" data-ref="viewer-fallback">
              <div class="sheet-medallion">
                <div class="sheet-medallion-ring">
                  <img class="sheet-char-art" data-char-artwork="texture/ui/HEAD/${Math.max(1,Math.min(4,t.race.id))}.tga" alt="${B(t.name)}" />
                </div>
                <span class="sheet-medallion-lv">Nv.${t.level}</span>
              </div>
            </div>
            <div class="char3d-controls">
              <span class="char3d-hint">⟲ Arraste na horizontal para girar 360°</span>
              <button type="button" class="char3d-reset-btn" data-act="reset-3d" title="Centralizar de frente">↺ Frente</button>
            </div>
            <div class="sheet-char-badge-row">
              <span>Equipamentos: <strong>${t.equippedCount}/14</strong></span>
              <span>Habilidades: <strong>${t.skills.length}</strong></span>
            </div>
          </div>

          <div class="sheet-eq-col right">
            ${m.map(y=>Ze(y,c)).join("")}
          </div>
        </div>

        <!-- Read-only Selected Equipment Inspector (updates in place without resetting 3D model!) -->
        <div class="sheet-equip-inspector" data-ref="equip-inspector">
          ${ea(t.look.slots.find(y=>y.link===c&&y.filled)||null)}
        </div>
      </div>

      <!-- RIGHT: Complete Character Stats Sheet -->
      <div class="sheet-stats-card">
        <div class="sheet-card-title">📊 Atributos do Personagem</div>

        <div class="sheet-vitals-grid">
          <div class="sheet-vital-block">
            <div class="sheet-vital-head">
              <span class="vital-lbl hp">♥ Vida (HP)</span>
              <strong>${_(s.hp)} / ${_(s.maxHp)} (${s.hpPct}%)</strong>
            </div>
            <div class="sheet-vital-bar"><div class="sheet-vital-fill hp" style="width:${s.hpPct}%"></div></div>
          </div>

          <div class="sheet-vital-block">
            <div class="sheet-vital-head">
              <span class="vital-lbl sp">💧 Mana / SP</span>
              <strong>${_(s.sp)} / ${_(s.maxSp)} (${s.spPct}%)</strong>
            </div>
            <div class="sheet-vital-bar"><div class="sheet-vital-fill sp" style="width:${s.spPct}%"></div></div>
          </div>

          <div class="sheet-vital-block full">
            <div class="sheet-vital-head">
              <span class="vital-lbl exp">✦ Experiência (EXP)</span>
              <strong>${_(s.exp)} / ${_(s.expNextReq)} (${s.expPct}%)</strong>
            </div>
            <div class="sheet-vital-bar"><div class="sheet-vital-fill exp" style="width:${s.expPct}%"></div></div>
          </div>
        </div>

        <div class="sheet-divider"></div>

        <div class="sheet-group-label">Atributos Base ${s.ap>0?`<span class="sheet-free-pts">${s.ap} AP livre</span>`:""}</div>
        <div class="sheet-base-attrs">
          <div class="sheet-base-chip"><small>FOR</small><strong>${s.base.str}${s.base.gearStr?`<em>+${s.base.gearStr}</em>`:""}</strong></div>
          <div class="sheet-base-chip"><small>AGI</small><strong>${s.base.agi}${s.base.gearAgi?`<em>+${s.base.gearAgi}</em>`:""}</strong></div>
          <div class="sheet-base-chip"><small>ACC</small><strong>${s.base.dex}${s.base.gearDex?`<em>+${s.base.gearDex}</em>`:""}</strong></div>
          <div class="sheet-base-chip"><small>CON</small><strong>${s.base.con}${s.base.gearCon?`<em>+${s.base.gearCon}</em>`:""}</strong></div>
          <div class="sheet-base-chip"><small>ESP</small><strong>${s.base.sta}${s.base.gearSta?`<em>+${s.base.gearSta}</em>`:""}</strong></div>
          <div class="sheet-base-chip"><small>SOR</small><strong>${s.base.luk}${s.base.gearLuk?`<em>+${s.base.gearLuk}</em>`:""}</strong></div>
        </div>

        <div class="sheet-divider"></div>

        <div class="sheet-group-label">Combate &amp; Precisão</div>
        <div class="sheet-kv-two">
          <div class="sheet-kv-item"><span class="kv-ico">⚔️</span><div><small>Ataque</small><strong>${_(s.combat.minAtk)} – ${_(s.combat.maxAtk)}</strong></div></div>
          <div class="sheet-kv-item"><span class="kv-ico">💥</span><div><small>Chance Crítico</small><strong>${s.combat.critRate}%</strong></div></div>
          <div class="sheet-kv-item"><span class="kv-ico">⚡</span><div><small>Vel. de Ataque (ASPD)</small><strong>${_(s.combat.aspd)}</strong></div></div>
          <div class="sheet-kv-item"><span class="kv-ico">🎯</span><div><small>Acerto (HIT)</small><strong>${_(s.combat.hit)}</strong></div></div>
          <div class="sheet-kv-item"><span class="kv-ico">💨</span><div><small>Esquiva (FLEE)</small><strong>${_(s.combat.flee)}</strong></div></div>
          <div class="sheet-kv-item"><span class="kv-ico">🥾</span><div><small>Vel. Movimento</small><strong>${_(s.combat.mspd)}</strong></div></div>
        </div>

        <div class="sheet-divider"></div>

        <div class="sheet-group-label">Defesa &amp; Sobrevivência</div>
        <div class="sheet-kv-two">
          <div class="sheet-kv-item"><span class="kv-ico">🛡️</span><div><small>Defesa (DEF)</small><strong>${_(s.combat.def)}</strong></div></div>
          <div class="sheet-kv-item"><span class="kv-ico">🪨</span><div><small>Resistência Física</small><strong>${s.combat.physResist}%</strong></div></div>
          <div class="sheet-kv-item"><span class="kv-ico">❤️‍🩹</span><div><small>Regen. de Vida</small><strong>${_(s.combat.hpRegen)} /s</strong></div></div>
          <div class="sheet-kv-item"><span class="kv-ico">🔮</span><div><small>Regen. de Mana</small><strong>${_(s.combat.spRegen)} /s</strong></div></div>
          <div class="sheet-kv-item"><span class="kv-ico">🍀</span><div><small>Bônus de Drop (MF)</small><strong>${s.combat.dropBonus}%</strong></div></div>
          <div class="sheet-kv-item"><span class="kv-ico">✨</span><div><small>Pontos de Skill (TP)</small><strong>${_(s.tp)}</strong></div></div>
        </div>

        <div class="sheet-divider"></div>

        <div class="sheet-group-label">Economia &amp; Aventura</div>
        <div class="sheet-kv-two">
          <div class="sheet-kv-item"><span class="kv-ico">🪙</span><div><small>Ouro</small><strong class="gold-val">${_(t.gold)} G</strong></div></div>
          <div class="sheet-kv-item"><span class="kv-ico">🏆</span><div><small>Fama / Reputação</small><strong>${_(t.fame)}</strong></div></div>
          <div class="sheet-kv-item"><span class="kv-ico">⛵</span><div><small>Nível Naval</small><strong>Nv.${t.sailLv}</strong></div></div>
          <div class="sheet-kv-item"><span class="kv-ico">🌿</span><div><small>Nível de Vida</small><strong>Nv.${t.liveLv}</strong></div></div>
          <div class="sheet-kv-item"><span class="kv-ico">🏠</span><div><small>Cidade Natal</small><strong>${B(t.birth)}</strong></div></div>
          <div class="sheet-kv-item"><span class="kv-ico">🆔</span><div><small>ID do Personagem</small><strong>#${t.id}</strong></div></div>
        </div>

        <div class="sheet-share-box">
          <span class="muted">Link direto para compartilhar este personagem:</span>
          <div class="sheet-share-row">
            <input type="text" readonly value="${B(r)}" class="sheet-share-input" data-ref="share-input" />
            <button type="button" class="btn btn-primary btn-xs" data-act="copy-share-inline">Copiar</button>
          </div>
        </div>
      </div>
    </div>

    <div class="sheet-skills-card glass-panel">
      <div class="sheet-card-title">✨ Habilidades Aprendidas (${t.skills.length})</div>
      ${t.skills.length===0?'<div class="muted" style="font-size:0.84rem">Nenhuma habilidade registrada ainda.</div>':`<div class="sheet-skills-grid">
              ${t.skills.map(y=>`
                <div class="sheet-skill-pill" title="${B(y.desc||y.name)}">
                  <div class="sheet-sk-ico">
                    ${y.icon?`<img data-item-icon="${B(y.icon)}" alt="" />`:`<span class="sheet-sk-fallback">${y.isLife?"🌿":"⚔️"}</span>`}
                  </div>
                  <div class="sheet-sk-info">
                    <strong>${B(y.name)}</strong>
                    <span>Nv.${y.level}${y.isLife?" · Vida":""}</span>
                  </div>
                </div>
              `).join("")}
            </div>`}
    </div>
  `;const S=y=>{y.querySelectorAll("img[data-item-icon]").forEach(A=>{oa(A,e.apiBaseUrl,A.dataset.itemIcon||"")})};S(a);const T=a.querySelector('[data-ref="viewer3d"]'),C=a.querySelector('[data-ref="viewer-fallback"]'),M=()=>{T?.classList.add("hidden"),C?.classList.remove("hidden");const y=C?.querySelector("img[data-char-artwork]");y?.dataset.charArtwork&&he(e.apiBaseUrl,y.dataset.charArtwork).then(A=>{A&&(y.src=A)})};T&&t.look.model3d&&t.look.model3d.parts.length>0?b=Da(T,e.apiBaseUrl,t.look.model3d,{onError:M}):M(),a.querySelector('[data-act="back-sheet"]')?.addEventListener("click",()=>e.onBack()),a.querySelector('[data-act="play-char"]')?.addEventListener("click",()=>e.onLaunchGame?.(t.name)),a.querySelector('[data-act="copy-share"]')?.addEventListener("click",()=>void w()),a.querySelector('[data-act="copy-share-inline"]')?.addEventListener("click",()=>void w()),a.querySelector('[data-act="reset-3d"]')?.addEventListener("click",()=>b?.resetRotation()),a.querySelector('[data-ref="share-input"]')?.addEventListener("click",y=>{y.target.select()});const I=a.querySelector('[data-ref="equip-inspector"]');return a.querySelectorAll("[data-eq-link]").forEach(y=>{y.addEventListener("click",()=>{if(c=Number(y.dataset.eqLink),a.querySelectorAll("[data-eq-link]").forEach(A=>{A.classList.toggle("selected",Number(A.dataset.eqLink)===c)}),I){const A=t.look.slots.find(P=>P.link===c&&P.filled)||null;I.innerHTML=ea(A),S(I)}})}),()=>{b?.dispose(),b=null}}function Ba(a){const e=new Re(a.apiBaseUrl),t=document.createElement("section");t.className="portal-section armory-section";const s={disposeSheet:null};let r=0;t.innerHTML=`
    <div class="armory-toast hidden" data-ref="toast"></div>
    <div class="armory-stage" data-ref="stage">
      <div class="glass-panel armory-loading">Carregando ficha de <strong>${B(a.charName)}</strong>...</div>
    </div>
  `;const d=t.querySelector('[data-ref="stage"]'),m=t.querySelector('[data-ref="toast"]');function p(c){m.textContent=c,m.classList.remove("hidden"),r&&window.clearTimeout(r),r=window.setTimeout(()=>m.classList.add("hidden"),2600)}return(async()=>{try{const c=await e.getCharacter(a.charName);s.disposeSheet?.(),s.disposeSheet=da(d,{apiBaseUrl:a.apiBaseUrl,character:c,buildShareUrl:a.buildShareUrl,backLabel:a.isLoggedIn?"← Minha Conta":"← Ir para o Portal",onBack:a.onBack,onToast:p})}catch(c){d.innerHTML=`
        <div class="glass-panel armory-empty">
          <p><strong>Personagem não encontrado:</strong> ${B(a.charName)}</p>
          <p class="muted">${B(c.message)}</p>
          <button type="button" class="btn btn-primary btn-sm" data-act="back-home">${a.isLoggedIn?"← Voltar para Minha Conta":"← Ir para o Portal"}</button>
        </div>
      `,d.querySelector('[data-act="back-home"]')?.addEventListener("click",a.onBack)}})(),{element:t,dispose(){r&&window.clearTimeout(r),s.disposeSheet?.(),s.disposeSheet=null}}}function Ra(a){if(!a.user)return{element:la({auth:a.auth,config:a.config,status:a.status,onAuthenticated:a.onAuthenticated}),dispose:()=>{}};const e=a.user,t=new Re(a.config.apiBaseUrl),s=document.createElement("section");s.className="portal-section account-section";const r=e.provider==="discord"?"Discord":"Google",d=(e.displayName||"N").slice(0,2).toUpperCase();let m=[],p=!0,c=null,b=a.initialCharName||null,w=null,S=0,T=!1;s.innerHTML=`
    <div class="armory-toast hidden" data-ref="toast"></div>
    <div data-ref="root"></div>
  `;const C=s.querySelector('[data-ref="root"]'),M=s.querySelector('[data-ref="toast"]');function I(N){M.textContent=N,M.classList.remove("hidden"),S&&window.clearTimeout(S),S=window.setTimeout(()=>M.classList.add("hidden"),2600)}async function y(N){const l=a.buildShareUrl(N);try{await navigator.clipboard.writeText(l),I(`Link de ${N} copiado! Compartilhe com outros jogadores.`)}catch{window.prompt("Copie o link compartilhável:",l)}}function A(){w?.(),w=null;const N=m.length>0?m.length:a.characterCount;C.innerHTML=`
      <div class="section-header-row">
        <div>
          <span class="eyebrow-pill">Perfil do Navegador</span>
          <h2>Minha Conta</h2>
        </div>
      </div>

      <div class="account-grid">
        <article class="glass-panel account-profile-card">
          <div class="account-avatar-row">
            ${e.avatarUrl?`<img class="account-avatar" src="${j(e.avatarUrl)}" alt="${j(e.displayName)}" referrerpolicy="no-referrer" />`:`<div class="account-avatar account-avatar-fallback">${j(d)}</div>`}
            <div>
              <h3>${j(e.displayName)}</h3>
              <span class="badge ${e.provider==="discord"?"badge-blue":"badge-gold"}">
                Conectado via ${r}
              </span>
              ${e.isAdmin?`<span class="badge badge-gold" style="margin-left:6px;">👑 ADMIN · GM ${e.gmLevel}</span>`:""}
            </div>
          </div>

          <dl class="account-dl">
            <div>
              <dt>Conta de Jogo Vinculada</dt>
              <dd>${j(e.gameAccount)}</dd>
            </div>
            ${e.email?`<div><dt>E-mail</dt><dd>${j(e.email)}</dd></div>`:""}
            <div>
              <dt>Seus Personagens</dt>
              <dd>${N}</dd>
            </div>
          </dl>

          <div class="account-actions">
            <button type="button" class="btn btn-primary" data-action="play">Jogar Agora</button>
            ${e.isAdmin&&a.onOpenAdmin?'<button type="button" class="btn btn-admin" data-action="admin">🛡️ Painel Admin</button>':""}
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
            <span>${j(a.status.detail)}</span>
          </div>

          <dl class="account-dl">
            <div>
              <dt>Servidor</dt>
              <dd>${j(a.config.serverName)}</dd>
            </div>
            <div>
              <dt>Latência (Ping)</dt>
              <dd>${a.pingMs>0?`${a.pingMs} ms (WebSocket)`:a.status.latencyMs!==null?`${a.status.latencyMs} ms (HTTP)`:"--"}</dd>
            </div>
            <div>
              <dt>Gateway API</dt>
              <dd class="mono-sm">${j(a.config.apiBaseUrl||"Não configurado")}</dd>
            </div>
          </dl>
        </article>
      </div>

      <!-- Integrated "Meus Personagens" inside Conta -->
      <div class="account-chars-section">
        <div class="section-header-row" style="margin-bottom: 12px;">
          <div>
            <span class="eyebrow-pill">Somente Seus Personagens · Preview 3D Compartilhável</span>
            <h2>⚔️ Meus Personagens</h2>
          </div>
        </div>

        ${p?'<div class="glass-panel armory-loading">Carregando seus personagens...</div>':c?`<div class="glass-panel armory-empty">Não foi possível carregar seus personagens: ${j(c)}</div>`:m.length===0?`<div class="glass-panel armory-empty">
                    <p>Você ainda não possui personagens criados nesta conta.</p>
                    <button type="button" class="btn btn-primary btn-sm" data-action="go-play-create">▶ Entrar no Jogo para Criar</button>
                  </div>`:`<div class="armory-grid">
                    ${m.map(l=>`
                      <article class="armory-card${l.online?" is-online":""}" data-char-card="${j(l.name)}">
                        <div class="armory-card-head">
                          <div class="armory-avatar-wrap">
                            <img class="armory-head-img" data-head-icon="${l.race.id}" alt="${j(l.name)}" />
                            <span class="armory-lv-badge">Nv.${l.level}</span>
                          </div>
                          <div class="armory-card-title">
                            <div class="armory-name-row">
                              <h3>${j(l.name)}</h3>
                              <span class="armory-state-pill ${l.online?"on":"off"}">${l.online?"Online":"Offline"}</span>
                            </div>
                            <div class="armory-sub">${j(l.job)} · ${j(l.race.name)}${l.guildName?` · 🛡️ ${j(l.guildName)}`:""}</div>
                            <div class="armory-map-tag">📍 ${j(l.mapLabel)} (${l.x}, ${l.y})</div>
                          </div>
                        </div>

                        <div class="armory-card-bars">
                          <div class="armory-bar-row">
                            <span>HP</span>
                            <div class="armory-bar"><div class="armory-bar-fill hp" style="width:${l.stats.hpPct}%"></div></div>
                            <strong>${ie(l.stats.hp)} / ${ie(l.stats.maxHp)}</strong>
                          </div>
                          <div class="armory-bar-row">
                            <span>SP</span>
                            <div class="armory-bar"><div class="armory-bar-fill sp" style="width:${l.stats.spPct}%"></div></div>
                            <strong>${ie(l.stats.sp)} / ${ie(l.stats.maxSp)}</strong>
                          </div>
                        </div>

                        <div class="armory-card-stats">
                          <span><small>ATQ</small><strong>${l.stats.combat.minAtk}-${l.stats.combat.maxAtk}</strong></span>
                          <span><small>DEF</small><strong>${l.stats.combat.def}</strong></span>
                          <span><small>EQUIP</small><strong>${l.equippedCount}/14</strong></span>
                          <span><small>OURO</small><strong>${ie(l.gold)}</strong></span>
                        </div>

                        <div class="armory-card-foot">
                          <span class="armory-seen">Salvo: ${ca(l.lastSeen)}</span>
                          <div class="armory-card-actions">
                            <button type="button" class="btn btn-ghost btn-xs" data-copy-char="${j(l.name)}" title="Copiar link compartilhável">🔗 Link</button>
                            <button type="button" class="btn btn-primary btn-xs" data-open-char="${j(l.name)}">Ficha 3D →</button>
                          </div>
                        </div>
                      </article>
                    `).join("")}
                  </div>`}
      </div>
    `,C.querySelectorAll("img[data-head-icon]").forEach(l=>{const q=Number(l.dataset.headIcon)||1,$=Math.max(1,Math.min(4,q));he(a.config.apiBaseUrl,`texture/ui/HEAD/${$}.tga`).then(V=>{V&&!T&&(l.src=V)})}),C.querySelector('[data-action="play"]')?.addEventListener("click",a.onGoPlay),C.querySelector('[data-action="go-play-create"]')?.addEventListener("click",()=>a.onLaunchGame()),C.querySelector('[data-action="admin"]')?.addEventListener("click",()=>a.onOpenAdmin?.()),C.querySelector('[data-action="logout"]')?.addEventListener("click",a.onLogout),C.querySelector('[data-action="refresh"]')?.addEventListener("click",a.onRefreshStatus),C.querySelectorAll("[data-copy-char]").forEach(l=>{l.addEventListener("click",q=>{q.stopPropagation();const $=l.dataset.copyChar;$&&y($)})}),C.querySelectorAll("[data-open-char]").forEach(l=>{l.addEventListener("click",q=>{q.stopPropagation();const $=l.dataset.openChar;$&&P($,!0)})}),C.querySelectorAll("[data-char-card]").forEach(l=>{l.addEventListener("click",()=>{const q=l.dataset.charCard;q&&P(q,!0)})})}function P(N,l){b=N,l&&a.onSelectChar?.(N);const q=m.find($=>$.name.toLowerCase()===N.toLowerCase());if(q){F(q);return}w?.(),w=null,C.innerHTML=`<div class="glass-panel armory-loading">Carregando ficha 3D de <strong>${j(N)}</strong>...</div>`,t.getCharacter(N).then($=>{T||b?.toLowerCase()!==N.toLowerCase()||F($)}).catch($=>{T||(C.innerHTML=`
          <div class="glass-panel armory-empty">
            <p><strong>Personagem não encontrado:</strong> ${j(N)}</p>
            <p class="muted">${j($.message)}</p>
            <button type="button" class="btn btn-primary btn-sm" data-act="back-acc">← Voltar para Minha Conta</button>
          </div>
        `,C.querySelector('[data-act="back-acc"]')?.addEventListener("click",()=>{b=null,a.onSelectChar?.(null),A()}))})}function F(N){w?.(),w=da(C,{apiBaseUrl:a.config.apiBaseUrl,character:N,buildShareUrl:a.buildShareUrl,backLabel:"← Voltar para Minha Conta",onBack:()=>{b=null,a.onSelectChar?.(null),A()},onLaunchGame:a.status.online?l=>a.onLaunchGame(l):void 0,onToast:I})}b?P(b,!1):A();const D=a.auth.sessionToken;return D?t.listMyCharacters(D).then(N=>{if(!T)if(m=N.characters||[],p=!1,c=null,b){const l=m.find(q=>q.name.toLowerCase()===b.toLowerCase());l&&F(l)}else A()}).catch(N=>{T||(p=!1,c=N.message,b||A())}):(p=!1,b||A()),{element:s,dispose(){T=!0,S&&window.clearTimeout(S),w?.(),w=null}}}function j(a){return String(a??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}const Ga=[{label:"Argent City",map:"garner",x:222300,y:278500},{label:"Shaitan City",map:"magicsea",x:84e3,y:359300},{label:"Icicle Castle",map:"darkblue",x:131800,y:51e3},{label:"Arquipélago",map:"arquipelago",x:68700,y:68700}];function h(a){return String(a??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function z(a){if(!a)return"—";const e=new Date(a);return Number.isNaN(e.getTime())?String(a).slice(0,19).replace("T"," "):e.toLocaleString("pt-BR",{day:"2-digit",month:"2-digit",year:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit"})}function aa(a){const e=Math.max(0,Math.floor(a||0)),t=Math.floor(e/3600),s=Math.floor(e%3600/60);return t>0?`${t}h ${s}m`:s>0?`${s}m ${e%60}s`:`${e}s`}function Oa(a){const e=document.createElement("section");e.className="portal-section admin-section";let t=a.initialSubTab||"overview",s=null,r=[],d="",m="all",p=null,c=null,b="logins",w="all",S="",T="",C="",M=null,I=null,y=[],A=null,P="",F=[],D=0,N=0;e.innerHTML=`
    <div class="admin-topbar glass-panel">
      <div class="admin-title-block">
        <span class="eyebrow-pill">Central de Comando · GM &amp; Operações</span>
        <h2>🛡️ Painel Administrativo</h2>
        <p class="muted">Logado como <strong>${h(a.user.displayName)}</strong> (<code class="mono-sm">${h(a.user.gameAccount)}</code> · GM ${a.user.gmLevel})</p>
      </div>
      <div class="admin-topbar-actions">
        <button type="button" class="btn btn-ghost btn-sm" data-act="refresh-all">↻ Atualizar</button>
      </div>
    </div>

    <div class="admin-subnav" role="tablist">
      <button type="button" class="admin-subtab${t==="overview"?" active":""}" data-sub="overview">📊 Visão Geral</button>
      <button type="button" class="admin-subtab${t==="players"?" active":""}" data-sub="players">👥 Jogadores &amp; Contas</button>
      <button type="button" class="admin-subtab${t==="debug"?" active":""}" data-sub="debug">⚡ Rates &amp; Debug</button>
      <button type="button" class="admin-subtab${t==="logs"?" active":""}" data-sub="logs">📜 Logs Gerais &amp; Jogador</button>
      <button type="button" class="admin-subtab${t==="server"?" active":""}" data-sub="server">🖥️ Servidor</button>
      <button type="button" class="admin-subtab${t==="announcements"?" active":""}" data-sub="announcements">📢 Anúncios</button>
    </div>

    <div class="admin-toast hidden" data-ref="toast"></div>
    <div class="admin-stage" data-ref="stage">
      <div class="glass-panel admin-loading">Carregando telemetria do servidor...</div>
    </div>
  `;const l=e.querySelector('[data-ref="stage"]'),q=e.querySelector('[data-ref="toast"]');function $(i,o="ok"){q.textContent=i,q.className=`admin-toast ${o}`,N&&window.clearTimeout(N),N=window.setTimeout(()=>{q.classList.add("hidden")},4200)}function V(i){t=i,e.querySelectorAll("[data-sub]").forEach(o=>{o.classList.toggle("active",o.dataset.sub===i)}),a.onSubTabChange?.(i),R()}e.querySelectorAll("[data-sub]").forEach(i=>{i.addEventListener("click",()=>{const o=i.dataset.sub;o&&V(o)})}),e.querySelector('[data-act="refresh-all"]')?.addEventListener("click",()=>{R()});async function R(){try{if(t==="overview")s=await a.api.getOverview(),Y();else if(t==="players")r=(await a.api.listPlayers(d,m)).players||[],p&&(c=await a.api.getPlayerDetail(p).catch(()=>null)),K();else if(t==="debug"){const[i,o,n]=await Promise.all([a.api.getServerRates(),a.api.listPlayers("","all"),a.api.searchGameItems(P,24)]);A=i.rates,r=o.players||[],F=n.items||[],ne()}else t==="logs"?(w==="player"?C.trim()&&(I=await a.api.getPlayerLogs(C.trim())):(M=await a.api.getGeneralLogs({source:w,file:S,q:T,limit:150}),!S&&M.serverFiles?.length&&(S=M.serverFiles[0].id)),se()):t==="server"?(s=await a.api.getOverview(),le()):t==="announcements"&&(y=(await a.api.listAnnouncements()).announcements||[],Z())}catch(i){const o=i instanceof Error?i.message:String(i);$(`Erro: ${o}`,"err"),l.innerHTML=`<div class="glass-panel admin-error-box">⚠️ ${h(o)}</div>`}}async function f(i){p=i,b="logins",t="players",e.querySelectorAll("[data-sub]").forEach(o=>{o.classList.toggle("active",o.dataset.sub==="players")});try{const[o,n]=await Promise.all([a.api.listPlayers(d,m),a.api.getPlayerDetail(i)]);r=o.players||[],c=n,K()}catch(o){$(`Erro ao carregar dossiê: ${o instanceof Error?o.message:String(o)}`,"err")}}function Y(){const i=s;if(!i)return;const o=i.processes.reduce((n,v)=>n+(v.ramMb||0),0);l.innerHTML=`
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
          <strong>${aa(i.gateway.uptimeSec)}</strong>
          <small>RAM ${i.gateway.rssMb} MB · ${h(i.gateway.nodeVersion)}</small>
        </div>
      </div>

      <div class="admin-two-col">
        <article class="glass-panel admin-card">
          <div class="admin-card-head">
            <h3>🟢 Jogadores Online Agora (${i.onlinePlayers.length})</h3>
          </div>
          ${i.onlinePlayers.length===0?'<p class="muted admin-empty">Nenhum jogador online neste momento.</p>':`<div class="admin-table-wrap">
                  <table class="admin-table">
                    <thead>
                      <tr><th>Jogador</th><th>Conta</th><th>Personagens</th><th>IP</th><th>Ações</th></tr>
                    </thead>
                    <tbody>
                      ${i.onlinePlayers.map(n=>`
                        <tr>
                          <td><strong>${h(n.displayName)}</strong> ${n.isAdmin?'<span class="badge badge-gold">ADMIN</span>':""}</td>
                          <td><code class="mono-sm">${h(n.gameAccount)}</code></td>
                          <td>${n.characters.map(v=>`${h(v.name)} (Nv.${v.level})`).join(", ")||"—"}</td>
                          <td class="mono-sm">${h(n.lastIp||"—")}</td>
                          <td class="admin-row-actions">
                            <button type="button" class="btn btn-ghost btn-xs" data-inspect="${h(n.gameAccount)}">🔍 Dossiê</button>
                            <button type="button" class="btn btn-danger btn-xs" data-quick-kick="${h(n.gameAccount)}">⚡ Kick</button>
                          </td>
                        </tr>
                      `).join("")}
                    </tbody>
                  </table>
                </div>`}
        </article>

        <article class="glass-panel admin-card">
          <div class="admin-card-head">
            <h3>🖥️ Status dos Executáveis</h3>
          </div>
          <div class="admin-proc-list">
            ${i.processes.length===0?'<p class="muted admin-empty">Nenhum processo de servidor detectado.</p>':i.processes.map(n=>`
                  <div class="admin-proc-row">
                    <div>
                      <span class="status-dot online-dot"></span>
                      <strong>${h(n.name)}.exe</strong>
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
            <h3>🛡️ Últimas Ações de Auditoria</h3>
          </div>
          <div class="admin-feed">
            ${i.recentAudit.length===0?'<p class="muted admin-empty">Nenhuma ação administrativa registrada ainda.</p>':i.recentAudit.map(n=>`
                  <div class="admin-feed-row">
                    <div class="admin-feed-head">
                      <span class="badge badge-gold">${h(n.action)}</span>
                      <span class="muted">${z(n.createdAt)}</span>
                    </div>
                    <div class="admin-feed-body">
                      <strong>${h(n.actorName||n.actorAccount)}</strong>
                      ${n.targetAccount?`→ <code class="mono-sm">${h(n.targetAccount)}</code>`:""}
                      ${n.targetChar?`(${h(n.targetChar)})`:""}
                      ${n.details?`· <span class="muted">${h(n.details)}</span>`:""}
                    </div>
                  </div>
                `).join("")}
          </div>
        </article>

        <article class="glass-panel admin-card">
          <div class="admin-card-head">
            <h3>⚡ Eventos em Tempo Real (Gateway)</h3>
          </div>
          <div class="admin-feed">
            ${i.recentEvents.length===0?'<p class="muted admin-empty">Sem eventos recentes.</p>':i.recentEvents.map(n=>`
                  <div class="admin-feed-row lvl-${h(n.level)}">
                    <div class="admin-feed-head">
                      <span class="badge badge-${n.level==="error"?"red":n.level==="warn"?"gold":"teal"}">${h(n.category)}</span>
                      <span class="muted">${z(n.ts)}</span>
                    </div>
                    <div class="admin-feed-body">${h(n.message)} ${n.ip?`<span class="muted mono-sm">(${h(n.ip)})</span>`:""}</div>
                  </div>
                `).join("")}
          </div>
        </article>
      </div>
    `,l.querySelectorAll("[data-inspect]").forEach(n=>{n.addEventListener("click",()=>{const v=n.getAttribute("data-inspect");v&&f(v)})}),l.querySelectorAll("[data-quick-kick]").forEach(n=>{n.addEventListener("click",async()=>{const v=n.getAttribute("data-quick-kick");if(v)try{await a.api.kickPlayer(v,"Kick rápido via Dashboard"),$(`Jogador ${v} desconectado com sucesso.`),R()}catch(E){$(E instanceof Error?E.message:String(E),"err")}})})}function K(){l.innerHTML=`
      <div class="glass-panel admin-toolbar">
        <input type="search" class="admin-input" data-ref="playerSearch" placeholder="Buscar por conta, nome Discord/Google, e-mail, IP ou personagem..." value="${h(d)}" />
        <div class="admin-filter-pills">
          ${["all","online","banned","admins"].map(n=>`
            <button type="button" class="admin-pill${m===n?" active":""}" data-pfilter="${n}">
              ${n==="all"?"Todos":n==="online"?"🟢 Online":n==="banned"?"🚫 Banidos":"👑 Admins/GMs"}
            </button>
          `).join("")}
        </div>
      </div>

      <div class="admin-players-layout${c?" has-detail":""}">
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
                      <tr class="${p===n.gameAccount?"row-selected":""}">
                        <td>
                          ${n.banned?'<span class="badge badge-red">BANIDO</span>':n.online?'<span class="badge badge-teal">ONLINE</span>':'<span class="badge badge-muted">Offline</span>'}
                        </td>
                        <td>
                          <div class="admin-player-cell">
                            <strong>${h(n.displayName)}</strong>
                            <span class="mono-sm muted">${h(n.gameAccount)} · ${h(n.provider)}</span>
                          </div>
                        </td>
                        <td>
                          <span class="badge ${n.isAdmin?"badge-gold":n.role==="mod"?"badge-blue":"badge-muted"}">
                            ${n.role.toUpperCase()} · GM ${n.gmLevel}
                          </span>
                        </td>
                        <td>
                          ${n.characters.length>0?n.characters.map(v=>`<span class="admin-char-chip${v.deleted?" deleted":""}">${h(v.name)} <small>Nv.${v.level}</small></span>`).join(" "):'<span class="muted">—</span>'}
                        </td>
                        <td class="muted">${z(n.lastLogin)}</td>
                        <td class="admin-row-actions">
                          <button type="button" class="btn btn-primary btn-xs" data-open-dossier="${h(n.gameAccount)}">Gerenciar</button>
                        </td>
                      </tr>
                    `).join("")}
              </tbody>
            </table>
          </div>
        </article>

        ${c?ae(c):""}
      </div>
    `;const i=l.querySelector('[data-ref="playerSearch"]');let o=0;i?.addEventListener("input",()=>{d=i.value,window.clearTimeout(o),o=window.setTimeout(()=>void R(),260)}),l.querySelectorAll("[data-pfilter]").forEach(n=>{n.addEventListener("click",()=>{m=n.dataset.pfilter||"all",R()})}),l.querySelectorAll("[data-open-dossier]").forEach(n=>{n.addEventListener("click",()=>{const v=n.getAttribute("data-open-dossier");v&&f(v)})}),c&&te(c)}function ae(i){const o=i.player;return`
      <aside class="glass-panel admin-dossier">
        <div class="admin-card-head">
          <div>
            <h3>👤 ${h(o.displayName)}</h3>
            <span class="mono-sm muted">${h(o.gameAccount)} · ${h(o.provider)} · ID #${o.accountId}</span>
          </div>
          <button type="button" class="btn btn-ghost btn-xs" data-act="close-dossier">✖</button>
        </div>

        <div class="admin-dossier-meta">
          <div><span>Status</span><strong>${o.banned?"🚫 BANIDO":o.online?"🟢 ONLINE":"Offline"}</strong></div>
          <div><span>Último IP</span><strong class="mono-sm">${h(o.lastIp||"—")}</strong></div>
          <div><span>Tempo Jogado</span><strong>${aa(o.totalPlaySeconds)}</strong></div>
          <div><span>IMP / Crédito</span><strong>${o.imp} / ${o.credit}</strong></div>
          ${o.email?`<div><span>E-mail</span><strong class="mono-sm">${h(o.email)}</strong></div>`:""}
          ${o.banReason?`<div><span>Motivo Ban</span><strong style="color:#ff9aa6">${h(o.banReason)}</strong></div>`:""}
        </div>

        <div class="admin-box">
          <h4>👑 Cargo &amp; Permissão de Admin / GM</h4>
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
          <h4>⚖️ Moderação Imediata</h4>
          <input type="text" class="admin-input" data-ref="modReason" placeholder="Motivo do kick ou banimento (opcional)" value="${h(o.banReason||"")}" />
          <div class="admin-mod-buttons">
            <button type="button" class="btn btn-ghost btn-xs" data-act="kick-player">⚡ Kickar Agora</button>
            <button type="button" class="btn btn-ghost btn-xs" data-act="unlock-player">🔓 Destravar Sessão</button>
            ${o.banned?'<button type="button" class="btn btn-primary btn-xs" data-act="unban-player">✅ Desbanir Conta</button>':'<button type="button" class="btn btn-danger btn-xs" data-act="ban-player">🚫 Banir Conta</button>'}
          </div>
        </div>

        <div class="admin-box">
          <h4>⚔️ Personagens (${o.characters.length})</h4>
          ${o.characters.length===0?'<p class="muted">Nenhum personagem nesta conta.</p>':o.characters.map(n=>X(n)).join("")}
        </div>

        <div class="admin-box">
          <div class="admin-card-head" style="margin-bottom:8px;">
            <h4>📋 Logs Individuais do Jogador</h4>
            <div class="admin-filter-pills">
              <button type="button" class="admin-pill${b==="logins"?" active":""}" data-dlog="logins">Logins (${i.logs.logins.length})</button>
              <button type="button" class="admin-pill${b==="audit"?" active":""}" data-dlog="audit">Auditoria (${i.logs.audit.length})</button>
              <button type="button" class="admin-pill${b==="server"?" active":""}" data-dlog="server">Servidor (${i.logs.serverFiles.length+i.logs.gateway.length})</button>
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
          <strong>${h(i.name)}</strong>
          <span class="badge badge-teal">${h(i.job)} · Nv.${i.level}</span>
          ${i.deleted?'<span class="badge badge-red">DELETADO</span>':""}
        </div>
        <div class="muted mono-sm" style="margin-bottom:6px;">
          Mapa: ${h(i.map)} (${i.x}, ${i.y}) · Ouro: ${Number(i.gold).toLocaleString("pt-BR")} · IMP: ${i.imp} · AP/TP: ${i.ap}/${i.tp}
        </div>
        <div class="admin-tp-bar">
          ${Ga.map(o=>`<button type="button" class="admin-tp-btn" data-tp-char="${i.id}" data-tp-map="${o.map}" data-tp-x="${o.x}" data-tp-y="${o.y}">📍 ${o.label}</button>`).join("")}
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
          ${i.deleted?`<button type="button" class="btn btn-ghost btn-xs" data-restore-char="${i.id}">♻️ Restaurar Personagem</button>`:""}
        </div>
      </div>
    `}function Q(i){if(b==="logins")return i.logs.logins.length===0?'<p class="muted">Sem registros de login no SQL.</p>':i.logs.logins.map(n=>`
          <div class="admin-log-line">
            <span class="badge badge-teal">LOGIN</span>
            <span>${z(n.loginTime)} → ${n.logoutTime?z(n.logoutTime):"<strong>Ativo</strong>"}</span>
            <span class="mono-sm muted">${h(n.ip)}</span>
          </div>
        `).join("");if(b==="audit")return i.logs.audit.length===0?'<p class="muted">Sem ações administrativas nesta conta.</p>':i.logs.audit.map(n=>`
          <div class="admin-log-line">
            <span class="badge badge-gold">${h(n.action)}</span>
            <span>${z(n.createdAt)} · <strong>${h(n.actorName||n.actorAccount)}</strong>: ${h(n.details||"")}</span>
          </div>
        `).join("");const o=[...i.logs.gateway.map(n=>({tag:`GW/${n.category}`,text:`[${z(n.ts)}] ${n.message}`})),...i.logs.serverFiles.map(n=>({tag:n.file,text:n.text}))];return o.length===0?'<p class="muted">Nenhuma ocorrência encontrada nos logs dos servidores.</p>':o.map(n=>`
        <div class="admin-log-line mono-sm">
          <span class="badge badge-blue">${h(n.tag)}</span>
          <span>${h(n.text)}</span>
        </div>
      `).join("")}function te(i){const o=i.player.gameAccount,n=l.querySelector('[data-ref="roleSelect"]'),v=l.querySelector('[data-ref="gmInput"]'),E=l.querySelector('[data-ref="modReason"]');n?.addEventListener("change",()=>{v&&(n.value==="admin"?v.value="99":n.value==="mod"?v.value="50":v.value="0")}),l.querySelector('[data-act="close-dossier"]')?.addEventListener("click",()=>{p=null,c=null,K()}),l.querySelector('[data-act="save-role"]')?.addEventListener("click",async()=>{try{const x=n?.value||"user",U=Number(v?.value||0);await a.api.setPlayerRole(o,x,U),$(`Cargo de ${o} atualizado para ${x.toUpperCase()} (GM ${U}).`),await f(o)}catch(x){$(x instanceof Error?x.message:String(x),"err")}}),l.querySelector('[data-act="kick-player"]')?.addEventListener("click",async()=>{try{await a.api.kickPlayer(o,E?.value||""),$(`Jogador ${o} kickado com sucesso.`),await f(o)}catch(x){$(x instanceof Error?x.message:String(x),"err")}}),l.querySelector('[data-act="unlock-player"]')?.addEventListener("click",async()=>{try{await a.api.unlockPlayer(o),$(`Sessão de ${o} destravada (login_status=0).`),await f(o)}catch(x){$(x instanceof Error?x.message:String(x),"err")}}),l.querySelector('[data-act="ban-player"]')?.addEventListener("click",async()=>{try{await a.api.setPlayerBan(o,!0,E?.value||"Banido pela administração"),$(`Conta ${o} BANIDA e desconectada.`),await f(o)}catch(x){$(x instanceof Error?x.message:String(x),"err")}}),l.querySelector('[data-act="unban-player"]')?.addEventListener("click",async()=>{try{await a.api.setPlayerBan(o,!1,""),$(`Banimento de ${o} removido.`),await f(o)}catch(x){$(x instanceof Error?x.message:String(x),"err")}}),l.querySelectorAll("[data-tp-char]").forEach(x=>{x.addEventListener("click",async()=>{const U=Number(x.getAttribute("data-tp-char")),k=x.getAttribute("data-tp-map")||"garner",u=Number(x.getAttribute("data-tp-x")),g=Number(x.getAttribute("data-tp-y"));try{await a.api.updateCharacter(U,{map:k,x:u,y:g}),$(`Personagem #${U} teleportado para ${k} (${u}, ${g}).`),await f(o)}catch(L){$(L instanceof Error?L.message:String(L),"err")}})}),l.querySelectorAll("[data-save-char]").forEach(x=>{x.addEventListener("click",async()=>{const U=Number(x.getAttribute("data-save-char")),k=x.closest("[data-char-id]");if(!k)return;const u={};k.querySelectorAll("[data-cf]").forEach(g=>{const L=g.getAttribute("data-cf");L&&(u[L]=Number(g.value))});try{await a.api.updateCharacter(U,u),$(`Atributos do personagem #${U} atualizados no banco de dados.`),await f(o)}catch(g){$(g instanceof Error?g.message:String(g),"err")}})}),l.querySelectorAll("[data-restore-char]").forEach(x=>{x.addEventListener("click",async()=>{const U=Number(x.getAttribute("data-restore-char"));try{await a.api.updateCharacter(U,{deleted:0}),$(`Personagem #${U} restaurado.`),await f(o)}catch(k){$(k instanceof Error?k.message:String(k),"err")}})}),l.querySelectorAll("[data-dlog]").forEach(x=>{x.addEventListener("click",()=>{b=x.dataset.dlog||"logins",K()})})}function se(){const i=M?.serverFiles||[];l.innerHTML=`
      <div class="glass-panel admin-toolbar">
        <div class="admin-filter-pills">
          ${[["all","📋 Todos"],["audit","🛡️ Auditoria"],["gateway","🌐 Gateway Ao Vivo"],["logins","🔑 Logins SQL"],["server","🖥️ Arquivos .log"],["player","🔍 Por Jogador"]].map(([E,x])=>`<button type="button" class="admin-pill${w===E?" active":""}" data-lsrc="${E}">${x}</button>`).join("")}
        </div>

        <div class="admin-inline-form" style="width:100%;margin-top:8px;">
          ${w==="player"?`
                <input type="search" class="admin-input" data-ref="logsPlayerQ" placeholder="Digite a conta (ex: dc42788024bf) ou nick do personagem (ex: TesteRobert)..." value="${h(C)}" />
                <button type="button" class="btn btn-primary btn-sm" data-act="run-player-logs">Buscar Logs do Jogador</button>
              `:`
                ${w==="server"?`<select class="admin-input" data-ref="logFileSelect" style="max-width:300px;">
                        ${i.map(E=>`<option value="${h(E.id)}" ${E.id===S?"selected":""}>${h(E.id)} (${(E.sizeBytes/1024).toFixed(1)} KB)</option>`).join("")}
                      </select>`:""}
                <input type="search" class="admin-input" data-ref="logsQ" placeholder="Filtrar linhas por texto, IP, ação ou conta..." value="${h(T)}" />
                <button type="button" class="btn btn-primary btn-sm" data-act="run-logs">Filtrar</button>
                <button type="button" class="btn btn-ghost btn-sm" data-act="export-logs">⬇ Exportar .txt</button>
              `}
        </div>
      </div>

      <article class="glass-panel admin-card">
        ${re()}
      </article>
    `,l.querySelectorAll("[data-lsrc]").forEach(E=>{E.addEventListener("click",()=>{w=E.dataset.lsrc||"all",R()})});const o=l.querySelector('[data-ref="logsQ"]'),n=l.querySelector('[data-ref="logFileSelect"]'),v=l.querySelector('[data-ref="logsPlayerQ"]');n?.addEventListener("change",()=>{S=n.value,R()}),l.querySelector('[data-act="run-logs"]')?.addEventListener("click",()=>{T=o?.value||"",R()}),o?.addEventListener("keydown",E=>{E.key==="Enter"&&(T=o.value,R())}),l.querySelector('[data-act="run-player-logs"]')?.addEventListener("click",()=>{C=v?.value||"",R()}),v?.addEventListener("keydown",E=>{E.key==="Enter"&&(C=v.value,R())}),l.querySelector('[data-act="export-logs"]')?.addEventListener("click",()=>{const E=W(),x=new Blob([E],{type:"text/plain;charset=utf-8"}),U=URL.createObjectURL(x),k=document.createElement("a");k.href=U,k.download=`arquipelago-logs-${w}-${Date.now()}.txt`,k.click(),URL.revokeObjectURL(U)})}function re(){if(w==="player"){if(!I)return'<p class="muted admin-empty">Digite uma conta ou nome de personagem acima para ver todos os logs cruzados (Logins SQL + Auditoria + Gateway + Arquivos dos Servidores).</p>';const n=I;return`
        <div class="admin-card-head">
          <h3>🔍 Resultado para "${h(n.query)}" ${n.matchedAccount?`· Conta <code class="mono-sm">${h(n.matchedAccount)}</code>`:""}</h3>
        </div>
        <div class="admin-logs-stream">
          <h4 class="admin-log-group-title">🔑 Logins SQL (${n.logs.logins.length})</h4>
          ${n.logs.logins.length===0?'<p class="muted">Nenhum login encontrado.</p>':n.logs.logins.map(v=>`<div class="admin-log-line mono-sm"><span class="badge badge-teal">LOGIN</span><span>${z(v.loginTime)} → ${v.logoutTime?z(v.logoutTime):"ATIVO"} · IP ${h(v.ip)}</span></div>`).join("")}

          <h4 class="admin-log-group-title">🛡️ Auditoria (${n.logs.audit.length})</h4>
          ${n.logs.audit.length===0?'<p class="muted">Nenhuma auditoria encontrada.</p>':n.logs.audit.map(v=>`<div class="admin-log-line mono-sm"><span class="badge badge-gold">${h(v.action)}</span><span>[${z(v.createdAt)}] ${h(v.actorName||v.actorAccount)} → ${h(v.targetAccount||"")} ${h(v.details||"")}</span></div>`).join("")}

          <h4 class="admin-log-group-title">🌐 Gateway &amp; 🖥️ Arquivos dos Servidores (${n.logs.gateway.length+n.logs.serverFiles.length})</h4>
          ${n.logs.gateway.map(v=>`<div class="admin-log-line mono-sm"><span class="badge badge-blue">GW/${h(v.category)}</span><span>[${z(v.ts)}] ${h(v.message)}</span></div>`).join("")}
          ${n.logs.serverFiles.map(v=>`<div class="admin-log-line mono-sm"><span class="badge badge-muted">${h(v.file)}</span><span>${h(v.text)}</span></div>`).join("")}
        </div>
      `}const i=M;if(!i)return'<p class="muted admin-empty">Carregando logs...</p>';const o=[];return(w==="all"||w==="audit")&&o.push(`
        <h4 class="admin-log-group-title">🛡️ Auditoria Administrativa (${i.audit.length})</h4>
        ${i.audit.length===0?'<p class="muted">Nenhum registro de auditoria.</p>':i.audit.map(n=>`<div class="admin-log-line mono-sm"><span class="badge badge-gold">${h(n.action)}</span><span>[${z(n.createdAt)}] <strong>${h(n.actorName||n.actorAccount)}</strong> ${n.targetAccount?`→ ${h(n.targetAccount)}`:""} ${n.targetChar?`(${h(n.targetChar)})`:""} ${h(n.details||"")}</span></div>`).join("")}
      `),(w==="all"||w==="gateway")&&o.push(`
        <h4 class="admin-log-group-title">🌐 Gateway em Tempo Real (${i.gateway.length})</h4>
        ${i.gateway.length===0?'<p class="muted">Sem eventos de gateway.</p>':i.gateway.map(n=>`<div class="admin-log-line mono-sm"><span class="badge badge-${n.level==="error"?"red":n.level==="warn"?"gold":"teal"}">${h(n.category)}</span><span>[${z(n.ts)}] ${h(n.message)} ${n.ip?`(${h(n.ip)})`:""}</span></div>`).join("")}
      `),(w==="all"||w==="logins")&&o.push(`
        <h4 class="admin-log-group-title">🔑 Logins / Sessões SQL (${i.logins.length})</h4>
        ${i.logins.length===0?'<p class="muted">Sem logins no filtro atual.</p>':i.logins.map(n=>`<div class="admin-log-line mono-sm"><span class="badge badge-teal">${h(n.gameAccount)}</span><span>${z(n.loginTime)} → ${n.logoutTime?z(n.logoutTime):"ATIVO"} · IP ${h(n.ip)}</span></div>`).join("")}
      `),w==="server"&&o.push(`
        <h4 class="admin-log-group-title">🖥️ ${h(S||"Log do Servidor")} (${i.serverLines.length} linhas)</h4>
        ${i.serverLines.length===0?'<p class="muted">Arquivo vazio ou sem correspondências.</p>':i.serverLines.map(n=>`<div class="admin-log-line mono-sm"><span>${h(n.text)}</span></div>`).join("")}
      `),`<div class="admin-logs-stream">${o.join("")}</div>`}function W(){const i=M;if(!i)return"";const o=[];for(const n of i.audit)o.push(`[AUDIT] [${n.createdAt}] ${n.action} ${n.actorAccount} -> ${n.targetAccount||""} ${n.details||""}`);for(const n of i.gateway)o.push(`[GW/${n.category}] [${n.ts}] ${n.message}`);for(const n of i.logins)o.push(`[LOGIN] ${n.gameAccount} ${n.loginTime} -> ${n.logoutTime||"ACTIVE"} IP=${n.ip}`);for(const n of i.serverLines)o.push(`[${n.file}] ${n.text}`);return o.join(`
`)}function le(){const i=s;i&&(l.innerHTML=`
      <div class="admin-two-col">
        <article class="glass-panel admin-card">
          <div class="admin-card-head">
            <h3>🖥️ Processos do Servidor Ativos (${i.processes.length})</h3>
          </div>
          <div class="admin-table-wrap">
            <table class="admin-table">
              <thead><tr><th>Processo</th><th>PID</th><th>RAM</th><th>CPU</th><th>Iniciado</th></tr></thead>
              <tbody>
                ${i.processes.map(o=>`
                  <tr>
                    <td><span class="status-dot online-dot"></span> <strong>${h(o.name)}.exe</strong></td>
                    <td class="mono-sm">${o.pid}</td>
                    <td>${o.ramMb} MB</td>
                    <td>${o.cpuSec}s</td>
                    <td class="muted">${z(o.started)}</td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        </article>

        <article class="glass-panel admin-card">
          <div class="admin-card-head">
            <h3>⚙️ Controle de Reinicialização</h3>
          </div>
          <p class="muted" style="margin:0 0 14px;">
            Todas as ações são gravadas na auditoria do sistema. Use com cuidado quando houver jogadores online.
          </p>
          <div class="admin-server-actions">
            <button type="button" class="btn btn-ghost" data-srv-act="restart_gate">↻ Reiniciar GateServer</button>
            <button type="button" class="btn btn-ghost" data-srv-act="restart_game">↻ Reiniciar GameServers (00 / 01 / 02)</button>
            <button type="button" class="btn btn-danger" data-srv-act="restart_all">⚠️ Reiniciar Stack Completa do Jogo</button>
          </div>
        </article>
      </div>
    `,l.querySelectorAll("[data-srv-act]").forEach(o=>{o.addEventListener("click",async()=>{const n=o.getAttribute("data-srv-act");if(n&&window.confirm(`Confirmar ação "${n}" no servidor do jogo?`)){o.disabled=!0;try{await a.api.controlServer(n),$(`Comando ${n} executado com sucesso.`),window.setTimeout(()=>void R(),2500)}catch(v){$(v instanceof Error?v.message:String(v),"err")}finally{o.disabled=!1}}})}))}function Z(){l.innerHTML=`
      <div class="admin-two-col">
        <article class="glass-panel admin-card">
          <div class="admin-card-head"><h3>➕ Publicar Novo Anúncio no Portal</h3></div>
          <form class="admin-ann-form" data-ref="annForm">
            <div class="admin-inline-form">
              <input type="text" class="admin-input" name="tag" placeholder="Tag (ex: EVENTO, PATCH)" value="NOVIDADE" required />
              <select class="admin-input" name="tagKind">
                <option value="gold">Dourado</option>
                <option value="teal">Turquesa</option>
                <option value="blue">Azul</option>
                <option value="red">Alerta Vermelho</option>
              </select>
              <input type="text" class="admin-input" name="dateLabel" placeholder="Data / Subtítulo" value="${h(new Date().toLocaleDateString("pt-BR"))}" />
            </div>
            <input type="text" class="admin-input" name="title" placeholder="Título do anúncio" required />
            <textarea class="admin-input admin-textarea" name="summary" rows="3" placeholder="Resumo principal..." required></textarea>
            <textarea class="admin-input admin-textarea" name="highlights" rows="3" placeholder="Destaques (1 por linha, opcional)"></textarea>
            <button type="submit" class="btn btn-primary">📢 Publicar Agora</button>
          </form>
        </article>

        <article class="glass-panel admin-card">
          <div class="admin-card-head"><h3>📰 Anúncios Publicados (${y.length})</h3></div>
          <div class="admin-feed">
            ${y.map(o=>`
              <div class="admin-feed-row">
                <div class="admin-feed-head">
                  <span><span class="badge badge-${h(o.tagKind)}">${h(o.tag)}</span> <strong>${h(o.title)}</strong></span>
                  ${o.id?`<button type="button" class="btn btn-danger btn-xs" data-del-ann="${o.id}">🗑</button>`:""}
                </div>
                <div class="admin-feed-body muted">${h(o.summary)}</div>
              </div>
            `).join("")}
          </div>
        </article>
      </div>
    `;const i=l.querySelector('[data-ref="annForm"]');i?.addEventListener("submit",async o=>{o.preventDefault();const n=new FormData(i),v=String(n.get("highlights")||"").split(/\r?\n/).map(E=>E.trim()).filter(Boolean);try{await a.api.createAnnouncement({tag:String(n.get("tag")||"NOVIDADE"),tagKind:String(n.get("tagKind")||"gold"),dateLabel:String(n.get("dateLabel")||""),title:String(n.get("title")||""),summary:String(n.get("summary")||""),highlights:v}),$("Anúncio publicado ao vivo no portal!"),await R()}catch(E){$(E instanceof Error?E.message:String(E),"err")}}),l.querySelectorAll("[data-del-ann]").forEach(o=>{o.addEventListener("click",async()=>{const n=Number(o.getAttribute("data-del-ann"));if(n)try{await a.api.deleteAnnouncement(n),$(`Anúncio #${n} removido.`),await R()}catch(v){$(v instanceof Error?v.message:String(v),"err")}})})}function ne(){const i=A||{exp:1,teamExp:1,drop:1,shipExp:1,fairyExp:1,missionGold:1,resource:1,maxLevel:80,extraExpMult:1,noDeathPenalty:!1,freeGuildCreate:!1,noticeSeq:0,noticeText:"",updatedBy:"Sistema",updatedAt:null},o=[];for(const u of r)for(const g of u.characters||[])g.deleted||o.push({id:g.id,name:g.name,level:g.level,job:g.job,account:u.gameAccount});o.sort((u,g)=>g.level-u.level||u.name.localeCompare(g.name)),!D&&o.length>0&&(D=o[0].id);const n=Math.round(i.exp*i.extraExpMult*100)/100,v=[{label:"1× Oficial",exp:1,teamExp:1,drop:1,shipExp:1,fairyExp:1,missionGold:1,resource:1,extraExpMult:1},{label:"2× Weekend",exp:2,teamExp:2,drop:1.5,shipExp:2,fairyExp:2,missionGold:2,resource:1.5,extraExpMult:1},{label:"5× Evento",exp:5,teamExp:5,drop:3,shipExp:5,fairyExp:5,missionGold:3,resource:3,extraExpMult:1},{label:"10× Fast",exp:10,teamExp:10,drop:5,shipExp:10,fairyExp:10,missionGold:5,resource:5,extraExpMult:1},{label:"50× Turbo",exp:50,teamExp:50,drop:10,shipExp:25,fairyExp:25,missionGold:10,resource:10,extraExpMult:1},{label:"100× Debug",exp:100,teamExp:100,drop:20,shipExp:50,fairyExp:50,missionGold:20,resource:20,extraExpMult:1},{label:"500× Max",exp:500,teamExp:500,drop:50,shipExp:100,fairyExp:100,missionGold:50,resource:50,extraExpMult:1}];l.innerHTML=`
      <div class="admin-two-col">
        <!-- Live Multipliers Form -->
        <article class="glass-panel admin-card">
          <div class="admin-card-head">
            <div>
              <h3>⚡ Multiplicadores do Servidor (Ao Vivo)</h3>
              <p class="muted" style="margin:2px 0 0;font-size:0.78rem">
                Hot-reload automático nos GameServers em até 5s · Última atualização: <strong>${h(i.updatedBy)}</strong> (${z(i.updatedAt)})
              </p>
            </div>
            <span class="badge badge-gold">EXP Efetivo: ${n}×</span>
          </div>

          <div class="admin-preset-bar">
            ${v.map((u,g)=>`<button type="button" class="btn btn-ghost btn-xs" data-rate-preset="${g}">${h(u.label)}</button>`).join("")}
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
                <span><strong>🛡️ Sem Penalidade de Morte</strong> <small class="muted">(0% perda de EXP ao morrer — ideal para testes/debug)</small></span>
              </label>
              <label class="admin-check-row">
                <input type="checkbox" name="freeGuildCreate"${i.freeGuildCreate?" checked":""} />
                <span><strong>🏰 Criação de Guilda Livre (Debug)</strong> <small class="muted">(dispensa nível 40, ouro e itens para testar guildas)</small></span>
              </label>
              <label class="admin-check-row">
                <input type="checkbox" name="announceInGame" checked />
                <span><strong>📢 Anunciar mudança no chat global do jogo</strong> <small class="muted">(exibe aviso dourado para todos online)</small></span>
              </label>
            </div>

            <div class="admin-inline-actions">
              <button type="submit" class="btn btn-primary">💾 Aplicar Rates Ao Vivo</button>
              <button type="button" class="btn btn-ghost btn-sm" data-act="reset-rates-1x">↺ Restaurar Padrão 1×</button>
            </div>
          </form>
        </article>

        <!-- Live Broadcast + Quick Character Debug Presets -->
        <div class="admin-stack-col">
          <article class="glass-panel admin-card">
            <div class="admin-card-head">
              <h3>📢 Broadcast Ao Vivo no Jogo (Notice)</h3>
              <span class="badge badge-teal">Seq #${i.noticeSeq}</span>
            </div>
            <p class="muted" style="font-size:0.8rem;margin:0 0 8px">
              Envia um aviso global dourado instantâneo dentro do mundo do jogo para todos os jogadores online.
            </p>
            <form class="admin-inline-form" data-ref="broadcastForm">
              <input type="text" name="message" class="admin-input" placeholder="Ex: Evento 10x EXP ativado por 2 horas! Bom jogo!" maxlength="200" required style="flex:1" />
              <button type="submit" class="btn btn-primary btn-sm">Enviar Notice</button>
            </form>
            ${i.noticeText?`<div class="muted" style="font-size:0.74rem;margin-top:6px">Último notice: <code>${h(i.noticeText)}</code></div>`:""}
          </article>

          <article class="glass-panel admin-card">
            <div class="admin-card-head">
              <h3>🧪 Presets Rápidos de Debug por Personagem</h3>
            </div>
            <p class="muted" style="font-size:0.8rem;margin:0 0 8px">
              Aplique ajustes instantâneos em qualquer personagem para testar classes, builds ou economia (reentre com o personagem se ele estiver online).
            </p>
            <div class="admin-inline-form" style="margin-bottom:10px">
              <select class="admin-input" data-ref="debugCharSelect" style="flex:1">
                ${o.length===0?'<option value="0">Nenhum personagem disponível</option>':o.map(u=>`<option value="${u.id}"${u.id===D?" selected":""}>${h(u.name)} — Nv.${u.level} ${h(u.job)} (${h(u.account)})</option>`).join("")}
              </select>
            </div>
            <div class="admin-debug-preset-grid">
              <button type="button" class="btn btn-primary btn-xs" data-debug-preset="boost_lv80">⚡ Boost Teste Lv80 + 10M + 999 IMP</button>
              <button type="button" class="btn btn-ghost btn-xs" data-debug-preset="add_10_levels">🎓 +10 Níveis (+15 AP / +10 TP)</button>
              <button type="button" class="btn btn-ghost btn-xs" data-debug-preset="add_1m_gold">💰 +1.000.000 Ouro</button>
              <button type="button" class="btn btn-ghost btn-xs" data-debug-preset="add_500_imp">💎 +500 IMP</button>
              <button type="button" class="btn btn-ghost btn-xs" data-debug-preset="full_hp_sp">❤️ Full HP / SP</button>
              <button type="button" class="btn btn-danger btn-xs" data-debug-preset="reset_stats_refund_ap">🔄 Resetar Atributos (Devolver AP)</button>
            </div>
          </article>
        </div>
      </div>

      <!-- ItemInfo.txt Search & GM Command Helper -->
      <article class="glass-panel admin-card" style="margin-top:14px">
        <div class="admin-card-head">
          <div>
            <h3>🔍 Buscador de Itens &amp; Comandos GM (ItemInfo.txt)</h3>
            <p class="muted" style="font-size:0.78rem;margin:2px 0 0">Busque qualquer item por ID ou nome e copie o comando GM <code>&amp;make ID QTD</code> para spawnar dentro do jogo.</p>
          </div>
          <div class="admin-inline-form">
            <input type="search" class="admin-input" data-ref="itemSearchInput" placeholder="Buscar item (ex: Sword, 831, Fairy)..." value="${h(P)}" />
            <button type="button" class="btn btn-primary btn-xs" data-act="search-items">Buscar</button>
          </div>
        </div>
        <div class="admin-items-grid" data-ref="itemsGrid">
          ${F.map(u=>`
            <div class="admin-item-card">
              <div class="admin-item-ico"><img data-gm-icon="${h(u.icon)}" alt="" /></div>
              <div class="admin-item-meta">
                <strong>#${u.id} · ${h(u.name)}</strong>
                <small class="muted">Nv.${u.needLv} · ${Number(u.price||0).toLocaleString("pt-BR")} G</small>
              </div>
              <button type="button" class="btn btn-ghost btn-xs" data-copy-make="${u.id}" title="Copiar comando GM">&amp;make</button>
            </div>
          `).join("")}
        </div>
      </article>
    `,a.apiBaseUrl&&l.querySelectorAll("img[data-gm-icon]").forEach(u=>{oa(u,a.apiBaseUrl,u.dataset.gmIcon||"")});const E=l.querySelector('[data-ref="ratesForm"]');l.querySelectorAll("[data-rate-preset]").forEach(u=>{u.addEventListener("click",()=>{const g=v[Number(u.dataset.ratePreset)];if(!(!g||!E)){for(const[L,H]of Object.entries(g)){if(L==="label")continue;const oe=E.elements.namedItem(L);oe&&(oe.value=String(H))}$(`Preset "${g.label}" preenchido! Clique em "Aplicar Rates Ao Vivo" para ativar.`)}})}),E?.addEventListener("submit",async u=>{u.preventDefault();const g=new FormData(E);try{const L=await a.api.updateServerRates({exp:Number(g.get("exp")),teamExp:Number(g.get("teamExp")),drop:Number(g.get("drop")),shipExp:Number(g.get("shipExp")),fairyExp:Number(g.get("fairyExp")),missionGold:Number(g.get("missionGold")),resource:Number(g.get("resource")),extraExpMult:Number(g.get("extraExpMult")),maxLevel:Number(g.get("maxLevel")),noDeathPenalty:g.get("noDeathPenalty")==="on",freeGuildCreate:g.get("freeGuildCreate")==="on",announceInGame:g.get("announceInGame")==="on"});A=L.rates,$(`Rates atualizados ao vivo! (EXP ${L.rates.exp}× · Drop ${L.rates.drop}×)`),ne()}catch(L){$(L instanceof Error?L.message:String(L),"err")}}),l.querySelector('[data-act="reset-rates-1x"]')?.addEventListener("click",async()=>{try{A=(await a.api.updateServerRates({exp:1,teamExp:1,drop:1,shipExp:1,fairyExp:1,missionGold:1,resource:1,extraExpMult:1,maxLevel:80,noDeathPenalty:!1,freeGuildCreate:!1,announceInGame:!0})).rates,$("Rates restaurados para o padrão 1× oficial!"),ne()}catch(u){$(u instanceof Error?u.message:String(u),"err")}});const x=l.querySelector('[data-ref="broadcastForm"]');x?.addEventListener("submit",async u=>{u.preventDefault();const g=new FormData(x),L=String(g.get("message")||"").trim();if(L)try{const H=await a.api.sendLiveBroadcast(L);A&&(A.noticeSeq=H.noticeSeq,A.noticeText=H.message),$(`Broadcast #${H.noticeSeq} enviado para os GameServers!`),ne()}catch(H){$(H instanceof Error?H.message:String(H),"err")}});const U=l.querySelector('[data-ref="debugCharSelect"]');U?.addEventListener("change",()=>{D=Number(U.value)||0}),l.querySelectorAll("[data-debug-preset]").forEach(u=>{u.addEventListener("click",async()=>{const g=u.dataset.debugPreset;if(!D){$("Selecione um personagem primeiro.","err");return}u.disabled=!0;try{await a.api.applyDebugCharPreset(D,g),$(`Preset "${g}" aplicado ao personagem #${D}!`),await R()}catch(L){$(L instanceof Error?L.message:String(L),"err")}finally{u.disabled=!1}})});const k=async()=>{P=l.querySelector('[data-ref="itemSearchInput"]')?.value.trim()||"";try{F=(await a.api.searchGameItems(P,24)).items||[],ne()}catch(g){$(g instanceof Error?g.message:String(g),"err")}};l.querySelector('[data-act="search-items"]')?.addEventListener("click",()=>void k()),l.querySelector('[data-ref="itemSearchInput"]')?.addEventListener("keydown",u=>{u.key==="Enter"&&(u.preventDefault(),k())}),l.querySelectorAll("[data-copy-make]").forEach(u=>{u.addEventListener("click",async()=>{const g=`&make ${u.dataset.copyMake} 1`;try{await navigator.clipboard.writeText(g),$(`Comando "${g}" copiado! Cole no chat do jogo com sua conta GM.`)}catch{window.prompt("Comando GM:",g)}})})}return R(),e}class ja{constructor(e,t){this.apiBaseUrl=e,this.getToken=t}async request(e,t={}){const s=this.getToken();if(!s)throw new Error("Sessão de administrador não encontrada.");const r={Authorization:`Bearer ${s}`,...t.headers};t.body&&!r["Content-Type"]&&(r["Content-Type"]="application/json");const d=await fetch(`${this.apiBaseUrl}${e}`,{...t,headers:r,cache:"no-store"}),m=await d.json().catch(()=>({}));if(!d.ok)throw new Error(String(m.error??`HTTP ${d.status}`));return m}getOverview(){return this.request("/api/admin/overview")}listPlayers(e="",t="all"){const s=new URLSearchParams;return e&&s.set("q",e),t&&s.set("filter",t),this.request(`/api/admin/players?${s.toString()}`)}getPlayerDetail(e){return this.request(`/api/admin/players/${encodeURIComponent(e)}`)}setPlayerRole(e,t,s){return this.request(`/api/admin/players/${encodeURIComponent(e)}/role`,{method:"POST",body:JSON.stringify({role:t,gmLevel:s})})}setPlayerBan(e,t,s=""){return this.request(`/api/admin/players/${encodeURIComponent(e)}/ban`,{method:"POST",body:JSON.stringify({banned:t,reason:s})})}kickPlayer(e,t=""){return this.request(`/api/admin/players/${encodeURIComponent(e)}/kick`,{method:"POST",body:JSON.stringify({reason:t})})}unlockPlayer(e){return this.request(`/api/admin/players/${encodeURIComponent(e)}/unlock`,{method:"POST",body:JSON.stringify({})})}updateCharacter(e,t){return this.request(`/api/admin/characters/${e}/update`,{method:"POST",body:JSON.stringify(t)})}getGeneralLogs(e={}){const t=new URLSearchParams;return e.source&&t.set("source",e.source),e.file&&t.set("file",e.file),e.q&&t.set("q",e.q),e.limit&&t.set("limit",String(e.limit)),this.request(`/api/admin/logs/general?${t.toString()}`)}getPlayerLogs(e){return this.request(`/api/admin/logs/player/${encodeURIComponent(e)}`)}controlServer(e){return this.request("/api/admin/server/control",{method:"POST",body:JSON.stringify({action:e})})}listAnnouncements(){return this.request("/api/admin/announcements")}createAnnouncement(e){return this.request("/api/admin/announcements",{method:"POST",body:JSON.stringify(e)})}deleteAnnouncement(e){return this.request(`/api/admin/announcements/${e}`,{method:"DELETE"})}getServerRates(){return this.request("/api/admin/rates")}updateServerRates(e){return this.request("/api/admin/rates",{method:"POST",body:JSON.stringify(e)})}sendLiveBroadcast(e){return this.request("/api/admin/debug/broadcast",{method:"POST",body:JSON.stringify({message:e})})}applyDebugCharPreset(e,t){return this.request("/api/admin/debug/char-preset",{method:"POST",body:JSON.stringify({charId:e,preset:t})})}searchGameItems(e,t=40){const s=new URLSearchParams({q:e,limit:String(t)});return this.request(`/api/admin/debug/items?${s.toString()}`)}}async function Fa(a){if(!a)return[];const e=await fetch(`${a}/api/announcements`,{cache:"no-store"});if(!e.ok)return[];const t=await e.json();return Array.isArray(t.announcements)?t.announcements:[]}const _a=[{tag:"NOVIDADE",tagKind:"gold",dateLabel:"Beta Aberto · 2026",title:"Arquipélago DX9 agora jogável direto do navegador!",summary:"Lançamos o Portal Web e o Cliente Nativo C++ em WebAssembly + WebGL 2 para PC, Android e iOS. Entre com um toque usando Google ou Discord sem baixar instaladores.",highlights:["HUD móvel nativo com joystick 360°, arco de habilidades, poções e menus otimizados","Editor livre de HUD no PC e no celular (posição, tamanho até 220% e rotação horizontal/vertical)","Desempenho suave em 60 FPS com streaming de assets sob demanda"]},{tag:"CROSS-PLAY",tagKind:"teal",dateLabel:"Servidor Unificado",title:"Mesmo mundo entre Cliente PC DX9 e Web Mobile",summary:"Todos os jogadores compartilham exatamente o mesmo servidor oficial em tempo real. Personagens, níveis, equipamentos, chat, missões e combates são sincronizados.",highlights:["Encontre amigos do cliente Windows diretamente em Argent City, Shaitan e Icicle","Chat minimalista, padrão ou imersivo e controle moderno WASD no PC","Keepalive em segundo plano para manter sua sessão estável"]}];function de(a){return String(a??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function Ha(a=""){const e=document.createElement("section");e.className="portal-section";const t=s=>{const r=e.querySelector('[data-ref="newsGrid"]');r&&(r.innerHTML=s.map(d=>`
        <article class="glass-panel news-card">
          <div class="news-meta">
            <span class="badge badge-${de(d.tagKind||"gold")}">${de(d.tag)}</span>
            <span class="muted">${de(d.dateLabel||"")}</span>
          </div>
          <h3>${de(d.title)}</h3>
          <p class="news-summary">${de(d.summary)}</p>
          ${d.highlights?.length?`<ul class="news-list">${d.highlights.map(m=>`<li>${de(m)}</li>`).join("")}</ul>`:""}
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
  `,t(_a),a&&Fa(a).then(s=>{s.length>0&&t(s)}).catch(()=>{}),e}const ta={garner:"Argent City",magicsea:"Shaitan City",darkblue:"Icicle Castle",arquipelago:"Arquipélago",lonetower:"Lone Tower",darkswamp:"Dark Swamp"};function J(a){return String(a??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function za(a){const e=document.createElement("section");e.className="portal-section play-hub-section";const t=a.user.characters||[],s=a.user.provider==="discord"?"Discord":"Google";let r=null;e.innerHTML=`
    <div class="play-hero glass-panel">
      <div class="play-hero-content">
        <div class="play-hero-badges">
          <span class="eyebrow-pill">WebAssembly + WebGL 2 Nativo</span>
          ${a.user.isAdmin?'<span class="badge badge-gold">👑 Administrador</span>':""}
        </div>
        <h1>Pronto para zarpar, ${J(a.user.displayName)}!</h1>
        <p class="muted">
          Sua sessão via <strong>${s}</strong> (<code class="mono-sm">${J(a.user.gameAccount)}</code>) já está autenticada no portal.
          Ao clicar em <strong>Entrar no Jogo</strong>, o cliente 3D carrega direto no servidor sem precisar fazer login novamente.
        </p>

        <div class="auth-status-banner ${a.status.online?"online":"offline"}" style="margin: 14px 0 18px;">
          <span class="status-dot"></span>
          <span>${J(a.status.detail)}${a.status.latencyMs!==null?` · ${a.status.latencyMs} ms`:""}</span>
        </div>

        <div class="play-hero-actions">
          <button type="button" class="btn btn-primary btn-lg" data-action="launch-main" ${a.status.online?"":"disabled"}>
            ▶ Entrar no Arquipélago (Jogar Agora)
          </button>
          ${a.user.isAdmin&&a.onOpenAdmin?'<button type="button" class="btn btn-admin" data-action="open-admin">🛡️ Painel Admin</button>':""}
          <button type="button" class="btn btn-ghost" data-action="refresh">↻ Status</button>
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
  `;const d=e.querySelector('[data-ref="chars-slot"]');function m(){r&&r.length>0?d.innerHTML=`
        <div class="play-chars-grid">
          ${r.map(p=>`
            <article class="glass-panel play-char-card">
              <div class="play-char-mini-top">
                <div class="play-char-mini-avatar">
                  <img data-head-icon="${p.race.id}" alt="${J(p.name)}" />
                  <span class="play-char-mini-lv">Nv.${p.level}</span>
                </div>
                <div class="play-char-mini-id">
                  <div class="play-char-mini-name">
                    <h3>${J(p.name)}</h3>
                    <span class="play-char-dot ${p.online?"on":"off"}" title="${p.online?"Online":"Offline"}"></span>
                  </div>
                  <div class="play-char-mini-sub">${J(p.job)} · 📍 ${J(ta[p.map]||p.mapLabel||p.map)}</div>
                </div>
              </div>

              <div class="play-char-mini-bars">
                <div class="play-mini-bar-row">
                  <span>HP</span>
                  <div class="play-mini-bar"><div class="play-mini-bar-fill hp" style="width:${p.stats.hpPct}%"></div></div>
                  <strong>${ie(p.stats.hp)}/${ie(p.stats.maxHp)}</strong>
                </div>
                <div class="play-mini-bar-row">
                  <span>SP</span>
                  <div class="play-mini-bar"><div class="play-mini-bar-fill sp" style="width:${p.stats.spPct}%"></div></div>
                  <strong>${ie(p.stats.sp)}/${ie(p.stats.maxSp)}</strong>
                </div>
              </div>

              <div class="play-char-mini-stats">
                <span><small>ATQ</small><strong>${p.stats.combat.minAtk}-${p.stats.combat.maxAtk}</strong></span>
                <span><small>DEF</small><strong>${p.stats.combat.def}</strong></span>
                <span><small>OURO</small><strong>${ie(p.gold)}</strong></span>
              </div>

              <div class="play-char-mini-actions">
                <button type="button" class="btn btn-primary btn-sm" data-launch-char="${J(p.name)}" ${a.status.online?"":"disabled"}>
                  ▶ Jogar
                </button>
                <button type="button" class="btn btn-ghost btn-sm" data-inspect-char="${J(p.name)}">
                  Ficha 3D
                </button>
              </div>
            </article>
          `).join("")}
        </div>
      `:t.length>0?d.innerHTML=`
        <div class="play-chars-grid">
          ${t.map(p=>`
            <article class="glass-panel play-char-card">
              <div class="play-char-head">
                <div>
                  <h3>${J(p.name)}</h3>
                  <span class="badge badge-teal">${J(p.job||"Newbie")} · Nv. ${p.level}</span>
                </div>
                <span class="play-char-gold">🪙 ${ie(Number(p.gold||0))}</span>
              </div>
              <div class="play-char-loc muted">
                📍 ${J(ta[p.map]||p.map)} (${Math.round(p.x/100)}, ${Math.round(p.y/100)})
              </div>
              <div class="play-char-mini-actions">
                <button type="button" class="btn btn-primary btn-sm" data-launch-char="${J(p.name)}" ${a.status.online?"":"disabled"}>
                  ▶ Jogar
                </button>
                <button type="button" class="btn btn-ghost btn-sm" data-inspect-char="${J(p.name)}">
                  Ficha 3D
                </button>
              </div>
            </article>
          `).join("")}
        </div>
      `:d.innerHTML=`
        <div class="glass-panel play-empty-chars">
          <p class="muted">Nenhum personagem criado ainda nesta conta. Clique em <strong>Entrar no Arquipélago</strong> para criar seu primeiro pirata dentro do jogo!</p>
        </div>
      `,d.querySelectorAll("img[data-head-icon]").forEach(p=>{const c=Math.max(1,Math.min(4,Number(p.dataset.headIcon)||1));he(a.config.apiBaseUrl,`texture/ui/HEAD/${c}.tga`).then(b=>{b&&(p.src=b)})}),d.querySelectorAll("[data-launch-char]").forEach(p=>{p.addEventListener("click",()=>{const c=p.getAttribute("data-launch-char")||void 0;a.onLaunchGame(c)})}),d.querySelectorAll("[data-inspect-char]").forEach(p=>{p.addEventListener("click",()=>{const c=p.getAttribute("data-inspect-char");c&&a.onInspectChar(c)})})}return m(),a.sessionToken&&a.config.apiBaseUrl&&new Re(a.config.apiBaseUrl).listMyCharacters(a.sessionToken).then(c=>{Array.isArray(c.characters)&&c.characters.length>0&&(r=c.characters,m())}).catch(()=>{}),e.querySelector('[data-action="launch-main"]')?.addEventListener("click",()=>a.onLaunchGame()),e.querySelector('[data-action="open-admin"]')?.addEventListener("click",()=>a.onOpenAdmin?.()),e.querySelector('[data-action="refresh"]')?.addEventListener("click",a.onRefreshStatus),e}const sa=[{id:"jogar",label:"Jogar",icon:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><polygon points="6 3 20 12 6 21 6 3"/></svg>'},{id:"anuncios",label:"Anúncios",icon:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2"/><path d="M10 6h8"/><path d="M10 10h8"/><path d="M10 14h4"/></svg>'},{id:"loja",label:"Loja",icon:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>'},{id:"conta",label:"Conta",icon:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>'},{id:"admin",label:"Admin",adminOnly:!0,icon:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>'}];class Va{constructor(e,t){G(this,"root");G(this,"mainSlot");G(this,"topNav");G(this,"bottomNav");G(this,"statusEl");G(this,"userBadgeEl");G(this,"callbacks");this.callbacks=t,this.root=document.createElement("div"),this.root.className="portal-shell",this.topNav=document.createElement("header"),this.topNav.className="portal-header",this.topNav.innerHTML=`
      <div class="portal-header-inner">
        <div class="brand-lockup">
          <img src="/arquipelago-dx9-web/icon.svg" alt="" width="30" height="30" />
          <div class="brand-text">
            <strong>${e.serverName}</strong>
            <span>Portal Web 3D</span>
          </div>
        </div>
        <nav class="desktop-nav" aria-label="Navegação principal">
          ${sa.map(s=>`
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
    `,this.statusEl=this.topNav.querySelector('[data-ref="status"]'),this.userBadgeEl=this.topNav.querySelector('[data-ref="userBadge"]'),this.userBadgeEl.addEventListener("click",()=>this.callbacks.onTabChange("conta")),this.mainSlot=document.createElement("main"),this.mainSlot.className="portal-main",this.bottomNav=document.createElement("nav"),this.bottomNav.className="mobile-bottom-nav",this.bottomNav.setAttribute("aria-label","Navegação móvel"),this.bottomNav.innerHTML=sa.map(s=>`
      <button type="button" class="mobile-nav-tab${s.adminOnly?" nav-tab-admin hidden":""}" data-tab="${s.id}"${s.adminOnly?' data-admin-only="1"':""}>
        ${s.icon}
        <span>${s.label}</span>
      </button>
    `).join(""),this.root.append(this.topNav,this.mainSlot,this.bottomNav),this.root.querySelectorAll("[data-tab]").forEach(s=>{s.addEventListener("click",()=>{const r=s.dataset.tab;r&&this.callbacks.onTabChange(r)})})}setActiveTab(e){this.root.querySelectorAll("[data-tab]").forEach(t=>{t.classList.toggle("active",t.dataset.tab===e)})}setImmersiveMode(e){document.body.classList.toggle("in-world",e),this.root.classList.toggle("immersive",e)}updateStatus(e){this.statusEl.classList.toggle("online",e.online),this.statusEl.classList.toggle("offline",!e.online);const t=e.online?`Online${e.latencyMs!==null?` · ${e.latencyMs}ms`:""}`:e.configured?"Offline":"Sem Gateway";this.statusEl.innerHTML=`<span class="status-dot"></span><span>${t}</span>`}updateUser(e){const t=!!e?.isAdmin;if(this.root.querySelectorAll('[data-admin-only="1"]').forEach(s=>{s.classList.toggle("hidden",!t)}),!e){this.userBadgeEl.textContent="Entrar",this.userBadgeEl.classList.remove("logged-in","is-admin");return}this.userBadgeEl.innerHTML=t?`<span class="admin-crown-pill">ADMIN</span><span>${e.displayName.slice(0,14)}</span>`:e.displayName.slice(0,16),this.userBadgeEl.classList.add("logged-in"),this.userBadgeEl.classList.toggle("is-admin",t)}setContent(e){this.mainSlot.innerHTML="",this.mainSlot.appendChild(e)}}const Wa=[{name:"Velas do Corsário Dourado",category:"Visual de Navio",description:"Conjunto de velas bordadas com brasão dourado do Arquipélago para qualquer embarcação.",icon:"⛵",accent:"#E8B84B"},{name:"Casco Ébano Real",category:"Visual de Navio",description:"Acabamento em madeira escura com detalhes turquesa fosforescentes sob a luz do mar.",icon:"⚓",accent:"#2DD4BF"},{name:"Traje do Almirante",category:"Aparência",description:"Casaco náutico cerimonial e tricórnio clássico — puramente estético.",icon:"🧭",accent:"#38BDF8"},{name:"Bandeira Pioneiro Beta",category:"Emblema",description:"Flâmula comemorativa exclusiva para navegadores da temporada inaugural.",icon:"🏴‍☠️",accent:"#F59E0B"}];function Ja(){const a=document.createElement("section");return a.className="portal-section",a.innerHTML=`
    <div class="store-hero glass-panel">
      <div>
        <span class="badge badge-gold">Em breve — Temporada 1</span>
        <h2>Loja Naval de Cosméticos</h2>
        <p class="muted">
          Personalize seu navio e sua tripulação com velas, cascos e trajes exclusivos.
          Todos os itens serão <strong>100% cosméticos</strong> — nenhuma vantagem competitiva.
        </p>
      </div>
      <div class="store-hero-badge">⛵ T1</div>
    </div>

    <div class="store-grid">
      ${Wa.map(e=>`
        <article class="glass-panel store-card">
          <div class="store-icon" style="--item-accent:${e.accent}">${e.icon}</div>
          <span class="store-cat">${e.category}</span>
          <h3>${e.name}</h3>
          <p class="muted">${e.description}</p>
          <button type="button" class="btn btn-ghost btn-block" disabled>
            Disponível na Temporada 1
          </button>
        </article>
      `).join("")}
    </div>
  `,a}const Se="arquipelago_session_token",Ue="arquipelago_session_user",na="https://accounts.google.com/gsi/client";let xe=null;function De(a,e,t){const s=a.user&&typeof a.user=="object"?a.user:a,d=String(s.provider??a.provider??t??"google").toLowerCase()==="discord"?"discord":"google",m=String(s.displayName??s.name??s.username??s.global_name??a.displayName??a.name??"Navegador"),p=String(s.gameAccount??s.accountName??s.game_account??s.actName??a.gameAccount??a.accountName??m),c=typeof s.avatarUrl=="string"?s.avatarUrl:typeof s.avatar=="string"?s.avatar:typeof s.picture=="string"?s.picture:void 0,b=typeof s.email=="string"?s.email:void 0,w=String(a.sessionToken??a.token??s.sessionToken??e),S=String(s.id??s.sub??a.id??p),T=Number(s.gmLevel??a.gmLevel??0)||0,C=String(s.role??a.role??(T>=99?"admin":"user")).toLowerCase(),M=!!(s.isAdmin??a.isAdmin)||C==="admin"||T>=99,I=M?"admin":C==="mod"?"mod":"user",y=a.account&&typeof a.account=="object"?a.account:{},A=Array.isArray(y.characters)?y.characters:Array.isArray(s.characters)?s.characters:void 0;return{id:S,provider:d,displayName:m,avatarUrl:c,email:b,gameAccount:p,sessionToken:w,role:I,isAdmin:M,gmLevel:T,imp:typeof y.imp=="number"?y.imp:void 0,credit:typeof y.credit=="number"?y.credit:void 0,characters:A}}class Ka{constructor(e){G(this,"config");G(this,"user",null);G(this,"listeners",new Set);this.config=e}get currentUser(){return this.user}get sessionToken(){return this.user?.sessionToken??localStorage.getItem(Se)}subscribe(e){return this.listeners.add(e),()=>this.listeners.delete(e)}setUser(e){this.user=e,e?(localStorage.setItem(Se,e.sessionToken),localStorage.setItem(Ue,JSON.stringify(e))):(localStorage.removeItem(Se),localStorage.removeItem(Ue));for(const t of this.listeners)t(e)}async initialize(){const e=this.consumeDiscordHashToken();if(e)try{return{user:await this.loginWithDiscordToken(e)}}catch(s){return{user:null,error:s instanceof Error?s.message:"Falha ao autenticar com Discord."}}const t=localStorage.getItem(Se);if(!t)return{user:null};if(!this.config.apiBaseUrl){const s=this.readCachedUser();return s?(this.user=s,{user:s}):{user:null}}try{const s=await fetch(`${this.config.apiBaseUrl}/api/me`,{method:"GET",headers:{Authorization:`Bearer ${t}`}});if(!s.ok){const m=await s.json().catch(()=>({}));return(s.status===401||s.status===403)&&this.setUser(null),{user:null,error:s.status===403&&m.error?String(m.error):void 0}}const r=await s.json(),d=De(r,t);return this.setUser(d),{user:d}}catch{const s=this.readCachedUser();return s?(this.user=s,{user:s}):{user:null}}}readCachedUser(){try{const e=localStorage.getItem(Ue);return e?JSON.parse(e):null}catch{return null}}consumeDiscordHashToken(){const e=window.location.hash;if(!e||!e.includes("access_token="))return null;const s=new URLSearchParams(e.slice(1)).get("access_token");if(s){const r=`${window.location.pathname}${window.location.search}`;window.history.replaceState(null,"",r)}return s}getCleanRedirectUri(){const e="/arquipelago-dx9-web/";return`${window.location.origin}${e.endsWith("/")?e:`${e}/`}`}startDiscordLogin(){try{sessionStorage.setItem("arquipelago_post_login_path",window.location.pathname+window.location.search)}catch{}const e=encodeURIComponent(this.getCleanRedirectUri()),t=`https://discord.com/oauth2/authorize?client_id=${encodeURIComponent(this.config.discordClientId)}&response_type=token&redirect_uri=${e}&scope=identify`;window.location.assign(t)}async loginWithDiscordToken(e){this.assertApiConfigured();const t=await fetch(`${this.config.apiBaseUrl}/api/auth/discord`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({accessToken:e})}),s=await t.json().catch(()=>({}));if(!t.ok)throw new Error(String(s.error??s.message??`Erro Discord (${t.status})`));const r=De(s,"","discord");if(!r.sessionToken)throw new Error("Servidor não retornou token de sessão.");return this.setUser(r),r}async loginWithGoogleIdToken(e){this.assertApiConfigured();const t=await fetch(`${this.config.apiBaseUrl}/api/auth/google`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({idToken:e})}),s=await t.json().catch(()=>({}));if(!t.ok)throw new Error(String(s.error??s.message??`Erro Google (${t.status})`));const r=De(s,"","google");if(!r.sessionToken)throw new Error("Servidor não retornou token de sessão.");return this.setUser(r),r}loadGoogleScript(){return window.google?.accounts?.id?Promise.resolve():xe||(xe=new Promise((e,t)=>{const s=document.querySelector(`script[src="${na}"]`);if(s){s.addEventListener("load",()=>e(),{once:!0}),s.addEventListener("error",()=>t(new Error("Falha ao carregar Google Sign-In.")),{once:!0});return}const r=document.createElement("script");r.src=na,r.async=!0,r.defer=!0,r.onload=()=>e(),r.onerror=()=>t(new Error("Falha ao carregar Google Sign-In.")),document.head.appendChild(r)}),xe)}async mountGoogleButton(e,t,s){try{await this.loadGoogleScript();const r=window.google?.accounts?.id;return r?(r.initialize({client_id:this.config.googleClientId,ux_mode:"popup",callback:async d=>{if(!d.credential){s("Credencial do Google não recebida.");return}try{const m=await this.loginWithGoogleIdToken(d.credential);t(m)}catch(m){s(m instanceof Error?m.message:"Falha na autenticação Google.")}}}),e.innerHTML="",r.renderButton(e,{theme:"filled_black",size:"large",text:"signin_with",shape:"rectangular",width:Math.min(340,Math.max(240,e.clientWidth||300)),locale:"pt-BR"}),!0):!1}catch{return!1}}triggerGooglePrompt(){window.google?.accounts?.id?.prompt()}logout(){this.setUser(null)}async checkServerStatus(){if(!this.config.apiBaseUrl)return{online:!1,configured:!1,latencyMs:null,detail:"Gateway aguardando configuração (config.json ou ?api=)"};const e=performance.now();try{const t=await fetch(`${this.config.apiBaseUrl}/api/health`,{method:"GET",cache:"no-store"}),s=Math.round(performance.now()-e);if(!t.ok)return{online:!1,configured:!0,latencyMs:s,detail:`Servidor respondeu HTTP ${t.status}`};const r=await t.json().catch(()=>({})),d=String(r.status??"ok").toLowerCase(),m=d==="ok"||d==="online"||r.ok===!0;return{online:m,configured:!0,latencyMs:s,detail:m?"Online — Cross-Play Ativo":"Servidor em manutenção",playersOnline:typeof r.playersOnline=="number"?r.playersOnline:void 0}}catch{return{online:!1,configured:!0,latencyMs:null,detail:"Servidor temporariamente inacessível"}}}assertApiConfigured(){if(!this.config.apiBaseUrl)throw new Error("O servidor gateway ainda não está configurado neste portal. Configure public/config.json ou use ?api=URL.")}}const ue="/arquipelago-dx9-web/".replace(/\/+$/,""),Xa={overview:"",players:"jogadores",debug:"debug",logs:"logs",server:"servidor",announcements:"anuncios"},Qa={"":"overview",jogadores:"players",players:"players",debug:"debug",rates:"debug",logs:"logs",servidor:"server",server:"server",anuncios:"announcements",announcements:"announcements"};function Be(a,e){let t=a;ue&&t.startsWith(ue)&&(t=t.slice(ue.length));const s=t.replace(/^\/+|\/+$/g,"").split("/").filter(Boolean),r=(s[0]||"").toLowerCase();if(r==="personagens"||r==="personagem"||r==="characters"||r==="armory"){const m=s[1]?decodeURIComponent(s[1]):null;return m?{tab:"char_share",adminSub:"overview",charName:m}:{tab:"conta",adminSub:"overview",charName:null}}if(r==="anuncios"||r==="news")return{tab:"anuncios",adminSub:"overview",charName:null};if(r==="loja"||r==="store")return{tab:"loja",adminSub:"overview",charName:null};if(r==="conta"||r==="account"){const m=(s[1]||"").toLowerCase();return{tab:"conta",adminSub:"overview",charName:(m==="personagem"||m==="personagens")&&s[2]?decodeURIComponent(s[2]):null}}if(r==="admin")return{tab:"admin",adminSub:Qa[(s[1]||"").toLowerCase()]||"overview",charName:null};const d=new URLSearchParams(e).get("tab");return d==="personagens"?{tab:"conta",adminSub:"overview",charName:null}:d&&["jogar","anuncios","loja","conta","admin"].includes(d)?{tab:d,adminSub:"overview",charName:null}:{tab:"jogar",adminSub:"overview",charName:null}}function pe(a,e="overview",t){const s=ue||"",r=window.location.search;if(a==="jogar")return`${s}/${r}`;if(a==="char_share")return t?`${s}/personagens/${encodeURIComponent(t)}${r}`:`${s}/conta${r}`;if(a==="conta")return t?`${s}/conta/personagem/${encodeURIComponent(t)}${r}`:`${s}/conta${r}`;if(a==="admin"){const d=Xa[e];return d?`${s}/admin/${d}${r}`:`${s}/admin${r}`}return`${s}/${a}${r}`}class Ya{constructor(){G(this,"config");G(this,"auth");G(this,"adminApi");G(this,"shell");G(this,"activeTab","jogar");G(this,"activeAdminSub","overview");G(this,"activeCharName",null);G(this,"activeDispose",null);G(this,"user",null);G(this,"status",{online:!1,configured:!1,latencyMs:null,detail:"Verificando servidor..."});G(this,"authError")}async start(){const e=document.getElementById("app");if(!e)return;const t=Be(window.location.pathname,window.location.search);this.activeTab=t.tab,this.activeAdminSub=t.adminSub,this.activeCharName=t.charName||null,this.config=await La(),this.auth=new Ka(this.config),this.adminApi=new ja(this.config.apiBaseUrl,()=>this.auth.sessionToken),this.shell=new Va(this.config,{onTabChange:m=>{this.navigateTo(m,"overview",!0,null)}}),e.appendChild(this.shell.root),this.shell.setActiveTab(this.activeTab==="char_share"?"conta":this.activeTab),window.addEventListener("popstate",()=>{const m=Be(window.location.pathname,window.location.search);this.navigateTo(m.tab,m.adminSub,!1,m.charName||null)});const s=window.location.hash.includes("access_token="),[r,d]=await Promise.all([this.auth.checkServerStatus(),this.auth.initialize()]);if(this.status=r,this.shell.updateStatus(this.status),this.user=d.user,this.authError=d.error,this.shell.updateUser(this.user),this.user&&s)try{const m=sessionStorage.getItem("arquipelago_post_login_path");if(m){if(sessionStorage.removeItem("arquipelago_post_login_path"),m.includes("/play")){window.location.replace(m);return}const p=new URL(m,window.location.origin),c=Be(p.pathname,p.search);(c.tab!=="admin"||this.user.isAdmin)&&(this.activeTab=c.tab,this.activeAdminSub=c.adminSub,this.activeCharName=c.charName||null,window.history.replaceState(null,"",pe(this.activeTab,this.activeAdminSub,this.activeCharName)))}}catch{}this.activeTab==="admin"&&!this.user?.isAdmin&&(this.activeTab="jogar",this.activeAdminSub="overview",window.history.replaceState(null,"",pe("jogar"))),this.shell.setActiveTab(this.activeTab==="char_share"?"conta":this.activeTab),this.renderActiveTab(),window.setInterval(()=>{this.refreshServerStatus()},3e4)}buildShareUrl(e){const t=ue||"";return`${window.location.origin}${t}/personagens/${encodeURIComponent(e)}`}navigateTo(e,t="overview",s=!0,r=null){if(e==="admin"&&!this.user?.isAdmin&&(e="jogar",t="overview"),this.activeTab=e,this.activeAdminSub=t,this.activeCharName=e==="conta"||e==="char_share"?r:null,this.shell.setActiveTab(e==="char_share"?"conta":e),s){const d=pe(e,t,this.activeCharName);window.location.pathname+window.location.search!==d&&window.history.pushState(null,"",d)}this.renderActiveTab()}async refreshServerStatus(){this.status=await this.auth.checkServerStatus(),this.shell.updateStatus(this.status),(this.activeTab==="jogar"||this.activeTab==="conta"&&!this.activeCharName)&&this.renderActiveTab()}async handleAuthenticated(e){this.user=e,this.authError=void 0,this.shell.updateUser(e);const t=await this.auth.initialize();t.user&&(this.user=t.user,this.shell.updateUser(t.user));try{const r=sessionStorage.getItem("arquipelago_post_login_path");if(r&&(sessionStorage.removeItem("arquipelago_post_login_path"),r.includes("/play"))){window.location.assign(r);return}}catch{}const s=this.activeTab==="admin"&&this.user?.isAdmin?"admin":this.activeTab==="conta"?"conta":"jogar";this.navigateTo(s,this.activeAdminSub,!0,this.activeCharName)}launchWasmGame(e){if(!this.user){this.navigateTo("jogar","overview",!0);return}const t=new URLSearchParams;t.set("autostart","1");const s=new URLSearchParams(window.location.search).get("api");s&&t.set("gateway",s),e&&t.set("char",e);const r=ue||"",d=t.toString();window.location.assign(`${r}/play/${d?`?${d}`:""}`)}handleLogout(){this.auth.logout(),this.user=null,this.shell.updateUser(null),this.navigateTo("jogar","overview",!0)}mountContent(e,t){this.activeDispose?.(),this.activeDispose=t||null,this.shell.setContent(e)}renderActiveTab(){switch(this.activeTab){case"jogar":this.user?this.mountContent(za({user:this.user,config:this.config,status:this.status,sessionToken:this.auth.sessionToken,onLaunchGame:e=>this.launchWasmGame(e),onInspectChar:e=>this.navigateTo("conta","overview",!0,e),onOpenAdmin:this.user.isAdmin?()=>this.navigateTo("admin","overview",!0):void 0,onRefreshStatus:()=>void this.refreshServerStatus()})):this.mountContent(la({auth:this.auth,config:this.config,status:this.status,initialError:this.authError,onAuthenticated:e=>void this.handleAuthenticated(e)}));break;case"char_share":{const e=this.activeCharName;if(!e){this.navigateTo("conta","overview",!0,null);return}const t=Ba({apiBaseUrl:this.config.apiBaseUrl,charName:e,isLoggedIn:!!this.user,buildShareUrl:s=>this.buildShareUrl(s),onBack:()=>this.navigateTo(this.user?"conta":"jogar","overview",!0,null)});this.mountContent(t.element,t.dispose);break}case"anuncios":this.mountContent(Ha(this.config.apiBaseUrl));break;case"loja":this.mountContent(Ja());break;case"conta":{const e=Ra({auth:this.auth,config:this.config,user:this.user,status:this.status,characterCount:this.user?.characters?.length??0,pingMs:this.status.latencyMs??0,initialCharName:this.activeCharName,buildShareUrl:t=>this.buildShareUrl(t),onSelectChar:t=>{this.activeCharName=t;const s=pe("conta","overview",t);window.location.pathname+window.location.search!==s&&window.history.pushState(null,"",s)},onAuthenticated:t=>void this.handleAuthenticated(t),onGoPlay:()=>this.navigateTo("jogar","overview",!0),onLaunchGame:t=>this.launchWasmGame(t),onOpenAdmin:this.user?.isAdmin?()=>this.navigateTo("admin","overview",!0):void 0,onLogout:()=>this.handleLogout(),onRefreshStatus:()=>void this.refreshServerStatus()});this.mountContent(e.element,e.dispose);break}case"admin":if(!this.user||!this.user.isAdmin){this.navigateTo("jogar","overview",!0);return}this.mountContent(Oa({api:this.adminApi,apiBaseUrl:this.config.apiBaseUrl,user:this.user,initialSubTab:this.activeAdminSub,onSubTabChange:e=>{this.activeAdminSub=e;const t=pe("admin",e);window.location.pathname+window.location.search!==t&&window.history.pushState(null,"",t)}}));break}}}const Za=new Ya;Za.start();
