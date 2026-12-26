// The printed record: page one is the sheet a therapist fills in, page two every try behind it. Our own form: the rows and columns
// are the ones therapists know, the title, layout and drawings are ours, and it carries nobody else's name or number.
import {signed,shown,BY_HAND,UNREAD,UNREAD_SAYS,chart,trials,compareWords,COMPARE,POOLED} from './glance.mjs';
import {LIGHT as c,text,sheet,outline} from './marks.mjs';
import {visits,change,day,SAYS} from './visits.mjs';
import {csvCell} from '../record/record.mjs';

const W=540,line=(x,y,to)=>`<path d="M${x} ${y}H${to}" stroke="${c.ink}" stroke-width=".7"/>`,box=(x,y,w,h)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="${c.ink}" stroke-width=".9"/>`;
const DIAGNOSIS='An estimate, not a diagnosis.';
/** Every page says it, because a page can be handed on alone. Page one and the error bars say it in their own words. */
const page=(h,s)=>s.includes('not a diagnosis')?sheetOf(h,s):sheetOf(h+10,s+text(0,h+4,8,DIAGNOSIS,c));
const sheetOf=(h,s)=>`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" font-family="Roboto" width="${W}" height="${h}" viewBox="0 0 ${W} ${h}">${s}</svg>`;
/** Words into lines of at most this many letters; what does not fit in the box is said, never dropped in silence. */
function wrap(words,most,lines){
  const out=[];for(const part of String(words??'').split('\n')){let l='';for(const w of part.split(' ')){if(l&&(l+' '+w).length>most){out.push(l);l=w}else l=l?l+' '+w:w}out.push(l)}
  return out.length>lines?[...out.slice(0,lines-1),out[lines-1].slice(0,most-28)+' … (shortened to fit)']:out;
}
const fit=(s,most)=>s.length>most?s.slice(0,most-1)+'…':s;
/** US letter, 540 by 734 points inside the margins. picture: both hands as a data address, or null. info: {name, therapist, notes},
 * typed on this page and kept nowhere else. compared: compare() for this session. @returns two pages as SVG text, three with goniometer pairs */
