// The drawn parts of the results, as SVG text, so the screen and the PDF show the same thing. State is never colour alone:
// reached = blue, solid, round; too close to call = pale, half-filled; short = orange, striped, diamond; not read = small ring.
export const DARK={ink:'#f4f7fb',soft:'#aab4c6',line:'#313b4d',track:'#232d3f',back:'#0b111c',reach:'#338ced',close:'#a9cff8',short:'#e76624',ring:'#8391a9',spark:'#aab4c6'};
export const LIGHT={ink:'#191919',soft:'#555555',line:'#cfd4dc',track:'#e6e9ee',back:'#ffffff',reach:'#257de0',close:'#9dc8f7',short:'#e0601c',ring:'#ffffff',spark:'#555555'};
import {shown} from '../whiteboard/lab/atlas/glance.mjs';
const TOP=120,n=v=>+v.toFixed(2),cut=v=>Math.max(0,Math.min(TOP,v));

/** Where a joint stands, at x y. size is about its radius. */
export function marker(state,x,y,size,c){
  if(state==='reach')return `<circle cx="${n(x)}" cy="${n(y)}" r="${n(size)}" fill="${c.reach}" stroke="#ffffff" stroke-width="${n(size*.28)}"/>`;
  if(state==='close')return `<circle cx="${n(x)}" cy="${n(y)}" r="${n(size)}" fill="#ffffff" stroke="${c.reach}" stroke-width="${n(size*.3)}"/><path d="M${n(x)} ${n(y-size)}A${n(size)} ${n(size)} 0 0 0 ${n(x)} ${n(y+size)}Z" fill="${c.reach}"/>`;
  if(state==='short'){const s=size*1.35;return `<path d="M${n(x)} ${n(y-s)}L${n(x+s)} ${n(y)}L${n(x)} ${n(y+s)}L${n(x-s)} ${n(y)}Z" fill="${c.short}" stroke="#ffffff" stroke-width="${n(size*.28)}"/>`}
  return `<circle cx="${n(x)}" cy="${n(y)}" r="${n(size*.6)}" fill="${c.ring}" stroke="${c.ring==='#ffffff'?'#55606f':'#ffffff'}" stroke-width="${n(size*.22)}"/>`;
}
/** A bar from a to b; short ones carry stripes, so they read in black and white. */
function bar(a,b,y,h,state,c){
  const w=Math.max(b-a,2),r=Math.min(3,w/2),fill=state==='quiet'?c.line:c[state];let s=`<rect x="${n(a)}" y="${n(y)}" width="${n(w)}" height="${h}" rx="${n(r)}" fill="${fill}"/>`;
  if(state==='short')for(let x=a+3;x+h*.6<b-1;x+=6)s+=`<path d="M${n(x)} ${n(y+h)}L${n(x+h*.6)} ${n(y)}" stroke="${c.back}" stroke-width="1.6"/>`;
  return s;
}
/** One hand's range on a 0 to 120 scale. Bar: 5th to 95th percentile of the session. Box: the held bend. Shaded: everyday use. */
export function rangeBar(q,use,x,y,w,c,scale=false){
  const at=v=>x+cut(v)/TOP*w,h=10;
  let s=`<rect x="${n(x)}" y="${y}" width="${n(w)}" height="${h}" rx="3" fill="${c.track}"/>`;
  if(use)s+=`<rect x="${n(at(use[0]))}" y="${y-7}" width="${n(at(use[1])-at(use[0]))}" height="${h+14}" fill="${c.soft}" fill-opacity=".24"/>`;
  if(q.p95!==null&&q.p95!==undefined)s+=bar(at(q.p05),at(q.p95),y,h,q.state,c);
  if(q.low!==null&&q.low!==undefined)s+=`<rect x="${n(at(q.low)-1)}" y="${y-3}" width="${n(Math.max(at(q.high)-at(q.low),1)+2)}" height="${h+6}" rx="3" fill="${c.ink}" fill-opacity=".22" stroke="${c.ink}" stroke-width="1.8"/>`;
  if(scale)for(const d of [0,30,60,90,120])s+=`<text x="${n(at(d))}" y="${y+h+18}" font-size="9" fill="${c.soft}" text-anchor="${d===0?'start':d===TOP?'end':'middle'}">${d}°</text>`;
  return s;
}
/** The bend over the session, on the same 0 to 120 scale, with the everyday range shaded. A gap means no hand was read. */
export function spark(q,use,x,y,w,h,c){
  const at=v=>y+h-cut(v)/TOP*h;let s=use?`<rect x="${n(x)}" y="${n(at(use[1]))}" width="${n(w)}" height="${n(at(use[0])-at(use[1]))}" fill="${c.soft}" fill-opacity=".18"/>`:'';
  if(!q.line)return s;
  let d='',pen='M';q.line.forEach((v,i)=>{if(v===null){pen='M';return}d+=`${pen}${n(x+i/(q.line.length-1)*w)} ${n(at(v))}`;pen='L'});
  return s+`<path d="${d}" fill="none" stroke="${c.ink}" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>`;
}
/** A plain hand through the 21 points: a flat shape and a thin line for each finger's bones. No muscles. */
function plain(p,c){
  const at=i=>`${n(p[i][0])} ${n(p[i][1])}`,CHAINS=[[1,2,3,4],[5,6,7,8],[9,10,11,12],[13,14,15,16],[17,18,19,20]],WIDE=[104,92,92,88,78];
  const line=(ids,w,colour)=>`<path d="M${ids.map(at).join('L')}" fill="none" stroke="${colour}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  return `<path d="M${[0,1,2,5,9,13,17].map(at).join('L')}Z" fill="${c.track}" stroke="${c.track}" stroke-width="100" stroke-linejoin="round"/>`
    +CHAINS.map((ids,i)=>line([0,...ids],WIDE[i],c.track)).join('')+CHAINS.map(ids=>line([0,...ids],9,c.ring==='#ffffff'?c.line:c.ring)).join('');
}
/** Both hands from the back, left on the left, each joint marked, with its angle beside it when label(reading) gives one.
 *  picture: {width,height,points} for a right hand. */
export function hands(g,picture,width,c,finger=null,label=null){
  const PAD=14,w=width-2*PAD,gap=w*.1,one=(w-gap)/2,left=shown.length<2?(w-one)/2:0,k=one/picture.width,h=picture.height*k;let s='',text='';
  for(const side of shown){
    const x=left||(side==='Left'?0:one+gap),px=v=>side==='Left'?x+(picture.width-v)*k:x+v*k;
    s+=`<g class="hand" transform="${side==='Left'?`translate(${n(x+one)} 0) scale(${-k} ${k})`:`translate(${n(x)} 0) scale(${k})`}">${plain(picture.points,c)}</g>`;
    for(const j of g.all){
      const i=['thumb','index','middle','ring','little'].indexOf(j.finger),p=picture.points[i?4*i+1+['mcp','pip','dip'].indexOf(j.joint):j.joint==='mcp'?2:3];
      const shown=finger===null||finger===j.finger,m=marker(j[side].state,px(p[0]),p[1]*k,one*.036,c);s+=shown?m:`<g opacity=".3">${m}</g>`;
      const t=shown&&label&&!j[side].why?label(j[side]):'';
      // neighbouring fingers take turns above and below the joint, so two numbers never sit on each other; the thumb's go below, clear of the index finger
      const below=j.finger==='thumb'||j.finger==='middle'||j.finger==='little',tx=px(p[0]),ty=p[1]*k+(below?one*.095:-one*.05);
      if(t)text+=`<text class="angle" x="${n(tx)}" y="${n(ty)}" font-size="${n(one*.058)}" font-weight="600" text-anchor="middle" fill="${c.ink}" stroke="${c.back}" stroke-width="${n(one*.018)}" paint-order="stroke">${t}</text>`;
    }
  }
  return {svg:`<g transform="translate(${PAD} ${PAD})">${s+text}</g>`,height:h+2*PAD};
}
/** The knuckle arc from the video: the shaded band is the held bend, always a range. */
export function gauge(q,use,c){
  const O=[42,84],at=(d,r)=>{const a=Math.max(-15,Math.min(TOP,d))*Math.PI/180;return [n(O[0]+r*Math.cos(a)),n(O[1]-r*Math.sin(a))]};
  const arc=(a,b,r)=>`M${at(a,r)}A${r} ${r} 0 0 0 ${at(b,r)}`,pie=(a,b,r)=>`M${O}L${at(a,r)}A${r} ${r} 0 0 0 ${at(b,r)}Z`,line=(d,r,w,o)=>`<path d="M${O}L${at(d,r)}" stroke="${o}" stroke-width="${w}" stroke-linecap="round"/>`;
  const has=q.low!==null&&q.low!==undefined,from=q.opens&&!q.opens.flat?Math.max(0,q.opens.high):0,tone=q.state==='quiet'?c.soft:c[q.state];
  let s=`<path d="${arc(0,TOP,56)}" fill="none" stroke="${c.track}" stroke-width="7" stroke-linecap="round"/>`;
  if(use)s+=`<path d="${arc(use[0],use[1],65)}" fill="none" stroke="${c.soft}" stroke-width="2"/>`;
  for(const d of [0,30,60,90,120]){const [x,y]=at(d,75);s+=`<text x="${x}" y="${n(y+3)}" font-size="9" fill="${c.soft}" text-anchor="middle">${d}</text>`}
  s+=line(from,50,7,c.line);
  if(has)s+=`<path d="${pie(from,q.low,50)}" fill="${tone}" fill-opacity=".18"/><path d="${pie(q.low,Math.max(q.high,q.low+1),56)}" fill="${tone}" fill-opacity=".55"/><path d="${arc(q.low,Math.max(q.high,q.low+1),56)}" fill="none" stroke="${tone}" stroke-width="7"/>${line(q.low,50,2,c.ink)}${line(q.high,50,2,c.ink)}`;
  return s+`<path d="M${O[0]-30} ${O[1]}H${O[0]}" stroke="${c.soft}" stroke-width="8" stroke-linecap="round"/><circle cx="${O[0]}" cy="${O[1]}" r="4.5" fill="${c.back}" stroke="${c.ink}" stroke-width="2"/>`;
}
