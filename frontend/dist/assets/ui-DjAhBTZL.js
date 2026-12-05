(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))r(a);new MutationObserver(a=>{for(const s of a)if(s.type==="childList")for(const i of s.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&r(i)}).observe(document,{childList:!0,subtree:!0});function o(a){const s={};return a.integrity&&(s.integrity=a.integrity),a.referrerPolicy&&(s.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?s.credentials="include":a.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function r(a){if(a.ep)return;a.ep=!0;const s=o(a);fetch(a.href,s)}})();const x="/api";class y extends Error{constructor(t,o,r){super(t),this.name="ApiError",this.status=o,this.details=r}}const w=()=>localStorage.getItem("lds.token"),E=()=>localStorage.getItem("lds.cartToken");async function c(e,{method:t="GET",body:o,headers:r={}}={}){var u,f;const a={Accept:"application/json",...r},s=w();s&&(a.Authorization=`Bearer ${s}`);const i=E();i&&(a["X-Cart-Token"]=i),o!==void 0&&(a["Content-Type"]="application/json");const l=await fetch(`${x}${e}`,{method:t,headers:a,body:o!==void 0?JSON.stringify(o):void 0});let n=null;const g=await l.text();if(g)try{n=JSON.parse(g)}catch{n={raw:g}}if(!l.ok){const v=((u=n==null?void 0:n.error)==null?void 0:u.message)||`Falha na requisicao (${l.status}).`;throw new y(v,l.status,(f=n==null?void 0:n.error)==null?void 0:f.details)}return n}const S={get:e=>c(e),post:(e,t)=>c(e,{method:"POST",body:t}),patch:(e,t)=>c(e,{method:"PATCH",body:t}),put:(e,t)=>c(e,{method:"PUT",body:t}),del:e=>c(e,{method:"DELETE"}),baseUrl:x},d="lds.token",m="lds.user",p="lds.cartToken",b={getToken:()=>localStorage.getItem(d),getUser:()=>{const e=localStorage.getItem(m);if(!e)return null;try{return JSON.parse(e)}catch{return null}},setSession({token:e,user:t}){e&&localStorage.setItem(d,e),t&&localStorage.setItem(m,JSON.stringify(t))},setUser(e){localStorage.setItem(m,JSON.stringify(e))},logout(){localStorage.removeItem(d),localStorage.removeItem(m)},isLoggedIn:()=>!!localStorage.getItem(d),getCartToken(){let e=localStorage.getItem(p);return e||(e=crypto.randomUUID?crypto.randomUUID():`${Date.now()}-${Math.random()}`,localStorage.setItem(p,e)),e},clearCartToken(){localStorage.removeItem(p)}},L=[{href:"/index.html",label:"Inicio"},{href:"/src/pages/produtos.html",label:"Produtos"},{href:"/src/pages/pedidos.html",label:"Meus pedidos"}];function I(){const e=b.getUser(),t=e?`<a href="/src/pages/conta.html" class="flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium text-stone-700 hover:bg-stone-100">
         <span class="flex h-8 w-8 items-center justify-center rounded-full bg-brand-100 text-xs font-bold text-brand-700">${e.name.charAt(0).toUpperCase()}</span>
         <span class="hidden sm:inline">${e.name.split(" ")[0]}</span>
       </a>`:'<a href="/src/pages/login.html" class="btn-outline !px-4 !py-2">Entrar</a>';return`
    <header class="sticky top-0 z-40 border-b border-stone-200 bg-white/90 backdrop-blur">
      <div class="container-page flex h-16 items-center justify-between gap-4">
        <a href="/index.html" class="flex items-center gap-2">
          <span class="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-600 text-lg font-black text-white">S</span>
          <span class="font-display text-lg font-bold text-stone-900">Loja do <span class="text-brand-600">Sandro</span></span>
        </a>

        <nav class="hidden items-center gap-1 md:flex">
          ${L.map(o=>`<a href="${o.href}" class="rounded-xl px-3 py-2 text-sm font-medium text-stone-600 hover:bg-stone-100 hover:text-stone-900">${o.label}</a>`).join("")}
        </nav>

        <div class="flex items-center gap-2">
          <form id="header-search" class="hidden lg:block">
            <input type="search" name="q" placeholder="Buscar produtos..."
                   class="input !w-56 !py-2" />
          </form>
          <a href="/src/pages/carrinho.html" class="relative flex h-10 w-10 items-center justify-center rounded-xl text-stone-700 hover:bg-stone-100" aria-label="Carrinho">
            <svg class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z" />
            </svg>
            <span id="cart-badge" class="absolute -right-1 -top-1 hidden min-w-5 rounded-full bg-brand-600 px-1.5 text-center text-[11px] font-bold leading-5 text-white">0</span>
          </a>
          ${t}
          ${e?'<button id="logout-btn" class="btn-ghost !px-3 !py-2 text-sm">Sair</button>':""}
        </div>
      </div>
    </header>
  `}function T(){return`
    <footer class="mt-20 border-t border-stone-200 bg-white">
      <div class="container-page grid gap-10 py-14 md:grid-cols-4">
        <div class="md:col-span-2">
          <div class="flex items-center gap-2">
            <span class="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-600 text-lg font-black text-white">S</span>
            <span class="font-display text-lg font-bold text-stone-900">Loja do <span class="text-brand-600">Sandro</span></span>
          </div>
          <p class="mt-4 max-w-sm text-sm text-stone-500">
            Produtos selecionados com cuidado, do vestibaario as bonecas artesanais.
            Entrega para todo o Brasil e pagamento facilitado.
          </p>
        </div>
        <div>
          <h4 class="text-sm font-semibold uppercase tracking-wide text-stone-900">Loja</h4>
          <ul class="mt-4 space-y-2 text-sm text-stone-500">
            <li><a href="/src/pages/produtos.html" class="hover:text-brand-600">Todos os produtos</a></li>
            <li><a href="/src/pages/carrinho.html" class="hover:text-brand-600">Carrinho</a></li>
            <li><a href="/src/pages/pedidos.html" class="hover:text-brand-600">Meus pedidos</a></li>
          </ul>
        </div>
        <div>
          <h4 class="text-sm font-semibold uppercase tracking-wide text-stone-900">Atendimento</h4>
          <ul class="mt-4 space-y-2 text-sm text-stone-500">
            <li>seg a sex, 9h as 18h</li>
            <li>contato@lojadosandro.com</li>
            <li>(11) 90000-0000</li>
            <li>Frete gratis acima de R$ 199</li>
          </ul>
        </div>
      </div>
      <div class="border-t border-stone-200 py-5 text-center text-xs text-stone-400">
        &copy; ${new Date().getFullYear()} Loja do Sandro. Todos os direitos reservados.
      </div>
    </footer>
  `}async function D({activePath:e=""}={}){var r;const t=document.getElementById("app-header"),o=document.getElementById("app-footer");if(t){t.innerHTML=I();const a=t.querySelector("nav");a&&e&&a.querySelectorAll("a").forEach(i=>{i.getAttribute("href")===e&&i.classList.add("bg-stone-100","text-stone-900")});const s=t.querySelector("#header-search");s==null||s.addEventListener("submit",i=>{var n;i.preventDefault();const l=(n=new FormData(s).get("q"))==null?void 0:n.toString().trim();l&&(window.location.href=`/src/pages/produtos.html?search=${encodeURIComponent(l)}`)}),(r=t.querySelector("#logout-btn"))==null||r.addEventListener("click",()=>{b.logout(),window.location.href="/index.html"})}o&&(o.innerHTML=T()),await C()}async function C(){const e=document.getElementById("cart-badge");if(e)try{const t=await S.get("/cart");t.itemCount>0?(e.textContent=t.itemCount,e.classList.remove("hidden")):e.classList.add("hidden")}catch{e.classList.add("hidden")}}const h=e=>new Intl.NumberFormat("pt-BR",{style:"currency",currency:"BRL"}).format((e??0)/100),N=e=>new Date(e).toLocaleDateString("pt-BR",{day:"2-digit",month:"2-digit",year:"numeric"}),k=e=>new Date(e).toLocaleString("pt-BR",{day:"2-digit",month:"2-digit",year:"numeric",hour:"2-digit",minute:"2-digit"}),P=e=>{if(!e)return"";const t=e.replace(/\D/g,"");return t.length===8?t.replace(/^(\d{5})(\d{3})$/,"$1-$2"):e},B=e=>String(e??"").replace(/\D/g,""),R={PENDING_PAYMENT:{label:"Aguardando pagamento",className:"bg-amber-100 text-amber-700"},PAID:{label:"Pago",className:"bg-emerald-100 text-emerald-700"},CONFIRMED:{label:"Confirmado",className:"bg-sky-100 text-sky-700"},SHIPPED:{label:"Enviado",className:"bg-indigo-100 text-indigo-700"},DELIVERED:{label:"Entregue",className:"bg-emerald-100 text-emerald-700"},CANCELLED:{label:"Cancelado",className:"bg-red-100 text-red-600"},REFUNDED:{label:"Estornado",className:"bg-stone-200 text-stone-600"}},j={PIX:"PIX",CREDIT_CARD:"Cartao de credito",BOLETO:"Boleto bancario",CASH_ON_DELIVERY:"Dinheiro na entrega"},M={STANDARD:"Entrega padrao",EXPRESS:"Entrega expressa",PICKUP:"Retirar na loja"},$=()=>document.getElementById("toast-root");function O(e,t="info"){const o=$();if(!o)return;const r={success:"border-emerald-200 bg-emerald-50 text-emerald-800",error:"border-red-200 bg-red-50 text-red-700",info:"border-stone-200 bg-white text-stone-700"},a={success:"✓",error:"!",info:"i"},s=document.createElement("div");s.className=`pointer-events-auto flex items-start gap-3 rounded-xl border px-4 py-3 text-sm shadow-lg transition-all duration-300 translate-y-2 opacity-0 ${r[t]??r.info}`,s.innerHTML=`
    <span class="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white/70 text-xs font-bold">${a[t]??"i"}</span>
    <span class="flex-1">${e}</span>
  `,o.appendChild(s),requestAnimationFrame(()=>{s.classList.remove("translate-y-2","opacity-0")}),setTimeout(()=>{s.classList.add("translate-y-2","opacity-0"),setTimeout(()=>s.remove(),300)},3200)}function U(e){var o;const t=e.compareAtCents&&e.compareAtCents>e.priceCents?Math.round((e.compareAtCents-e.priceCents)/e.compareAtCents*100):0;return`
    <a href="/src/pages/produto.html?id=${e.id}" class="group card overflow-hidden transition hover:-translate-y-1 hover:shadow-lg">
      <div class="relative aspect-4/3 overflow-hidden bg-stone-100">
        <img src="${e.mainImage??""}" alt="${e.name}" loading="lazy"
             class="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
        ${t>0?`<span class="badge absolute left-3 top-3 bg-brand-600 text-white">-${t}%</span>`:""}
        ${e.stock<=0?'<span class="badge absolute right-3 top-3 bg-stone-800 text-white">Esgotado</span>':""}
      </div>
      <div class="p-4">
        <p class="text-xs font-medium uppercase tracking-wide text-brand-600">${((o=e.category)==null?void 0:o.name)??""}</p>
        <h3 class="mt-1 line-clamp-2 font-semibold text-stone-900">${e.name}</h3>
        <div class="mt-3 flex items-baseline gap-2">
          <span class="text-lg font-bold text-stone-900">${h(e.priceCents)}</span>
          ${t>0?`<span class="text-sm text-stone-400 line-through">${h(e.compareAtCents)}</span>`:""}
        </div>
      </div>
    </a>
  `}function A(e=8){return Array.from({length:e}).map(()=>`
      <div class="card overflow-hidden">
        <div class="aspect-4/3 animate-pulse bg-stone-200"></div>
        <div class="space-y-2 p-4">
          <div class="h-3 w-1/3 animate-pulse rounded bg-stone-200"></div>
          <div class="h-4 w-4/5 animate-pulse rounded bg-stone-200"></div>
          <div class="h-5 w-1/3 animate-pulse rounded bg-stone-200"></div>
        </div>
      </div>`).join("")}function _(e,t,o=""){return`
    <div class="card flex flex-col items-center gap-3 px-6 py-16 text-center">
      <div class="text-5xl">🛍️</div>
      <h3 class="text-lg font-semibold text-stone-900">${e}</h3>
      <p class="max-w-md text-sm text-stone-500">${t}</p>
      ${o}
    </div>
  `}function H(e,t){e&&(t?(e.dataset.original=e.innerHTML,e.innerHTML=`<div class="grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-4">${A(8)}</div>`):e.dataset.original&&(e.innerHTML=e.dataset.original,delete e.dataset.original))}export{j as P,M as S,S as a,b,P as c,R as d,_ as e,h as f,k as g,N as h,A as i,D as m,B as o,U as p,C as r,H as s,O as t};
