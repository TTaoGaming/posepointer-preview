// What the readout says about a session. Pure: rows from the person's file in, plain facts out.
// Each finger is one whole curl, knuckle to tip, and its joints. Both ends are always ranges: the 5th to 95th percentile of
// the readings there, widened to both camera methods where neither can be preferred. That is the camera's own spread. Every
// number on the sheet is the camera's own. What the clinic readings would make of it stands beside it, as fixed.
import {history,byHand} from './results.mjs';
import {JOINTS,withheld,possible,least} from './check.mjs';
import {FINGERS} from '../rom.mjs';
import {correct,fitAll,group,dayOf,RULES} from '../record/correction.mjs';

/** The hands on screen and on paper: both, or one. Both hands are always measured and kept; this is only what is shown. */
export const shown=['Left','Right'];
export function showHands(which){shown.splice(0,2,...(which==='left'?['Left']:which==='right'?['Right']:['Left','Right']))}
/** A glance with the hidden hand taken out, after it was worked out from every row, so no number changes. */
export function only(g){for(const f of g.fingers)for(const s of ['Left','Right'])if(!shown.includes(s))f[s]=null;return g}
/** One finger out and the other three curled: no position of either check looks like this. total(finger): how far it is bent now,
 * or null when a joint reads past what it can do, as a finger curled tight often does. */
export const pointing=total=>(total('index')??999)<60&&['middle','ring','little'].every(f=>(total(f)??999)>130);
export const SIDES=['Left','Right'],FULL=270,topOf=joint=>joint==='total'?FULL:120; // the whole-finger scale; joints use 0 to 120
export const JOINT={total:'Whole finger',mcp:'Knuckle',pip:'Middle',dip:'End',ip:'End'},CLINIC={total:'TAM',mcp:'MCP',pip:'PIP',dip:'DIP',ip:'IP'};
const cap=s=>s[0].toUpperCase()+s.slice(1),last=a=>a[a.length-1],when=r=>Date.parse(r.time);
const newest=(rows,side)=>last(rows.filter(r=>r.kind==='camera'&&r.side===side).sort((a,b)=>when(a)-when(b)));
const ok=(joint,v)=>joint==='total'?Number.isFinite(v)&&v>=-90&&v<=320:possible(joint,v);
// past these no finger joint bends; a reading there says "bent all the way", not how far
const MOST={mcp:100,pip:120,dip:90,ip:100,total:320};

