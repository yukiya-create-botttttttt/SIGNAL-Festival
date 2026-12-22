window.__sgnalModules=window.__sgnalModules||Object.create(null);
window.__sgnalModules['main']=(function(){"use strict";
const {S:ae,a:A,b:ne,A:oe,c:re,E:le,d:z,e:Q,H:ee,B:P,M:Y,N:ce,P:de}=window.__sgnalModules['chrome'];
const {g:G}=window.__sgnalModules['motion'];
const {C:he,W:pe,S:me,F:ue,P:ve,A:ge,a:fe,D:ye,G:X,b:R,E:O,L:B,c:F,T:Ee,d:be,e:H,M:k,f:U,g:W,h:we,i:Ie,j:_,I:Se,k:xe,l:Ae,B:Te,m:Le,n:K,o:Ce,p:Me}=window.__sgnalModules['three'];
class $e{constructor({onComplete:e}){this.el=document.getElementById("preloader"),this.percentEl=document.getElementById("preloaderPercent"),this.barEl=document.getElementById("preloaderBar"),this.onComplete=e,this.reducedMotion=window.matchMedia("(prefers-reduced-motion: reduce)").matches}async waitForCriticalReady(){const e=document.fonts?document.fonts.ready.catch(()=>{}):Promise.resolve(),i=document.readyState==="complete"?Promise.resolve():new Promise(s=>window.addEventListener("load",s,{once:!0})),t=new Promise(s=>setTimeout(s,1400));await Promise.race([Promise.all([e,i]),t])}async start(){var t,s;if(!this.el){(t=this.onComplete)==null||t.call(this);return}if(this.reducedMotion){this.el.remove(),document.body.classList.remove("is-loading"),(s=this.onComplete)==null||s.call(this);return}document.body.classList.add("is-loading");const e={value:0},i=a=>{const o=Math.round(a);this.percentEl&&(this.percentEl.textContent=`${String(o).padStart(3,"0")}%`),this.barEl&&(this.barEl.style.width=`${o}%`)};G.to(e,{value:74,duration:.42,ease:"power2.out",onUpdate:()=>i(e.value)}),await this.waitForCriticalReady(),G.timeline({onComplete:()=>{var a,o;document.body.classList.remove("is-loading"),(a=this.el)==null||a.remove(),(o=this.onComplete)==null||o.call(this)}}).to(e,{value:100,duration:.34,ease:"power2.inOut",onUpdate:()=>i(e.value)}).to(".preloader-core",{opacity:0,scale:.96,duration:.2,ease:"power2.in"}).to(".preloader-curtain--left",{xPercent:-102,duration:.48,ease:"expo.inOut"},"-=0.05").to(".preloader-curtain--right",{xPercent:102,duration:.48,ease:"expo.inOut"},"<")}}class Ne{constructor(){this.el=document.getElementById("signal-space"),this.canvas=null,this.renderer=null,this.scene=null,this.camera=null,this.totems=[],this.coreGroup=null,this.shaderRings=[],this.lightBeams=[],this.particles=null,this.rafId=null,this.isInView=!1,this.scrollProgress=0,this.mouseX=0,this.mouseY=0,this.targetMouseX=0,this.targetMouseY=0,this.webglSupported=!0,this.clock=new he,this.cleanupFns=[]}render(){if(!this.el)return;const e=ae.map((i,t)=>`
        <div class="prologue-spatial-marker js-spatial-marker" data-marker-index="${t}">
          <span class="marker-tag">${i.tag} // ${i.depthLabel} // ${i.freq}</span>
          <h2 class="marker-heading">${i.heading}</h2>
          <p class="marker-caption">${i.caption}</p>
        </div>
      `).join("");this.el.innerHTML=`
      <div class="prologue-pin-stage" id="prologuePinStage">
        <canvas class="prologue-webgl-canvas" id="prologueCanvas" aria-hidden="true"></canvas>

        <!-- Graceful CSS 3D Fallback if WebGL unavailable -->
        <div class="prologue-css3d-fallback" id="prologueCssFallback" aria-hidden="true">
          <div class="css3d-world" id="css3dWorld">
            <div class="css3d-gate" style="transform: translateZ(-180px)">PORTAL 01 // RECEIVE THE PULSE</div>
            <div class="css3d-gate" style="transform: translateZ(-560px); border-color: rgba(191,197,209,0.5)">PORTAL 02 // RESONANCE CHAMBER</div>
            <div class="css3d-gate" style="transform: translateZ(-940px)">PORTAL 03 // PHASE COLLISION</div>
            <div class="css3d-gate" style="transform: translateZ(-1320px); border-width:4px;">CORE STAGE // BEYOND FREQUENCY</div>
          </div>
        </div>

        <!-- Synchronized Spatial DOM Layer -->
        <div class="prologue-dom-layer">
          <div class="prologue-split-curtain">
            <div class="split-wing js-split-left">ENTER THE</div>
            <div class="split-wing split-wing--right js-split-right">SIGNAL</div>
          </div>
          ${e}
        </div>

        <div class="prologue-portal-flash js-portal-flash"></div>

        <!-- Spatial Camera Telemetry HUD -->
        <div class="prologue-hud">
          <span>SECTION 01 // ENTER THE SIGNAL — 3D BLUE RESONANCE SPACE</span>
          <div class="prologue-depth-meter">
            <span id="freqReadout">42.0 HZ</span>
            <span id="cameraDepthReadout">CAM Z: +32.0M</span>
            <div class="depth-meter-track">
              <div class="depth-meter-fill" id="prologueMeterFill"></div>
            </div>
          </div>
        </div>
      </div>
    `,this.canvas=document.getElementById("prologueCanvas"),this.initThreeScene()}initThreeScene(){if(!this.canvas)return;const e=typeof navigator.hardwareConcurrency=="number"&&navigator.hardwareConcurrency<=2||typeof navigator.deviceMemory=="number"&&navigator.deviceMemory<=2;this.isLowPower=e;const i=r=>{r.preventDefault(),this.activateFallback()};this.canvas.addEventListener("webglcontextlost",i,!1),this.cleanupFns.push(()=>{var r;return(r=this.canvas)==null?void 0:r.removeEventListener("webglcontextlost",i)});try{this.renderer=new pe({canvas:this.canvas,antialias:!e,alpha:!0,powerPreference:e?"low-power":"high-performance"})}catch{this.activateFallback();return}if(!this.renderer.getContext()){this.activateFallback();return}const t=document.getElementById("prologuePinStage"),s=(t==null?void 0:t.clientWidth)||window.innerWidth,a=(t==null?void 0:t.clientHeight)||window.innerHeight;this.renderer.setPixelRatio(e?1:Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(s,a,!1),this.scene=new me,this.scene.fog=new ue(527910,.0155),this.camera=new ve(56,s/a,.1,145),this.camera.position.set(0,0,32);const o=new ge(12568017,.9),p=new fe(1460223,48,80);p.position.set(0,2,-8);const m=new ye(15330288,1.4);m.position.set(6,10,18),this.scene.add(o,p,m);const f=new X(78,38,1460223,1253462);f.position.set(0,-4.6,-2),this.scene.add(f);const c=new X(78,38,12568017,989245);c.position.set(0,4.6,-2),this.scene.add(c),[{z:25,w:14,h:8.8,color:1460223},{z:18,w:13,h:8.2,color:15330288},{z:11,w:12,h:7.6,color:1460223},{z:4,w:11.2,h:7,color:12568017},{z:-3,w:10.4,h:6.5,color:1460223},{z:-10,w:9.6,h:6,color:15330288},{z:-17,w:8.8,h:5.6,color:1460223}].forEach((r,y)=>{const T=new R(r.w,r.h),M=new O(T),b=new B(M,new F({color:r.color,transparent:!0,opacity:y%2===0?.85:.45}));b.position.set((y%2===0?1:-1)*.28,0,r.z),b.rotation.z=(y%2===0?1:-1)*.028,this.scene.add(b),T.dispose()});const h=`
      uniform float uTime;
      uniform float uFreq;
      varying vec2 vUv;
      void main() {
        vUv = uv;
        vec3 pos = position;
        float angle = atan(pos.y, pos.x);
        float wave = sin(angle * 8.0 + uTime * 2.4) * (0.14 + uFreq * 0.16);
        pos.z += wave;
        pos.x += cos(angle) * wave * 0.35;
        pos.y += sin(angle) * wave * 0.35;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
      }
    `,u=`
      uniform vec3 uColor;
      uniform float uAlpha;
      varying vec2 vUv;
      void main() {
        float pulse = 0.76 + 0.24 * sin(vUv.x * 36.0);
        gl_FragColor = vec4(uColor * pulse, uAlpha);
      }
    `;[15,2,-11,-24].forEach((r,y)=>{const T=new Ee(4.4-y*.4,.045,8,96),M=new be({vertexShader:h,fragmentShader:u,uniforms:{uTime:{value:y*1.4},uFreq:{value:.3},uColor:{value:new H(y%2===0?1460223:12568017)},uAlpha:{value:.78}},transparent:!0}),b=new k(T,M);b.position.set(0,0,r),this.scene.add(b),this.shaderRings.push(b)});const v=new U({color:1460223,transparent:!0,opacity:.16,side:W});[{x:-3.2,y:.5,z:8,rz:.45},{x:3.2,y:-.5,z:-2,rz:-.45},{x:-2.8,y:-.3,z:-15,rz:.38}].forEach(r=>{const y=new k(new R(.35,16),v);y.position.set(r.x,r.y,r.z),y.rotation.z=r.rz,this.scene.add(y),this.lightBeams.push(y)}),this.coreGroup=new we;const l=new R(8.8,11.2),d=new B(new O(l),new F({color:1460223})),g=new k(new R(6.2,8.6),new U({color:1460223,transparent:!0,opacity:.2,side:W})),E=new k(new Ie(1.45,.22,96,16),new _({color:12568017,metalness:.85,roughness:.22})),I=new B(new O(new Se(2.5,1)),new F({color:15330288,transparent:!0,opacity:.65}));this.coreGroup.add(d,g,E,I),this.coreGroup.position.set(0,0,-26),this.scene.add(this.coreGroup),l.dispose();const L=new xe;[{src:A("assets/images/blue-hero.jpg"),x:-5.6,y:1.1,z:20,ry:.34,scale:[3.3,4.3]},{src:A("assets/images/blue-stage.jpg"),x:5.7,y:-.9,z:12,ry:-.36,scale:[3.8,2.9]},{src:A("assets/images/blue-sculpture.jpg"),x:-5.3,y:-1.1,z:4,ry:.3,scale:[3.2,4.1]},{src:A("assets/images/blue-merch.jpg"),x:5.4,y:1.1,z:-4,ry:-.32,scale:[3.7,2.8]},{src:A("assets/images/blue-artist.jpg"),x:-4.4,y:.25,z:-14,ry:.25,scale:[3,4]}].forEach(r=>{const y=L.load((location.protocol==="file:"&&window.__sgnalLocalTextures?.[r.src])||r.src,()=>{this.renderer&&this.scene&&this.camera&&this.renderer.render(this.scene,this.camera)});y.colorSpace=Ae;const T=new R(r.scale[0],r.scale[1]),M=new U({map:y,side:W,transparent:!0,opacity:.94}),b=new k(T,M);b.position.set(r.x,r.y,r.z),b.rotation.y=r.ry;const D=new B(new O(T),new F({color:1460223}));b.add(D),this.scene.add(b)});const C=new Te(.55,2.2,.55);[[3.3,2.2,22],[-3.5,-2,14],[3.7,-1.8,6],[-3.2,2.1,-2],[3,1.9,-11],[-2.8,-1.7,-19]].forEach(([r,y,T],M)=>{const b=new k(C,new _({color:M%2===0?12568017:1460223,metalness:.8,roughness:.25})),D=new B(new O(C),new F({color:15330288,transparent:!0,opacity:.65}));b.add(D),b.position.set(r,y,T),this.scene.add(b),this.totems.push(b)});const x=e?140:380,$=new Float32Array(x*3),N=new Float32Array(x*3),j=new H(1460223),te=new H(15330288),se=new H(12568017);for(let r=0;r<x;r++){$[r*3]=(Math.random()-.5)*26,$[r*3+1]=(Math.random()-.5)*16,$[r*3+2]=30-Math.random()*62;const y=r%3===0?j:r%3===1?te:se;N[r*3]=y.r,N[r*3+1]=y.g,N[r*3+2]=y.b}const q=new Le;q.setAttribute("position",new K($,3)),q.setAttribute("color",new K(N,3));const ie=new Ce({size:.14,vertexColors:!0,transparent:!0,opacity:.85});this.particles=new Me(q,ie),this.scene.add(this.particles);const Z=()=>{if(!this.renderer||!this.camera)return;const r=(t==null?void 0:t.clientWidth)||window.innerWidth,y=(t==null?void 0:t.clientHeight)||window.innerHeight;this.camera.aspect=r/y,this.camera.updateProjectionMatrix(),this.renderer.setSize(r,y,!1)},V=r=>{this.targetMouseX=(r.clientX/window.innerWidth-.5)*2,this.targetMouseY=(r.clientY/window.innerHeight-.5)*2};window.addEventListener("resize",Z),window.addEventListener("pointermove",V,{passive:!0}),this.cleanupFns.push(()=>window.removeEventListener("resize",Z),()=>window.removeEventListener("pointermove",V))}activateFallback(){var e;this.webglSupported=!1,this.canvas&&(this.canvas.style.display="none"),(e=document.getElementById("prologueCssFallback"))==null||e.classList.add("is-active")}startRenderLoop(){if(!this.webglSupported||this.rafId)return;const e=()=>{if(!this.isInView){this.rafId=null;return}const i=this.clock.getElapsedTime();if(this.mouseX+=(this.targetMouseX-this.mouseX)*.06,this.mouseY+=(this.targetMouseY-this.mouseY)*.06,this.camera){const t=32-this.scrollProgress*58,s=Math.sin(this.scrollProgress*Math.PI*1.4)*1.2+this.mouseX*.75,a=Math.cos(this.scrollProgress*Math.PI)*.35-this.mouseY*.45;this.camera.position.set(s,a,t),this.camera.rotation.z=Math.sin(this.scrollProgress*Math.PI*2)*.04,this.camera.lookAt(this.mouseX*.38,-this.mouseY*.28,t-15)}if(this.totems.forEach((t,s)=>{t.rotation.y+=.008+s*.0014,t.rotation.x+=.003}),this.shaderRings.forEach((t,s)=>{t.material.uniforms.uTime.value=i+s*.8,t.material.uniforms.uFreq.value=.25+this.scrollProgress*1.1,t.rotation.z=i*(s%2===0?.12:-.1)}),this.coreGroup){const t=this.coreGroup.children[2],s=this.coreGroup.children[3];t&&(t.rotation.y=i*.42,t.rotation.x=i*.22),s&&(s.rotation.y=-i*.28)}this.renderer.render(this.scene,this.camera),this.rafId=requestAnimationFrame(e)};this.rafId=requestAnimationFrame(e)}initAnimations(e,i,t){const s=document.getElementById("prologuePinStage"),a=document.getElementById("cameraDepthReadout"),o=document.getElementById("freqReadout"),p=document.getElementById("prologueMeterFill"),m=e.utils.toArray(".js-spatial-marker"),f=n=>{this.scrollProgress=n;const h=32-n*58,u=Math.round(42+n*398);if(a&&(a.textContent=`CAM Z: ${h>=0?"+":""}${h.toFixed(1)}M`),o&&(o.textContent=n>.94?"∞ HZ":`${u}.0 HZ`),p&&(p.style.width=`${Math.round(n*100)}%`),this.webglSupported&&this.renderer&&this.scene&&this.camera){const v=t?0:Math.sin(n*Math.PI*1.4)*1.2,l=t?0:Math.cos(n*Math.PI)*.35;this.camera.position.set(v,l,h),this.camera.rotation.z=t?0:Math.sin(n*Math.PI*2)*.036,this.camera.lookAt(0,0,h-15),this.renderer.render(this.scene,this.camera)}else{const v=document.getElementById("css3dWorld");v&&(v.style.transform=`translateZ(${n*1450}px)`)}},c=e.timeline({scrollTrigger:{trigger:this.el,start:"top top",end:"+=340%",pin:s,scrub:t?!0:.9,anticipatePin:1,invalidateOnRefresh:!0,onToggle:n=>{this.isInView=n.isActive&&!t,this.isInView&&this.startRenderLoop()},onUpdate:n=>f(n.progress)}});c.to(".js-split-left",{xPercent:-120,opacity:0,duration:.16,ease:"power2.in"},0).to(".js-split-right",{xPercent:120,opacity:0,duration:.16,ease:"power2.in"},0),m.forEach((n,h)=>{const u=.14+h*.21;c.fromTo(n,{scale:t?.88:.45,opacity:0},{scale:1,opacity:1,duration:.12,ease:"power2.out"},u).to(n,{scale:t?1.06:1.82,opacity:0,x:t?0:h%2===0?-90:90,duration:.11,ease:"power2.in"},u+.13)}),t||c.to(".js-portal-flash",{opacity:.9,duration:.1,ease:"power2.in"},.87).to(".js-portal-flash",{opacity:0,duration:.08,ease:"power1.out"},.96),f(0)}destroy(){var e;this.isInView=!1,this.rafId&&cancelAnimationFrame(this.rafId),this.cleanupFns.forEach(i=>i()),(e=this.renderer)==null||e.dispose()}}class ke{constructor({onJump:e}){this.el=document.getElementById("entrance"),this.onJump=e,this.cleanups=[]}render(){if(!this.el)return;const e=["S/GNAL FESTIVAL 2026","BEYOND SOUND. BEYOND FREQUENCY.","訊號電子音樂祭","TAIPEI PORT ZONE 07","11.13 — 11.15","SIGNAL · RESONANCE · TRANSMISSION"],i=[...e,...e].map(s=>`<span class="entrance-marquee-item">${s} ✦</span>`).join(""),t=ee.slice(1).map(s=>`
          <button type="button" class="entrance-jump-chip" data-jump="${s.id}" data-cursor="${s.index}">
            ${s.index} / ${s.labelEn}
          </button>
        `).join("");this.el.innerHTML=`
      <div class="entrance-grid-bg" aria-hidden="true"></div>

      <div class="entrance-topbar">
        <span class="font-mono">${P.edition}</span>
        <span class="font-mono" style="color:var(--signal-blue);font-weight:700;">${P.dates}</span>
        <span class="font-mono" style="color:var(--metallic-silver);">${P.location}</span>
      </div>

      <div class="entrance-poster-stage">
        <div class="entrance-telemetry-block" aria-hidden="true">
          <img src="${A("assets/graphics/y2k-glyphs.svg")}" alt="" class="entrance-glyph-plate" />
          <div>
            <div class="signal-stamp">SYS // 04-BLUE</div>
            <div class="font-mono" style="font-size:0.62rem;color:var(--metallic-silver);margin-top:0.35rem;">455NM CARRIER</div>
          </div>
        </div>

        <!-- Layer 1: Left-Anchored Monumental Electric Blue & Cool White Typography -->
        <div class="entrance-bg-type" data-mouse-depth="10">
          <div class="entrance-word-self js-ent-reveal">S/GNAL</div>
          <div class="entrance-word-signal js-ent-reveal">FESTIVAL</div>
          <div class="entrance-word-outline js-ent-reveal" aria-hidden="true">BEYOND FREQUENCY</div>
        </div>

        <!-- Layer 2: Right-Anchored Metallic & Electric Blue Collage Poster Plate -->
        <figure class="entrance-collage-plate js-ent-plate" data-mouse-depth="24">
          <div class="entrance-collage-media">
            <img
              src="${A("assets/images/blue-hero.jpg")}"
              alt="S/GNAL FESTIVAL — Experimental electric blue, midnight blue and metallic silver key visual"
              decoding="async"
            />
          </div>
          <figcaption class="entrance-plate-caption">
            <span>PLATE 04.1 // KEY VISUAL</span>
            <span>25.04°N 121.53°E</span>
          </figcaption>
        </figure>

        <!-- Layer 3: Vertical Chinese Masthead & Rotating Blue Star Target -->
        <div class="entrance-zh-spine js-ent-float" data-mouse-depth="32">
          <img src="${A("assets/graphics/star-4pt.svg")}" alt="" class="entrance-star-seal" aria-hidden="true" />
          <h1 class="entrance-zh-title text-vertical-tc">${P.nameZh}</h1>
        </div>

        <!-- Layer 3: Bottom-Left Manifesto, Live Spectrum Monitor & Section Chips -->
        <div class="entrance-manifesto-block js-ent-float" data-mouse-depth="16">
          <p class="entrance-subtitle-serif">${P.tagline}</p>
          <p class="entrance-manifesto-copy">
            結合聲音建築、即時 3D 光影裝置與實驗平面美學的國際電子文化節點。2026 年 11 月，於台北港區七號倉開啟第四屆全域訊號傳輸。
          </p>
          <canvas class="entrance-wave-strip" id="heroWaveCanvas" aria-label="Interactive frequency spectrum visual monitor"></canvas>
          <div class="entrance-cta-row">
            <button type="button" class="sgnal-btn sgnal-btn--primary" data-jump="signal-space" data-cursor="3D">
              ENTER THE SIGNAL →
            </button>
            <div class="entrance-quick-nav">${t}</div>
          </div>
        </div>

        <!-- Scroll Cue (Offset left of bottom-right corner to keep space for future mini player) -->
        <button type="button" class="entrance-scroll-cue js-ent-float" data-jump="signal-space" data-cursor="ENTER">
          <div class="scroll-needle-box" aria-hidden="true">
            <div class="scroll-needle-bar"></div>
          </div>
          <div style="text-align:left">
            <div class="font-mono" style="color:var(--signal-blue);font-weight:700;">SCROLL TO ENTER 3D</div>
            <div class="font-mono" style="font-size:0.62rem;opacity:0.78;">進入沉浸空間 // 01</div>
          </div>
        </button>
      </div>

      <div class="entrance-bottom-band" aria-hidden="true">
        <div class="entrance-marquee-track">${i}</div>
      </div>
    `,this.el.querySelectorAll("[data-jump]").forEach(s=>{s.addEventListener("click",()=>{var a;(a=this.onJump)==null||a.call(this,s.getAttribute("data-jump"))})}),this.mountWaveStrip()}mountWaveStrip(){const e=document.getElementById("heroWaveCanvas");if(!e)return;const i=e.getContext("2d");if(!i)return;const t=window.matchMedia("(prefers-reduced-motion: reduce)").matches;let s=.5,a=null,o=0;const p=()=>{const c=e.getBoundingClientRect(),n=Math.min(window.devicePixelRatio||1,2);e.width=Math.max(1,Math.floor(c.width*n)),e.height=Math.max(1,Math.floor(c.height*n))};p(),window.addEventListener("resize",p);const m=c=>{const n=e.getBoundingClientRect();n.width>0&&(s=Math.max(0,Math.min(1,(c.clientX-n.left)/n.width)))};this.el.addEventListener("pointermove",m,{passive:!0});const f=()=>{const c=e.width,n=e.height;i.clearRect(0,0,c,n),o+=.06;const h=48,u=c/h;for(let v=0;v<h;v++){const l=v/h,d=Math.abs(l-s),g=Math.max(.18,1-d*1.9),E=Math.abs(Math.sin(v*.35+o))*g,I=Math.max(4,E*(n*.82));i.fillStyle=v%6===0?"#E9EBF0":v%3===0?"#BFC5D1":"#1647FF",i.fillRect(v*u+1,(n-I)/2,Math.max(2,u-3),I)}t||(a=requestAnimationFrame(f))};f(),this.cleanups.push(()=>{a&&cancelAnimationFrame(a),window.removeEventListener("resize",p),this.el.removeEventListener("pointermove",m)})}playIntro(e,i){i||(e.fromTo(".js-ent-reveal",{yPercent:20,opacity:0},{yPercent:0,opacity:1,duration:.9,stagger:.09,ease:"expo.out"}),e.fromTo(".js-ent-plate",{clipPath:"inset(100% 0 0 0)",y:32,opacity:0},{clipPath:"inset(0% 0 0 0)",y:0,opacity:1,duration:1,ease:"expo.out",delay:.14}),e.fromTo(".js-ent-float",{y:20,opacity:0},{y:0,opacity:1,duration:.8,stagger:.08,ease:"expo.out",delay:.24}))}initAnimations(e,i,t){if(t)return;const s=Array.from(this.el.querySelectorAll("[data-mouse-depth]")).map(a=>({depth:Number(a.getAttribute("data-mouse-depth"))||12,xTo:e.quickTo(a,"x",{duration:.7,ease:"power3.out"}),yTo:e.quickTo(a,"y",{duration:.7,ease:"power3.out"})}));if(!window.matchMedia("(pointer: coarse)").matches){const a=o=>{const p=(o.clientX/window.innerWidth-.5)*2,m=(o.clientY/window.innerHeight-.5)*2;s.forEach(({depth:f,xTo:c,yTo:n})=>{c(p*f),n(m*f*.65)})};this.el.addEventListener("pointermove",a,{passive:!0}),this.cleanups.push(()=>this.el.removeEventListener("pointermove",a))}e.to(".entrance-collage-plate",{yPercent:-10,ease:"none",scrollTrigger:{trigger:this.el,start:"top top",end:"bottom top",scrub:.7}})}destroy(){this.cleanups.forEach(e=>e())}}class Pe{constructor(){this.el=document.getElementById("manifesto"),this.activeIdx=0}render(){if(!this.el)return;const e=Y.map((i,t)=>`
        <button
          type="button"
          class="dossier-tab-btn ${t===0?"is-active":""}"
          data-pillar-idx="${t}"
          data-cursor="SWITCH"
        >
          <span>${i.code} // ${i.labelEn}</span>
          <span class="dossier-tab-zh">${i.labelZh}</span>
        </button>
      `).join("");this.el.innerHTML=`
      <div class="identity-header-row">
        <div>
          <div class="identity-kicker">SECTION 02 // CURATORIAL MANIFESTO</div>
          <h2 class="identity-room-title">CULTURAL RESONANCE</h2>
        </div>
        <span class="archive-tag">S/GNAL // EDITION 04</span>
      </div>

      <div class="identity-grid">
        <div class="identity-spine-col">
          <span class="text-vertical-tc font-mono" style="color:var(--signal-blue);">策展宣言 // 訊號本體</span>
          <div class="identity-halftone-pillar halftone-band" aria-hidden="true"></div>
          <img src="${A("assets/graphics/signal-target.svg")}" alt="" style="width:44px;height:44px" aria-hidden="true" />
        </div>

        <div class="identity-portrait-col js-id-portrait">
          <span class="identity-portrait-tag">STAGE ARCHIVE // ZONE 07</span>
          <figure class="identity-portrait-frame">
            <div class="identity-portrait-media js-id-mask">
              <img
                src="${A("assets/images/blue-stage.jpg")}"
                alt="S/GNAL FESTIVAL — Brutalist concrete stage pierced by Electric Blue laser planes"
                loading="lazy"
              />
            </div>
            <figcaption class="identity-portrait-meta">
              <span>MAIN MONOLITH STAGE // CONCEPT</span>
              <span>4:3 PLATE</span>
            </figcaption>
          </figure>
        </div>

        <div class="identity-dossier-col">
          <blockquote class="identity-quote js-id-quote">
            “We treat sound not as background entertainment, but as an architectural signal capable of reshaping space.”
          </blockquote>

          <div class="identity-name-lockup">
            <span class="identity-name-zh">${P.nameZh}</span>
            <span class="identity-name-en">ELECTRONIC CULTURE PLATFORM</span>
          </div>

          <div class="dossier-tabs" role="tablist" aria-label="Festival Curatorial Pillars">
            ${e}
          </div>

          <div class="dossier-panel" id="manifestoPanel"></div>
        </div>
      </div>
    `,this.renderPanel(),this.el.querySelectorAll(".dossier-tab-btn").forEach(i=>{i.addEventListener("click",()=>{this.activeIdx=Number(i.getAttribute("data-pillar-idx")),this.el.querySelectorAll(".dossier-tab-btn").forEach((t,s)=>{t.classList.toggle("is-active",s===this.activeIdx)}),this.renderPanel()})})}renderPanel(){const e=document.getElementById("manifestoPanel"),i=Y[this.activeIdx];!e||!i||(e.innerHTML=`
      <div class="dossier-body">
        <div class="dossier-panel-title">${i.title}</div>
        ${i.paragraphs.map(t=>`<p>${t}</p>`).join("")}
      </div>
      <ul class="dossier-specs">
        ${i.specs.map(t=>`<li><span>${t.k}</span><span>${t.v}</span></li>`).join("")}
      </ul>
    `)}initAnimations(e,i,t){t||(e.fromTo(".js-id-mask",{clipPath:"inset(100% 0 0 0)"},{clipPath:"inset(0% 0 0 0)",duration:1.05,ease:"expo.out",scrollTrigger:{trigger:".js-id-portrait",start:"top 78%",toggleActions:"play none none reverse"}}),e.to(".js-id-portrait",{yPercent:-6,ease:"none",scrollTrigger:{trigger:this.el,start:"top bottom",end:"bottom top",scrub:.7}}),e.fromTo(".js-id-quote",{x:32,opacity:0},{x:0,opacity:1,duration:.9,ease:"expo.out",scrollTrigger:{trigger:".js-id-quote",start:"top 84%",toggleActions:"play none none reverse"}}))}}class Re{constructor({onInspectArtist:e}){this.el=document.getElementById("lineup"),this.onInspectArtist=e,this.selectedId=z[0].id}render(){if(!this.el)return;const e=["24 LIVE & AV ACTS","MONOLITH STAGE","RESONANCE LAB","TRANSMISSION DECK","11.13 — 11.15 TAIPEI"],i=[...e,...e].map(s=>`<span>${s} //</span>`).join(""),t=z.map((s,a)=>`
        <button
          type="button"
          class="artist-poster-card artist-poster-card--${s.variant} ${s.id===this.selectedId?"is-selected":""}"
          data-artist-idx="${a}"
          data-speed="${a%2===0?18:-16}"
          data-cursor="INSPECT"
        >
          <div class="artist-card-head">
            <span>${s.code}</span>
            <span>${s.origin} // ${s.bpm}</span>
          </div>

          <div class="artist-card-body">
            <img src="${s.image}" alt="${s.name} — ${s.genre}" class="artist-card-thumb" loading="lazy" />
            <div>
              <h3 class="artist-name-en">${s.name}</h3>
              <div class="artist-genre">${s.genre}</div>
            </div>
          </div>

          <div class="artist-schedule-row">
            <span>${s.stage}</span>
            <span>${s.date} [+]</span>
          </div>
        </button>
      `).join("");this.el.innerHTML=`
      <div class="influences-top">
        <div>
          <div class="font-mono" style="color:var(--signal-blue);margin-bottom:0.5rem;">
            SECTION 03 // SONIC TRANSMISSIONS
          </div>
          <h2 class="influences-heading">EDITION 04 LINEUP</h2>
          <div class="font-serif" style="font-size:clamp(1.2rem,2.1vw,1.75rem);margin-top:0.45rem;">
            跨國電子音樂與即時音像演出陣容（原創概念名單）
          </div>
        </div>
        <p class="influences-intro">
          集結來自柏林、東京、首爾、倫敦與台北的前衛聲響藝術家，依演出聲場特性分配至三大舞台。點擊任一演出海報卡片可檢視完整表演設定。
        </p>
      </div>

      <div class="influences-ticker-wrap" aria-hidden="true">
        <div class="influences-ticker-inner js-inf-ticker">${i}</div>
      </div>

      <div class="lineup-poster-field">
        ${t}
      </div>

      <div class="influences-inspector" id="lineupInspector" aria-live="polite"></div>
    `,this.updateInspector(0),this.el.querySelectorAll("[data-artist-idx]").forEach(s=>{s.addEventListener("click",()=>{var o;const a=Number(s.getAttribute("data-artist-idx"));this.selectedId=z[a].id,this.el.querySelectorAll("[data-artist-idx]").forEach((p,m)=>{p.classList.toggle("is-selected",m===a)}),this.updateInspector(a),(o=this.onInspectArtist)==null||o.call(this,a,s)})})}updateInspector(e){var s;const i=document.getElementById("lineupInspector"),t=z[e];!i||!t||(i.innerHTML=`
      <div>
        <div class="font-mono" style="color:var(--signal-blue);">${t.code} // ${t.stage}</div>
        <h3 class="font-display" style="font-size:clamp(1.3rem,2.2vw,1.85rem);margin-top:0.25rem;">${t.name} — ${t.date}</h3>
        <p style="font-size:0.92rem;color:var(--ink-charcoal);margin-top:0.4rem;max-width:68ch;">${t.summary}</p>
      </div>
      <button type="button" class="sgnal-btn sgnal-btn--primary" id="inspectSelectedArtistBtn" data-cursor="VIEW">
        OPEN ARTIST FILE [+]
      </button>
    `,(s=document.getElementById("inspectSelectedArtistBtn"))==null||s.addEventListener("click",a=>{var o;(o=this.onInspectArtist)==null||o.call(this,e,a.currentTarget)}))}initAnimations(e,i,t){t||(e.to(".js-inf-ticker",{xPercent:-28,ease:"none",scrollTrigger:{trigger:this.el,start:"top bottom",end:"bottom top",scrub:.5}}),this.el.querySelectorAll("[data-speed]").forEach(s=>{const a=Number(s.getAttribute("data-speed"))||12;e.to(s,{y:a,ease:"none",scrollTrigger:{trigger:s,start:"top bottom",end:"bottom top",scrub:.8}})}))}}class Oe{constructor({onInspectExperience:e}){this.el=document.getElementById("experiences"),this.onInspectExperience=e,this.cleanups=[]}render(){if(!this.el)return;const e=Q.map((t,s)=>{const a=t.image?`<img src="${t.image}" alt="${t.titleEn} — ${t.titleZh}" loading="lazy" />`:'<canvas id="liveOscillatorCanvas" aria-label="Interactive Harmonic Signal Oscillator"></canvas>';return`
        <article class="exhibit-plinth js-exhibit-plinth" data-exp-idx="${s}">
          <div class="exhibit-plinth-top">
            <span>${t.code}</span>
            <span>${t.year}</span>
          </div>

          <div
            class="exhibit-artwork-box"
            role="button"
            tabindex="0"
            data-open-exp="${s}"
            data-cursor="VIEW"
            aria-label="Inspect ${t.titleEn}"
          >
            ${a}
            <span class="exhibit-inspect-overlay">INSPECT [+]</span>
          </div>

          <div class="exhibit-label-plate">
            <div>
              <h3 class="exhibit-title-en">${t.titleEn}</h3>
              <div class="exhibit-title-zh">${t.titleZh}</div>
            </div>
            <button type="button" class="exhibit-open-btn" data-open-exp="${s}" data-cursor="OPEN">
              DETAILS
            </button>
          </div>
        </article>
      `}).join("");this.el.innerHTML=`
      <div class="creations-corridor-stage" id="creationsStage">
        <div class="creations-header-bar">
          <div>
            <div class="font-mono" style="color:var(--signal-blue);">SECTION 04 // IMMERSIVE INSTALLATIONS</div>
            <h2 class="creations-title">SPATIAL & AV ZONES</h2>
          </div>
          <span class="font-mono" style="color:var(--cool-white-muted);">
            HORIZONTAL CORRIDOR // SCROLL OR INSPECT
          </span>
        </div>

        <div class="creations-track-viewport">
          <div class="creations-track" id="creationsTrack">
            ${e}
          </div>
        </div>

        <div class="creations-footer-bar">
          <span id="corridorIndexCounter">ZONE 01 / 04</span>
          <div class="creations-progress-track">
            <div class="creations-progress-fill" id="creationsTrackFill"></div>
          </div>
          <span>ZERO-AUTOPLAY SAFE // INTERACTIVE MODULES</span>
        </div>
      </div>
    `,this.el.querySelectorAll("[data-open-exp]").forEach(t=>{const s=()=>{var o;const a=Number(t.getAttribute("data-open-exp"));(o=this.onInspectExperience)==null||o.call(this,a,t)};t.addEventListener("click",s),t.addEventListener("keydown",a=>{(a.key==="Enter"||a.key===" ")&&(a.preventDefault(),s())})});const i=document.getElementById("liveOscillatorCanvas");i&&this.cleanups.push(this.mountOscillator(i))}mountOscillator(e){const i=e.getContext("2d");if(!i)return()=>{};const t=window.matchMedia("(prefers-reduced-motion: reduce)").matches;let s=.5,a=.5,o=.25,p=0,m=null,f=!1;const c=()=>{const l=e.getBoundingClientRect(),d=Math.min(window.devicePixelRatio||1,2);e.width=Math.max(1,Math.floor(l.width*d)),e.height=Math.max(1,Math.floor(l.height*d))};c(),window.addEventListener("resize",c);const n=l=>{const d=e.getBoundingClientRect();d.width>0&&d.height>0&&(s=(l.clientX-d.left)/d.width,a=(l.clientY-d.top)/d.height)},h=()=>{o=1};e.addEventListener("pointermove",n,{passive:!0}),e.addEventListener("click",h);const u=new IntersectionObserver(l=>{var d;f=((d=l[0])==null?void 0:d.isIntersecting)??!1,f&&!m&&!t&&(m=requestAnimationFrame(v))},{threshold:.05});u.observe(e);const v=()=>{const l=e.width,d=e.height;i.fillStyle="#080E26",i.fillRect(0,0,l,d),p+=.025,o=Math.max(.18,o*.96);const g=s*l,E=a*d,I=Math.hypot(l,d)*.58,L=12;for(let S=1;S<=L;S++){const C=(S/L*I+p*32)%I;i.beginPath(),i.arc(g,E,C,0,Math.PI*2),i.strokeStyle=S%3===0?"#BFC5D1":"#1647FF",i.lineWidth=S%3===0?1.2:2.1,i.globalAlpha=Math.max(.1,1-C/I),i.stroke()}i.globalAlpha=1;for(let S=0;S<5;S++){const C=d*(.2+S*.15);i.beginPath();for(let x=0;x<=l;x+=6){const $=Math.abs(x-g)/l,N=(16+o*32)*(1.2-$*.6),j=C+Math.sin(x*.024+p*(1.2+S*.24))*N;x===0?i.moveTo(x,j):i.lineTo(x,j)}i.strokeStyle=S%2===0?"#E9EBF0":"#1647FF",i.lineWidth=1.5,i.stroke()}i.strokeStyle="#E9EBF0",i.lineWidth=1,i.beginPath(),i.moveTo(g-16,E),i.lineTo(g+16,E),i.moveTo(g,E-16),i.lineTo(g,E+16),i.stroke(),f&&!t?m=requestAnimationFrame(v):m=null};return v(),()=>{m&&cancelAnimationFrame(m),u.disconnect(),e.removeEventListener("pointermove",n),e.removeEventListener("click",h),window.removeEventListener("resize",c)}}initAnimations(e,i,t){const s=document.getElementById("creationsStage"),a=document.getElementById("creationsTrack"),o=document.getElementById("corridorIndexCounter"),p=document.getElementById("creationsTrackFill");if(!s||!a)return;e.matchMedia().add("(min-width: 960px)",()=>{const f=()=>Math.max(0,a.scrollWidth-window.innerWidth+96);e.to(a,{x:()=>-f(),ease:"none",scrollTrigger:{trigger:this.el,start:"top top",end:()=>`+=${Math.max(1200,f()*1.15)}`,pin:s,scrub:t?!0:.9,invalidateOnRefresh:!0,onUpdate:c=>{if(p&&(p.style.width=`${Math.round(c.progress*100)}%`),o){const n=Math.min(4,Math.floor(c.progress*4)+1);o.textContent=`ZONE 0${n} / 04`}}}})})}destroy(){this.cleanups.forEach(e=>e())}}class Be{constructor(){this.el=document.getElementById("portal"),this.activeTrackIndex=0,this.rafId=null,this.cleanupCanvas=null}render(){if(!this.el)return;const e=ce.slice(0,3).map(s=>`
          <a href="./news.html" class="portal-news-item" data-page-link="news" data-cursor="NEWS">
            <img src="${s.image}" alt="${s.titleEn}" loading="lazy" />
            <div>
              <div class="font-mono" style="color:var(--signal-blue);font-size:0.64rem;">${s.date} // ${s.category}</div>
              <div class="font-display" style="font-size:0.98rem;margin-top:0.2rem;line-height:1.15;">${s.titleEn}</div>
              <div style="font-size:0.8rem;color:var(--ink-charcoal);margin-top:0.25rem;">${s.titleZh}</div>
            </div>
          </a>
        `).join(""),i=de.slice(0,4).map(s=>`
          <a href="./products.html" class="portal-merch-card" data-page-link="products" data-cursor="SHOP">
            <img src="${s.image}" alt="${s.nameEn}" loading="lazy" />
            <div>
              <div class="font-mono" style="font-size:0.62rem;color:var(--signal-blue);">${s.sku} // ${s.edition}</div>
              <div class="font-display" style="font-size:0.92rem;margin-top:0.15rem;">${s.nameEn}</div>
              <div class="font-mono" style="margin-top:0.25rem;font-weight:700;">NT$ ${s.price.toLocaleString()}</div>
            </div>
          </a>
        `).join(""),t=[{code:"CH // 01",title:"RECEIVE SIGNAL",desc:"接收訊號 — 電光藍海報構圖與數位聲波校準"},{code:"CH // 02",title:"ENTER SPACE",desc:"進入空間 — 穿越三維深度與金屬光影頻率廊道"},{code:"CH // 03",title:"FEEL RESONANCE",desc:"感受共振 — 超低頻現場建築與人潮聲場"},{code:"CH // 04",title:"EXPLORE BRAND",desc:"探索品牌 — 前往消息、商品、全球授權與據點頁面"}];this.el.innerHTML=`
      <div class="section-portal-preview">
        <div class="portal-split-grid">
          <div>
            <div class="portal-col-head">
              <div>
                <div class="font-mono" style="color:var(--signal-blue);">05.1 // LATEST DISPATCHES</div>
                <h2 class="font-display" style="font-size:clamp(1.7rem,3vw,2.6rem);">SIGNAL JOURNAL</h2>
              </div>
              <a href="./news.html" class="sgnal-btn" data-page-link="news" data-cursor="NEWS">ALL NEWS →</a>
            </div>
            <div class="portal-news-list">${e}</div>
          </div>

          <div>
            <div class="portal-col-head">
              <div>
                <div class="font-mono" style="color:var(--signal-blue);">05.2 // CAPSULE 04 OBJECTS</div>
                <h2 class="font-display" style="font-size:clamp(1.7rem,3vw,2.6rem);">LIMITED EDITIONS</h2>
              </div>
              <a href="./products.html" class="sgnal-btn" data-page-link="products" data-cursor="SHOP">ALL PRODUCTS →</a>
            </div>
            <div class="portal-merch-grid">${i}</div>
          </div>
        </div>
      </div>

      <div class="section-becoming" id="becomingBand">
        <canvas class="becoming-canvas" id="becomingCanvas" aria-hidden="true"></canvas>
        <div class="becoming-inner">
          <div>
            <div class="font-mono" style="margin-bottom:0.65rem;letter-spacing:0.16em;color:var(--cool-white);">
              SECTION 05 // SIGNAL TRANSMISSION FINALE
            </div>
            <h2 class="becoming-statement js-becoming-line">
              BEYOND SOUND.<br />
              BEYOND FREQUENCY.
            </h2>
          </div>

          <div class="becoming-tracks-grid">
            ${t.map((s,a)=>`
                  <button type="button" class="track-row ${a===0?"is-active":""}" data-track-idx="${a}" data-cursor="TUNE">
                    <span class="font-mono">${s.code}</span>
                    <div>
                      <div class="font-display" style="font-size:1.05rem;">${s.title}</div>
                      <div style="font-size:0.84rem;opacity:0.88;margin-top:0.15rem;">${s.desc}</div>
                    </div>
                    <span class="font-mono">[ACTIVATE]</span>
                  </button>
                `).join("")}
          </div>

          <div style="display:flex;flex-wrap:wrap;gap:0.85rem;">
            <a href="./licensing.html" class="sgnal-btn sgnal-btn--dark" data-page-link="licensing" data-cursor="B2B">03 / GLOBAL LICENSING →</a>
            <a href="./stores.html" class="sgnal-btn sgnal-btn--dark" data-page-link="stores" data-cursor="LABS">04 / SIGNAL LABS →</a>
            <a href="./company.html" class="sgnal-btn sgnal-btn--dark" data-page-link="company" data-cursor="INFO">05 / COMPANY PROFILE →</a>
          </div>
        </div>
      </div>
    `,this.el.querySelectorAll(".track-row").forEach(s=>{s.addEventListener("click",()=>{this.activeTrackIndex=Number(s.getAttribute("data-track-idx")),this.el.querySelectorAll(".track-row").forEach((a,o)=>{a.classList.toggle("is-active",o===this.activeTrackIndex)})})}),this.mountRecombinationField()}mountRecombinationField(){const e=document.getElementById("becomingBand"),i=document.getElementById("becomingCanvas");if(!e||!i)return;const t=i.getContext("2d");if(!t)return;const s=window.matchMedia("(prefers-reduced-motion: reduce)").matches;let a=!1,o=0;const p=()=>{const c=e.getBoundingClientRect(),n=Math.min(window.devicePixelRatio||1,2);i.width=Math.max(1,Math.floor(c.width*n)),i.height=Math.max(1,Math.floor(c.height*n))};p(),window.addEventListener("resize",p);const m=new IntersectionObserver(c=>{var n;a=((n=c[0])==null?void 0:n.isIntersecting)??!1,a&&!this.rafId&&!s&&(this.rafId=requestAnimationFrame(f))},{threshold:.05});m.observe(e);const f=()=>{const c=i.width,n=i.height;t.clearRect(0,0,c,n),o+=.015+this.activeTrackIndex*.012;const h=16,u=10,v=c/h,l=n/u;t.strokeStyle="rgba(233, 235, 240, 0.2)",t.fillStyle="rgba(8, 14, 38, 0.28)",t.lineWidth=1;for(let d=0;d<=h;d++)for(let g=0;g<=u;g++){const E=Math.sin(d*.45+o+this.activeTrackIndex)*Math.cos(g*.55-o),I=d*v+E*18,L=g*l+E*14;(d+g)%(2+this.activeTrackIndex)===0&&t.fillRect(I-3,L-3,6,6),d<h&&(t.beginPath(),t.moveTo(I,L),t.lineTo((d+1)*v,g*l),t.stroke())}a&&!s?this.rafId=requestAnimationFrame(f):this.rafId=null};f(),this.cleanupCanvas=()=>{this.rafId&&cancelAnimationFrame(this.rafId),m.disconnect(),window.removeEventListener("resize",p)}}initAnimations(e,i,t){t||e.fromTo(".js-becoming-line",{yPercent:28,opacity:0},{yPercent:0,opacity:1,duration:.9,ease:"expo.out",scrollTrigger:{trigger:"#becomingBand",start:"top 76%",toggleActions:"play none none reverse"}})}destroy(){var e;(e=this.cleanupCanvas)==null||e.call(this)}}class Fe{constructor({smoothScroll:e}){this.smoothScroll=e,this.modalEl=document.getElementById("exhibitModal"),this.panelEl=document.getElementById("modalPanel"),this.backdropEl=document.getElementById("modalBackdrop"),this.items=[],this.activeIdx=-1,this.lastFocus=null,this.handleKeydown=i=>{!this.modalEl||this.modalEl.hidden||(i.key==="Escape"&&this.close(),i.key==="ArrowRight"&&this.items.length>1&&this.step(1),i.key==="ArrowLeft"&&this.items.length>1&&this.step(-1))}}init(){var e;(e=this.backdropEl)==null||e.addEventListener("click",()=>this.close()),window.addEventListener("keydown",this.handleKeydown)}openList(e,i,t){var s;this.items=e,this.activeIdx=i,this.lastFocus=t||document.activeElement,this.render(),!(!this.modalEl||!this.panelEl)&&(this.modalEl.hidden=!1,document.body.classList.add("modal-open"),(s=this.smoothScroll)==null||s.stop(),G.fromTo(this.panelEl,{opacity:0,y:22,scale:.98},{opacity:1,y:0,scale:1,duration:.38,ease:"expo.out"}))}step(e){const i=this.items.length;i<=1||(this.activeIdx=(this.activeIdx+e+i)%i,this.render())}render(){var t,s,a,o;const e=this.items[this.activeIdx];if(!e||!this.panelEl)return;const i=e.image?`<img src="${e.image}" alt="${e.titleEn}" />`:'<div style="display:grid;place-items:center;height:100%;color:#E9EBF0;font-family:var(--font-mono);padding:2rem;text-align:center;">INTERACTIVE SIGNAL OSCILLATOR<br /><span style="color:var(--signal-blue);margin-top:0.5rem;display:block;">440.0 HZ HARMONIC SYNTHESIS</span></div>';this.panelEl.innerHTML=`
      <div class="modal-media-col">
        <div class="modal-artwork-frame">${i}</div>
        <div class="font-mono" style="color:var(--cool-white-muted);margin-top:0.85rem;display:flex;justify-content:space-between;">
          <span>${e.code} // ${e.dimensions||""}</span>
          <span>${e.year||""}</span>
        </div>
      </div>

      <div class="modal-info-col">
        <div>
          <div class="modal-topbar">
            <span class="signal-stamp">S/GNAL ARCHIVE // CONCEPT</span>
            <button type="button" class="modal-close-btn" id="modalCloseBtn" data-cursor="CLOSE">CLOSE [ESC]</button>
          </div>
          <div class="font-mono" style="color:var(--signal-blue);margin-top:1rem;">
            ${e.categoryEn||""} ${e.categoryZh?`· ${e.categoryZh}`:""}
          </div>
          <h2 class="modal-title-en" id="modalTitle">${e.titleEn}</h2>
          ${e.titleZh?`<div class="modal-title-zh">${e.titleZh}</div>`:""}
          <p style="margin-top:1rem;line-height:1.75;color:var(--ink-charcoal);">${e.summary||""}</p>
          ${e.curatorialNote?`<p style="margin-top:0.75rem;font-size:0.88rem;line-height:1.7;color:var(--ink-gray);border-left:2px solid var(--signal-blue);padding-left:0.85rem;">${e.curatorialNote}</p>`:""}
          <ul class="modal-specs-list">
            ${e.medium?`<li><span>SPECIFICATION</span><span>${e.medium}</span></li>`:""}
            ${(e.specs||[]).map((p,m)=>`<li><span>NOTE 0${m+1}</span><span>${p}</span></li>`).join("")}
          </ul>
        </div>

        <div class="modal-nav-actions">
          <button type="button" class="modal-step-btn" id="modalPrevBtn" data-cursor="PREV">← PREV</button>
          <button type="button" class="modal-step-btn" id="modalNextBtn" data-cursor="NEXT">NEXT →</button>
        </div>
      </div>
    `,(t=document.getElementById("modalCloseBtn"))==null||t.addEventListener("click",()=>this.close()),(s=document.getElementById("modalPrevBtn"))==null||s.addEventListener("click",()=>this.step(-1)),(a=document.getElementById("modalNextBtn"))==null||a.addEventListener("click",()=>this.step(1)),(o=document.getElementById("modalCloseBtn"))==null||o.focus()}close(){var e,i,t;!this.modalEl||this.modalEl.hidden||(this.modalEl.hidden=!0,document.body.classList.remove("modal-open"),(e=this.smoothScroll)==null||e.start(),(t=(i=this.lastFocus)==null?void 0:i.focus)==null||t.call(i))}}function ze(w,e){const i=document.getElementById("roomRail");if(i)return i.innerHTML=ee.map((t,s)=>`
      <button
        type="button"
        class="room-rail-btn ${s===0?"is-active":""}"
        data-jump-rail="${t.id}"
        aria-label="Jump to ${t.index} ${t.labelEn}"
        data-cursor="${t.index}"
      >
        <span class="room-rail-label">${t.index} ${t.labelEn}</span>
        <span class="room-rail-pip" aria-hidden="true"></span>
      </button>
    `).join(""),i.querySelectorAll("[data-jump-rail]").forEach(t=>{t.addEventListener("click",()=>{const s=document.getElementById(t.getAttribute("data-jump-rail"));s&&e.scrollTo(s)})}),t=>{i.querySelectorAll(".room-rail-btn").forEach(s=>{s.classList.toggle("is-active",s.getAttribute("data-jump-rail")===t)})}}function J(){const w=new ne;w.init();const e=new oe,i=new Fe({smoothScroll:w});i.init();const t=new re({currentPageId:"home",smoothScroll:w});t.init();const s=ze(t,w);new le().init();const a=new ke({onJump:h=>{const u=document.getElementById(h);u&&w.scrollTo(u)}}),o=new Ne,p=new Pe,m=new Re({onInspectArtist:(h,u)=>{const v=z.map(l=>({code:l.code,categoryEn:l.genre,categoryZh:l.origin,year:l.date,titleEn:l.name,titleZh:l.stage,image:l.image,dimensions:l.bpm,medium:l.officialChannel,summary:l.summary,curatorialNote:l.curatorialNote,specs:l.specs}));i.openList(v,h,u)}}),f=new Oe({onInspectExperience:(h,u)=>i.openList(Q,h,u)}),c=new Be,n=[a,o,p,m,f,c];n.forEach(h=>h.render()),e.init((h,u,v)=>{n.forEach(g=>{var E;return(E=g.initAnimations)==null?void 0:E.call(g,h,u,v)}),u.sort();const l=Array.from(document.querySelectorAll(".exhibit-section")),d=()=>{const g=window.innerHeight*.42;let E=l[0];for(const I of l)I.getBoundingClientRect().top<=g&&(E=I);E&&s&&s(E.id)};u.create({trigger:document.body,start:"top top",end:"bottom bottom",onUpdate:g=>{t.updateProgress(g.progress),d()}}),d()}),new $e({onComplete:()=>{a.playIntro(G,e.reducedMotion),e.refresh()}}).start()}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",J):J();

return {};
})();
