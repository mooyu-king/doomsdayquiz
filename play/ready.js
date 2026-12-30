const allowed=new Set(["https://noillirk.co","https://farflungnoillirk.com","https://kegillion.games","https://kabloom.cc","https://gdkrillion.online","https://fortillion.app","https://xmasillion.com","https://marvelillion.com"]);
function reply(e){if(e.source!==parent||!allowed.has(e.origin)||e.data!=='check-game')return;
if(document.querySelector('#guess,#board button'))parent.postMessage('game-ready',e.origin)}
addEventListener('message',reply)