const CROSSED=10; // degrees the two camera methods may cross on a joint that hardly moves
function one(rows,fits,now,finger,joint){
  const get=move=>{const all=now?history(rows,now.side,finger,joint,move,!!now.sample):[],r=last(all);return r&&r.time===now.time?{r,all}:null};
  const bent=get('flexion'),flat=get('extension'),any=bent?.r??flat?.r;if(!any)return null;
  const out={joint,p05:any.p05_deg,p95:any.p95_deg,readings:any.readings??0,seconds:any.seconds??null,line:any.line?any.line.split(' ').map(v=>v==='-'?null:+v):null,open:null,closed:null,weak:false,past:false,best:null,progress:'',before:null,beyond:null,ext:null,flex:null,openRow:flat?.r??null,row:bent?.r??null};
  const ends=(r,both)=>{const t=(r.tries??'').split(' ').filter(Boolean).map(Number).filter(Number.isFinite),v=[r.low_deg??Math.min(...t,r.bend_deg),r.high_deg??Math.max(...t,r.bend_deg),both?r.other_deg:null,
      // two methods that disagree on a straight joint widen its range, as far as a joint goes: never a narrow range from one of them
      joint!=='total'&&r.movement==='extension'&&Number.isFinite(r.other_deg)&&Math.abs(r.other_deg-r.bend_deg)>CROSSED?Math.max(least(joint),Math.min(MOST[joint],r.other_deg)):null].filter(v=>v!==null&&ok(joint,v));return v.length?[Math.min(...v),Math.max(...v)]:null};
  if(flat)out.open=ends(flat.r,finger==='thumb'); // a finger's straight end has a better camera method, a thumb's has not
  // the therapist's own number stands beside the camera's only when it was read on the same day
  const own=r=>{const q=byHand(rows.filter(x=>x.method!=='by eye'),r);return q&&dayOf(q.time)===dayOf(r.time)?q.bend_deg:null};
  // the corrected number: from the average on the sheet, with the band it held on days it had not seen
  const beside=(e,r)=>{const c=e&&!e.past&&correct({...r,bend_deg:e.avg},fits);if(c){const v=Math.round(c.bend_deg),band=Math.max(1,Math.ceil(c.band));e.fixed={avg:v,by:v-e.avg,low:v-band,high:v+band,pairs:c.pairs,days:c.days}}return e};
  if(flat&&joint!=='total')out.ext=beside(end(joint,flat.r,out.open,false,own(flat.r)),flat.r);
  // bent back unusually far: a tracking fault or a real swan neck, and the camera cannot say which. Never silent: past the limit the number says at least
  if(flat&&joint!=='total'&&[flat.r.bend_deg,...(flat.r.tries??'').split(' ').filter(Boolean).map(Number)].some(v=>v<0&&(!ok(joint,v)||joint==='pip'&&v<-BACK))){out.beyond={own:own(flat.r)}}
  if(!bent)return out;
  const r=bent.r,fit=fits.get(group(r)),mine=r.device?bent.all.filter(x=>x.device===r.device):[r];
  out.weak=withheld(r);
  out.closed=ends(r,out.weak);out.next=r.taken==='play'&&r.repeat_version?Number.isFinite(r.repeat_low_deg)?[r.repeat_low_deg,r.repeat_high_deg]:null:undefined;out.past=!ok(joint,r.bend_deg)||(r.high_deg??0)>MOST[joint];
  // bent as far as a joint goes: the band runs to the end, and the number says at least
  if(out.past&&r.bend_deg>0){out.closed=[out.closed?.[0]??MOST[joint],MOST[joint]];out.p95=Math.max(out.p95??0,out.closed[0])}
  if(fit?.n&&!fit.use)out.progress=`goniometer readings: ${fit.why}`;
  // the middle reading, for the mark on the bar; a reading no joint can do has none
  if(out.closed&&!out.past&&ok(joint,r.bend_deg))out.best=Math.max(out.closed[0],Math.min(out.closed[1],r.bend_deg));
  if(joint!=='total')out.flex=beside(end(joint,r,out.closed,out.past,own(r)),r);
  // a joint cannot bend less than it fails to straighten: the camera has this hand wrong, so neither number is told
  if(out.ext&&out.flex&&out.ext.avg-out.flex.avg>CROSSED)return {...out,ext:null,flex:null,open:null,closed:null,best:null,p05:null,p95:null,line:null,beyond:null,odd:true};
  if(mine.length>1)out.before=mine.at(-2).bend_deg;
  return out;
}
/** {when, sample, readings, seconds, fingers:[{finger, name, joints:[key], Left:{total, mcp, ...}|null, Right}]}, thumb to little. */
export function glance(rows){
  const fits=fitAll(rows),now=Object.fromEntries(SIDES.map(s=>[s,newest(rows,s)]));
  const fingers=FINGERS.map(finger=>({finger,name:cap(finger),joints:JOINTS(finger),...Object.fromEntries(SIDES.map(s=>[s,now[s]?Object.fromEntries(['total',...JOINTS(finger)].map(j=>[j,one(rows,fits,now[s],finger,j)])):null]))}));
  for(const f of fingers)for(const s of SIDES)if(f[s])f[s].motion=motion(f,s);
  const all=fingers.flatMap(f=>SIDES.flatMap(s=>f[s]?Object.values(f[s]).filter(q=>q?.readings):[])),any=SIDES.map(s=>now[s]).filter(Boolean).sort((a,b)=>when(b)-when(a))[0];
  return only({when:any?.time??null,sample:!!any?.sample,readings:Math.max(0,...all.map(q=>q.readings)),seconds:Math.max(0,...all.map(q=>q.seconds??0)),fingers});
}
/** How far it closed, in words. Always a range. */
export const closedWords=q=>!q?.closed?'–':q.closed[0]===q.closed[1]?q.past?`${q.closed[0]}°+`:`about ${q.closed[0]}°`:`${q.closed[0]}–${q.closed[1]}°${q.past?'+':''}`;
/** Straight is 0. A flat hand reads up to 10 degrees either side of it, so within that it is simply flat. */
export const openWords=q=>!q?.open?'–':q.open[0]>=-10&&q.open[1]<=10?'flat':q.open[1]<0?q.open[0]===q.open[1]?`about ${-q.open[0]}° past flat`:`${-q.open[1]}–${-q.open[0]}° past flat`:q.open[0]<0?`${-q.open[0]}° past flat to ${q.open[1]}°`:q.open[0]===q.open[1]?`about ${q.open[0]}°`:`${q.open[0]}–${q.open[1]}°`;
/** Both hands' opening in a few words; a finger that goes past flat is simply flat here, the close view has the number. */
export function opensWords(f){
  const say=q=>!q?.open?null:q.open[1]<=10?'flat':Math.max(0,q.open[0])===q.open[1]?`about ${q.open[1]}°`:`${Math.max(0,q.open[0])}–${q.open[1]}°`,[l,r]=SIDES.map(s=>say(f[s]?.total));
  return l===r||!r?l?`opens ${l==='flat'?'flat':`to ${l}`}`:'':!l?`opens ${r==='flat'?'flat':`to ${r}`}`:`opens L ${l}, R ${r}`;
}

