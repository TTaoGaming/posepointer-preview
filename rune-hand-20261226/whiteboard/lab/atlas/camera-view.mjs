// The camera view for a page opened by itself (the /test/ pages), where the whiteboard's bar is not there to serve it.
// The same three settings and the same saved choice: small picture in a corner, full screen behind the page, or off.
// It only restyles the element that already shows the camera. It opens nothing, records nothing and sends nothing.
const viewKey='posepointer.view.v1', cornerKey='posepointer.view.corner.v1';
const NEXT={pip:'mirror',mirror:'none',none:'pip'}, NAME={pip:'small',mirror:'full',none:'off'};
const read=key=>{try{return JSON.parse(localStorage.getItem(key)||'{}')}catch{return {}}};
const write=(key,app,value)=>{try{localStorage.setItem(key,JSON.stringify({...read(key),[app]:value}))}catch{}};
const CSS=`
[data-camera-view]{transform:scaleX(-1);object-fit:cover}
[data-camera-view=pip]{position:fixed!important;left:var(--cv-x)!important;top:var(--cv-y)!important;right:auto!important;bottom:auto!important;width:var(--cv-w)!important;height:auto!important;aspect-ratio:4/3!important;z-index:2;cursor:pointer;border-radius:12px}
[data-camera-view=mirror]{position:fixed!important;inset:0!important;width:100%!important;height:100%!important;max-width:none!important;aspect-ratio:auto!important;z-index:-1;opacity:.45;border:0!important;border-radius:0!important;pointer-events:none}
[data-camera-view=none]{opacity:0!important;pointer-events:none}
body:has([data-camera-view=mirror]:not([hidden])){background:transparent!important}
#camera-view{min-height:44px;padding:4px 12px}`;
const KEEP='button,a[href],input,select,summary,label,meter,h1,h2,h3,p,small,b,td,th,text,[data-keep-clear]';

export function cameraView(app,box,place=document.querySelector('header')){
  const style=document.createElement('style');style.textContent=CSS;document.head.append(style);
  const button=document.createElement('button');button.type='button';button.id='camera-view';button.dataset.dwell='';place.append(button);
  let view=read(viewKey)[app]??'pip',corner=read(cornerKey)[app]??0;
  // corners of the window, the chosen one first; the picture takes the first that hides no control or reading
  function position(){
    if(view!=='pip'||box.hidden)return;
    const w=Math.round(Math.max(96,Math.min(220,innerWidth*.26))),h=w*.75,g=8;
    const spots=[[innerWidth-w-g,g],[g,g],[g,innerHeight-h-g],[innerWidth-w-g,innerHeight-h-g]];
    for(let y=g;y<=innerHeight-h-g;y+=40)spots.push([innerWidth-w-g,y],[g,y]);
    const taken=[...document.querySelectorAll(KEEP)].filter(e=>!box.contains(e)&&e.checkVisibility?.({opacityProperty:true,visibilityProperty:true})).map(e=>e.getBoundingClientRect()).filter(r=>r.width&&r.height);
    const clear=([x,y])=>!taken.some(r=>x<r.right&&x+w>r.left&&y<r.bottom&&y+h>r.top);
    const spot=[...spots.slice(corner,4),...spots.slice(0,corner),...spots.slice(4)].find(clear);
    box.style.visibility=spot?'':'hidden';
    if(spot)for(const [k,v] of [['--cv-x',spot[0]],['--cv-y',spot[1]],['--cv-w',w]])box.style.setProperty(k,v+'px');
  }
  function show(){
    box.dataset.cameraView=view;button.textContent='Picture: '+NAME[view];button.hidden=box.hidden;
    if(view!=='pip')box.style.visibility='';
    position();
  }
  button.addEventListener('click',()=>{view=NEXT[view];write(viewKey,app,view);show()});
  // holding or tapping the small picture moves it on to the next corner
  box.dataset.dwell='';
  box.addEventListener('click',()=>{if(view!=='pip')return;corner=(corner+1)%4;write(cornerKey,app,corner);position()});
  new MutationObserver(show).observe(box,{attributes:true,attributeFilter:['hidden']});
  setInterval(position,700);addEventListener('resize',position);
  show();
  return {get view(){return view}};
}
