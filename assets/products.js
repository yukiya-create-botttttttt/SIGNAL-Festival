window.__sgnalModules=window.__sgnalModules||Object.create(null);
window.__sgnalModules['products']=(function(){"use strict";
const {P:y,s:I}=window.__sgnalModules['chrome'];
const {b:h}=window.__sgnalModules['pageBoot'];
h("products",({chrome:g,smoothScroll:d,gsap:k})=>{const C=["ALL","APPAREL","MUSIC","BAGS","PRINT","HEADWEAR","OBJECTS"];let o="ALL",s=null;const v=document.getElementById("productsFilterBar"),r=document.getElementById("productsGrid"),l=document.getElementById("exhibitModal"),c=document.getElementById("modalPanel"),p=document.getElementById("modalBackdrop"),E=()=>{v&&(v.innerHTML=C.map(t=>`
          <button type="button" class="filter-pill ${t===o?"is-active":""}" data-cat="${t}" data-cursor="FILTER">
            ${t}
          </button>
        `).join(""),v.querySelectorAll("[data-cat]").forEach(t=>{t.addEventListener("click",()=>{o=t.getAttribute("data-cat"),E(),b()})}))},T=(t,a)=>{if(!l||!c)return;s=a||document.activeElement;let e=t.variants[0],n=1;const u=()=>{var f,$,L,A;c.innerHTML=`
        <div class="modal-media-col">
          <div class="modal-artwork-frame"><img src="${t.image}" alt="${t.nameEn}" /></div>
          <div class="font-mono" style="color:var(--cool-white-muted);margin-top:0.85rem;display:flex;justify-content:space-between;">
            <span>${t.sku}</span>
            <span>${t.edition}</span>
          </div>
        </div>
        <div class="modal-info-col">
          <div>
            <div class="modal-topbar">
              <span class="signal-stamp">${t.category} // ${t.categoryZh}</span>
              <button type="button" class="modal-close-btn" id="prodModalClose" data-cursor="CLOSE">CLOSE [ESC]</button>
            </div>
            <h2 class="modal-title-en" id="modalTitle">${t.nameEn}</h2>
            <div class="modal-title-zh">${t.nameZh}</div>
            <div class="font-display" style="font-size:1.75rem;color:var(--signal-blue);margin-top:0.75rem;">
              NT$ ${t.price.toLocaleString()}
            </div>
            <p style="margin-top:0.85rem;line-height:1.7;color:var(--ink-charcoal);">${t.description}</p>

            <div style="margin-top:1.1rem;">
              <div class="font-mono" style="font-size:0.66rem;color:var(--ink-gray);">SELECT VARIANT / SIZE</div>
              <div class="variant-pills">
                ${t.variants.map(i=>`
                      <button type="button" class="variant-pill ${i===e?"is-active":""}" data-var="${i}">
                        ${i}
                      </button>
                    `).join("")}
              </div>
            </div>

            <div style="margin-top:1.1rem;display:flex;align-items:center;gap:1rem;">
              <div class="cart-qty-box">
                <button type="button" class="cart-qty-btn" id="modalQtyDec">-</button>
                <span class="cart-qty-val">${n}</span>
                <button type="button" class="cart-qty-btn" id="modalQtyInc">+</button>
              </div>
              <button type="button" class="sgnal-btn sgnal-btn--primary" id="modalAddCartBtn" data-cursor="ADD">
                ADD TO BAG — NT$ ${(t.price*n).toLocaleString()}
              </button>
            </div>

            <ul class="modal-specs-list">
              ${t.specs.map((i,B)=>`<li><span>SPEC 0${B+1}</span><span>${i}</span></li>`).join("")}
            </ul>
          </div>

          <div class="modal-nav-actions">
            <span class="font-mono" style="color:var(--ink-gray);">CONCEPT MERCHANDISE // DEMO CART ONLY</span>
          </div>
        </div>
      `,c.querySelectorAll("[data-var]").forEach(i=>{i.addEventListener("click",()=>{e=i.getAttribute("data-var"),u()})}),(f=document.getElementById("modalQtyDec"))==null||f.addEventListener("click",()=>{n=Math.max(1,n-1),u()}),($=document.getElementById("modalQtyInc"))==null||$.addEventListener("click",()=>{n+=1,u()}),(L=document.getElementById("modalAddCartBtn"))==null||L.addEventListener("click",()=>{I.addItem(t.id,e,n),m(),g.openCart()}),(A=document.getElementById("prodModalClose"))==null||A.addEventListener("click",m)};u(),l.hidden=!1,document.body.classList.add("modal-open"),d==null||d.stop(),k.fromTo(c,{opacity:0,y:20},{opacity:1,y:0,duration:.36,ease:"expo.out"})},m=()=>{var t;!l||l.hidden||(l.hidden=!0,document.body.classList.remove("modal-open"),d==null||d.start(),(t=s==null?void 0:s.focus)==null||t.call(s))};p==null||p.addEventListener("click",m),window.addEventListener("keydown",t=>{t.key==="Escape"&&m()});const b=()=>{if(!r)return;const t=y.filter(a=>o==="ALL"||a.category===o);r.innerHTML=t.map((a,e)=>`
          <article class="product-card ${e<2&&o==="ALL"?"product-card--hero":""}">
            <div class="product-media">
              <img src="${a.image}" alt="${a.nameEn}" loading="lazy" />
              <span class="product-badge">${a.badge} // ${a.edition}</span>
            </div>
            <div class="product-body">
              <div>
                <div class="font-mono" style="font-size:0.64rem;color:var(--ink-gray);">${a.sku} · ${a.categoryZh}</div>
                <h2 class="font-display" style="font-size:1.18rem;margin-top:0.25rem;">${a.nameEn}</h2>
                <div style="font-size:0.86rem;color:var(--ink-charcoal);margin-top:0.2rem;">${a.nameZh}</div>
              </div>

              <div>
                <div class="product-price-row">
                  <span class="font-mono" style="font-size:0.64rem;color:var(--ink-gray);">${a.variants.join(" / ")}</span>
                  <span class="product-price">NT$ ${a.price.toLocaleString()}</span>
                </div>
                <div class="product-actions" style="margin-top:0.75rem;">
                  <button type="button" class="sgnal-btn" data-prod-detail="${a.id}" data-cursor="VIEW">DETAILS</button>
                  <button type="button" class="sgnal-btn sgnal-btn--primary" data-prod-add="${a.id}" data-cursor="ADD">+ BAG</button>
                </div>
              </div>
            </div>
          </article>
        `).join(""),r.querySelectorAll("[data-prod-detail]").forEach(a=>{a.addEventListener("click",()=>{const e=y.find(n=>n.id===a.getAttribute("data-prod-detail"));e&&T(e,a)})}),r.querySelectorAll("[data-prod-add]").forEach(a=>{a.addEventListener("click",()=>{const e=y.find(n=>n.id===a.getAttribute("data-prod-add"));e&&(I.addItem(e.id,e.variants[0],1),g.openCart())})})};E(),b()});

return {};
})();
