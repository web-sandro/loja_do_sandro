import{b as u,m as g,a as l,t as d,d as b,S as x,P as f,g as $,f as o,c as E}from"./ui-DjAhBTZL.js";const i=document.getElementById("order"),p=new URLSearchParams(window.location.search).get("id");u.isLoggedIn()||(window.location.href=`/src/pages/login.html?returnTo=${encodeURIComponent(window.location.pathname+window.location.search)}`);function y(t){const a=[{key:"PENDING_PAYMENT",label:"Pedido criado"},{key:"PAID",label:"Pagamento aprovado"},{key:"CONFIRMED",label:"Pedido confirmado"},{key:"SHIPPED",label:"Enviado"},{key:"DELIVERED",label:"Entregue"}],n=["PENDING_PAYMENT","PAID","CONFIRMED","SHIPPED","DELIVERED"].indexOf(t);return t==="CANCELLED"||t==="REFUNDED"?'<div class="mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700">Pedido cancelado.</div>':`
    <ol class="mt-5 grid gap-3 sm:grid-cols-5">
      ${a.map((s,m)=>{const c=m<=n;return`
          <li class="rounded-xl border p-3 ${c?"border-brand-200 bg-brand-50":"border-stone-200 bg-white"}">
            <span class="flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold ${c?"bg-brand-600 text-white":"bg-stone-200 text-stone-500"}">
              ${m+1}
            </span>
            <p class="mt-2 text-xs font-medium ${c?"text-brand-800":"text-stone-400"}">${s.label}</p>
          </li>`}).join("")}
    </ol>
  `}function P(t){const a=b[t.status]??{label:t.status,className:"bg-stone-200 text-stone-600"},e=t.paymentStatus!=="PAID"&&!["CANCELLED","REFUNDED","DELIVERED"].includes(t.status),n=["PENDING_PAYMENT","PAID","CONFIRMED"].includes(t.status);return`
    <div class="flex flex-wrap items-center justify-between gap-3">
      <div>
        <h1 class="text-2xl font-bold text-stone-900">Pedido ${t.orderNumber}</h1>
        <p class="text-sm text-stone-500">Realizado em ${$(t.createdAt)}</p>
      </div>
      <span class="badge ${a.className}">${a.label}</span>
    </div>

    ${y(t.status)}

    <div class="mt-8 grid gap-6 lg:grid-cols-[1fr_340px]">
      <div class="space-y-6">
        <section class="card p-6">
          <h2 class="text-lg font-bold text-stone-900">Itens do pedido</h2>
          <ul class="mt-4 divide-y divide-stone-100">
            ${t.items.map(s=>`
              <li class="flex items-center gap-4 py-3">
                <img src="${s.image??""}" alt="${s.name}" class="h-16 w-16 rounded-xl object-cover" />
                <div class="flex-1">
                  <p class="font-medium text-stone-900">${s.name}</p>
                  <p class="text-sm text-stone-500">${s.quantity} x ${o(s.unitPriceCents)}</p>
                </div>
                <p class="font-semibold text-stone-900">${o(s.totalCents)}</p>
              </li>`).join("")}
          </ul>

          <dl class="mt-4 space-y-2 border-t border-stone-200 pt-4 text-sm">
            <div class="flex justify-between"><dt class="text-stone-500">Subtotal</dt><dd class="font-medium">${o(t.subtotalCents)}</dd></div>
            <div class="flex justify-between"><dt class="text-stone-500">${x[t.shippingMethod]??"Frete"}</dt><dd class="font-medium">${t.shippingCents===0?"Gratis":o(t.shippingCents)}</dd></div>
            <div class="flex justify-between border-t border-stone-200 pt-2 text-base">
              <dt class="font-semibold text-stone-900">Total</dt>
              <dd class="font-bold text-stone-900">${o(t.totalCents)}</dd>
            </div>
          </dl>
        </section>

        <section class="card p-6">
          <h2 class="text-lg font-bold text-stone-900">Endereco de entrega</h2>
          <p class="mt-3 text-sm leading-relaxed text-stone-600">
            ${t.address.recipient}<br />
            ${t.address.street}, ${t.address.number}${t.address.complement?` - ${t.address.complement}`:""}<br />
            ${t.address.district} - ${t.address.city}/${t.address.state}<br />
            CEP ${E(t.address.zipCode)}
          </p>
          ${t.notes?`<p class="mt-3 rounded-lg bg-stone-50 p-3 text-sm text-stone-600"><strong>Observacoes:</strong> ${t.notes}</p>`:""}
        </section>
      </div>

      <aside class="space-y-4">
        <section class="card p-6">
          <h2 class="text-lg font-bold text-stone-900">Pagamento</h2>
          <p class="mt-3 text-sm text-stone-600">
            Forma: <strong>${f[t.paymentMethod]??t.paymentMethod}</strong><br />
            Situacao: <strong>${t.paymentStatus==="PAID"?"Pago":"Aguardando pagamento"}</strong>
          </p>

          ${e?'<button id="pay-order" class="btn-primary mt-5 w-full">Pagar agora (simulacao)</button>':""}
          ${n?'<button id="cancel-order" class="btn-danger mt-2 w-full">Cancelar pedido</button>':""}
        </section>

        <a href="/src/pages/produtos.html" class="btn-outline w-full">Continuar comprando</a>
      </aside>
    </div>
  `}async function r(){var t,a;if(!p){i.innerHTML='<p class="text-stone-500">Pedido nao encontrado.</p>';return}try{const e=await l.get(`/orders/${p}`);i.innerHTML=P(e),(t=document.getElementById("pay-order"))==null||t.addEventListener("click",async()=>{try{await l.post(`/orders/${e.id}/pay`),d("Pagamento aprovado!","success"),r()}catch(n){d(n.message,"error")}}),(a=document.getElementById("cancel-order"))==null||a.addEventListener("click",async()=>{if(confirm("Deseja cancelar este pedido?"))try{await l.post(`/orders/${e.id}/cancel`),d("Pedido cancelado.","info"),r()}catch(n){d(n.message,"error")}})}catch(e){i.innerHTML=`<p class="text-red-500">${e.message}</p>`}}g({activePath:"/src/pages/pedidos.html"});r();
