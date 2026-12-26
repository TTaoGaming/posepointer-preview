// Wiring: sources plug into the model, the view draws it, buttons send commands to it.
import {createHandModel,FINGERS} from './model.mjs';
import {loadScans} from './scans.mjs';
import {drawnLigaments} from './ligaments.mjs';
import {drawnSoftParts} from './softparts.mjs';
import {createView} from './view.mjs';
import {createMeasure} from './measure.mjs';
import {sharedCamera} from './tracker.mjs';
import {createTeach,trackingHint,PRESETS} from './teach.mjs';
import {cameraView} from './camera-view.mjs';

const $=id=>document.getElementById(id);
const el=(tag,text,parent,cls)=>{const e=document.createElement(tag);e.textContent=text;if(cls)e.className=cls;parent.append(e);return e};
const css=c=>'#'+c.toString(16).padStart(6,'0');
const model=createHandModel();
// Inside the whiteboard's frame: its bar, menu, pointer and camera serve this page too.
const shared=(()=>{try{return frameElement?.id==='app'?sharedCamera():null}catch{return null}})();
let teach=null;

function button(parent,label,act,pressed){
  const b=el('button',label,parent);b.type='button';b.dataset.dwell='';b.addEventListener('click',act);
  if(pressed)model.watch(()=>b.setAttribute('aria-pressed',String(pressed())));
  return b;
}
function more(open){$('sheet').hidden=!open;$('more')?.setAttribute('aria-expanded',String(open))}

// The hand on the screen follows the hand in the camera. Readings and reports are Hand range's job.
function following(view,looks,clip){
  for(const [key,l] of Object.entries(looks.looks)){
    const b=button($('looks'),l.label,()=>{view.setLook(key);model.repaint()});
    model.watch(()=>b.setAttribute('aria-pressed',String(view.look()===key)));
  }
  const say=$('say');let last='';
  const paint=state=>{
    $('pip').hidden=!state.on||!!state.shared; // on the bar, its own camera view shows the person
    $('cam').hidden=state.recorded||!!state.shared;
    teach?.paint();
    const hint=trackingHint(state,model.state.side==='left'?'Left':'Right',view.split());
    if(hint!==last){last=hint;say.textContent=hint;say.hidden=!hint}
    // while the camera is followed the hint keeps its row, so the hand does not change size as the words come and go
    if(state.on)say.hidden=false;else if(!say.textContent)say.hidden=true;
  };
  const measure=createMeasure({model,view,video:$('cam'),picture:$('points'),clip,shared,onState:paint});
  // a bend is seen from the side
  const sideOn=()=>model.state.finger===null?'Three-quarter':'Thumb';
  // a question keeps its picture: a hand that comes into view does not turn it
  const sideView=()=>{if(!model.state.quiz)view.face(sideOn())};
  const start=async from=>{
    more(false);last='';
    if(shared&&!shared.live&&from==='camera'){say.hidden=false;say.textContent='Press “Tap to start” on the bar first.';return}
    try{await measure.start(from);sideView()}
    catch(e){console.error(e);say.hidden=false;last='';say.textContent=e.name==='NotAllowedError'?'The camera is blocked here.':e.name==='NotFoundError'?'No camera found.':e.name==='NotReadableError'?'Another tab or app is using the camera.':e.name==='TrackerError'?'Hand tracking did not start. Reload the page.':'The camera did not start.'}
  };
  if(shared){
    let greeted=false;
    window.posePointerPage={
      get drawsHands(){return measure.state.on}, // the model is the person's own hand; a second one would cover it
      get actions(){return model.state.quiz?[]:[...(teach?.hands??[]),{label:'Layers and views',run:()=>more(true)}]}, // none of these may change a question // in the bar's own Menu, so that there is only one
      readings(f){shared.take(f);if(!greeted&&f.hands.length){greeted=true;start('camera')}}};
  }
  let finger=null;
  model.watch(()=>{
    paint(measure.state);
    if(model.state.finger!==finger){finger=model.state.finger;if(measure.state.on)sideView()}
  });
  return {measure,start};
}

