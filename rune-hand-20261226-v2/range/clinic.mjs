// The therapist's own readings, laid out like the record sheet: fingers across, joints down, the camera's range under each box.
// It stores rows through the results sheet and shows what glance.mjs says of them; it does no sums of its own.
import {FINGERS} from '../whiteboard/lab/rom.mjs';
import {beside,byHand} from '../whiteboard/lab/atlas/results.mjs';
import {dayOf} from '../whiteboard/lab/record/correction.mjs';
import {glance,chart,trials,compare,compareWords,COMPARE,POOLED,shown,signed} from '../whiteboard/lab/atlas/glance.mjs';
import {LIGHT} from '../whiteboard/lab/atlas/marks.mjs';

const ROWS=[['mcp','extension'],['mcp','flexion'],['pip','extension'],['pip','flexion'],['dip','extension'],['dip','flexion']],NAME={mcp:'MCP',pip:'PIP',dip:'DIP',ip:'IP'};
const local=t=>{const d=new Date(t);return new Date(d-d.getTimezoneOffset()*6e4).toISOString().slice(0,16)}; // what a date and time field takes
const cap=s=>s[0].toUpperCase()+s.slice(1);

/** @param {{box:HTMLElement, results:any, el:Function, button:Function}} o */
export function createClinic({box,results,el,button}){
  const at={side:'Left',motion:null,goniometer:null,by:'',time:''};const drafts={Left:{},Right:{}},clear=()=>{drafts.Left={};drafts.Right={}};let now=true; // now: the clock runs until a time is typed
  const choice=(parent,label,key,list)=>{const g=el('div','',parent,'choice');g.setAttribute('role','group');g.setAttribute('aria-label',label);for(const [v,t] of list)button(g,t,()=>{at[key]=v;show()}).setAttribute('aria-pressed',String(at[key]===v))};
  function add(){
    const typed=drafts[at.side];
    const time=now?new Date():new Date(at.time);if(!Number.isFinite(+time)||time>Date.now()+6e4)return say('Type the date and time of the reading first. It cannot be later than now.');
    const rows=results.rows(),session=beside(rows,at.side,time.toISOString()),list=[];
    for(const [key,v] of Object.entries(typed)){const [finger,joint,movement]=key.split(' '),camera=rows.find(r=>r.kind==='camera'&&r.time===session&&r.side===at.side&&r.finger===finger&&r.joint===joint&&r.movement===movement);if(camera)list.push({camera,bend:movement==='extension'?-v||0:v})}
    if(!list.length)return say('Type at least one reading.');
    if(at.motion===null)return say('Press Active or Passive first.');
    if(at.goniometer===null)return say('Press Goniometer or By eye first.');
    drafts[at.side]={};results.write(list,{time:time.toISOString(),motion:at.motion,goniometer:at.goniometer,by:at.by.trim()});
    show();say(`${list.length} added. Type the same joint again to record a repeat.`);
  }
  const say=t=>{box.querySelector('.said').textContent=t};
  function show(){
    const typed=drafts[at.side];
    box.hidden=false;const top=box.scrollTop;box.replaceChildren();if(now)at.time=local(Date.now());
    const rows=results.rows(),time=new Date(at.time),session=Number.isFinite(+time)?beside(rows,at.side,time.toISOString()):null,same=session&&dayOf(session)===dayOf(time);
    // the camera's numbers as they stood on that day, the same as on the sheet
    const g=glance(rows.filter(r=>r.kind!=='camera'||r.time<=session)),sheet=chart(g,at.side),own=rows.filter(r=>r.kind!=='camera'&&r.side===at.side&&Number.isFinite(+time)&&dayOf(r.time)===dayOf(time));
    const head=el('div','',box,'top');el('h3','Therapist readings',head);button(head,'Close',()=>{box.hidden=true;clear();now=true});
    const how=el('div','',box,'how'),t=el('label','Date and time',how),i=el('input','',t);i.type='datetime-local';i.value=at.time;i.max=local(Date.now());i.onchange=()=>{at.time=i.value;now=false;show()};
    const b=el('label','Initials',how),init=el('input','',b);init.maxLength=8;init.value=at.by;init.autocomplete='off';init.oninput=()=>{at.by=init.value};
    choice(how,'Hand','side',shown.map(s=>[s,s]));choice(how,'Motion','motion',[['active','Active'],['passive','Passive']]);choice(how,'Measured','goniometer',[[true,'Goniometer'],[false,'By eye']]);
    el('p',!session?`No camera reading of the ${at.side.toLowerCase()} hand yet. Measure with the camera first.`:!same?'No camera reading on that day. Your readings are kept, but not compared.':at.motion==='passive'?'The camera sees active motion. Passive readings are kept, but not compared.':at.goniometer===false?'Readings by eye are kept, but not compared.':'',box,'note');
    if(session){
      const table=el('table','',box,'enter'),tr=el('tr','',el('thead','',table));el('th',at.side,tr);for(const f of FINGERS)el('th',cap(f),tr).style.setProperty('--c',LIGHT[f]);
      const body=el('tbody','',table);
      for(const [joint,movement] of ROWS){
        const line=el('tr','',body),h=el('th',NAME[joint],line);el('small',movement==='flexion'?'Flexion':'Extension',h);h.scope='row';
        for(const finger of FINGERS){
          const d=el('td','',line);if(finger==='thumb'&&joint==='pip')continue;
          const j=finger==='thumb'&&joint==='dip'?'ip':joint,key=`${finger} ${j} ${movement}`,c=sheet.find(r=>r.joint===joint).cells.find(c=>c?.finger===finger),seen=rows.some(r=>r.kind==='camera'&&r.time===session&&r.side===at.side&&r.finger===finger&&r.joint===j&&r.movement===movement);
          if(!seen){el('small','not seen',d);continue}
          const v=el('input','',d);Object.assign(v,{type:'number',min:-90,max:150,step:1,value:typed[key]??'',placeholder:'–'});v.setAttribute('aria-label',`${finger} ${NAME[j]} ${movement}, degrees${movement==='extension'?', minus is short of straight':''}`);
          v.oninput=()=>{if(Number.isFinite(v.valueAsNumber)&&Math.abs(v.valueAsNumber)<=150)typed[key]=v.valueAsNumber;else delete typed[key]};
          el('small',movement==='flexion'?c.range:c.extRange,d,'cam');
          const mine=own.filter(r=>r.finger===finger&&r.joint===j&&r.movement===movement&&r.motion===at.motion);if(mine.length){el('small',mine.map(r=>movement==='extension'?signed(r.bend_deg):`${r.bend_deg}`).join(', '),d,'mine');
            const last=mine.at(-1).bend_deg,theirs=Number(movement==='extension'?signed(last):last),ours=movement==='flexion'?c.flex:c.ext;
            if(/^[+-]?\d+$/.test(ours)){const by=theirs-Number(ours);el('small',`differs ${by>0?'+':''}${by}°`,d,'gap')}}
        }
      }
      el('p','Under each box: the camera\'s range that day. Bold: what you typed. Differs: yours minus the camera\'s average. Extension: - is short of straight, + is past it.',box,'note');
      button(el('div','',box,'row'),'Add these readings',add,'main');
    }
    el('p','',box,'said').setAttribute('role','status');
    if(session)facts(rows,session);
    if(own.length){
      const d=el('details','',box),l=el('ul','',(el('summary',`Readings typed for this day (${own.length})`,d),d));
      for(const r of own){const item=el('li',`${new Date(r.time).toLocaleTimeString(undefined,{timeStyle:'short'})} ${cap(r.finger)} ${NAME[r.joint]} ${r.movement} ${r.movement==='extension'?signed(r.bend_deg):r.bend_deg}°, ${r.motion}, ${r.method}${r.by?`, ${r.by}`:''} `,l);button(item,'Remove',()=>{results.remove(r.id);show();box.querySelector('details')?.setAttribute('open','')})}
    }
    el('p','Nothing is kept or sent. Export all to keep these readings; New person clears them.',box,'note');box.scrollTop=top;
  }
  /** How far off this camera was, then every number three ways: the camera's, the correction, the corrected one. */
  function facts(rows,session){
    const q=compare(rows,session);el('h4','This camera against your goniometer',box);
    if(!q.rows.length)el('p',`No pairs yet. A pair is a camera reading and a goniometer reading of one joint on one day. A correction needs ${q.need.fewest} pairs over ${q.need.days} days.`,box,'note');
    else{
      grid(COMPARE,q.rows.map(compareWords),'facts');
      el('p',POOLED,box,'note');
      el('p','Too straight: the goniometer read more bend. Varies: how much that changes from pair to pair. Your repeats: how much your own readings of one joint differ, not camera error.',box,'note');
    }
    if(q.elsewhere)el('p',`${q.elsewhere} pairs came from another camera or device. They are never used for this one.`,box,'note');
    const list=trials(glance(rows.filter(r=>r.kind!=='camera'||r.time<=session))).filter(r=>r[at.side]?.fixed);if(!list.length)return;
    el('h4',`${at.side} hand, corrected`,box);
    grid(['Joint','Camera','Correction','Corrected','Range'],list.map(r=>{const e=r[at.side],f=e.fixed;return [`${r.finger} ${r.joint} ${r.movement.toLowerCase()}`,e.avg,f.by,f.avg,f.low===f.high?`about ${f.low}`:`${f.low} to ${f.high}`]}),'three');
    el('p','The camera number stays as it was. The corrected one is an estimate for this person, this device and this camera.',box,'note');
  }
  function grid(head,list,cls){const t=el('table','',box,cls),h=el('tr','',el('thead','',t)),b=el('tbody','',t);for(const x of head)el('th',x,h);for(const r of list){const tr=el('tr','',b);r.forEach((x,i)=>{el(i?'td':'th',x,tr).dataset.head=head[i]})}}
  return {show(side){
    const has=s=>results.rows().some(r=>r.kind==='camera'&&r.side===s);
    at.side=side||(has(at.side)?at.side:shown.find(has)??shown[0]);clear();now=true;show()}};
}
