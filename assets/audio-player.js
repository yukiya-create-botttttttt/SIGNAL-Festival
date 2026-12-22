/* S/GNAL audio player — original local soundtrack; no SFX. */
(() => {
  'use strict';
  // Add only properly licensed local MP3s here, after placing them in assets/audio/.
  const playlist = [
    { title: 'Blue Carrier', artist: '原創暫用配樂 / Original demo soundtrack', src: './assets/audio/blue-carrier.mp3' }
  ];
  const key='sgnal-sound-v1';
  let saved={}; try{saved=JSON.parse(localStorage.getItem(key)||'{}')||{}}catch{}
  let track=Number.isInteger(saved.track)?Math.min(playlist.length-1,Math.max(0,saved.track)):0;
  let volume=Number.isFinite(saved.volume)?Math.min(1,Math.max(0,saved.volume)):.30;
  const audio=new Audio(); audio.preload='metadata';audio.volume=volume;audio.muted=!!saved.muted;
  let context,analyser,freq,frame=0,opened=false,pendingSeek=Number(saved.time)||0,hasAudio=false,desired=!!saved.playing;
  let player,play,expand,panel,volumeInput,title,artist,status,seek,clock,canvas,trackList;
  const fmt=s=>{s=Number.isFinite(s)?Math.floor(s):0;return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
  function save(){try{localStorage.setItem(key,JSON.stringify({track,time:audio.currentTime||0,volume:audio.volume,muted:audio.muted,playing:desired}))}catch{}}
  function setStatus(t){status.textContent=t}
  function setTrack(i,autoplay=false,resume=0){
    track=(i+playlist.length)%playlist.length;pendingSeek=resume;
    audio.src=playlist[track].src;audio.load();
    title.textContent=playlist[track].title;artist.textContent=playlist[track].artist;
    trackList.querySelectorAll('button').forEach((b,j)=>{b.setAttribute('aria-current',String(j===track));b.classList.toggle('active',j===track)});
    if(autoplay) start(); else setStatus('SOUND OFF');
    save();
  }
  function setupAnalyser(){
    // Browsers can silence a media-element source under file:// due to origin
    // restrictions. Keep normal local audio there; use true FFT over HTTP(S).
    if(location.protocol==='file:'||context)return;
    try{
      const C=window.AudioContext||window.webkitAudioContext;if(!C)return;
      context=new C();analyser=context.createAnalyser();analyser.fftSize=256;analyser.smoothingTimeConstant=.78;
      const src=context.createMediaElementSource(audio);src.connect(analyser);analyser.connect(context.destination);
      freq=new Uint8Array(analyser.frequencyBinCount);
    }catch{analyser=null}
  }
  async function start(){
    desired=true;
    try{
      setupAnalyser(); if(context?.state==='suspended') await context.resume();
      await audio.play();hasAudio=true;setStatus('ON AIR');
    }catch{setStatus('CLICK TO PLAY');}
    update();save();
  }
  function stop(){desired=false;audio.pause();setStatus('SOUND OFF');update();save()}
  function update(){
    const playing=!audio.paused&&!audio.ended;
    play.textContent=playing?'Ⅱ':'▶';play.setAttribute('aria-label',playing?'暫停背景音樂':'播放背景音樂');
    player.classList.toggle('playing',playing);
    const d=audio.duration||0,t=audio.currentTime||0;
    seek.value=d?100*t/d:0;clock.textContent=fmt(t)+' / '+fmt(d);
  }
  function draw(){
    frame=requestAnimationFrame(draw);
    const c=canvas.getContext('2d'),w=canvas.width,h=canvas.height;c.clearRect(0,0,w,h);
    const bars=28, bw=w/bars;const playing=!audio.paused&&!audio.ended;
    if(analyser&&playing) analyser.getByteFrequencyData(freq);
    for(let i=0;i<bars;i++){
      // On file:// the strip is a playback progress indicator, not pretend FFT.
      let x=analyser&&playing?Math.max(2,freq[Math.min(freq.length-1,Math.floor(i*i/8+i))]/255*h):2;
      c.fillStyle=analyser&&playing?'#8fa9ff':(i/bars < (audio.currentTime/(audio.duration||1))?'#8fa9ff':'#425780');
      c.fillRect(i*bw+1,(h-x)/2,Math.max(1,bw-2),x);
    }
  }
  function mount(){
    player=document.createElement('aside');player.className='sgnal-audio';player.setAttribute('aria-label','網站背景音樂');
    player.innerHTML=`<div class="sgnal-audio-dock"><button class="sa-play" type="button" aria-label="播放背景音樂">▶</button><button type="button" class="sa-expand" aria-expanded="false"><span class="sa-title"></span><span class="sa-status">SOUND OFF</span></button><canvas class="sa-spectrum" width="84" height="27" aria-hidden="true"></canvas><button type="button" class="sa-toggle" aria-label="展開音樂播放器" aria-expanded="false">＋</button></div>
      <div class="sa-panel" hidden>
        <div class="sa-panel-head"><div><b>FREQUENCY RADIO</b><span class="sa-artist"></span></div><button type="button" class="sa-close" aria-label="收起音樂播放器">×</button></div>
        <div class="sa-timeline"><input class="sa-seek" type="range" min="0" max="100" step=".1" value="0" aria-label="播放進度"><span class="sa-clock">0:00 / 0:00</span></div>
        <div class="sa-controls"><button type="button" class="sa-prev" aria-label="上一首">|◀</button><button type="button" class="sa-next" aria-label="下一首">▶|</button><label class="sa-volume-label">VOL <input class="sa-volume" type="range" min="0" max="1" step=".01" aria-label="音量"></label><button type="button" class="sa-mute" aria-label="靜音">MUTE</button></div>
        <div class="sa-tracks" aria-label="目前歌單"></div>
        <p class="sa-note">原創暫用背景音樂 · 無互動音效</p>
      </div>`;
    document.body.append(player);
    const q=s=>player.querySelector(s);
    play=q('.sa-play');expand=q('.sa-expand');panel=q('.sa-panel');title=q('.sa-title');artist=q('.sa-artist');status=q('.sa-status');seek=q('.sa-seek');clock=q('.sa-clock');canvas=q('.sa-spectrum');volumeInput=q('.sa-volume');trackList=q('.sa-tracks');
    volumeInput.value=volume;
    q('.sa-prev').disabled=playlist.length<2;q('.sa-next').disabled=playlist.length<2;
    q('.sa-mute').textContent=audio.muted?'UNMUTE':'MUTE';q('.sa-mute').setAttribute('aria-label',audio.muted?'取消靜音':'靜音');
    playlist.forEach((t,i)=>{const b=document.createElement('button');b.type='button';b.textContent=String(i+1).padStart(2,'0')+'  '+t.title;b.addEventListener('click',()=>setTrack(i,true));trackList.append(b)});
    function toggle(v){opened=v;panel.hidden=!v;expand.setAttribute('aria-expanded',String(v));q('.sa-toggle').setAttribute('aria-expanded',String(v));q('.sa-toggle').textContent=v?'−':'＋'}
    expand.addEventListener('click',()=>toggle(!opened));q('.sa-toggle').addEventListener('click',()=>toggle(!opened));q('.sa-close').addEventListener('click',()=>toggle(false));
    play.addEventListener('click',()=>audio.paused?start():stop());
    q('.sa-prev').addEventListener('click',()=>playlist.length===1?(audio.currentTime=0, start()):setTrack(track-1,true));
    q('.sa-next').addEventListener('click',()=>playlist.length===1?(audio.currentTime=0, start()):setTrack(track+1,true));
    volumeInput.addEventListener('input',()=>{audio.volume=Number(volumeInput.value);audio.muted=false;q('.sa-mute').textContent='MUTE';q('.sa-mute').setAttribute('aria-label','靜音');save()});
    q('.sa-mute').addEventListener('click',()=>{audio.muted=!audio.muted;q('.sa-mute').textContent=audio.muted?'UNMUTE':'MUTE';q('.sa-mute').setAttribute('aria-label',audio.muted?'取消靜音':'靜音');save()});
    seek.addEventListener('input',()=>{if(Number.isFinite(audio.duration))audio.currentTime=audio.duration*Number(seek.value)/100;save()});
    audio.addEventListener('loadedmetadata',()=>{if(pendingSeek>0&&pendingSeek<audio.duration)audio.currentTime=pendingSeek;pendingSeek=0;update()});
    audio.addEventListener('timeupdate',()=>{update();if(Math.floor(audio.currentTime)%3===0)save()});
    audio.addEventListener('ended',()=>{setTrack(track+1,true)});
    audio.addEventListener('play',update);audio.addEventListener('pause',update);
    audio.addEventListener('error',()=>{setStatus('AUDIO UNAVAILABLE');desired=false;save()});
    window.addEventListener('pagehide',save);window.addEventListener('beforeunload',save);
    document.addEventListener('keydown',e=>{if(e.key==='Escape'&&opened)toggle(false)});
    const resume=desired;setTrack(track,false,pendingSeek);desired=resume;save();
    if(resume){setStatus('RESUME SOUND'); /* Respect the browser's autoplay controls. */ if(location.protocol!=='file:'){audio.play().then(()=>{setStatus('ON AIR');update()}).catch(()=>{})}}
    draw();
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount,{once:true});else mount();
})();
