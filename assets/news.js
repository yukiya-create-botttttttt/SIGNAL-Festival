window.__sgnalModules=window.__sgnalModules||Object.create(null);
window.__sgnalModules['news']=(function(){"use strict";
const {N:g}=window.__sgnalModules['chrome'];
const {b:A}=window.__sgnalModules['pageBoot'];
A("news",({smoothScroll:d,gsap:w})=>{const $=["ALL","LINEUP","FESTIVAL","ART COLLAB","MERCH","FEATURE"];let r="ALL",E="",s=null;const c=document.getElementById("newsFilterBar"),p=document.getElementById("newsSearchInput"),l=document.getElementById("newsEditorialGrid"),f=document.getElementById("newsCountLabel"),i=document.getElementById("exhibitModal"),m=document.getElementById("modalPanel"),u=document.getElementById("modalBackdrop"),L=()=>{c&&(c.innerHTML=$.map(e=>`
          <button type="button" class="filter-pill ${e===r?"is-active":""}" data-cat="${e}" data-cursor="FILTER">
            ${e}
          </button>
        `).join(""),c.querySelectorAll("[data-cat]").forEach(e=>{e.addEventListener("click",()=>{r=e.getAttribute("data-cat"),L(),y()})}))},C=(e,o)=>{var t,a;!i||!m||(s=o||document.activeElement,m.innerHTML=`
      <div class="modal-media-col">
        <div class="modal-artwork-frame"><img src="${e.image}" alt="${e.titleEn}" /></div>
        <div class="font-mono" style="color:var(--cool-white-muted);margin-top:0.85rem;display:flex;justify-content:space-between;">
          <span>${e.code}</span>
          <span>${e.date}</span>
        </div>
      </div>
      <div class="modal-info-col">
        <div>
          <div class="modal-topbar">
            <span class="signal-stamp">${e.category} // ${e.categoryZh}</span>
            <button type="button" class="modal-close-btn" id="newsModalClose" data-cursor="CLOSE">CLOSE [ESC]</button>
          </div>
          <h2 class="modal-title-en" id="modalTitle">${e.titleEn}</h2>
          <div class="modal-title-zh">${e.titleZh}</div>
          <div style="margin-top:1.1rem;display:flex;flex-direction:column;gap:0.85rem;color:var(--ink-charcoal);line-height:1.8;">
            ${e.body.map(n=>`<p>${n}</p>`).join("")}
          </div>
          <div style="margin-top:1rem;display:flex;flex-wrap:wrap;gap:0.45rem;">
            ${e.tags.map(n=>`<span class="archive-tag"># ${n}</span>`).join("")}
          </div>
        </div>
        <div class="modal-nav-actions">
          <span class="font-mono" style="color:var(--ink-gray);">S/GNAL JOURNAL // CONCEPT DISPATCH</span>
        </div>
      </div>
    `,i.hidden=!1,document.body.classList.add("modal-open"),d==null||d.stop(),w.fromTo(m,{opacity:0,y:20},{opacity:1,y:0,duration:.36,ease:"expo.out"}),(t=document.getElementById("newsModalClose"))==null||t.addEventListener("click",v),(a=document.getElementById("newsModalClose"))==null||a.focus())},v=()=>{var e;!i||i.hidden||(i.hidden=!0,document.body.classList.remove("modal-open"),d==null||d.start(),(e=s==null?void 0:s.focus)==null||e.call(s))};u==null||u.addEventListener("click",v),window.addEventListener("keydown",e=>{e.key==="Escape"&&v()});const y=()=>{if(!l)return;const e=E.trim().toLowerCase(),o=g.filter(t=>{const a=r==="ALL"||t.category===r,n=!e||t.titleEn.toLowerCase().includes(e)||t.titleZh.toLowerCase().includes(e)||t.summary.toLowerCase().includes(e)||t.tags.some(b=>b.toLowerCase().includes(e));return a&&n});if(f&&(f.textContent=`SHOWING ${o.length} OF ${g.length} DISPATCHES`),o.length===0){l.innerHTML=`
        <div style="grid-column:1 / -1;padding:3rem;border:1.5px dashed var(--midnight-blue);text-align:center;">
          <p class="font-mono">NO MATCHING DISPATCHES // 查無符合條件的訊號消息</p>
        </div>
      `;return}l.innerHTML=o.map((t,a)=>`
          <article class="news-card ${a===0?"news-card--lead":a===1||a===2?"news-card--wide":""}">
            <div class="news-card-media">
              <img src="${t.image}" alt="${t.titleEn}" loading="lazy" />
            </div>
            <div class="news-card-body">
              <div>
                <div class="news-card-meta">
                  <span>${t.code} // ${t.category} (${t.categoryZh})</span>
                  <span>${t.date}</span>
                </div>
                <h2 class="news-card-title" style="margin-top:0.5rem;">${t.titleEn}</h2>
                <div style="font-family:var(--font-serif);font-size:1.08rem;margin-top:0.35rem;color:var(--ink-charcoal);">
                  ${t.titleZh}
                </div>
                <p style="font-size:0.9rem;color:var(--ink-gray);margin-top:0.65rem;">${t.summary}</p>
              </div>
              <div style="display:flex;justify-content:space-between;align-items:center;padding-top:0.75rem;border-top:1px solid var(--ink-hairline);">
                <span class="font-mono" style="font-size:0.64rem;color:var(--ink-gray);">${t.tags.slice(0,2).join(" · ")}</span>
                <button type="button" class="sgnal-btn" data-read-id="${t.id}" data-cursor="READ">
                  READ DISPATCH [+]
                </button>
              </div>
            </div>
          </article>
        `).join(""),l.querySelectorAll("[data-read-id]").forEach(t=>{t.addEventListener("click",()=>{const a=g.find(n=>n.id===t.getAttribute("data-read-id"));a&&C(a,t)})})};p==null||p.addEventListener("input",e=>{E=e.target.value,y()}),L(),y()});

return {};
})();