export function pages(g,picture,info={},compared=null,earlier=null,typed=[],bars=[]){
  const seen=shown.filter(s=>g.fingers.some(f=>f[s])),field=(x,y,w,label,value)=>box(x,y,w,31)+text(x+5,y+10,7.5,label,c)+text(x+5,y+25,11.5,fit(value??'',Math.floor(w/6)),c);
  let y=0,s=text(0,17,18,'Hand range of motion record',c,{bold:true});
  s+=text(0,30,8.5,`Active motion, both ways, in degrees. Measured with an ordinary camera.${g.sample?' SAMPLE, recorded hands.':''}${g.play?` SEEN DURING USE, not a guided check.${info.app?` Hand seen in ${fit(info.app,30)}.`:''}`:''}`,c);
  s+=field(0,37,230,'Name',info.name)+field(230,37,190,'Date of birth or ID','')+field(0,68,140,'Therapist',info.therapist)+field(140,68,122,'Date',g.when?new Date(g.when).toLocaleString(undefined,{dateStyle:'short',timeStyle:'short'}):'')+field(262,68,86,'Hand tested',seen.length===2?'Left and right':shown.length<2?`${shown[0]} only`:seen[0]??'')+field(348,68,72,'Dominant hand','');
  if(picture)s+=`<image x="428" y="0" width="112" height="100" xlink:href="${picture}"/>`;
  y=106;
  for(const side of shown){const d=sheet(side,g,W,c,9.6,33);s+=`<g transform="translate(0 ${y})">${d.svg}</g>`;y+=d.height+7}
  const marks=shown.flatMap(s=>chart(g,s).flatMap(r=>r.cells)).filter(Boolean),extra=[marks.some(q=>q.unread)&&UNREAD_SAYS,'Chart range: what therapists\u2019 charts commonly print, for comparison.',marks.some(q=>q.again)&&'* Tries differ by more than 10°, or the range is wider than 45°: measure again.',marks.some(q=>q.byHand)&&`${BY_HAND} Bends back unusually far: check this joint by hand.`,marks.some(q=>q.differs||q.openDiffers)&&'Boxed: left and right clearly differ.'].filter(Boolean);
  for(const side of info.wrong??[])s+=text(0,y+=10.5,8.6,`${side} hand left out: the camera could not tell left from right.`,c,{bold:true});
  const steady=g.play&&bars.some(q=>q.r.repeat_version);
  // a reading the sheet can't vouch for is still told, as it was read; the table has them all
  const past=info.past??[],told=past.slice(0,4);
  if(past.length)for(const l of wrap(`Read further than usual, check by hand: ${told.join(', ')}${past.length>4?`, and ${past.length-4} more in the table`:''}.`,112,3))s+=text(0,y+=10.5,8.6,l,c,{bold:true});
  const say=(words,list)=>{if(list?.length)for(const l of wrap(`${words}: ${list.join(', ')}.`,112,3))s+=text(0,y+=10.5,8.6,l,c,{bold:true})};
  say('Hardly moved, stiff or not tried (a camera can\u2019t tell which)',info.little);
  say('Seen too little to judge',info.missed);
  if(info.each?.loose)s+=text(0,y+=10.5,8.6,`${NOT_STATED}.`,c,{bold:true});
  for(const t of ['Large: the average of up to three tries. Extension: - is short of straight, + is past it. +40+: as far as that joint goes, or further.',
    ...(steady?SMALL_PLAY:['Small numbers: the lowest to highest reading. The bar shows flexion, by two camera methods, so the average need not sit in the middle.']),
    'TAM: total active motion, the bends added, less what is missing from straight. '+(compared?.rows.length?'How far this camera was from the goniometer: last page.':bars.length?'How far off the camera may be: Error bars page.':'Camera error is not measured yet.'),...extra])s+=text(0,y+=10.5,8.2,t,c);
  y+=7;const deep=694-y,room=Math.floor((deep-12)/12),over=[];
  if(room>0)s+=box(0,y,W,deep)+text(5,y+10,7.5,'Notes',c)+wrap(info.notes,100,room).map((t,i)=>text(5,y+22+12*i,10,t,c)).join('');
  // no line left for Notes under all there is to say: what was typed gets a page of its own, and page one says so
  else if(info.notes){const all=wrap(info.notes,100,Infinity);s+=text(0,y+8,8.2,'Notes are on the next page.',c);
    for(let k=0;k<all.length;k+=55){const some=all.slice(k,k+55);over.push(page(30+12*some.length,text(0,14,13,'Notes',c,{bold:true})+some.map((t,i)=>text(0,34+12*i,10,t,c)).join('')))}}
  s+=line(0,718,300)+line(320,718,W)+text(0,726,7.5,'Therapist signature',c)+text(320,726,7.5,'Date signed',c);
  s+=text(0,734,7,'An estimate, not a diagnosis. A useful approximation from an ordinary camera. For clinical-grade measurements, use a goniometer or specialist equipment.',c);
  return [page(736,s),...over,tries(g,info),...(bars.length?estimated(bars,info):[]),...(typed.length?listed(typed,info):[]),...(compared?.rows.length?[against(g,info,compared)]:[]),...(earlier?[twice(earlier,g,info)]:[]),];
}
export const NOT_STATED='Not stated whether all readings are from one person';
/** What the small numbers are on a sheet seen during use. The share is measured, not promised: SHARE below. */
const SMALL_PLAY=['Small numbers and bars: where one more try today would likely land. They show how closely the tries agree,','not how far the camera is from a goniometer. Empty: fewer than 3 tries, or tries too far apart.'];
/** How often a next try really landed inside such a range: this same code on recordings of 37 people from IPN HandS, the try after each run
 * of 3, 4, 5 and 8 (scripts/clinical/repeat-share.mjs). Free hand movements, not a clinic visit, so it is said as a rough share. */
const SHARE='On recordings of 37 other people moving their hands freely, the next try landed inside about 8 times in 10 (IPN HandS, Benitez-Garcia 2025, CC BY 4.0).';
/** The camera rows that carry more than a camera number: where one more try would land (repeat_*), a best guess with its bar (value_deg,
 * band_*), the engine's word that it can't tell (band_view and no value_deg), or a reading only seen during use. The newest of each, guided and play never merged. */