/** The top of the normal range printed on the form therapists fill in (Oregon Workers' Compensation Division, form 2279). */
export const NORMAL={mcp:90,pip:100,dip:70},THUMB={mcp:60,ip:80};
const ROWS=[['mcp','MCP','knuckle'],['pip','PIP','middle'],['dip','DIP','end'],['total','TAM','total']];
const range=(a,b)=>a===b?`about ${a}`:`${a}–${b}`,mean=a=>Math.round(a.reduce((x,y)=>x+y,0)/a.length);
/** Extension the way a clinic writes it: minus is short of straight, plus is past it. The file keeps bend as positive. */
export const signed=bend=>bend>0?`-${bend}`:bend<0?`+${-bend}`:'0';
/** Tries further apart than this do not agree; the forms read to the nearest 5 degrees. Our own choice, not a clinical rule. */
export const AGREE=10;
/** Marks a joint a person must check. BACK: a middle joint further past straight. */
export const BY_HAND='†';
/** Stands where a number would, for a bend past what the joint can do. */
export const UNREAD='?',UNREAD_SAYS=`${UNREAD}  Can\u2019t read this joint from here. No total for that finger.`;
const BACK=10;
/** A range wider than this is half of what most finger joints can do, so it says little. Our own choice as well. */
const WIDE=45;
/** Turning a hand 15 degrees moved rendered readings by up to 23 (95 in 100), so a smaller gap between two hands may be the view alone. */
const VIEW=25,mid=a=>(a[0]+a[1])/2;
export const apart=(a,b,endless)=>!!a&&!!b&&Math.abs(mid(a)-mid(b))>=VIEW&&(a[0]>(endless[1]?Infinity:b[1])||b[0]>(endless[0]?Infinity:a[1]));
/** One end of one joint: the last three tries, their average, and the lowest and highest reading, which always cover the tries.
 * An average alone would hide tries that disagree (80 and 20 give 50), so again says to measure again; a range too wide to use says it too. past: at the end of what a finger can do. */
