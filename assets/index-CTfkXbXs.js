var Le=Object.defineProperty;var Ce=(a,e,t)=>e in a?Le(a,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):a[e]=t;var M=(a,e,t)=>Ce(a,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const c of i)if(c.type==="childList")for(const u of c.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&n(u)}).observe(document,{childList:!0,subtree:!0});function t(i){const c={};return i.integrity&&(c.integrity=i.integrity),i.referrerPolicy&&(c.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?c.credentials="include":i.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function n(i){if(i.ep)return;i.ep=!0;const c=t(i);fetch(i.href,c)}})();const ie="arquipelago_api_override",re="arquipelago_ws_override",Z={apiBaseUrl:"",wsUrl:"",googleClientId:"301774544276-7ncpcotidvuuh5qods5ofb2099918tpo.apps.googleusercontent.com",discordClientId:"1576391849801818202",serverName:"Arquipélago DX9"};function te(a){return a.trim().replace(/\/+$/,"")}function Pe(a){const e=te(a);return e?e.startsWith("https://")?`wss://${e.slice(8)}/ws`:e.startsWith("http://")?`ws://${e.slice(7)}/ws`:e.startsWith("ws://")||e.startsWith("wss://")?e:`wss://${e}/ws`:""}async function qe(){let a={};try{const L=await fetch("/arquipelago-dx9-web/config.json",{cache:"no-store"});L.ok&&(a=await L.json())}catch{}const e=new URLSearchParams(window.location.search),t=e.get("api")??e.get("gateway"),n=e.get("ws");if(t!==null){const k=te(t);k?sessionStorage.setItem(ie,k):sessionStorage.removeItem(ie)}if(n!==null){const k=te(n);k?sessionStorage.setItem(re,k):sessionStorage.removeItem(re)}const i=sessionStorage.getItem(ie),c=sessionStorage.getItem(re),u=te(t??i??a.apiBaseUrl??a.gatewayUrl??Z.apiBaseUrl),x=te(n??c??a.wsUrl??Z.wsUrl)||Pe(u);return{apiBaseUrl:u,wsUrl:x,googleClientId:a.googleClientId||Z.googleClientId,discordClientId:a.discordClientId||Z.discordClientId,serverName:a.serverName||Z.serverName}}function be(a){const e=document.createElement("section");e.className="portal-center-stage";const t=document.createElement("div");t.className="auth-card glass-panel",t.innerHTML=`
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
  `;const n=t.querySelector('[data-ref="errorBox"]'),i=x=>{n.textContent=x,n.classList.remove("hidden")};a.initialError&&i(a.initialError);const c=t.querySelector('[data-ref="googleSlot"]'),u=t.querySelector('[data-ref="googleFallback"]'),D=t.querySelector('[data-ref="discordBtn"]');return u.addEventListener("click",()=>{a.auth.triggerGooglePrompt()}),a.auth.mountGoogleButton(c,x=>a.onAuthenticated(x),x=>i(x)).then(x=>{x||u.addEventListener("click",()=>{i("Não foi possível carregar o Google Sign-In. Verifique sua conexão e tente novamente.")})}),D.addEventListener("click",()=>{if(!a.config.apiBaseUrl){i("Gateway do servidor não configurado. Defina apiBaseUrl em public/config.json ou passe ?api=https://seu-servidor na URL.");return}a.auth.startDiscordLogin()}),e.appendChild(t),e}function Te(a){if(!a.user)return be({auth:a.auth,config:a.config,status:a.status,onAuthenticated:a.onAuthenticated});const e=document.createElement("section");e.className="portal-section";const t=a.user,n=t.provider==="discord"?"Discord":"Google",i=(t.displayName||"N").slice(0,2).toUpperCase();return e.innerHTML=`
    <div class="section-header-row">
      <div>
        <span class="eyebrow-pill">Perfil do Navegador</span>
        <h2>Minha Conta</h2>
      </div>
    </div>

    <div class="account-grid">
      <article class="glass-panel account-profile-card">
        <div class="account-avatar-row">
          ${t.avatarUrl?`<img class="account-avatar" src="${J(t.avatarUrl)}" alt="${J(t.displayName)}" referrerpolicy="no-referrer" />`:`<div class="account-avatar account-avatar-fallback">${J(i)}</div>`}
          <div>
            <h3>${J(t.displayName)}</h3>
            <span class="badge ${t.provider==="discord"?"badge-blue":"badge-gold"}">
              Conectado via ${n}
            </span>
            ${t.isAdmin?`<span class="badge badge-gold" style="margin-left:6px;">👑 ADMIN · GM ${t.gmLevel}</span>`:""}
          </div>
        </div>

        <dl class="account-dl">
          <div>
            <dt>Conta de Jogo Vinculada</dt>
            <dd>${J(t.gameAccount)}</dd>
          </div>
          ${t.email?`<div><dt>E-mail</dt><dd>${J(t.email)}</dd></div>`:""}
          <div>
            <dt>Personagens Sincronizados</dt>
            <dd>${a.characterCount}</dd>
          </div>
        </dl>

        <div class="account-actions">
          <button type="button" class="btn btn-primary" data-action="play">Jogar Agora</button>
          ${t.isAdmin&&a.onOpenAdmin?'<button type="button" class="btn btn-admin" data-action="admin">🛡️ Painel Admin</button>':""}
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
          <span>${J(a.status.detail)}</span>
        </div>

        <dl class="account-dl">
          <div>
            <dt>Servidor</dt>
            <dd>${J(a.config.serverName)}</dd>
          </div>
          <div>
            <dt>Latência (Ping)</dt>
            <dd>${a.pingMs>0?`${a.pingMs} ms (WebSocket)`:a.status.latencyMs!==null?`${a.status.latencyMs} ms (HTTP)`:"--"}</dd>
          </div>
          <div>
            <dt>Gateway API</dt>
            <dd class="mono-sm">${J(a.config.apiBaseUrl||"Não configurado")}</dd>
          </div>
        </dl>
      </article>
    </div>
  `,e.querySelector('[data-action="play"]')?.addEventListener("click",a.onGoPlay),e.querySelector('[data-action="admin"]')?.addEventListener("click",()=>a.onOpenAdmin?.()),e.querySelector('[data-action="logout"]')?.addEventListener("click",a.onLogout),e.querySelector('[data-action="refresh"]')?.addEventListener("click",a.onRefreshStatus),e}function J(a){return a.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}const me=new Map;function Ne(a){const e=new Uint8Array(a);if(e.length<18)return null;const t=e[0],n=e[1],i=e[2],c=e[12]|e[13]<<8,u=e[14]|e[15]<<8,D=e[16],x=e[17];if(!c||!u||c>1024||u>1024||n!==0||i!==2&&i!==10)return null;const k=D>>3;if(k!==3&&k!==4&&k!==2)return null;const L=c*u,C=new Uint8ClampedArray(L*4);let q=18+t;const _=(x&32)!==0,w=(P,T)=>{const F=P%c,B=Math.floor(P/c),m=((_?B:u-1-B)*c+F)*4;if(k===4)C[m]=e[T+2],C[m+1]=e[T+1],C[m+2]=e[T],C[m+3]=e[T+3];else if(k===3)C[m]=e[T+2],C[m+1]=e[T+1],C[m+2]=e[T],C[m+3]=255;else{const l=e[T]|e[T+1]<<8;C[m]=(l>>10&31)<<3,C[m+1]=(l>>5&31)<<3,C[m+2]=(l&31)<<3,C[m+3]=255}};if(i===2)for(let P=0;P<L&&q+k<=e.length;P++)w(P,q),q+=k;else{let P=0;for(;P<L&&q<e.length;){const T=e[q++],F=(T&127)+1;if(T&128){const B=q;if(q+=k,B+k>e.length)break;for(let V=0;V<F&&P<L;V++,P++)w(P,B)}else for(let B=0;B<F&&P<L&&!(q+k>e.length);B++,P++)w(P,q),q+=k}}const H=document.createElement("canvas");H.width=c,H.height=u;const G=H.getContext("2d");return G?(G.putImageData(new ImageData(C,c,u),0,0),H.toDataURL("image/png")):null}function ce(a,e){const t=a.replace(/\/+$/,""),n=e.replace(/^\/+/,""),i=`${t}/assets/${n}`;let c=me.get(i);return c||(c=fetch(i).then(u=>u.ok?u.arrayBuffer():null).then(u=>u?Ne(u):null).catch(()=>null),me.set(i,c)),c}function Me(a,e){const t=a.replace(/\/+$/,""),n=String(e||"").replace(/\.(png|tga)$/i,"").trim();return n?`${t}/assets/texture/icon/${encodeURIComponent(n)}.png`:""}function ye(a,e,t){const n=String(t||"").replace(/\.(png|tga)$/i,"").trim();if(!n){a.style.display="none";return}a.src=Me(e,n),a.addEventListener("error",()=>{ce(e,`texture/icon/${n}.tga`).then(i=>{i?a.src=i:a.style.display="none"})},{once:!0})}const Ie=[{label:"Argent City",map:"garner",x:222300,y:278500},{label:"Shaitan City",map:"magicsea",x:84e3,y:359300},{label:"Icicle Castle",map:"darkblue",x:131800,y:51e3},{label:"Arquipélago",map:"arquipelago",x:68700,y:68700}];function d(a){return String(a??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function O(a){if(!a)return"—";const e=new Date(a);return Number.isNaN(e.getTime())?String(a).slice(0,19).replace("T"," "):e.toLocaleString("pt-BR",{day:"2-digit",month:"2-digit",year:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit"})}function pe(a){const e=Math.max(0,Math.floor(a||0)),t=Math.floor(e/3600),n=Math.floor(e%3600/60);return t>0?`${t}h ${n}m`:n>0?`${n}m ${e%60}s`:`${e}s`}function De(a){const e=document.createElement("section");e.className="portal-section admin-section";let t=a.initialSubTab||"overview",n=null,i=[],c="",u="all",D=null,x=null,k="logins",L="all",C="",q="",_="",w=null,H=null,G=[],P=null,T="",F=[],B=0,V=0;e.innerHTML=`
    <div class="admin-topbar glass-panel">
      <div class="admin-title-block">
        <span class="eyebrow-pill">Central de Comando · GM &amp; Operações</span>
        <h2>🛡️ Painel Administrativo</h2>
        <p class="muted">Logado como <strong>${d(a.user.displayName)}</strong> (<code class="mono-sm">${d(a.user.gameAccount)}</code> · GM ${a.user.gmLevel})</p>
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
  `;const m=e.querySelector('[data-ref="stage"]'),l=e.querySelector('[data-ref="toast"]');function h(r,o="ok"){l.textContent=r,l.className=`admin-toast ${o}`,V&&window.clearTimeout(V),V=window.setTimeout(()=>{l.classList.add("hidden")},4200)}function g(r){t=r,e.querySelectorAll("[data-sub]").forEach(o=>{o.classList.toggle("active",o.dataset.sub===r)}),a.onSubTabChange?.(r),S()}e.querySelectorAll("[data-sub]").forEach(r=>{r.addEventListener("click",()=>{const o=r.dataset.sub;o&&g(o)})}),e.querySelector('[data-act="refresh-all"]')?.addEventListener("click",()=>{S()});async function S(){try{if(t==="overview")n=await a.api.getOverview(),y();else if(t==="players")i=(await a.api.listPlayers(c,u)).players||[],D&&(x=await a.api.getPlayerDetail(D).catch(()=>null)),z();else if(t==="debug"){const[r,o,s]=await Promise.all([a.api.getServerRates(),a.api.listPlayers("","all"),a.api.searchGameItems(T,24)]);P=r.rates,i=o.players||[],F=s.items||[],Y()}else t==="logs"?(L==="player"?_.trim()&&(H=await a.api.getPlayerLogs(_.trim())):(w=await a.api.getGeneralLogs({source:L,file:C,q,limit:150}),!C&&w.serverFiles?.length&&(C=w.serverFiles[0].id)),we()):t==="server"?(n=await a.api.getOverview(),ke()):t==="announcements"&&(G=(await a.api.listAnnouncements()).announcements||[],xe())}catch(r){const o=r instanceof Error?r.message:String(r);h(`Erro: ${o}`,"err"),m.innerHTML=`<div class="glass-panel admin-error-box">⚠️ ${d(o)}</div>`}}async function R(r){D=r,k="logins",t="players",e.querySelectorAll("[data-sub]").forEach(o=>{o.classList.toggle("active",o.dataset.sub==="players")});try{const[o,s]=await Promise.all([a.api.listPlayers(c,u),a.api.getPlayerDetail(r)]);i=o.players||[],x=s,z()}catch(o){h(`Erro ao carregar dossiê: ${o instanceof Error?o.message:String(o)}`,"err")}}function y(){const r=n;if(!r)return;const o=r.processes.reduce((s,p)=>s+(p.ramMb||0),0);m.innerHTML=`
      <div class="admin-kpi-grid">
        <div class="glass-panel admin-kpi kpi-teal">
          <span>Jogadores Online</span>
          <strong>${r.kpi.onlinePlayers}</strong>
          <small>${r.kpi.liveWebSockets} WebSocket(s) ativos</small>
        </div>
        <div class="glass-panel admin-kpi kpi-gold">
          <span>Contas Registradas</span>
          <strong>${r.kpi.totalAccounts}</strong>
          <small>${r.kpi.totalCharacters} personagens no mundo</small>
        </div>
        <div class="glass-panel admin-kpi kpi-blue">
          <span>Administradores / GMs</span>
          <strong>${r.kpi.adminAccounts}</strong>
          <small>Permissão total ativa</small>
        </div>
        <div class="glass-panel admin-kpi kpi-red">
          <span>Contas Banidas</span>
          <strong>${r.kpi.bannedAccounts}</strong>
          <small>Bloqueio em Login + WS</small>
        </div>
        <div class="glass-panel admin-kpi">
          <span>Processos do Jogo</span>
          <strong>${r.processes.length} / 6</strong>
          <small>${o.toFixed(1)} MB RAM total</small>
        </div>
        <div class="glass-panel admin-kpi">
          <span>Gateway Web</span>
          <strong>${pe(r.gateway.uptimeSec)}</strong>
          <small>RAM ${r.gateway.rssMb} MB · ${d(r.gateway.nodeVersion)}</small>
        </div>
      </div>

      <div class="admin-two-col">
        <article class="glass-panel admin-card">
          <div class="admin-card-head">
            <h3>🟢 Jogadores Online Agora (${r.onlinePlayers.length})</h3>
          </div>
          ${r.onlinePlayers.length===0?'<p class="muted admin-empty">Nenhum jogador online neste momento.</p>':`<div class="admin-table-wrap">
                  <table class="admin-table">
                    <thead>
                      <tr><th>Jogador</th><th>Conta</th><th>Personagens</th><th>IP</th><th>Ações</th></tr>
                    </thead>
                    <tbody>
                      ${r.onlinePlayers.map(s=>`
                        <tr>
                          <td><strong>${d(s.displayName)}</strong> ${s.isAdmin?'<span class="badge badge-gold">ADMIN</span>':""}</td>
                          <td><code class="mono-sm">${d(s.gameAccount)}</code></td>
                          <td>${s.characters.map(p=>`${d(p.name)} (Nv.${p.level})`).join(", ")||"—"}</td>
                          <td class="mono-sm">${d(s.lastIp||"—")}</td>
                          <td class="admin-row-actions">
                            <button type="button" class="btn btn-ghost btn-xs" data-inspect="${d(s.gameAccount)}">🔍 Dossiê</button>
                            <button type="button" class="btn btn-danger btn-xs" data-quick-kick="${d(s.gameAccount)}">⚡ Kick</button>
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
            ${r.processes.length===0?'<p class="muted admin-empty">Nenhum processo de servidor detectado.</p>':r.processes.map(s=>`
                  <div class="admin-proc-row">
                    <div>
                      <span class="status-dot online-dot"></span>
                      <strong>${d(s.name)}.exe</strong>
                      <span class="muted">PID ${s.pid}</span>
                    </div>
                    <div class="admin-proc-metrics">
                      <span>${s.ramMb} MB</span>
                      <span>CPU ${s.cpuSec}s</span>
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
            ${r.recentAudit.length===0?'<p class="muted admin-empty">Nenhuma ação administrativa registrada ainda.</p>':r.recentAudit.map(s=>`
                  <div class="admin-feed-row">
                    <div class="admin-feed-head">
                      <span class="badge badge-gold">${d(s.action)}</span>
                      <span class="muted">${O(s.createdAt)}</span>
                    </div>
                    <div class="admin-feed-body">
                      <strong>${d(s.actorName||s.actorAccount)}</strong>
                      ${s.targetAccount?`→ <code class="mono-sm">${d(s.targetAccount)}</code>`:""}
                      ${s.targetChar?`(${d(s.targetChar)})`:""}
                      ${s.details?`· <span class="muted">${d(s.details)}</span>`:""}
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
            ${r.recentEvents.length===0?'<p class="muted admin-empty">Sem eventos recentes.</p>':r.recentEvents.map(s=>`
                  <div class="admin-feed-row lvl-${d(s.level)}">
                    <div class="admin-feed-head">
                      <span class="badge badge-${s.level==="error"?"red":s.level==="warn"?"gold":"teal"}">${d(s.category)}</span>
                      <span class="muted">${O(s.ts)}</span>
                    </div>
                    <div class="admin-feed-body">${d(s.message)} ${s.ip?`<span class="muted mono-sm">(${d(s.ip)})</span>`:""}</div>
                  </div>
                `).join("")}
          </div>
        </article>
      </div>
    `,m.querySelectorAll("[data-inspect]").forEach(s=>{s.addEventListener("click",()=>{const p=s.getAttribute("data-inspect");p&&R(p)})}),m.querySelectorAll("[data-quick-kick]").forEach(s=>{s.addEventListener("click",async()=>{const p=s.getAttribute("data-quick-kick");if(p)try{await a.api.kickPlayer(p,"Kick rápido via Dashboard"),h(`Jogador ${p} desconectado com sucesso.`),S()}catch(E){h(E instanceof Error?E.message:String(E),"err")}})})}function z(){m.innerHTML=`
      <div class="glass-panel admin-toolbar">
        <input type="search" class="admin-input" data-ref="playerSearch" placeholder="Buscar por conta, nome Discord/Google, e-mail, IP ou personagem..." value="${d(c)}" />
        <div class="admin-filter-pills">
          ${["all","online","banned","admins"].map(s=>`
            <button type="button" class="admin-pill${u===s?" active":""}" data-pfilter="${s}">
              ${s==="all"?"Todos":s==="online"?"🟢 Online":s==="banned"?"🚫 Banidos":"👑 Admins/GMs"}
            </button>
          `).join("")}
        </div>
      </div>

      <div class="admin-players-layout${x?" has-detail":""}">
        <article class="glass-panel admin-card">
          <div class="admin-card-head">
            <h3>Contas &amp; Jogadores (${i.length})</h3>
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
                ${i.length===0?'<tr><td colspan="6" class="muted" style="text-align:center;padding:24px;">Nenhuma conta encontrada.</td></tr>':i.map(s=>`
                      <tr class="${D===s.gameAccount?"row-selected":""}">
                        <td>
                          ${s.banned?'<span class="badge badge-red">BANIDO</span>':s.online?'<span class="badge badge-teal">ONLINE</span>':'<span class="badge badge-muted">Offline</span>'}
                        </td>
                        <td>
                          <div class="admin-player-cell">
                            <strong>${d(s.displayName)}</strong>
                            <span class="mono-sm muted">${d(s.gameAccount)} · ${d(s.provider)}</span>
                          </div>
                        </td>
                        <td>
                          <span class="badge ${s.isAdmin?"badge-gold":s.role==="mod"?"badge-blue":"badge-muted"}">
                            ${s.role.toUpperCase()} · GM ${s.gmLevel}
                          </span>
                        </td>
                        <td>
                          ${s.characters.length>0?s.characters.map(p=>`<span class="admin-char-chip${p.deleted?" deleted":""}">${d(p.name)} <small>Nv.${p.level}</small></span>`).join(" "):'<span class="muted">—</span>'}
                        </td>
                        <td class="muted">${O(s.lastLogin)}</td>
                        <td class="admin-row-actions">
                          <button type="button" class="btn btn-primary btn-xs" data-open-dossier="${d(s.gameAccount)}">Gerenciar</button>
                        </td>
                      </tr>
                    `).join("")}
              </tbody>
            </table>
          </div>
        </article>

        ${x?A(x):""}
      </div>
    `;const r=m.querySelector('[data-ref="playerSearch"]');let o=0;r?.addEventListener("input",()=>{c=r.value,window.clearTimeout(o),o=window.setTimeout(()=>void S(),260)}),m.querySelectorAll("[data-pfilter]").forEach(s=>{s.addEventListener("click",()=>{u=s.dataset.pfilter||"all",S()})}),m.querySelectorAll("[data-open-dossier]").forEach(s=>{s.addEventListener("click",()=>{const p=s.getAttribute("data-open-dossier");p&&R(p)})}),x&&Se(x)}function A(r){const o=r.player;return`
      <aside class="glass-panel admin-dossier">
        <div class="admin-card-head">
          <div>
            <h3>👤 ${d(o.displayName)}</h3>
            <span class="mono-sm muted">${d(o.gameAccount)} · ${d(o.provider)} · ID #${o.accountId}</span>
          </div>
          <button type="button" class="btn btn-ghost btn-xs" data-act="close-dossier">✖</button>
        </div>

        <div class="admin-dossier-meta">
          <div><span>Status</span><strong>${o.banned?"🚫 BANIDO":o.online?"🟢 ONLINE":"Offline"}</strong></div>
          <div><span>Último IP</span><strong class="mono-sm">${d(o.lastIp||"—")}</strong></div>
          <div><span>Tempo Jogado</span><strong>${pe(o.totalPlaySeconds)}</strong></div>
          <div><span>IMP / Crédito</span><strong>${o.imp} / ${o.credit}</strong></div>
          ${o.email?`<div><span>E-mail</span><strong class="mono-sm">${d(o.email)}</strong></div>`:""}
          ${o.banReason?`<div><span>Motivo Ban</span><strong style="color:#ff9aa6">${d(o.banReason)}</strong></div>`:""}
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
          <input type="text" class="admin-input" data-ref="modReason" placeholder="Motivo do kick ou banimento (opcional)" value="${d(o.banReason||"")}" />
          <div class="admin-mod-buttons">
            <button type="button" class="btn btn-ghost btn-xs" data-act="kick-player">⚡ Kickar Agora</button>
            <button type="button" class="btn btn-ghost btn-xs" data-act="unlock-player">🔓 Destravar Sessão</button>
            ${o.banned?'<button type="button" class="btn btn-primary btn-xs" data-act="unban-player">✅ Desbanir Conta</button>':'<button type="button" class="btn btn-danger btn-xs" data-act="ban-player">🚫 Banir Conta</button>'}
          </div>
        </div>

        <div class="admin-box">
          <h4>⚔️ Personagens (${o.characters.length})</h4>
          ${o.characters.length===0?'<p class="muted">Nenhum personagem nesta conta.</p>':o.characters.map(s=>fe(s)).join("")}
        </div>

        <div class="admin-box">
          <div class="admin-card-head" style="margin-bottom:8px;">
            <h4>📋 Logs Individuais do Jogador</h4>
            <div class="admin-filter-pills">
              <button type="button" class="admin-pill${k==="logins"?" active":""}" data-dlog="logins">Logins (${r.logs.logins.length})</button>
              <button type="button" class="admin-pill${k==="audit"?" active":""}" data-dlog="audit">Auditoria (${r.logs.audit.length})</button>
              <button type="button" class="admin-pill${k==="server"?" active":""}" data-dlog="server">Servidor (${r.logs.serverFiles.length+r.logs.gateway.length})</button>
            </div>
          </div>
          <div class="admin-mini-logs">
            ${$e(r)}
          </div>
        </div>
      </aside>
    `}function fe(r){return`
      <div class="admin-char-editor" data-char-id="${r.id}">
        <div class="admin-char-editor-head">
          <strong>${d(r.name)}</strong>
          <span class="badge badge-teal">${d(r.job)} · Nv.${r.level}</span>
          ${r.deleted?'<span class="badge badge-red">DELETADO</span>':""}
        </div>
        <div class="muted mono-sm" style="margin-bottom:6px;">
          Mapa: ${d(r.map)} (${r.x}, ${r.y}) · Ouro: ${Number(r.gold).toLocaleString("pt-BR")} · IMP: ${r.imp} · AP/TP: ${r.ap}/${r.tp}
        </div>
        <div class="admin-tp-bar">
          ${Ie.map(o=>`<button type="button" class="admin-tp-btn" data-tp-char="${r.id}" data-tp-map="${o.map}" data-tp-x="${o.x}" data-tp-y="${o.y}">📍 ${o.label}</button>`).join("")}
        </div>
        <div class="admin-char-inputs">
          <label>Nível<input type="number" class="admin-input admin-input-sm" data-cf="level" value="${r.level}" min="1" max="200" /></label>
          <label>Ouro<input type="number" class="admin-input admin-input-sm" data-cf="gold" value="${r.gold}" min="0" /></label>
          <label>IMP<input type="number" class="admin-input admin-input-sm" data-cf="imp" value="${r.imp}" min="0" /></label>
          <label>AP<input type="number" class="admin-input admin-input-sm" data-cf="ap" value="${r.ap}" min="0" /></label>
          <label>TP<input type="number" class="admin-input admin-input-sm" data-cf="tp" value="${r.tp}" min="0" /></label>
        </div>
        <div class="admin-row-actions" style="margin-top:6px;">
          <button type="button" class="btn btn-primary btn-xs" data-save-char="${r.id}">Salvar Atributos</button>
          ${r.deleted?`<button type="button" class="btn btn-ghost btn-xs" data-restore-char="${r.id}">♻️ Restaurar Personagem</button>`:""}
        </div>
      </div>
    `}function $e(r){if(k==="logins")return r.logs.logins.length===0?'<p class="muted">Sem registros de login no SQL.</p>':r.logs.logins.map(s=>`
          <div class="admin-log-line">
            <span class="badge badge-teal">LOGIN</span>
            <span>${O(s.loginTime)} → ${s.logoutTime?O(s.logoutTime):"<strong>Ativo</strong>"}</span>
            <span class="mono-sm muted">${d(s.ip)}</span>
          </div>
        `).join("");if(k==="audit")return r.logs.audit.length===0?'<p class="muted">Sem ações administrativas nesta conta.</p>':r.logs.audit.map(s=>`
          <div class="admin-log-line">
            <span class="badge badge-gold">${d(s.action)}</span>
            <span>${O(s.createdAt)} · <strong>${d(s.actorName||s.actorAccount)}</strong>: ${d(s.details||"")}</span>
          </div>
        `).join("");const o=[...r.logs.gateway.map(s=>({tag:`GW/${s.category}`,text:`[${O(s.ts)}] ${s.message}`})),...r.logs.serverFiles.map(s=>({tag:s.file,text:s.text}))];return o.length===0?'<p class="muted">Nenhuma ocorrência encontrada nos logs dos servidores.</p>':o.map(s=>`
        <div class="admin-log-line mono-sm">
          <span class="badge badge-blue">${d(s.tag)}</span>
          <span>${d(s.text)}</span>
        </div>
      `).join("")}function Se(r){const o=r.player.gameAccount,s=m.querySelector('[data-ref="roleSelect"]'),p=m.querySelector('[data-ref="gmInput"]'),E=m.querySelector('[data-ref="modReason"]');s?.addEventListener("change",()=>{p&&(s.value==="admin"?p.value="99":s.value==="mod"?p.value="50":p.value="0")}),m.querySelector('[data-act="close-dossier"]')?.addEventListener("click",()=>{D=null,x=null,z()}),m.querySelector('[data-act="save-role"]')?.addEventListener("click",async()=>{try{const f=s?.value||"user",j=Number(p?.value||0);await a.api.setPlayerRole(o,f,j),h(`Cargo de ${o} atualizado para ${f.toUpperCase()} (GM ${j}).`),await R(o)}catch(f){h(f instanceof Error?f.message:String(f),"err")}}),m.querySelector('[data-act="kick-player"]')?.addEventListener("click",async()=>{try{await a.api.kickPlayer(o,E?.value||""),h(`Jogador ${o} kickado com sucesso.`),await R(o)}catch(f){h(f instanceof Error?f.message:String(f),"err")}}),m.querySelector('[data-act="unlock-player"]')?.addEventListener("click",async()=>{try{await a.api.unlockPlayer(o),h(`Sessão de ${o} destravada (login_status=0).`),await R(o)}catch(f){h(f instanceof Error?f.message:String(f),"err")}}),m.querySelector('[data-act="ban-player"]')?.addEventListener("click",async()=>{try{await a.api.setPlayerBan(o,!0,E?.value||"Banido pela administração"),h(`Conta ${o} BANIDA e desconectada.`),await R(o)}catch(f){h(f instanceof Error?f.message:String(f),"err")}}),m.querySelector('[data-act="unban-player"]')?.addEventListener("click",async()=>{try{await a.api.setPlayerBan(o,!1,""),h(`Banimento de ${o} removido.`),await R(o)}catch(f){h(f instanceof Error?f.message:String(f),"err")}}),m.querySelectorAll("[data-tp-char]").forEach(f=>{f.addEventListener("click",async()=>{const j=Number(f.getAttribute("data-tp-char")),U=f.getAttribute("data-tp-map")||"garner",v=Number(f.getAttribute("data-tp-x")),b=Number(f.getAttribute("data-tp-y"));try{await a.api.updateCharacter(j,{map:U,x:v,y:b}),h(`Personagem #${j} teleportado para ${U} (${v}, ${b}).`),await R(o)}catch(N){h(N instanceof Error?N.message:String(N),"err")}})}),m.querySelectorAll("[data-save-char]").forEach(f=>{f.addEventListener("click",async()=>{const j=Number(f.getAttribute("data-save-char")),U=f.closest("[data-char-id]");if(!U)return;const v={};U.querySelectorAll("[data-cf]").forEach(b=>{const N=b.getAttribute("data-cf");N&&(v[N]=Number(b.value))});try{await a.api.updateCharacter(j,v),h(`Atributos do personagem #${j} atualizados no banco de dados.`),await R(o)}catch(b){h(b instanceof Error?b.message:String(b),"err")}})}),m.querySelectorAll("[data-restore-char]").forEach(f=>{f.addEventListener("click",async()=>{const j=Number(f.getAttribute("data-restore-char"));try{await a.api.updateCharacter(j,{deleted:0}),h(`Personagem #${j} restaurado.`),await R(o)}catch(U){h(U instanceof Error?U.message:String(U),"err")}})}),m.querySelectorAll("[data-dlog]").forEach(f=>{f.addEventListener("click",()=>{k=f.dataset.dlog||"logins",z()})})}function we(){const r=w?.serverFiles||[];m.innerHTML=`
      <div class="glass-panel admin-toolbar">
        <div class="admin-filter-pills">
          ${[["all","📋 Todos"],["audit","🛡️ Auditoria"],["gateway","🌐 Gateway Ao Vivo"],["logins","🔑 Logins SQL"],["server","🖥️ Arquivos .log"],["player","🔍 Por Jogador"]].map(([E,f])=>`<button type="button" class="admin-pill${L===E?" active":""}" data-lsrc="${E}">${f}</button>`).join("")}
        </div>

        <div class="admin-inline-form" style="width:100%;margin-top:8px;">
          ${L==="player"?`
                <input type="search" class="admin-input" data-ref="logsPlayerQ" placeholder="Digite a conta (ex: dc42788024bf) ou nick do personagem (ex: TesteRobert)..." value="${d(_)}" />
                <button type="button" class="btn btn-primary btn-sm" data-act="run-player-logs">Buscar Logs do Jogador</button>
              `:`
                ${L==="server"?`<select class="admin-input" data-ref="logFileSelect" style="max-width:300px;">
                        ${r.map(E=>`<option value="${d(E.id)}" ${E.id===C?"selected":""}>${d(E.id)} (${(E.sizeBytes/1024).toFixed(1)} KB)</option>`).join("")}
                      </select>`:""}
                <input type="search" class="admin-input" data-ref="logsQ" placeholder="Filtrar linhas por texto, IP, ação ou conta..." value="${d(q)}" />
                <button type="button" class="btn btn-primary btn-sm" data-act="run-logs">Filtrar</button>
                <button type="button" class="btn btn-ghost btn-sm" data-act="export-logs">⬇ Exportar .txt</button>
              `}
        </div>
      </div>

      <article class="glass-panel admin-card">
        ${Ee()}
      </article>
    `,m.querySelectorAll("[data-lsrc]").forEach(E=>{E.addEventListener("click",()=>{L=E.dataset.lsrc||"all",S()})});const o=m.querySelector('[data-ref="logsQ"]'),s=m.querySelector('[data-ref="logFileSelect"]'),p=m.querySelector('[data-ref="logsPlayerQ"]');s?.addEventListener("change",()=>{C=s.value,S()}),m.querySelector('[data-act="run-logs"]')?.addEventListener("click",()=>{q=o?.value||"",S()}),o?.addEventListener("keydown",E=>{E.key==="Enter"&&(q=o.value,S())}),m.querySelector('[data-act="run-player-logs"]')?.addEventListener("click",()=>{_=p?.value||"",S()}),p?.addEventListener("keydown",E=>{E.key==="Enter"&&(_=p.value,S())}),m.querySelector('[data-act="export-logs"]')?.addEventListener("click",()=>{const E=Ae(),f=new Blob([E],{type:"text/plain;charset=utf-8"}),j=URL.createObjectURL(f),U=document.createElement("a");U.href=j,U.download=`arquipelago-logs-${L}-${Date.now()}.txt`,U.click(),URL.revokeObjectURL(j)})}function Ee(){if(L==="player"){if(!H)return'<p class="muted admin-empty">Digite uma conta ou nome de personagem acima para ver todos os logs cruzados (Logins SQL + Auditoria + Gateway + Arquivos dos Servidores).</p>';const s=H;return`
        <div class="admin-card-head">
          <h3>🔍 Resultado para "${d(s.query)}" ${s.matchedAccount?`· Conta <code class="mono-sm">${d(s.matchedAccount)}</code>`:""}</h3>
        </div>
        <div class="admin-logs-stream">
          <h4 class="admin-log-group-title">🔑 Logins SQL (${s.logs.logins.length})</h4>
          ${s.logs.logins.length===0?'<p class="muted">Nenhum login encontrado.</p>':s.logs.logins.map(p=>`<div class="admin-log-line mono-sm"><span class="badge badge-teal">LOGIN</span><span>${O(p.loginTime)} → ${p.logoutTime?O(p.logoutTime):"ATIVO"} · IP ${d(p.ip)}</span></div>`).join("")}

          <h4 class="admin-log-group-title">🛡️ Auditoria (${s.logs.audit.length})</h4>
          ${s.logs.audit.length===0?'<p class="muted">Nenhuma auditoria encontrada.</p>':s.logs.audit.map(p=>`<div class="admin-log-line mono-sm"><span class="badge badge-gold">${d(p.action)}</span><span>[${O(p.createdAt)}] ${d(p.actorName||p.actorAccount)} → ${d(p.targetAccount||"")} ${d(p.details||"")}</span></div>`).join("")}

          <h4 class="admin-log-group-title">🌐 Gateway &amp; 🖥️ Arquivos dos Servidores (${s.logs.gateway.length+s.logs.serverFiles.length})</h4>
          ${s.logs.gateway.map(p=>`<div class="admin-log-line mono-sm"><span class="badge badge-blue">GW/${d(p.category)}</span><span>[${O(p.ts)}] ${d(p.message)}</span></div>`).join("")}
          ${s.logs.serverFiles.map(p=>`<div class="admin-log-line mono-sm"><span class="badge badge-muted">${d(p.file)}</span><span>${d(p.text)}</span></div>`).join("")}
        </div>
      `}const r=w;if(!r)return'<p class="muted admin-empty">Carregando logs...</p>';const o=[];return(L==="all"||L==="audit")&&o.push(`
        <h4 class="admin-log-group-title">🛡️ Auditoria Administrativa (${r.audit.length})</h4>
        ${r.audit.length===0?'<p class="muted">Nenhum registro de auditoria.</p>':r.audit.map(s=>`<div class="admin-log-line mono-sm"><span class="badge badge-gold">${d(s.action)}</span><span>[${O(s.createdAt)}] <strong>${d(s.actorName||s.actorAccount)}</strong> ${s.targetAccount?`→ ${d(s.targetAccount)}`:""} ${s.targetChar?`(${d(s.targetChar)})`:""} ${d(s.details||"")}</span></div>`).join("")}
      `),(L==="all"||L==="gateway")&&o.push(`
        <h4 class="admin-log-group-title">🌐 Gateway em Tempo Real (${r.gateway.length})</h4>
        ${r.gateway.length===0?'<p class="muted">Sem eventos de gateway.</p>':r.gateway.map(s=>`<div class="admin-log-line mono-sm"><span class="badge badge-${s.level==="error"?"red":s.level==="warn"?"gold":"teal"}">${d(s.category)}</span><span>[${O(s.ts)}] ${d(s.message)} ${s.ip?`(${d(s.ip)})`:""}</span></div>`).join("")}
      `),(L==="all"||L==="logins")&&o.push(`
        <h4 class="admin-log-group-title">🔑 Logins / Sessões SQL (${r.logins.length})</h4>
        ${r.logins.length===0?'<p class="muted">Sem logins no filtro atual.</p>':r.logins.map(s=>`<div class="admin-log-line mono-sm"><span class="badge badge-teal">${d(s.gameAccount)}</span><span>${O(s.loginTime)} → ${s.logoutTime?O(s.logoutTime):"ATIVO"} · IP ${d(s.ip)}</span></div>`).join("")}
      `),L==="server"&&o.push(`
        <h4 class="admin-log-group-title">🖥️ ${d(C||"Log do Servidor")} (${r.serverLines.length} linhas)</h4>
        ${r.serverLines.length===0?'<p class="muted">Arquivo vazio ou sem correspondências.</p>':r.serverLines.map(s=>`<div class="admin-log-line mono-sm"><span>${d(s.text)}</span></div>`).join("")}
      `),`<div class="admin-logs-stream">${o.join("")}</div>`}function Ae(){const r=w;if(!r)return"";const o=[];for(const s of r.audit)o.push(`[AUDIT] [${s.createdAt}] ${s.action} ${s.actorAccount} -> ${s.targetAccount||""} ${s.details||""}`);for(const s of r.gateway)o.push(`[GW/${s.category}] [${s.ts}] ${s.message}`);for(const s of r.logins)o.push(`[LOGIN] ${s.gameAccount} ${s.loginTime} -> ${s.logoutTime||"ACTIVE"} IP=${s.ip}`);for(const s of r.serverLines)o.push(`[${s.file}] ${s.text}`);return o.join(`
`)}function ke(){const r=n;r&&(m.innerHTML=`
      <div class="admin-two-col">
        <article class="glass-panel admin-card">
          <div class="admin-card-head">
            <h3>🖥️ Processos do Servidor Ativos (${r.processes.length})</h3>
          </div>
          <div class="admin-table-wrap">
            <table class="admin-table">
              <thead><tr><th>Processo</th><th>PID</th><th>RAM</th><th>CPU</th><th>Iniciado</th></tr></thead>
              <tbody>
                ${r.processes.map(o=>`
                  <tr>
                    <td><span class="status-dot online-dot"></span> <strong>${d(o.name)}.exe</strong></td>
                    <td class="mono-sm">${o.pid}</td>
                    <td>${o.ramMb} MB</td>
                    <td>${o.cpuSec}s</td>
                    <td class="muted">${O(o.started)}</td>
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
    `,m.querySelectorAll("[data-srv-act]").forEach(o=>{o.addEventListener("click",async()=>{const s=o.getAttribute("data-srv-act");if(s&&window.confirm(`Confirmar ação "${s}" no servidor do jogo?`)){o.disabled=!0;try{await a.api.controlServer(s),h(`Comando ${s} executado com sucesso.`),window.setTimeout(()=>void S(),2500)}catch(p){h(p instanceof Error?p.message:String(p),"err")}finally{o.disabled=!1}}})}))}function xe(){m.innerHTML=`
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
              <input type="text" class="admin-input" name="dateLabel" placeholder="Data / Subtítulo" value="${d(new Date().toLocaleDateString("pt-BR"))}" />
            </div>
            <input type="text" class="admin-input" name="title" placeholder="Título do anúncio" required />
            <textarea class="admin-input admin-textarea" name="summary" rows="3" placeholder="Resumo principal..." required></textarea>
            <textarea class="admin-input admin-textarea" name="highlights" rows="3" placeholder="Destaques (1 por linha, opcional)"></textarea>
            <button type="submit" class="btn btn-primary">📢 Publicar Agora</button>
          </form>
        </article>

        <article class="glass-panel admin-card">
          <div class="admin-card-head"><h3>📰 Anúncios Publicados (${G.length})</h3></div>
          <div class="admin-feed">
            ${G.map(o=>`
              <div class="admin-feed-row">
                <div class="admin-feed-head">
                  <span><span class="badge badge-${d(o.tagKind)}">${d(o.tag)}</span> <strong>${d(o.title)}</strong></span>
                  ${o.id?`<button type="button" class="btn btn-danger btn-xs" data-del-ann="${o.id}">🗑</button>`:""}
                </div>
                <div class="admin-feed-body muted">${d(o.summary)}</div>
              </div>
            `).join("")}
          </div>
        </article>
      </div>
    `;const r=m.querySelector('[data-ref="annForm"]');r?.addEventListener("submit",async o=>{o.preventDefault();const s=new FormData(r),p=String(s.get("highlights")||"").split(/\r?\n/).map(E=>E.trim()).filter(Boolean);try{await a.api.createAnnouncement({tag:String(s.get("tag")||"NOVIDADE"),tagKind:String(s.get("tagKind")||"gold"),dateLabel:String(s.get("dateLabel")||""),title:String(s.get("title")||""),summary:String(s.get("summary")||""),highlights:p}),h("Anúncio publicado ao vivo no portal!"),await S()}catch(E){h(E instanceof Error?E.message:String(E),"err")}}),m.querySelectorAll("[data-del-ann]").forEach(o=>{o.addEventListener("click",async()=>{const s=Number(o.getAttribute("data-del-ann"));if(s)try{await a.api.deleteAnnouncement(s),h(`Anúncio #${s} removido.`),await S()}catch(p){h(p instanceof Error?p.message:String(p),"err")}})})}function Y(){const r=P||{exp:1,teamExp:1,drop:1,shipExp:1,fairyExp:1,missionGold:1,resource:1,maxLevel:80,extraExpMult:1,noDeathPenalty:!1,freeGuildCreate:!1,noticeSeq:0,noticeText:"",updatedBy:"Sistema",updatedAt:null},o=[];for(const v of i)for(const b of v.characters||[])b.deleted||o.push({id:b.id,name:b.name,level:b.level,job:b.job,account:v.gameAccount});o.sort((v,b)=>b.level-v.level||v.name.localeCompare(b.name)),!B&&o.length>0&&(B=o[0].id);const s=Math.round(r.exp*r.extraExpMult*100)/100,p=[{label:"1× Oficial",exp:1,teamExp:1,drop:1,shipExp:1,fairyExp:1,missionGold:1,resource:1,extraExpMult:1},{label:"2× Weekend",exp:2,teamExp:2,drop:1.5,shipExp:2,fairyExp:2,missionGold:2,resource:1.5,extraExpMult:1},{label:"5× Evento",exp:5,teamExp:5,drop:3,shipExp:5,fairyExp:5,missionGold:3,resource:3,extraExpMult:1},{label:"10× Fast",exp:10,teamExp:10,drop:5,shipExp:10,fairyExp:10,missionGold:5,resource:5,extraExpMult:1},{label:"50× Turbo",exp:50,teamExp:50,drop:10,shipExp:25,fairyExp:25,missionGold:10,resource:10,extraExpMult:1},{label:"100× Debug",exp:100,teamExp:100,drop:20,shipExp:50,fairyExp:50,missionGold:20,resource:20,extraExpMult:1},{label:"500× Max",exp:500,teamExp:500,drop:50,shipExp:100,fairyExp:100,missionGold:50,resource:50,extraExpMult:1}];m.innerHTML=`
      <div class="admin-two-col">
        <!-- Live Multipliers Form -->
        <article class="glass-panel admin-card">
          <div class="admin-card-head">
            <div>
              <h3>⚡ Multiplicadores do Servidor (Ao Vivo)</h3>
              <p class="muted" style="margin:2px 0 0;font-size:0.78rem">
                Hot-reload automático nos GameServers em até 5s · Última atualização: <strong>${d(r.updatedBy)}</strong> (${O(r.updatedAt)})
              </p>
            </div>
            <span class="badge badge-gold">EXP Efetivo: ${s}×</span>
          </div>

          <div class="admin-preset-bar">
            ${p.map((v,b)=>`<button type="button" class="btn btn-ghost btn-xs" data-rate-preset="${b}">${d(v.label)}</button>`).join("")}
          </div>

          <form class="admin-rates-form" data-ref="ratesForm">
            <div class="admin-rates-grid">
              <label class="admin-field">
                <span>EXP Solo (×)</span>
                <input type="number" step="0.1" min="0.1" max="10000" name="exp" class="admin-input" value="${r.exp}" />
              </label>
              <label class="admin-field">
                <span>EXP em Grupo (×)</span>
                <input type="number" step="0.1" min="0.1" max="10000" name="teamExp" class="admin-input" value="${r.teamExp}" />
              </label>
              <label class="admin-field">
                <span>Drop Rate (×)</span>
                <input type="number" step="0.1" min="0.1" max="1000" name="drop" class="admin-input" value="${r.drop}" />
              </label>
              <label class="admin-field">
                <span>EXP de Navio (×)</span>
                <input type="number" step="0.1" min="0.1" max="10000" name="shipExp" class="admin-input" value="${r.shipExp}" />
              </label>
              <label class="admin-field">
                <span>EXP de Fada (×)</span>
                <input type="number" step="0.1" min="0.1" max="10000" name="fairyExp" class="admin-input" value="${r.fairyExp}" />
              </label>
              <label class="admin-field">
                <span>Ouro de Missões (×)</span>
                <input type="number" step="0.1" min="0.1" max="10000" name="missionGold" class="admin-input" value="${r.missionGold}" />
              </label>
              <label class="admin-field">
                <span>Coleta / Recursos (×)</span>
                <input type="number" step="0.1" min="0.1" max="1000" name="resource" class="admin-input" value="${r.resource}" />
              </label>
              <label class="admin-field">
                <span>Mult. Extra de EXP (×)</span>
                <input type="number" step="0.1" min="0.1" max="10000" name="extraExpMult" class="admin-input" value="${r.extraExpMult}" />
              </label>
              <label class="admin-field">
                <span>Nível Máximo</span>
                <input type="number" step="1" min="1" max="255" name="maxLevel" class="admin-input" value="${r.maxLevel}" />
              </label>
            </div>

            <div class="admin-debug-toggles">
              <label class="admin-check-row">
                <input type="checkbox" name="noDeathPenalty"${r.noDeathPenalty?" checked":""} />
                <span><strong>🛡️ Sem Penalidade de Morte</strong> <small class="muted">(0% perda de EXP ao morrer — ideal para testes/debug)</small></span>
              </label>
              <label class="admin-check-row">
                <input type="checkbox" name="freeGuildCreate"${r.freeGuildCreate?" checked":""} />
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
              <span class="badge badge-teal">Seq #${r.noticeSeq}</span>
            </div>
            <p class="muted" style="font-size:0.8rem;margin:0 0 8px">
              Envia um aviso global dourado instantâneo dentro do mundo do jogo para todos os jogadores online.
            </p>
            <form class="admin-inline-form" data-ref="broadcastForm">
              <input type="text" name="message" class="admin-input" placeholder="Ex: Evento 10x EXP ativado por 2 horas! Bom jogo!" maxlength="200" required style="flex:1" />
              <button type="submit" class="btn btn-primary btn-sm">Enviar Notice</button>
            </form>
            ${r.noticeText?`<div class="muted" style="font-size:0.74rem;margin-top:6px">Último notice: <code>${d(r.noticeText)}</code></div>`:""}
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
                ${o.length===0?'<option value="0">Nenhum personagem disponível</option>':o.map(v=>`<option value="${v.id}"${v.id===B?" selected":""}>${d(v.name)} — Nv.${v.level} ${d(v.job)} (${d(v.account)})</option>`).join("")}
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
            <input type="search" class="admin-input" data-ref="itemSearchInput" placeholder="Buscar item (ex: Sword, 831, Fairy)..." value="${d(T)}" />
            <button type="button" class="btn btn-primary btn-xs" data-act="search-items">Buscar</button>
          </div>
        </div>
        <div class="admin-items-grid" data-ref="itemsGrid">
          ${F.map(v=>`
            <div class="admin-item-card">
              <div class="admin-item-ico"><img data-gm-icon="${d(v.icon)}" alt="" /></div>
              <div class="admin-item-meta">
                <strong>#${v.id} · ${d(v.name)}</strong>
                <small class="muted">Nv.${v.needLv} · ${Number(v.price||0).toLocaleString("pt-BR")} G</small>
              </div>
              <button type="button" class="btn btn-ghost btn-xs" data-copy-make="${v.id}" title="Copiar comando GM">&amp;make</button>
            </div>
          `).join("")}
        </div>
      </article>
    `,a.apiBaseUrl&&m.querySelectorAll("img[data-gm-icon]").forEach(v=>{ye(v,a.apiBaseUrl,v.dataset.gmIcon||"")});const E=m.querySelector('[data-ref="ratesForm"]');m.querySelectorAll("[data-rate-preset]").forEach(v=>{v.addEventListener("click",()=>{const b=p[Number(v.dataset.ratePreset)];if(!(!b||!E)){for(const[N,W]of Object.entries(b)){if(N==="label")continue;const ue=E.elements.namedItem(N);ue&&(ue.value=String(W))}h(`Preset "${b.label}" preenchido! Clique em "Aplicar Rates Ao Vivo" para ativar.`)}})}),E?.addEventListener("submit",async v=>{v.preventDefault();const b=new FormData(E);try{const N=await a.api.updateServerRates({exp:Number(b.get("exp")),teamExp:Number(b.get("teamExp")),drop:Number(b.get("drop")),shipExp:Number(b.get("shipExp")),fairyExp:Number(b.get("fairyExp")),missionGold:Number(b.get("missionGold")),resource:Number(b.get("resource")),extraExpMult:Number(b.get("extraExpMult")),maxLevel:Number(b.get("maxLevel")),noDeathPenalty:b.get("noDeathPenalty")==="on",freeGuildCreate:b.get("freeGuildCreate")==="on",announceInGame:b.get("announceInGame")==="on"});P=N.rates,h(`Rates atualizados ao vivo! (EXP ${N.rates.exp}× · Drop ${N.rates.drop}×)`),Y()}catch(N){h(N instanceof Error?N.message:String(N),"err")}}),m.querySelector('[data-act="reset-rates-1x"]')?.addEventListener("click",async()=>{try{P=(await a.api.updateServerRates({exp:1,teamExp:1,drop:1,shipExp:1,fairyExp:1,missionGold:1,resource:1,extraExpMult:1,maxLevel:80,noDeathPenalty:!1,freeGuildCreate:!1,announceInGame:!0})).rates,h("Rates restaurados para o padrão 1× oficial!"),Y()}catch(v){h(v instanceof Error?v.message:String(v),"err")}});const f=m.querySelector('[data-ref="broadcastForm"]');f?.addEventListener("submit",async v=>{v.preventDefault();const b=new FormData(f),N=String(b.get("message")||"").trim();if(N)try{const W=await a.api.sendLiveBroadcast(N);P&&(P.noticeSeq=W.noticeSeq,P.noticeText=W.message),h(`Broadcast #${W.noticeSeq} enviado para os GameServers!`),Y()}catch(W){h(W instanceof Error?W.message:String(W),"err")}});const j=m.querySelector('[data-ref="debugCharSelect"]');j?.addEventListener("change",()=>{B=Number(j.value)||0}),m.querySelectorAll("[data-debug-preset]").forEach(v=>{v.addEventListener("click",async()=>{const b=v.dataset.debugPreset;if(!B){h("Selecione um personagem primeiro.","err");return}v.disabled=!0;try{await a.api.applyDebugCharPreset(B,b),h(`Preset "${b}" aplicado ao personagem #${B}!`),await S()}catch(N){h(N instanceof Error?N.message:String(N),"err")}finally{v.disabled=!1}})});const U=async()=>{T=m.querySelector('[data-ref="itemSearchInput"]')?.value.trim()||"";try{F=(await a.api.searchGameItems(T,24)).items||[],Y()}catch(b){h(b instanceof Error?b.message:String(b),"err")}};m.querySelector('[data-act="search-items"]')?.addEventListener("click",()=>void U()),m.querySelector('[data-ref="itemSearchInput"]')?.addEventListener("keydown",v=>{v.key==="Enter"&&(v.preventDefault(),U())}),m.querySelectorAll("[data-copy-make]").forEach(v=>{v.addEventListener("click",async()=>{const b=`&make ${v.dataset.copyMake} 1`;try{await navigator.clipboard.writeText(b),h(`Comando "${b}" copiado! Cole no chat do jogo com sua conta GM.`)}catch{window.prompt("Comando GM:",b)}})})}return S(),e}class Re{constructor(e){M(this,"base");this.base=e.replace(/\/+$/,"")}async listCharacters(e={}){const t=new URLSearchParams;e.q&&t.set("q",e.q),e.job&&t.set("job",e.job),e.sort&&t.set("sort",e.sort);const n=await fetch(`${this.base}/api/characters${t.toString()?`?${t.toString()}`:""}`),i=await n.json().catch(()=>({}));if(!n.ok)throw new Error(i.error||`Erro HTTP ${n.status}`);return i}async getCharacter(e){const t=await fetch(`${this.base}/api/characters/${encodeURIComponent(e)}`),n=await t.json().catch(()=>({}));if(!t.ok)throw new Error(n.error||`Personagem não encontrado (${t.status})`);return n.character}}function $(a){return String(a??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function I(a){return Number(a||0).toLocaleString("pt-BR")}function ee(a){return a>=1e6?`${(a/1e6).toFixed(1)}M`:a>=1e4?`${(a/1e3).toFixed(1)}K`:I(a)}function ge(a){if(!a)return"Sem registro";const e=new Date(a);return Number.isNaN(e.getTime())?String(a).slice(0,19).replace("T"," "):e.toLocaleString("pt-BR",{day:"2-digit",month:"2-digit",year:"numeric",hour:"2-digit",minute:"2-digit"})}function Be(a){const e=new Re(a.apiBaseUrl),t=document.createElement("section");t.className="portal-section armory-section";let n=a.initialCharName||null,i="",c="all",u="level",D=[],x=[],k=0,L=0,C=null,q=null,_=0;t.innerHTML=`
    <div class="armory-toast hidden" data-ref="toast"></div>
    <div class="armory-stage" data-ref="stage">
      <div class="glass-panel armory-loading">Carregando galeria de personagens...</div>
    </div>
  `;const w=t.querySelector('[data-ref="stage"]'),H=t.querySelector('[data-ref="toast"]');function G(l){H.textContent=l,H.classList.remove("hidden"),_&&window.clearTimeout(_),_=window.setTimeout(()=>H.classList.add("hidden"),2600)}async function P(l){const h=a.buildShareUrl(l);try{await navigator.clipboard.writeText(h),G(`Link de ${l} copiado! Compartilhe com outros jogadores.`)}catch{window.prompt("Copie o link compartilhável:",h)}}async function T(){w.innerHTML='<div class="glass-panel armory-loading">Carregando personagens do servidor...</div>';try{const l=await e.listCharacters({q:i,job:c,sort:u});D=l.characters||[],x=l.jobs||[],k=l.total||0,L=l.onlineCount||0,B()}catch(l){w.innerHTML=`<div class="glass-panel armory-empty">Não foi possível carregar os personagens: ${$(l.message)}</div>`}}async function F(l,h=!0){n=l,q=null,h&&a.onSelectChar?.(l),w.innerHTML=`<div class="glass-panel armory-loading">Carregando ficha de <strong>${$(l)}</strong>...</div>`;try{C=await e.getCharacter(l);const g=C.look.slots.find(S=>S.filled);q=g?g.link:null,m()}catch(g){w.innerHTML=`
        <div class="glass-panel armory-empty">
          <p><strong>Personagem não encontrado:</strong> ${$(l)}</p>
          <p class="muted">${$(g.message)}</p>
          <button type="button" class="btn btn-primary btn-sm" data-act="back-roster">← Voltar para todos os personagens</button>
        </div>
      `,w.querySelector('[data-act="back-roster"]')?.addEventListener("click",()=>{n=null,C=null,a.onSelectChar?.(null),T()})}}function B(){w.innerHTML=`
      <div class="armory-hero glass-panel">
        <div class="armory-hero-left">
          <span class="eyebrow-pill">Armory · Somente Leitura · Preview Compartilhável</span>
          <h2>⚔️ Galeria de Personagens</h2>
          <p class="muted">Explore os aventureiros do Arquipélago DX9 e compartilhe o link da ficha completa de qualquer personagem com equipamentos, atributos e habilidades do último registro no servidor.</p>
        </div>
        <div class="armory-hero-kpis">
          <div class="armory-kpi">
            <span>Personagens</span>
            <strong>${I(k)}</strong>
          </div>
          <div class="armory-kpi online">
            <span>Online Agora</span>
            <strong>${I(L)}</strong>
          </div>
        </div>
      </div>

      <div class="armory-toolbar glass-panel">
        <div class="armory-search-wrap">
          <input type="search" class="armory-input" data-ref="search" placeholder="Buscar por nome, classe, guilda ou mapa..." value="${$(i)}" />
        </div>
        <div class="armory-filters">
          <select class="armory-select" data-ref="job">
            <option value="all">Todas as Classes</option>
            ${x.map(g=>`<option value="${$(g)}"${c===g?" selected":""}>${$(g)}</option>`).join("")}
          </select>
          <select class="armory-select" data-ref="sort">
            <option value="level"${u==="level"?" selected":""}>Ordenar: Maior Nível</option>
            <option value="gold"${u==="gold"?" selected":""}>Ordenar: Mais Ouro</option>
            <option value="fame"${u==="fame"?" selected":""}>Ordenar: Mais Fama</option>
            <option value="recent"${u==="recent"?" selected":""}>Ordenar: Mais Recentes</option>
          </select>
        </div>
      </div>

      ${D.length===0?'<div class="glass-panel armory-empty">Nenhum personagem encontrado com os filtros selecionados.</div>':`<div class="armory-grid">
              ${D.map(g=>`
                <article class="armory-card${g.online?" is-online":""}" data-char-card="${$(g.name)}">
                  <div class="armory-card-head">
                    <div class="armory-avatar-wrap">
                      <img class="armory-head-img" data-head-icon="${g.race.id}" alt="${$(g.name)}" />
                      <span class="armory-lv-badge">Nv.${g.level}</span>
                    </div>
                    <div class="armory-card-title">
                      <div class="armory-name-row">
                        <h3>${$(g.name)}</h3>
                        <span class="armory-state-pill ${g.online?"on":"off"}">${g.online?"Online":"Offline"}</span>
                      </div>
                      <div class="armory-sub">${$(g.job)} · ${$(g.race.name)}${g.guildName?` · 🛡️ ${$(g.guildName)}`:""}</div>
                      <div class="armory-map-tag">📍 ${$(g.mapLabel)} (${g.x}, ${g.y})</div>
                    </div>
                  </div>

                  <div class="armory-card-bars">
                    <div class="armory-bar-row">
                      <span>HP</span>
                      <div class="armory-bar"><div class="armory-bar-fill hp" style="width:${g.stats.hpPct}%"></div></div>
                      <strong>${ee(g.stats.hp)} / ${ee(g.stats.maxHp)}</strong>
                    </div>
                    <div class="armory-bar-row">
                      <span>SP</span>
                      <div class="armory-bar"><div class="armory-bar-fill sp" style="width:${g.stats.spPct}%"></div></div>
                      <strong>${ee(g.stats.sp)} / ${ee(g.stats.maxSp)}</strong>
                    </div>
                  </div>

                  <div class="armory-card-stats">
                    <span><small>ATQ</small><strong>${g.stats.combat.minAtk}-${g.stats.combat.maxAtk}</strong></span>
                    <span><small>DEF</small><strong>${g.stats.combat.def}</strong></span>
                    <span><small>EQUIP</small><strong>${g.equippedCount}/14</strong></span>
                    <span><small>OURO</small><strong>${ee(g.gold)}</strong></span>
                  </div>

                  <div class="armory-card-foot">
                    <span class="armory-seen">Salvo: ${ge(g.lastSeen)}</span>
                    <div class="armory-card-actions">
                      <button type="button" class="btn btn-ghost btn-xs" data-copy-char="${$(g.name)}" title="Copiar link compartilhável">🔗 Link</button>
                      <button type="button" class="btn btn-primary btn-xs" data-open-char="${$(g.name)}">Ver Ficha →</button>
                    </div>
                  </div>
                </article>
              `).join("")}
            </div>`}
    `,w.querySelectorAll("img[data-head-icon]").forEach(g=>{const S=Number(g.dataset.headIcon)||1,R=Math.max(1,Math.min(4,S));ce(a.apiBaseUrl,`texture/ui/HEAD/${R}.tga`).then(y=>{y&&(g.src=y)})});const l=w.querySelector('[data-ref="search"]');let h=0;l?.addEventListener("input",()=>{i=l.value,h&&window.clearTimeout(h),h=window.setTimeout(()=>void T(),220)}),w.querySelector('[data-ref="job"]')?.addEventListener("change",g=>{c=g.target.value,T()}),w.querySelector('[data-ref="sort"]')?.addEventListener("change",g=>{u=g.target.value,T()}),w.querySelectorAll("[data-open-char]").forEach(g=>{g.addEventListener("click",S=>{S.stopPropagation();const R=g.dataset.openChar;R&&F(R,!0)})}),w.querySelectorAll("[data-copy-char]").forEach(g=>{g.addEventListener("click",S=>{S.stopPropagation();const R=g.dataset.copyChar;R&&P(R)})}),w.querySelectorAll("[data-char-card]").forEach(g=>{g.addEventListener("click",()=>{const S=g.dataset.charCard;S&&F(S,!0)})})}function V(l){const h=q===l.link&&l.filled;return l.filled&&l.item?`
        <button type="button" class="sheet-eq-slot filled${h?" selected":""}" data-eq-link="${l.link}" title="${$(l.label)}: ${$(l.item.name)}">
          <img class="sheet-eq-ico" data-item-icon="${$(l.item.icon)}" alt="${$(l.item.name)}" />
          ${l.item.forgeLv>0?`<span class="sheet-eq-forge">+${l.item.forgeLv}</span>`:""}
          <span class="sheet-eq-slotname">${$(l.label)}</span>
        </button>
      `:`
      <div class="sheet-eq-slot empty" title="${$(l.label)} (vazio)">
        <span class="sheet-eq-ghost">${$(l.label)}</span>
      </div>
    `}function m(){const l=C;if(!l)return;const h=l.look.slots.filter(A=>A.side==="left"),g=l.look.slots.filter(A=>A.side==="right"),S=l.look.slots.find(A=>A.link===q&&A.filled)||null,R=a.buildShareUrl(l.name),y=l.stats;w.innerHTML=`
      <div class="sheet-topbar">
        <button type="button" class="btn btn-ghost btn-sm" data-act="back-roster">← Todos os Personagens</button>
        <div class="sheet-readonly-pill">🔒 Preview Somente Leitura · Último Estado Salvo no Servidor</div>
        <button type="button" class="btn btn-primary btn-sm" data-act="copy-share">🔗 Copiar Link Compartilhável</button>
      </div>

      <div class="sheet-layout">
        <!-- LEFT / TOP SHOWCASE: Paper-Doll Equipment + Character Artwork (Reference Image Style!) -->
        <div class="sheet-doll-card">
          <div class="sheet-identity-head">
            <div class="sheet-id-left">
              <div class="sheet-name-line">
                <h2>${$(l.name)}</h2>
                <span class="armory-state-pill ${l.online?"on":"off"}">${l.online?"● Online":"● Offline"}</span>
              </div>
              <div class="sheet-class-line">
                <span class="sheet-lv-pill">Nível ${l.level}</span>
                <span>${$(l.job)}</span>
                <span class="dot">·</span>
                <span>${$(l.race.name)}</span>
                ${l.guildName?`<span class="dot">·</span><span class="sheet-guild-tag">🛡️ ${$(l.guildName)} (Nv.${l.guildLevel})</span>`:""}
              </div>
              ${l.motto?`<div class="sheet-motto">“${$(l.motto)}”</div>`:""}
            </div>
            <div class="sheet-id-right">
              <span class="sheet-meta-chip">📍 ${$(l.mapLabel)} (${l.x}, ${l.y})</span>
              <span class="sheet-meta-chip">🕒 Último registro: ${ge(l.lastSeen)}</span>
            </div>
          </div>

          <div class="sheet-paperdoll-stage">
            <div class="sheet-eq-col left">
              ${h.map(V).join("")}
            </div>

            <div class="sheet-char-center">
              <div class="sheet-char-aura" aria-hidden="true"></div>
              <div class="sheet-medallion">
                <div class="sheet-medallion-ring">
                  <img class="sheet-char-art" data-char-artwork="texture/ui/HEAD/${Math.max(1,Math.min(4,l.race.id))}.tga" alt="${$(l.name)}" />
                </div>
                <span class="sheet-medallion-lv">Nv.${l.level}</span>
              </div>
              <div class="sheet-center-title">
                <strong>${$(l.name)}</strong>
                <span>${$(l.job)} · ${$(l.race.name)}</span>
                ${l.guildName?`<small>🛡️ ${$(l.guildName)}</small>`:""}
              </div>
              <div class="sheet-char-pedestal" aria-hidden="true"></div>
              <div class="sheet-char-badge-row">
                <span>Equipamentos: <strong>${l.equippedCount}/14</strong></span>
                <span>Habilidades: <strong>${l.skills.length}</strong></span>
              </div>
            </div>

            <div class="sheet-eq-col right">
              ${g.map(V).join("")}
            </div>
          </div>

          <!-- Read-only Selected Equipment Inspector -->
          <div class="sheet-equip-inspector">
            ${S?.item?`
              <div class="sheet-insp-ico">
                <img data-item-icon="${$(S.item.icon)}" alt="" />
              </div>
              <div class="sheet-insp-body">
                <div class="sheet-insp-title">
                  <strong>${$(S.item.name)}${S.item.forgeLv>0?` +${S.item.forgeLv}`:""}</strong>
                  <span class="sheet-insp-slot-tag">${$(S.label)}${S.item.needLv>0?` · Req. Nv.${S.item.needLv}`:""}</span>
                </div>
                <div class="sheet-insp-bonuses">
                  ${S.item.bonuses.length>0?S.item.bonuses.map(A=>`<span class="sheet-bonus-pill">${$(A.label)} ${A.value>0?"+":""}${A.value}${A.pct?"%":""}</span>`).join(""):`<span class="muted">${$(S.item.desc||"Sem atributos extras")}</span>`}
                  ${S.item.durMax>0?`<span class="sheet-dur-pill">Dur. ${S.item.durCur}/${S.item.durMax}</span>`:""}
                </div>
              </div>
            `:'<div class="muted" style="text-align:center;width:100%;font-size:0.8rem">Clique em qualquer equipamento equipado acima para inspecionar seus atributos (somente leitura).</div>'}
          </div>
        </div>

        <!-- RIGHT / BOTTOM: Complete Character Stats Sheet (Reference Image 0 Style!) -->
        <div class="sheet-stats-card">
          <div class="sheet-card-title">📊 Atributos do Personagem</div>

          <!-- Vitality Bars: HP / SP / EXP -->
          <div class="sheet-vitals-grid">
            <div class="sheet-vital-block">
              <div class="sheet-vital-head">
                <span class="vital-lbl hp">♥ Vida (HP)</span>
                <strong>${I(y.hp)} / ${I(y.maxHp)} (${y.hpPct}%)</strong>
              </div>
              <div class="sheet-vital-bar"><div class="sheet-vital-fill hp" style="width:${y.hpPct}%"></div></div>
            </div>

            <div class="sheet-vital-block">
              <div class="sheet-vital-head">
                <span class="vital-lbl sp">💧 Mana / SP</span>
                <strong>${I(y.sp)} / ${I(y.maxSp)} (${y.spPct}%)</strong>
              </div>
              <div class="sheet-vital-bar"><div class="sheet-vital-fill sp" style="width:${y.spPct}%"></div></div>
            </div>

            <div class="sheet-vital-block full">
              <div class="sheet-vital-head">
                <span class="vital-lbl exp">✦ Experiência (EXP)</span>
                <strong>${I(y.exp)} / ${I(y.expNextReq)} (${y.expPct}%)</strong>
              </div>
              <div class="sheet-vital-bar"><div class="sheet-vital-fill exp" style="width:${y.expPct}%"></div></div>
            </div>
          </div>

          <div class="sheet-divider"></div>

          <!-- Base Attributes -->
          <div class="sheet-group-label">Atributos Base ${y.ap>0?`<span class="sheet-free-pts">${y.ap} AP livre</span>`:""}</div>
          <div class="sheet-base-attrs">
            <div class="sheet-base-chip"><small>FOR</small><strong>${y.base.str}${y.base.gearStr?`<em>+${y.base.gearStr}</em>`:""}</strong></div>
            <div class="sheet-base-chip"><small>AGI</small><strong>${y.base.agi}${y.base.gearAgi?`<em>+${y.base.gearAgi}</em>`:""}</strong></div>
            <div class="sheet-base-chip"><small>ACC</small><strong>${y.base.dex}${y.base.gearDex?`<em>+${y.base.gearDex}</em>`:""}</strong></div>
            <div class="sheet-base-chip"><small>CON</small><strong>${y.base.con}${y.base.gearCon?`<em>+${y.base.gearCon}</em>`:""}</strong></div>
            <div class="sheet-base-chip"><small>ESP</small><strong>${y.base.sta}${y.base.gearSta?`<em>+${y.base.gearSta}</em>`:""}</strong></div>
            <div class="sheet-base-chip"><small>SOR</small><strong>${y.base.luk}${y.base.gearLuk?`<em>+${y.base.gearLuk}</em>`:""}</strong></div>
          </div>

          <div class="sheet-divider"></div>

          <!-- Combat Stats (2-column clean RPG layout like Reference Image 0) -->
          <div class="sheet-group-label">Combate &amp; Precisão</div>
          <div class="sheet-kv-two">
            <div class="sheet-kv-item"><span class="kv-ico">⚔️</span><div><small>Ataque</small><strong>${I(y.combat.minAtk)} – ${I(y.combat.maxAtk)}</strong></div></div>
            <div class="sheet-kv-item"><span class="kv-ico">💥</span><div><small>Chance Crítico</small><strong>${y.combat.critRate}%</strong></div></div>
            <div class="sheet-kv-item"><span class="kv-ico">⚡</span><div><small>Vel. de Ataque (ASPD)</small><strong>${I(y.combat.aspd)}</strong></div></div>
            <div class="sheet-kv-item"><span class="kv-ico">🎯</span><div><small>Acerto (HIT)</small><strong>${I(y.combat.hit)}</strong></div></div>
            <div class="sheet-kv-item"><span class="kv-ico">💨</span><div><small>Esquiva (FLEE)</small><strong>${I(y.combat.flee)}</strong></div></div>
            <div class="sheet-kv-item"><span class="kv-ico">🥾</span><div><small>Vel. Movimento</small><strong>${I(y.combat.mspd)}</strong></div></div>
          </div>

          <div class="sheet-divider"></div>

          <!-- Defense & Survival -->
          <div class="sheet-group-label">Defesa &amp; Sobrevivência</div>
          <div class="sheet-kv-two">
            <div class="sheet-kv-item"><span class="kv-ico">🛡️</span><div><small>Defesa (DEF)</small><strong>${I(y.combat.def)}</strong></div></div>
            <div class="sheet-kv-item"><span class="kv-ico">🪨</span><div><small>Resistência Física</small><strong>${y.combat.physResist}%</strong></div></div>
            <div class="sheet-kv-item"><span class="kv-ico">❤️‍🩹</span><div><small>Regen. de Vida</small><strong>${I(y.combat.hpRegen)} /s</strong></div></div>
            <div class="sheet-kv-item"><span class="kv-ico">🔮</span><div><small>Regen. de Mana</small><strong>${I(y.combat.spRegen)} /s</strong></div></div>
            <div class="sheet-kv-item"><span class="kv-ico">🍀</span><div><small>Bônus de Drop (MF)</small><strong>${y.combat.dropBonus}%</strong></div></div>
            <div class="sheet-kv-item"><span class="kv-ico">✨</span><div><small>Pontos de Skill (TP)</small><strong>${I(y.tp)}</strong></div></div>
          </div>

          <div class="sheet-divider"></div>

          <!-- Economy & World Snapshot -->
          <div class="sheet-group-label">Economia &amp; Aventura</div>
          <div class="sheet-kv-two">
            <div class="sheet-kv-item"><span class="kv-ico">🪙</span><div><small>Ouro</small><strong class="gold-val">${I(l.gold)} G</strong></div></div>
            <div class="sheet-kv-item"><span class="kv-ico">🏆</span><div><small>Fama / Reputação</small><strong>${I(l.fame)}</strong></div></div>
            <div class="sheet-kv-item"><span class="kv-ico">⛵</span><div><small>Nível Naval</small><strong>Nv.${l.sailLv}</strong></div></div>
            <div class="sheet-kv-item"><span class="kv-ico">🌿</span><div><small>Nível de Vida</small><strong>Nv.${l.liveLv}</strong></div></div>
            <div class="sheet-kv-item"><span class="kv-ico">🏠</span><div><small>Cidade Natal</small><strong>${$(l.birth)}</strong></div></div>
            <div class="sheet-kv-item"><span class="kv-ico">🆔</span><div><small>ID do Personagem</small><strong>#${l.id}</strong></div></div>
          </div>

          <div class="sheet-share-box">
            <span class="muted">Link direto para compartilhar:</span>
            <div class="sheet-share-row">
              <input type="text" readonly value="${$(R)}" class="sheet-share-input" data-ref="share-input" />
              <button type="button" class="btn btn-primary btn-xs" data-act="copy-share-inline">Copiar</button>
            </div>
          </div>
        </div>
      </div>

      <!-- Learned Skills Section (Read-Only) -->
      <div class="sheet-skills-card glass-panel">
        <div class="sheet-card-title">✨ Habilidades Aprendidas (${l.skills.length})</div>
        ${l.skills.length===0?'<div class="muted" style="font-size:0.84rem">Nenhuma habilidade registrada ainda.</div>':`<div class="sheet-skills-grid">
                ${l.skills.map(A=>`
                  <div class="sheet-skill-pill" title="${$(A.desc||A.name)}">
                    <div class="sheet-sk-ico">
                      ${A.icon?`<img data-item-icon="${$(A.icon)}" alt="" />`:`<span class="sheet-sk-fallback">${A.isLife?"🌿":"⚔️"}</span>`}
                    </div>
                    <div class="sheet-sk-info">
                      <strong>${$(A.name)}</strong>
                      <span>Nv.${A.level}${A.isLife?" · Vida":""}</span>
                    </div>
                  </div>
                `).join("")}
              </div>`}
      </div>
    `;const z=w.querySelector("img[data-char-artwork]");z&&z.dataset.charArtwork&&ce(a.apiBaseUrl,z.dataset.charArtwork).then(A=>{A&&(z.src=A)}),w.querySelectorAll("img[data-item-icon]").forEach(A=>{ye(A,a.apiBaseUrl,A.dataset.itemIcon||"")}),w.querySelector('[data-act="back-roster"]')?.addEventListener("click",()=>{n=null,C=null,a.onSelectChar?.(null),T()}),w.querySelector('[data-act="copy-share"]')?.addEventListener("click",()=>void P(l.name)),w.querySelector('[data-act="copy-share-inline"]')?.addEventListener("click",()=>void P(l.name)),w.querySelector('[data-ref="share-input"]')?.addEventListener("click",A=>{A.target.select()}),w.querySelectorAll("[data-eq-link]").forEach(A=>{A.addEventListener("click",()=>{q=Number(A.dataset.eqLink),m()})})}return n?F(n,!1):T(),t}class je{constructor(e,t){this.apiBaseUrl=e,this.getToken=t}async request(e,t={}){const n=this.getToken();if(!n)throw new Error("Sessão de administrador não encontrada.");const i={Authorization:`Bearer ${n}`,...t.headers};t.body&&!i["Content-Type"]&&(i["Content-Type"]="application/json");const c=await fetch(`${this.apiBaseUrl}${e}`,{...t,headers:i,cache:"no-store"}),u=await c.json().catch(()=>({}));if(!c.ok)throw new Error(String(u.error??`HTTP ${c.status}`));return u}getOverview(){return this.request("/api/admin/overview")}listPlayers(e="",t="all"){const n=new URLSearchParams;return e&&n.set("q",e),t&&n.set("filter",t),this.request(`/api/admin/players?${n.toString()}`)}getPlayerDetail(e){return this.request(`/api/admin/players/${encodeURIComponent(e)}`)}setPlayerRole(e,t,n){return this.request(`/api/admin/players/${encodeURIComponent(e)}/role`,{method:"POST",body:JSON.stringify({role:t,gmLevel:n})})}setPlayerBan(e,t,n=""){return this.request(`/api/admin/players/${encodeURIComponent(e)}/ban`,{method:"POST",body:JSON.stringify({banned:t,reason:n})})}kickPlayer(e,t=""){return this.request(`/api/admin/players/${encodeURIComponent(e)}/kick`,{method:"POST",body:JSON.stringify({reason:t})})}unlockPlayer(e){return this.request(`/api/admin/players/${encodeURIComponent(e)}/unlock`,{method:"POST",body:JSON.stringify({})})}updateCharacter(e,t){return this.request(`/api/admin/characters/${e}/update`,{method:"POST",body:JSON.stringify(t)})}getGeneralLogs(e={}){const t=new URLSearchParams;return e.source&&t.set("source",e.source),e.file&&t.set("file",e.file),e.q&&t.set("q",e.q),e.limit&&t.set("limit",String(e.limit)),this.request(`/api/admin/logs/general?${t.toString()}`)}getPlayerLogs(e){return this.request(`/api/admin/logs/player/${encodeURIComponent(e)}`)}controlServer(e){return this.request("/api/admin/server/control",{method:"POST",body:JSON.stringify({action:e})})}listAnnouncements(){return this.request("/api/admin/announcements")}createAnnouncement(e){return this.request("/api/admin/announcements",{method:"POST",body:JSON.stringify(e)})}deleteAnnouncement(e){return this.request(`/api/admin/announcements/${e}`,{method:"DELETE"})}getServerRates(){return this.request("/api/admin/rates")}updateServerRates(e){return this.request("/api/admin/rates",{method:"POST",body:JSON.stringify(e)})}sendLiveBroadcast(e){return this.request("/api/admin/debug/broadcast",{method:"POST",body:JSON.stringify({message:e})})}applyDebugCharPreset(e,t){return this.request("/api/admin/debug/char-preset",{method:"POST",body:JSON.stringify({charId:e,preset:t})})}searchGameItems(e,t=40){const n=new URLSearchParams({q:e,limit:String(t)});return this.request(`/api/admin/debug/items?${n.toString()}`)}}async function Oe(a){if(!a)return[];const e=await fetch(`${a}/api/announcements`,{cache:"no-store"});if(!e.ok)return[];const t=await e.json();return Array.isArray(t.announcements)?t.announcements:[]}const Ue=[{tag:"NOVIDADE",tagKind:"gold",dateLabel:"Beta Aberto · 2026",title:"Arquipélago DX9 agora jogável direto do navegador!",summary:"Lançamos o Portal Web e o Cliente Nativo C++ em WebAssembly + WebGL 2 para PC, Android e iOS. Entre com um toque usando Google ou Discord sem baixar instaladores.",highlights:["HUD móvel nativo com joystick 360°, arco de habilidades, poções e menus otimizados","Editor livre de HUD no PC e no celular (posição, tamanho até 220% e rotação horizontal/vertical)","Desempenho suave em 60 FPS com streaming de assets sob demanda"]},{tag:"CROSS-PLAY",tagKind:"teal",dateLabel:"Servidor Unificado",title:"Mesmo mundo entre Cliente PC DX9 e Web Mobile",summary:"Todos os jogadores compartilham exatamente o mesmo servidor oficial em tempo real. Personagens, níveis, equipamentos, chat, missões e combates são sincronizados.",highlights:["Encontre amigos do cliente Windows diretamente em Argent City, Shaitan e Icicle","Chat minimalista, padrão ou imersivo e controle moderno WASD no PC","Keepalive em segundo plano para manter sua sessão estável"]}];function Q(a){return String(a??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function Ge(a=""){const e=document.createElement("section");e.className="portal-section";const t=n=>{const i=e.querySelector('[data-ref="newsGrid"]');i&&(i.innerHTML=n.map(c=>`
        <article class="glass-panel news-card">
          <div class="news-meta">
            <span class="badge badge-${Q(c.tagKind||"gold")}">${Q(c.tag)}</span>
            <span class="muted">${Q(c.dateLabel||"")}</span>
          </div>
          <h3>${Q(c.title)}</h3>
          <p class="news-summary">${Q(c.summary)}</p>
          ${c.highlights?.length?`<ul class="news-list">${c.highlights.map(u=>`<li>${Q(u)}</li>`).join("")}</ul>`:""}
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
  `,t(Ue),a&&Oe(a).then(n=>{n.length>0&&t(n)}).catch(()=>{}),e}const _e={garner:"Argent City (Ascaron)",magicsea:"Shaitan City (Magical Ocean)",darkblue:"Icicle Castle (Deep Blue)",arquipelago:"Ilha do Arquipélago"};function K(a){return String(a??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function He(a){const e=document.createElement("section");e.className="portal-section play-hub-section";const t=a.user.characters||[],n=a.user.provider==="discord"?"Discord":"Google";return e.innerHTML=`
    <div class="play-hero glass-panel">
      <div class="play-hero-content">
        <div class="play-hero-badges">
          <span class="eyebrow-pill">WebAssembly + WebGL 2 Nativo</span>
          ${a.user.isAdmin?'<span class="badge badge-gold">👑 Administrador</span>':""}
        </div>
        <h1>Pronto para zarpar, ${K(a.user.displayName)}!</h1>
        <p class="muted">
          Sua sessão via <strong>${n}</strong> (<code class="mono-sm">${K(a.user.gameAccount)}</code>) já está autenticada no portal.
          Ao clicar em <strong>Entrar no Jogo</strong>, o cliente 3D carrega direto no servidor sem precisar fazer login novamente.
        </p>

        <div class="auth-status-banner ${a.status.online?"online":"offline"}" style="margin: 14px 0 18px;">
          <span class="status-dot"></span>
          <span>${K(a.status.detail)}${a.status.latencyMs!==null?` · ${a.status.latencyMs} ms`:""}</span>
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

      ${t.length>0?`<div class="play-chars-grid">
              ${t.map(i=>`
                <article class="glass-panel play-char-card">
                  <div class="play-char-head">
                    <div>
                      <h3>${K(i.name)}</h3>
                      <span class="badge badge-teal">${K(i.job||"Newbie")} · Nv. ${i.level}</span>
                    </div>
                    <span class="play-char-gold">🪙 ${Number(i.gold||0).toLocaleString("pt-BR")} G</span>
                  </div>
                  <div class="play-char-loc muted">
                    📍 ${K(_e[i.map]||i.map)} (${Math.round(i.x/100)}, ${Math.round(i.y/100)})
                  </div>
                  <button type="button" class="btn btn-primary btn-block" data-launch-char="${K(i.name)}" ${a.status.online?"":"disabled"}>
                    ▶ Entrar com ${K(i.name)}
                  </button>
                </article>
              `).join("")}
            </div>`:`<div class="glass-panel play-empty-chars">
              <p class="muted">Nenhum personagem criado ainda nesta conta. Clique em <strong>Entrar no Arquipélago</strong> para criar seu primeiro pirata dentro do jogo!</p>
            </div>`}
    </div>
  `,e.querySelector('[data-action="launch-main"]')?.addEventListener("click",()=>a.onLaunchGame()),e.querySelector('[data-action="open-admin"]')?.addEventListener("click",()=>a.onOpenAdmin?.()),e.querySelector('[data-action="refresh"]')?.addEventListener("click",a.onRefreshStatus),e.querySelectorAll("[data-launch-char]").forEach(i=>{i.addEventListener("click",()=>{const c=i.getAttribute("data-launch-char")||void 0;a.onLaunchGame(c)})}),e}const ve=[{id:"jogar",label:"Jogar",icon:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><polygon points="6 3 20 12 6 21 6 3"/></svg>'},{id:"personagens",label:"Personagens",icon:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>'},{id:"anuncios",label:"Anúncios",icon:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2"/><path d="M10 6h8"/><path d="M10 10h8"/><path d="M10 14h4"/></svg>'},{id:"loja",label:"Loja",icon:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>'},{id:"conta",label:"Conta",icon:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>'},{id:"admin",label:"Admin",adminOnly:!0,icon:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>'}];class Fe{constructor(e,t){M(this,"root");M(this,"mainSlot");M(this,"topNav");M(this,"bottomNav");M(this,"statusEl");M(this,"userBadgeEl");M(this,"callbacks");this.callbacks=t,this.root=document.createElement("div"),this.root.className="portal-shell",this.topNav=document.createElement("header"),this.topNav.className="portal-header",this.topNav.innerHTML=`
      <div class="portal-header-inner">
        <div class="brand-lockup">
          <img src="/arquipelago-dx9-web/icon.svg" alt="" width="30" height="30" />
          <div class="brand-text">
            <strong>${e.serverName}</strong>
            <span>Portal Web 3D</span>
          </div>
        </div>
        <nav class="desktop-nav" aria-label="Navegação principal">
          ${ve.map(n=>`
            <button type="button" class="nav-tab${n.adminOnly?" nav-tab-admin hidden":""}" data-tab="${n.id}"${n.adminOnly?' data-admin-only="1"':""}>
              ${n.icon}
              <span>${n.label}</span>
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
    `,this.statusEl=this.topNav.querySelector('[data-ref="status"]'),this.userBadgeEl=this.topNav.querySelector('[data-ref="userBadge"]'),this.userBadgeEl.addEventListener("click",()=>this.callbacks.onTabChange("conta")),this.mainSlot=document.createElement("main"),this.mainSlot.className="portal-main",this.bottomNav=document.createElement("nav"),this.bottomNav.className="mobile-bottom-nav",this.bottomNav.setAttribute("aria-label","Navegação móvel"),this.bottomNav.innerHTML=ve.map(n=>`
      <button type="button" class="mobile-nav-tab${n.adminOnly?" nav-tab-admin hidden":""}" data-tab="${n.id}"${n.adminOnly?' data-admin-only="1"':""}>
        ${n.icon}
        <span>${n.label}</span>
      </button>
    `).join(""),this.root.append(this.topNav,this.mainSlot,this.bottomNav),this.root.querySelectorAll("[data-tab]").forEach(n=>{n.addEventListener("click",()=>{const i=n.dataset.tab;i&&this.callbacks.onTabChange(i)})})}setActiveTab(e){this.root.querySelectorAll("[data-tab]").forEach(t=>{t.classList.toggle("active",t.dataset.tab===e)})}setImmersiveMode(e){document.body.classList.toggle("in-world",e),this.root.classList.toggle("immersive",e)}updateStatus(e){this.statusEl.classList.toggle("online",e.online),this.statusEl.classList.toggle("offline",!e.online);const t=e.online?`Online${e.latencyMs!==null?` · ${e.latencyMs}ms`:""}`:e.configured?"Offline":"Sem Gateway";this.statusEl.innerHTML=`<span class="status-dot"></span><span>${t}</span>`}updateUser(e){const t=!!e?.isAdmin;if(this.root.querySelectorAll('[data-admin-only="1"]').forEach(n=>{n.classList.toggle("hidden",!t)}),!e){this.userBadgeEl.textContent="Entrar",this.userBadgeEl.classList.remove("logged-in","is-admin");return}this.userBadgeEl.innerHTML=t?`<span class="admin-crown-pill">ADMIN</span><span>${e.displayName.slice(0,14)}</span>`:e.displayName.slice(0,16),this.userBadgeEl.classList.add("logged-in"),this.userBadgeEl.classList.toggle("is-admin",t)}setContent(e){this.mainSlot.innerHTML="",this.mainSlot.appendChild(e)}}const Ve=[{name:"Velas do Corsário Dourado",category:"Visual de Navio",description:"Conjunto de velas bordadas com brasão dourado do Arquipélago para qualquer embarcação.",icon:"⛵",accent:"#E8B84B"},{name:"Casco Ébano Real",category:"Visual de Navio",description:"Acabamento em madeira escura com detalhes turquesa fosforescentes sob a luz do mar.",icon:"⚓",accent:"#2DD4BF"},{name:"Traje do Almirante",category:"Aparência",description:"Casaco náutico cerimonial e tricórnio clássico — puramente estético.",icon:"🧭",accent:"#38BDF8"},{name:"Bandeira Pioneiro Beta",category:"Emblema",description:"Flâmula comemorativa exclusiva para navegadores da temporada inaugural.",icon:"🏴‍☠️",accent:"#F59E0B"}];function ze(){const a=document.createElement("section");return a.className="portal-section",a.innerHTML=`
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
      ${Ve.map(e=>`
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
  `,a}const se="arquipelago_session_token",oe="arquipelago_session_user",he="https://accounts.google.com/gsi/client";let ne=null;function le(a,e,t){const n=a.user&&typeof a.user=="object"?a.user:a,c=String(n.provider??a.provider??t??"google").toLowerCase()==="discord"?"discord":"google",u=String(n.displayName??n.name??n.username??n.global_name??a.displayName??a.name??"Navegador"),D=String(n.gameAccount??n.accountName??n.game_account??n.actName??a.gameAccount??a.accountName??u),x=typeof n.avatarUrl=="string"?n.avatarUrl:typeof n.avatar=="string"?n.avatar:typeof n.picture=="string"?n.picture:void 0,k=typeof n.email=="string"?n.email:void 0,L=String(a.sessionToken??a.token??n.sessionToken??e),C=String(n.id??n.sub??a.id??D),q=Number(n.gmLevel??a.gmLevel??0)||0,_=String(n.role??a.role??(q>=99?"admin":"user")).toLowerCase(),w=!!(n.isAdmin??a.isAdmin)||_==="admin"||q>=99,H=w?"admin":_==="mod"?"mod":"user",G=a.account&&typeof a.account=="object"?a.account:{},P=Array.isArray(G.characters)?G.characters:Array.isArray(n.characters)?n.characters:void 0;return{id:C,provider:c,displayName:u,avatarUrl:x,email:k,gameAccount:D,sessionToken:L,role:H,isAdmin:w,gmLevel:q,imp:typeof G.imp=="number"?G.imp:void 0,credit:typeof G.credit=="number"?G.credit:void 0,characters:P}}class We{constructor(e){M(this,"config");M(this,"user",null);M(this,"listeners",new Set);this.config=e}get currentUser(){return this.user}get sessionToken(){return this.user?.sessionToken??localStorage.getItem(se)}subscribe(e){return this.listeners.add(e),()=>this.listeners.delete(e)}setUser(e){this.user=e,e?(localStorage.setItem(se,e.sessionToken),localStorage.setItem(oe,JSON.stringify(e))):(localStorage.removeItem(se),localStorage.removeItem(oe));for(const t of this.listeners)t(e)}async initialize(){const e=this.consumeDiscordHashToken();if(e)try{return{user:await this.loginWithDiscordToken(e)}}catch(n){return{user:null,error:n instanceof Error?n.message:"Falha ao autenticar com Discord."}}const t=localStorage.getItem(se);if(!t)return{user:null};if(!this.config.apiBaseUrl){const n=this.readCachedUser();return n?(this.user=n,{user:n}):{user:null}}try{const n=await fetch(`${this.config.apiBaseUrl}/api/me`,{method:"GET",headers:{Authorization:`Bearer ${t}`}});if(!n.ok){const u=await n.json().catch(()=>({}));return(n.status===401||n.status===403)&&this.setUser(null),{user:null,error:n.status===403&&u.error?String(u.error):void 0}}const i=await n.json(),c=le(i,t);return this.setUser(c),{user:c}}catch{const n=this.readCachedUser();return n?(this.user=n,{user:n}):{user:null}}}readCachedUser(){try{const e=localStorage.getItem(oe);return e?JSON.parse(e):null}catch{return null}}consumeDiscordHashToken(){const e=window.location.hash;if(!e||!e.includes("access_token="))return null;const n=new URLSearchParams(e.slice(1)).get("access_token");if(n){const i=`${window.location.pathname}${window.location.search}`;window.history.replaceState(null,"",i)}return n}getCleanRedirectUri(){const e="/arquipelago-dx9-web/";return`${window.location.origin}${e.endsWith("/")?e:`${e}/`}`}startDiscordLogin(){try{sessionStorage.setItem("arquipelago_post_login_path",window.location.pathname+window.location.search)}catch{}const e=encodeURIComponent(this.getCleanRedirectUri()),t=`https://discord.com/oauth2/authorize?client_id=${encodeURIComponent(this.config.discordClientId)}&response_type=token&redirect_uri=${e}&scope=identify`;window.location.assign(t)}async loginWithDiscordToken(e){this.assertApiConfigured();const t=await fetch(`${this.config.apiBaseUrl}/api/auth/discord`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({accessToken:e})}),n=await t.json().catch(()=>({}));if(!t.ok)throw new Error(String(n.error??n.message??`Erro Discord (${t.status})`));const i=le(n,"","discord");if(!i.sessionToken)throw new Error("Servidor não retornou token de sessão.");return this.setUser(i),i}async loginWithGoogleIdToken(e){this.assertApiConfigured();const t=await fetch(`${this.config.apiBaseUrl}/api/auth/google`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({idToken:e})}),n=await t.json().catch(()=>({}));if(!t.ok)throw new Error(String(n.error??n.message??`Erro Google (${t.status})`));const i=le(n,"","google");if(!i.sessionToken)throw new Error("Servidor não retornou token de sessão.");return this.setUser(i),i}loadGoogleScript(){return window.google?.accounts?.id?Promise.resolve():ne||(ne=new Promise((e,t)=>{const n=document.querySelector(`script[src="${he}"]`);if(n){n.addEventListener("load",()=>e(),{once:!0}),n.addEventListener("error",()=>t(new Error("Falha ao carregar Google Sign-In.")),{once:!0});return}const i=document.createElement("script");i.src=he,i.async=!0,i.defer=!0,i.onload=()=>e(),i.onerror=()=>t(new Error("Falha ao carregar Google Sign-In.")),document.head.appendChild(i)}),ne)}async mountGoogleButton(e,t,n){try{await this.loadGoogleScript();const i=window.google?.accounts?.id;return i?(i.initialize({client_id:this.config.googleClientId,ux_mode:"popup",callback:async c=>{if(!c.credential){n("Credencial do Google não recebida.");return}try{const u=await this.loginWithGoogleIdToken(c.credential);t(u)}catch(u){n(u instanceof Error?u.message:"Falha na autenticação Google.")}}}),e.innerHTML="",i.renderButton(e,{theme:"filled_black",size:"large",text:"signin_with",shape:"rectangular",width:Math.min(340,Math.max(240,e.clientWidth||300)),locale:"pt-BR"}),!0):!1}catch{return!1}}triggerGooglePrompt(){window.google?.accounts?.id?.prompt()}logout(){this.setUser(null)}async checkServerStatus(){if(!this.config.apiBaseUrl)return{online:!1,configured:!1,latencyMs:null,detail:"Gateway aguardando configuração (config.json ou ?api=)"};const e=performance.now();try{const t=await fetch(`${this.config.apiBaseUrl}/api/health`,{method:"GET",cache:"no-store"}),n=Math.round(performance.now()-e);if(!t.ok)return{online:!1,configured:!0,latencyMs:n,detail:`Servidor respondeu HTTP ${t.status}`};const i=await t.json().catch(()=>({})),c=String(i.status??"ok").toLowerCase(),u=c==="ok"||c==="online"||i.ok===!0;return{online:u,configured:!0,latencyMs:n,detail:u?"Online — Cross-Play Ativo":"Servidor em manutenção",playersOnline:typeof i.playersOnline=="number"?i.playersOnline:void 0}}catch{return{online:!1,configured:!0,latencyMs:null,detail:"Servidor temporariamente inacessível"}}}assertApiConfigured(){if(!this.config.apiBaseUrl)throw new Error("O servidor gateway ainda não está configurado neste portal. Configure public/config.json ou use ?api=URL.")}}const X="/arquipelago-dx9-web/".replace(/\/+$/,""),Je={overview:"",players:"jogadores",debug:"debug",logs:"logs",server:"servidor",announcements:"anuncios"},Ke={"":"overview",jogadores:"players",players:"players",debug:"debug",rates:"debug",logs:"logs",servidor:"server",server:"server",anuncios:"announcements",announcements:"announcements"};function de(a,e){let t=a;X&&t.startsWith(X)&&(t=t.slice(X.length));const n=t.replace(/^\/+|\/+$/g,"").split("/").filter(Boolean),i=(n[0]||"").toLowerCase();if(i==="personagens"||i==="personagem"||i==="characters"||i==="armory")return{tab:"personagens",adminSub:"overview",charName:n[1]?decodeURIComponent(n[1]):null};if(i==="anuncios"||i==="news")return{tab:"anuncios",adminSub:"overview",charName:null};if(i==="loja"||i==="store")return{tab:"loja",adminSub:"overview",charName:null};if(i==="conta"||i==="account")return{tab:"conta",adminSub:"overview",charName:null};if(i==="admin")return{tab:"admin",adminSub:Ke[(n[1]||"").toLowerCase()]||"overview",charName:null};const c=new URLSearchParams(e).get("tab");return c&&["jogar","personagens","anuncios","loja","conta","admin"].includes(c)?{tab:c,adminSub:"overview",charName:null}:{tab:"jogar",adminSub:"overview",charName:null}}function ae(a,e="overview",t){const n=X||"",i=window.location.search;if(a==="jogar")return`${n}/${i}`;if(a==="personagens")return t?`${n}/personagens/${encodeURIComponent(t)}${i}`:`${n}/personagens${i}`;if(a==="admin"){const c=Je[e];return c?`${n}/admin/${c}${i}`:`${n}/admin${i}`}return`${n}/${a}${i}`}class Qe{constructor(){M(this,"config");M(this,"auth");M(this,"adminApi");M(this,"shell");M(this,"activeTab","jogar");M(this,"activeAdminSub","overview");M(this,"activeCharName",null);M(this,"user",null);M(this,"status",{online:!1,configured:!1,latencyMs:null,detail:"Verificando servidor..."});M(this,"authError")}async start(){const e=document.getElementById("app");if(!e)return;const t=de(window.location.pathname,window.location.search);this.activeTab=t.tab,this.activeAdminSub=t.adminSub,this.activeCharName=t.charName||null,this.config=await qe(),this.auth=new We(this.config),this.adminApi=new je(this.config.apiBaseUrl,()=>this.auth.sessionToken),this.shell=new Fe(this.config,{onTabChange:u=>{this.navigateTo(u,"overview",!0)}}),e.appendChild(this.shell.root),this.shell.setActiveTab(this.activeTab),window.addEventListener("popstate",()=>{const u=de(window.location.pathname,window.location.search);this.navigateTo(u.tab,u.adminSub,!1,u.charName||null)});const n=window.location.hash.includes("access_token="),[i,c]=await Promise.all([this.auth.checkServerStatus(),this.auth.initialize()]);if(this.status=i,this.shell.updateStatus(this.status),this.user=c.user,this.authError=c.error,this.shell.updateUser(this.user),this.user&&n)try{const u=sessionStorage.getItem("arquipelago_post_login_path");if(u){if(sessionStorage.removeItem("arquipelago_post_login_path"),u.includes("/play")){window.location.replace(u);return}const D=new URL(u,window.location.origin),x=de(D.pathname,D.search);(x.tab!=="admin"||this.user.isAdmin)&&(this.activeTab=x.tab,this.activeAdminSub=x.adminSub,window.history.replaceState(null,"",ae(this.activeTab,this.activeAdminSub)))}}catch{}this.activeTab==="admin"&&!this.user?.isAdmin&&(this.activeTab="jogar",this.activeAdminSub="overview",window.history.replaceState(null,"",ae("jogar"))),this.shell.setActiveTab(this.activeTab),this.renderActiveTab(),window.setInterval(()=>{this.refreshServerStatus()},3e4)}navigateTo(e,t="overview",n=!0,i=null){if(e==="admin"&&!this.user?.isAdmin&&(e="jogar",t="overview"),this.activeTab=e,this.activeAdminSub=t,this.activeCharName=e==="personagens"?i:null,this.shell.setActiveTab(e),n){const c=ae(e,t,this.activeCharName);window.location.pathname+window.location.search!==c&&window.history.pushState(null,"",c)}this.renderActiveTab()}async refreshServerStatus(){this.status=await this.auth.checkServerStatus(),this.shell.updateStatus(this.status),(this.activeTab==="conta"||this.activeTab==="jogar")&&this.renderActiveTab()}async handleAuthenticated(e){this.user=e,this.authError=void 0,this.shell.updateUser(e);const t=await this.auth.initialize();t.user&&(this.user=t.user,this.shell.updateUser(t.user));try{const i=sessionStorage.getItem("arquipelago_post_login_path");if(i&&(sessionStorage.removeItem("arquipelago_post_login_path"),i.includes("/play"))){window.location.assign(i);return}}catch{}const n=this.activeTab==="admin"&&this.user?.isAdmin?"admin":"jogar";this.navigateTo(n,this.activeAdminSub,!0)}launchWasmGame(e){if(!this.user){this.navigateTo("jogar","overview",!0);return}const t=new URLSearchParams;t.set("autostart","1");const n=new URLSearchParams(window.location.search).get("api");n&&t.set("gateway",n),e&&t.set("char",e);const i=X||"",c=t.toString();window.location.assign(`${i}/play/${c?`?${c}`:""}`)}handleLogout(){this.auth.logout(),this.user=null,this.shell.updateUser(null),this.navigateTo("jogar","overview",!0)}renderActiveTab(){switch(this.activeTab){case"jogar":this.user?this.shell.setContent(He({user:this.user,config:this.config,status:this.status,onLaunchGame:e=>this.launchWasmGame(e),onOpenAdmin:this.user.isAdmin?()=>this.navigateTo("admin","overview",!0):void 0,onRefreshStatus:()=>void this.refreshServerStatus()})):this.shell.setContent(be({auth:this.auth,config:this.config,status:this.status,initialError:this.authError,onAuthenticated:e=>void this.handleAuthenticated(e)}));break;case"personagens":this.shell.setContent(Be({apiBaseUrl:this.config.apiBaseUrl,initialCharName:this.activeCharName,buildShareUrl:e=>{const t=X||"";return`${window.location.origin}${t}/personagens/${encodeURIComponent(e)}`},onSelectChar:e=>{this.activeCharName=e;const t=ae("personagens","overview",e);window.location.pathname+window.location.search!==t&&window.history.pushState(null,"",t)}}));break;case"anuncios":this.shell.setContent(Ge(this.config.apiBaseUrl));break;case"loja":this.shell.setContent(ze());break;case"conta":this.shell.setContent(Te({auth:this.auth,config:this.config,user:this.user,status:this.status,characterCount:this.user?.characters?.length??0,pingMs:this.status.latencyMs??0,onAuthenticated:e=>void this.handleAuthenticated(e),onGoPlay:()=>this.navigateTo("jogar","overview",!0),onOpenAdmin:this.user?.isAdmin?()=>this.navigateTo("admin","overview",!0):void 0,onLogout:()=>this.handleLogout(),onRefreshStatus:()=>void this.refreshServerStatus()}));break;case"admin":if(!this.user||!this.user.isAdmin){this.navigateTo("jogar","overview",!0);return}this.shell.setContent(De({api:this.adminApi,apiBaseUrl:this.config.apiBaseUrl,user:this.user,initialSubTab:this.activeAdminSub,onSubTabChange:e=>{this.activeAdminSub=e;const t=ae("admin",e);window.location.pathname+window.location.search!==t&&window.history.pushState(null,"",t)}}));break}}}const Xe=new Qe;Xe.start();
