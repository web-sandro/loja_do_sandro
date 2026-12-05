import{m as v,a as r,e as y,t as o,f as s,r as i}from"./ui-DjAhBTZL.js";const d=document.getElementById("cart-items"),f=document.getElementById("cart-summary"),c=document.getElementById("cart-content");function h(t){return`
    <div class="card flex gap-4 p-4" data-product-id="${t.productId}">
      <a href="/src/pages/produto.html?id=${t.productId}" class="h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-stone-100">
        <img src="${t.image??""}" alt="${t.name}" class="h-full w-full object-cover" />
      </a>

      <div class="flex flex-1 flex-col justify-between">
        <div class="flex items-start justify-between gap-4">
          <div>
            <p class="text-xs uppercase tracking-wide text-stone-400">${t.category??""}</p>
            <a href="/src/pages/produto.html?id=${t.productId}" class="font-semibold text-stone-900 hover:text-brand-600">${t.name}</a>
            <p class="mt-1 text-sm text-stone-500">${s(t.unitPriceCents)} cada</p>
          </div>
          <p class="font-bold text-stone-900">${s(t.lineTotalCents)}</p>
        </div>

        <div class="mt-3 flex items-center justify-between">
          <div class="flex items-center rounded-lg border border-stone-300">
            <button class="qty-decrease px-3 py-1.5 text-stone-600 hover:bg-stone-100">-</button>
            <span class="qty-value w-10 text-center text-sm font-semibold">${t.quantity}</span>
            <button class="qty-increase px-3 py-1.5 text-stone-600 hover:bg-stone-100">+</button>
          </div>
          <button class="remove-item text-sm font-medium text-red-500 hover:text-red-700">Remover</button>
        </div>
      </div>
    </div>
  `}function g(t){const e=t.subtotalCents>=19900;return`
    <h2 class="text-lg font-bold text-stone-900">Resumo do pedido</h2>

    <dl class="mt-5 space-y-3 text-sm">
      <div class="flex justify-between"><dt class="text-stone-500">Subtotal</dt><dd class="font-medium text-stone-900">${s(t.subtotalCents)}</dd></div>
      <div class="flex justify-between"><dt class="text-stone-500">Frete estimado</dt><dd class="font-medium text-stone-900">${t.shippingCents===0?"Gratis":s(t.shippingCents)}</dd></div>
      <div class="flex justify-between border-t border-stone-200 pt-3 text-base">
        <dt class="font-semibold text-stone-900">Total</dt>
        <dd class="font-bold text-stone-900">${s(t.totalCents)}</dd>
      </div>
    </dl>

    ${e?"":`<p class="mt-4 rounded-lg bg-amber-50 px-3 py-2 text-xs text-amber-700">
        Faltam ${s(19900-t.subtotalCents)} para o frete gratis.</p>`}

    <a href="/src/pages/checkout.html" class="btn-primary mt-6 w-full">Finalizar compra</a>
    <a href="/src/pages/produtos.html" class="btn-ghost mt-2 w-full">Continuar comprando</a>
    <button id="clear-cart" class="btn-ghost mt-1 w-full text-sm text-red-500">Esvaziar carrinho</button>
  `}async function n(){try{const t=await r.get("/cart");if(!t.items.length){c.classList.remove("lg:grid-cols-[1fr_360px]"),c.innerHTML="",d.innerHTML=y("Seu carrinho esta vazio","Que tal comecar por uma camiseta ou uma boneca artesanal?",'<a href="/src/pages/produtos.html" class="btn-primary mt-2">Ver produtos</a>'),f.remove();return}c.classList.add("lg:grid-cols-[1fr_360px]"),d.innerHTML=t.items.map(h).join(""),f.innerHTML=g(t),w()}catch(t){o(t.message,"error")}}function w(){var t;d.querySelectorAll("[data-product-id]").forEach(e=>{var m,u,p;const a=e.dataset.productId,b=e.querySelector(".qty-value"),l=Number(b.textContent);(m=e.querySelector(".qty-increase"))==null||m.addEventListener("click",()=>x(a,l+1)),(u=e.querySelector(".qty-decrease"))==null||u.addEventListener("click",()=>x(a,l-1)),(p=e.querySelector(".remove-item"))==null||p.addEventListener("click",()=>$(a))}),(t=document.getElementById("clear-cart"))==null||t.addEventListener("click",async()=>{confirm("Remover todos os itens do carrinho?")&&(await r.del("/cart"),o("Carrinho esvaziado.","info"),await n(),await i())})}async function x(t,e){try{e<=0?await r.del(`/cart/items/${t}`):await r.patch(`/cart/items/${t}`,{quantity:e}),await n(),await i()}catch(a){o(a.message,"error")}}async function $(t){try{await r.del(`/cart/items/${t}`),o("Item removido.","info"),await n(),await i()}catch(e){o(e.message,"error")}}v({activePath:"/src/pages/carrinho.html"});n();