function end(joint,r,held,past,own){
  if(!r)return null;
  const all=(r.tries??'').split(' ').filter(t=>t&&Number.isFinite(+t)).map(Number),tries=all.slice(-3),real=tries.filter(v=>ok(joint,v)),top=MOST[joint];
  const over=past&&r.bend_deg>0,back=joint!=='total'&&r.bend_deg<least(joint),avg=over?top:back?least(joint):real.length?mean(real):ok(joint,r.bend_deg)?r.bend_deg:null;
  const lo=Math.min(...(held??[]),...real,...(avg===null?[]:[avg])),hi=over?top:Math.max(...(held??[]),...real,...(avg===null?[]:[avg]));
  // seen during use: the sheet prints where one more try would likely land (hand model, repeat.ts), null when the tries can't say. Older rows have none
  const next=r.taken==='play'&&r.repeat_version?Number.isFinite(r.repeat_low_deg)&&!over&&!back?[Math.min(r.repeat_low_deg,avg??Infinity),Math.max(r.repeat_high_deg,avg??-Infinity)]:null:undefined;
  return avg===null?null:{own,next,tries,avg,low:lo,high:hi,past:!!over||back,again:(tries.length>1&&Math.max(...tries)-Math.min(...tries)>AGREE)||hi-lo>WIDE};
}
/** Total active motion: the bends added, less what each joint lacks of straight. Null until both ends of every joint were seen. */
function motion(f,side){
  const js=f.joints.map(j=>f[side]?.[j]),sum=(of)=>js.reduce((a,q)=>a+of(q),0),lack=v=>Math.max(0,v);
  if(js.some(q=>!q?.flex||!q.ext))return null;
  // the whole finger was read as one, so its own range is used: adding every joint's worst case would overstate it
  const t=f[side].total?.closed,avg=sum(q=>lack(q.flex.avg)-lack(q.ext.avg));
  // the same for the total, once every joint has it
  const all=f[side].total?.next,next=all===undefined?undefined:all&&js.every(q=>q.flex.next&&q.ext.next)?[Math.min(avg,all[0]-sum(q=>lack(q.ext.next[1]))),Math.max(avg,all[1]-sum(q=>lack(q.ext.next[0])))]:null;
  return {avg,next,low:Math.min(avg,lack(t?.[0]??avg)-sum(q=>lack(q.ext.high))),high:Math.max(avg,lack(t?.[1]??avg)-sum(q=>lack(q.ext.low))),past:js.some(q=>q.flex.past),again:js.some(q=>q.flex.again||q.ext.again),tries:[]};
}
/** The record sheet for one hand: fingers across, joints down, then total active motion. Each cell: ext and flex, the averages as a
 * clinic writes them; range: lowest to highest bend, or on a sheet seen during use where one more try would likely land; bar: the same as shares of the joint's scale, 0 to 120 or 0 to 270, with the
 * average; extRange: the same for extension, in the clinic's signs; again: measure again; differs: this range and the other hand's do not meet and lie VIEW apart.
 * A thumb has no PIP; its IP stands in the end row. */
export function chart(g,side){
  const other=SIDES.find(s=>s!==side),span=e=>e&&[e.low,e.high],small=e=>e&&(e.next===undefined?[e.low,e.high]:e.next); // the small numbers under each average
  return ROWS.map(([joint,name,plain])=>({joint,name,plain,normal:NORMAL[joint]??null,cells:g.fingers.map(f=>{
    const j=joint==='dip'&&f.finger==='thumb'?'ip':joint;if(j==='pip'&&f.finger==='thumb')return null;
    const [q,o]=[side,other].map(s=>joint==='total'?f[s]&&{flex:f[s].motion}:f[s]?.[j]),e=q?.flex,x=q?.ext,en=small(e),xn=small(x),turned=xn?xn[0]===xn[1]?`about ${signed(xn[0])}`:`${signed(xn[1])} to ${signed(xn[0])}`:'';
    if((joint==='total'?null:f[side]?.[j])?.odd)return {finger:f.finger,ext:UNREAD,flex:UNREAD,range:'',extRange:'',bar:null,unread:true,byHand:false,again:false,differs:false,openDiffers:false};
    if(e?.past)return {finger:f.finger,ext:x?signed(x.avg)+(x.past?'+':''):joint==='total'?'':'–',flex:joint==='total'?'–':UNREAD,range:'',extRange:turned,bar:null,unread:joint!=='total',byHand:!!q?.beyond,again:!!x?.again,differs:false,openDiffers:false};
    const more='';
    return {finger:f.finger,ext:x?signed(x.avg)+(x.past?'+':''):joint==='total'?'':'–',flex:e?`${e.avg}${more}`:'–',range:en?range(...en)+more:'',extRange:!xn?'':x.past?(xn[0]===xn[1]?signed(xn[0]):turned)+'+':turned,bar:e?[...(en??[e.avg,e.avg]),e.avg].map(v=>Math.max(0,Math.min(1,v/topOf(joint)))):null,
      byHand:!!q?.beyond,again:!!(e?.again||x?.again),differs:apart(span(e),span(o?.flex),[e?.past,o?.flex?.past]),openDiffers:apart(span(x),span(o?.ext),[false,false])};
  })}));
}
/** Every try of every joint, both hands: the rows of the second page and of the CSV. */
export const trials=g=>g.fingers.flatMap(f=>f.joints.flatMap(j=>[['flex','Flexion'],['ext','Extension']].map(([key,movement])=>({finger:f.name,joint:CLINIC[j],movement,normal:key==='ext'?0:f.finger==='thumb'?THUMB[j]:NORMAL[j],
  ...Object.fromEntries(SIDES.map(s=>{const q=f[s]?.[j],e=q?.[key],turn=key==='ext'?-1:1,sign=v=>key==='ext'?signed(v):`${v}`;const say=v=>key==='ext'?v<least(j)?`${signed(least(j))}+`:signed(v):v>MOST[j]?`${MOST[j]}+`:`${v}`;
    return [s,e&&{tries:e.tries.map(say),avg:say(e.avg)+(e.past?'+':''),low:say(key==='ext'?e.high:e.low),high:say(key==='ext'?e.low:e.high)+(e.past?'+':''),again:e.again,byHand:key==='ext'&&!!q.beyond,own:e.own===null?null:sign(e.own),fixed:e.fixed?{by:e.fixed.by?`${turn*e.fixed.by>0?'+':'-'}${Math.abs(e.fixed.by)}`:'0',avg:sign(e.fixed.avg),low:sign(key==='ext'?e.fixed.high:e.fixed.low),high:sign(key==='ext'?e.fixed.low:e.fixed.high),pairs:e.fixed.pairs,days:e.fixed.days}:null}]}))}))));


