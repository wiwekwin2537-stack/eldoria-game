/* v5.110 Pure-Code 100% Item Art Stub — ZERO WebP downloads, ZERO 192x192 getImageData BFS freezes.
   Preserves ITEMART public API so all 190+ scripts render crisp procedural Canvas icons instantaneously. */
const ITEMART={state:'ready',size:192,icons:{},urls:{},keys:[],gearKeys:[],sheets:[],positions:new Map(),pendingRefresh:0,active:true,pureCode:true};
ITEMART.key=key=>{key=String(key||'');key=key.startsWith('mat:')?key.slice(4):key;return key==='gem'||key==='diamond'?'ore':key};
ITEMART.has=function(key){return false};
ITEMART.clean=function(c){return c};
ITEMART.load=function(s){if(s)s.state='pure-code';return Promise.resolve('pure-code')};
ITEMART.icon=function(){return null};
ITEMART.url=function(){return null};
ITEMART.refresh=function(){};
ITEMART.loadAll=function(){return Promise.resolve([])};
ITEMART.ready=Promise.resolve('pure-code');
ITEMART.image=null;
window.ITEMART=ITEMART;
