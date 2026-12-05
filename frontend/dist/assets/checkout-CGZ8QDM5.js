import{o as b,t as d,m as x,c as $,a as i,b as w,P as v,S as E,f as o,r as I}from"./ui-DjAhBTZL.js";const s={addresses:[],selectedAddressId:null,newAddress:null,shippingMethod:"STANDARD",shippingOptions:[],paymentMethod:"PIX",cart:null},l=document.getElementById("address-list"),m=document.getElementById("shipping-options"),u=document.getElementById("payment-options"),C=document.getElementById("order-summary"),r=document.getElementById("new-address");function A(){if(!w.isLoggedIn()){const e=encodeURIComponent(window.location.pathname+window.location.search);return window.location.href=`/src/pages/login.html?returnTo=${e}`,!1}return!0}function L(){var a;const e=((a=s.cart)==null?void 0:a.subtotalCents)??0;if(s.shippingMethod==="PICKUP"||e>=19900)return 0;const t=s.shippingOptions.find(n=>n.method===s.shippingMethod);return(t==null?void 0:t.priceCents)??0}function p(){if(!s.addresses.length){l.innerHTML='<p class="text-sm text-stone-500">Nenhum endereco salvo. Cadastre um abaixo.</p>',r.classList.remove("hidden");return}l.innerHTML=s.addresses.map(e=>`
      <label class="flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition ${s.selectedAddressId===e.id?"border-brand-500 bg-brand-50/50":"border-stone-200 hover:border-stone-300"}">
        <input type="radio" name="address" value="${e.id}" class="mt-1 h-4 w-4 text-brand-600 focus:ring-brand-500"
               ${s.selectedAddressId===e.id?"checked":""} />
        <span class="text-sm">
          <span class="font-semibold text-stone-900">${e.recipient}</span>
          ${e.isDefault?'<span class="badge ml-2 bg-stone-900 text-white">Padrao</span>':""}
          <span class="mt-1 block text-stone-500">
            ${e.street}, ${e.number}${e.complement?` - ${e.complement}`:""} - ${e.district}<br />
            ${e.city}/${e.state} - CEP ${$(e.zipCode)}
          </span>
        </span>
      </label>`).join(""),l.querySelectorAll('input[name="address"]').forEach(e=>{e.addEventListener("change",()=>{s.selectedAddressId=e.value,s.newAddress=null,p(),c()})})}function f(){m.innerHTML=s.shippingOptions.map(e=>`
      <label class="flex cursor-pointer items-center justify-between gap-3 rounded-xl border p-4 transition ${s.shippingMethod===e.method?"border-brand-500 bg-brand-50/50":"border-stone-200 hover:border-stone-300"}">
        <span class="flex items-center gap-3">
          <input type="radio" name="shipping" value="${e.method}" class="h-4 w-4 text-brand-600 focus:ring-brand-500"
                 ${s.shippingMethod===e.method?"checked":""} />
          <span class="text-sm">
            <span class="block font-semibold text-stone-900">${e.label}</span>
            <span class="text-stone-500">${e.description}</span>
          </span>
        </span>
        <span class="text-sm font-semibold text-stone-900">${e.priceCents===0?"Gratis":o(e.priceCents)}</span>
      </label>`).join(""),m.querySelectorAll('input[name="shipping"]').forEach(e=>{e.addEventListener("change",()=>{s.shippingMethod=e.value,f(),c()})})}function y(){const e=[{method:"PIX",icon:"⚡",hint:"Aprovacao imediata"},{method:"CREDIT_CARD",icon:"💳",hint:"Em ate 12x"},{method:"BOLETO",icon:"🧾",hint:"Vence em 3 dias"},{method:"CASH_ON_DELIVERY",icon:"💵",hint:"Somente para retirada"}];u.innerHTML=e.map(t=>`
      <label class="flex cursor-pointer items-center gap-3 rounded-xl border p-4 transition ${s.paymentMethod===t.method?"border-brand-500 bg-brand-50/50":"border-stone-200 hover:border-stone-300"}">
        <input type="radio" name="payment" value="${t.method}" class="h-4 w-4 text-brand-600 focus:ring-brand-500"
               ${s.paymentMethod===t.method?"checked":""} />
        <span class="text-2xl">${t.icon}</span>
        <span class="text-sm">
          <span class="block font-semibold text-stone-900">${v[t.method]}</span>
          <span class="text-stone-500">${t.hint}</span>
        </span>
      </label>`).join(""),u.querySelectorAll('input[name="payment"]').forEach(t=>{t.addEventListener("change",()=>{s.paymentMethod=t.value,y()})})}function c(){const e=s.cart;if(!e)return;const t=L(),a=e.subtotalCents+t;C.innerHTML=`
    <h2 class="text-lg font-bold text-stone-900">Resumo</h2>

    <ul class="mt-4 max-h-64 space-y-3 overflow-y-auto pr-1">
      ${e.items.map(n=>`
        <li class="flex items-center gap-3">
          <img src="${n.image??""}" alt="${n.name}" class="h-12 w-12 rounded-lg object-cover" />
          <span class="flex-1 text-sm">
            <span class="block font-medium text-stone-900">${n.name}</span>
            <span class="text-stone-500">${n.quantity} x ${o(n.unitPriceCents)}</span>
          </span>
          <span class="text-sm font-semibold text-stone-900">${o(n.lineTotalCents)}</span>
        </li>`).join("")}
    </ul>

    <dl class="mt-5 space-y-3 border-t border-stone-200 pt-5 text-sm">
      <div class="flex justify-between"><dt class="text-stone-500">Subtotal</dt><dd class="font-medium">${o(e.subtotalCents)}</dd></div>
      <div class="flex justify-between">
        <dt class="text-stone-500">${E[s.shippingMethod]}</dt>
        <dd class="font-medium">${t===0?"Gratis":o(t)}</dd>
      </div>
      <div class="flex justify-between border-t border-stone-200 pt-3 text-base">
        <dt class="font-semibold text-stone-900">Total</dt>
        <dd class="font-bold text-stone-900">${o(a)}</dd>
      </div>
    </dl>

    <button id="place-order" class="btn-primary mt-6 w-full">Confirmar pedido</button>
    <a href="/src/pages/carrinho.html" class="btn-ghost mt-2 w-full">Voltar ao carrinho</a>
  `,document.getElementById("place-order").addEventListener("click",P)}async function B(){var t,a;const{data:e}=await i.get("/addresses");s.addresses=e,s.selectedAddressId=((t=e.find(n=>n.isDefault))==null?void 0:t.id)??((a=e[0])==null?void 0:a.id)??null,p()}async function M(){const{data:e}=await i.get("/shipping-options");s.shippingOptions=e,f()}async function P(){const e=document.getElementById("place-order");e.disabled=!0,e.textContent="Processando...";try{const t={paymentMethod:s.paymentMethod,shippingMethod:s.shippingMethod,notes:document.getElementById("notes").value.trim()||void 0};if(s.newAddress)t.address=s.newAddress;else if(s.selectedAddressId)t.addressId=s.selectedAddressId;else throw new Error("Selecione ou cadastre um endereco de entrega.");const a=await i.post("/orders",t);await I(),d("Pedido criado com sucesso!","success"),window.location.href=`/src/pages/pedido.html?id=${a.id}`}catch(t){d(t.message,"error"),e.disabled=!1,e.textContent="Confirmar pedido"}}var h;(h=document.getElementById("zipCode"))==null||h.addEventListener("blur",async e=>{const t=b(e.target.value);if(t.length===8)try{const n=await(await fetch(`https://viacep.com.br/ws/${t}/json/`)).json();if(n.erro)return;n.localidade&&(document.getElementById("city").value=n.localidade),n.uf&&(document.getElementById("state").value=n.uf),n.bairro&&(document.getElementById("district").value=n.bairro),n.logradouro&&(document.getElementById("street").value=n.logradouro)}catch{}});var g;(g=document.getElementById("toggle-new-address"))==null||g.addEventListener("click",()=>{r.classList.toggle("hidden"),s.selectedAddressId=null,p()});r==null||r.addEventListener("submit",e=>{var a;e.preventDefault();const t=Object.fromEntries(new FormData(r).entries());s.newAddress={recipient:t.recipient.trim(),street:t.street.trim(),number:t.number.trim(),complement:((a=t.complement)==null?void 0:a.trim())||"",district:t.district.trim(),city:t.city.trim(),state:t.state.trim().toUpperCase(),zipCode:b(t.zipCode).replace(/^(\d{5})(\d{3})$/,"$1-$2")},d("Endereco sera usado neste pedido.","success"),c()});async function S(){if(A())try{const[e]=await Promise.all([i.get("/cart")]);if(!e.items.length){d("Seu carrinho esta vazio.","info"),window.location.href="/src/pages/carrinho.html";return}s.cart=e,await Promise.all([B(),M()]),y(),c()}catch(e){d(e.message,"error")}}x();S();
