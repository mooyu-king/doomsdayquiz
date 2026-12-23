export const example=Object.freeze([3,0,2,3,2,3,3])

// Ring-only practice. Lifts and street recoveries belong to the 3D run.
export function scoreRings(marks){
 let chain=0
 const points=marks.map(s=>{
  chain=s?chain+1:0
  return s*100+10*chain
 })
 return {points,total:points.reduce((a,b)=>a+b,0)}
}
