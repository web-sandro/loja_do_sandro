import{b as m,m as p,a as g,e as u,t as f,d as h,P as b,h as v,f as $}from"./ui-DjAhBTZL.js";const c=document.getElementById("orders"),i=document.getElementById("pagination"),l=document.getElementById("status-filter");m.isLoggedIn()||(window.location.href="/src/pages/login.html?returnTo=%2Fsrc%2Fpages%2Fpedidos.html");function x(t){const a=h[t.status]??{label:t.status,className:"bg-stone-200 text-stone-600"},s=t.items.slice(0,3);return`
    <a href="/src/pages/pedido.html?id=${t.id}" class="card block p-5 transition hover:border-brand-300 hover:shadow-md">
      <div class="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p class="font-semibold text-stone-900">Pedido ${t.orderNumber}</p>
          <p class="text-xs text-stone-500">${v(t.createdAt)} • ${b[t.paymentMethod]??t.paymentMethod}</p>
        </div>
        <div class="flex items-center gap-3">
          <span class="badge ${a.className}">${a.label}</span>
          <span class="font-bold text-stone-900">${$(t.totalCents)}</span>
        </div>
      </div>

      <div class="mt-4 flex items-center gap-2">
        ${s.map(e=>`<img src="${e.image??""}" alt="${e.name}" class="h-12 w-12 rounded-lg object-cover" />`).join("")}
        <span class="text-sm text-stone-500">
          ${t.items.length} item(ns) • ${t.address.city}/${t.address.state}
        </span>
      </div>
    </a>
  `}async function r(t=1){c.innerHTML='<p class="text-sm text-stone-500">Carregando...</p>';try{const a=l.value,s=new URLSearchParams({page:String(t),limit:"10"});a&&s.set("status",a);const e=await g.get(`/orders?${s}`),{data:n,pagination:o}=e;c.innerHTML=n.length?n.map(x).join(""):u("Voce ainda nao tem pedidos","Quando voce finalizar uma compra, ela aparecera aqui.",'<a href="/src/pages/produtos.html" class="btn-primary mt-2">Comecar a comprar</a>'),y(o)}catch(a){f(a.message,"error")}}function y(t){if(t.totalPages<=1){i.innerHTML="";return}const a=(e,n,o=!1,d=!1)=>`
    <button data-page="${n}" ${o?"disabled":""}
      class="btn-outline !px-3 !py-2 ${d?"!border-brand-600 !bg-brand-600 !text-white":""}">${e}</button>`;let s=a("←",t.page-1,!t.hasPrev);for(let e=1;e<=t.totalPages;e+=1)s+=a(e,e,!1,e===t.page);s+=a("→",t.page+1,!t.hasNext),i.innerHTML=s,i.querySelectorAll("button[data-page]").forEach(e=>{e.addEventListener("click",()=>r(Number(e.dataset.page)))})}l.addEventListener("change",()=>r(1));p({activePath:"/src/pages/pedidos.html"});r(1);
