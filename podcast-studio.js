/* PsicoTeca — independent full podcast view, using the original persistent audio. */
(()=>{
'use strict';
if(window.PsicoPodcastStudio)return;
const q=(s,r=document)=>r.querySelector(s),all=(s,r=document)=>[...r.querySelectorAll(s)],clock=v=>{const n=Math.max(0,Math.floor(Number(v)||0));return (Math.floor(n/60))+':'+String(n%60).padStart(2,'0')};
let track=null,dialog=null,media=null,context=null,source=null,analyser=null,stream=null,bins=null,frame=0,active=-1,cues=[],request=0,follow=true,returnFocus=null,seekDrag=false,lastDraw=0,energy=0,silentGain=null,lastSignal=0,peaks=null,peakToken=0,subjectColor='#ab98ed',baseHistory=null,leaving=false;
const HISTORY='psicoPodcastStudio',attached=new WeakSet(),cache=new Map(),reduced=matchMedia('(prefers-reduced-motion: reduce)');
const podcastMotion=()=>!reduced.matches&&window.PsicoMotion?.enabled?.()!==false;
const motionNodes=new Map();
function pulse(node,frames,ms=180){if(!node||!podcastMotion()||document.hidden||!node.animate)return;motionNodes.get(node)?.cancel();const anim=node.animate(frames,{duration:ms,easing:'cubic-bezier(.2,.8,.2,1)'});motionNodes.set(node,anim);const end=()=>{if(motionNodes.get(node)===anim)motionNodes.delete(node)};anim.addEventListener('finish',end,{once:true});anim.addEventListener('cancel',end,{once:true})}
function stopMotion(){for(const a of motionNodes.values())a.cancel();motionNodes.clear()}
if(typeof MutationObserver!=='undefined'&&document.documentElement)new MutationObserver(()=>{if(!podcastMotion()){stopMotion();if(frame)cancelAnimationFrame(frame);frame=0;}repaint()}).observe(document.documentElement,{attributes:true,attributeFilter:['data-ps-motion']});
reduced.addEventListener?.('change',()=>{if(!podcastMotion())stopMotion();repaint()});
const audio=()=>q('#audioPlayer'),hasAudio=()=>!!(audio()&&(audio().currentSrc||audio().getAttribute('src')));
function announce(name,detail){window.dispatchEvent(new CustomEvent(name,{detail}))}
function text(el,value){if(el&&el.textContent!==String(value))el.textContent=value}
function time(value){const p=value.replace(',','.').split(':').map(Number);if(p.length<2||p.length>3||p.some(n=>!Number.isFinite(n)))return NaN;return p.reduce((a,b)=>a*60+b,0)}
function parseTranscript(input){
 const blocks=String(input).replace(/^\uFEFF/,'').replace(/\r\n?/g,'\n').split(/\n\s*\n/),out=[];
 for(const block of blocks){const lines=block.split('\n'),idx=lines.findIndex(x=>x.includes('-->'));if(idx<0)continue;
 const m=lines[idx].match(/^\s*((?:\d{1,3}:)?\d{2}:\d{2}[.,]\d{1,3})\s*-->\s*((?:\d{1,3}:)?\d{2}:\d{2}[.,]\d{1,3})/);if(!m)continue;
 const start=time(m[1]),end=time(m[2]);if(!Number.isFinite(start)||!Number.isFinite(end)||start<0||end<=start)continue;
 let raw=lines.slice(idx+1).join(' ').trim(),speaker='';const voice=raw.match(/^<v(?:\.[^\s>]+)*\s+([^>]+)>/i);
 if(voice){speaker=voice[1].trim();raw=raw.slice(voice[0].length)}
 else{const prefix=raw.match(/^\[([^\]]{1,60})\]\s*:?\s*/)||raw.match(/^((?:Apresentador[a]?|Locutor[a]?|Pessoa|Voz|Speaker|Host|Convidad[oa]|[AB])(?:\s+\d+)?):\s*/i);if(prefix){speaker=prefix[1].trim();raw=raw.slice(prefix[0].length)}}
 const value=raw.replace(/<[^>]*>/g,'').replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&nbsp;/g,' ').trim();
 if(value)out.push({start,end,speaker:speaker.slice(0,60),text:value.slice(0,4000)});
 if(out.length>=10000)break;
 }
 return out.sort((a,b)=>a.start-b.start||a.end-b.end)
}
function owner(){try{return window.uentzoulAIAuth?.user?.()?.id||'guest'}catch(_){return'guest'}}
function localKey(t){return 'psico_podcast_transcript_v1:'+owner()+':'+encodeURIComponent(t.src||t.key)}
function trackFrom(d){return {title:String(d.title||'Podcast'),subjectName:String(d.subjectName||'PsicoTeca'),subject:String(d.subject||''),index:Number(d.index)||0,src:String(d.src||''),key:String(d.key||d.subject+':'+d.index),transcriptUrl:typeof d.transcriptUrl==='string'?d.transcriptUrl:''}}
function sourceUrl(t){
 if(t.transcriptUrl){try{const u=new URL(t.transcriptUrl,location.href);if(u.origin===location.origin||u.origin==='https://swseibmqoetnuctxyusj.supabase.co')return u.href}catch(_){}}
 try{const filename=new URL(t.src).pathname.split('/').pop().replace(/\.[^.]+$/,'');if(/^[\w-]+$/.test(t.subject)&&/^[\w-]+$/.test(filename))return './transcricoes/'+t.subject+'/'+filename+'.vtt'}catch(_){}return ''
}
async function loadTranscript(){
 const t=track,token=++request;active=-1;cues=[];if(!t||!dialog)return;
 const key=localKey(t);let local=cache.get(key);if(!local)try{local=localStorage.getItem(key)}catch(_){}
 if(local){cues=parseTranscript(local);if(cues.length){renderCues('Transcrição importada neste navegador.');return}}
 dialog.classList.remove('pst-has-cues');text(q('#pstTranscriptState'),'Carregando transcrição…');q('#pstCues').replaceChildren();
 const url=sourceUrl(t);
 if(url)try{const res=await fetch(url,{cache:'no-cache'});if(res.ok&&!/text\/html/i.test(res.headers.get('content-type')||'')){const raw=await res.text();if(raw.length<=2000000){const rows=parseTranscript(raw);if(token!==request)return;if(rows.length){cues=rows;renderCues('Transcrição do episódio');return}}}}catch(_){}
 if(token!==request)return;renderCues('Transcrição ainda não publicada para este episódio.');
}
function setFollow(value){follow=!!value;const synced=q('#pstFollow'),complete=q('#pstComplete');synced?.setAttribute('aria-pressed',String(follow));complete?.setAttribute('aria-pressed',String(!follow));dialog?.classList.toggle('pst-reading',!follow);if(follow&&active>=0)scrollCue(active)}
function renderCues(status){
 const list=q('#pstCues');if(!list)return;list.replaceChildren();text(q('#pstTranscriptState'),status);dialog.classList.toggle('pst-has-cues',cues.length>0);active=-1;
 if(!cues.length){const empty=document.createElement('div');empty.className='pst-empty';const h=document.createElement('strong');h.textContent='Acompanhe o podcast no seu ritmo.';const p=document.createElement('p');p.textContent='Quando uma transcrição sincronizada estiver disponível, as falas serão destacadas automaticamente. Você também pode importar um arquivo VTT ou SRT.';empty.append(h,p);list.append(empty);return}
 const speakers=[...new Set(cues.map(c=>c.speaker).filter(Boolean))],frag=document.createDocumentFragment();
 cues.forEach((c,i)=>{const b=document.createElement('button');b.type='button';b.className='pst-cue';b.dataset.i=String(i);b.dataset.voice=c.speaker?String(Math.max(0,speakers.indexOf(c.speaker))%2):'unknown';const label=document.createElement('small');label.textContent=(c.speaker?c.speaker+' · ':'')+clock(c.start);const p=document.createElement('span');p.textContent=c.text;b.append(label,p);b.onclick=()=>{const a=audio();if(a&&Number.isFinite(a.duration)){a.currentTime=Math.min(c.start,a.duration);setFollow(true);sync()}};frag.append(b)});
 list.append(frag);sync()
}
function importFile(f){const t=track;if(!f||!t)return;if(f.size>2000000){text(q('#pstTranscriptState'),'Arquivo acima do limite de 2 MB.');return}f.text().then(raw=>{if(t!==track)return;const rows=parseTranscript(raw);if(!rows.length){text(q('#pstTranscriptState'),'Arquivo inválido. Use VTT ou SRT com tempos.');return}request++;const key=localKey(t);cache.set(key,raw);let saved=true;try{localStorage.setItem(key,raw)}catch(_){saved=false}cues=rows;renderCues(saved?'Transcrição importada neste navegador.':'Transcrição disponível apenas nesta sessão.')}).catch(()=>text(q('#pstTranscriptState'),'Não foi possível abrir o arquivo.'))}
function build(){
 if(dialog)return;
 dialog=document.createElement('dialog');dialog.id='psPodcastStudio';dialog.className='pst-studio';dialog.setAttribute('aria-label','Player de podcast ampliado');
 dialog.innerHTML='<header class="pst-top"><div class="pst-top-brand"><button id="pstClose" class="pst-return" type="button" title="Voltar aos podcasts" aria-label="Voltar aos podcasts"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 5-7 7 7 7M5 12h14"/></svg><span>Voltar</span></button><div class="pst-brand-lockup"><span class="pst-brand">PsicoTeca</span><span class="pst-kicker"> / Podcasts</span></div></div><div class="pst-top-actions"><button id="pstMin" type="button" title="Minimizar e continuar ouvindo" aria-label="Minimizar player"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 19h14M7 5l5 5 5-5M12 10V3"/></svg><span>Minimizar</span></button></div></header><main class="pst-layout"><section class="pst-left"><div class="pst-art"><canvas id="pstSpectrum" aria-label="Ondas circulares de áudio" role="img"></canvas><div class="pst-disc" aria-hidden="true"><span>Ψ</span></div></div><div class="pst-meta"><p id="pstSubject" class="pst-kicker"></p><h2 id="pstTitle">Podcast</h2><p class="pst-analysis" id="pstAnalysis">Visualização circular</p></div><div class="pst-player"><input type="range" min="0" max="1000" value="0" id="pstSeek" aria-label="Posição no episódio"><div class="pst-times"><span id="pstElapsed">0:00</span><span id="pstDuration">--:--</span></div><div class="pst-controls"><button id="pstBack" aria-label="Voltar dez segundos">−10</button><button id="pstPlay" class="pst-primary" aria-label="Reproduzir">▶</button><button id="pstForward" aria-label="Avançar dez segundos">+10</button></div><label class="pst-speed">Velocidade <select id="pstSpeed" aria-label="Velocidade de reprodução"><option value="0.5">0,5×</option><option value="0.75">0,75×</option><option value="1">1×</option><option value="1.25">1,25×</option><option value="1.5">1,5×</option><option value="1.75">1,75×</option><option value="2">2×</option></select></label></div></section><section class="pst-right"><header class="pst-transcript-head"><div><h2>Transcrição</h2><p id="pstTranscriptState" role="status">Carregando…</p></div><button id="pstMobileOptions" class="pst-mobile-options" type="button" aria-label="Opções do podcast" aria-expanded="false" aria-controls="pstTranscriptOptions">⋯</button><div class="pst-transcript-actions" id="pstTranscriptOptions"><button id="pstComplete" aria-pressed="false" title="Ler a transcrição integral sem rolagem automática">Completa</button><button id="pstFollow" aria-pressed="true" title="Acompanhar as falas no tempo do áudio">Sincronizada</button><button id="pstImport" title="Importar legenda VTT ou SRT">Importar</button><input hidden type="file" accept=".vtt,.srt,text/vtt,application/x-subrip,text/plain" id="pstFile"></div></header><div id="pstCues" class="pst-cues" tabindex="0" aria-label="Falas do podcast"></div></section></main>';
 document.body.append(dialog);
 q('#pstMin').onclick=()=>close();q('#pstClose').onclick=()=>close();dialog.addEventListener('cancel',e=>{e.preventDefault();close()});
 q('#pstPlay').onclick=()=>{const a=audio();if(!a||!hasAudio())return;if(a.paused){resumeAnalysis();a.play().catch(()=>{})}else a.pause();sync()};
 q('#pstBack').onclick=()=>jump(-10);q('#pstForward').onclick=()=>jump(10);
 q('#pstSeek').oninput=e=>{seekDrag=true;const a=audio();if(a&&Number.isFinite(a.duration))text(q('#pstElapsed'),clock(a.duration*Number(e.target.value)/1000))};
 q('#pstSeek').onchange=e=>{const a=audio();if(a&&Number.isFinite(a.duration))a.currentTime=a.duration*Number(e.target.value)/1000;seekDrag=false;sync()};
 q('#pstSpeed').onchange=e=>{const a=audio();if(a)a.playbackRate=Number(e.target.value)||1;const main=q('#psSpeed');if(main){main.value=e.target.value;main.dispatchEvent(new Event('change',{bubbles:true}))}sync()};
 q('#pstFollow').onclick=()=>{setFollow(true);setMobileOptions(false)};q('#pstComplete').onclick=()=>{setFollow(false);setMobileOptions(false)};
 q('#pstMobileOptions').onclick=()=>setMobileOptions(!dialog.classList.contains('pst-options-open'));
 q('#pstCues').addEventListener('wheel',()=>setFollow(false),{passive:true});
 q('#pstCues').addEventListener('touchmove',()=>setFollow(false),{passive:true});
 q('#pstImport').onclick=()=>{q('#pstFile').click();setMobileOptions(false)};q('#pstFile').onchange=e=>{importFile(e.target.files?.[0]);e.target.value=''};
}
function setMobileOptions(value){dialog?.classList.toggle('pst-options-open',!!value);q('#pstMobileOptions')?.setAttribute('aria-expanded',String(!!value))}
function jump(delta){const a=audio();if(!a)return;const end=Number.isFinite(a.duration)?a.duration:Infinity;a.currentTime=Math.max(0,Math.min(end,(a.currentTime||0)+delta));sync()}
function scrollCue(i){const list=q('#pstCues'),el=q('[data-i="'+i+'"]',list);if(!el)return;const target=list.scrollTop+el.getBoundingClientRect().top-list.getBoundingClientRect().top-(list.clientHeight-el.offsetHeight)/2;list.scrollTo({top:Math.max(0,target),behavior:podcastMotion()?'smooth':'auto'})}
function sync(){
 if(!dialog?.open)return;const a=audio();if(!a)return;const duration=Number.isFinite(a.duration)&&a.duration>0?a.duration:0,t=a.currentTime||0;
 text(q('#pstTitle'),track?.title||'Podcast');text(q('#pstSubject'),track?.subjectName||'PsicoTeca');text(q('#pstElapsed'),clock(t));text(q('#pstDuration'),duration?clock(duration):'--:--');dialog.classList.toggle('pst-playing',!a.paused&&!a.ended);const p=q('#pstPlay');p.textContent=a.paused?'▶':'Ⅱ';p.setAttribute('aria-label',a.paused?'Reproduzir':'Pausar');q('#pstSpeed').value=String(a.playbackRate||1);if(!seekDrag){q('#pstSeek').value=duration?Math.round(t/duration*1000):0;q('#pstSeek').disabled=!duration}
 let next=-1;for(let i=0;i<cues.length&&cues[i].start<=t;i++)if(t<cues[i].end)next=i;
 if(active!==next){if(active>=0){const old=q('[data-i="'+active+'"]',q('#pstCues'));old?.classList.remove('current');old?.removeAttribute('aria-current')}active=next;if(next>=0){const row=q('[data-i="'+next+'"]',q('#pstCues'));row?.classList.add('current');row?.setAttribute('aria-current','true');pulse(row,[{opacity:.76},{opacity:1}],180);if(follow)scrollCue(next)}}
}
function detachAnalysis(){try{source?.disconnect();analyser?.disconnect();silentGain?.disconnect()}catch(_){}source=null;analyser=null;silentGain=null;stream=null;bins=null;energy=0;lastSignal=0}
async function loadPeaks(){
 const token=++peakToken,t=track;peaks=null;
 const url=t&&sourceUrl(t);if(!url)return;
 try{const res=await fetch(url.replace(/\.vtt(?:\?.*)?$/,'.peaks.json'),{cache:'no-cache'});if(!res.ok)return;const data=await res.json();if(token===peakToken&&Number.isFinite(data.step)&&data.step>0&&Array.isArray(data.values)&&data.values.length<200000&&data.values.every(v=>Number.isFinite(v)&&v>=0&&v<=1))peaks=data}catch(_){}
}
function resumeAnalysis(){
 const a=audio();if(!a||!hasAudio())return;
 try{
  const AC=window.AudioContext||window.webkitAudioContext,capture=a.captureStream||a.mozCaptureStream;if(!AC||!capture)return;
  if(!context)context=new AC();if(context.state==='suspended')void context.resume().catch(()=>{});
  if(analyser&&stream?.getAudioTracks().some(t=>t.readyState==='live'&&!t.muted))return;
  if(stream&&!analyser&&stream.getAudioTracks().length===0)return;
  detachAnalysis();const candidate=capture.call(a);stream=candidate;
  const connect=()=>{if(stream!==candidate||analyser||!candidate.getAudioTracks().some(t=>t.readyState==='live'))return;try{source=context.createMediaStreamSource(candidate);analyser=context.createAnalyser();analyser.fftSize=512;analyser.smoothingTimeConstant=.82;silentGain=context.createGain();silentGain.gain.value=0;source.connect(analyser);analyser.connect(silentGain);silentGain.connect(context.destination);bins=new Uint8Array(analyser.frequencyBinCount)}catch(_){detachAnalysis()}};
  candidate.addEventListener('addtrack',connect);connect();
 }catch(_){detachAnalysis()}
}
// Cache geometry and smooth samples independently of display refresh rate.
const waveStates=new WeakMap(),compactWave=matchMedia('(max-width:760px)');
let lastSample=0;
function smoothWave(previous,target,dt){const tau=target>previous?75:145;return previous+(target-previous)*(1-Math.exp(-Math.max(0,Math.min(dt,100))/tau))}
function interpolatedPeak(data,t){
 if(!data?.values?.length||!(data.step>0))return 0;
 const p=Math.max(0,t/data.step),i=Math.min(data.values.length-1,Math.floor(p)),j=Math.min(i+1,data.values.length-1);
 return data.values[i]+(data.values[j]-data.values[i])*Math.min(1,p-Math.floor(p))
}
function waveState(cv,w,h,n){
 let s=waveStates.get(cv);if(s&&s.w===w&&s.h===h&&s.n===n)return s;
 const cos=new Float32Array(n),sin=new Float32Array(n),values=new Float32Array(n);
 for(let i=0;i<n;i++){const angle=i/n*Math.PI*2-Math.PI/2;cos[i]=Math.cos(angle);sin[i]=Math.sin(angle)}
 s={w,h,n,cos,sin,values,last:0};waveStates.set(cv,s);return s
}
function draw(cv,now,playing){
 if(!cv||!cv.clientWidth||!cv.clientHeight)return false;
 const economy=document.documentElement.dataset.psQuality==='performance';
 const w=cv.clientWidth,h=cv.clientHeight,d=Math.min(economy?1:compactWave.matches?1.5:2,devicePixelRatio||1),pw=Math.round(w*d),ph=Math.round(h*d);
 if(cv.width!==pw||cv.height!==ph){cv.width=pw;cv.height=ph}
 const g=cv.getContext('2d');if(!g)return false;
 const n=economy?44:compactWave.matches?56:96,s=waveState(cv,w,h,n),dt=s.last?Math.min(100,Math.max(0,now-s.last)):16.7;s.last=now;
 const c=Math.min(w,h),r=c*.31,base=r+c*.026,a=audio(),peak=playing?interpolatedPeak(peaks,a?.currentTime||0):0,live=playing&&bins&&lastSignal>0&&now-lastSignal<400;
 g.setTransform(d,0,0,d,0,0);g.clearRect(0,0,w,h);g.lineCap='round';g.strokeStyle=subjectColor;g.lineWidth=Math.max(1.25,c*.0065);
 // One batched path for all rays instead of a separate canvas stroke per ray.
 g.globalAlpha=.84;g.beginPath();let settling=false;const motionOn=podcastMotion();
 for(let i=0;i<n;i++){
  const f=(1+Math.min(i,n-i)*1.5),lo=bins?Math.min(bins.length-1,Math.floor(f)):0,hi=bins?Math.min(bins.length-1,lo+1):0;
  const raw=!playing?0:live?(bins[lo]+(bins[hi]-bins[lo])*(f-Math.floor(f)))/255:peaks?peak:0;
  const target=Math.min(1,Math.pow(Math.max(0,raw),.72));
  const value=!motionOn?0:smoothWave(s.values[i],target,dt);s.values[i]=value;if(value>.005)settling=true;
  const length=Math.max(2,c*.014+value*c*.15),x=s.cos[i],y=s.sin[i];
  g.moveTo(w/2+x*base,h/2+y*base);g.lineTo(w/2+x*(base+length),h/2+y*(base+length))
 }
 g.stroke();g.globalAlpha=.65;g.lineWidth=1;g.beginPath();g.arc(w/2,h/2,r,0,2*Math.PI);g.stroke();g.globalAlpha=1;
 return settling
}
function animate(now){
 frame=0;if(document.hidden)return;
 if(document.documentElement.dataset.psQuality==='performance'&&now-lastDraw<32&&podcastMotion()){
  frame=requestAnimationFrame(animate);return
 }
 lastDraw=now;
 const cv=dialog?.open?q('#pstSpectrum'):q('#psRadialWave');
 if(!cv?.offsetWidth)return;
 const a=audio(),playing=!!a&&!a.paused&&!a.ended;
 // The analyser can run at 30 Hz while the display interpolates at each animation frame.
 if(playing&&analyser&&bins&&context?.state==='running'&&now-lastSample>=30){lastSample=now;analyser.getByteFrequencyData(bins);energy=bins.some(x=>x>4)?1:0;if(energy)lastSignal=now}
 const settling=draw(cv,now,playing);
 text(q('#pstAnalysis'),playing?(now-lastSignal<400&&lastSignal>0?'Espectro do áudio em reprodução':peaks?'Ondas sincronizadas ao áudio':'Análise de áudio indisponível · visualizador em repouso'):'Reprodução pausada');
 if((playing||settling)&&podcastMotion())frame=requestAnimationFrame(animate)
}
function repaint(){if(!frame&&!document.hidden&&(dialog?.open||q('#psRadialWave')))frame=requestAnimationFrame(animate)}
function attach(){const a=audio();if(!a||a===media)return;media=a;if(attached.has(a))return;attached.add(a);for(const type of ['play','playing','pause','timeupdate','durationchange','ratechange','seeked','ended','loadedmetadata','emptied'])a.addEventListener(type,()=>{if(type==='emptied')detachAnalysis();if(type==='playing'||type==='loadedmetadata'||type==='play')resumeAnalysis();const b=q('#psStudioOpen');if(b)b.disabled=!track||!hasAudio();sync();repaint()});}
function open(){if(!track||!hasAudio())return false;build();attach();dialog.style.setProperty('--pst-accent',subjectColor);if(!dialog.open){returnFocus=document.activeElement;baseHistory=history.state?{...history.state}:{};delete baseHistory[HISTORY];if(!history.state?.[HISTORY])try{history.pushState({...baseHistory,[HISTORY]:track.key},'',location.href)}catch(_){}leaving=false;setMobileOptions(false);dialog.showModal();pulse(q('.pst-top',dialog),[{opacity:.65},{opacity:1}],160);pulse(q('.pst-meta',dialog),[{opacity:.7,translate:'0 3px'},{opacity:1,translate:'0 0'}],220);document.documentElement.classList.add('pst-open');announce('pm:podcast-minimized',{value:false});setFollow(true);void loadTranscript()}resumeAnalysis();sync();repaint();return true}
function finishClose(){if(!dialog?.open)return;stopMotion();dialog.close();leaving=false;document.documentElement.classList.remove('pst-open');announce('pm:podcast-minimized',{value:true});if(returnFocus?.isConnected)returnFocus.focus({preventScroll:true});repaint()}
function close(){if(!dialog?.open||leaving)return;if(history.state?.[HISTORY]){leaving=true;history.back()}else finishClose()}
function sameRoute(a,b){return !!a&&!!b&&a.semester===b.semester&&JSON.stringify(a.screen||null)===JSON.stringify(b.screen||null)&&JSON.stringify(a.agenda||null)===JSON.stringify(b.agenda||null)&&JSON.stringify(a.chat||null)===JSON.stringify(b.chat||null)}
function handlePopState(event){const state=event.state;if(dialog?.open){if(state?.[HISTORY]===track?.key)return true;const same=sameRoute(baseHistory,state);finishClose();return same}if(state?.[HISTORY]){if(track?.key===state[HISTORY]&&hasAudio()){open();return true}try{const clean={...state};delete clean[HISTORY];history.replaceState(clean,'',location.href)}catch(_){} }return false}
function update(){attach();const b=q('#psStudioOpen');if(b){const disabled=!track||!hasAudio();if(b.disabled!==disabled)b.disabled=disabled}repaint()}
let updateFrame=0;function queueUpdate(){if(updateFrame||document.hidden)return;updateFrame=requestAnimationFrame(()=>{updateFrame=0;update()})}
window.addEventListener('pm:podcast-selected',e=>{const prev=track;track=trackFrom(e.detail||{});const colors={tcc:'#92aef0',familia:'#e6af86',meta:'#be9de8',grupos:'#89c8b0',social:'#e39da8',avaliacao:'#8ebfdf'};subjectColor=colors[track.subject]||'#ab98ed';if(dialog){dialog.style.setProperty('--pst-accent',subjectColor);if(dialog.open&&prev?.key!==track.key)void loadTranscript()}if(prev?.key!==track.key){detachAnalysis();void loadPeaks()}requestAnimationFrame(update)});
document.addEventListener('click',e=>{const b=e.target.closest('#psStudioOpen,#psStudioMin');if(!b)return;if(b.id==='psStudioOpen')open();else announce('pm:podcast-minimized',{value:true});});
function start(){document.documentElement.classList.add('pst-ready');attach();const main=q('#main');if(main)new MutationObserver(queueUpdate).observe(main,{childList:true,subtree:true});new MutationObserver(queueUpdate).observe(document.body,{childList:true});window.addEventListener('resize',repaint);document.addEventListener('visibilitychange',()=>{if(document.hidden){if(frame)cancelAnimationFrame(frame);frame=0}else{lastSample=0;queueUpdate()}});update()}
window.PsicoPodcastStudio=Object.freeze({open,close,handlePopState,parseTranscript});
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();
