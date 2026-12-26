// The drawn parts of the readout, as SVG text, so the screen, the live view and the PDF show the same thing.
// One colour for each finger, the same on its bones and its bands. Left and right are told apart by place and letter.
import {shown,FULL,topOf,JOINT,THUMB,chart,signed,closedWords,opensWords} from './glance.mjs';
export const DARK={ink:'#f4f7fb',soft:'#aab4c6',line:'#313b4d',track:'#1d2738',back:'#0b111c',thumb:'#338ced',index:'#e76624',middle:'#00a888',ring:'#d28e05',little:'#e24d8b'};
export const LIGHT={ink:'#191919',soft:'#555555',line:'#cfd4dc',track:'#e9ecf1',back:'#ffffff',thumb:'#257de0',index:'#f47230',middle:'#00b894',ring:'#f2a600',little:'#ee7fac'};
const n=v=>+v.toFixed(2),esc=s=>String(s).replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));
export const text=(x,y,size,s,c,{bold=false,fill=c.ink,anchor='start'}={})=>`<text x="${n(x)}" y="${n(y)}" font-size="${size}" fill="${fill}" text-anchor="${anchor}"${bold?' font-weight="bold"':''}>${esc(s)}</text>`;

/** One band from flat to full curl. Solid: 5th to 95th percentile. Outlined: where it stopped when closed. now: the live curl, filled from flat. */
export function band(q,colour,x,y,w,h,c,{now}={}){
  const top=topOf(q?.joint??'total'),cut=v=>Math.max(0,Math.min(top,v)),at=v=>x+cut(v)/top*w,r=Math.min(h/2,6);
  const box=(a,b,more)=>{const l=Math.min(at(a),at(b)),wide=Math.max(3,Math.abs(at(b)-at(a)));return `<rect x="${n(Math.min(l,x+w-wide))}" y="${n(y)}" width="${n(wide)}" height="${n(h)}" rx="${n(Math.min(r,wide/2))}" ${more}/>`};
  let s=`<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="${n(r)}" fill="${c.track}"/>`;if(!q)return s;
  if(now!==undefined){
    s+=box(q.p05,q.p95,`fill="${colour}" fill-opacity=".3"`);if(now!==null)s+=box(0,now,`fill="${colour}"`)+`<rect class="now" x="${n(at(now)-1.5)}" y="${n(y-2)}" width="3" height="${n(h+4)}" rx="1.5" fill="${c.ink}"/>`;
    return s;
  }
  if(q.p95!==null&&q.p95!==undefined)s+=box(q.p05,q.p95,`fill="${colour}"${q.weak&&q.joint!=='total'?' fill-opacity=".55"':''}`);
  if(q.closed)s+=box(q.closed[0],q.closed[1],`fill="${colour}" fill-opacity=".45" stroke="${c.ink}" stroke-width="${h>10?1.6:1}"`);
  return s;
}
/** The curl over the session, flat at the bottom. A gap means no hand was read. */
export function spark(q,x,y,w,h,c){
  if(!q?.line)return '';const top=topOf(q.joint),at=v=>y+h-Math.max(0,Math.min(top,v))/top*h;
  let d='',pen='M';q.line.forEach((v,i)=>{if(v===null){pen='M';return}d+=`${pen}${n(x+i/(q.line.length-1)*w)} ${n(at(v))}`;pen='L'});
  return `<path d="${d}" fill="none" stroke="${c.ink}" stroke-opacity=".8" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/>`;
}
const cols=(w,size)=>{const x=size*1.3,num=size*5.6,sp=w*.16;return {x,num,sp,bw:w-x-num-sp-10}};
/** The scale over the bands, once: flat to full curl. */
export function axis(w,c,size){
  const {x,bw}=cols(w,size),s=size*.85;let out='';
  for(const [v,t,anchor] of [[0,'0° flat','start'],[90,'90°','middle'],[180,'180°','middle'],[270,'270° full curl','end']])out+=text(x+bw*v/FULL+(v===270?size*2.2:0),s,s,t,c,{fill:c.soft,anchor})+`<path d="M${n(x+bw*v/FULL)} ${n(s+4)}v4" stroke="${c.soft}"/>`;
  return {svg:out,height:s+9};
}
/** One finger: left above right on one scale, how it moved, how far it closed, then its joints. */
export function fingerRow(f,w,c,size){
  const {x,num,sp,bw}=cols(w,size),colour=c[f.finger],col=w/3,small=size*.94,thick=size*1.15;let y=0;
  let s=`<circle cx="6" cy="${n(size*.68)}" r="5.5" fill="${colour}"/>`+text(17,size,size*1.12,f.name,c,{bold:true})+text(w,size,small,opensWords(f),c,{fill:c.soft,anchor:'end'});y+=size*1.4;
  for(const side of shown){const q=f[side]?.total;s+=text(0,y+size*.98,size*.94,side[0],c,{fill:c.soft})+band(q,colour,x,y,bw,thick,c)+spark(q,x+bw+6,y,sp,thick,c)+text(w,y+size,size*1.06,closedWords(q),c,{bold:true,anchor:'end'});y+=size*1.4}
  f.joints.forEach((j,i)=>{const x0=i*col;s+=text(x0,y+size*.95,small,JOINT[j],c,{fill:c.soft});
    shown.forEach((side,k)=>{const p=f[side]?.[j],yy=y+size*1.2+k*size*1.2,b=col*.32;s+=text(x0,yy+size*.9,small,side[0],c,{fill:c.soft})+band(p,colour,x0+size,yy+size*.25,b,size*.62,c)+text(x0+size+b+5,yy+size*.9,small,closedWords(p),c)})});
  return {svg:s,height:y+size*3.7};
}
/** A whisker bar: lowest to highest reading, a dot on the middle one. bar: shares of the scale (glance.mjs). */
const whisker=(bar,colour,x,y,w,c)=>{const [a,b,m]=bar.map(v=>v===null?null:x+v*w);return `<path d="M${n(x)} ${n(y)}h${n(w)}" stroke="${c.line}" stroke-width="1.5"/><path d="M${n(a)} ${n(y)}H${n(b)}" stroke="${colour}" stroke-width="3"/><path d="M${n(a)} ${n(y-4)}v8M${n(b)} ${n(y-4)}v8" stroke="${colour}" stroke-width="2"/>`+(m===null?'':`<circle cx="${n(m)}" cy="${n(y)}" r="3" fill="${c.back}" stroke="${c.ink}" stroke-width="1.6"/>`)};
/** A finger from the side, bent to its measured average, with where it opened to behind it in grey. deg: the angles written beside
 * the joints. The drawing only turns each bone by its number; nothing is worked out here. */