function controls(view){
  button($('fingers'),'Whole hand',()=>model.focus(null),()=>model.state.finger===null);
  FINGERS.forEach((f,i)=>button($('fingers'),f,()=>model.focus(i),()=>model.state.finger===i));
  const order=['bones','muscles','tendons','ligaments','pulleys','nerves','arteries','veins'];
  for(const l of [...model.layers.values()].sort((a,b)=>order.indexOf(a.key)-order.indexOf(b.key))){
    const b=button($('layers'),l.label,()=>model.toggle(l.key),()=>model.state.on[l.key]);
    const dot=el('i','',b);b.prepend(dot);model.watch(()=>dot.style.background=css(view.colourOf(l.key)));
  }
  if(!shared){const m=button($('layers'),'More',()=>more($('sheet').hidden));m.id='more';m.setAttribute('aria-expanded','false')}
  for(const name of ['Palm','Back','Thumb'])button($('views'),name+' side',()=>{view.face(name);more(false)});
  for(const side of ['left','right'])button($('sides'),side==='left'?'Left hand':'Right hand',()=>{model.side(side);more(false)},()=>model.state.side===side);
  button($('sides'),'Start again',()=>{model.reset();model.preset(PRESETS[1][1]);view.setLook('teaching');model.repaint();teach?.hands[0].run();view.face('Palm');more(false)});
  for(const [d,label] of [['smooth','Smooth'],['light','Light']]){
    const b=button($('detail'),label,()=>{view.setDetail(d);model.repaint();more(false)});
    model.watch(()=>b.setAttribute('aria-pressed',String(view.detail()===d)));
  }
  button($('sheet-top'),'Close',()=>more(false));
  const list=()=>{
    const box=$('list');box.replaceChildren();
    const found=model.find($('search').value);
    for(const l of model.layers.values()){
      const in_=found.filter(s=>s.layer===l.key);if(!in_.length)continue;
      el('h3',l.label,box);
      for(const s of in_){const b=button(box,s.plain,()=>{model.select(s.key);more(false)});el('span',s.standard,b)}
    }
    if(!found.length)el('p','No part with that name.',box);
  };
  $('search').addEventListener('input',list);list();
  model.watch(()=>{
    const card=$('card'),s=!model.state.quiz&&model.state.part&&model.structures.get(model.state.part);
    card.hidden=!s;card.replaceChildren();if(!s)return;
    el('h2',s.plain,card);el('p',s.standard,card,'std');el('p',s.line,card);
    if(s.note)el('p',s.note,card,'src');
    el('p','Source: '+s.source+(model.state.side==='left'?' The left hand is the right hand mirrored.':''),card,'src');
    button(card,'Close',()=>model.select(null));
  });
  addEventListener('keydown',e=>{if(e.key==='Escape'){model.select(null);more(false)}});
}

/** What a person has chosen to look at, for the kit (site/kit) to bring back: hands, layers, finger, part and colours. No camera reading and no answer is in it. */
function chosen(view,looks){
  let last='';
  const save=()=>{
    if(!model.state.quiz)last=JSON.stringify({hands:teach.hands.find(h=>h.on()).key,layers:[...model.layers.keys()].filter(k=>model.state.on[k]),finger:model.state.finger,part:model.state.part,look:view.look()});
    return last; // a question shows layers of its own; those are not the person's choice
  };
  const open=(text,first)=>{
    const {hands,layers,finger,part,look}=JSON.parse(text);
    if(!Array.isArray(layers)||!layers.every(k=>model.layers.has(k))||finger!==null&&!(Number.isInteger(finger)&&FINGERS[finger])||part!==null&&!model.structures.has(part)||!Object.hasOwn(looks.looks,look))throw new TypeError('not a choice this page knows');
    if(!first)teach.hands.find(h=>h.key===hands)?.run(); // on this device the page remembers the hands by itself, together with Hand range
    view.setLook(look);model.focus(finger);model.show(layers);if(part)model.select(part);
  };
  return {save,open};
}

try{
  const scans=await loadScans();
  model.add(scans);
  model.add(drawnLigaments(scans));
  model.add(drawnSoftParts(scans));
  const looks=await (await fetch(new URL('looks.json',import.meta.url))).json();
  // a private preview may carry a recorded hand (tracked points only); a build never has one
  const clip=document.documentElement.dataset.recorded?await (await fetch(document.documentElement.dataset.recorded)).json():null;
  const view=createView($('gl'),model,side=>scans.rig(side),looks,key=>{if(!model.state.quiz)model.select(key)});
  controls(view);
  const tools=following(view,looks,clip);
  model.reset();
  $('dock').prepend($('card'));
  const bank=await (await fetch(new URL('quiz-hand.json',import.meta.url))).json();
  teach=createTeach({bank,model,view,...tools,button,el,more,shared});
  // opened by itself: the same camera view the whiteboard's bar gives, around the page's own camera
  if(!shared)cameraView('anatomy',$('pip'));
  $('status').hidden=true;
  window.handAtlas={model,view,...tools};
  if(shared)window.posePointerPage.work=chosen(view,looks);
}catch(e){console.error(e);$('status').textContent='The hand did not load: '+e.message}
