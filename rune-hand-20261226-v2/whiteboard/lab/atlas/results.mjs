// The results sheet: camera value, the therapist's own reading beside it, the numbers from an opened file, and export.
// Everything lives in this page's memory; closing the page forgets it. Rows are only ever added (record.mjs).
import {open,append,toJSON,toCSV} from '../record/record.mjs';
import {fitAll,correct,table,dayOf,RULES} from '../record/correction.mjs';
import {curls,addCurls,profile} from '../record/profile.mjs';
import {report,save} from '../record/share.mjs';
import {words,signed} from '../report.mjs';
import {FINGERS} from '../rom.mjs';
import {JOINTS,withheld,possible} from './check.mjs';
import {HOW} from './checked.mjs';
import {JOINT} from './measure.mjs';

const cap=s=>s[0].toUpperCase()+s.slice(1);
const MOVE={extension:'straighten',flexion:'bend'},CLINIC={mcp:'MCP',pip:'PIP',dip:'DIP',ip:'IP'};
export const plain=(v,movement)=>movement==='flexion'?`${v}°`:v>0?`${v}° short of straight`:v<0?`${-v}° past straight`:'straight';
const day=t=>new Date(t).toLocaleDateString(undefined,{month:'short',day:'numeric'});
const last=a=>a[a.length-1];
// a reading is printed as the range it was held in, never as one exact number; files from before that keep their number
const held=(r,movement)=>r.low_deg===null||r.low_deg===undefined?null:movement==='flexion'?`${r.low_deg}–${r.high_deg}°`:r.low_deg===r.high_deg?signed(r.low_deg,'open'):`${signed(r.high_deg,'open')} to ${signed(r.low_deg,'open')}`;
/** Camera rows for one joint and movement, oldest first; recorded-hand rows never mix with a person's own. */
const kept=list=>list.filter(r=>r.points==='picture'===(last(list).points==='picture')); // never two methods in one line
export const history=(rows,side,finger,joint,movement,sample)=>kept(rows.filter(r=>r.kind==='camera'&&r.side===side&&r.finger===finger&&r.joint===joint&&r.movement===movement&&!!r.sample===sample).sort((a,b)=>Date.parse(a.time)-Date.parse(b.time)));
/** The newest reading a person made of the same movement as this camera row; a passive one never stands in for an active one. */
export const byHand=(rows,camera)=>last(rows.filter(r=>r.of===camera.id&&r.motion===camera.motion).sort((a,b)=>Date.parse(a.time)-Date.parse(b.time)));
/** The camera session a reading made at this time stands beside: the same day's nearest, else the nearest of all. */
export function beside(rows,side,time){
  const at=Date.parse(time),far=r=>(dayOf(r.time)===dayOf(time)?0:1e15)+Math.abs(Date.parse(r.time)-at);
  return rows.filter(r=>r.kind==='camera'&&r.side===side&&!r.sample).sort((a,b)=>far(a)-far(b))[0]?.time??null;
}

/** The id for readings from the phone or computer of this name: the one in the person's own file, else a new random one. */
export const deviceId=(rows,phone,fresh)=>last(rows.filter(r=>r.kind==='camera'&&r.device&&r.phone===phone))?.device??fresh;
/** Earlier numbers compare only when they came from the same device. */
const sameDevice=(list,r)=>r.device?list.filter(x=>x.device===r.device):[];

