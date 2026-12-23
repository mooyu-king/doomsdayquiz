const paths={
 play:'M6 4 20 12 6 20Z',pause:'M6 4h4v16H6z M14 4h4v16h-4z',
 calendar:'M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2M7 3v5m10-5v5M3 10h18m-13 5 3 3 5-5',
 game:'M8 7h8Q20 6 21 12l1 5c0 4-4 4-7-1H9c-3 5-7 5-7 1l1-5Q4 6 8 7m-1 3v4m-2-2h4m7-1h.3m2 2h.1',
 guide:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
 trophy:'M6 3h12v4q0 8-6 8T6 7ZM6 5H2q0 6 5 6m11-6h4q0 6-5 6m-5 4v5m-5 1h10',
 install:'M12 3v12m-5-5 5 5 5-5M4 15v4q0 2 2 2h12q2 0 2-2v-4',
 sound:'M3 9h4l5-5v16l-5-5H3ZM16 8q4 4 0 8m3-11q7 7 0 14',
 mute:'M3 9h4l5-5v16l-5-5H3ZM16 9l6 6m-6 0 6-6',
 full:'M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5',
 exit:'M9 4v5H4m11-5v5h5M4 15h5v5m11-5h-5v5',
 close:'M5 5l14 14M19 5 5 19',plus:'M5 12h14m-7-7v14',arrow:'M3 12h17m-7-7 7 7-7 7',
 keyboard:'M2 5h20v14H2zM6 9h.1m3.9 0h.1m4 0h.1m3.9 0h.1M6 12h.1m3.9 0h.1m4 0h.1m3.9 0h.1M9 15h6',
 endless:'M12 12C6 2 1 7 1 12s5 10 11 0 11-5 11 0-5 10-11 0Z',
 roam:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM16 8l-2.4 5.6L8 16l2.4-5.6Z',
 retry:'M3 10a9 9 0 1 1 1.3 7M3 4v6h6',
 share:'M12 15V2m-5 5 5-5 5 5M6 10H4v11h16V10h-2',
 check:'M4 12l5 5L20 6',jump:'M12 20V4M5 11l7-7 7 7',dive:'M12 4v16M5 13l7 7 7-7',
 grip:'M21 3C20 16 14 22 3 20M4 4l11 12M3 8l4-4M8 20l-4-4',
 bolt:'M14 2 4 13h7l-1 9 10-12h-7z',
 settings:'M3 7h5m4 0h9M3 17h10m4 0h4M8 5h4v4H8zm5 10h4v4h-4z',
 copy:'M9 9h12v12H9zM5 15H3V3h12v2',star:'M12 2l3 7 7 .6-5.4 5 1.7 7-6.3-4-6.3 4 1.7-7L2 9.6 9 9Z',
 home:'M2 11 12 3l10 8M5 9v12h5v-7h4v7h5V9'
}
export const ico=n=>'<svg aria-hidden="true" class="ico" viewBox="0 0 24 24" fill="'+(['play','pause','bolt','star'].includes(n)?'currentColor':'none')+'" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[n]+'"/></svg>'
// Hand-lettered condensed display alphabet
const letter={
 S:'M65 2H13L2 14v39l36 11v15H24V69L1 65v33h52l11-11V49L26 37V22h15v9l22 5Z',
 W:'M0 2h23l2 54L36 4h19l4 53L68 2h23L72 98H46l-4-48-10 48H7Z',
 I:'M3 2h26v96H3z',
 N:'M2 98V2h23l20 49L42 2h23v96H42L22 52l3 46Z',
 G:'M16 2h50v30H42v-9H27v55h15V62h-9V43h33v55H2V15Z',
 V:'M0 2h25l9 61L46 2h25L49 98H15Z',
 E:'M2 2h58v20H27v17h27v20H27v18h34v21H2Z',
 R:'M2 2h54l10 11v37L55 60l14 38H42L32 63h-5v35H2ZM27 22v22h15V22Z'
}
export function word(str,fill='currentColor',outline=false){
 let x=0,s=''
 for(const c of str){s+='<path fill-rule="evenodd" transform="translate('+x+')" d="'+letter[c]+'"/>';x+=({W:96,I:34,E:66,R:74,V:73})[c]||71}
 return '<svg aria-hidden="true" viewBox="-6 -10 '+(x+35)+' 128" class="letters"><g transform="translate(21 1) skewX(-12)" stroke-linejoin="round">'+(outline?'<g transform="translate(1 9)" stroke="#12152a" stroke-width="12" fill="#12152a">'+s+'</g><g stroke="#12152a" stroke-width="11">'+s+'</g>':'')+'<g fill="'+fill+'">'+s+'</g></g></svg>'
}
export const mark='<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 100 100"><rect width="100" height="100" rx="24" fill="#13162a"/><path fill="#ff4136" d="M9 44 54 12l-9 15L12 52zm81 9L43 90l8-16z"/><path fill="#ffce2f" d="M66 6 13 60l30-4-13 39 56-58-30 4z"/><path fill="#fff6d6" d="M66 6 13 60l34-22z"/></svg>'
export function face(mood='smile'){
 const ow=mood==='ouch',win=mood==='wow'
 return '<svg class="face" aria-hidden="true" viewBox="0 0 100 98"><g stroke="#14162b" stroke-width="4" stroke-linejoin="round"><path d="M15 60Q1 48 7 40T11 26Q4 10 23 13 29 1 39 9 50-2 62 9 80 1 82 18 99 20 91 35L87 56Z" fill="#24213e"/><path d="M16 51Q2 47 10 63l9 5q29 40 62 0l9-5q9-15-6-12L76 28 55 23 31 30 21 27Z" fill="#b56436"/><path d="M12 40Q32 32 48 38L71 34 89 36 83 58Q72 68 56 54l-8 1Q21 74 15 55Z" fill="#ffce2f"/><path d="M23 44l-4 8m14-9-8 13M68 41l-7 10" stroke="white"/><path d="'+(ow?'M32 45l8 5-8 4m36-9-8 5 8 4':'M37 44v9m27-9v9')+'" fill="none"/><path d="'+(ow?'M41 71q7-7 17 0':win?'M34 64q19 7 34 0-15 29-34 0Z':'M40 67q10 8 21-1')+'" fill="'+(win?'white':'none')+'"/><path d="M12 74Q50 96 87 74L82 94H16Z" fill="#f64134"/></g></svg>'
}
