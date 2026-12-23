import {ico,face} from './swing-icons.js'
import {saveResult,today,utcDay,titleDay,streak,readBook} from './swing-records.js'
const $=q=>document.querySelector(q), all=q=>[...document.querySelectorAll(q)]
const dialog=$('dialog'),game=$('#game')
const read=(key,def)=>{try{return JSON.parse(localStorage.getItem('dq-swing-v1-'+key))??def}catch{return def}}
const write=(key,value)=>{try{localStorage.setItem('dq-swing-v1-'+key,JSON.stringify(value));return true}catch{return false}}
let book=readBook(read('book',{})),level=read('level',0)===1?1:0,sound=read('sound',true)!==false,audio
window.addEventListener('storage',e=>{if(e.key==='dq-swing-v1-book'||e.key===null){book=readBook(read('book',{}));if(game&&!run)choose()}})
// Only the same-origin Swingverse page can access the game commands.
const host=window.frameElement
const track=name=>{if(host && location.hostname==='doomsdayquiz.games')parent.plausible?.('Swingverse '+name)}
const params=new URLSearchParams(host?parent.location.search:location.search)
const valid=d=>/^20\d\d-\d\d-\d\d$/.test(d)&&Number.isFinite(Date.parse(d))&&utcDay(d)===d&&d<=today()
let kind=['daily','roam'].includes(params.get('mode'))?params.get('mode'):'endless'
let keyDay=kind==='daily'&&valid(params.get('day'))?params.get('day'):null
const date=()=>keyDay||today()
if(['0','1'].includes(params.get('level')))level=Number(params.get('level'))
const levels=['Chill','Pro'],names={daily:'Daily 7',endless:'Endless',roam:'Free roam'}
const label=()=>names[kind]+(kind==='roam'?'':' · '+levels[level])
function tone(hz=600,len=.15,delay=0){
 if(!sound)return
 try{
   audio??=new AudioContext();if(audio.state==='suspended')audio.resume().catch(()=>{})
   const o=audio.createOscillator(),g=audio.createGain(),t=audio.currentTime+delay
   o.type='triangle';o.frequency.setValueAtTime(hz,t);o.frequency.exponentialRampToValueAtTime(hz*1.34,t+len*.45)
   g.gain.setValueAtTime(.07,t);g.gain.exponentialRampToValueAtTime(.001,t+len)
   o.connect(g);g.connect(audio.destination);o.start(t);o.stop(t+len)
 }catch{}
}
function modal(title,content){
 if(run&&!run.end)pause()
 $('.modal').innerHTML='<button class="close" aria-label="Close" title="Close">'+ico('close')+'</button><h2 id="modalTitle">'+title+'</h2>'+content
 $('.close').onclick=()=>dialog.close()
 if(!dialog.open)dialog.showModal()
 $('.close').focus()
}
dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
const copyBtn=label=>'<button class="smallbtn" id="copy">'+ico('share')+label+'</button><span role="status" class="copied"></span>'
function copier(value){
 $('#copy').onclick=async()=>{
   const note=$('.copied')
   try{await navigator.clipboard.writeText(value);note.textContent='Copied!';track('Copy Link')}
   catch{const f=document.createElement('textarea');f.value=value;f.readOnly=true;f.setAttribute('aria-label','Select and copy');note.replaceChildren(f);f.select()}
 }
}
function entry(best){
 return best.kind==='endless'?best.meters+' m':best.kind==='roam'?best.found+' / 5 · '+best.time.toFixed(1)+'s':best.score+' pts · '+best.time.toFixed(2)+'s'
}
$('#runs').onclick=()=>{
 if(busy)return
 const rows=Object.values(book).sort((a,b)=>b.last.day.localeCompare(a.last.day))
 modal('My runs','<p>'+streak(book)+' day streak · Saved on this browser</p>'+(rows.length?rows.map(({best:b,count,first,peak})=>'<div class="row"><strong>'+names[b.kind]+(b.kind==='roam'?'':' · '+levels[b.level])+'</strong><span>'+entry(b)+'</span></div><p>'+b.day+' · '+count+(count===1?' run':' runs')+(b.kind==='endless'?' · '+(peak||b.speed)+' km/h peak':'')+' · First '+entry(first)+(b.kind==='daily'?' <a href="'+dailyURL(b.day,b.level)+'" target="_top">Replay</a>':'')+'</p>').join(''):'<p>Finish seven rings, or end a free flight from Pause, to keep a record here.</p>')+'<a href="/swingverse/?mode=daily" target="_top" class="smallbtn">'+ico('calendar')+'Today’s challenge</a>')
}
let fullIcon=()=>{},lastIdle=0,run,world,sim,busy=false,paused=false,waiting=false,keys=new Set(),pins=new Map(),stick={x:0,y:0},last=0,debt=0,timer,frameId,hudAt=0,windowTime=0,windowFrames=0,fastWindows=0
const overlay=$('.overlay'),scene=$('#scene'),stage=$('.stage')
const meter=$('#meter'),marks=$('#marks'),arrow=$('#direction i'),range=$('#direction span')
const tapped=new Set()
const touchUI=()=>matchMedia('(pointer: coarse)').matches||innerWidth<=760
function soundBtn(){
 const b=$('#sound');b.innerHTML=ico(sound?'sound':'mute');b.title=sound?'Mute sound':'Turn sound on';b.setAttribute('aria-label',b.title)
}
function clearInput(){tapped.clear();keys.clear();pins.clear();stick={x:0,y:0};if(game)$('#stick i').style.transform='';all('[data-control]').forEach(b=>b.classList.remove('holding'))}
function iconBtn(a,l,id){return '<button class="smallbtn" id="'+id+'">'+ico(a)+l+'</button>'}
function layer(s){
 clearInput();overlay.innerHTML='<div class="panel">'+s+'</div>';overlay.hidden=false
 overlay.querySelector('button')?.focus({preventScroll:true})
}
function sync(){
 if(!host)return
 host.toggleAttribute('data-playing',game.classList.contains('playing'))
 host.toggleAttribute('data-wide',game.classList.contains('wide'))
 host.dispatchEvent(new Event('swingstate'))
}
function choose(){
 $('#direction').disabled=kind!=='roam'
 $('#direction').title=kind==='roam'?'Face nearest spark':''
 if(!busy)$('#launch span').textContent=kind==='daily'?'Play daily':kind==='roam'?'Explore':'Play now'
 $('#caption').textContent=kind==='daily'?titleDay(date())+' · 7 rings':kind==='roam'?'5 sparks · 90s bonus':'Free online · No download'
 sync()
}
function dailyURL(d,l=level){return 'https://doomsdayquiz.games/swingverse/?mode=daily&day='+d+'&level='+l}
function home(){
 cancelAnimationFrame(frameId);run=null;waiting=paused=false;clearInput();overlay.hidden=true;scene.hidden=true
 game.classList.remove('playing');$('.poster').hidden=false;$('.hud').hidden=true;choose()
 if(document.fullscreenElement)document.exitFullscreen().catch(()=>{})
 game.classList.remove('wide');fullIcon();sync()
 $('#launch').focus({preventScroll:true})
}
function help(){
 modal('Flight controls','<p><b>Hold E, the mouse or Swing</b> to throw a line. Let go as Kite rises for a boost. Race modes run forward and recast while held.</p><p><b>A / D or drag</b> to steer. Jump with Space, dive with Q. Pause with P and restart with R.</p><p><b>Free roam</b> · Use WASD or the left stick to move. Drag the sky to turn. Release and catch again to keep going. F faces a spark.</p><p><b>Chill / Pro</b> · Pro shrinks rings and shortens street recovery time. In Pro Endless three misses in a row end a flight. Scores stay separate.</p>')
}
function pause(){
 if(!run||run.end||paused)return
 paused=true;cancelAnimationFrame(frameId);sync()
 layer('<h2>Flight paused</h2><p>'+label()+' · '+Math.floor(run.dist)+' m</p><div class="actions">'+iconBtn('play','Resume','resume')+iconBtn('retry','Restart','restart')+iconBtn('home',kind==='daily'||waiting?'Leave run':'Finish','leave')+'</div>')
 $('#resume').onclick=()=>{paused=false;sync();overlay.hidden=true;last=performance.now();scene.focus({preventScroll:true});frameId=requestAnimationFrame(frame)}
 $('#restart').onclick=()=>start(run.practice)
 $('#leave').onclick=()=>{if(kind==='daily'||waiting)home();else{run.end='Flight report';finish()}}
}
function notice(msg,type='info',span=1450){
 const b=$('#hint')
 b.hidden=false;b.className=type
 b.innerHTML=face(type==='miss'?'ouch':type==='star'||type==='lift'?'wow':'smile')+'<span>'+msg+'</span>'
 clearTimeout(timer);if(span)timer=setTimeout(()=>b.hidden=true,span)
}
function showError(missingCode=false){
 $('.hud').hidden=true
 cancelAnimationFrame(frameId);run=null;busy=false;game.classList.add('playing')
 const reason=missingCode?'The city files did not load. Reconnect and reload. For offline play, let the game finish loading online first.':'This city needs WebGL 2. Close other graphics tabs, enable hardware acceleration or try a recent browser.'
 layer('<h2>Flight interrupted</h2><p>'+reason+'</p>'+iconBtn('retry','Reload','refresh')+iconBtn('home','Back','leave'))
 sync()
 $('#refresh').onclick=()=>{
   home()
   if(host)host.dispatchEvent(new Event('swingreload'))
   else location.reload()
 }
 $('#leave').onclick=home
}
async function start(practice=0){
 if(busy)return
 busy=true;cancelAnimationFrame(frameId);clearInput();tone(372)
 $('#launch').disabled=true
 sync()
 $('#launch span').textContent='Loading…'
 try{
   const day=run?.day||date(),started=today()
   if(!world){
    try{sim=await import('./swing-flight.js')}catch(err){console.error(err);showError(true);return}
    world=sim.createScene(scene)
   }
   run=sim.makeRun(kind,day,level,practice);run.started=started
   scene.hidden=false;overlay.hidden=true;game.classList.add('playing')
   $('.poster').hidden=true;$('.hud').hidden=false
   run.idle=1;waiting=true;paused=false;debt=0;last=performance.now()
   hudAt=windowTime=windowFrames=fastWindows=0
   sync()
   if(host&&!document.fullscreenElement)host.scrollIntoView({block:'nearest',behavior:'instant'})
   scene.focus({preventScroll:true})
   notice(kind==='roam'?'Five sparks · 90s for a bonus':practice?(touchUI()?'Hold Swing':'Hold E')+' · Practice ring '+practice:kind==='endless'&&level?(touchUI()?'Hold Swing':'Hold E')+' · Avoid 3 misses':touchUI()?'Hold Swing to launch':'Hold E or click & hold to launch','info',0)
   world.draw(run,.02);hud();last=performance.now()
   track(practice?'Practice start':'Launch '+kind);frameId=requestAnimationFrame(frame)
 }catch(e){console.error(e);showError()}finally{busy=false;$('#launch').disabled=false;sync()}
}
async function previewCard(item){
 const c=document.createElement('canvas'),ctx=c.getContext('2d')
 c.width=1080;c.height=720
 const ink='#101328',paper='#fff8e6',gold='#ffcf32'
 function box(x,y,w,h,col){ctx.fillStyle=col;ctx.fillRect(x,y,w,h)}
 function label(text,x,y,size,color=ink,angle=false){
   ctx.fillStyle=color;ctx.font=(angle?'italic ':'')+'900 '+size+'px Arial,sans-serif'
   ctx.fillText(text,x,y)
 }
 box(0,0,1080,720,ink);box(12,12,1056,696,paper)
 const art=new Image();art.src='/doomsdayquiz-swing-postcard.webp'
 try{await art.decode();ctx.drawImage(art,572,32,475,267)}catch{}
 box(32,32,529,267,gold)
 label('SWINGVERSE',60,120,65,ink,true)
 label('DAILY 7',60,202,74,ink,true)
 label(titleDay(item.day)+'  /  '+levels[item.level],63,265,32)
 box(32,319,1016,125,ink)
 label(item.score+' pts',60,405,71,gold,true)
 label(item.time.toFixed(2)+'s',685,405,71,paper,true)
 item.marks.forEach((m,i)=>{
   const x=32+147*i,y=467
   box(x,y,134,137,ink);box(x+5,y+5,124,127,[ink,'#ff914b',gold,'#38dbaf'][m])
   ctx.textAlign='center'
   label(String(i+1),x+67,y+65,48,m?ink:paper)
   label('★'.repeat(m)||'–',x+67,y+112,31,m?ink:paper)
   ctx.textAlign='left'
 })
 label(item.day+' UTC',33,675,38)
 label('doomsdayquiz.games/swingverse',545,675,28,ink,true)
 const png=c.toDataURL('image/png')
 modal('Daily score card','<img class="postcard" alt="Seven rings · '+entry(item)+'" src="'+png+'"><a class="smallbtn" download="swingverse-'+item.day+'-'+levels[item.level]+'.png" href="'+png+'">'+ico('install')+'Save PNG</a><p>Save this card or press and hold the picture on your phone.</p>')
}
function finish(){
 $('.hud').hidden=true;clearTimeout(timer)
 clearInput();paused=false;waiting=false
 const item=saveResult(book,run)
 const d=kind==='daily',n=run.practice
 const kept=n||write('book',book)
 const row=book['daily-'+level+'-'+run.day]
 const newBest=d&&!n&&row.count>1&&row.best===item
 const title=newBest?'Personal best!':n?['Missed it','Edge catch','Nice line','Bullseye'][item.marks[0]]:run.end
 const result=d?item.score+' pts · '+item.time.toFixed(2)+'s':item.meters+' m · '+item.score+' pts'
 const previous=n?row?.first.marks[n-1]:0
 const practiceNote=previous===undefined?'Practice · Record unavailable':n?'Ring '+n+' · First '+previous+'★ · Now '+item.marks[0]+'★'+(item.marks[0]>previous?' · Improved!':''):''
 const sub=d&&!n?'First '+row.first.score+' · Best '+row.best.score+' · '+streak(book)+' day streak':n?practiceNote:kind==='roam'?item.found+' of 5 sparks · '+item.time.toFixed(2)+'s'+(item.found===5&&item.time<=90?' · +500 bonus':''):item.speed+' km/h peak · '+item.chain+' best chain'
 const miss=item.marks.indexOf(Math.min(...item.marks))+1
 if(title==='Three misses'||title==='Street landing'||title==='Missed it'){tone(310);tone(215,.24,.13)}
 else {tone(510);tone(700,.23,.14);if(newBest||title==='Express delivery!')tone(970,.24,.29)}
 layer('<div class="resultTitle">'+face(!item.score||run.end==='Three misses'||run.end==='Street landing'?'ouch':'wow')+'<h2>'+title+'</h2></div><strong>'+result+'</strong><p>'+sub+'</p>'+
  (d&&!n?'<div class="ringlog">'+item.marks.map((m,i)=>'<button title="Practice ring '+(i+1)+'" data-try="'+(i+1)+'" aria-label="Practice ring '+(i+1)+', '+m+' stars"><b>'+(i+1)+'</b><small>'+('★'.repeat(m)||'—')+'</small></button>').join('')+'</div><p>Tap a ring to practice. '+(item.marks[miss-1]===3?'Every shot centered!':'Try ring '+miss+' next.')+'</p>':'')+
  (!kept?'<p>Storage blocked. Scores last only on this page.</p>':'')+'<div class="actions">'+iconBtn('retry',n?'Again':'Retry','again')+iconBtn('home',n?'Full run':'Menu','leave')+(n?'':copyBtn('Share'))+'</div>'+(d&&!n?iconBtn('share','Score card','card'):'')+(run.end==='Three misses'?'<p>Pass through one ring to reset the miss count.</p>':''))
 if($('#card'))$('#card').onclick=()=>previewCard(item)
 $('#again').onclick=()=>start(n)
 $('#leave').onclick=()=>n?start():home()
 all('[data-try]').forEach(b=>b.onclick=()=>start(+b.dataset.try))
 if(!n)copier('Swingverse · '+label()+' · '+result+(d?'\n'+item.marks.map(m=>['⬛','🟧','🟨','🟩'][m]).join('')+'\n'+dailyURL(run.day):'\nhttps://doomsdayquiz.games/swingverse/?mode='+kind+(kind==='endless'?'&level='+level:'')))
 if(d)choose()
 else sync()
 track(n?'Practice':'Finish '+kind)
}
function faceSpark(){
 if(kind!=='roam'||!run)return
 const p=run.motor.position,t=nearest()
 if(t)run.yaw=Math.atan2(p.x-t.x,p.z-t.z)
 hud()
}
function nearest(){
 const p=run.motor.position
 let best=null,min=Infinity
 for(let i=0;i<run.targets.length;i++){
  if(run.found.includes(i))continue
  const d=p.distanceToSquared(run.targets[i])
  if(d<min){min=d;best=run.targets[i]}
 }
 return best
}
function progressStrip(r){
 // Keep seven positions stable. Drawing stars locally avoids glyph fallback during a swing.
 if(marks.childElementCount!==7){
   marks.innerHTML='<i aria-hidden="true"></i>'.repeat(7)
   marks.setAttribute('role','img')
   marks.dataset.count='-1'
 }
 if(Number(marks.dataset.count)===r.marks.length)return
 marks.dataset.count=r.marks.length
 marks.setAttribute('aria-label',r.marks.length+' of 7 passed, '+r.marks.filter(Boolean).length+' hit')
 for(let i=0;i<7;i++)marks.children[i].className=i>=r.marks.length?'':r.marks[i]?'hit':'miss'
}
function updateText(node,value){if(node.textContent!==value)node.textContent=value}
function hud(){
 const r=run,p=r.motor.position
 updateText(meter,kind==='roam'?r.found.length+' / 5 ✦ · '+(r.clock<=90?Math.ceil(90-r.clock)+'s':'Free'):kind==='daily'?r.clock.toFixed(1)+'s · '+r.score+' pts':Math.floor(r.dist)+' m · '+r.score+' pts')
 if(kind==='daily'&&!r.practice)progressStrip(r)
 else{
   if(marks.childElementCount){marks.removeAttribute('role');marks.removeAttribute('aria-label')}
   updateText(marks,r.practice?'Ring '+r.practice:((kind==='endless'&&level)?r.inARow+'/3 × · ':'')+Math.round(r.motor.action.speed*3.6)+' km/h')
 }
 const t=kind==='roam'?nearest():r.next()
 if(!t)return
 arrow.style.transform='rotate('+Math.round((r.yaw-Math.atan2(p.x-t.x,p.z-t.z))*180/Math.PI)+'deg)'
 updateText(range,Math.ceil(p.distanceTo(t))+' m '+(p.y>t.y+9?'↓':p.y<t.y-9?'↥':''))
}
function has(code){
 if(keys.has(code)||tapped.has(code))return true
 for(const pin of pins.values())if(pin.type===code)return true
 return false
}
function sampling(dt){
 // Use sustained pressure instead of counting unrelated slow frames across runs.
 if(dt<=0)return
 windowTime+=dt;windowFrames++
 if(windowTime<1)return
 const fps=windowFrames/windowTime
 if(fps<49)world.quality(fps<34?-.17:-.085)
 if(fps>=59){if(++fastWindows===5){world.quality(.085);fastWindows=0}}
 else fastWindows=0
 windowTime=windowFrames=0
}
function frame(now){
 if(!run||run.end||paused)return
 frameId=requestAnimationFrame(frame)
 const dt=Math.max(0,Math.min(.2,(now-last)*.001));last=now
 const grip=has('KeyE')||has('grip'),jump=has('Space')||has('jump'),dive=has('KeyQ')||has('dive')
 const forward=+has('KeyW')-has('KeyS')+stick.y
 let side=+has('KeyD')-has('KeyA')+stick.x
 for(const pin of pins.values())if(pin.type==='grip'){side+=pin.lean||0;break}
 if(waiting){
  if(!grip&&!jump&&!forward&&!side&&!dive){if(now-lastIdle>50){run.idle=now/1000;world.draw(run,.05);lastIdle=now}return}
  run.idle=0
  waiting=false;notice('Up you go!','lift');tone(460)
 }
 sampling(dt)
 debt+=dt
 if(debt>=sim.STEP)tapped.clear()
 while(debt>=sim.STEP){
  if(kind==='roam')run.yaw+=(+has('ArrowLeft')-has('ArrowRight'))*sim.STEP*2
  run.step({x:Math.max(-1,Math.min(1,side)),y:forward||(kind==='roam'&&grip&&!side?1:0),grip,jump,dive});debt-=sim.STEP
 }
 if(run.events.length){
   const {msg,type}=run.events.at(-1);run.events.length=0
   notice(msg,type,980);tone(type==='miss'?165:type==='star'?795:512)
 }
 if(run.end){cancelAnimationFrame(frameId);world.draw(run,dt);finish();return}
 world.draw(run,dt,debt/sim.STEP)
 if(now>=hudAt){
  hud();hudAt=now+33
 }
}
if(game){
 choose();soundBtn()
 $('#launch').onclick=()=>start()
 if(!host)window.location.replace('/swingverse/'+location.search)
 $('#sound').onclick=()=>{sound=!sound;write('sound',sound);soundBtn();tone()}
 $('#direction').onclick=faceSpark
 $('#help').onclick=help;$('#pause').onclick=pause
 fullIcon=()=>{
  const open=!!document.fullscreenElement||game.classList.contains('wide')
  const b=$('#full');b.innerHTML=ico(open?'exit':'full');b.title=open?'Exit full screen':'Full screen';b.setAttribute('aria-label',b.title)
 }
 document.addEventListener('fullscreenchange',fullIcon)
 $('#full').onclick=async()=>{
  if(document.fullscreenElement)await document.exitFullscreen()
  else if(game.classList.contains('wide'))game.classList.remove('wide')
  else try{await game.requestFullscreen()}catch{game.classList.add('wide')}
  fullIcon();sync()
 }
 window.addEventListener('keydown',e=>{
  if(!run||dialog.open||run.end||e.ctrlKey||e.metaKey||e.altKey)return
  if(e.code==='Space'&&e.target.closest?.('button,a,summary'))return
  if(e.code==='KeyP'||e.code==='Escape'){if(e.repeat)return;if(paused)$('#resume')?.click();else pause();return}
  if(paused)return
  if(e.code==='KeyR'&&!e.repeat){start(run.practice);return}
  if(e.code==='KeyF'&&kind==='roam')faceSpark()
  if(['Space','ArrowLeft','ArrowRight'].includes(e.code))e.preventDefault()
  if(!e.repeat&&['KeyE','Space','KeyQ'].includes(e.code))tapped.add(e.code)
  keys.add(e.code)
 })
 window.addEventListener('keyup',e=>keys.delete(e.code))
 window.addEventListener('blur',()=>{if(run&&!waiting)pause();clearInput()})
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&run&&!waiting)pause();if(!document.hidden&&!run)choose()})
 scene.addEventListener('webglcontextlost',e=>{e.preventDefault();world?.dispose();world=null;if(run)showError()})
 stage.onpointerdown=e=>{
  if(!run||paused||run.end||e.target.closest('.tools,.overlay,#direction:enabled'))return
  const b=e.target.closest('[data-control],#stick')
  const type=b?.dataset.control||(b?'stick':kind==='roam'&&e.pointerType!=='mouse'?'turn':e.button===2?'turn':'grip')
  if(type==='jump'||type==='grip'||type==='dive')tapped.add(type)
  pins.set(e.pointerId,{type,x:e.clientX,y:e.clientY,b})
  if(b)b.classList.add('holding')
  stage.setPointerCapture(e.pointerId);e.preventDefault()
 }
 stage.oncontextmenu=e=>{if(run&&!run.end)e.preventDefault()}
 stage.onpointermove=e=>{
  const pin=pins.get(e.pointerId);if(!pin||!run)return
  const dx=e.clientX-pin.x,dy=e.clientY-pin.y
  if(pin.type==='stick'){
   const l=Math.max(26,Math.hypot(dx,dy));stick={x:dx/l,y:-dy/l}
   $('#stick i').style.transform='translate('+stick.x*24+'px,'+(-stick.y*24)+'px)'
  }else if(pin.type==='turn'&&kind==='roam'){run.yaw-=dx*.009;pin.x=e.clientX}
  else if(pin.type==='grip')pin.lean=dx/93
 }
 stage.onpointerup=stage.onpointercancel=stage.onlostpointercapture=e=>{
  const pin=pins.get(e.pointerId)
  if(!pin)return
  pins.delete(e.pointerId)
  for(const other of pins.values())if(other.type===pin.type)return
  if(pin.type==='stick'){stick={x:0,y:0};$('#stick i').style.transform=''}
  if(e.type==='pointercancel')tapped.delete(pin.type)
  pin.b?.classList.remove('holding')
 }
 let resizeFrame
 window.addEventListener('resize',()=>{
   if(!run&&!busy){choose();return}
   cancelAnimationFrame(resizeFrame)
   resizeFrame=requestAnimationFrame(()=>{
     if(!run||document.fullscreenElement||game.classList.contains('wide')||dialog.open)return
     const b=stage.getBoundingClientRect()
     if(b.bottom>0&&b.top<innerHeight&&(b.top<0||b.bottom>innerHeight)){
       stage.scrollIntoView({block:'nearest',behavior:'instant'})
     }
   })
 })
 // Expose only menu commands. Never replace an active run from the parent.
 window.swingPlayer={
   state:()=>({kind,level,locked:busy||!!run||game.classList.contains('playing'),day:date(),
     phase:busy?'loading':run?.end?run.practice?'practice':'result':!run?'idle':paused?'paused':'active'}),
   showRuns(){if(!busy)$('#runs').click()},
   setMode(mode){
     if(this.state().locked||!Object.prototype.hasOwnProperty.call(names,mode))return
     kind=mode;keyDay=null;choose()
   },
   setLevel(value){
     if(this.state().locked||kind==='roam'||![0,1].includes(value))return
     level=value;write('level',level);choose()
   },
   suspend(){if(run&&!waiting&&!run.end)pause()}
 }
 $('#launch').disabled=false
 sync()
 let lastDay=today()
 setInterval(()=>{if(!run&&!busy&&kind==='daily'&&lastDay!==today()){lastDay=today();choose()}},10000)
}
