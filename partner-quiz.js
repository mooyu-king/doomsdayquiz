import {read,save,modal,report,toast,track,copy} from './support.js'
import {esc,icon,btn} from './icons.js'
import {evaluate,normalize} from './judge.js'
import {stats,day,deck,challenge,shuffle,cycle} from './engine.js'

const $=s=>document.querySelector(s),stage=$('#stage'),box=$('#board')
const rare=stage.dataset.game==='rare',bank=JSON.parse($('#bank').textContent)
const names=rare?{rare:'Daily 7',practice:'Practice'}:{classic:'Classic',hard:'Hard',daily:'Daily 7'}
const gfx={classic:'bolt',hard:'fire',daily:'calendar',rare:'gem',practice:'pen'}
const daily=m=>m==='rare'||m==='daily'
const title=rare?'Marvel Krillion':'DoomsdayQuiz'
const invite=challenge(location.hash,rare)
let s,key,questions,confirmKey='',audio,enabled=read('sound',false),loaded=false
function start(m,seed,target=null,review=null,replay=false){
 const use=seed??(daily(m)?day():read('typed-pack:v2:'+m,0))
 key='typed:v2:'+m+':'+(daily(m)?use:'set')+(target===null?'':':duel:'+use+':'+target)
 const old=read(key,null)
 s={mode:m,seed:use,target,rows:[],done:false,reveal:false,assist:false,review,replay,first:null}
 if(!replay&&!review&&old?.mode===m&&old.seed===use&&Array.isArray(old.rows)&&old.target===target&&Number.isSafeInteger(old.seed)&&old.rows.length<=7&&old.seed>=0)s=old
 if(replay){s.first=old?.first||null;s.replay=!!s.first&&!review}
 questions=deck(bank,m,s.seed)
 if(review)questions=review.map(id=>questions.find(x=>x.id===id))
 if(!daily(m)&&target===null&&!review)save('typed-pack:v2:'+m,s.seed)
 if(!review)save(rare?'rare-mode':'typed-mode',m)
 render()
}
function remember(){
 if(!s.review&&!save(key,s))toast('Storage unavailable. Keep this tab open.')
}
function tone(win){
 if(!enabled)return
 try{audio??=new AudioContext();audio.resume()
 const a=audio.currentTime
 ;(win?[520,660,880]:[310,235]).forEach((f,i)=>{
 const o=audio.createOscillator(),g=audio.createGain();o.frequency.value=f;o.connect(g);g.connect(audio.destination)
 const t=a+i*.074;g.gain.setValueAtTime(.045,t);g.gain.exponentialRampToValueAtTime(.0001,t+.19);o.start(t);o.stop(t+.2)
 })}catch{toast('Sound unavailable in this browser.')}
}
function updateSound(){
 const b=$('[data-do=sound]');b.innerHTML=icon(enabled?'sound':'mute');b.ariaLabel=b.title=enabled?'Mute effects':'Enable sound effects';b.setAttribute('aria-pressed',String(enabled))
}
const label=()=>rare?'Krillion · '+names[s.mode]:names[s.mode]
const ref=i=>label()+' / '+s.seed+' / '+questions[i].id
const count=()=>questions.length*(rare?100:1)
const score=()=>stats(s.rows).total+'/'+count()
const current=()=>s.rows.length-Number(s.reveal)
const accepted=q=>q.answers??[{label:q.correct,why:q.why,source:q.source}]
function line(a){return `<b>${esc(a.label)}${rare?' · '+(50+a.bonus)+' pts':''}</b><p>${esc(a.why)}</p><a class="source" target="_blank" rel="noopener noreferrer" href="${esc(a.source.url)}">${icon('link')}${esc(a.source.title)} ↗</a>`}
function frameTitle(q,i,shown){
 if(q.kind==='film title')return shown?q.answers[i].label:'Film clue'
 if(!shown&&q.correct&&q.work.toLowerCase().includes(q.correct.toLowerCase()))return 'Film clue'
 return q.work||q.scope.work
}
function imageTag(q,frame,shown,lazy=false){
 const label=q.id==='quiz-15'?'Production photo':q.id.startsWith('what-if-')?'Episode still':'Film still'
 return `<img class="movie-frame" src="${esc(frame.src)}" alt="${esc(shown?frame.alt:label+' for this question')}" width="640" height="360" decoding="async" ${lazy?'loading="lazy"':'fetchpriority="high"'}>`
}
function frameCredit(frame,shown){
 const text=esc(frame.credit)
 return shown?`<a href="${esc(frame.source)}" title="${esc(frame.provider)}" target="_blank" rel="noopener noreferrer">${text} ${icon('link')}</a>`:`<span>${text}</span>`
}
function frames(q,shown,review=false){
 const covered=q.frames.guarded&&!s.hint&&!shown
 const list=shown?q.frames.reveal:[q.frames.play]
 return `<aside class="frames${list.length>1?' pair':''}" aria-label="Scene reference">${list.map((frame,i)=>{
 const title=frameTitle(q,i,shown)
 const img=imageTag(q,frame,shown,review)
 let visual=img
 if(!review)visual=covered?
 `<button type="button" class="photo covered" data-do="hint" title="This picture may give the answer away">${img}<span>${icon('eye')} Show visual hint</span><small>Counts as assisted</small></button>`:
 `<button type="button" class="photo" data-do="zoom:${i}" aria-label="Enlarge picture · ${esc(title)}" title="Enlarge picture">${img}<span>${icon('zoom')}</span></button>`
 return `<figure class="frame">${visual}<figcaption><b>${esc(title)}</b>${frameCredit(frame,shown)}</figcaption></figure>`
 }).join('')}</aside>`
}
function zoom(i){
 const q=questions[current()],shown=s.reveal,frame=shown?q.frames.reveal[i]:q.frames.play
 if(!frame||(!shown&&q.frames.guarded&&!s.hint))return
 modal(frameTitle(q,i,shown),`<div class="still-view">${imageTag(q,frame,shown)}${shown?'<p>'+esc(frame.alt)+'</p>':''}${frameCredit(frame,shown)}</div>`)
}
function round(q,r){
 return `<div class="photo-round ${s.reveal?'revealed':'asking'}"><div class="round-copy">${s.reveal?reveal(q,r):prompt(q)}</div>${frames(q,s.reveal)}</div>`
}
// Keep the question, credit and actions usable if a cached image is damaged.
document.addEventListener('error',e=>{
 if(!e.target.matches?.('.movie-frame'))return
 const holder=e.target.closest('.photo')||e.target
 const note=document.createElement('span')
 note.className='unavailable'
 note.textContent='Picture unavailable'
 holder.replaceWith(note)
},true)
function prompt(q){
 const headline=`<h2 id="prompt" tabindex="-1">${esc(q.prompt)}</h2>`
 if(!rare)return headline+`<form id="guess"><label for="word">Type a name or phrase</label><div class="field"><input id="word" maxlength="150" autocomplete="off" spellcheck="false" placeholder="Your answer"><button class="primary">${icon("send")}Check</button></div><span id="error" role="status"></span></form><div class="actions">${btn("skip","skip","Pass")}</div>`
 return `<div class="scope">${esc(q.scope.work)} · ${esc(q.scope.year)} · ${esc(q.kind)}</div>${headline}`+(s.assist?
 `<p>All fit. Find the highest editorial bonus.</p><div class="choices">${shuffle(q.answers,s.seed+current()*43).map(a=>`<button data-do="pick" data-index="${q.answers.indexOf(a)}">${icon('gem')}${esc(a.label)}${icon('next')}</button>`).join('')}</div>`:
 `<form id="guess"><label for="word">Type one answer · rare picks earn more</label><div class="field"><input id="word" maxlength="95" autocomplete="off" spellcheck="false" placeholder="Your answer"><button class="primary" aria-label="Submit answer">${icon('send')}Check</button></div><span id="error" role="status"></span></form>`)+`<div class="actions">${s.assist?'':btn('assist','list','Show choices') }${btn('skip','skip','Pass')}</div><small>Editor estimates · 50–100 pts per answer${s.assist?' · Assisted':''}</small>`
}
function answer(choice,pass=false){
 if(s.done||s.reveal)return
 const q=questions[current()]
 let a,points=0
 if(rare&&!pass){
 const r=evaluate(q,choice,confirmKey)
 if(r.kind!=='correct'){
 confirmKey=r.key||''
 const msg=$('#error')
 if(msg)msg.textContent=r.kind==='confirm'?'Did you mean '+r.label+'? Submit again to confirm.':r.kind==='ambiguous'?'Please give a more specific answer.':r.kind==='empty'?'Enter an answer or pass.':'No match. Try a different spelling, show choices or pass.'
 if(msg&&r.kind==='unknown')msg.insertAdjacentHTML('beforeend',btn('report:'+current(),'flag','Report a missing answer','flat'))
 $('#word')?.focus();return
 }
 a=r.answer;points=50+a.bonus
 }else if(!rare){if(!pass&&!normalize(choice)){$('#error').textContent='Enter a guess or pass.';return}points=Number(!pass && normalize(choice)===normalize(q.correct))}
 s.rows.push({points,choice:a?.label||choice||'Passed',assist:s.assist||!!s.hint})
 s.hint=false
 if(s.rows.length===1)track(s.target!==null?'Challenge started':'First answer')
 s.reveal=true;s.assist=false;remember();tone(points);render()
}
function reveal(q,r){
 const a=accepted(q),match=a.find(x=>x.label===r.choice)||a[0],{streak}=stats(s.rows)
 const mood=r.points?(streak>=3?'focus':'grin'):'shock'
 const comeback=s.rows.at(-2)?.points===0
 const talk=!r.points?['Keep flying.','One clue closer!','We can fix this.'][current()%3]:s.review?'Got it this time!':comeback?'Back on track!':streak>=3?streak+' in a row!':r.points===100?'Rare find!':['Right on!','Nice catch!','You got it!'][current()%3]
 return `<div class="reaction ${r.points?'hit':'miss'}"><img src="/doomsdayquiz-${mood}.webp" alt="Vega reacts to your answer"><div><strong>${talk}</strong><span>${r.points?'Correct · +'+r.points:r.choice==='Passed'?'Passed · 0 points':'Your pick · '+esc(r.choice)}</span></div></div>
 <div class="explain">${line(match)}${rare?`<details><summary>Other accepted answers ${icon('down')}</summary>${a.filter(x=>x!==match).map(line).join('<hr>')}</details>`:''}</div>
 <div class="actions">${btn('report:'+current(),'flag','Flag question')}${btn('next','next',s.rows.length===questions.length?'Results':'Next','primary')}</div>`
}
function reviewList(){
 return questions.map((q,i)=>`<details><summary>${icon(s.rows[i].points?'check':'x')}${esc(q.prompt)}${icon('down')}</summary><div><p>Your pick · ${esc(s.rows[i].choice)} · +${s.rows[i].points}</p>${frames(q,true,true)}${accepted(q).map(line).join('<hr>')}${btn('report:'+i,'flag','Report this clue')}</div></details>`).join('')
}
function finish(){
 s.done=true;s.reveal=false
 if(!s.review&&!s.first)s.first=score()
 const list=read('history',[])
 const rec={mode:label(),date:new Date().toISOString().slice(0,10),score:score(),type:s.review?'Retry':s.replay?'Replay':s.target!==null?'Challenge':'First run',aided:s.rows.some(r=>r.assist)}
 save('history',[rec,...list].slice(0,20));remember();track('Round complete');tone(true);render()
}
function result(){
 const {total,best}=stats(s.rows),miss=s.rows.map((r,i)=>r.points?null:i).filter(i=>i!==null)
 const rank=total===count()?'Eclipse champion':total>=count()*.7?'Skyline ace':total>=count()*.4?'Night runner':'Rising spark'
 const aid=s.rows.filter(r=>r.assist).length
 const brush=[...new Set(miss.map(i=>questions[i].work||questions[i].scope.work))].slice(0,2)
 return `<div class="result"><img src="/doomsdayquiz-win.webp" alt="Vega above the city at sunrise"><div><strong>${score()}</strong><h2>${rank}</h2></div></div>
 <small>Best streak ${best}${aid?' · Assisted × '+aid:''}${s.replay?' · Replay · First '+s.first:''}${s.review?' · Retry':''}</small>
 ${s.target===null||s.review?'':`<p>Target ${s.target} · ${total>s.target?'You beat it!':total===s.target?'A tie!':'Try another run.'}</p>`}
 ${miss.length?`<p><b>Revisit</b> ${brush.map(esc).join(' · ')}. Open review for the scenes you missed.</p>`:''}
 <div class="actions">${btn('review','book','Review '+questions.length)}${btn(miss.length?'retry':'again','retry',miss.length?'Retry misses':'Play again','primary')}</div>
 ${s.review?btn('return','next','Back to full score'):`<div class="actions">${btn('challenge','link','Challenge') }${btn('card','share','Share score')}</div><div class="actions">${miss.length?btn('again','retry','Play again'):''}${btn('new','bolt',daily(s.mode)?'Free play':'New set')}</div>`}
 ${btn('report:all','flag','Round feedback','flat')}`
}
function render(){
 const q=questions[current()],r=s.rows.at(-1)
 const when=daily(s.mode)?new Date(s.seed*86400000).toISOString().slice(0,10)+' UTC':'Set '+(s.seed%cycle+1)+' / '+cycle
 stage.dataset.mood=s.done?'win':s.reveal?r.points?'hit':'miss':'idle'
 box.innerHTML=`<nav class="modes" aria-label="Quiz mode">${Object.entries(names).map(([m,n])=>`<button data-do="mode:${m}" aria-pressed="${m===s.mode}">${icon(gfx[m])}${n}</button>`).join('')}</nav>
 <div class="inside"><div class="hud"><b>${s.done?'Complete':(s.review?'Review ':'Question ')+(current()+1)+' / '+questions.length}</b><span>${icon('trophy')} ${score()}</span></div>
 <div class="progress" aria-hidden="true">${questions.map((q,i)=>`<span class="${s.rows[i]?s.rows[i].points?'yes':'no':current()===i?'now':''}"></span>`).join('')}</div>
 <div class="line"><span>${s.target!==null&&!s.review?'Beat '+s.target+' · ':''}${when}</span><span>${s.done?'Results':rare?'Rare picks':q.difficulty}</span></div>
 <div aria-live="polite">${s.done?result():round(q,r)}</div></div>`
 if($('#guess'))$('#guess').onsubmit=e=>{e.preventDefault();answer($('#word').value.trim())}
 if($('#word'))$('#word').oninput=()=>{confirmKey='';$('#error').textContent=''}
 confirmKey='';box.scrollTop=0
 if(loaded){const focus=$('#prompt')||box;focus.focus({preventScroll:true});if(box.getBoundingClientRect().top<0||box.getBoundingClientRect().top>innerHeight*.65)box.scrollIntoView({block:'start'})}
 loaded=true
}
function shareLink(){return location.origin+location.pathname+'#v2-'+s.mode+'-'+s.seed+'-'+stats(s.rows).total}
function card(){
 const text=title+' · '+label()+' · '+score()+(s.rows.some(r=>r.assist)?' · Assisted':'')+(s.replay?' · Replay':'')+'\n'+s.rows.map(r=>r.points?(r.points===100?'💎':'🟩'):'🟥').join('')+'\n'+shareLink()
 modal('Share score',`<canvas id="card" width="900" height="1200" aria-label="Your score without answers"></canvas><div class="actions">${btn('download-card','save','Save PNG')}${btn('copy-card','copy','Copy score')}</div>${navigator.share?btn('send-card','share','Share with friends','primary'):''}<p role="status"></p>`)
 const c=$('#card'),g=c.getContext('2d')
 g.fillStyle='#0b1422';g.fillRect(0,0,900,1200)
 const img=$('.result img');if(img.naturalWidth)g.drawImage(img,0,0,900,504)
 g.textAlign='center';g.fillStyle='#ffcb35';g.font='84px Bangers, sans-serif';g.fillText(title,450,618)
 g.fillStyle='white';g.font='bold 38px Arial';g.fillText(text.split('\n')[0].split(' · ').slice(1).join(' · '),450,705,840)
 g.fillStyle='#77fcca';g.font='175px Bangers, sans-serif';g.fillText(score(),450,900)
 s.rows.forEach((r,i)=>{g.fillStyle=r.points===100?'#ffcb35':r.points?'#77fcca':'#ff835b';g.fillRect(105+100*i,955,86,86);g.fillStyle='#101521';g.font='bold 37px Arial';g.fillText(rare?r.points:r.points?'✓':'×',148+100*i,1012)})
 g.fillStyle='white';g.font='bold 38px Arial';g.fillText('doomsdayquiz.games',450,1140)
 $('[data-do=download-card]').onclick=()=>{let a=document.createElement('a');a.href=c.toDataURL();a.download='doomsdayquiz-score.png';a.click()}
 $('[data-do=copy-card]').onclick=()=>copy(text)
 const send=$('[data-do=send-card]');if(send)send.onclick=async()=>{try{await navigator.share({text})}catch(e){if(e.name!=='AbortError')copy(text)}}
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-do]');if(!b)return
 const [a,i]=b.dataset.do.split(':')
 if(a==='mode'){if(i===s.mode&&!s.review&&s.target===null&&(!daily(i)||day()===s.seed))return
 history.replaceState(null,'',location.pathname);start(i)}
 if(rare&&a==='pick'){const q=questions[current()];answer(rare?q.answers[b.dataset.index].label:q.choices[b.dataset.index])}
 if(a==='zoom')zoom(+i)
 if(a==='hint'&&!s.done&&!s.reveal){
   s.hint=true;remember()
   box.querySelector('.frames').outerHTML=frames(questions[current()],false)
   box.querySelector('.photo')?.focus({preventScroll:true})
   toast('Visual hint used · Assisted')
 }
 if(a==='skip')answer('',true)
 if(a==='assist'){s.assist=true;remember();render()}
 if(a==='next'&&s.reveal){if(s.rows.length===questions.length)finish();else{s.reveal=false;remember();render()}}
 if(a==='sound'){enabled=!enabled;save('sound',enabled);tone(true);updateSound()}
 if(a==='report')report(i==='all'?label()+' / '+s.seed:ref(+i))
 if(a==='review'){track('Review opened');modal('Answer review',reviewList())}
 if(a==='challenge'){track('Challenge link');copy(shareLink())}
 if(a==='card')card()
 if(a==='retry'){track('Retry misses');const ids=questions.filter((_,i)=>!s.rows[i].points).map(q=>q.id)
 const original=deck(bank,s.mode,s.seed);const sorted=original.filter(q=>ids.includes(q.id)).map(q=>q.id)
 start(s.mode,s.seed,s.target,sorted)}
 if(a==='return')start(s.mode,s.seed,s.target)
 if(a==='again'){track('Play again');start(s.mode,s.seed,s.target,s.review,true);remember()}
 if(a==='new'){
   history.replaceState(null,'',location.pathname)
   const m=daily(s.mode)?rare?'practice':'classic':s.mode
   const last=read('typed-pack:v2:'+m,-1)
   const pending=read('v2:'+m+':set',null)
   // Free play and challenge exits must not skip someone’s unfinished normal round.
   const resume=(daily(s.mode)||s.target!==null)&&last>=0&&!pending?.done
   const next=(last+1)%cycle
   start(m,resume?last:['practice','classic'].includes(m)?day()*cycle+next:next)
   remember()
 }
 if(a==='reset')modal('Restart this set?',`<p>Progress on this attempt will be lost. Completed scores stay in My scores.</p>${btn('restart','retry','Restart','primary')}${btn('close','x','Cancel')}`)
 if(a==='restart'){$('dialog').close();start(s.mode,s.seed,s.target,s.review,true);remember()}
 if(a==='expand'){const big=stage.classList.toggle('big');document.body.classList.toggle('lock',big);b.ariaLabel=b.title=big?'Exit focus view':'Focus view';b.setAttribute('aria-pressed',String(big));b.innerHTML=icon(big?'collapse':'expand');stage.scrollTop=0}
})
document.addEventListener('keydown',e=>{
 if(e.repeat||$('dialog').open||e.altKey||e.metaKey||e.ctrlKey||e.target.matches('input,textarea,select'))return
 if(e.key==='Escape'&&stage.classList.contains('big'))$('[data-do=expand]').click()
 if(e.key>='1'&&e.key<='4'&&e.key.length===1)box.querySelectorAll('.choices button')[Number(e.key)-1]?.click()
})
const m=read(rare?'rare-mode':'typed-mode','')
if(invite)start(invite.mode,invite.seed,invite.target)
else start(Object.hasOwn(names,m)?m:rare?'rare':'classic')
updateSound()
function oldLink(){
 if(location.hash.startsWith('#v1-'))toast('This preview challenge has expired. Ask your friend for a new link.')
}
oldLink()
addEventListener('hashchange',()=>{let c=challenge(location.hash,rare);if(c)start(c.mode,c.seed,c.target);else oldLink()})