/** How far this person's camera and the goniometer are apart, a row for each joint and movement with a pair, for the camera session at this time.
 * off: goniometer less camera, in degrees of bend. percent: the same against the goniometer, for bends large enough to have one.
 * elsewhere: pairs made with another camera or device, which never count here. */
export function compare(rows,time){
  const fits=fitAll(rows),here=rows.filter(r=>r.kind==='camera'&&r.time===time),keys=new Set(here.map(group)),out=[];
  for(const joint of ['mcp','pip','dip','ip'])for(const movement of ['flexion','extension']){
    const key=[...keys].find(k=>fits.has(k)&&here.some(r=>group(r)===k&&r.joint===joint&&r.movement===movement));if(!key)continue;
    const f=fits.get(key);out.push({joint:CLINIC[joint],movement:cap(movement),...f,percent:movement==='flexion'&&f.about>=30?Math.round(100*Math.abs(f.off)/f.about):null});
  }
  return {rows:out,elsewhere:[...fits].filter(([k])=>!keys.has(k)).reduce((a,[,f])=>a+f.n,0),need:RULES};
}
const whole=v=>v===null||v===undefined?'–':`±${Math.max(1,Math.round(v))}°`;
/** One row of compare in the words of the sheet: joint, pairs, days, off, varies, the therapist's own repeats, and what was made of it. */
export const compareWords=r=>[`${r.joint} ${r.movement.toLowerCase()}`,`${r.n}`,`${r.days}`,Math.round(r.off)===0?'agrees':`${Math.abs(Math.round(r.off))}° too ${r.off>0?'straight':'bent'}${r.percent?` (${r.percent}%)`:''}`,whole(r.varies),r.repeat.n?whole(r.repeat.sd):'–',
  r.use?`In use: error ${Math.round(r.before)}° to ${Math.round(r.after)}° on new days${r.without.length?`. Not for ${r.without.map(f=>f.toLowerCase()).join(', ')}`:''}`:r.n<RULES.fewest||r.days<RULES.days?`Needs ${RULES.fewest} pairs over ${RULES.days} days`:'Tested, not clearly better, so not used'];
/** What the pairs are, in a sentence for the screen and the paper. */
export const POOLED=`The pairs of all fingers and both hands are taken together for each joint, so its fingers share one correction. A finger with fewer than ${RULES.own} pairs of its own, or one that clearly differs from the rest, gets none.`;
export const COMPARE=['Joint','Pairs','Days','Camera reads','Varies','Your repeats','Correction'];
