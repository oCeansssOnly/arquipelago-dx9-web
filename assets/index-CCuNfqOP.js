var ge=Object.defineProperty;var pe=(t,e,s)=>e in t?ge(t,e,{enumerable:!0,configurable:!0,writable:!0,value:s}):t[e]=s;var y=(t,e,s)=>pe(t,typeof e!="symbol"?e+"":e,s);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))n(r);new MutationObserver(r=>{for(const c of r)if(c.type==="childList")for(const u of c.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&n(u)}).observe(document,{childList:!0,subtree:!0});function s(r){const c={};return r.integrity&&(c.integrity=r.integrity),r.referrerPolicy&&(c.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?c.credentials="include":r.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function n(r){if(r.ep)return;r.ep=!0;const c=s(r);fetch(r.href,c)}})();const J="arquipelago_api_override",V="arquipelago_ws_override",D={apiBaseUrl:"",wsUrl:"",googleClientId:"301774544276-7ncpcotidvuuh5qods5ofb2099918tpo.apps.googleusercontent.com",discordClientId:"1576391849801818202",serverName:"Arquipélago DX9"};function R(t){return t.trim().replace(/\/+$/,"")}function he(t){const e=R(t);return e?e.startsWith("https://")?`wss://${e.slice(8)}/ws`:e.startsWith("http://")?`ws://${e.slice(7)}/ws`:e.startsWith("ws://")||e.startsWith("wss://")?e:`wss://${e}/ws`:""}async function ve(){let t={};try{const b=await fetch("/arquipelago-dx9-web/config.json",{cache:"no-store"});b.ok&&(t=await b.json())}catch{}const e=new URLSearchParams(window.location.search),s=e.get("api")??e.get("gateway"),n=e.get("ws");if(s!==null){const f=R(s);f?sessionStorage.setItem(J,f):sessionStorage.removeItem(J)}if(n!==null){const f=R(n);f?sessionStorage.setItem(V,f):sessionStorage.removeItem(V)}const r=sessionStorage.getItem(J),c=sessionStorage.getItem(V),u=R(s??r??t.apiBaseUrl??t.gatewayUrl??D.apiBaseUrl),v=R(n??c??t.wsUrl??D.wsUrl)||he(u);return{apiBaseUrl:u,wsUrl:v,googleClientId:t.googleClientId||D.googleClientId,discordClientId:t.discordClientId||D.discordClientId,serverName:t.serverName||D.serverName}}function ae(t){const e=document.createElement("section");e.className="portal-center-stage";const s=document.createElement("div");s.className="auth-card glass-panel",s.innerHTML=`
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
  `;const n=s.querySelector('[data-ref="errorBox"]'),r=v=>{n.textContent=v,n.classList.remove("hidden")};t.initialError&&r(t.initialError);const c=s.querySelector('[data-ref="googleSlot"]'),u=s.querySelector('[data-ref="googleFallback"]'),S=s.querySelector('[data-ref="discordBtn"]');return u.addEventListener("click",()=>{t.auth.triggerGooglePrompt()}),t.auth.mountGoogleButton(c,v=>t.onAuthenticated(v),v=>r(v)).then(v=>{v||u.addEventListener("click",()=>{r("Não foi possível carregar o Google Sign-In. Verifique sua conexão e tente novamente.")})}),S.addEventListener("click",()=>{if(!t.config.apiBaseUrl){r("Gateway do servidor não configurado. Defina apiBaseUrl em public/config.json ou passe ?api=https://seu-servidor na URL.");return}t.auth.startDiscordLogin()}),e.appendChild(s),e}function be(t){if(!t.user)return ae({auth:t.auth,config:t.config,status:t.status,onAuthenticated:t.onAuthenticated});const e=document.createElement("section");e.className="portal-section";const s=t.user,n=s.provider==="discord"?"Discord":"Google",r=(s.displayName||"N").slice(0,2).toUpperCase();return e.innerHTML=`
    <div class="section-header-row">
      <div>
        <span class="eyebrow-pill">Perfil do Navegador</span>
        <h2>Minha Conta</h2>
      </div>
    </div>

    <div class="account-grid">
      <article class="glass-panel account-profile-card">
        <div class="account-avatar-row">
          ${s.avatarUrl?`<img class="account-avatar" src="${P(s.avatarUrl)}" alt="${P(s.displayName)}" referrerpolicy="no-referrer" />`:`<div class="account-avatar account-avatar-fallback">${P(r)}</div>`}
          <div>
            <h3>${P(s.displayName)}</h3>
            <span class="badge ${s.provider==="discord"?"badge-blue":"badge-gold"}">
              Conectado via ${n}
            </span>
            ${s.isAdmin?`<span class="badge badge-gold" style="margin-left:6px;">👑 ADMIN · GM ${s.gmLevel}</span>`:""}
          </div>
        </div>

        <dl class="account-dl">
          <div>
            <dt>Conta de Jogo Vinculada</dt>
            <dd>${P(s.gameAccount)}</dd>
          </div>
          ${s.email?`<div><dt>E-mail</dt><dd>${P(s.email)}</dd></div>`:""}
          <div>
            <dt>Personagens Sincronizados</dt>
            <dd>${t.characterCount}</dd>
          </div>
        </dl>

        <div class="account-actions">
          <button type="button" class="btn btn-primary" data-action="play">Jogar Agora</button>
          ${s.isAdmin&&t.onOpenAdmin?'<button type="button" class="btn btn-admin" data-action="admin">🛡️ Painel Admin</button>':""}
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
  `,e.querySelector('[data-action="play"]')?.addEventListener("click",t.onGoPlay),e.querySelector('[data-action="admin"]')?.addEventListener("click",()=>t.onOpenAdmin?.()),e.querySelector('[data-action="logout"]')?.addEventListener("click",t.onLogout),e.querySelector('[data-action="refresh"]')?.addEventListener("click",t.onRefreshStatus),e}function P(t){return t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}const ye=[{label:"Argent City",map:"garner",x:222300,y:278500},{label:"Shaitan City",map:"magicsea",x:84e3,y:359300},{label:"Icicle Castle",map:"darkblue",x:131800,y:51e3},{label:"Arquipélago",map:"arquipelago",x:68700,y:68700}];function l(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function $(t){if(!t)return"—";const e=new Date(t);return Number.isNaN(e.getTime())?String(t).slice(0,19).replace("T"," "):e.toLocaleString("pt-BR",{day:"2-digit",month:"2-digit",year:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit"})}function X(t){const e=Math.max(0,Math.floor(t||0)),s=Math.floor(e/3600),n=Math.floor(e%3600/60);return s>0?`${s}h ${n}m`:n>0?`${n}m ${e%60}s`:`${e}s`}function fe(t){const e=document.createElement("section");e.className="portal-section admin-section";let s=t.initialSubTab||"overview",n=null,r=[],c="",u="all",S=null,v=null,f="logins",b="all",N="",q="",x="",T=null,B=null,L=[],U=0;e.innerHTML=`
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
      <button type="button" class="admin-subtab${s==="overview"?" active":""}" data-sub="overview">📊 Visão Geral</button>
      <button type="button" class="admin-subtab${s==="players"?" active":""}" data-sub="players">👥 Jogadores &amp; Contas</button>
      <button type="button" class="admin-subtab${s==="logs"?" active":""}" data-sub="logs">📜 Logs Gerais &amp; Jogador</button>
      <button type="button" class="admin-subtab${s==="server"?" active":""}" data-sub="server">🖥️ Servidor</button>
      <button type="button" class="admin-subtab${s==="announcements"?" active":""}" data-sub="announcements">📢 Anúncios</button>
    </div>

    <div class="admin-toast hidden" data-ref="toast"></div>
    <div class="admin-stage" data-ref="stage">
      <div class="glass-panel admin-loading">Carregando telemetria do servidor...</div>
    </div>
  `;const g=e.querySelector('[data-ref="stage"]'),z=e.querySelector('[data-ref="toast"]');function h(o,i="ok"){z.textContent=o,z.className=`admin-toast ${i}`,U&&window.clearTimeout(U),U=window.setTimeout(()=>{z.classList.add("hidden")},4200)}function te(o){s=o,e.querySelectorAll("[data-sub]").forEach(i=>{i.classList.toggle("active",i.dataset.sub===o)}),t.onSubTabChange?.(o),w()}e.querySelectorAll("[data-sub]").forEach(o=>{o.addEventListener("click",()=>{const i=o.dataset.sub;i&&te(i)})}),e.querySelector('[data-act="refresh-all"]')?.addEventListener("click",()=>{w()});async function w(){try{s==="overview"?(n=await t.api.getOverview(),se()):s==="players"?(r=(await t.api.listPlayers(c,u)).players||[],S&&(v=await t.api.getPlayerDetail(S).catch(()=>null)),_()):s==="logs"?(b==="player"?x.trim()&&(B=await t.api.getPlayerLogs(x.trim())):(T=await t.api.getGeneralLogs({source:b,file:N,q,limit:150}),!N&&T.serverFiles?.length&&(N=T.serverFiles[0].id)),le()):s==="server"?(n=await t.api.getOverview(),ue()):s==="announcements"&&(L=(await t.api.listAnnouncements()).announcements||[],me())}catch(o){const i=o instanceof Error?o.message:String(o);h(`Erro: ${i}`,"err"),g.innerHTML=`<div class="glass-panel admin-error-box">⚠️ ${l(i)}</div>`}}async function k(o){S=o,f="logins",s="players",e.querySelectorAll("[data-sub]").forEach(i=>{i.classList.toggle("active",i.dataset.sub==="players")});try{const[i,a]=await Promise.all([t.api.listPlayers(c,u),t.api.getPlayerDetail(o)]);r=i.players||[],v=a,_()}catch(i){h(`Erro ao carregar dossiê: ${i instanceof Error?i.message:String(i)}`,"err")}}function se(){const o=n;if(!o)return;const i=o.processes.reduce((a,d)=>a+(d.ramMb||0),0);g.innerHTML=`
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
          <strong>${X(o.gateway.uptimeSec)}</strong>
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
    `,g.querySelectorAll("[data-inspect]").forEach(a=>{a.addEventListener("click",()=>{const d=a.getAttribute("data-inspect");d&&k(d)})}),g.querySelectorAll("[data-quick-kick]").forEach(a=>{a.addEventListener("click",async()=>{const d=a.getAttribute("data-quick-kick");if(d)try{await t.api.kickPlayer(d,"Kick rápido via Dashboard"),h(`Jogador ${d} desconectado com sucesso.`),w()}catch(p){h(p instanceof Error?p.message:String(p),"err")}})})}function _(){g.innerHTML=`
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

      <div class="admin-players-layout${v?" has-detail":""}">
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
                      <tr class="${S===a.gameAccount?"row-selected":""}">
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

        ${v?ne(v):""}
      </div>
    `;const o=g.querySelector('[data-ref="playerSearch"]');let i=0;o?.addEventListener("input",()=>{c=o.value,window.clearTimeout(i),i=window.setTimeout(()=>void w(),260)}),g.querySelectorAll("[data-pfilter]").forEach(a=>{a.addEventListener("click",()=>{u=a.dataset.pfilter||"all",w()})}),g.querySelectorAll("[data-open-dossier]").forEach(a=>{a.addEventListener("click",()=>{const d=a.getAttribute("data-open-dossier");d&&k(d)})}),v&&re(v)}function ne(o){const i=o.player;return`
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
          <div><span>Tempo Jogado</span><strong>${X(i.totalPlaySeconds)}</strong></div>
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
          ${i.characters.length===0?'<p class="muted">Nenhum personagem nesta conta.</p>':i.characters.map(a=>ie(a)).join("")}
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
            ${oe(o)}
          </div>
        </div>
      </aside>
    `}function ie(o){return`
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
          ${ye.map(i=>`<button type="button" class="admin-tp-btn" data-tp-char="${o.id}" data-tp-map="${i.map}" data-tp-x="${i.x}" data-tp-y="${i.y}">📍 ${i.label}</button>`).join("")}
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
    `}function oe(o){if(f==="logins")return o.logs.logins.length===0?'<p class="muted">Sem registros de login no SQL.</p>':o.logs.logins.map(a=>`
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
      `).join("")}function re(o){const i=o.player.gameAccount,a=g.querySelector('[data-ref="roleSelect"]'),d=g.querySelector('[data-ref="gmInput"]'),p=g.querySelector('[data-ref="modReason"]');a?.addEventListener("change",()=>{d&&(a.value==="admin"?d.value="99":a.value==="mod"?d.value="50":d.value="0")}),g.querySelector('[data-act="close-dossier"]')?.addEventListener("click",()=>{S=null,v=null,_()}),g.querySelector('[data-act="save-role"]')?.addEventListener("click",async()=>{try{const m=a?.value||"user",A=Number(d?.value||0);await t.api.setPlayerRole(i,m,A),h(`Cargo de ${i} atualizado para ${m.toUpperCase()} (GM ${A}).`),await k(i)}catch(m){h(m instanceof Error?m.message:String(m),"err")}}),g.querySelector('[data-act="kick-player"]')?.addEventListener("click",async()=>{try{await t.api.kickPlayer(i,p?.value||""),h(`Jogador ${i} kickado com sucesso.`),await k(i)}catch(m){h(m instanceof Error?m.message:String(m),"err")}}),g.querySelector('[data-act="unlock-player"]')?.addEventListener("click",async()=>{try{await t.api.unlockPlayer(i),h(`Sessão de ${i} destravada (login_status=0).`),await k(i)}catch(m){h(m instanceof Error?m.message:String(m),"err")}}),g.querySelector('[data-act="ban-player"]')?.addEventListener("click",async()=>{try{await t.api.setPlayerBan(i,!0,p?.value||"Banido pela administração"),h(`Conta ${i} BANIDA e desconectada.`),await k(i)}catch(m){h(m instanceof Error?m.message:String(m),"err")}}),g.querySelector('[data-act="unban-player"]')?.addEventListener("click",async()=>{try{await t.api.setPlayerBan(i,!1,""),h(`Banimento de ${i} removido.`),await k(i)}catch(m){h(m instanceof Error?m.message:String(m),"err")}}),g.querySelectorAll("[data-tp-char]").forEach(m=>{m.addEventListener("click",async()=>{const A=Number(m.getAttribute("data-tp-char")),E=m.getAttribute("data-tp-map")||"garner",O=Number(m.getAttribute("data-tp-x")),C=Number(m.getAttribute("data-tp-y"));try{await t.api.updateCharacter(A,{map:E,x:O,y:C}),h(`Personagem #${A} teleportado para ${E} (${O}, ${C}).`),await k(i)}catch(M){h(M instanceof Error?M.message:String(M),"err")}})}),g.querySelectorAll("[data-save-char]").forEach(m=>{m.addEventListener("click",async()=>{const A=Number(m.getAttribute("data-save-char")),E=m.closest("[data-char-id]");if(!E)return;const O={};E.querySelectorAll("[data-cf]").forEach(C=>{const M=C.getAttribute("data-cf");M&&(O[M]=Number(C.value))});try{await t.api.updateCharacter(A,O),h(`Atributos do personagem #${A} atualizados no banco de dados.`),await k(i)}catch(C){h(C instanceof Error?C.message:String(C),"err")}})}),g.querySelectorAll("[data-restore-char]").forEach(m=>{m.addEventListener("click",async()=>{const A=Number(m.getAttribute("data-restore-char"));try{await t.api.updateCharacter(A,{deleted:0}),h(`Personagem #${A} restaurado.`),await k(i)}catch(E){h(E instanceof Error?E.message:String(E),"err")}})}),g.querySelectorAll("[data-dlog]").forEach(m=>{m.addEventListener("click",()=>{f=m.dataset.dlog||"logins",_()})})}function le(){const o=T?.serverFiles||[];g.innerHTML=`
      <div class="glass-panel admin-toolbar">
        <div class="admin-filter-pills">
          ${[["all","📋 Todos"],["audit","🛡️ Auditoria"],["gateway","🌐 Gateway Ao Vivo"],["logins","🔑 Logins SQL"],["server","🖥️ Arquivos .log"],["player","🔍 Por Jogador"]].map(([p,m])=>`<button type="button" class="admin-pill${b===p?" active":""}" data-lsrc="${p}">${m}</button>`).join("")}
        </div>

        <div class="admin-inline-form" style="width:100%;margin-top:8px;">
          ${b==="player"?`
                <input type="search" class="admin-input" data-ref="logsPlayerQ" placeholder="Digite a conta (ex: dc42788024bf) ou nick do personagem (ex: TesteRobert)..." value="${l(x)}" />
                <button type="button" class="btn btn-primary btn-sm" data-act="run-player-logs">Buscar Logs do Jogador</button>
              `:`
                ${b==="server"?`<select class="admin-input" data-ref="logFileSelect" style="max-width:300px;">
                        ${o.map(p=>`<option value="${l(p.id)}" ${p.id===N?"selected":""}>${l(p.id)} (${(p.sizeBytes/1024).toFixed(1)} KB)</option>`).join("")}
                      </select>`:""}
                <input type="search" class="admin-input" data-ref="logsQ" placeholder="Filtrar linhas por texto, IP, ação ou conta..." value="${l(q)}" />
                <button type="button" class="btn btn-primary btn-sm" data-act="run-logs">Filtrar</button>
                <button type="button" class="btn btn-ghost btn-sm" data-act="export-logs">⬇ Exportar .txt</button>
              `}
        </div>
      </div>

      <article class="glass-panel admin-card">
        ${de()}
      </article>
    `,g.querySelectorAll("[data-lsrc]").forEach(p=>{p.addEventListener("click",()=>{b=p.dataset.lsrc||"all",w()})});const i=g.querySelector('[data-ref="logsQ"]'),a=g.querySelector('[data-ref="logFileSelect"]'),d=g.querySelector('[data-ref="logsPlayerQ"]');a?.addEventListener("change",()=>{N=a.value,w()}),g.querySelector('[data-act="run-logs"]')?.addEventListener("click",()=>{q=i?.value||"",w()}),i?.addEventListener("keydown",p=>{p.key==="Enter"&&(q=i.value,w())}),g.querySelector('[data-act="run-player-logs"]')?.addEventListener("click",()=>{x=d?.value||"",w()}),d?.addEventListener("keydown",p=>{p.key==="Enter"&&(x=d.value,w())}),g.querySelector('[data-act="export-logs"]')?.addEventListener("click",()=>{const p=ce(),m=new Blob([p],{type:"text/plain;charset=utf-8"}),A=URL.createObjectURL(m),E=document.createElement("a");E.href=A,E.download=`arquipelago-logs-${b}-${Date.now()}.txt`,E.click(),URL.revokeObjectURL(A)})}function de(){if(b==="player"){if(!B)return'<p class="muted admin-empty">Digite uma conta ou nome de personagem acima para ver todos os logs cruzados (Logins SQL + Auditoria + Gateway + Arquivos dos Servidores).</p>';const a=B;return`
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
      `}const o=T;if(!o)return'<p class="muted admin-empty">Carregando logs...</p>';const i=[];return(b==="all"||b==="audit")&&i.push(`
        <h4 class="admin-log-group-title">🛡️ Auditoria Administrativa (${o.audit.length})</h4>
        ${o.audit.length===0?'<p class="muted">Nenhum registro de auditoria.</p>':o.audit.map(a=>`<div class="admin-log-line mono-sm"><span class="badge badge-gold">${l(a.action)}</span><span>[${$(a.createdAt)}] <strong>${l(a.actorName||a.actorAccount)}</strong> ${a.targetAccount?`→ ${l(a.targetAccount)}`:""} ${a.targetChar?`(${l(a.targetChar)})`:""} ${l(a.details||"")}</span></div>`).join("")}
      `),(b==="all"||b==="gateway")&&i.push(`
        <h4 class="admin-log-group-title">🌐 Gateway em Tempo Real (${o.gateway.length})</h4>
        ${o.gateway.length===0?'<p class="muted">Sem eventos de gateway.</p>':o.gateway.map(a=>`<div class="admin-log-line mono-sm"><span class="badge badge-${a.level==="error"?"red":a.level==="warn"?"gold":"teal"}">${l(a.category)}</span><span>[${$(a.ts)}] ${l(a.message)} ${a.ip?`(${l(a.ip)})`:""}</span></div>`).join("")}
      `),(b==="all"||b==="logins")&&i.push(`
        <h4 class="admin-log-group-title">🔑 Logins / Sessões SQL (${o.logins.length})</h4>
        ${o.logins.length===0?'<p class="muted">Sem logins no filtro atual.</p>':o.logins.map(a=>`<div class="admin-log-line mono-sm"><span class="badge badge-teal">${l(a.gameAccount)}</span><span>${$(a.loginTime)} → ${a.logoutTime?$(a.logoutTime):"ATIVO"} · IP ${l(a.ip)}</span></div>`).join("")}
      `),b==="server"&&i.push(`
        <h4 class="admin-log-group-title">🖥️ ${l(N||"Log do Servidor")} (${o.serverLines.length} linhas)</h4>
        ${o.serverLines.length===0?'<p class="muted">Arquivo vazio ou sem correspondências.</p>':o.serverLines.map(a=>`<div class="admin-log-line mono-sm"><span>${l(a.text)}</span></div>`).join("")}
      `),`<div class="admin-logs-stream">${i.join("")}</div>`}function ce(){const o=T;if(!o)return"";const i=[];for(const a of o.audit)i.push(`[AUDIT] [${a.createdAt}] ${a.action} ${a.actorAccount} -> ${a.targetAccount||""} ${a.details||""}`);for(const a of o.gateway)i.push(`[GW/${a.category}] [${a.ts}] ${a.message}`);for(const a of o.logins)i.push(`[LOGIN] ${a.gameAccount} ${a.loginTime} -> ${a.logoutTime||"ACTIVE"} IP=${a.ip}`);for(const a of o.serverLines)i.push(`[${a.file}] ${a.text}`);return i.join(`
`)}function ue(){const o=n;o&&(g.innerHTML=`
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
    `,g.querySelectorAll("[data-srv-act]").forEach(i=>{i.addEventListener("click",async()=>{const a=i.getAttribute("data-srv-act");if(a&&window.confirm(`Confirmar ação "${a}" no servidor do jogo?`)){i.disabled=!0;try{await t.api.controlServer(a),h(`Comando ${a} executado com sucesso.`),window.setTimeout(()=>void w(),2500)}catch(d){h(d instanceof Error?d.message:String(d),"err")}finally{i.disabled=!1}}})}))}function me(){g.innerHTML=`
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
    `;const o=g.querySelector('[data-ref="annForm"]');o?.addEventListener("submit",async i=>{i.preventDefault();const a=new FormData(o),d=String(a.get("highlights")||"").split(/\r?\n/).map(p=>p.trim()).filter(Boolean);try{await t.api.createAnnouncement({tag:String(a.get("tag")||"NOVIDADE"),tagKind:String(a.get("tagKind")||"gold"),dateLabel:String(a.get("dateLabel")||""),title:String(a.get("title")||""),summary:String(a.get("summary")||""),highlights:d}),h("Anúncio publicado ao vivo no portal!"),await w()}catch(p){h(p instanceof Error?p.message:String(p),"err")}}),g.querySelectorAll("[data-del-ann]").forEach(i=>{i.addEventListener("click",async()=>{const a=Number(i.getAttribute("data-del-ann"));if(a)try{await t.api.deleteAnnouncement(a),h(`Anúncio #${a} removido.`),await w()}catch(d){h(d instanceof Error?d.message:String(d),"err")}})})}return w(),e}class $e{constructor(e,s){this.apiBaseUrl=e,this.getToken=s}async request(e,s={}){const n=this.getToken();if(!n)throw new Error("Sessão de administrador não encontrada.");const r={Authorization:`Bearer ${n}`,...s.headers};s.body&&!r["Content-Type"]&&(r["Content-Type"]="application/json");const c=await fetch(`${this.apiBaseUrl}${e}`,{...s,headers:r,cache:"no-store"}),u=await c.json().catch(()=>({}));if(!c.ok)throw new Error(String(u.error??`HTTP ${c.status}`));return u}getOverview(){return this.request("/api/admin/overview")}listPlayers(e="",s="all"){const n=new URLSearchParams;return e&&n.set("q",e),s&&n.set("filter",s),this.request(`/api/admin/players?${n.toString()}`)}getPlayerDetail(e){return this.request(`/api/admin/players/${encodeURIComponent(e)}`)}setPlayerRole(e,s,n){return this.request(`/api/admin/players/${encodeURIComponent(e)}/role`,{method:"POST",body:JSON.stringify({role:s,gmLevel:n})})}setPlayerBan(e,s,n=""){return this.request(`/api/admin/players/${encodeURIComponent(e)}/ban`,{method:"POST",body:JSON.stringify({banned:s,reason:n})})}kickPlayer(e,s=""){return this.request(`/api/admin/players/${encodeURIComponent(e)}/kick`,{method:"POST",body:JSON.stringify({reason:s})})}unlockPlayer(e){return this.request(`/api/admin/players/${encodeURIComponent(e)}/unlock`,{method:"POST",body:JSON.stringify({})})}updateCharacter(e,s){return this.request(`/api/admin/characters/${e}/update`,{method:"POST",body:JSON.stringify(s)})}getGeneralLogs(e={}){const s=new URLSearchParams;return e.source&&s.set("source",e.source),e.file&&s.set("file",e.file),e.q&&s.set("q",e.q),e.limit&&s.set("limit",String(e.limit)),this.request(`/api/admin/logs/general?${s.toString()}`)}getPlayerLogs(e){return this.request(`/api/admin/logs/player/${encodeURIComponent(e)}`)}controlServer(e){return this.request("/api/admin/server/control",{method:"POST",body:JSON.stringify({action:e})})}listAnnouncements(){return this.request("/api/admin/announcements")}createAnnouncement(e){return this.request("/api/admin/announcements",{method:"POST",body:JSON.stringify(e)})}deleteAnnouncement(e){return this.request(`/api/admin/announcements/${e}`,{method:"DELETE"})}}async function we(t){if(!t)return[];const e=await fetch(`${t}/api/announcements`,{cache:"no-store"});if(!e.ok)return[];const s=await e.json();return Array.isArray(s.announcements)?s.announcements:[]}const Se=[{tag:"NOVIDADE",tagKind:"gold",dateLabel:"Beta Aberto · 2026",title:"Arquipélago DX9 agora jogável direto do navegador!",summary:"Lançamos o Portal Web e o Cliente Nativo C++ em WebAssembly + WebGL 2 para PC, Android e iOS. Entre com um toque usando Google ou Discord sem baixar instaladores.",highlights:["HUD móvel nativo com joystick 360°, arco de habilidades, poções e menus otimizados","Editor livre de HUD no PC e no celular (posição, tamanho até 220% e rotação horizontal/vertical)","Desempenho suave em 60 FPS com streaming de assets sob demanda"]},{tag:"CROSS-PLAY",tagKind:"teal",dateLabel:"Servidor Unificado",title:"Mesmo mundo entre Cliente PC DX9 e Web Mobile",summary:"Todos os jogadores compartilham exatamente o mesmo servidor oficial em tempo real. Personagens, níveis, equipamentos, chat, missões e combates são sincronizados.",highlights:["Encontre amigos do cliente Windows diretamente em Argent City, Shaitan e Icicle","Chat minimalista, padrão ou imersivo e controle moderno WASD no PC","Keepalive em segundo plano para manter sua sessão estável"]}];function j(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function Ae(t=""){const e=document.createElement("section");e.className="portal-section";const s=n=>{const r=e.querySelector('[data-ref="newsGrid"]');r&&(r.innerHTML=n.map(c=>`
        <article class="glass-panel news-card">
          <div class="news-meta">
            <span class="badge badge-${j(c.tagKind||"gold")}">${j(c.tag)}</span>
            <span class="muted">${j(c.dateLabel||"")}</span>
          </div>
          <h3>${j(c.title)}</h3>
          <p class="news-summary">${j(c.summary)}</p>
          ${c.highlights?.length?`<ul class="news-list">${c.highlights.map(u=>`<li>${j(u)}</li>`).join("")}</ul>`:""}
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
  `,s(Se),t&&we(t).then(n=>{n.length>0&&s(n)}).catch(()=>{}),e}const Ee={garner:"Argent City (Ascaron)",magicsea:"Shaitan City (Magical Ocean)",darkblue:"Icicle Castle (Deep Blue)",arquipelago:"Ilha do Arquipélago"};function I(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function Le(t){const e=document.createElement("section");e.className="portal-section play-hub-section";const s=t.user.characters||[],n=t.user.provider==="discord"?"Discord":"Google";return e.innerHTML=`
    <div class="play-hero glass-panel">
      <div class="play-hero-content">
        <div class="play-hero-badges">
          <span class="eyebrow-pill">WebAssembly + WebGL 2 Nativo</span>
          ${t.user.isAdmin?'<span class="badge badge-gold">👑 Administrador</span>':""}
        </div>
        <h1>Pronto para zarpar, ${I(t.user.displayName)}!</h1>
        <p class="muted">
          Sua sessão via <strong>${n}</strong> (<code class="mono-sm">${I(t.user.gameAccount)}</code>) já está autenticada no portal.
          Ao clicar em <strong>Entrar no Jogo</strong>, o cliente 3D carrega direto no servidor sem precisar fazer login novamente.
        </p>

        <div class="auth-status-banner ${t.status.online?"online":"offline"}" style="margin: 14px 0 18px;">
          <span class="status-dot"></span>
          <span>${I(t.status.detail)}${t.status.latencyMs!==null?` · ${t.status.latencyMs} ms`:""}</span>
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

      ${s.length>0?`<div class="play-chars-grid">
              ${s.map(r=>`
                <article class="glass-panel play-char-card">
                  <div class="play-char-head">
                    <div>
                      <h3>${I(r.name)}</h3>
                      <span class="badge badge-teal">${I(r.job||"Newbie")} · Nv. ${r.level}</span>
                    </div>
                    <span class="play-char-gold">🪙 ${Number(r.gold||0).toLocaleString("pt-BR")} G</span>
                  </div>
                  <div class="play-char-loc muted">
                    📍 ${I(Ee[r.map]||r.map)} (${Math.round(r.x/100)}, ${Math.round(r.y/100)})
                  </div>
                  <button type="button" class="btn btn-primary btn-block" data-launch-char="${I(r.name)}" ${t.status.online?"":"disabled"}>
                    ▶ Entrar com ${I(r.name)}
                  </button>
                </article>
              `).join("")}
            </div>`:`<div class="glass-panel play-empty-chars">
              <p class="muted">Nenhum personagem criado ainda nesta conta. Clique em <strong>Entrar no Arquipélago</strong> para criar seu primeiro pirata dentro do jogo!</p>
            </div>`}
    </div>
  `,e.querySelector('[data-action="launch-main"]')?.addEventListener("click",()=>t.onLaunchGame()),e.querySelector('[data-action="open-admin"]')?.addEventListener("click",()=>t.onOpenAdmin?.()),e.querySelector('[data-action="refresh"]')?.addEventListener("click",t.onRefreshStatus),e.querySelectorAll("[data-launch-char]").forEach(r=>{r.addEventListener("click",()=>{const c=r.getAttribute("data-launch-char")||void 0;t.onLaunchGame(c)})}),e}const Z=[{id:"jogar",label:"Jogar",icon:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><polygon points="6 3 20 12 6 21 6 3"/></svg>'},{id:"anuncios",label:"Anúncios",icon:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2"/><path d="M10 6h8"/><path d="M10 10h8"/><path d="M10 14h4"/></svg>'},{id:"loja",label:"Loja",icon:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>'},{id:"conta",label:"Conta",icon:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>'},{id:"admin",label:"Admin",adminOnly:!0,icon:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>'}];class ke{constructor(e,s){y(this,"root");y(this,"mainSlot");y(this,"topNav");y(this,"bottomNav");y(this,"statusEl");y(this,"userBadgeEl");y(this,"callbacks");this.callbacks=s,this.root=document.createElement("div"),this.root.className="portal-shell",this.topNav=document.createElement("header"),this.topNav.className="portal-header",this.topNav.innerHTML=`
      <div class="portal-header-inner">
        <div class="brand-lockup">
          <img src="/arquipelago-dx9-web/icon.svg" alt="" width="30" height="30" />
          <div class="brand-text">
            <strong>${e.serverName}</strong>
            <span>Portal Web 3D</span>
          </div>
        </div>
        <nav class="desktop-nav" aria-label="Navegação principal">
          ${Z.map(n=>`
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
    `,this.statusEl=this.topNav.querySelector('[data-ref="status"]'),this.userBadgeEl=this.topNav.querySelector('[data-ref="userBadge"]'),this.userBadgeEl.addEventListener("click",()=>this.callbacks.onTabChange("conta")),this.mainSlot=document.createElement("main"),this.mainSlot.className="portal-main",this.bottomNav=document.createElement("nav"),this.bottomNav.className="mobile-bottom-nav",this.bottomNav.setAttribute("aria-label","Navegação móvel"),this.bottomNav.innerHTML=Z.map(n=>`
      <button type="button" class="mobile-nav-tab${n.adminOnly?" nav-tab-admin hidden":""}" data-tab="${n.id}"${n.adminOnly?' data-admin-only="1"':""}>
        ${n.icon}
        <span>${n.label}</span>
      </button>
    `).join(""),this.root.append(this.topNav,this.mainSlot,this.bottomNav),this.root.querySelectorAll("[data-tab]").forEach(n=>{n.addEventListener("click",()=>{const r=n.dataset.tab;r&&this.callbacks.onTabChange(r)})})}setActiveTab(e){this.root.querySelectorAll("[data-tab]").forEach(s=>{s.classList.toggle("active",s.dataset.tab===e)})}setImmersiveMode(e){document.body.classList.toggle("in-world",e),this.root.classList.toggle("immersive",e)}updateStatus(e){this.statusEl.classList.toggle("online",e.online),this.statusEl.classList.toggle("offline",!e.online);const s=e.online?`Online${e.latencyMs!==null?` · ${e.latencyMs}ms`:""}`:e.configured?"Offline":"Sem Gateway";this.statusEl.innerHTML=`<span class="status-dot"></span><span>${s}</span>`}updateUser(e){const s=!!e?.isAdmin;if(this.root.querySelectorAll('[data-admin-only="1"]').forEach(n=>{n.classList.toggle("hidden",!s)}),!e){this.userBadgeEl.textContent="Entrar",this.userBadgeEl.classList.remove("logged-in","is-admin");return}this.userBadgeEl.innerHTML=s?`<span class="admin-crown-pill">ADMIN</span><span>${e.displayName.slice(0,14)}</span>`:e.displayName.slice(0,16),this.userBadgeEl.classList.add("logged-in"),this.userBadgeEl.classList.toggle("is-admin",s)}setContent(e){this.mainSlot.innerHTML="",this.mainSlot.appendChild(e)}}const Te=[{name:"Velas do Corsário Dourado",category:"Visual de Navio",description:"Conjunto de velas bordadas com brasão dourado do Arquipélago para qualquer embarcação.",icon:"⛵",accent:"#E8B84B"},{name:"Casco Ébano Real",category:"Visual de Navio",description:"Acabamento em madeira escura com detalhes turquesa fosforescentes sob a luz do mar.",icon:"⚓",accent:"#2DD4BF"},{name:"Traje do Almirante",category:"Aparência",description:"Casaco náutico cerimonial e tricórnio clássico — puramente estético.",icon:"🧭",accent:"#38BDF8"},{name:"Bandeira Pioneiro Beta",category:"Emblema",description:"Flâmula comemorativa exclusiva para navegadores da temporada inaugural.",icon:"🏴‍☠️",accent:"#F59E0B"}];function Ce(){const t=document.createElement("section");return t.className="portal-section",t.innerHTML=`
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
      ${Te.map(e=>`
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
  `,t}const H="arquipelago_session_token",K="arquipelago_session_user",ee="https://accounts.google.com/gsi/client";let W=null;function Q(t,e,s){const n=t.user&&typeof t.user=="object"?t.user:t,c=String(n.provider??t.provider??s??"google").toLowerCase()==="discord"?"discord":"google",u=String(n.displayName??n.name??n.username??n.global_name??t.displayName??t.name??"Navegador"),S=String(n.gameAccount??n.accountName??n.game_account??n.actName??t.gameAccount??t.accountName??u),v=typeof n.avatarUrl=="string"?n.avatarUrl:typeof n.avatar=="string"?n.avatar:typeof n.picture=="string"?n.picture:void 0,f=typeof n.email=="string"?n.email:void 0,b=String(t.sessionToken??t.token??n.sessionToken??e),N=String(n.id??n.sub??t.id??S),q=Number(n.gmLevel??t.gmLevel??0)||0,x=String(n.role??t.role??(q>=99?"admin":"user")).toLowerCase(),T=!!(n.isAdmin??t.isAdmin)||x==="admin"||q>=99,B=T?"admin":x==="mod"?"mod":"user",L=t.account&&typeof t.account=="object"?t.account:{},U=Array.isArray(L.characters)?L.characters:Array.isArray(n.characters)?n.characters:void 0;return{id:N,provider:c,displayName:u,avatarUrl:v,email:f,gameAccount:S,sessionToken:b,role:B,isAdmin:T,gmLevel:q,imp:typeof L.imp=="number"?L.imp:void 0,credit:typeof L.credit=="number"?L.credit:void 0,characters:U}}class Pe{constructor(e){y(this,"config");y(this,"user",null);y(this,"listeners",new Set);this.config=e}get currentUser(){return this.user}get sessionToken(){return this.user?.sessionToken??localStorage.getItem(H)}subscribe(e){return this.listeners.add(e),()=>this.listeners.delete(e)}setUser(e){this.user=e,e?(localStorage.setItem(H,e.sessionToken),localStorage.setItem(K,JSON.stringify(e))):(localStorage.removeItem(H),localStorage.removeItem(K));for(const s of this.listeners)s(e)}async initialize(){const e=this.consumeDiscordHashToken();if(e)try{return{user:await this.loginWithDiscordToken(e)}}catch(n){return{user:null,error:n instanceof Error?n.message:"Falha ao autenticar com Discord."}}const s=localStorage.getItem(H);if(!s)return{user:null};if(!this.config.apiBaseUrl){const n=this.readCachedUser();return n?(this.user=n,{user:n}):{user:null}}try{const n=await fetch(`${this.config.apiBaseUrl}/api/me`,{method:"GET",headers:{Authorization:`Bearer ${s}`}});if(!n.ok){const u=await n.json().catch(()=>({}));return(n.status===401||n.status===403)&&this.setUser(null),{user:null,error:n.status===403&&u.error?String(u.error):void 0}}const r=await n.json(),c=Q(r,s);return this.setUser(c),{user:c}}catch{const n=this.readCachedUser();return n?(this.user=n,{user:n}):{user:null}}}readCachedUser(){try{const e=localStorage.getItem(K);return e?JSON.parse(e):null}catch{return null}}consumeDiscordHashToken(){const e=window.location.hash;if(!e||!e.includes("access_token="))return null;const n=new URLSearchParams(e.slice(1)).get("access_token");if(n){const r=`${window.location.pathname}${window.location.search}`;window.history.replaceState(null,"",r)}return n}getCleanRedirectUri(){const e="/arquipelago-dx9-web/";return`${window.location.origin}${e.endsWith("/")?e:`${e}/`}`}startDiscordLogin(){try{sessionStorage.setItem("arquipelago_post_login_path",window.location.pathname+window.location.search)}catch{}const e=encodeURIComponent(this.getCleanRedirectUri()),s=`https://discord.com/oauth2/authorize?client_id=${encodeURIComponent(this.config.discordClientId)}&response_type=token&redirect_uri=${e}&scope=identify`;window.location.assign(s)}async loginWithDiscordToken(e){this.assertApiConfigured();const s=await fetch(`${this.config.apiBaseUrl}/api/auth/discord`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({accessToken:e})}),n=await s.json().catch(()=>({}));if(!s.ok)throw new Error(String(n.error??n.message??`Erro Discord (${s.status})`));const r=Q(n,"","discord");if(!r.sessionToken)throw new Error("Servidor não retornou token de sessão.");return this.setUser(r),r}async loginWithGoogleIdToken(e){this.assertApiConfigured();const s=await fetch(`${this.config.apiBaseUrl}/api/auth/google`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({idToken:e})}),n=await s.json().catch(()=>({}));if(!s.ok)throw new Error(String(n.error??n.message??`Erro Google (${s.status})`));const r=Q(n,"","google");if(!r.sessionToken)throw new Error("Servidor não retornou token de sessão.");return this.setUser(r),r}loadGoogleScript(){return window.google?.accounts?.id?Promise.resolve():W||(W=new Promise((e,s)=>{const n=document.querySelector(`script[src="${ee}"]`);if(n){n.addEventListener("load",()=>e(),{once:!0}),n.addEventListener("error",()=>s(new Error("Falha ao carregar Google Sign-In.")),{once:!0});return}const r=document.createElement("script");r.src=ee,r.async=!0,r.defer=!0,r.onload=()=>e(),r.onerror=()=>s(new Error("Falha ao carregar Google Sign-In.")),document.head.appendChild(r)}),W)}async mountGoogleButton(e,s,n){try{await this.loadGoogleScript();const r=window.google?.accounts?.id;return r?(r.initialize({client_id:this.config.googleClientId,ux_mode:"popup",callback:async c=>{if(!c.credential){n("Credencial do Google não recebida.");return}try{const u=await this.loginWithGoogleIdToken(c.credential);s(u)}catch(u){n(u instanceof Error?u.message:"Falha na autenticação Google.")}}}),e.innerHTML="",r.renderButton(e,{theme:"filled_black",size:"large",text:"signin_with",shape:"rectangular",width:Math.min(340,Math.max(240,e.clientWidth||300)),locale:"pt-BR"}),!0):!1}catch{return!1}}triggerGooglePrompt(){window.google?.accounts?.id?.prompt()}logout(){this.setUser(null)}async checkServerStatus(){if(!this.config.apiBaseUrl)return{online:!1,configured:!1,latencyMs:null,detail:"Gateway aguardando configuração (config.json ou ?api=)"};const e=performance.now();try{const s=await fetch(`${this.config.apiBaseUrl}/api/health`,{method:"GET",cache:"no-store"}),n=Math.round(performance.now()-e);if(!s.ok)return{online:!1,configured:!0,latencyMs:n,detail:`Servidor respondeu HTTP ${s.status}`};const r=await s.json().catch(()=>({})),c=String(r.status??"ok").toLowerCase(),u=c==="ok"||c==="online"||r.ok===!0;return{online:u,configured:!0,latencyMs:n,detail:u?"Online — Cross-Play Ativo":"Servidor em manutenção",playersOnline:typeof r.playersOnline=="number"?r.playersOnline:void 0}}catch{return{online:!1,configured:!0,latencyMs:null,detail:"Servidor temporariamente inacessível"}}}assertApiConfigured(){if(!this.config.apiBaseUrl)throw new Error("O servidor gateway ainda não está configurado neste portal. Configure public/config.json ou use ?api=URL.")}}const G="/arquipelago-dx9-web/".replace(/\/+$/,""),Ne={overview:"",players:"jogadores",logs:"logs",server:"servidor",announcements:"anuncios"},qe={"":"overview",jogadores:"players",players:"players",logs:"logs",servidor:"server",server:"server",anuncios:"announcements",announcements:"announcements"};function Y(t,e){let s=t;G&&s.startsWith(G)&&(s=s.slice(G.length));const n=s.replace(/^\/+|\/+$/g,"").toLowerCase().split("/").filter(Boolean);if(n[0]==="anuncios"||n[0]==="news")return{tab:"anuncios",adminSub:"overview"};if(n[0]==="loja"||n[0]==="store")return{tab:"loja",adminSub:"overview"};if(n[0]==="conta"||n[0]==="account")return{tab:"conta",adminSub:"overview"};if(n[0]==="admin")return{tab:"admin",adminSub:qe[n[1]||""]||"overview"};const r=new URLSearchParams(e).get("tab");return r&&["jogar","anuncios","loja","conta","admin"].includes(r)?{tab:r,adminSub:"overview"}:{tab:"jogar",adminSub:"overview"}}function F(t,e="overview"){const s=G||"",n=window.location.search;if(t==="jogar")return`${s}/${n}`;if(t==="admin"){const r=Ne[e];return r?`${s}/admin/${r}${n}`:`${s}/admin${n}`}return`${s}/${t}${n}`}class xe{constructor(){y(this,"config");y(this,"auth");y(this,"adminApi");y(this,"shell");y(this,"activeTab","jogar");y(this,"activeAdminSub","overview");y(this,"user",null);y(this,"status",{online:!1,configured:!1,latencyMs:null,detail:"Verificando servidor..."});y(this,"authError")}async start(){const e=document.getElementById("app");if(!e)return;const s=Y(window.location.pathname,window.location.search);this.activeTab=s.tab,this.activeAdminSub=s.adminSub,this.config=await ve(),this.auth=new Pe(this.config),this.adminApi=new $e(this.config.apiBaseUrl,()=>this.auth.sessionToken),this.shell=new ke(this.config,{onTabChange:u=>{this.navigateTo(u,"overview",!0)}}),e.appendChild(this.shell.root),this.shell.setActiveTab(this.activeTab),window.addEventListener("popstate",()=>{const u=Y(window.location.pathname,window.location.search);this.navigateTo(u.tab,u.adminSub,!1)});const n=window.location.hash.includes("access_token="),[r,c]=await Promise.all([this.auth.checkServerStatus(),this.auth.initialize()]);if(this.status=r,this.shell.updateStatus(this.status),this.user=c.user,this.authError=c.error,this.shell.updateUser(this.user),this.user&&n)try{const u=sessionStorage.getItem("arquipelago_post_login_path");if(u){if(sessionStorage.removeItem("arquipelago_post_login_path"),u.includes("/play")){window.location.replace(u);return}const S=new URL(u,window.location.origin),v=Y(S.pathname,S.search);(v.tab!=="admin"||this.user.isAdmin)&&(this.activeTab=v.tab,this.activeAdminSub=v.adminSub,window.history.replaceState(null,"",F(this.activeTab,this.activeAdminSub)))}}catch{}this.activeTab==="admin"&&!this.user?.isAdmin&&(this.activeTab="jogar",this.activeAdminSub="overview",window.history.replaceState(null,"",F("jogar"))),this.shell.setActiveTab(this.activeTab),this.renderActiveTab(),window.setInterval(()=>{this.refreshServerStatus()},3e4)}navigateTo(e,s="overview",n=!0){if(e==="admin"&&!this.user?.isAdmin&&(e="jogar",s="overview"),this.activeTab=e,this.activeAdminSub=s,this.shell.setActiveTab(e),n){const r=F(e,s);window.location.pathname+window.location.search!==r&&window.history.pushState(null,"",r)}this.renderActiveTab()}async refreshServerStatus(){this.status=await this.auth.checkServerStatus(),this.shell.updateStatus(this.status),(this.activeTab==="conta"||this.activeTab==="jogar")&&this.renderActiveTab()}async handleAuthenticated(e){this.user=e,this.authError=void 0,this.shell.updateUser(e);const s=await this.auth.initialize();s.user&&(this.user=s.user,this.shell.updateUser(s.user));try{const r=sessionStorage.getItem("arquipelago_post_login_path");if(r&&(sessionStorage.removeItem("arquipelago_post_login_path"),r.includes("/play"))){window.location.assign(r);return}}catch{}const n=this.activeTab==="admin"&&this.user?.isAdmin?"admin":"jogar";this.navigateTo(n,this.activeAdminSub,!0)}launchWasmGame(e){if(!this.user){this.navigateTo("jogar","overview",!0);return}const s=new URLSearchParams;s.set("autostart","1");const n=new URLSearchParams(window.location.search).get("api");n&&s.set("gateway",n),e&&s.set("char",e);const r=G||"",c=s.toString();window.location.assign(`${r}/play/${c?`?${c}`:""}`)}handleLogout(){this.auth.logout(),this.user=null,this.shell.updateUser(null),this.navigateTo("jogar","overview",!0)}renderActiveTab(){switch(this.activeTab){case"jogar":this.user?this.shell.setContent(Le({user:this.user,config:this.config,status:this.status,onLaunchGame:e=>this.launchWasmGame(e),onOpenAdmin:this.user.isAdmin?()=>this.navigateTo("admin","overview",!0):void 0,onRefreshStatus:()=>void this.refreshServerStatus()})):this.shell.setContent(ae({auth:this.auth,config:this.config,status:this.status,initialError:this.authError,onAuthenticated:e=>void this.handleAuthenticated(e)}));break;case"anuncios":this.shell.setContent(Ae(this.config.apiBaseUrl));break;case"loja":this.shell.setContent(Ce());break;case"conta":this.shell.setContent(be({auth:this.auth,config:this.config,user:this.user,status:this.status,characterCount:this.user?.characters?.length??0,pingMs:this.status.latencyMs??0,onAuthenticated:e=>void this.handleAuthenticated(e),onGoPlay:()=>this.navigateTo("jogar","overview",!0),onOpenAdmin:this.user?.isAdmin?()=>this.navigateTo("admin","overview",!0):void 0,onLogout:()=>this.handleLogout(),onRefreshStatus:()=>void this.refreshServerStatus()}));break;case"admin":if(!this.user||!this.user.isAdmin){this.navigateTo("jogar","overview",!0);return}this.shell.setContent(fe({api:this.adminApi,user:this.user,initialSubTab:this.activeAdminSub,onSubTabChange:e=>{this.activeAdminSub=e;const s=F("admin",e);window.location.pathname+window.location.search!==s&&window.history.pushState(null,"",s)}}));break}}}const Ie=new xe;Ie.start();