export function createResults({box,model,button,el,measure,stamp,phone='unknown',sheet=()=>({}),onChange=()=>{}}){
  const made=new Map(); // one new id for each device name typed in this visit
  const mine=new Set(); // camera rows measured in this visit; only these take a changed device name
  const device=()=>{if(!made.has(phone))made.set(phone,crypto.randomUUID());return {device:deviceId(rows.filter(r=>!mine.has(r.id)),phone,made.get(phone)),phone}};
  const named=()=>{const d=device();rows=rows.map(r=>mine.has(r.kind==='camera'?r.id:r.of)?{...r,...d}:r);ranges=ranges.map(c=>fresh.has(c.time)?{...c,device:d.device}:c)};
  const fresh=new Set(); // times of this visit's finger ranges
  let rows=[],ranges=[],said='',who='',gonio=true,opened=false,unsaved=false;
  const side=()=>model.state.side==='left'?'Left':'Right';
  // what the page shows is the newest session of this hand
  const newest=()=>last(rows.filter(r=>r.kind==='camera'&&r.side===side()).sort((a,b)=>Date.parse(a.time)-Date.parse(b.time)));
  function tell(text){said=text;if(!box.hidden)show();onChange(text)}
  /** Typed readings, each a row of its own beside its camera row. bend: positive toward the palm. Two at one time are two repeats. */
  function write(list,{time=new Date().toISOString(),motion='active',goniometer=gonio,by=who}={}){
    const kind=goniometer?'clinic':'therapist';
    rows=append(rows,list.map(({camera,bend})=>({...camera,id:`${camera.id}/${kind}/${time}/${crypto.randomUUID().slice(0,8)}`,kind,of:camera.id,time,motion,bend_deg:bend,other_deg:null,low_deg:null,high_deg:null,p05_deg:null,p95_deg:null,readings:null,skipped:null,seconds:null,line:null,by:by||null,method:goniometer?'goniometer':'by eye',tries:null,trust:null,
      // the bar and the way it was taken belong to the camera's reading, never to a person's
      value_deg:null,band_low_deg:null,band_high_deg:null,band_view:null,band_enough:null,band_source:null,band_version:null,taken:null,band_caution:null})));
    unsaved=true;
  }
  function entry(cell,camera){
    const mine=byHand(rows,camera),i=el('input','',cell),turn=camera.movement==='extension'?-1:1,was=mine?turn*mine.bend_deg||0:'';
    Object.assign(i,{type:'number',min:-60,max:150,step:1,inputMode:'numeric',placeholder:'–',value:was});
    i.setAttribute('aria-label',`Therapist reading, ${camera.finger} ${JOINT[camera.joint]} ${MOVE[camera.movement]}, degrees${turn<0?', minus is short of straight':''}`);
    i.onchange=()=>{
      // typed the way a clinic writes it: minus = short of straight. The file keeps bend as positive (record.mjs).
      const v=turn*i.valueAsNumber||0;if(!Number.isFinite(i.valueAsNumber)||Math.abs(v)>150||v===mine?.bend_deg){i.value=was;return}
      write([{camera,bend:v}]);
      tell('Reading added beside the camera value.');
    };
  }
  function line(cell,list){
    if(list.length<2)return;
    const v=list.map(r=>r.bend_deg),lo=Math.min(...v),hi=Math.max(...v),ns='http://www.w3.org/2000/svg',s=document.createElementNS(ns,'svg');
    const at=v.map((y,i)=>[6+108*i/(v.length-1),24-18*(hi>lo?(y-lo)/(hi-lo):.5)]);
    s.setAttribute('viewBox','0 0 120 30');s.setAttribute('aria-hidden','true');
    const p=document.createElementNS(ns,'polyline');p.setAttribute('points',at.join(' '));s.append(p);
    for(const [x,y] of at){const c=document.createElementNS(ns,'circle');c.setAttribute('cx',x);c.setAttribute('cy',y);c.setAttribute('r',3);s.append(c)}
    cell.append(s);el('small',`${day(list[0].time)}: ${v[0]}°, ${day(last(list).time)}: ${last(v)}°`,cell);
  }
  const make={pdf:async()=>page(rows,stamp,await sheet(rows)).pdf(),csv:async()=>(await sheet(rows)).csv??toCSV(rows),json:()=>toJSON(rows,{...profile(ranges,ranges.at(-1)?.device??null),curls:ranges,corrections:table(rows)})};
  async function give(kind){
    const file=`hand-range-${rows.some(r=>r.sample)?'SAMPLE-':''}${new Date().toISOString().slice(0,10)}.${kind}`;
    try{await save(file,await make[kind]());if(kind==='json')unsaved=false;tell(`Saved ${file}.`)}catch(e){console.error(e);tell('Not saved: '+e.message)}
  }
  async function openFile(file){
    try{
      // the file's rows come first and stay as they were; this visit's rows are added after them
      const text=await file.text(),old=open(text),before=curls(JSON.parse(text).curls);
      // one file is one person: a second file takes the place of the first and is never added to it
      if(opened&&unsaved)return tell('Save this profile first. Then open the other one.');
      // readings that are saved already, or came from another file, stay out of it: only this visit's unsaved ones join
      if(opened||!unsaved){rows=[];ranges=[];mine.clear();fresh.clear()}
      rows=append(old,rows);ranges=addCurls(before,ranges);opened=true;named();
      const l=last(old);if(l&&!rows.some(r=>r.side===side()))model.side(l.side==='Left'?'left':'right');
      tell(`Opened ${old.length} rows.`);
    }catch(e){tell(e.message)}
  }
  function show(){
    box.replaceChildren();
    const top=el('div','',box,'top'),now=newest();el('h2',`${side()} hand`,top);button(top,'Close',()=>{box.hidden=true});
    if(said)el('p',said,box,'said');
    if(!now)el('p','Angles not measured yet. Press '+(measure.state.on?'Check':'Measure')+', or open your last file.',box);
    else{
      const sample=!!now.sample,fits=fitAll(rows),only=model.state.finger;
      el('p',`${sample?'SAMPLE, recorded hand. ':''}${new Date(now.time).toLocaleString()}`,box,'src');
      const table=el('table','',box),head=el('tr','',el('thead','',table));for(const h of ['Joint','Camera','Therapist °'])el('th',h,head);
      const body=el('tbody','',table);
      FINGERS.forEach((finger,i)=>{
        if(only!==null&&only!==i)return;
        const th=el('th',cap(finger),el('tr','',body));th.colSpan=3;
        for(const joint of JOINTS(finger))for(const movement of ['extension','flexion']){
          const list=history(rows,side(),finger,joint,movement,sample),r=last(list),tr=el('tr','',body),name=el('td',`${JOINT[joint]}, ${MOVE[movement]}`,tr);
          const cam=el('td','',tr),own=el('td','',tr);
          if(!r||r.time!==now.time){cam.textContent='palm to the camera, then measure again';continue}
          entry(own,r);
          const fixed=correct(r,fits),raw=withheld(r);
          el(raw?'small':'b',(raw?'raw ':'')+(held(r,movement)??plain(r.bend_deg,movement)),cam);
          const notes=[r.tries?.includes(' ')&&`tries ${r.tries}`,r.other_deg!==null&&`second method ${r.other_deg}°`,fixed&&`with your clinic readings ${plain(Math.round(fixed.bend_deg),movement)} ±${Math.round(fixed.band)}°`].filter(Boolean);
          if(notes.length)el('small',notes.join(' · '),cam);
          if(!sample)line(name,raw?sameDevice(list,r):list);
        }
      });
      const by=el('div','',box,'by'),l=el('label','Therapist initials ',by),init=el('input','',l);init.maxLength=8;init.value=who;init.onchange=()=>{who=init.value.trim()};
      const g=el('label','',by),c=el('input','',g);c.type='checkbox';c.checked=gonio;c.onchange=()=>{gonio=c.checked};g.append(' Measured with a goniometer');
      const on=el('div','',box,'by'),d=el('label','This phone or computer ',on),dn=el('input','',d);dn.className='wide';dn.maxLength=40;dn.value=now.phone??phone;dn.disabled=!mine.has(now.id);
      const known=el('datalist','',on);known.id='devices';dn.setAttribute('list','devices');
      for(const n of new Set(rows.filter(r=>r.device&&!mine.has(r.id)).map(r=>r.phone)))el('option','',known).value=n;
      dn.onchange=()=>{phone=dn.value.trim()||phone;named();tell('Device name changed.')};
      const most=Math.max(0,...[...fits.values()].map(f=>f.n));
      el('p',[...fits.values()].some(f=>f.use)?'Some joints also show a number corrected with the clinic readings in your file. The camera number stays as it was.':`Clinic readings teach this device its own error: ${RULES.fewest} for a joint, over ${RULES.days} days, are needed. The most so far is ${most}.`,box,'src');
      if(sample)el('p','This is one recorded session.',box,'src');
      else if(!rows.some(r=>r.kind==='camera'&&!!r.sample===sample&&r.time!==now.time&&r.side===now.side))el('p','Nothing is kept here. Save your file, and open it next time to see both sets of numbers.',box,'src');
      for(const t of HOW)el('p',t,box,'src');
    }
    const acts=el('div','',box,'acts');
    if(now){
      button(acts,'PDF page',()=>give('pdf'));
      button(acts,'CSV table',()=>give('csv'));
      button(acts,'My file (JSON)',()=>give('json'));
    }
    const pick=el('input','',acts);pick.type='file';pick.accept='.json,application/json';pick.hidden=true;
    pick.onchange=()=>openFile(pick.files[0]);
    button(acts,'Open last file',()=>pick.click());
    if(!measure.state.on)el('p','Nothing is saved by us. Keep your own file and open it next time.',box,'src');
  }
  return {show(){said='';box.hidden=false;show()},refresh(){if(!box.hidden)show()},rows:()=>rows,device,give,openFile,
    /** Puts this person away. False, with the reason shown, while something is not saved. */
    clear(force=false){if(unsaved&&!force){tell('Save this profile first.');return false}rows=[];ranges=[];opened=unsaved=false;mine.clear();fresh.clear();made.clear();said='';return true},
    name(text){phone=text.trim().slice(0,40)||phone},
    write(list,how){write(list,how);onChange(list.length===1?'1 reading added.':`${list.length} readings added.`)},
    /** Takes one typed reading out again. A camera reading cannot be taken out. */
    remove(id){rows=rows.filter(r=>r.id!==id||r.kind==='camera');unsaved=true;onChange('Reading removed.')},
    /** The same correction the table uses, for a live number. */
    adjust(side,finger,joint,v){return correct({...device(),joint,movement:'flexion',bend_deg:v},fitAll(rows))},
    /** quiet: keep the sheet closed, because the page shows the numbers itself. */
    add(added,{curls:more=[],quiet=false}={}){for(const r of added)mine.add(r.id);for(const c of more)fresh.add(c.time);rows=append(rows,added);ranges=addCurls(ranges,more);if(added.some(r=>!r.sample))unsaved=true;if(!quiet)box.hidden=false;tell(added.length?'':'The hand was not seen well enough. Nothing was recorded.')}};
}

