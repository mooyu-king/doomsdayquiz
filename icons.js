const paths={
 swing:"M13 5a2 2 0 1 1-4 0 2 2 0 1 1 4 0ZM4 11l6-1 5 4 3-3M10 10l6-3 5-5M10 10l-1 6-6 5M9 16l5 1 3 4",
 external:"M14 3h7v7M21 3 10 14M10 5H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5",
 zoom:"M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0zM16 16l6 6M10 6v8M6 10h8",film:"M2 4h20v16H2zM6 4v16M18 4v16M2 9h4M18 9h4M2 15h4M18 15h4",eye:"M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12ZM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z",
 bolt:"M14 2 4 14h7l-1 8 10-12h-7z",star:"m12 2 3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z",
 play:"M6 3v18l15-9z",pause:"M8 5v14M16 5v14",gem:"M2 9l5-6h10l5 6-10 12zM2 9h20M12 21 8 9l4-6 4 6z",book:"M12 6Q9 3 2 5v15q6-2 10 1 4-3 10-1V5q-7-2-10 1v15",
 save:"M12 2v13m-5-5 5 5 5-5M4 15v6h16v-6",share:"M12 16V2m-5 5 5-5 5 5M7 10H4v11h16V10h-3",
 chart:"M4 20V10h5v10m0 0V4h6v16m0 0V13h5v7H4",fire:"M12 2q2 7-4 10l-1-5q-9 13 5 15 14-2 6-15l-1 5q0-6-5-10z",calendar:"M4 5h16v16H4zM4 10h16M8 3v4m8-4v4M9 15l2 2 4-4",
 flag:"M5 22V3q4-2 8 0t8 0v11q-4 2-8 0t-8 0",next:"M3 12h17m-7-7 7 7-7 7",up:"M12 21V3m-7 7 7-7 7 7",down:"m6 10 6 6 6-6",check:"m4 12 5 5L20 6",x:"M5 5l14 14M5 19 19 5",
 sound:"M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8m3-11q7 7 0 14",mute:"M3 9h4l5-5v16l-5-5H3zM16 9l6 6m0-6-6 6",expand:"M4 9V4h5m6 0h5v5m0 6v5h-5M9 20H4v-5",collapse:"M9 4v5H4m16 0h-5V4m0 16v-5h5M4 15h5v5",retry:"M3 5v6h6M3 11a9 9 0 1 1 2 7",help:"M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M9 9a3 3 0 1 1 4 3q-1 .5-1 2m0 3v.2",send:"M2 10 22 2l-8 20-3-9zM11 13 22 2",copy:"M8 8h13v13H8zM15 4V2H3v13h2",list:"M9 6h12M9 12h12M9 18h12M3 6h1m-1 6h1m-1 6h1",skip:"M4 5v14l11-7zM19 5v14",pen:"M3 21l1-6L17 2l5 5L9 20zM14 5l5 5",clock:"M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 6v6l4 3",trophy:"M7 3h10v8a5 5 0 0 1-10 0zM7 6H2q0 7 6 7m9-7h5q0 7-6 7M12 16v5m-5 0h10",mail:"M2 5h20v14H2zM2 5l10 8 10-8",link:"m9 15 6-6M8 10 5 13a4 4 0 0 0 6 6l3-3m2-2 3-3a4 4 0 0 0-6-6l-3 3"
}
export const icon=n=>`<svg class="ic" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[n]}"/></svg>`
export const esc=t=>String(t).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
export function btn(action,i,name,cl='',only=false){return `<button type="button" data-do="${action}" class="${cl}" aria-label="${name}" title="${name}">${icon(i)}${only?'':name}</button>`}
export const pic=(key,alt)=>`<img src="/doomsdayquiz-${key}.webp" width="464" height="260" alt="${esc(alt)}" loading="lazy">`

