import {icon,esc,btn} from './icons.js'
import {sampleScore} from './engine.js'
const dialog=document.querySelector('dialog')
const $=s=>document.querySelector(s)
if(location.hostname==='doomsdayquiz.games')window.plausible??=function(){(window.plausible.q??=[]).push(arguments)}
export const track=name=>{if(location.hostname==='doomsdayquiz.games')window.plausible?.(name)}
function read(key,fallback){try{return JSON.parse(localStorage.getItem('dq1:'+key))??fallback}catch{return fallback}}
function save(key,v){try{localStorage.setItem('dq1:'+key,JSON.stringify(v));return true}catch{return false}}
export {read,save}
export function modal(title,content){
 dialog.innerHTML=`<header><h2 id="dialog-title">${esc(title)}</h2>${btn("close","x","Close","tool",true)}</header><div class="modal-body">${content}</div>`
 if(!dialog.open)dialog.showModal()
 dialog.scrollTop=0
 dialog.querySelector('button')?.focus()
}
dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}})
let resetToast
export function toast(text){
 const t=$('#notice');t.textContent=text; clearTimeout(resetToast);resetToast=setTimeout(()=>t.textContent='',3600)
}
export async function copy(text){
 try{await navigator.clipboard.writeText(text);if(dialog.open){let note=dialog.querySelector('[role=status]');if(!note){note=document.createElement('p');note.role='status';dialog.querySelector('.modal-body').append(note)}note.textContent='Copied to clipboard'}else toast('Copied to clipboard');return true}
 catch{modal('Copy manually',`<textarea readonly rows="6">${esc(text)}</textarea>`);dialog.querySelector('textarea').select();return false}
}
let install
addEventListener('beforeinstallprompt',e=>{e.preventDefault();install=e;track('PWA Install Available')})
addEventListener('appinstalled',()=>{install=null;track('PWA Installed');toast('Installed')})
async function installHelp(){
 track('PWA Install Click')
 if(install){
 const i=install;install=null
 try{await i.prompt();let choice=await i.userChoice;track('PWA Install Result');if(choice.outcome==='accepted')return}catch{}
 }
 track('PWA Install Help')
 const installed=matchMedia('(display-mode: standalone)').matches||navigator.standalone
 const apple=/iPad|iPhone/.test(navigator.userAgent)||navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1
 modal(installed?'App is installed':'Install DoomsdayQuiz',`<p>${installed?'Open the app from your device or keep a link for another browser.':apple?'In Safari tap Share, then Add to Home Screen and Add.':'Open the browser menu and choose Install app or Add to Home screen. If unavailable, bookmark this page with Ctrl+D or ⌘D.'}</p><p>After the game files finish caching, you can play offline. Reports and source links require a connection.</p>${btn('site-copy','copy','Copy site link','primary')}`)
}
export function history(){
 const list=read('history',[])
 modal('My scores',`<p>Last 20 completed rounds on this browser. Replays and retries are labeled.</p>${list.length?list.map(r=>`<div class="scoreline"><span>${esc(r.mode)}<small>${esc(r.date)} · ${r.aided?'Assisted':'Solo'} · ${esc(r.type)}</small></span><b>${esc(r.score)}</b></div>`).join(''):'<p>Finish a round to record your first score.</p>'}${btn('feedback','flag','Feedback & reports')}`)
}
const mail='marlonqiu2027@gmail.com'
export function report(ref='General',answer=''){
 const draft=read('draft:'+ref,{}),receipts=read('receipts',[])
 const flight=ref==='Swingverse'
 const topics=flight?['Swing controls','City loading or graphics','Scoring','Difficulty','Accessibility or bug','Other']:['Question or source','Missing answer','Scoring','Difficulty','Accessibility or bug','Other']
 modal('Send feedback',`<form id="report"><strong>${esc(ref)}</strong>
 <label>Topic<select name="topic">${topics.map(x=>`<option ${x===draft.topic?'selected':''}>${x}</option>`).join('')}</select></label>
 <label>Your note<textarea name="note" required minlength="5" maxlength="900" rows="4" placeholder="${flight?'Which mode were you playing? Describe what happened and the controls you used.':'What happened? Include a correction or a public source.'}">${esc(draft.note||'')}</textarea></label>
 <small>Include no personal details. Your draft stays on this device. Send shares this note, topic and reference with the editor. For a reply, use email.</small>
 <div class="actions"><button class="primary">${icon('send')}Send report</button><a id="email" href="mailto:${mail}">${icon('mail')}Email instead</a></div><p role="status" id="report-result"></p></form>
 ${receipts.length?'<h3>Recent receipts</h3>'+receipts.map(x=>`<div class="scoreline">${esc(x.ref)} <code>${esc(x.id)}</code></div>`).join(''):''}`)
 const f=$('#report'),out=$('#report-result')
 let id=draft.id||crypto.randomUUID()
 function update(){
 const note=f.note.value,topic=f.topic.value
 $('#email').href='mailto:'+mail+'?subject='+encodeURIComponent('DoomsdayQuiz · '+ref)+'&body='+encodeURIComponent(topic+'\n'+note)
 return {id,ref,topic,note}
 }
 update()
 f.oninput=()=>{id=crypto.randomUUID();if(!save('draft:'+ref,update()))out.textContent='Local saving unavailable. Keep a copy of your note.'}
 f.onsubmit=async e=>{
 e.preventDefault();const data=update()
 if(data.note.trim().length<5){out.textContent='Please describe the issue in five or more characters.';return}
 const b=f.querySelector('button');if(b.disabled)return
 b.disabled=true;f.note.readOnly=true;f.topic.disabled=true;out.textContent='Sending…'
 try{
 const r=await fetch('/api/feedback',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data),signal:AbortSignal.timeout(9000)})
 if(r.status===429){out.textContent='Too many reports. Please wait a minute or use email.';return}
 const j=await r.json();if(!r.ok||!j.receipt)throw Error()
 const log=read('receipts',[]);save('receipts',[{id:j.receipt,ref},...log.filter(x=>x.id!==j.receipt)].slice(0,5))
 if(read('draft:'+ref,{}).id===id)save('draft:'+ref,null)
 f.innerHTML=`<p role="status">${j.local?'Saved on the local test server only.':'Report received for review.'} Receipt <strong>${esc(j.receipt)}</strong></p>${btn('close','check','Done','primary')}`
 }catch{out.textContent='No receipt received. Retry when online or send by email.'}
 finally{if(f.note){b.disabled=false;f.note.readOnly=false;f.topic.disabled=false}}
 }
}
document.addEventListener('click',async e=>{
 const b=e.target.closest('[data-do]'),a=b?.dataset.do
 const menu=$('details.more');if(menu&&!menu.contains(e.target))menu.open=false
 if(a==='close')dialog.close()
 if(a==='install')installHelp()
 if(a==='site-copy'&&await copy('https://doomsdayquiz.games/'))track('PWA Link Copied')
 if(a==='history')history()
 if(a==='feedback')report()
 if(a==='pause'){
 const active=$('.ticker').classList.toggle('paused')
 b.innerHTML=icon(active?'play':'pause');b.ariaLabel=b.title=active?'Resume updates':'Pause updates';b.setAttribute('aria-pressed',String(active))
 }
 if(a==='calc'){
 const n=Number($('#steps').value)
 $('#calc-result').textContent=sampleScore($('#steps').hasAttribute('data-rare'),n)
 }
})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('details.more')?.open){$('details.more').open=false;$('details.more summary').focus()}})
track('PWA Page View')
try{if(!sessionStorage.dq){track('PWA Session');sessionStorage.dq=1}}catch{}
if('serviceWorker' in navigator)navigator.serviceWorker.register('/sw.js').catch(()=>track('PWA Service Worker Error'))

