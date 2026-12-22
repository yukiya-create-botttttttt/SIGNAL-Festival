window.__sgnalModules=window.__sgnalModules||Object.create(null);
window.__sgnalModules['company']=(function(){"use strict";
const {C:i,B:a}=window.__sgnalModules['chrome'];
const {b:s}=window.__sgnalModules['pageBoot'];
s("company",()=>{const o=document.getElementById("companyVisionGrid"),n=document.getElementById("companyTimeline"),l=document.getElementById("companyCultureGrid"),t=document.getElementById("companyCopyEmailBtn");o&&(o.innerHTML=i.visionMission.map(e=>`
          <article class="scope-card js-reveal-up">
            <div class="font-mono" style="color:var(--signal-blue);">${e.label}</div>
            <h2 class="font-display" style="font-size:clamp(1.35rem,2.4vw,1.9rem);">${e.title}</h2>
            <p style="font-size:0.95rem;color:var(--ink-charcoal);line-height:1.8;">${e.text}</p>
          </article>
        `).join("")),n&&(n.innerHTML=i.history.map(e=>`
          <div class="timeline-row js-reveal-up">
            <div class="timeline-year">${e.year}</div>
            <div class="font-mono" style="color:var(--midnight-blue);font-weight:700;">${e.event}</div>
            <p style="font-size:0.94rem;color:var(--ink-charcoal);">${e.desc}</p>
          </div>
        `).join("")),l&&(l.innerHTML=i.cultureSustainability.map(e=>`
          <article class="scope-card js-reveal-up">
            <div class="font-mono" style="color:var(--signal-blue);">${e.code}</div>
            <h3 class="font-display" style="font-size:1.45rem;">${e.titleEn}</h3>
            <div style="font-family:var(--font-serif);font-size:1.15rem;color:var(--ink-charcoal);">${e.titleZh}</div>
            <p style="font-size:0.92rem;color:var(--ink-charcoal);line-height:1.78;">${e.text}</p>
          </article>
        `).join("")),t==null||t.addEventListener("click",async()=>{const e=document.getElementById("companyCopyStatus");try{await navigator.clipboard.writeText(a.email),e&&(e.textContent="[COPIED ✓]")}catch{e&&(e.textContent="[READY]")}setTimeout(()=>{e&&(e.textContent="[COPY]")},2200)})});

return {};
})();
