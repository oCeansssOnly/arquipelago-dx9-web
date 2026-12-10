var ce=Object.defineProperty;var ue=(t,e,n)=>e in t?ce(t,e,{enumerable:!0,configurable:!0,writable:!0,value:n}):t[e]=n;var v=(t,e,n)=>ue(t,typeof e!="symbol"?e+"":e,n);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))s(r);new MutationObserver(r=>{for(const c of r)if(c.type==="childList")for(const u of c.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&s(u)}).observe(document,{childList:!0,subtree:!0});function n(r){const c={};return r.integrity&&(c.integrity=r.integrity),r.referrerPolicy&&(c.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?c.credentials="include":r.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function s(r){if(r.ep)return;r.ep=!0;const c=n(r);fetch(r.href,c)}})();const _="arquipelago_api_override",z="arquipelago_ws_override",U={apiBaseUrl:"",wsUrl:"",googleClientId:"301774544276-7ncpcotidvuuh5qods5ofb2099918tpo.apps.googleusercontent.com",discordClientId:"1576391849801818202",serverName:"Arquipélago DX9"};function G(t){return t.trim().replace(/\/+$/,"")}function me(t){const e=G(t);return e?e.startsWith("https://")?`wss://${e.slice(8)}/ws`:e.startsWith("http://")?`ws://${e.slice(7)}/ws`:e.startsWith("ws://")||e.startsWith("wss://")?e:`wss://${e}/ws`:""}async function ge(){let t={};try{const y=await fetch("/arquipelago-dx9-web/config.json",{cache:"no-store"});y.ok&&(t=await y.json())}catch{}const e=new URLSearchParams(window.location.search),n=e.get("api")??e.get("gateway"),s=e.get("ws");if(n!==null){const f=G(n);f?sessionStorage.setItem(_,f):sessionStorage.removeItem(_)}if(s!==null){const f=G(s);f?sessionStorage.setItem(z,f):sessionStorage.removeItem(z)}const r=sessionStorage.getItem(_),c=sessionStorage.getItem(z),u=G(n??r??t.apiBaseUrl??t.gatewayUrl??U.apiBaseUrl),b=G(s??c??t.wsUrl??U.wsUrl)||me(u);return{apiBaseUrl:u,wsUrl:b,googleClientId:t.googleClientId||U.googleClientId,discordClientId:t.discordClientId||U.discordClientId,serverName:t.serverName||U.serverName}}function Y(t){const e=document.createElement("section");e.className="portal-center-stage";const n=document.createElement("div");n.className="auth-card glass-panel",n.innerHTML=`
    <div class="auth-crest">
      <img src="/arquipelago-dx9-web/icon.svg" alt="Arquipélago DX9" width="56" height="56" />
    </div>
    <span class="eyebrow-pill">Cross-Play Web · Android · iOS · PC</span>
    <h1 class="auth-title">${t.config.serverName}</h1>
    <p class="auth-subtitle">
      Entre em segundos com sua conta Google ou Discord e navegue pelo mesmo mundo em tempo real com jogadores do PC e celular.
    </p>

    <div class="auth-status-banner ${t.status.online?"online":"offline"}">
      <span class="status-dot"></span>
      <span>${t.status.detail}${t.status.latencyMs!==null?` · ${t.status.latencyMs} ms`:""}</span>
    </div>

    <div class="auth-error ${t.initialError?"":"hidden"}" data-ref="errorBox"></div>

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
  `;const s=n.querySelector('[data-ref="errorBox"]'),r=b=>{s.textContent=b,s.classList.remove("hidden")};t.initialError&&r(t.initialError);const c=n.querySelector('[data-ref="googleSlot"]'),u=n.querySelector('[data-ref="googleFallback"]'),E=n.querySelector('[data-ref="discordBtn"]');return u.addEventListener("click",()=>{t.auth.triggerGooglePrompt()}),t.auth.mountGoogleButton(c,b=>t.onAuthenticated(b),b=>r(b)).then(b=>{b||u.addEventListener("click",()=>{r("Não foi possível carregar o Google Sign-In. Verifique sua conexão e tente novamente.")})}),E.addEventListener("click",()=>{if(!t.config.apiBaseUrl){r("Gateway do servidor não configurado. Defina apiBaseUrl em public/config.json ou passe ?api=https://seu-servidor na URL.");return}t.auth.startDiscordLogin()}),e.appendChild(n),e}function pe(t){if(!t.user)return Y({auth:t.auth,config:t.config,status:t.status,onAuthenticated:t.onAuthenticated});const e=document.createElement("section");e.className="portal-section";const n=t.user,s=n.provider==="discord"?"Discord":"Google",r=(n.displayName||"N").slice(0,2).toUpperCase();return e.innerHTML=`
    <div class="section-header-row">
      <div>
        <span class="eyebrow-pill">Perfil do Navegador</span>
        <h2>Minha Conta</h2>
      </div>
    </div>

    <div class="account-grid">
      <article class="glass-panel account-profile-card">
        <div class="account-avatar-row">
          ${n.avatarUrl?`<img class="account-avatar" src="${P(n.avatarUrl)}" alt="${P(n.displayName)}" referrerpolicy="no-referrer" />`:`<div class="account-avatar account-avatar-fallback">${P(r)}</div>`}
          <div>
            <h3>${P(n.displayName)}</h3>
            <span class="badge ${n.provider==="discord"?"badge-blue":"badge-gold"}">
              Conectado via ${s}
            </span>
            ${n.isAdmin?`<span class="badge badge-gold" style="margin-left:6px;">👑 ADMIN · GM ${n.gmLevel}</span>`:""}
          </div>
        </div>

        <dl class="account-dl">
          <div>
            <dt>Conta de Jogo Vinculada</dt>
            <dd>${P(n.gameAccount)}</dd>
          </div>
          ${n.email?`<div><dt>E-mail</dt><dd>${P(n.email)}</dd></div>`:""}
          <div>
            <dt>Personagens Sincronizados</dt>
            <dd>${t.characterCount}</dd>
          </div>
        </dl>

        <div class="account-actions">
          <button type="button" class="btn btn-primary" data-action="play">Jogar Agora</button>
          ${n.isAdmin&&t.onOpenAdmin?'<button type="button" class="btn btn-admin" data-action="admin">🛡️ Painel Admin</button>':""}
          <button type="button" class="btn btn-danger" data-action="logout">Sair da Conta</button>
        </div>
      </article>

      <article class="glass-panel account-status-card">
        <div class="account-status-head">
          <h3>Status do Servidor</h3>
          <button type="button" class="btn btn-ghost btn-sm" data-action="refresh">Atualizar</button>
        </div>

        <div class="auth-status-banner ${t.status.online?"online":"offline"}">
          <span class="status-dot"></span>
          <span>${P(t.status.detail)}</span>
        </div>

        <dl class="account-dl">
          <div>
            <dt>Servidor</dt>
            <dd>${P(t.config.serverName)}</dd>
          </div>
          <div>
            <dt>Latência (Ping)</dt>
            <dd>${t.pingMs>0?`${t.pingMs} ms (WebSocket)`:t.status.latencyMs!==null?`${t.status.latencyMs} ms (HTTP)`:"--"}</dd>
          </div>
          <div>
            <dt>Gateway API</dt>
            <dd class="mono-sm">${P(t.config.apiBaseUrl||"Não configurado")}</dd>
          </div>
        </dl>
      </article>
    </div>
  `,e.querySelector('[data-action="play"]')?.addEventListener("click",t.onGoPlay),e.querySelector('[data-action="admin"]')?.addEventListener("click",()=>t.onOpenAdmin?.()),e.querySelector('[data-action="logout"]')?.addEventListener("click",t.onLogout),e.querySelector('[data-action="refresh"]')?.addEventListener("click",t.onRefreshStatus),e}function P(t){return t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}const he=[{label:"Argent City",map:"garner",x:222300,y:278500},{label:"Shaitan City",map:"magicsea",x:84e3,y:359300},{label:"Icicle Castle",map:"darkblue",x:131800,y:51e3},{label:"Arquipélago",map:"arquipelago",x:68700,y:68700}];function l(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function $(t){if(!t)return"—";const e=new Date(t);return Number.isNaN(e.getTime())?String(t).slice(0,19).replace("T"," "):e.toLocaleString("pt-BR",{day:"2-digit",month:"2-digit",year:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit"})}function K(t){const e=Math.max(0,Math.floor(t||0)),n=Math.floor(e/3600),s=Math.floor(e%3600/60);return n>0?`${n}h ${s}m`:s>0?`${s}m ${e%60}s`:`${e}s`}function ve(t){const e=document.createElement("section");e.className="portal-section admin-section";let n="overview",s=null,r=[],c="",u="all",E=null,b=null,f="logins",y="all",N="",q="",x="",T=null,B=null,L=[],j=0;e.innerHTML=`
    <div class="admin-topbar glass-panel">
      <div class="admin-title-block">
        <span class="eyebrow-pill">Central de Comando · GM &amp; Operações</span>
        <h2>🛡️ Painel Administrativo</h2>
        <p class="muted">Logado como <strong>${l(t.user.displayName)}</strong> (<code class="mono-sm">${l(t.user.gameAccount)}</code> · GM ${t.user.gmLevel})</p>
      </div>
      <div class="admin-topbar-actions">
        <button type="button" class="btn btn-ghost btn-sm" data-act="refresh-all">↻ Atualizar</button>
      </div>
    </div>

    <div class="admin-subnav" role="tablist">
      <button type="button" class="admin-subtab active" data-sub="overview">📊 Visão Geral</button>
      <button type="button" class="admin-subtab" data-sub="players">👥 Jogadores &amp; Contas</button>
      <button type="button" class="admin-subtab" data-sub="logs">📜 Logs Gerais &amp; Jogador</button>
      <button type="button" class="admin-subtab" data-sub="server">🖥️ Servidor</button>
      <button type="button" class="admin-subtab" data-sub="announcements">📢 Anúncios</button>
    </div>

    <div class="admin-toast hidden" data-ref="toast"></div>
    <div class="admin-stage" data-ref="stage">
      <div class="glass-panel admin-loading">Carregando telemetria do servidor...</div>
    </div>
  `;const g=e.querySelector('[data-ref="stage"]'),H=e.querySelector('[data-ref="toast"]');function h(o,i="ok"){H.textContent=o,H.className=`admin-toast ${i}`,j&&window.clearTimeout(j),j=window.setTimeout(()=>{H.classList.add("hidden")},4200)}function Z(o){n=o,e.querySelectorAll("[data-sub]").forEach(i=>{i.classList.toggle("active",i.dataset.sub===o)}),S()}e.querySelectorAll("[data-sub]").forEach(o=>{o.addEventListener("click",()=>{const i=o.dataset.sub;i&&Z(i)})}),e.querySelector('[data-act="refresh-all"]')?.addEventListener("click",()=>{S()});async function S(){try{n==="overview"?(s=await t.api.getOverview(),ee()):n==="players"?(r=(await t.api.listPlayers(c,u)).players||[],E&&(b=await t.api.getPlayerDetail(E).catch(()=>null)),R()):n==="logs"?(y==="player"?x.trim()&&(B=await t.api.getPlayerLogs(x.trim())):(T=await t.api.getGeneralLogs({source:y,file:N,q,limit:150}),!N&&T.serverFiles?.length&&(N=T.serverFiles[0].id)),ie()):n==="server"?(s=await t.api.getOverview(),le()):n==="announcements"&&(L=(await t.api.listAnnouncements()).announcements||[],de())}catch(o){const i=o instanceof Error?o.message:String(o);h(`Erro: ${i}`,"err"),g.innerHTML=`<div class="glass-panel admin-error-box">⚠️ ${l(i)}</div>`}}async function k(o){E=o,f="logins",n="players",e.querySelectorAll("[data-sub]").forEach(i=>{i.classList.toggle("active",i.dataset.sub==="players")});try{const[i,a]=await Promise.all([t.api.listPlayers(c,u),t.api.getPlayerDetail(o)]);r=i.players||[],b=a,R()}catch(i){h(`Erro ao carregar dossiê: ${i instanceof Error?i.message:String(i)}`,"err")}}function ee(){const o=s;if(!o)return;const i=o.processes.reduce((a,d)=>a+(d.ramMb||0),0);g.innerHTML=`
      <div class="admin-kpi-grid">
        <div class="glass-panel admin-kpi kpi-teal">
          <span>Jogadores Online</span>
          <strong>${o.kpi.onlinePlayers}</strong>
          <small>${o.kpi.liveWebSockets} WebSocket(s) ativos</small>
        </div>
        <div class="glass-panel admin-kpi kpi-gold">
          <span>Contas Registradas</span>
          <strong>${o.kpi.totalAccounts}</strong>
          <small>${o.kpi.totalCharacters} personagens no mundo</small>
        </div>
        <div class="glass-panel admin-kpi kpi-blue">
          <span>Administradores / GMs</span>
          <strong>${o.kpi.adminAccounts}</strong>
          <small>Permissão total ativa</small>
        </div>
        <div class="glass-panel admin-kpi kpi-red">
          <span>Contas Banidas</span>
          <strong>${o.kpi.bannedAccounts}</strong>
          <small>Bloqueio em Login + WS</small>
        </div>
        <div class="glass-panel admin-kpi">
          <span>Processos do Jogo</span>
          <strong>${o.processes.length} / 6</strong>
          <small>${i.toFixed(1)} MB RAM total</small>
        </div>
        <div class="glass-panel admin-kpi">
          <span>Gateway Web</span>
          <strong>${K(o.gateway.uptimeSec)}</strong>
          <small>RAM ${o.gateway.rssMb} MB · ${l(o.gateway.nodeVersion)}</small>
        </div>
      </div>

      <div class="admin-two-col">
        <article class="glass-panel admin-card">
          <div class="admin-card-head">
            <h3>🟢 Jogadores Online Agora (${o.onlinePlayers.length})</h3>
          </div>
          ${o.onlinePlayers.length===0?'<p class="muted admin-empty">Nenhum jogador online neste momento.</p>':`<div class="admin-table-wrap">
                  <table class="admin-table">
                    <thead>
                      <tr><th>Jogador</th><th>Conta</th><th>Personagens</th><th>IP</th><th>Ações</th></tr>
                    </thead>
                    <tbody>
                      ${o.onlinePlayers.map(a=>`
                        <tr>
                          <td><strong>${l(a.displayName)}</strong> ${a.isAdmin?'<span class="badge badge-gold">ADMIN</span>':""}</td>
                          <td><code class="mono-sm">${l(a.gameAccount)}</code></td>
                          <td>${a.characters.map(d=>`${l(d.name)} (Nv.${d.level})`).join(", ")||"—"}</td>
                          <td class="mono-sm">${l(a.lastIp||"—")}</td>
                          <td class="admin-row-actions">
                            <button type="button" class="btn btn-ghost btn-xs" data-inspect="${l(a.gameAccount)}">🔍 Dossiê</button>
                            <button type="button" class="btn btn-danger btn-xs" data-quick-kick="${l(a.gameAccount)}">⚡ Kick</button>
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
            ${o.processes.length===0?'<p class="muted admin-empty">Nenhum processo de servidor detectado.</p>':o.processes.map(a=>`
                  <div class="admin-proc-row">
                    <div>
                      <span class="status-dot online-dot"></span>
                      <strong>${l(a.name)}.exe</strong>
                      <span class="muted">PID ${a.pid}</span>
                    </div>
                    <div class="admin-proc-metrics">
                      <span>${a.ramMb} MB</span>
                      <span>CPU ${a.cpuSec}s</span>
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
            ${o.recentAudit.length===0?'<p class="muted admin-empty">Nenhuma ação administrativa registrada ainda.</p>':o.recentAudit.map(a=>`
                  <div class="admin-feed-row">
                    <div class="admin-feed-head">
                      <span class="badge badge-gold">${l(a.action)}</span>
                      <span class="muted">${$(a.createdAt)}</span>
                    </div>
                    <div class="admin-feed-body">
                      <strong>${l(a.actorName||a.actorAccount)}</strong>
                      ${a.targetAccount?`→ <code class="mono-sm">${l(a.targetAccount)}</code>`:""}
                      ${a.targetChar?`(${l(a.targetChar)})`:""}
                      ${a.details?`· <span class="muted">${l(a.details)}</span>`:""}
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
            ${o.recentEvents.length===0?'<p class="muted admin-empty">Sem eventos recentes.</p>':o.recentEvents.map(a=>`
                  <div class="admin-feed-row lvl-${l(a.level)}">
                    <div class="admin-feed-head">
                      <span class="badge badge-${a.level==="error"?"red":a.level==="warn"?"gold":"teal"}">${l(a.category)}</span>
                      <span class="muted">${$(a.ts)}</span>
                    </div>
                    <div class="admin-feed-body">${l(a.message)} ${a.ip?`<span class="muted mono-sm">(${l(a.ip)})</span>`:""}</div>
                  </div>
                `).join("")}
          </div>
        </article>
      </div>
    `,g.querySelectorAll("[data-inspect]").forEach(a=>{a.addEventListener("click",()=>{const d=a.getAttribute("data-inspect");d&&k(d)})}),g.querySelectorAll("[data-quick-kick]").forEach(a=>{a.addEventListener("click",async()=>{const d=a.getAttribute("data-quick-kick");if(d)try{await t.api.kickPlayer(d,"Kick rápido via Dashboard"),h(`Jogador ${d} desconectado com sucesso.`),S()}catch(p){h(p instanceof Error?p.message:String(p),"err")}})})}function R(){g.innerHTML=`
      <div class="glass-panel admin-toolbar">
        <input type="search" class="admin-input" data-ref="playerSearch" placeholder="Buscar por conta, nome Discord/Google, e-mail, IP ou personagem..." value="${l(c)}" />
        <div class="admin-filter-pills">
          ${["all","online","banned","admins"].map(a=>`
            <button type="button" class="admin-pill${u===a?" active":""}" data-pfilter="${a}">
              ${a==="all"?"Todos":a==="online"?"🟢 Online":a==="banned"?"🚫 Banidos":"👑 Admins/GMs"}
            </button>
          `).join("")}
        </div>
      </div>

      <div class="admin-players-layout${b?" has-detail":""}">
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
                ${r.length===0?'<tr><td colspan="6" class="muted" style="text-align:center;padding:24px;">Nenhuma conta encontrada.</td></tr>':r.map(a=>`
                      <tr class="${E===a.gameAccount?"row-selected":""}">
                        <td>
                          ${a.banned?'<span class="badge badge-red">BANIDO</span>':a.online?'<span class="badge badge-teal">ONLINE</span>':'<span class="badge badge-muted">Offline</span>'}
                        </td>
                        <td>
                          <div class="admin-player-cell">
                            <strong>${l(a.displayName)}</strong>
                            <span class="mono-sm muted">${l(a.gameAccount)} · ${l(a.provider)}</span>
                          </div>
                        </td>
                        <td>
                          <span class="badge ${a.isAdmin?"badge-gold":a.role==="mod"?"badge-blue":"badge-muted"}">
                            ${a.role.toUpperCase()} · GM ${a.gmLevel}
                          </span>
                        </td>
                        <td>
                          ${a.characters.length>0?a.characters.map(d=>`<span class="admin-char-chip${d.deleted?" deleted":""}">${l(d.name)} <small>Nv.${d.level}</small></span>`).join(" "):'<span class="muted">—</span>'}
                        </td>
                        <td class="muted">${$(a.lastLogin)}</td>
                        <td class="admin-row-actions">
                          <button type="button" class="btn btn-primary btn-xs" data-open-dossier="${l(a.gameAccount)}">Gerenciar</button>
                        </td>
                      </tr>
                    `).join("")}
              </tbody>
            </table>
          </div>
        </article>

        ${b?ae(b):""}
      </div>
    `;const o=g.querySelector('[data-ref="playerSearch"]');let i=0;o?.addEventListener("input",()=>{c=o.value,window.clearTimeout(i),i=window.setTimeout(()=>void S(),260)}),g.querySelectorAll("[data-pfilter]").forEach(a=>{a.addEventListener("click",()=>{u=a.dataset.pfilter||"all",S()})}),g.querySelectorAll("[data-open-dossier]").forEach(a=>{a.addEventListener("click",()=>{const d=a.getAttribute("data-open-dossier");d&&k(d)})}),b&&ne(b)}function ae(o){const i=o.player;return`
      <aside class="glass-panel admin-dossier">
        <div class="admin-card-head">
          <div>
            <h3>👤 ${l(i.displayName)}</h3>
            <span class="mono-sm muted">${l(i.gameAccount)} · ${l(i.provider)} · ID #${i.accountId}</span>
          </div>
          <button type="button" class="btn btn-ghost btn-xs" data-act="close-dossier">✖</button>
        </div>

        <div class="admin-dossier-meta">
          <div><span>Status</span><strong>${i.banned?"🚫 BANIDO":i.online?"🟢 ONLINE":"Offline"}</strong></div>
          <div><span>Último IP</span><strong class="mono-sm">${l(i.lastIp||"—")}</strong></div>
          <div><span>Tempo Jogado</span><strong>${K(i.totalPlaySeconds)}</strong></div>
          <div><span>IMP / Crédito</span><strong>${i.imp} / ${i.credit}</strong></div>
          ${i.email?`<div><span>E-mail</span><strong class="mono-sm">${l(i.email)}</strong></div>`:""}
          ${i.banReason?`<div><span>Motivo Ban</span><strong style="color:#ff9aa6">${l(i.banReason)}</strong></div>`:""}
        </div>

        <div class="admin-box">
          <h4>👑 Cargo &amp; Permissão de Admin / GM</h4>
          <div class="admin-inline-form">
            <select class="admin-input" data-ref="roleSelect">
              <option value="user" ${i.role==="user"?"selected":""}>Jogador (user)</option>
              <option value="mod" ${i.role==="mod"?"selected":""}>Moderador (mod)</option>
              <option value="admin" ${i.role==="admin"?"selected":""}>Administrador (admin)</option>
            </select>
            <input type="number" class="admin-input admin-input-sm" data-ref="gmInput" min="0" max="99" value="${i.gmLevel}" title="GM Level (0-99)" />
            <button type="button" class="btn btn-primary btn-xs" data-act="save-role">Salvar Cargo</button>
          </div>
        </div>

        <div class="admin-box">
          <h4>⚖️ Moderação Imediata</h4>
          <input type="text" class="admin-input" data-ref="modReason" placeholder="Motivo do kick ou banimento (opcional)" value="${l(i.banReason||"")}" />
          <div class="admin-mod-buttons">
            <button type="button" class="btn btn-ghost btn-xs" data-act="kick-player">⚡ Kickar Agora</button>
            <button type="button" class="btn btn-ghost btn-xs" data-act="unlock-player">🔓 Destravar Sessão</button>
            ${i.banned?'<button type="button" class="btn btn-primary btn-xs" data-act="unban-player">✅ Desbanir Conta</button>':'<button type="button" class="btn btn-danger btn-xs" data-act="ban-player">🚫 Banir Conta</button>'}
          </div>
        </div>

        <div class="admin-box">
          <h4>⚔️ Personagens (${i.characters.length})</h4>
          ${i.characters.length===0?'<p class="muted">Nenhum personagem nesta conta.</p>':i.characters.map(a=>te(a)).join("")}
        </div>

        <div class="admin-box">
          <div class="admin-card-head" style="margin-bottom:8px;">
            <h4>📋 Logs Individuais do Jogador</h4>
            <div class="admin-filter-pills">
              <button type="button" class="admin-pill${f==="logins"?" active":""}" data-dlog="logins">Logins (${o.logs.logins.length})</button>
              <button type="button" class="admin-pill${f==="audit"?" active":""}" data-dlog="audit">Auditoria (${o.logs.audit.length})</button>
              <button type="button" class="admin-pill${f==="server"?" active":""}" data-dlog="server">Servidor (${o.logs.serverFiles.length+o.logs.gateway.length})</button>
            </div>
          </div>
          <div class="admin-mini-logs">
            ${se(o)}
          </div>
        </div>
      </aside>
    `}function te(o){return`
      <div class="admin-char-editor" data-char-id="${o.id}">
        <div class="admin-char-editor-head">
          <strong>${l(o.name)}</strong>
          <span class="badge badge-teal">${l(o.job)} · Nv.${o.level}</span>
          ${o.deleted?'<span class="badge badge-red">DELETADO</span>':""}
        </div>
        <div class="muted mono-sm" style="margin-bottom:6px;">
          Mapa: ${l(o.map)} (${o.x}, ${o.y}) · Ouro: ${Number(o.gold).toLocaleString("pt-BR")} · IMP: ${o.imp} · AP/TP: ${o.ap}/${o.tp}
        </div>
        <div class="admin-tp-bar">
          ${he.map(i=>`<button type="button" class="admin-tp-btn" data-tp-char="${o.id}" data-tp-map="${i.map}" data-tp-x="${i.x}" data-tp-y="${i.y}">📍 ${i.label}</button>`).join("")}
        </div>
        <div class="admin-char-inputs">
          <label>Nível<input type="number" class="admin-input admin-input-sm" data-cf="level" value="${o.level}" min="1" max="200" /></label>
          <label>Ouro<input type="number" class="admin-input admin-input-sm" data-cf="gold" value="${o.gold}" min="0" /></label>
          <label>IMP<input type="number" class="admin-input admin-input-sm" data-cf="imp" value="${o.imp}" min="0" /></label>
          <label>AP<input type="number" class="admin-input admin-input-sm" data-cf="ap" value="${o.ap}" min="0" /></label>
          <label>TP<input type="number" class="admin-input admin-input-sm" data-cf="tp" value="${o.tp}" min="0" /></label>
        </div>
        <div class="admin-row-actions" style="margin-top:6px;">
          <button type="button" class="btn btn-primary btn-xs" data-save-char="${o.id}">Salvar Atributos</button>
          ${o.deleted?`<button type="button" class="btn btn-ghost btn-xs" data-restore-char="${o.id}">♻️ Restaurar Personagem</button>`:""}
        </div>
      </div>
    `}function se(o){if(f==="logins")return o.logs.logins.length===0?'<p class="muted">Sem registros de login no SQL.</p>':o.logs.logins.map(a=>`
          <div class="admin-log-line">
            <span class="badge badge-teal">LOGIN</span>
            <span>${$(a.loginTime)} → ${a.logoutTime?$(a.logoutTime):"<strong>Ativo</strong>"}</span>
            <span class="mono-sm muted">${l(a.ip)}</span>
          </div>
        `).join("");if(f==="audit")return o.logs.audit.length===0?'<p class="muted">Sem ações administrativas nesta conta.</p>':o.logs.audit.map(a=>`
          <div class="admin-log-line">
            <span class="badge badge-gold">${l(a.action)}</span>
            <span>${$(a.createdAt)} · <strong>${l(a.actorName||a.actorAccount)}</strong>: ${l(a.details||"")}</span>
          </div>
        `).join("");const i=[...o.logs.gateway.map(a=>({tag:`GW/${a.category}`,text:`[${$(a.ts)}] ${a.message}`})),...o.logs.serverFiles.map(a=>({tag:a.file,text:a.text}))];return i.length===0?'<p class="muted">Nenhuma ocorrência encontrada nos logs dos servidores.</p>':i.map(a=>`
        <div class="admin-log-line mono-sm">
          <span class="badge badge-blue">${l(a.tag)}</span>
          <span>${l(a.text)}</span>
        </div>
      `).join("")}function ne(o){const i=o.player.gameAccount,a=g.querySelector('[data-ref="roleSelect"]'),d=g.querySelector('[data-ref="gmInput"]'),p=g.querySelector('[data-ref="modReason"]');a?.addEventListener("change",()=>{d&&(a.value==="admin"?d.value="99":a.value==="mod"?d.value="50":d.value="0")}),g.querySelector('[data-act="close-dossier"]')?.addEventListener("click",()=>{E=null,b=null,R()}),g.querySelector('[data-act="save-role"]')?.addEventListener("click",async()=>{try{const m=a?.value||"user",w=Number(d?.value||0);await t.api.setPlayerRole(i,m,w),h(`Cargo de ${i} atualizado para ${m.toUpperCase()} (GM ${w}).`),await k(i)}catch(m){h(m instanceof Error?m.message:String(m),"err")}}),g.querySelector('[data-act="kick-player"]')?.addEventListener("click",async()=>{try{await t.api.kickPlayer(i,p?.value||""),h(`Jogador ${i} kickado com sucesso.`),await k(i)}catch(m){h(m instanceof Error?m.message:String(m),"err")}}),g.querySelector('[data-act="unlock-player"]')?.addEventListener("click",async()=>{try{await t.api.unlockPlayer(i),h(`Sessão de ${i} destravada (login_status=0).`),await k(i)}catch(m){h(m instanceof Error?m.message:String(m),"err")}}),g.querySelector('[data-act="ban-player"]')?.addEventListener("click",async()=>{try{await t.api.setPlayerBan(i,!0,p?.value||"Banido pela administração"),h(`Conta ${i} BANIDA e desconectada.`),await k(i)}catch(m){h(m instanceof Error?m.message:String(m),"err")}}),g.querySelector('[data-act="unban-player"]')?.addEventListener("click",async()=>{try{await t.api.setPlayerBan(i,!1,""),h(`Banimento de ${i} removido.`),await k(i)}catch(m){h(m instanceof Error?m.message:String(m),"err")}}),g.querySelectorAll("[data-tp-char]").forEach(m=>{m.addEventListener("click",async()=>{const w=Number(m.getAttribute("data-tp-char")),A=m.getAttribute("data-tp-map")||"garner",D=Number(m.getAttribute("data-tp-x")),C=Number(m.getAttribute("data-tp-y"));try{await t.api.updateCharacter(w,{map:A,x:D,y:C}),h(`Personagem #${w} teleportado para ${A} (${D}, ${C}).`),await k(i)}catch(I){h(I instanceof Error?I.message:String(I),"err")}})}),g.querySelectorAll("[data-save-char]").forEach(m=>{m.addEventListener("click",async()=>{const w=Number(m.getAttribute("data-save-char")),A=m.closest("[data-char-id]");if(!A)return;const D={};A.querySelectorAll("[data-cf]").forEach(C=>{const I=C.getAttribute("data-cf");I&&(D[I]=Number(C.value))});try{await t.api.updateCharacter(w,D),h(`Atributos do personagem #${w} atualizados no banco de dados.`),await k(i)}catch(C){h(C instanceof Error?C.message:String(C),"err")}})}),g.querySelectorAll("[data-restore-char]").forEach(m=>{m.addEventListener("click",async()=>{const w=Number(m.getAttribute("data-restore-char"));try{await t.api.updateCharacter(w,{deleted:0}),h(`Personagem #${w} restaurado.`),await k(i)}catch(A){h(A instanceof Error?A.message:String(A),"err")}})}),g.querySelectorAll("[data-dlog]").forEach(m=>{m.addEventListener("click",()=>{f=m.dataset.dlog||"logins",R()})})}function ie(){const o=T?.serverFiles||[];g.innerHTML=`
      <div class="glass-panel admin-toolbar">
        <div class="admin-filter-pills">
          ${[["all","📋 Todos"],["audit","🛡️ Auditoria"],["gateway","🌐 Gateway Ao Vivo"],["logins","🔑 Logins SQL"],["server","🖥️ Arquivos .log"],["player","🔍 Por Jogador"]].map(([p,m])=>`<button type="button" class="admin-pill${y===p?" active":""}" data-lsrc="${p}">${m}</button>`).join("")}
        </div>

        <div class="admin-inline-form" style="width:100%;margin-top:8px;">
          ${y==="player"?`
                <input type="search" class="admin-input" data-ref="logsPlayerQ" placeholder="Digite a conta (ex: dc42788024bf) ou nick do personagem (ex: TesteRobert)..." value="${l(x)}" />
                <button type="button" class="btn btn-primary btn-sm" data-act="run-player-logs">Buscar Logs do Jogador</button>
              `:`
                ${y==="server"?`<select class="admin-input" data-ref="logFileSelect" style="max-width:300px;">
                        ${o.map(p=>`<option value="${l(p.id)}" ${p.id===N?"selected":""}>${l(p.id)} (${(p.sizeBytes/1024).toFixed(1)} KB)</option>`).join("")}
                      </select>`:""}
                <input type="search" class="admin-input" data-ref="logsQ" placeholder="Filtrar linhas por texto, IP, ação ou conta..." value="${l(q)}" />
                <button type="button" class="btn btn-primary btn-sm" data-act="run-logs">Filtrar</button>
                <button type="button" class="btn btn-ghost btn-sm" data-act="export-logs">⬇ Exportar .txt</button>
              `}
        </div>
      </div>

      <article class="glass-panel admin-card">
        ${oe()}
      </article>
    `,g.querySelectorAll("[data-lsrc]").forEach(p=>{p.addEventListener("click",()=>{y=p.dataset.lsrc||"all",S()})});const i=g.querySelector('[data-ref="logsQ"]'),a=g.querySelector('[data-ref="logFileSelect"]'),d=g.querySelector('[data-ref="logsPlayerQ"]');a?.addEventListener("change",()=>{N=a.value,S()}),g.querySelector('[data-act="run-logs"]')?.addEventListener("click",()=>{q=i?.value||"",S()}),i?.addEventListener("keydown",p=>{p.key==="Enter"&&(q=i.value,S())}),g.querySelector('[data-act="run-player-logs"]')?.addEventListener("click",()=>{x=d?.value||"",S()}),d?.addEventListener("keydown",p=>{p.key==="Enter"&&(x=d.value,S())}),g.querySelector('[data-act="export-logs"]')?.addEventListener("click",()=>{const p=re(),m=new Blob([p],{type:"text/plain;charset=utf-8"}),w=URL.createObjectURL(m),A=document.createElement("a");A.href=w,A.download=`arquipelago-logs-${y}-${Date.now()}.txt`,A.click(),URL.revokeObjectURL(w)})}function oe(){if(y==="player"){if(!B)return'<p class="muted admin-empty">Digite uma conta ou nome de personagem acima para ver todos os logs cruzados (Logins SQL + Auditoria + Gateway + Arquivos dos Servidores).</p>';const a=B;return`
        <div class="admin-card-head">
          <h3>🔍 Resultado para "${l(a.query)}" ${a.matchedAccount?`· Conta <code class="mono-sm">${l(a.matchedAccount)}</code>`:""}</h3>
        </div>
        <div class="admin-logs-stream">
          <h4 class="admin-log-group-title">🔑 Logins SQL (${a.logs.logins.length})</h4>
          ${a.logs.logins.length===0?'<p class="muted">Nenhum login encontrado.</p>':a.logs.logins.map(d=>`<div class="admin-log-line mono-sm"><span class="badge badge-teal">LOGIN</span><span>${$(d.loginTime)} → ${d.logoutTime?$(d.logoutTime):"ATIVO"} · IP ${l(d.ip)}</span></div>`).join("")}

          <h4 class="admin-log-group-title">🛡️ Auditoria (${a.logs.audit.length})</h4>
          ${a.logs.audit.length===0?'<p class="muted">Nenhuma auditoria encontrada.</p>':a.logs.audit.map(d=>`<div class="admin-log-line mono-sm"><span class="badge badge-gold">${l(d.action)}</span><span>[${$(d.createdAt)}] ${l(d.actorName||d.actorAccount)} → ${l(d.targetAccount||"")} ${l(d.details||"")}</span></div>`).join("")}

          <h4 class="admin-log-group-title">🌐 Gateway &amp; 🖥️ Arquivos dos Servidores (${a.logs.gateway.length+a.logs.serverFiles.length})</h4>
          ${a.logs.gateway.map(d=>`<div class="admin-log-line mono-sm"><span class="badge badge-blue">GW/${l(d.category)}</span><span>[${$(d.ts)}] ${l(d.message)}</span></div>`).join("")}
          ${a.logs.serverFiles.map(d=>`<div class="admin-log-line mono-sm"><span class="badge badge-muted">${l(d.file)}</span><span>${l(d.text)}</span></div>`).join("")}
        </div>
      `}const o=T;if(!o)return'<p class="muted admin-empty">Carregando logs...</p>';const i=[];return(y==="all"||y==="audit")&&i.push(`
        <h4 class="admin-log-group-title">🛡️ Auditoria Administrativa (${o.audit.length})</h4>
        ${o.audit.length===0?'<p class="muted">Nenhum registro de auditoria.</p>':o.audit.map(a=>`<div class="admin-log-line mono-sm"><span class="badge badge-gold">${l(a.action)}</span><span>[${$(a.createdAt)}] <strong>${l(a.actorName||a.actorAccount)}</strong> ${a.targetAccount?`→ ${l(a.targetAccount)}`:""} ${a.targetChar?`(${l(a.targetChar)})`:""} ${l(a.details||"")}</span></div>`).join("")}
      `),(y==="all"||y==="gateway")&&i.push(`
        <h4 class="admin-log-group-title">🌐 Gateway em Tempo Real (${o.gateway.length})</h4>
        ${o.gateway.length===0?'<p class="muted">Sem eventos de gateway.</p>':o.gateway.map(a=>`<div class="admin-log-line mono-sm"><span class="badge badge-${a.level==="error"?"red":a.level==="warn"?"gold":"teal"}">${l(a.category)}</span><span>[${$(a.ts)}] ${l(a.message)} ${a.ip?`(${l(a.ip)})`:""}</span></div>`).join("")}
      `),(y==="all"||y==="logins")&&i.push(`
        <h4 class="admin-log-group-title">🔑 Logins / Sessões SQL (${o.logins.length})</h4>
        ${o.logins.length===0?'<p class="muted">Sem logins no filtro atual.</p>':o.logins.map(a=>`<div class="admin-log-line mono-sm"><span class="badge badge-teal">${l(a.gameAccount)}</span><span>${$(a.loginTime)} → ${a.logoutTime?$(a.logoutTime):"ATIVO"} · IP ${l(a.ip)}</span></div>`).join("")}
      `),y==="server"&&i.push(`
        <h4 class="admin-log-group-title">🖥️ ${l(N||"Log do Servidor")} (${o.serverLines.length} linhas)</h4>
        ${o.serverLines.length===0?'<p class="muted">Arquivo vazio ou sem correspondências.</p>':o.serverLines.map(a=>`<div class="admin-log-line mono-sm"><span>${l(a.text)}</span></div>`).join("")}
      `),`<div class="admin-logs-stream">${i.join("")}</div>`}function re(){const o=T;if(!o)return"";const i=[];for(const a of o.audit)i.push(`[AUDIT] [${a.createdAt}] ${a.action} ${a.actorAccount} -> ${a.targetAccount||""} ${a.details||""}`);for(const a of o.gateway)i.push(`[GW/${a.category}] [${a.ts}] ${a.message}`);for(const a of o.logins)i.push(`[LOGIN] ${a.gameAccount} ${a.loginTime} -> ${a.logoutTime||"ACTIVE"} IP=${a.ip}`);for(const a of o.serverLines)i.push(`[${a.file}] ${a.text}`);return i.join(`
`)}function le(){const o=s;o&&(g.innerHTML=`
      <div class="admin-two-col">
        <article class="glass-panel admin-card">
          <div class="admin-card-head">
            <h3>🖥️ Processos do Servidor Ativos (${o.processes.length})</h3>
          </div>
          <div class="admin-table-wrap">
            <table class="admin-table">
              <thead><tr><th>Processo</th><th>PID</th><th>RAM</th><th>CPU</th><th>Iniciado</th></tr></thead>
              <tbody>
                ${o.processes.map(i=>`
                  <tr>
                    <td><span class="status-dot online-dot"></span> <strong>${l(i.name)}.exe</strong></td>
                    <td class="mono-sm">${i.pid}</td>
                    <td>${i.ramMb} MB</td>
                    <td>${i.cpuSec}s</td>
                    <td class="muted">${$(i.started)}</td>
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
    `,g.querySelectorAll("[data-srv-act]").forEach(i=>{i.addEventListener("click",async()=>{const a=i.getAttribute("data-srv-act");if(a&&window.confirm(`Confirmar ação "${a}" no servidor do jogo?`)){i.disabled=!0;try{await t.api.controlServer(a),h(`Comando ${a} executado com sucesso.`),window.setTimeout(()=>void S(),2500)}catch(d){h(d instanceof Error?d.message:String(d),"err")}finally{i.disabled=!1}}})}))}function de(){g.innerHTML=`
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
              <input type="text" class="admin-input" name="dateLabel" placeholder="Data / Subtítulo" value="${l(new Date().toLocaleDateString("pt-BR"))}" />
            </div>
            <input type="text" class="admin-input" name="title" placeholder="Título do anúncio" required />
            <textarea class="admin-input admin-textarea" name="summary" rows="3" placeholder="Resumo principal..." required></textarea>
            <textarea class="admin-input admin-textarea" name="highlights" rows="3" placeholder="Destaques (1 por linha, opcional)"></textarea>
            <button type="submit" class="btn btn-primary">📢 Publicar Agora</button>
          </form>
        </article>

        <article class="glass-panel admin-card">
          <div class="admin-card-head"><h3>📰 Anúncios Publicados (${L.length})</h3></div>
          <div class="admin-feed">
            ${L.map(i=>`
              <div class="admin-feed-row">
                <div class="admin-feed-head">
                  <span><span class="badge badge-${l(i.tagKind)}">${l(i.tag)}</span> <strong>${l(i.title)}</strong></span>
                  ${i.id?`<button type="button" class="btn btn-danger btn-xs" data-del-ann="${i.id}">🗑</button>`:""}
                </div>
                <div class="admin-feed-body muted">${l(i.summary)}</div>
              </div>
            `).join("")}
          </div>
        </article>
      </div>
    `;const o=g.querySelector('[data-ref="annForm"]');o?.addEventListener("submit",async i=>{i.preventDefault();const a=new FormData(o),d=String(a.get("highlights")||"").split(/\r?\n/).map(p=>p.trim()).filter(Boolean);try{await t.api.createAnnouncement({tag:String(a.get("tag")||"NOVIDADE"),tagKind:String(a.get("tagKind")||"gold"),dateLabel:String(a.get("dateLabel")||""),title:String(a.get("title")||""),summary:String(a.get("summary")||""),highlights:d}),h("Anúncio publicado ao vivo no portal!"),await S()}catch(p){h(p instanceof Error?p.message:String(p),"err")}}),g.querySelectorAll("[data-del-ann]").forEach(i=>{i.addEventListener("click",async()=>{const a=Number(i.getAttribute("data-del-ann"));if(a)try{await t.api.deleteAnnouncement(a),h(`Anúncio #${a} removido.`),await S()}catch(d){h(d instanceof Error?d.message:String(d),"err")}})})}return S(),e}class be{constructor(e,n){this.apiBaseUrl=e,this.getToken=n}async request(e,n={}){const s=this.getToken();if(!s)throw new Error("Sessão de administrador não encontrada.");const r={Authorization:`Bearer ${s}`,...n.headers};n.body&&!r["Content-Type"]&&(r["Content-Type"]="application/json");const c=await fetch(`${this.apiBaseUrl}${e}`,{...n,headers:r,cache:"no-store"}),u=await c.json().catch(()=>({}));if(!c.ok)throw new Error(String(u.error??`HTTP ${c.status}`));return u}getOverview(){return this.request("/api/admin/overview")}listPlayers(e="",n="all"){const s=new URLSearchParams;return e&&s.set("q",e),n&&s.set("filter",n),this.request(`/api/admin/players?${s.toString()}`)}getPlayerDetail(e){return this.request(`/api/admin/players/${encodeURIComponent(e)}`)}setPlayerRole(e,n,s){return this.request(`/api/admin/players/${encodeURIComponent(e)}/role`,{method:"POST",body:JSON.stringify({role:n,gmLevel:s})})}setPlayerBan(e,n,s=""){return this.request(`/api/admin/players/${encodeURIComponent(e)}/ban`,{method:"POST",body:JSON.stringify({banned:n,reason:s})})}kickPlayer(e,n=""){return this.request(`/api/admin/players/${encodeURIComponent(e)}/kick`,{method:"POST",body:JSON.stringify({reason:n})})}unlockPlayer(e){return this.request(`/api/admin/players/${encodeURIComponent(e)}/unlock`,{method:"POST",body:JSON.stringify({})})}updateCharacter(e,n){return this.request(`/api/admin/characters/${e}/update`,{method:"POST",body:JSON.stringify(n)})}getGeneralLogs(e={}){const n=new URLSearchParams;return e.source&&n.set("source",e.source),e.file&&n.set("file",e.file),e.q&&n.set("q",e.q),e.limit&&n.set("limit",String(e.limit)),this.request(`/api/admin/logs/general?${n.toString()}`)}getPlayerLogs(e){return this.request(`/api/admin/logs/player/${encodeURIComponent(e)}`)}controlServer(e){return this.request("/api/admin/server/control",{method:"POST",body:JSON.stringify({action:e})})}listAnnouncements(){return this.request("/api/admin/announcements")}createAnnouncement(e){return this.request("/api/admin/announcements",{method:"POST",body:JSON.stringify(e)})}deleteAnnouncement(e){return this.request(`/api/admin/announcements/${e}`,{method:"DELETE"})}}async function ye(t){if(!t)return[];const e=await fetch(`${t}/api/announcements`,{cache:"no-store"});if(!e.ok)return[];const n=await e.json();return Array.isArray(n.announcements)?n.announcements:[]}const fe=[{tag:"NOVIDADE",tagKind:"gold",dateLabel:"Beta Aberto · 2026",title:"Arquipélago DX9 agora jogável direto do navegador!",summary:"Lançamos o Portal Web e o Cliente Nativo C++ em WebAssembly + WebGL 2 para PC, Android e iOS. Entre com um toque usando Google ou Discord sem baixar instaladores.",highlights:["HUD móvel nativo com joystick 360°, arco de habilidades, poções e menus otimizados","Editor livre de HUD no PC e no celular (posição, tamanho até 220% e rotação horizontal/vertical)","Desempenho suave em 60 FPS com streaming de assets sob demanda"]},{tag:"CROSS-PLAY",tagKind:"teal",dateLabel:"Servidor Unificado",title:"Mesmo mundo entre Cliente PC DX9 e Web Mobile",summary:"Todos os jogadores compartilham exatamente o mesmo servidor oficial em tempo real. Personagens, níveis, equipamentos, chat, missões e combates são sincronizados.",highlights:["Encontre amigos do cliente Windows diretamente em Argent City, Shaitan e Icicle","Chat minimalista, padrão ou imersivo e controle moderno WASD no PC","Keepalive em segundo plano para manter sua sessão estável"]}];function O(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function $e(t=""){const e=document.createElement("section");e.className="portal-section";const n=s=>{const r=e.querySelector('[data-ref="newsGrid"]');r&&(r.innerHTML=s.map(c=>`
        <article class="glass-panel news-card">
          <div class="news-meta">
            <span class="badge badge-${O(c.tagKind||"gold")}">${O(c.tag)}</span>
            <span class="muted">${O(c.dateLabel||"")}</span>
          </div>
          <h3>${O(c.title)}</h3>
          <p class="news-summary">${O(c.summary)}</p>
          ${c.highlights?.length?`<ul class="news-list">${c.highlights.map(u=>`<li>${O(u)}</li>`).join("")}</ul>`:""}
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
  `,n(fe),t&&ye(t).then(s=>{s.length>0&&n(s)}).catch(()=>{}),e}const Se={garner:"Argent City (Ascaron)",magicsea:"Shaitan City (Magical Ocean)",darkblue:"Icicle Castle (Deep Blue)",arquipelago:"Ilha do Arquipélago"};function M(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function we(t){const e=document.createElement("section");e.className="portal-section play-hub-section";const n=t.user.characters||[],s=t.user.provider==="discord"?"Discord":"Google";return e.innerHTML=`
    <div class="play-hero glass-panel">
      <div class="play-hero-content">
        <div class="play-hero-badges">
          <span class="eyebrow-pill">WebAssembly + WebGL 2 Nativo</span>
          ${t.user.isAdmin?'<span class="badge badge-gold">👑 Administrador</span>':""}
        </div>
        <h1>Pronto para zarpar, ${M(t.user.displayName)}!</h1>
        <p class="muted">
          Sua sessão via <strong>${s}</strong> (<code class="mono-sm">${M(t.user.gameAccount)}</code>) já está autenticada no portal.
          Ao clicar em <strong>Entrar no Jogo</strong>, o cliente 3D carrega direto no servidor sem precisar fazer login novamente.
        </p>

        <div class="auth-status-banner ${t.status.online?"online":"offline"}" style="margin: 14px 0 18px;">
          <span class="status-dot"></span>
          <span>${M(t.status.detail)}${t.status.latencyMs!==null?` · ${t.status.latencyMs} ms`:""}</span>
        </div>

        <div class="play-hero-actions">
          <button type="button" class="btn btn-primary btn-lg" data-action="launch-main" ${t.status.online?"":"disabled"}>
            ▶ Entrar no Arquipélago (Jogar Agora)
          </button>
          ${t.user.isAdmin&&t.onOpenAdmin?'<button type="button" class="btn btn-admin" data-action="open-admin">🛡️ Painel Admin</button>':""}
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

      ${n.length>0?`<div class="play-chars-grid">
              ${n.map(r=>`
                <article class="glass-panel play-char-card">
                  <div class="play-char-head">
                    <div>
                      <h3>${M(r.name)}</h3>
                      <span class="badge badge-teal">${M(r.job||"Newbie")} · Nv. ${r.level}</span>
                    </div>
                    <span class="play-char-gold">🪙 ${Number(r.gold||0).toLocaleString("pt-BR")} G</span>
                  </div>
                  <div class="play-char-loc muted">
                    📍 ${M(Se[r.map]||r.map)} (${Math.round(r.x/100)}, ${Math.round(r.y/100)})
                  </div>
                  <button type="button" class="btn btn-primary btn-block" data-launch-char="${M(r.name)}" ${t.status.online?"":"disabled"}>
                    ▶ Entrar com ${M(r.name)}
                  </button>
                </article>
              `).join("")}
            </div>`:`<div class="glass-panel play-empty-chars">
              <p class="muted">Nenhum personagem criado ainda nesta conta. Clique em <strong>Entrar no Arquipélago</strong> para criar seu primeiro pirata dentro do jogo!</p>
            </div>`}
    </div>
  `,e.querySelector('[data-action="launch-main"]')?.addEventListener("click",()=>t.onLaunchGame()),e.querySelector('[data-action="open-admin"]')?.addEventListener("click",()=>t.onOpenAdmin?.()),e.querySelector('[data-action="refresh"]')?.addEventListener("click",t.onRefreshStatus),e.querySelectorAll("[data-launch-char]").forEach(r=>{r.addEventListener("click",()=>{const c=r.getAttribute("data-launch-char")||void 0;t.onLaunchGame(c)})}),e}const Q=[{id:"jogar",label:"Jogar",icon:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><polygon points="6 3 20 12 6 21 6 3"/></svg>'},{id:"anuncios",label:"Anúncios",icon:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2"/><path d="M10 6h8"/><path d="M10 10h8"/><path d="M10 14h4"/></svg>'},{id:"loja",label:"Loja",icon:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>'},{id:"conta",label:"Conta",icon:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>'},{id:"admin",label:"Admin",adminOnly:!0,icon:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>'}];class Ae{constructor(e,n){v(this,"root");v(this,"mainSlot");v(this,"topNav");v(this,"bottomNav");v(this,"statusEl");v(this,"userBadgeEl");v(this,"callbacks");this.callbacks=n,this.root=document.createElement("div"),this.root.className="portal-shell",this.topNav=document.createElement("header"),this.topNav.className="portal-header",this.topNav.innerHTML=`
      <div class="portal-header-inner">
        <div class="brand-lockup">
          <img src="/arquipelago-dx9-web/icon.svg" alt="" width="30" height="30" />
          <div class="brand-text">
            <strong>${e.serverName}</strong>
            <span>Portal Web 3D</span>
          </div>
        </div>
        <nav class="desktop-nav" aria-label="Navegação principal">
          ${Q.map(s=>`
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
    `,this.statusEl=this.topNav.querySelector('[data-ref="status"]'),this.userBadgeEl=this.topNav.querySelector('[data-ref="userBadge"]'),this.userBadgeEl.addEventListener("click",()=>this.callbacks.onTabChange("conta")),this.mainSlot=document.createElement("main"),this.mainSlot.className="portal-main",this.bottomNav=document.createElement("nav"),this.bottomNav.className="mobile-bottom-nav",this.bottomNav.setAttribute("aria-label","Navegação móvel"),this.bottomNav.innerHTML=Q.map(s=>`
      <button type="button" class="mobile-nav-tab${s.adminOnly?" nav-tab-admin hidden":""}" data-tab="${s.id}"${s.adminOnly?' data-admin-only="1"':""}>
        ${s.icon}
        <span>${s.label}</span>
      </button>
    `).join(""),this.root.append(this.topNav,this.mainSlot,this.bottomNav),this.root.querySelectorAll("[data-tab]").forEach(s=>{s.addEventListener("click",()=>{const r=s.dataset.tab;r&&this.callbacks.onTabChange(r)})})}setActiveTab(e){this.root.querySelectorAll("[data-tab]").forEach(n=>{n.classList.toggle("active",n.dataset.tab===e)})}setImmersiveMode(e){document.body.classList.toggle("in-world",e),this.root.classList.toggle("immersive",e)}updateStatus(e){this.statusEl.classList.toggle("online",e.online),this.statusEl.classList.toggle("offline",!e.online);const n=e.online?`Online${e.latencyMs!==null?` · ${e.latencyMs}ms`:""}`:e.configured?"Offline":"Sem Gateway";this.statusEl.innerHTML=`<span class="status-dot"></span><span>${n}</span>`}updateUser(e){const n=!!e?.isAdmin;if(this.root.querySelectorAll('[data-admin-only="1"]').forEach(s=>{s.classList.toggle("hidden",!n)}),!e){this.userBadgeEl.textContent="Entrar",this.userBadgeEl.classList.remove("logged-in","is-admin");return}this.userBadgeEl.innerHTML=n?`<span class="admin-crown-pill">ADMIN</span><span>${e.displayName.slice(0,14)}</span>`:e.displayName.slice(0,16),this.userBadgeEl.classList.add("logged-in"),this.userBadgeEl.classList.toggle("is-admin",n)}setContent(e){this.mainSlot.innerHTML="",this.mainSlot.appendChild(e)}}const Ee=[{name:"Velas do Corsário Dourado",category:"Visual de Navio",description:"Conjunto de velas bordadas com brasão dourado do Arquipélago para qualquer embarcação.",icon:"⛵",accent:"#E8B84B"},{name:"Casco Ébano Real",category:"Visual de Navio",description:"Acabamento em madeira escura com detalhes turquesa fosforescentes sob a luz do mar.",icon:"⚓",accent:"#2DD4BF"},{name:"Traje do Almirante",category:"Aparência",description:"Casaco náutico cerimonial e tricórnio clássico — puramente estético.",icon:"🧭",accent:"#38BDF8"},{name:"Bandeira Pioneiro Beta",category:"Emblema",description:"Flâmula comemorativa exclusiva para navegadores da temporada inaugural.",icon:"🏴‍☠️",accent:"#F59E0B"}];function Le(){const t=document.createElement("section");return t.className="portal-section",t.innerHTML=`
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
      ${Ee.map(e=>`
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
  `,t}const W="arquipelago_session_token",J="arquipelago_session_user",X="https://accounts.google.com/gsi/client";let F=null;function V(t,e,n){const s=t.user&&typeof t.user=="object"?t.user:t,c=String(s.provider??t.provider??n??"google").toLowerCase()==="discord"?"discord":"google",u=String(s.displayName??s.name??s.username??s.global_name??t.displayName??t.name??"Navegador"),E=String(s.gameAccount??s.accountName??s.game_account??s.actName??t.gameAccount??t.accountName??u),b=typeof s.avatarUrl=="string"?s.avatarUrl:typeof s.avatar=="string"?s.avatar:typeof s.picture=="string"?s.picture:void 0,f=typeof s.email=="string"?s.email:void 0,y=String(t.sessionToken??t.token??s.sessionToken??e),N=String(s.id??s.sub??t.id??E),q=Number(s.gmLevel??t.gmLevel??0)||0,x=String(s.role??t.role??(q>=99?"admin":"user")).toLowerCase(),T=!!(s.isAdmin??t.isAdmin)||x==="admin"||q>=99,B=T?"admin":x==="mod"?"mod":"user",L=t.account&&typeof t.account=="object"?t.account:{},j=Array.isArray(L.characters)?L.characters:Array.isArray(s.characters)?s.characters:void 0;return{id:N,provider:c,displayName:u,avatarUrl:b,email:f,gameAccount:E,sessionToken:y,role:B,isAdmin:T,gmLevel:q,imp:typeof L.imp=="number"?L.imp:void 0,credit:typeof L.credit=="number"?L.credit:void 0,characters:j}}class ke{constructor(e){v(this,"config");v(this,"user",null);v(this,"listeners",new Set);this.config=e}get currentUser(){return this.user}get sessionToken(){return this.user?.sessionToken??localStorage.getItem(W)}subscribe(e){return this.listeners.add(e),()=>this.listeners.delete(e)}setUser(e){this.user=e,e?(localStorage.setItem(W,e.sessionToken),localStorage.setItem(J,JSON.stringify(e))):(localStorage.removeItem(W),localStorage.removeItem(J));for(const n of this.listeners)n(e)}async initialize(){const e=this.consumeDiscordHashToken();if(e)try{return{user:await this.loginWithDiscordToken(e)}}catch(s){return{user:null,error:s instanceof Error?s.message:"Falha ao autenticar com Discord."}}const n=localStorage.getItem(W);if(!n)return{user:null};if(!this.config.apiBaseUrl){const s=this.readCachedUser();return s?(this.user=s,{user:s}):{user:null}}try{const s=await fetch(`${this.config.apiBaseUrl}/api/me`,{method:"GET",headers:{Authorization:`Bearer ${n}`}});if(!s.ok){const u=await s.json().catch(()=>({}));return(s.status===401||s.status===403)&&this.setUser(null),{user:null,error:s.status===403&&u.error?String(u.error):void 0}}const r=await s.json(),c=V(r,n);return this.setUser(c),{user:c}}catch{const s=this.readCachedUser();return s?(this.user=s,{user:s}):{user:null}}}readCachedUser(){try{const e=localStorage.getItem(J);return e?JSON.parse(e):null}catch{return null}}consumeDiscordHashToken(){const e=window.location.hash;if(!e||!e.includes("access_token="))return null;const s=new URLSearchParams(e.slice(1)).get("access_token");if(s){const r=`${window.location.pathname}${window.location.search}`;window.history.replaceState(null,"",r)}return s}getCleanRedirectUri(){return`${window.location.origin}${window.location.pathname}`}startDiscordLogin(){const e=encodeURIComponent(this.getCleanRedirectUri()),n=`https://discord.com/oauth2/authorize?client_id=${encodeURIComponent(this.config.discordClientId)}&response_type=token&redirect_uri=${e}&scope=identify`;window.location.assign(n)}async loginWithDiscordToken(e){this.assertApiConfigured();const n=await fetch(`${this.config.apiBaseUrl}/api/auth/discord`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({accessToken:e})}),s=await n.json().catch(()=>({}));if(!n.ok)throw new Error(String(s.error??s.message??`Erro Discord (${n.status})`));const r=V(s,"","discord");if(!r.sessionToken)throw new Error("Servidor não retornou token de sessão.");return this.setUser(r),r}async loginWithGoogleIdToken(e){this.assertApiConfigured();const n=await fetch(`${this.config.apiBaseUrl}/api/auth/google`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({idToken:e})}),s=await n.json().catch(()=>({}));if(!n.ok)throw new Error(String(s.error??s.message??`Erro Google (${n.status})`));const r=V(s,"","google");if(!r.sessionToken)throw new Error("Servidor não retornou token de sessão.");return this.setUser(r),r}loadGoogleScript(){return window.google?.accounts?.id?Promise.resolve():F||(F=new Promise((e,n)=>{const s=document.querySelector(`script[src="${X}"]`);if(s){s.addEventListener("load",()=>e(),{once:!0}),s.addEventListener("error",()=>n(new Error("Falha ao carregar Google Sign-In.")),{once:!0});return}const r=document.createElement("script");r.src=X,r.async=!0,r.defer=!0,r.onload=()=>e(),r.onerror=()=>n(new Error("Falha ao carregar Google Sign-In.")),document.head.appendChild(r)}),F)}async mountGoogleButton(e,n,s){try{await this.loadGoogleScript();const r=window.google?.accounts?.id;return r?(r.initialize({client_id:this.config.googleClientId,ux_mode:"popup",callback:async c=>{if(!c.credential){s("Credencial do Google não recebida.");return}try{const u=await this.loginWithGoogleIdToken(c.credential);n(u)}catch(u){s(u instanceof Error?u.message:"Falha na autenticação Google.")}}}),e.innerHTML="",r.renderButton(e,{theme:"filled_black",size:"large",text:"signin_with",shape:"rectangular",width:Math.min(340,Math.max(240,e.clientWidth||300)),locale:"pt-BR"}),!0):!1}catch{return!1}}triggerGooglePrompt(){window.google?.accounts?.id?.prompt()}logout(){this.setUser(null)}async checkServerStatus(){if(!this.config.apiBaseUrl)return{online:!1,configured:!1,latencyMs:null,detail:"Gateway aguardando configuração (config.json ou ?api=)"};const e=performance.now();try{const n=await fetch(`${this.config.apiBaseUrl}/api/health`,{method:"GET",cache:"no-store"}),s=Math.round(performance.now()-e);if(!n.ok)return{online:!1,configured:!0,latencyMs:s,detail:`Servidor respondeu HTTP ${n.status}`};const r=await n.json().catch(()=>({})),c=String(r.status??"ok").toLowerCase(),u=c==="ok"||c==="online"||r.ok===!0;return{online:u,configured:!0,latencyMs:s,detail:u?"Online — Cross-Play Ativo":"Servidor em manutenção",playersOnline:typeof r.playersOnline=="number"?r.playersOnline:void 0}}catch{return{online:!1,configured:!0,latencyMs:null,detail:"Servidor temporariamente inacessível"}}}assertApiConfigured(){if(!this.config.apiBaseUrl)throw new Error("O servidor gateway ainda não está configurado neste portal. Configure public/config.json ou use ?api=URL.")}}function Te(){return!!((window.matchMedia?.("(pointer: coarse)")?.matches||navigator.maxTouchPoints>0)&&Math.min(window.innerWidth,window.innerHeight)<=950)}class Ce{constructor(){v(this,"config");v(this,"auth");v(this,"adminApi");v(this,"shell");v(this,"activeTab","jogar");v(this,"user",null);v(this,"status",{online:!1,configured:!1,latencyMs:null,detail:"Verificando servidor..."});v(this,"authError");v(this,"inGameOverlay",!1);v(this,"gameFrameWrap",null)}async start(){const e=document.getElementById("app");if(!e)return;this.config=await ge(),this.auth=new ke(this.config),this.adminApi=new be(this.config.apiBaseUrl,()=>this.auth.sessionToken),this.shell=new Ae(this.config,{onTabChange:u=>{this.inGameOverlay||u==="admin"&&!this.user?.isAdmin||(this.activeTab=u,this.shell.setActiveTab(u),this.renderActiveTab())}}),e.appendChild(this.shell.root),this.shell.setActiveTab(this.activeTab),window.addEventListener("message",u=>{u.origin===window.location.origin&&u.data&&typeof u.data=="object"&&u.data.type==="arquipelago:exit-game"&&this.exitGameOverlay()});const[n,s]=await Promise.all([this.auth.checkServerStatus(),this.auth.initialize()]);this.status=n,this.shell.updateStatus(this.status),this.user=s.user,this.authError=s.error,this.shell.updateUser(this.user);const c=new URLSearchParams(window.location.search).get("tab");c&&["jogar","anuncios","loja","conta","admin"].includes(c)&&(c!=="admin"||this.user?.isAdmin)&&(this.activeTab=c,this.shell.setActiveTab(c)),this.renderActiveTab(),window.setInterval(()=>{this.inGameOverlay||this.refreshServerStatus()},3e4)}async refreshServerStatus(){this.status=await this.auth.checkServerStatus(),this.shell.updateStatus(this.status),!this.inGameOverlay&&(this.activeTab==="conta"||this.activeTab==="jogar")&&this.renderActiveTab()}async handleAuthenticated(e){this.user=e,this.authError=void 0,this.shell.updateUser(e);const n=await this.auth.initialize();n.user&&(this.user=n.user,this.shell.updateUser(n.user)),this.activeTab="jogar",this.shell.setActiveTab("jogar"),this.renderActiveTab()}launchWasmGame(e){if(!this.user){this.activeTab="jogar",this.shell.setActiveTab("jogar"),this.renderActiveTab();return}const n=new URLSearchParams;n.set("portal","1"),n.set("autostart","1"),this.config.apiBaseUrl&&n.set("gateway",this.config.apiBaseUrl),e&&n.set("char",e);const s=`/arquipelago-dx9-web/play.html?${n.toString()}`;if(Te()){window.location.assign(s);return}this.inGameOverlay=!0,this.shell.setImmersiveMode(!0);const r=document.createElement("div");r.className="embedded-game-wrap",r.innerHTML=`
      <iframe
        class="embedded-game-frame"
        src="${s}"
        allow="fullscreen; autoplay; pointer-lock; gamepad"
        allowfullscreen
        title="Arquipélago DX9 — Cliente WebGL 2"
      ></iframe>
    `,this.gameFrameWrap=r,this.shell.setContent(r)}exitGameOverlay(){this.inGameOverlay=!1,this.gameFrameWrap&&(this.gameFrameWrap.remove(),this.gameFrameWrap=null),this.shell.setImmersiveMode(!1),this.activeTab="jogar",this.shell.setActiveTab("jogar"),this.renderActiveTab()}handleLogout(){this.inGameOverlay&&this.exitGameOverlay(),this.auth.logout(),this.user=null,this.shell.updateUser(null),this.activeTab="jogar",this.shell.setActiveTab("jogar"),this.renderActiveTab()}goToTab(e){e==="admin"&&!this.user?.isAdmin||(this.activeTab=e,this.shell.setActiveTab(e),this.renderActiveTab())}renderActiveTab(){if(!this.inGameOverlay)switch(this.activeTab){case"jogar":this.user?this.shell.setContent(we({user:this.user,config:this.config,status:this.status,onLaunchGame:e=>this.launchWasmGame(e),onOpenAdmin:this.user.isAdmin?()=>this.goToTab("admin"):void 0,onRefreshStatus:()=>void this.refreshServerStatus()})):this.shell.setContent(Y({auth:this.auth,config:this.config,status:this.status,initialError:this.authError,onAuthenticated:e=>void this.handleAuthenticated(e)}));break;case"anuncios":this.shell.setContent($e(this.config.apiBaseUrl));break;case"loja":this.shell.setContent(Le());break;case"conta":this.shell.setContent(pe({auth:this.auth,config:this.config,user:this.user,status:this.status,characterCount:this.user?.characters?.length??0,pingMs:this.status.latencyMs??0,onAuthenticated:e=>void this.handleAuthenticated(e),onGoPlay:()=>this.goToTab("jogar"),onOpenAdmin:this.user?.isAdmin?()=>this.goToTab("admin"):void 0,onLogout:()=>this.handleLogout(),onRefreshStatus:()=>void this.refreshServerStatus()}));break;case"admin":if(!this.user||!this.user.isAdmin){this.goToTab("jogar");return}this.shell.setContent(ve({api:this.adminApi,user:this.user}));break}}}const Pe=new Ce;Pe.start();
