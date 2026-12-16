(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const t of document.querySelectorAll('link[rel="modulepreload"]'))s(t);new MutationObserver(t=>{for(const r of t)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&s(o)}).observe(document,{childList:!0,subtree:!0});function a(t){const r={};return t.integrity&&(r.integrity=t.integrity),t.referrerPolicy&&(r.referrerPolicy=t.referrerPolicy),t.crossOrigin==="use-credentials"?r.credentials="include":t.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function s(t){if(t.ep)return;t.ep=!0;const r=a(t);fetch(t.href,r)}})();const N="modulepreload",S=function(e,n){return new URL(e,n).href},E={},A=function(n,a,s){let t=Promise.resolve();if(a&&a.length>0){let H=function(c){return Promise.all(c.map(u=>Promise.resolve(u).then(f=>({status:"fulfilled",value:f}),f=>({status:"rejected",reason:f}))))};const o=document.getElementsByTagName("link"),i=document.querySelector("meta[property=csp-nonce]"),L=i?.nonce||i?.getAttribute("nonce");t=H(a.map(c=>{if(c=S(c,s),c in E)return;E[c]=!0;const u=c.endsWith(".css"),f=u?'[rel="stylesheet"]':"";if(s)for(let m=o.length-1;m>=0;m--){const g=o[m];if(g.href===c&&(!u||g.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${c}"]${f}`))return;const d=document.createElement("link");if(d.rel=u?"stylesheet":N,u||(d.as="script"),d.crossOrigin="",d.href=c,L&&d.setAttribute("nonce",L),document.head.appendChild(d),u)return new Promise((m,g)=>{d.addEventListener("load",m),d.addEventListener("error",()=>g(new Error(`Unable to preload CSS for ${c}`)))})}))}function r(o){const i=new Event("vite:preloadError",{cancelable:!0});if(i.payload=o,window.dispatchEvent(i),!i.defaultPrevented)throw o}return t.then(o=>{for(const i of o||[])i.status==="rejected"&&r(i.reason);return n().catch(r)})},T={id:"ricochet-arena",title:"Ricochet Arena",version:"v0.3",summary:"Боты, игра вдвоём и онлайн-комнаты.",description:"Танковая аркада, где удачный отскок решает раунд. Шесть арен, разрушаемые укрытия и короткие матчи до трёх побед.",genre:"Танковая аркада",players:"1–6 участников",cover:new URL(""+new URL("ricochet-6ZWiSnIo.webp",import.meta.url).href,import.meta.url).href,online:!0,load:()=>A(()=>import("./view-DcjcWqEI.js").then(e=>e.f),[],import.meta.url)},y=[T];function h(e,n){const a=e.querySelector(n);if(!a)throw Error("Отсутствует элемент интерфейса "+n);return a}function q(e,n,a=""){const s=document.createElement(e);return s.textContent=n,s.className=a,s}function p(e,n="solo",a=""){return`#/game/${e}${n==="online"?"/online":""}${a?"?room="+encodeURIComponent(a):""}`}const C="23456789ABCDEFGHJKLMNPQRSTUVWXYZ";function M(){return Array.from(crypto.getRandomValues(new Uint8Array(8)),e=>C[e&31]).join("")}function U(e){const n=e.trim().toUpperCase();return n.length===8&&[...n].every(a=>C.includes(a))?n:null}const w=h(document,"#app"),v=y.find(e=>e.online);let b,$=0;w.innerHTML=`
  <header class="site-header">
    <div class="shell header-layout">
      <a class="brand" href="#/" aria-label="GameHub, главная"><span class="brand-icon" aria-hidden="true"></span><span>Game<span>Hub</span></span></a>
      <nav class="site-nav" aria-label="Главная навигация">
        <a href="#/" data-catalog>Каталог</a>
        ${v?`<a class="nav-room" href="${p(v.id,"online")}">Войти в комнату <span class="arrow-icon" aria-hidden="true"></span></a>`:""}
      </nav>
    </div>
  </header>
  <main class="shell" id="screen"></main>
  <footer class="site-footer"><div class="shell footer-layout"><a href="#/">Game<span>Hub</span></a><span>Браузерные игры</span></div></footer>`;const l=h(w,"#screen"),P=h(w,"[data-catalog]");function j(){const e=y[0],n=e.title.split(" "),a=n.pop();if(l.className="shell home",l.innerHTML=`
    <section class="hero" aria-label="${e.title}">
      <div class="hero-visual"><img src="${e.cover}" alt="" fetchpriority="high"></div>
      <div class="hero-content">
        <div class="hero-kicker"><span aria-hidden="true"></span>${e.genre}</div>
        <h1>${n.length?n.join(" ")+"<br>":""}<span>${a}</span></h1>
        <p>${e.description}</p>
        <div class="hero-actions">
          <a class="button primary" href="${p(e.id)}"><span class="play-icon" aria-hidden="true"></span> Играть</a>
          ${e.online?`<a class="button ghost" href="${p(e.id,"online")}">С друзьями онлайн <span class="arrow-icon" aria-hidden="true"></span></a>`:""}
        </div>
      </div>
      <span class="hero-version">${e.version}</span>
    </section>
    <div class="catalog-layout">
      <section aria-labelledby="catalog-heading">
        <h2 id="catalog-heading">Каталог игр</h2>
        <div class="game-cards">${y.map(k).join("")}</div>
      </section>
      ${v?`<aside class="join-card panel">
        <span class="room-icon" aria-hidden="true"><span class="arrow-icon"></span></span>
        <h2>Есть код комнаты?</h2>
        <p>Введи код из приглашения друга.</p>
        <form class="join-form">
          <label class="sr-only" for="quick-room-code">Код приглашения</label>
          <input id="quick-room-code" name="room" maxlength="8" autocapitalize="characters" autocomplete="off" placeholder="Код из 8 символов" required>
          <button class="button secondary">Войти <span aria-hidden="true">→</span></button>
        </form>
        <p class="form-error" role="status" hidden></p>
      </aside>`:""}
    </div>`,v){const s=h(l,".join-form"),t=h(s,"input"),r=h(l,".form-error");s.onsubmit=o=>{o.preventDefault();const i=U(t.value);i?location.hash=p(v.id,"online",i):(r.textContent="Проверь код из приглашения.",r.hidden=!1,t.focus())}}}function k(e){return`<article class="game-card">
    <a class="game-card-cover" href="${p(e.id)}" tabindex="-1" aria-hidden="true">
      <img src="${e.cover}" alt="" loading="lazy">
    </a>
    <div class="game-card-content">
      <div class="card-meta"><span>${e.genre}</span><span>${e.players}</span></div>
      <h3><a href="${p(e.id)}">${e.title}</a></h3>
      <p>${e.summary}</p>
      <a class="card-action" href="${p(e.id)}">Открыть игру <span aria-hidden="true">→</span></a>
    </div>
  </article>`}async function R(){const e=++$;b?.(),b=void 0,l.replaceChildren(),window.scrollTo(0,0);const[n,a]=location.hash.slice(1).split("?"),s=!n||n==="/";if(s?P.setAttribute("aria-current","page"):P.removeAttribute("aria-current"),l.className="shell screen",document.title="GameHub — браузерные игры",s){j();return}const t=/^\/game\/([a-z0-9-]+)(\/online)?$/.exec(n),r=y.find(o=>o.id===t?.[1]);if(!r){l.innerHTML='<div class="panel page-message"><h1>Страница не найдена</h1><a class="button secondary" href="#/">Вернуться в каталог</a></div>';return}document.title=r.title+" — GameHub",l.innerHTML='<p class="page-message muted" role="status">Загружаем игру…</p>';try{const o=await r.load();if($!==e)return;l.replaceChildren();const i=t?.[2]&&r.online?"online":"solo";b=o.mount({root:l,page:i,roomCode:new URLSearchParams(a).get("room")??""})}catch(o){if($!==e)return;console.error(o),l.innerHTML='<div class="panel page-message"><h1>Не удалось открыть игру</h1><p>Обнови страницу или вернись в каталог.</p><a class="button secondary" href="#/">Вернуться в каталог</a></div>'}}window.addEventListener("hashchange",()=>{R()});R();export{A as _,h as f,p as g,M as m,U as p,q as t};
