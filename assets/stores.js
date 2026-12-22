window.__sgnalModules=window.__sgnalModules||Object.create(null);
window.__sgnalModules['stores']=(function(){"use strict";
const {f:a}=window.__sgnalModules['chrome'];
const {b:y}=window.__sgnalModules['pageBoot'];
y("stores",()=>{let r=a[0].id;const i=document.getElementById("storesMapPanel"),n=document.getElementById("storesTabs"),d=document.getElementById("storeDetailPanel"),c=()=>{if(!i)return;const t=a.find(e=>e.id===r)||a[0],s=a.map(e=>{const o=e.id===r;return`
        <g class="map-hub-dot" data-select-store="${e.id}">
          <circle cx="${e.mapPos.x*8}" cy="${e.mapPos.y*4}" r="${o?18:11}" fill="none" stroke="#1647FF" stroke-width="1.5" stroke-dasharray="3 3" />
          <circle cx="${e.mapPos.x*8}" cy="${e.mapPos.y*4}" r="${o?7:5}" fill="${o?"#1647FF":"#E9EBF0"}" stroke="#080E26" stroke-width="2" />
          <text x="${e.mapPos.x*8+14}" y="${e.mapPos.y*4+4}" fill="${o?"#E9EBF0":"#BFC5D1"}" font-family="JetBrains Mono, monospace" font-size="11">${e.city}</text>
        </g>
      `}).join("");i.innerHTML=`
      <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:0.75rem;margin-bottom:0.85rem;">
        <span class="font-mono" style="color:var(--signal-blue);">GLOBAL SIGNAL COORDINATE MATRIX // CONCEPT HUBS</span>
        <span class="font-mono" style="color:var(--metallic-silver);">ACTIVE: ${t.name} (${t.coords})</span>
      </div>
      <svg class="stores-map-svg" viewBox="0 0 800 320" fill="none" aria-label="Concept Global Hubs Coordinate Map">
        <defs>
          <pattern id="coordGrid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" stroke="rgba(22,71,255,0.22)" stroke-width="1"/>
          </pattern>
        </defs>
        <rect width="800" height="320" fill="url(#coordGrid)" stroke="rgba(191,197,209,0.3)" />
        <!-- Abstract Continental Silhouettes -->
        <path d="M60 80 L210 65 L245 140 L195 250 L140 265 L120 175 Z" fill="rgba(191,197,209,0.08)" stroke="rgba(191,197,209,0.22)" />
        <path d="M340 55 L460 50 L485 110 L430 140 L355 125 Z" fill="rgba(191,197,209,0.12)" stroke="rgba(191,197,209,0.25)" />
        <path d="M360 145 L465 150 L450 250 L395 265 L350 210 Z" fill="rgba(191,197,209,0.08)" stroke="rgba(191,197,209,0.2)" />
        <path d="M490 65 L720 60 L740 165 L650 215 L540 185 L495 130 Z" fill="rgba(191,197,209,0.12)" stroke="rgba(191,197,209,0.25)" />
        <path d="M645 225 L735 230 L725 280 L650 275 Z" fill="rgba(191,197,209,0.08)" stroke="rgba(191,197,209,0.2)" />
        <!-- Signal Transmission Lines -->
        <line x1="624" y1="184" x2="680" y2="152" stroke="#1647FF" stroke-width="1.2" stroke-dasharray="4 4" />
        <line x1="624" y1="184" x2="648" y2="144" stroke="#1647FF" stroke-width="1.2" stroke-dasharray="4 4" />
        <line x1="624" y1="184" x2="392" y2="104" stroke="#1647FF" stroke-width="1.2" stroke-dasharray="4 4" />
        ${s}
      </svg>
    `,i.querySelectorAll("[data-select-store]").forEach(e=>{e.addEventListener("click",()=>{r=e.getAttribute("data-select-store"),l()})})},p=()=>{n&&(n.innerHTML=a.map(t=>`
        <button type="button" class="store-tab-btn ${t.id===r?"is-active":""}" data-tab-store="${t.id}" data-cursor="SELECT">
          <div class="font-mono" style="font-size:0.64rem;opacity:0.8;">${t.code}</div>
          <div class="font-display" style="font-size:1.25rem;margin-top:0.2rem;">${t.city}</div>
          <div style="font-size:0.82rem;">${t.name}</div>
        </button>
      `).join(""),n.querySelectorAll("[data-tab-store]").forEach(t=>{t.addEventListener("click",()=>{r=t.getAttribute("data-tab-store"),l()})}))},m=()=>{if(!d)return;const t=a.find(s=>s.id===r)||a[0];d.innerHTML=`
      <div class="store-detail-media">
        <img src="${t.image}" alt="${t.name} — Concept Space" />
      </div>
      <div style="display:flex;flex-direction:column;justify-content:space-between;gap:1rem;">
        <div>
          <span class="signal-stamp">${t.status}</span>
          <h2 class="font-display" style="font-size:clamp(1.6rem,3vw,2.4rem);margin-top:0.75rem;">${t.name}</h2>
          <div class="font-mono" style="color:var(--signal-blue);margin-top:0.35rem;">${t.city} (${t.cityZh}) // ${t.coords}</div>
          <p style="margin-top:0.9rem;color:var(--ink-charcoal);line-height:1.75;">${t.program}</p>

          <ul class="modal-specs-list" style="margin-top:1.1rem;">
            <li><span>HOURS</span><span>${t.hours}</span></li>
            ${t.features.map((s,e)=>`<li><span>FACILITY 0${e+1}</span><span>${s}</span></li>`).join("")}
          </ul>
        </div>

        <div style="padding:0.75rem;border-left:3px solid var(--signal-blue);background:var(--cool-white);font-size:0.84rem;color:var(--ink-gray);">
          ${t.addressNote}
        </div>
      </div>
    `},l=()=>{c(),p(),m()};l()});

return {};
})();