export function profile(f,side,c,{deg=false}={}){
  const q=f[side],LONG=f.finger==='thumb'?[32,25]:[36,22,17],angles=k=>f.joints.map(j=>q?.[j]?.[k]?.avg);
  const bones=k=>{const v=angles(k);if(v.some(x=>!Number.isFinite(x)))return null;let a=0,p=[0,0];return [p,...v.map((d,i)=>{a+=d*Math.PI/180;return p=[p[0]+LONG[i]*Math.cos(a),p[1]+LONG[i]*Math.sin(a)]})]};
  const path=p=>'M'+p.map(([x,y])=>`${n(x)} ${n(y)}`).join('L'),skin=(p,w,o)=>`<path d="${path(p)}" fill="none" stroke="${o}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const shut=bones('flex'),open=bones('ext'),hand='M-46 -7H0V12H-46',back=c.back;let s='';
  if(!shut&&!open)return '';
  if(open&&shut)s+=skin(open,12,c.track);
  const p=shut??open;s+=`<path d="${hand}" fill="${back}" stroke="${c.ink}" stroke-width="1.6"/>`+skin(p,15,c.ink)+skin(p,12,back)+`<path d="M-45 -6.2H0V11.2H-45Z" fill="${back}"/>`+skin([[-40,0],...p],2.4,c[f.finger])+p.slice(0,-1).map(([x,y])=>`<circle cx="${n(x)}" cy="${n(y)}" r="2.6" fill="${back}" stroke="${c.ink}" stroke-width="1.3"/>`).join('');
  if(deg){const v=angles(shut?'flex':'ext');let a=0;v.forEach((d,i)=>{const m=(a+d/2)*Math.PI/180;a+=d;s+=text(p[i][0]+19*Math.sin(m),p[i][1]-19*Math.cos(m)+3,9,`${shut?d:signed(d)}°`,c,{anchor:'middle',bold:true})})}
  return s;
}
export const PROFILE='-47 -24 134 96';
/** One hand's record sheet as a drawing, for print. rows: glance.mjs chart(). */
export function sheet(side,g,w,c,size,row=size*3){
  const rows=chart(g,side),label=w*.16,col=(w-label)/5,head=size*3,look=size*7.6,h=head+row*rows.length+look,x0=i=>label+col*i,mid=i=>x0(i)+col/2;
  let s=`<rect x="0" y="0" width="${w}" height="${n(head)}" fill="${c.track}"/>`+text(6,head*.62,size*1.3,`${side} hand`,c,{bold:true});
  g.fingers.forEach((f,i)=>{s+=text(mid(i),head*.42,size*1.05,f.name,c,{bold:true,anchor:'middle'})+`<rect x="${n(x0(i)+6)}" y="${n(head*.52)}" width="${n(col-12)}" height="2.5" fill="${c[f.finger]}"/>`+text(x0(i)+col*.27,head*.9,size*.84,'Ext.',c,{anchor:'middle'})+text(x0(i)+col*.72,head*.9,size*.84,'Flex.',c,{anchor:'middle'})});
  rows.forEach((r,k)=>{const y=head+k*row;
    s+=text(6,y+row*.42,size*1.1,r.name+(r.joint==='dip'?', thumb IP':''),c,{bold:true})+text(6,y+row*.8,size*.82,r.plain+(r.normal?`, 0–${r.normal}`:''),c);
    r.cells.forEach((q,i)=>{if(!q){['Thumb chart range:',`MCP 0–${THUMB.mcp}, IP 0–${THUMB.ip}`].forEach((t,m)=>{s+=text(mid(i),y+row*(.46+.32*m),size*.82,t,c,{anchor:'middle'})});return}
      s+=(q.bar?whisker(q.bar,c[q.finger],x0(i)+10,y+row*.56,col-20,c):'')+text(x0(i)+col*.27,y+row*.39,size*1.2,q.ext+(q.byHand?' †':''),c,{bold:true,anchor:'middle'})+text(x0(i)+col*(q.ext===''?.5:.72),y+row*.39,size*1.2,q.flex+(q.again?' *':''),c,{bold:true,anchor:'middle'})+text(x0(i)+col*.27,y+row*.9,size*.84,q.extRange,c,{anchor:'middle'})+text(x0(i)+col*(q.ext===''?.5:.72),y+row*.9,size*.84,q.range,c,{anchor:'middle'});
      if(q.differs||q.openDiffers)s+=`<rect x="${n(x0(i)+1)}" y="${n(y+1)}" width="${n(col-2)}" height="${n(row-2)}" fill="none" stroke="${c.ink}" stroke-width="1.8"/>`})});
  const y=head+row*rows.length;s+=text(6,y+look*.4,size*1.1,'Side view',c,{bold:true})+text(6,y+look*.4+size*1.3,size*.82,'grey: how far it opened',c);
  g.fingers.forEach((f,i)=>{s+=`<svg x="${n(x0(i)+2)}" y="${n(y+1)}" width="${n(col-4)}" height="${n(look-2)}" viewBox="${PROFILE}">${profile(f,side,c)}</svg>`});
  for(let k=0;k<=rows.length;k++)s+=`<path d="M0 ${n(head+k*row)}H${w}" stroke="${c.ink}" stroke-width=".7"/>`;
  for(let i=0;i<5;i++)s+=`<path d="M${n(x0(i))} 0V${n(h)}" stroke="${c.ink}" stroke-width=".7"/>`;
  return {svg:s+`<rect x="0" y="0" width="${w}" height="${n(h)}" fill="none" stroke="${c.ink}" stroke-width="1.2"/>`,height:h};
}
/** The back of a hand as an outline to mark on. thumb: 1 to the right (a left hand), -1 to the left. */
export function outline(c,thumb){
  const F=[[[14,62],[32,40],[40,22]],[[11,36],[13,10],[14,-12]],[[1,34],[1,4],[1,-20]],[[-9,36],[-11,8],[-12,-12]],[[-18,42],[-23,22],[-26,6]]],P='M-20 40Q-22 74 -14 84V104H12V84Q19 72 15 38Z',W=[11,10,10,10,9];
  const all=(more,o)=>`<path d="${P}" fill="${o}" stroke="${o}" stroke-width="${more+4}" stroke-linejoin="round"/>`+F.map((p,i)=>`<path d="M${p.map(q=>q.join(' ')).join('L')}" fill="none" stroke="${o}" stroke-width="${W[i]+more}" stroke-linecap="round" stroke-linejoin="round"/>`).join('');
  return `<g transform="scale(${thumb} 1)">${all(2,c.ink)}${all(0,c.back)}</g>`;
}
/** The live screen: each finger fills from flat as it curls, over the range it has reached so far.
 * live: {Left:{thumb:{now,p05,p95}|null}, Right} */
export function filling(live,names,w,c,size){
  const x=size*5.6,num=size*5.4,bw=w-x-num,h=size*1.05;let s=text(w,size*.8,size*.85,'Bend of each finger, all its joints added together',c,{fill:c.soft,anchor:'end'}),y=size*1.25;
  // the words follow the bar at once: a first fist says how far it is, not still "flat"
  const words=q=>{const at=q.now??q.p95,a=Math.max(0,Math.round(Math.min(q.p05,at))),b=Math.round(Math.max(q.p95,at));return b<=10?'flat':a===b?`about ${a}°`:`${a}–${b}°`};
  for(const [finger,name] of names){
    s+=text(0,y+size*1.65,size*1.08,name,c,{bold:true});
    for(const side of shown){const q=live[side]?.[finger];s+=text(x-size*1.1,y+size*.92,size*.9,side[0],c,{fill:c.soft})+band(q&&{joint:'total',...q},c[finger],x,y,bw,h,c,{now:q?.now??null})+text(w,y+size*.95,size,q&&!q.refused?words(q):'–',c,{anchor:'end'});y+=size*1.28}
    y+=size*.55;
  }
  return {svg:s,height:y};
}
