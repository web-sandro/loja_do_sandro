import{m as o,a as n,s,p as r,t as c}from"./ui-DjAhBTZL.js";const i={Camisetas:"👕",Moletons:"🧥",Bonecas:"🧸",Acessorios:"🧢"};async function d(){const e=document.getElementById("categories");try{const{data:t}=await n.get("/categories");e.innerHTML=t.map(a=>`
        <a href="/src/pages/produtos.html?category=${a.slug}"
           class="group card flex flex-col items-center gap-2 p-6 text-center transition hover:-translate-y-1 hover:border-brand-300 hover:shadow-lg">
          <span class="text-4xl transition group-hover:scale-110">${i[a.name]??"🛍️"}</span>
          <span class="font-semibold text-stone-900">${a.name}</span>
          <span class="text-xs text-stone-400">${a.productCount} produtos</span>
        </a>`).join("")}catch(t){e.innerHTML=`<p class="text-sm text-red-500">${t.message}</p>`}}async function l(){const e=document.getElementById("featured");s(e,!0);try{const{data:t}=await n.get("/products/featured?limit=8");e.innerHTML=t.map(r).join("")}catch(t){e.innerHTML=`<p class="text-sm text-red-500">${t.message}</p>`,c(t.message,"error")}finally{s(e,!1)}}o({activePath:"/index.html"});d();l();
