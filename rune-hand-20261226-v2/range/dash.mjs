// The picture dashboard chosen: both hands with a mark on each joint, then bar, line and range for each joint, dials for
// the open one. It draws the same numbers as the table (glance.mjs) and does no angle maths of its own.
import {chart,CLINIC,shown} from '../whiteboard/lab/atlas/glance.mjs';
import * as str from './straight.mjs';
import {DARK,marker,rangeBar,spark,gauge,hands} from './dashmarks.mjs';
import {DAILY} from '../whiteboard/lab/atlas/checked.mjs';
import {FINGERS} from '../whiteboard/lab/rom.mjs';

/** Our own choices, not a clinical rule: within NEAR of the top of daily use reaches it; all of it CLEAR below is less. */
const NEAR=10,CLEAR=15;
export const WORDS={reach:'Bends about as far as daily tasks need',close:'Too close to call',short:'Less bend than daily tasks need, this time',quiet:'Not judged'};
const cap=s=>s[0].toUpperCase()+s.slice(1),NAME={mcp:'knuckle',pip:'middle joint',dip:'end joint',ip:'end joint'};

/** One hand's joint as the drawings take it. why: what is said instead of a number. */
function one(q,finger,joint){
  if(!q?.flex)return {state:'quiet',low:null,p95:null,line:null,opens:null,why:q?.odd?'Can\u2019t read this joint from here':'Not measured'};
  const e=q.flex,open=q.open?{high:q.open[1],flat:q.open[0]>=-10&&q.open[1]<=10,low:q.open[0]}:null;
  if(e.past)return {state:'quiet',low:null,p95:null,line:null,opens:open,why:'Can\u2019t read this joint from here'};
  const use=finger==='thumb'||joint==='dip'?null:DAILY[joint];
  const state=!use?'quiet':(open&&open.low>Math.max(NEAR,use[0]))||e.high<use[1]-CLEAR?'short':e.low>=use[1]-NEAR?'reach':'close';
  return {state,low:e.low,high:e.high,p05:q.p05,p95:q.p95,line:q.line,opens:open,readings:q.readings,why:''};
}
const range=q=>q.low===null?'':q.low===q.high?`about ${q.low}°`:`${q.low}–${q.high}°`;
const opens=q=>!q.opens?'Not seen open':q.opens.flat?'Opens flat':q.opens.low>0?q.opens.low===q.opens.high?`Opens to about ${q.opens.high}°`:`Opens to ${q.opens.low}–${q.opens.high}°`:q.opens.low===q.opens.high?`Opens about ${-q.opens.high}° past flat`:`Opens ${-q.opens.high} to ${-q.opens.low}° past flat`;

/** Every joint of both hands as the drawings take it. */
export const joints=g=>g.fingers.flatMap(f=>f.joints.map(joint=>({finger:f.finger,joint,name:`${f.name}${f.finger==='middle'?' finger':''} ${NAME[joint]} (${CLINIC[joint]})`,...Object.fromEntries(shown.map(s=>[s,one(f[s]?.[joint],f.finger,joint)]))})));