export function guesses(rows){
  const at=new Map();
  for(const r of [...rows].sort((a,b)=>Date.parse(a.time)-Date.parse(b.time)))if(r.kind==='camera'&&(r.band_view||Number.isFinite(r.value_deg)||r.repeat_version||r.taken==='play'))at.set([r.side,r.finger,r.joint,r.movement,r.taken].join(),r);
  const num=v=>Number.isFinite(v),say=(r,v)=>r.movement==='extension'?signed(v):`${v}`,ends=(r,low,high)=>(r.movement==='extension'?[high,low]:[low,high]).map(v=>say(r,v));
  return [...at.values()].map(r=>{const has=num(r.value_deg)&&num(r.band_low_deg)&&num(r.band_high_deg),bar=has?ends(r,r.band_low_deg,r.band_high_deg):['',''],next=num(r.repeat_low_deg)&&num(r.repeat_high_deg)?ends(r,r.repeat_low_deg,r.repeat_high_deg):['',''];
    return {r,taken:r.taken==='play'?'seen during use':'guided check',camera:say(r,r.bend_deg),best:has?say(r,r.value_deg):r.band_view?'Can\u2019t tell':'',caution:has?r.band_caution??'':'',from:bar[0],to:bar[1],
      again:next,tries:num(r.repeat_tries)?`${r.repeat_tries}`:'',note:r.repeat_note??''}});
}
const sourceOf=r=>{try{const s=JSON.parse(r.band_source);return typeof s?.name==='string'?s.name+(typeof s.link==='string'&&/^https:\/\//.test(s.link)?`, ${s.link}`:''):null}catch{return null}};
/** The pages for those rows: how closely the tries agree, and beside it how far off the camera may be, never as one number. */
function estimated(list,info){
  const x=[4,31,63,91,139,176,246,275,398,474],head=['Hand','Finger','Joint','Movement','Camera','Repeats today','Tries','Goniometer, best guess','Could be','How taken'],out=[],per=46;
  const none=list.every(q=>!q.r.band_view&&!q.from);
  const notes=['Camera: what the camera read. Extension: - is short of straight, + is past it. TOTAL: the joints of the finger added up.',
    ...(list.some(q=>q.r.repeat_version)?['Repeats today: where one more try by this hand would likely land, from its own openings and closings in this session. It says how closely the tries agree, not how far the camera is from a goniometer.',SHARE]:[]),
    none?'Goniometer: Not measured yet. Nobody has compared this camera with a goniometer for this copy, so it gives no best guess.':'Goniometer, best guess and could be: an estimate of what a goniometer would show.',
    ...(list.some(q=>q.from&&q.r.band_enough===false)?['Estimated from a published study, not measured on your hand or ours.']:[]),
    ...new Set(list.filter(q=>q.from).map(q=>sourceOf(q.r)).filter(Boolean).map(s=>`Goniometer source: ${s}`)),'An estimate, not a diagnosis.'];
  for(let k=0;k<list.length;k+=per){
    let y=14,s=text(0,y,13,'Error bars',c,{bold:true})+text(75,y,8.5,`In degrees.${info.name?' '+fit(info.name,40):''}`,c);y+=10;
    s+=`<rect x="0" y="${y}" width="${W}" height="13" fill="${c.track}"/>`+head.map((t,i)=>text(x[i],y+9.5,8.2,t,c,{bold:true})).join('');y+=13;
    for(const q of list.slice(k,k+per)){
      s+=[q.r.side,q.r.finger,q.r.joint.toUpperCase(),q.r.movement,q.camera,q.again[0]!==''?`${q.again[0]} to ${q.again[1]}`:q.note||'\u2013',q.tries,none?'Not measured yet':q.caution?`${q.best} · ${q.caution}`:q.best||'\u2013',q.from?`${q.from} to ${q.to}`:'\u2013',q.taken].map((t,i)=>text(x[i],y+9,i===5&&q.again[0]===''?7:8.2,t,c,{bold:i===5&&q.again[0]!==''})).join('')+line(0,y+12,W);y+=12;
    }
    for(const n of notes)for(const l of wrap(n,125,3))s+=text(0,y+=11,8,l,c);
    out.push(page(y+8,s));
  }
  return out;
}
/** Every reading somebody typed, goniometer or by eye, active or passive, with who and when. */
function listed(typed,info){
  const x=[4,100,145,195,235,300,345,470],head=['When','Hand','Finger','Joint','Movement','Degrees','Motion and how','By'],out=[],per=52;
  for(let k=0;k<typed.length;k+=per){
    let y=14,s=text(0,y,13,'Clinic readings typed in',c,{bold:true})+text(170,y,8.5,info.name?fit(info.name,40):'',c);y+=10;
    s+=`<rect x="0" y="${y}" width="${W}" height="13" fill="${c.track}"/>`+head.map((t,i)=>text(x[i],y+9.5,8.6,t,c,{bold:true})).join('');y+=13;
    for(const r of typed.slice(k,k+per)){
      const v=r.movement==='extension'?signed(r.bend_deg):`${r.bend_deg}`;
      s+=[new Date(r.time).toLocaleString(undefined,{dateStyle:'short',timeStyle:'short'}),r.side,r.finger,r.joint.toUpperCase(),r.movement,v,`${r.motion}, ${r.method}`,fit(r.by??'',10)].map((t,i)=>text(x[i],y+9,8.4,t,c)).join('')+line(0,y+12,W);y+=12;
    }
    s+=text(0,y+=12,8,'Extension: - is short of straight, + is past it. Only goniometer readings stand in the Gonio. column.',c);
    out.push(page(y+8,s));
  }
  return out;
}
/** The last page, when an earlier file was opened: both dates, joint by joint, straightening first. */
function twice(then,g,info){
  const row=12,x=[4,130,240],list=visits(then,g);let y=14,s=text(0,y,13,'Two visits',c,{bold:true})+text(90,y,9,`${info.name?fit(info.name,40)+', ':''}${day(then.when)} → ${day(g.when)}${then.sample||g.sample?'. SAMPLE, recorded hands':''}`,c);y+=10;
  for(const side of shown){
    s+=`<rect x="0" y="${y}" width="${W}" height="${row+2}" fill="${c.track}"/>`+[`${side} hand`,'Straighten','Bend'].map((t,i)=>text(x[i],y+10,9,t,c,{bold:true})).join('');y+=row+2;
    for(const r of list.filter(r=>r.side===side)){s+=[`${r.finger} ${r.joint}`,change(r.straight),change(r.bend)].map((t,i)=>text(x[i],y+9,8.6,t,c)).join('')+line(0,y+row,W);y+=row}
    y+=8;
  }
  for(const l of wrap(SAYS,125,3))s+=text(0,y+=10.5,8,l,c);
  return page(y+6,s);
}
/** Page two: three tries and their average for each joint, with an empty box for the therapist's own reading. */
function tries(g,info){
  const row=13,x=[0,40,68],at=side=>112+(side==='Left'?0:214),wide=[27,27,27,33,60,40],cols=['1','2','3','Avg.','Range','Gonio.'],list=trials(g);
  let y=14,s=text(0,y,13,'Every try',c,{bold:true})+text(70,y,8.5,`${info.name?fit(info.name,40)+', ':''}${g.when?new Date(g.when).toLocaleString():''}. Gonio.: your own reading.`,c);y+=8;
  const top=y;s+=`<rect x="0" y="${y}" width="${W}" height="${2*row}" fill="${c.track}"/>`;
  for(const side of shown){s+=text(at(side)+107,y+10,9,`${side} hand`,c,{bold:true,anchor:'middle'});let u=at(side);cols.forEach((t,i)=>{s+=text(u+wide[i]/2,y+row+9.5,8,t,c,{anchor:'middle',bold:i===3});u+=wide[i]})}
  y+=2*row;
  list.forEach((r,k)=>{
    const first=!k||list[k-1].finger!==r.finger,new2=first||list[k-1].joint!==r.joint;
    s+=line(first?0:new2?x[1]:x[2],y,W);if(first)s+=text(4,y+9.5,8.8,r.finger,c,{bold:true});if(new2)s+=text(x[1]+3,y+9.5,8.8,r.joint,c);s+=text(x[2]+3,y+9.5,8.2,r.movement,c);
    for(const side of shown){let e=r[side];let u=at(side);if(e&&r.movement==='Flexion'&&e.avg.endsWith('+'))e={...e,tries:e.tries.map(t=>t.endsWith('+')?UNREAD:t),avg:UNREAD,low:UNREAD,high:UNREAD,again:false};if(e)[...[0,1,2].map(i=>e.tries[i]??''),e.avg+(e.again?' *':'')+(e.byHand?' '+BY_HAND:''),e.low===e.high?`about ${e.low}`:`${e.low} to ${e.high}`,e.own??''].forEach((t,i)=>{s+=text(u+wide[i]/2,y+9.5,8.8,t,c,{anchor:'middle',bold:i===3});u+=wide[i]})}
    y+=row;
  });
  for(const side of shown){let u=at(side);s+=`<path d="M${u} ${top}V${y}" stroke="${c.ink}" stroke-width="1.2"/>`;for(const q of wide.slice(0,-1)){u+=q;s+=`<path d="M${u} ${top+row}V${y}" stroke="${c.ink}" stroke-width=".5"/>`}}
  s+=`<path d="M${x[1]} ${top+2*row}V${y}M${x[2]} ${top+2*row}V${y}" stroke="${c.ink}" stroke-width=".5"/>`+box(0,top,W,y-top)+line(0,top+2*row,W);
  y+=8;s+=box(0,y,W,140)+['Mark pain, swelling,','scars or wounds.','Back of each hand.'].map((t,i)=>text(5,y+12+11*i,8.5,t,c)).join('');
  for(const [side,cx,t] of [['Left',180,1],['Right',360,-1]])s+=`<g transform="translate(${cx} ${y+32})">${outline(c,t)}</g>`+text(cx+t*48,y+100,9,side,c,{anchor:'middle',bold:true});
  return page(y+144,s);
}
/** Page three, once a therapist has typed readings of the same day: how far apart the two were, then each number three ways. */
function against(g,info,compared){
  const row=14,cx=[0,92,128,162,272,318,378],who=`${info.name?fit(info.name,40)+', ':''}${g.when?new Date(g.when).toLocaleString():''}`;
  let y=14,s=text(0,y,13,'Camera and goniometer',c,{bold:true})+text(170,y,8.5,who,c);y+=8;
  const cells=(list,bold)=>list.map((t,i)=>text(cx[i]+3,y+10,8.4,t,c,{bold})).join(''),top=y;
  s+=`<rect x="0" y="${y}" width="${W}" height="${row}" fill="${c.track}"/>`+cells(COMPARE,true);y+=row;
  for(const r of compared.rows){
    const c7=compareWords(r),end=wrap(c7.pop(),36,4);s+=line(0,y,W)+cells([...c7,end[0]]);for(const t of end.slice(1))s+=text(cx[6]+3,(y+=11)+10,8.4,t,c);y+=row}
  s+=box(0,top,W,y-top);
  for(const t of ['For this person, this device and this camera only. '+POOLED,'Too straight: the goniometer read more bend than the camera. Varies: how much that changes from pair to pair (1 SD). Your repeats: the same for repeated goniometer readings; not camera error.',
    `A correction needs ${compared.need.fewest} pairs over ${compared.need.days} days, and is used only if it was at least ${compared.need.gain}° closer on days it had not seen. Our own limits, not a published standard.`])for(const l of wrap(t,125,3))s+=text(0,y+=10.5,8,l,c);
  const list=trials(g).filter(r=>shown.some(q=>r[q]?.fixed));y+=20;
  if(!list.length)return page(y+6,s+text(0,y,9.5,'No correction is in use. Camera numbers are as the camera read them; typed readings are marked as typed.',c));
  const at=q=>120+(q==='Left'?0:210),wide=[48,50,52,60],head=['Camera','Correction','Corrected','Range'],t2=y;
  s+=`<rect x="0" y="${y}" width="${W}" height="${2*row}" fill="${c.track}"/>`;
  for(const q of shown){s+=text(at(q)+105,y+10,9,`${q} hand`,c,{bold:true,anchor:'middle'});let u=at(q);head.forEach((t,i)=>{s+=text(u+wide[i]/2,y+row+10,8,t,c,{anchor:'middle',bold:true});u+=wide[i]})}
  y+=2*row;
  for(const r of list){
    s+=line(0,y,W)+text(3,y+10,8.6,`${r.finger} ${r.joint} ${r.movement.toLowerCase()}`,c);
    for(const q of shown){const e=r[q],f=e?.fixed;let u=at(q);if(e)[e.avg,f?f.by:'–',f?f.avg:'–',f?f.low===f.high?`about ${f.low}`:`${f.low} to ${f.high}`:''].forEach((t,i)=>{s+=text(u+wide[i]/2,y+10,8.6,t,c,{anchor:'middle',bold:i===2});u+=wide[i]})}
    y+=row;
  }
  for(const q of shown)s+=`<path d="M${at(q)} ${t2}V${y}" stroke="${c.ink}" stroke-width="1"/>`;
  s+=box(0,t2,W,y-t2);
  for(const l of ['The camera number is never changed. The corrected one is an estimate; its range held about 95 of 100 new readings in tests with made-up pairs, not yet with patients.'])for(const k of wrap(l,125,3))s+=text(0,y+=11,8,k,c);
  return page(y+6,s);
}
/** The CSV: the same rows and names as page two. An angle goes in as a plain number, so -10 can be used in a spreadsheet; typed words
 * keep the guard against formulas. */
export function csv(g,info={},typed=[],extra=[]){
  const when=g.when?new Date(g.when).toISOString():'';
  return [['Name','Date','Therapist','Hand','Finger','Joint','Movement','Try 1','Try 2','Try 3','Average','Lowest','Highest','Chart range','Measure again','Goniometer','Sample','Correction','Corrected','Corrected lowest','Corrected highest','How taken','Degrees typed','Read by',...(extra.length?['Camera read','Best guess','Caution','Could be from','Could be to','Repeats today from','Repeats today to','Tries counted','Repeats note']:[])],
    ...shown.flatMap(s=>g.fingers.some(f=>f[s])?[...trials(g).map(r=>{const e=r[s];return [info.name??'',when,info.therapist??'',s,r.finger,r.joint,r.movement,...[0,1,2].map(i=>e?.tries[i]??''),e?.avg??'',e?.low??'',e?.high??'',r.normal,e?.byHand?'check by hand':e?.again?'yes':'',e?.own??'',g.sample?'recorded hands':'',e?.fixed?.by??'',e?.fixed?.avg??'',e?.fixed?.low??'',e?.fixed?.high??'','camera','','']}),
      ...g.fingers.map(f=>{const m=f[s]?.motion,p=m?.past?'+':'';return [info.name??'',when,info.therapist??'',s,f.name,'TAM','Total active motion','','','',m?m.avg+p:'',m?.low??'',m?m.high+p:'','',m?.again?'yes':'','',g.sample?'recorded hands':'','','','','','camera','','']})]:[]),
    // every reading somebody typed, in its own columns so it is never averaged in with the camera's
    ...typed.map(r=>[info.name??'',new Date(r.time).toISOString(),info.therapist??'',r.side,r.finger,r.joint,r.movement,'','','','','','','','','','','','','','',`${r.motion}, ${r.method}`,r.movement==='extension'?signed(r.bend_deg):`${r.bend_deg}`,r.by??'']),
    // a line for each best guess, in columns of its own: nothing here when no row carries one
    ...extra.map(q=>[info.name??'',new Date(q.r.time).toISOString(),info.therapist??'',q.r.side,q.r.finger,q.r.joint,q.r.movement,'','','','','','','','','','','','','','',q.taken,'','',q.camera,q.best,q.caution,q.from,q.to,...q.again,q.tries,q.note])]
    .map(r=>r.map((v,i)=>csvCell(i<=6?v:/^[+-]?\d+$/.test(v)?+v:/^\+\d+\+$/.test(v)?v.slice(1):v)).join(',')).join('\r\n')+'\r\n';
}