/** The report: the newest session of each hand. cover: a drawn first page. grid: the table that follows it. */
export function page(rows,stamp,{cover=null,grid=null}={}){
  const day=t=>new Date(t).toLocaleDateString('en-CA'); // each hand carries its own day, so an old number never looks new
  const cams=rows.filter(r=>r.kind==='camera'),values=[],missing=[],devices=new Set(),fits=fitAll(rows);let sample=false,when='';
  for(const side of ['Left','Right']){
    const now=last(cams.filter(r=>r.side===side).sort((a,b)=>Date.parse(a.time)-Date.parse(b.time)));
    if(!now){missing.push(`${side.toLowerCase()} hand`);continue}
    sample||=!!now.sample;when=now.time>when?now.time:when;
    const rough=[],raw=[],before=values.length,title=`${side} hand, measured ${day(now.time)}${now.sample?', recorded sample':''}`;
    for(const finger of FINGERS)for(const joint of JOINTS(finger))for(const movement of ['extension','flexion']){
      const r=cams.find(r=>r.time===now.time&&r.side===side&&r.finger===finger&&r.joint===joint&&r.movement===movement),own=r&&byHand(rows,r);
      const label=`${cap(finger)} ${CLINIC[joint]} ${movement}`,fixed=r&&correct(r,fits);
      if(r&&withheld(r)){
        // one line for each joint, both ways, so two hands stay on one page
        const key=`${cap(finger)} ${CLINIC[joint]}`,line=raw.find(v=>v.label===key)??(raw.push({kind:'range',section:`${title}, less certain joints (see the notes)`,label:key,unit:'°',value:null,text:'',note:''}),raw.at(-1));
        const way=movement==='flexion'?'bend':'straighten';
        const say=v=>possible(joint,v)?signed(v,movement==='flexion'?'closed':'open'):'unclear';
        line.text+=`${line.text?', ':''}${way} ${possible(joint,r.bend_deg)&&held(r,movement)||say(r.bend_deg)}`;
        line.note=[line.note,r.other_deg!==null&&`${line.note.includes('second method')?'':'second method '}${say(r.other_deg)}`,!cover&&r.tries?.includes(' ')&&`${way} tries ${r.tries}`,fixed&&`${way} with clinic readings ${Math.round(fixed.bend_deg)}° ±${Math.round(fixed.band)}°`].filter(Boolean).join(' · ');
      }
      // joints one front camera cannot carry stay in the raw part; a therapist's own reading of them is printed here
      if(!r)rough.push(label);
      if((!r||withheld(r))&&!own)continue;
      const move=movement==='flexion'?'closed':'open',hand=own&&`${own.method==='goniometer'?'goniometer':'therapist'} ${words(own.bend_deg,move)}${own.by?` (${own.by})`:''}${day(own.time)===day(now.time)?'':`, read ${day(own.time)}`}`;
      values.push({kind:'range',section:title,label,unit:'°',value:withheld(r)?own.bend_deg:r.bend_deg,text:withheld(r)?hand:held(r,movement)?`flexion ${held(r,movement)}`:words(r.bend_deg,move),
        note:[withheld(r)?'measured by hand':hand,!withheld(r)&&(r.tries.includes(' ')?`tries ${r.tries}`:'one try'),!withheld(r)&&fixed&&`with clinic readings ${Math.round(fixed.bend_deg)}° ±${Math.round(fixed.band)}°`].filter(Boolean).join(' · ')});
    }
    values.push(...raw);
    if(values.length===before)missing.push(`${side.toLowerCase()} hand on ${day(now.time)}: no number to print`);
    const from=cams.find(r=>r.time===now.time&&r.side===side);if(from?.device)devices.add(from.device==='this device'?from.phone:`${from.phone}, id ${from.device}`);
    if(rough.length)missing.push(`${side.toLowerCase()} ${rough.length>12?'most joints':rough.join(', ')} (not seen)`);
  }
  return report({app:'Hand active range of motion, camera estimate',date:when||new Date().toISOString(),sample:sample?'recorded hand':null,cover,grid,values,notMeasured:grid||Array.isArray(cover)?[]:missing,notes:[
    '0° is straight. Extension: minus is short of straight, plus is past straight. Flexion is bent toward the palm.',
    ...(cover?[]:['Estimate from one ordinary camera. Not a clinical measurement and not a diagnosis.']),
    ...HOW,
    ...[...devices].map(d=>`Device: ${d}`),
    ...([cover].flat().some(s=>s?.includes('<image'))?['Hand picture: scans adapted from BodyParts3D, © The Database Center for Life Science. Licensed CC BY 4.0.']:[]),
    `Made with PosePointer${stamp?` hand model ${stamp}`:''}. Nothing is stored by PosePointer.`]});
}
