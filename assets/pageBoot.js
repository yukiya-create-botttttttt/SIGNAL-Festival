window.__sgnalModules=window.__sgnalModules||Object.create(null);
window.__sgnalModules['pageBoot']=(function(){"use strict";
const {b:g,A:m,c:d,E:l}=window.__sgnalModules['chrome'];
const {g:u}=window.__sgnalModules['motion'];
function b(i,s){const n=()=>{const t=new g;t.init();const e=new m,r=new d({currentPageId:i,smoothScroll:t});r.init(),new l().init(),s({chrome:r,smoothScroll:t,orchestrator:e,gsap:u}),e.init((a,c,p)=>{p||(a.fromTo(".js-page-hero-reveal",{y:24,opacity:0},{y:0,opacity:1,duration:.85,stagger:.08,ease:"expo.out"}),a.utils.toArray(".js-reveal-up").forEach(o=>{a.fromTo(o,{y:28,opacity:0},{y:0,opacity:1,duration:.8,ease:"expo.out",scrollTrigger:{trigger:o,start:"top 86%",toggleActions:"play none none reverse"}})})),c.create({trigger:document.body,start:"top top",end:"bottom bottom",onUpdate:o=>r.updateProgress(o.progress)})}),e.refresh()};document.readyState==="loading"?document.addEventListener("DOMContentLoaded",n):n()}
return {b:b};
})();
