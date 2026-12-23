export function daySeed(day){return Math.floor(Date.parse(day+'T00:00Z')/86400000)}
export const names=['Copper Mile','Orchid Heights','Signal Square','Golden Row','Radiant Wharf','Bolt Boulevard','Coral Crossing']
// The same-origin page owns the calendar used by both the menu and the player.
const Calendar=typeof window!=='undefined' && window.frameElement ? window.parent.Date : Date
export const utcDay=value=>new Calendar(value).toISOString().slice(0,10)
export const today=()=>utcDay(Calendar.now())
export const titleDay=d=>names[daySeed(d)%names.length]
// Stored records may come from an older game version or a damaged profile.
export function readBook(raw){
 const clean={}
 const valid=(v,key)=>v&&['daily','endless','roam'].includes(v.kind)&&[0,1].includes(v.level)
  &&typeof v.day==='string'&&/^20\d\d-\d\d-\d\d$/.test(v.day)
  &&key===v.kind+'-'+v.level+(v.kind==='daily'?'-'+v.day:'')
  &&[v.score,v.meters,v.speed,v.time,v.found].every(Number.isFinite)
  &&Array.isArray(v.marks)&&(v.kind!=='daily'||v.marks.length===7)&&v.marks.every(n=>[0,1,2,3].includes(n))
 for(const [key,row] of Object.entries(raw||{})){
   if(!Number.isInteger(row?.count)||![row.first,row.best,row.last].every(v=>valid(v,key)))continue
   clean[key]={...row,peak:Number.isFinite(row.peak)?row.peak:row.best.speed}
 }
 return clean
}
export function saveResult(book,r){
 const item={kind:r.kind,day:r.day,level:r.level,score:r.score,meters:Math.floor(r.dist),speed:Math.round(r.speed*3.6),marks:r.marks.slice(),time:+r.clock.toFixed(2),chain:r.maxChain,found:r.found.length}
 if(r.practice)return item
 const key=r.kind+'-'+r.level+(r.kind==='daily'?'-'+r.day:'')
 const row=book[key]??={first:item,best:item,count:0}
 const old=row.best
 row.count++
 if(r.kind==='daily'&&r.day===(r.started||today()))row.onTime=true
 row.peak=Math.max(row.peak||old.speed,item.speed)
 const improved=r.kind==='endless'?item.meters>old.meters:r.kind==='roam'?
  item.found>old.found||item.found===old.found&&item.time<old.time:
  item.score>old.score||item.score===old.score&&item.time<old.time
 if(improved)row.best=item
 row.last=item
 return item
}

export function streak(data,day=today()){
 const has=d=>!!(data['daily-0-'+d]?.onTime||data['daily-1-'+d]?.onTime)
 let n=0,i=has(day)?0:1
 for(;i<=4000;i++){if(!has(utcDay(Calendar.parse(day)-86400000*i)))break;n++}
 return n
}
