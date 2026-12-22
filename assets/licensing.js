window.__sgnalModules=window.__sgnalModules||Object.create(null);
window.__sgnalModules['licensing']=(function(){"use strict";
const {L:LICENSING_DATA,B:BRAND}=window.__sgnalModules['chrome'];
const {b:bootSubpage}=window.__sgnalModules['pageBoot'];
bootSubpage('licensing', () => {
  const scopesEl = document.getElementById('licensingScopes');
  const workflowEl = document.getElementById('licensingWorkflow');
  const formEl = document.getElementById('licensingInquiryForm');
  const submitBtn = document.getElementById('inquirySubmitBtn');
  const statusEl = document.getElementById('inquiryFeedback');

  if (scopesEl) {
    scopesEl.innerHTML = LICENSING_DATA.pillars
      .map(
        (p) => `
          <article class="scope-card js-reveal-up">
            <div class="font-mono" style="color:var(--signal-blue);">${p.code}</div>
            <h2 class="font-display" style="font-size:clamp(1.35rem,2.4vw,1.9rem);">${p.titleEn}</h2>
            <div style="font-family:var(--font-serif);font-size:1.15rem;color:var(--ink-charcoal);">${p.titleZh}</div>
            <p style="font-size:0.92rem;color:var(--ink-charcoal);">${p.desc}</p>
            <ul class="scope-deliverables">
              ${p.deliverables.map((d) => `<li>→ ${d}</li>`).join('')}
            </ul>
          </article>
        `
      )
      .join('');
  }

  if (workflowEl) {
    workflowEl.innerHTML = LICENSING_DATA.workflow
      .map(
        (w) => `
          <div class="workflow-step js-reveal-up">
            <div class="workflow-num">${w.step}</div>
            <div class="font-display" style="font-size:1.05rem;">${w.title}</div>
            <div style="font-size:0.86rem;color:var(--signal-blue);font-weight:700;">${w.zh}</div>
            <p style="font-size:0.86rem;color:var(--cool-white-muted);">${w.desc}</p>
          </div>
        `
      )
      .join('');
  }

  formEl?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const formData = new FormData(formEl);
    const name = String(formData.get('name') || '').trim();
    const company = String(formData.get('company') || '').trim();
    const email = String(formData.get('email') || '').trim();
    const type = String(formData.get('type') || '').trim();
    const brief = String(formData.get('brief') || '').trim();

    const errors = [];
    if (!name) errors.push('請填寫聯絡人姓名');
    if (!company) errors.push('請填寫企業或組織名稱');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.push('請輸入有效的電子郵件格式');
    if (brief.length < 10) errors.push('合作內容簡述請至少輸入 10 個字元');

    const errorEl = document.getElementById('inquiryErrors');
    if (errors.length > 0) {
      if (errorEl) errorEl.textContent = `VALIDATION ERROR // ${errors.join(' · ')}`;
      if (statusEl) statusEl.hidden = true;
      return;
    }

    if (errorEl) errorEl.textContent = '';
    if (statusEl) {
      statusEl.hidden = false;
      statusEl.textContent = 'DEMO COMPLETE // 模擬提交成功。資料未傳送、未儲存，也不會寄出郵件。';
    }
    formEl.reset();
  });
});

return {};
})();
