// The anatomy teaching screen: three views, one hand, hand tracking with a freeze, quizzes and own cards.
// Everything else (fingers, single layers) moves into the one Menu's sheet. No hand math here.
import {createQuiz} from './quiz.mjs';
import {EXTENSOR} from './scans.mjs';
import {setting,choose} from '../store/store.mjs';

const $=id=>document.getElementById(id);

export const PRESETS=[
  ['Bones',['bones','ligaments']],
  ['Movement',['bones','muscles','tendons','ligaments']],
  ['Nerves and blood',['bones','nerves','arteries','veins']]];
/** What the person is told when the hand is not following them; '' when it is. */
export const trackingHint=(state,side,both=false)=>!state.on?'':state.failed?'Hand tracking stopped. Reload the page.':state.stopped?'No camera picture. Check the camera on the bar.':
  state.seen?'':state.other?`I see your ${state.other} hand. Tap "${state.other==='left'?'Left':'Right'}" or "Both".`:both?'No hand in view. Show your hands to the camera.':'No hand in view. Show one hand to the camera.';

export function createTeach({model,view,measure,start,button,el,more,shared,bank}){
  const dock=$('dock'),sheet=$('sheet'),first=$('views').previousElementSibling;
  // step by step: these stay available, one Menu away
  for(const [title,node] of [['Layers',$('layers')],['Fingers',$('fingers')]]){
    const h=document.createElement('h2');h.textContent=title;sheet.insertBefore(h,first);sheet.insertBefore(node,first);
  }

  const presets=el('div','',document.querySelector('header'));presets.id='presets';presets.setAttribute('role','group');presets.setAttribute('aria-label','Views');
  for(const [label,keys] of PRESETS){
    const same=()=>[...model.layers.keys()].every(k=>!!model.state.on[k]===keys.includes(k));
    button(presets,label,()=>{model.preset(keys);more(false)},same);
  }

  // the tracking hint sits under the hand, not over its fingertips
  dock.append($('say'));
  const colours=el('div','',dock);colours.id='key';colours.setAttribute('aria-label','Colour key');
  model.watch(()=>{
    colours.replaceChildren();
    const chip=(label,colour)=>{const item=el('span',label,colours),dot=el('i','',item);dot.style.background='#'+colour.toString(16).padStart(6,'0');item.prepend(dot)};
    for(const l of model.layers.values()){
      if(!model.state.on[l.key])continue;
      const split=l.key==='tendons'&&view.look()==='teaching';
      chip(split?'Tendons that bend':l.label,view.colourOf(l.key));
      if(split)chip('Tendons that straighten',EXTENSOR);
    }
  });

  const row=el('div','',dock);row.id='controls';
  let frozen=false,count=0,timer=0;const last={};
  const raw=view.pose.bind(view);
  view.pose=(angles,tags,side=model.state.side)=>{if(!frozen&&!model.state.quiz){last[side]={angles,tags};raw(angles,tags,side)}};
  // the numbers must stay with the picture: take them at the same moment, not as the camera goes on
  function hold(){
    frozen=true;
    for(const [side,{angles,tags}] of Object.entries(last)){const kept=tags&&[0,1,2,3,4].map(tags);raw(angles,kept&&(f=>kept[f]),side)}
  }
  const track=button(row,'Hand tracking',()=>{
    if(measure.state.busy)return;if(measure.state.on){thaw();measure.stop();view.face('Palm')}else start('camera')});
  const freeze=button(row,'Freeze',()=>{
    if(frozen||count){thaw();return}
    count=3;say();timer=setInterval(()=>{if(--count<=0){clearInterval(timer);hold()}say()},1000);
  });
  // which hands are on screen: a choice kept on this device under core.hands, which Hand range uses too
  const which=el('div','',dock);which.id='hands';which.setAttribute('role','group');which.setAttribute('aria-label','Hands shown');
  let hands='both';
  function show(choice){
    hands=choice;thaw();
    measure.hold=choice!=='both';if(choice!=='both')model.side(choice);
    view.setBoth(choice==='both');view.face('Palm');
    for(const b of which.children)b.setAttribute('aria-pressed',String(b.dataset.hands===choice));
  }
  for(const [key,label] of [['both','Both'],['left','Left'],['right','Right']]){
    const b=button(which,label,()=>{show(key);choose('core.hands',key).catch(e=>console.warn('The choice of hands was not kept.',e.message))});b.dataset.hands=key;
  }
  show(hands);
  setting('core.hands').then(v=>{if(['left','right'].includes(v))show(v)}).catch(()=>{});
  function thaw(){clearInterval(timer);count=0;frozen=false;say()}
  function say(){
    // however tracking was stopped, a held hand goes with it
    if(!measure.state.on&&(frozen||count)){clearInterval(timer);count=0;frozen=false;for(const side of Object.keys(last)){delete last[side];raw(null,null,side)}}
    track.textContent=measure.state.busy?'Starting…':measure.state.on?'Stop tracking':'Hand tracking';
    track.disabled=measure.state.busy;
    freeze.textContent=frozen?'Unfreeze':count?`Hold… ${count}`:'Freeze';
    freeze.disabled=!measure.state.on&&!frozen;freeze.setAttribute('aria-pressed',String(frozen));
  }
  say();
  if(!shared){const m=button(row,'More',()=>more($('sheet').hidden));m.id='more'}

  // quizzes and own cards take the place of the controls, under the hand
  const study=el('div','',dock);study.id='study';
  let held=false;
  const quiz=createQuiz({model,view,dock,button,el,more,bank,hide:on=>{
    // the hand asked about is the hand that stays: the camera may not switch sides mid quiz
    if(on){held=measure.hold;measure.hold=true}else measure.hold=held;
    row.hidden=study.hidden=which.hidden=colours.hidden=on;
    if(on)for(const side of ['left','right'])raw(null,null,side); // a question shows the resting hand, not the last camera pose
   if(on)more(false);thaw()}});
  button(study,'Quiz',()=>quiz.picker());button(study,'My cards',()=>quiz.sets());
  model.watch(()=>{for(const b of presets.children)b.disabled=!!model.state.quiz});

  model.preset(PRESETS[1][1]);view.setLook('teaching');model.repaint();
  return {paint:say,
    // the same three choices at the top of the bar's Menu
    hands:[['both','Both hands'],['left','Left hand'],['right','Right hand']].map(([key,label])=>({key,label,on:()=>hands===key,
      run:()=>{if(!model.state.quiz)which.querySelector(`[data-hands=${key}]`).click()}}))};
}
