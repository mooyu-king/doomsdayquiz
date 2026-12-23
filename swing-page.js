import {report} from './support.js'
import {example,scoreRings} from './swing-score.js'
const city=document.querySelector('#city')
const error=document.querySelector('#city-error')
const cue=document.querySelector('.flight-cue')
const modes=document.querySelectorAll('[data-flight]')
const grades=document.querySelectorAll('[data-grade]')
const api=()=>city.contentWindow?.swingPlayer
let timeout
function awaitCity(){
 clearTimeout(timeout)
 error.hidden=true
 timeout=setTimeout(()=>{if(!api())error.hidden=false},12000)
}
function paint(){
 const flight=api()
 if(!flight)return
 clearTimeout(timeout)
 error.hidden=true
 const {kind,level,locked,day,phase}=flight.state()
 for(const b of modes){
  b.disabled=locked
  b.setAttribute('aria-pressed',b.dataset.flight===kind)
 }
 document.querySelector('.flight-levels').hidden=kind==='roam'
 for(const b of grades){
  b.disabled=locked
  b.setAttribute('aria-pressed',Number(b.dataset.grade)===level)
 }
 const tips={
  loading:'Loading the city…',
  active:'Use Pause to restart or return to the menu.',
  paused:'Resume your flight or restart from the first swing.',
  result:kind==='daily'?'Tap a ring to practice, or choose Menu to change modes.':'Choose Retry for another flight or Menu to switch modes.',
  practice:'Choose Again to practice this ring or Full run to fly all seven.'
 }
 const history=document.querySelector('[data-do="flight-history"]')
 history.disabled=phase==='loading'
 cue.textContent=tips[phase]||(locked?'Select Reload to try again or Back to return to the menu.':kind==='roam'
  ?'Move with WASD or the stick. Press F or tap the marker to face a spark.'
  :(kind==='daily'?day+' UTC · ':'')+'Hold E or Swing to launch. Steer with A and D or slide sideways.')
}
for(const b of modes)b.onclick=()=>api()?.setMode(b.dataset.flight)
for(const b of grades)b.onclick=()=>api()?.setLevel(Number(b.dataset.grade))
function reloadCity(){
 for(const b of [...modes,...grades])b.disabled=true
 awaitCity()
 city.contentWindow.location.replace(city.src)
}
document.querySelector('[data-do="flight-report"]').onclick=()=>report('Swingverse')
document.querySelector('[data-do="flight-history"]').onclick=()=>{
 city.scrollIntoView({block:'center',behavior:'instant'})
 api()?.showRuns()
}
document.querySelector('[data-do="reload-flight"]').onclick=reloadCity
city.addEventListener('swingreload',reloadCity)
city.addEventListener('load',paint)
city.addEventListener('swingstate',paint)
awaitCity()
paint()
// Stop the clock if the flight is scrolled completely out of view.
if('IntersectionObserver' in window)new IntersectionObserver(([e])=>{
 if(!e.isIntersecting)api()?.suspend()
}).observe(city)

const rings=document.querySelectorAll('[data-ring]')
const marks=[...example]
const initial=scoreRings(example).total
function render(){
 const {points,total}=scoreRings(marks)
 rings.forEach((button,i)=>{
  button.setAttribute('aria-label',`Ring ${i+1}, ${marks[i]} stars, ${points[i]} points`)
  button.dataset.missed=String(marks[i]===0)
  button.querySelector('span').lastChild.textContent=' '+marks[i]
  button.querySelector('small').textContent='+'+points[i]
 })
 const delta=total-initial
 const note=marks.every((s,i)=>s===example[i])?'Ring 2 broke the chain.':
  marks.every((s,i)=>s===(i===1?1:example[i]))?'Up 220. The catch adds 120, then five more bonuses of 20.':
  delta===0?'A different flight, the same score.':(delta>0?'Up ':'Down ')+Math.abs(delta)+' from the example.'
 document.querySelector('#ring-score').textContent=total.toLocaleString('en-US')+' points · '+note
}
rings.forEach((button,i)=>{
 button.disabled=false
 button.onclick=()=>{marks[i]=(marks[i]+1)%4;render()}
})
document.querySelector('[data-do="ring-reset"]').onclick=()=>{marks.splice(0,7,...example);render()}
render()
