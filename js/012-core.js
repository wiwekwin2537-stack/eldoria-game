// v5.110 Pure-Code 100% Town Buildings & Decor (zero external PNG/WebP downloads)
const ART={};for(const n of ['castle','market','inn','house1','house2','fountain','cobble']){ART[n]=ASSETS[n]}

/* TOWNART API preserved as pure-code stub so all building/door/shop/roof hooks work with zero bitmap overhead */
const TOWNART={settled:true,pureCode:true,pending:[],sheets:{shops:{src:'',state:'pure-code'},landmarks:{src:'',state:'pure-code'}},frames:{
 house:{sheet:'shops',r:[25,47,396,383]},gear:{sheet:'shops',r:[463,20,408,410],d:[.405,.665,.135,.852]},
 store:{sheet:'shops',r:[905,45,404,385],d:[.66,.63,.15,.85]},inn:{sheet:'shops',r:[1343,40,416,386],d:[.506,.65,.16,.85]},
 skill:{sheet:'shops',r:[18,435,408,424],d:[.485,.656,.16,.85]},potion:{sheet:'shops',r:[464,488,404,371],d:[.46,.65,.15,.85]},
 guild:{sheet:'shops',r:[895,432,424,428],d:[.446,.675,.15,.88]},fashion:{sheet:'shops',r:[1346,467,417,392],d:[.472,.66,.15,.88]},
 castle:{sheet:'landmarks',r:[19,2,540,475]},bank:{sheet:'landmarks',r:[570,16,409,458],d:[.486,.69,.175,.91]},
 ware:{sheet:'landmarks',r:[1024,62,486,414],d:[.519,.655,.214,.90]},seal113:{sheet:'landmarks',r:[37,500,505,488],d:[.495,.715,.174,.925]},
 tower:{sheet:'landmarks',r:[600,478,331,514]},templeFloor:{sheet:'landmarks',r:[1132,726,270,258]},
 templeRear:{sheet:'landmarks',r:[1138,492,266,234]},templePillar:{sheet:'landmarks',r:[1020,774,124,216]}
}};
TOWNART.ready=function(){return false};
TOWNART.paint=function(){return false};
TOWNART.watch=function(){};
TOWNART.buildingScale=1.42;
TOWNART.bind=function(k,role,x,y,w,h,fallback,after,shop){
 if(window.TOWNLIFE)TOWNLIFE.register(role,x,y,w,h,shop);
 if(fallback)fallback();
 if(after)after(false);
 /* Pure-code roof occlusion prop so hero walks cleanly behind house/shop roofs */
 if((shop||role==='house')&&fallback&&typeof prop==='function'){
  const roofH=Math.round(h*.44),sortY=y+roofH+8;
  prop(kk=>{kk.save();kk.beginPath();kk.rect(x-2,y-2,w+4,roofH+2);kk.clip();
   const bImg=ART[(shop&&shop.img)||'house1'];
   if(bImg)kk.drawImage(bImg,x,y,w,h);
   kk.restore()},sortY,x-2,y-2,w+4,roofH+2,false,true);
 }
};
TOWNART.door=function(){return null};
TOWNART.finish=function(){this.settled=true};
window.TOWNART=TOWNART;

/* DECOR560 pure-code stub: zero WebP loads */
const DECOR560={pureCode:true,sheets:{},pending:[]};
DECOR560.ready=function(){return false};
DECOR560.load=function(){return Promise.resolve('pure-code')};
DECOR560.flush=function(){};
DECOR560.watch=function(){};
DECOR560.draw=function(){return false};
window.DECOR560=DECOR560;