/** @param {{box:HTMLElement,g:any,el:Function,button:Function,picture:any,finger:number|null,open:string,pick:Function,clinic:Function}} o */
export function dashboard({box,g,el,button,picture,finger,open,move='ext',pick,clinic}){
  const put=(html,parent)=>{const t=document.createElement('template');t.innerHTML=html;parent.append(t.content)};
  const svg=(w,h,s,cls)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" class="${cls}" aria-hidden="true">${s}</svg>`;
  const dot=(state,parent)=>put(svg(16,16,marker(state,8,8,5,DARK),'dot'),parent);
  const all=joints(g);
  // left and right differ by the table's own rule (ranges do not meet and lie well apart), so the two screens agree
  const marked=new Set(chart(g,'Left').flatMap(r=>r.cells.filter(c=>c?.differs&&r.joint!=='total').map(c=>`${c.finger} ${r.joint}`)));
  const gap=all.filter(j=>marked.has(`${j.finger} ${j.joint==='ip'?'dip':j.joint}`)&&!j.Left.why&&!j.Right.why).map(j=>{const [a,b]=j.Left.low>j.Right.high?shown:['Right','Left'];return {j,side:a,low:j[a].low-j[b].high,high:j[a].high-j[b].low}}).sort((a,b)=>b.low-a.low)[0];
  box.replaceChildren();
  const which=el('div','',box,'moves');for(const [k,t] of [['ext','Straightening'],['flex','Bending']])button(which,t,()=>pick({finger,open:'',move:k})).setAttribute('aria-pressed',String(move===k));
  if(move==='ext')return straightening({box,g,el,button,picture,finger,pick});
  const left=el('div','',box,'glance'),right=el('div','',box,'each');
  const sum=el('div','',left,'sum');
  for(const side of shown){
    const t=el('div','',sum,'tile');el('small',`${side} hand`,t);const n=el('div','',t,'counts'),of=all.map(j=>j[side]);
    if(of.every(q=>q.why==='Not measured')){el('small','Not measured',n);continue}
    for(const k of ['reach','close','short']){const c=el('span','',n);dot(k,c);el('b',of.filter(q=>q.state===k).length,c);c.title=WORDS[k]}
    const no=of.filter(q=>q.why).length;if(no)el('small',`${no} not read`,t);
  }
  const m=el('div','',left,'most');m.hidden=shown.length<2;el('small','Left and right',m);const both=shown.every(s=>g.fingers.some(f=>f[s]));el('b',!both?'Only one hand measured':gap?gap.j.name:'No clear difference',m);if(!both){}else if(gap)el('span',`${gap.side} bends ${gap.low===gap.high?`about ${gap.low}`:`${gap.low}–${gap.high}`}° more`,m);else el('small','Under 25° apart is not called: the view alone can move a reading that much.',m);
  const key=el('p','',left,'keys');for(const k of ['reach','close','short','quiet']){const s=el('span','',key);dot(k,s);s.append(WORDS[k])}
  const pic=hands({all},picture,340,DARK,finger===null?null:FINGERS[finger],q=>q.low===q.high?`about ${q.low}`:`${q.low}–${q.high}`);put(svg(340,pic.height+2,pic.svg,'pic'),left);
  const cap2=el('div','',left,'names');for(const side of shown)el('span',`${side}, back of hand`,cap2);
  el('p','Daily tasks: 20 everyday tasks measured in ten people (Bain 2015). Each bar is the spread of our own camera readings, lowest to highest. It is not the error against a goniometer.',left,'fine');
  const chips=el('div','',right,'chips');
  for(const [i,t] of [[null,'All'],...FINGERS.map((f,i)=>[i,cap(f)])])button(chips,t,()=>pick({finger:i,open,move})).setAttribute('aria-pressed',String(i===finger));
  for(const j of all.filter(j=>finger===null||j.finger===FINGERS[finger])){
    const key=`${j.finger} ${j.joint}`,on=open===key,row=el('div','',right,'joint'),b=button(row,'',()=>pick({finger,open:on?'':key,move}),'name');
    b.setAttribute('aria-expanded',String(on));el('b',j.name,b);el('span',on?'Close':'Open',b,'hint');
    for(const side of shown){
      const q=j[side],l=el('div','',row,'jline '+q.state);el('span',side[0],l,'side');dot(q.state,l);
      if(q.why){el('span',q.why,l,'why');continue}
      const use=j.finger==='thumb'||j.joint==='dip'?null:DAILY[j.joint];
      put(svg(180,24,rangeBar(q,use,2,7,176,DARK),'bar'),l);put(svg(80,24,spark(q,use,1,1,78,22,DARK),'spark'),l);el('b',range(q),l,'range');
    }
    if(!on)continue;
    const more=el('div','',row,'more');
    for(const side of shown){
      const q=j[side],c=el('div','',more);el('small',`${side} hand`,c);
      if(!q.why){put(svg(132,92,`<g transform="translate(8 -4)">${gauge(q,j.finger==='thumb'||j.joint==='dip'?null:DAILY[j.joint],DARK)}</g>`,'gauge'),c);el('b',range(q),c);el('small',opens(q),c);if(q.readings)el('small',`${q.readings} readings`,c)}
      else el('b',q.why,c);
      button(c,'Add a clinic reading',()=>clinic(side),'add');
    }
  }
}
function straightening({box,g,el,button,picture,finger,pick}){
  const put=(html,parent)=>{const t=document.createElement('template');t.innerHTML=html;parent.append(t.content)};
  const svg=(w,h,s,cls)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" class="${cls}" aria-hidden="true">${s}</svg>`;
  const dot=(state,parent)=>put(svg(16,16,str.marker(state,8,8,5,DARK),'dot'),parent),all=str.joints(g);
  const left=el('div','',box,'glance'),right=el('div','',box,'each'),sum=el('div','',left,'sum');
  for(const side of shown){
    const t=el('div','',sum,'tile');el('small',`${side} hand`,t);const n=el('div','',t,'counts');
    if(all.every(j=>j[side].why)){el('small','Not measured',n);continue}
    for(const k of ['reach','short','close']){const c=el('span','',n);dot(k,c);el('b',all.filter(j=>j[side].state===k).length,c)}
  }
  const key=el('p','',left,'keys');for(const k of ['reach','short','close','quiet']){const s=el('span','',key);dot(k,s);s.append(k==='quiet'?'Partly, or not measured':str.KEYS[k])}
  const pic=hands({all},picture,340,DARK,finger===null?null:FINGERS[finger],q=>q.text);put(svg(340,pic.height+2,pic.svg,'pic'),left);
  const names=el('div','',left,'names');for(const side of shown)el('span',`${side}, back of hand`,names);
  el('p','Each bar is the spread of our own camera readings, lowest to highest. It is not the error against a goniometer. The line is straight. Minus is short of straight, plus is past it.',left,'fine');
  const chips=el('div','',right,'chips');
  for(const [i,t] of [[null,'All'],...FINGERS.map((f,i)=>[i,cap(f)])])button(chips,t,()=>pick({finger:i,open:'',move:'ext'})).setAttribute('aria-pressed',String(i===finger));
  for(const j of all.filter(j=>finger===null||j.finger===FINGERS[finger])){
    const row=el('div','',right,'joint');el('b',j.name,row,'title');
    for(const side of shown){
      const q=j[side],l=el('div','',row,'jline '+q.state);el('span',side[0],l,'side');dot(q.state,l);
      if(q.why){el('span',q.why,l,'why');continue}
      put(svg(260,24,str.bar(q,2,7,256),'bar'),l);el('b',`${q.text}°`,l,'range');
    }
  }
}
