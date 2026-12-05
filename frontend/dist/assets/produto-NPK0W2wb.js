import{m as p,a as r,t as d,r as g,f as c,i as b,p as x}from"./ui-DjAhBTZL.js";const o=document.getElementById("product"),i=document.getElementById("related"),l=new URLSearchParams(window.location.search).get("id");function v(e){var s;const t=e.compareAtCents&&e.compareAtCents>e.priceCents?Math.round((e.compareAtCents-e.priceCents)/e.compareAtCents*100):0,a=e.stock<=0;return`
    <div class="grid gap-10 lg:grid-cols-2">
      <div class="overflow-hidden rounded-3xl border border-stone-200 bg-white">
        <img src="${e.mainImage??""}" alt="${e.name}" class="aspect-square w-full object-cover" />
      </div>

      <div>
        <p class="text-sm font-medium uppercase tracking-wide text-brand-600">${((s=e.category)==null?void 0:s.name)??""}</p>
        <h1 class="mt-2 text-3xl font-bold text-stone-900">${e.name}</h1>

        <div class="mt-5 flex items-baseline gap-3">
          <span class="text-3xl font-black text-stone-900">${c(e.priceCents)}</span>
          ${t>0?`<span class="text-lg text-stone-400 line-through">${c(e.compareAtCents)}</span>`:""}
          ${t>0?`<span class="badge bg-brand-100 text-brand-700">-${t}%</span>`:""}
        </div>

        <p class="mt-2 text-sm ${a?"text-red-500":"text-emerald-600"}">
          ${a?"Produto esgotado":`${e.stock} unidade(s) em estoque`}
        </p>

        <p class="mt-6 leading-relaxed text-stone-600">${e.description}</p>

        <div class="mt-8 flex flex-wrap items-center gap-3">
          <div class="flex items-center rounded-xl border border-stone-300">
            <button id="minus" class="px-4 py-2.5 text-lg text-stone-600 hover:bg-stone-100">-</button>
            <input id="quantity" type="number" value="1" min="1" max="${Math.max(e.stock,1)}"
                   class="w-14 border-0 bg-transparent text-center text-sm font-semibold focus:outline-none" />
            <button id="plus" class="px-4 py-2.5 text-lg text-stone-600 hover:bg-stone-100">+</button>
          </div>

          <button id="add-to-cart" class="btn-primary flex-1 sm:flex-none sm:px-10" ${a?"disabled":""}>
            ${a?"Indisponivel":"Adicionar ao carrinho"}
          </button>
          <button id="buy-now" class="btn-dark" ${a?"disabled":""}>Comprar agora</button>
        </div>

        <ul class="mt-8 space-y-2 border-t border-stone-200 pt-6 text-sm text-stone-600">
          <li class="flex items-center gap-2"><span>🚚</span> Frete gratis em compras acima de R$ 199</li>
          <li class="flex items-center gap-2"><span>↩️</span> Troca em ate 30 dias corridos</li>
          <li class="flex items-center gap-2"><span>🔒</span> Pagamento seguro via PIX, cartao ou boleto</li>
        </ul>
      </div>
    </div>
  `}async function h(){if(!l){o.innerHTML='<p class="text-stone-500">Produto nao encontrado.</p>';return}o.innerHTML=`<div class="grid gap-10 lg:grid-cols-2">
    <div class="aspect-square animate-pulse rounded-3xl bg-stone-200"></div>
    <div class="space-y-4">
      <div class="h-4 w-1/4 animate-pulse rounded bg-stone-200"></div>
      <div class="h-9 w-3/4 animate-pulse rounded bg-stone-200"></div>
      <div class="h-8 w-1/3 animate-pulse rounded bg-stone-200"></div>
      <div class="h-24 w-full animate-pulse rounded bg-stone-200"></div>
    </div>
  </div>`;try{const e=await r.get(`/products/${l}`);o.innerHTML=v(e),document.getElementById("breadcrumb").textContent=e.name,document.title=`${e.name} | Loja do Sandro`;const t=document.getElementById("quantity"),a=document.getElementById("plus"),s=document.getElementById("minus");a.addEventListener("click",()=>{t.value=Math.min(Number(t.value)+1,e.stock)}),s.addEventListener("click",()=>{t.value=Math.max(Number(t.value)-1,1)});const n=async()=>{const m=Number(t.value);try{await r.post("/cart/items",{productId:e.id,quantity:m}),d("Produto adicionado ao carrinho!","success"),await g()}catch(u){d(u.message,"error")}};document.getElementById("add-to-cart").addEventListener("click",n),document.getElementById("buy-now").addEventListener("click",async()=>{await n(),window.location.href="/src/pages/carrinho.html"}),y(e.categoryId,e.id)}catch(e){o.innerHTML=`<p class="text-red-500">${e.message}</p>`}}async function y(e,t){i.innerHTML=b(4);try{const{data:a}=await r.get(`/products?category=${e}&limit=4`),s=a.filter(n=>n.id!==t).slice(0,4);i.innerHTML=s.length?s.map(x).join(""):'<p class="text-sm text-stone-500">Nenhum produto relacionado.</p>'}catch{i.innerHTML=""}}p({activePath:"/src/pages/produtos.html"});h();
