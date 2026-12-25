export function shuffle(items,s) {
 let a=[...items], t=(s+1)>>>0
 for(let i=a.length-1;i>0;i--){
   t=(Math.imul(t,1664525)+1013904223)>>>0
   const j=Math.floor(t/4294967296*(i+1))
   ;[a[i],a[j]]=[a[j],a[i]]
 }
 return a
}
export const day=()=>Math.floor(Date.now()/86400000)
export const cycle=31
export function deck(bank,mode,seed) {
 const set=seed%cycle
 const items=bank.filter(q=>q.mode===mode&&q.set===set)
 if(items.length!==7)throw Error('Incomplete round '+mode+' '+set)
 // The first classic and hard rounds keep their introductory order.
 const ordered=(set===0&&['classic','hard'].includes(mode))?items:shuffle(items,set*353+101)
 const round=ordered.map(({editions,...item})=>editions?.[seed]??item)
 // Include the release day in new free-play seeds so old links and saves retain their questions.
 if (['practice','classic'].includes(mode) && seed >= 600000) {
   const cutoff = Math.min(day(), Math.floor(seed / cycle))
   const source = mode === 'practice' ? 'rare' : 'daily'
   const pool = bank.filter(q=>q.mode===source).flatMap(q=>Object.entries(q.editions??{}))
     .filter(([d])=>Number(d)<cutoff).map(([,q])=>q)
   const seen = new Set(round.flatMap(q=>[q.frames.play,...q.frames.reveal].map(f=>f.src)))
   const extra = shuffle(pool,seed).find(q=>![q.frames.play,...q.frames.reveal].some(f=>seen.has(f.src)))
   if(extra)round[shuffle([0,1,2,3,4,5,6],seed)[0]]=extra
 }
 return ['rare','practice'].includes(mode)?round:arrange(round,seed)
}
function arrange(set,seed){
 // Alternate answer positions, with at most two of each letter per set.
 const positions=shuffle([0,1,2,3,0,1,2],seed*1069+77)
 return set.map((q,i)=>{
   const choices=shuffle(q.choices.filter(c=>c!==q.correct),seed*73+i*379+83)
   choices.splice((positions[i]+seed)%4,0,q.correct)
   return {...q,choices}
 })
}
export function stats(rows){
 let streak=0,best=0,total=0
 for(const r of rows){total+=r.points;streak=r.points?streak+1:0;best=Math.max(best,streak)}
 return {total,best,streak}
}
export function sampleScore(rare,n){
 if(rare)return `${n} exceptional and ${7-n} core answers give ${n*100+(7-n)*50}/700.`
 return `${n} correct out of seven. ${n===7?'Ready for Hard.':(7-n)+' to revisit. Retry only the misses from your scorecard.'}`
}
export function challenge(hash,rare){
 const [,mode,s,v]=hash.match(/^#v2-(classic|hard|daily|rare|practice)-(\d{1,7})-(\d{1,3})$/)||[]
 return mode && (['rare','practice'].includes(mode)===rare) && +v<=(rare?700:7) ? {mode,seed:+s,target:+v}:null
}

