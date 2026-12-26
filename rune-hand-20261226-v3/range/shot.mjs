// A picture of the screen you are on: the table as it prints, or both hands with every joint's bar and range. No new angle maths.
import {shown} from '../whiteboard/lab/atlas/glance.mjs';
import {DARK as c,hands,marker,rangeBar} from './dashmarks.mjs';
import * as str from './straight.mjs';
import {DAILY} from '../whiteboard/lab/atlas/checked.mjs';

const say=(x,y,size,t,fill,more='')=>`<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" ${more}>${String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;')}</text>`;
/** joints: the dashboard's list, both hands. picture: the hand picture. @returns SVG text */
export function board(joints,picture,title,move='flex'){
  const ext=move==='ext',KEY=ext?str.KEYS:{reach:'Bends about as far as daily tasks need',close:'Too close to call',short:'Less bend than daily tasks need, this time',quiet:'Not judged'};
  const pic=hands({all:joints},picture,340,c,null,q=>ext?q.text:q.low===q.high?`about ${q.low}`:`${q.low}–${q.high}`),row=50,h=Math.max(130+joints.length*row,pic.height+190);
  let s=`<rect width="1000" height="${h}" fill="${c.back}"/>`+say(20,36,24,title,c.ink,'font-weight="700"')+`<g transform="translate(20 70)">${pic.svg}</g>`;
  shown.forEach(side=>{s+=say(shown.length<2?190:side==='Left'?105:275,pic.height+92,15,`${side}, back of hand`,c.soft,'text-anchor="middle"')});
  (ext?['reach','short','close','quiet']:['reach','close','short','quiet']).forEach((k,i)=>{const y=pic.height+122+i*22;s+=marker(k,28,y-5,6,c)+say(42,y,15,KEY[k],c.soft)});
  s+=say(20,h-20,14,(ext?'':'Daily tasks: Bain 2015. ')+'Bar: spread of our own readings, not error against a goniometer. A useful approximation from an ordinary camera.',c.soft);
  joints.forEach((j,i)=>{
    const y=70+i*row;s+=say(390,y+14,16,j.name,c.ink,'font-weight="600"');
    shown.forEach((side,k)=>{const q=j[side],v=y+22+k*18;s+=say(392,v+6,13,side[0],c.soft)+marker(q.state,412,v+1,5,c);
      if(q.why){s+=say(430,v+6,13,q.why,c.soft);return}
      if(ext){s+=str.bar(q,430,v,440)+say(980,v+6,16,`${q.text}°`,c.ink,'text-anchor="end"');return}
      const use=j.finger==='thumb'||j.joint==='dip'?null:DAILY[j.joint];
      s+=rangeBar(q,use,430,v,440,c)+say(980,v+6,16,q.low===q.high?`about ${q.low}°`:`${q.low}–${q.high}°`,c.ink,'text-anchor="end"')});
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" font-family="Roboto,system-ui,sans-serif" width="1000" height="${h}" viewBox="0 0 1000 ${h}">${s}</svg>`;
}
/** SVG text to a PNG at twice its size, on white. @returns {Promise<Blob>} */
export async function png(svg){
  const url=URL.createObjectURL(new Blob([svg],{type:'image/svg+xml'})),img=new Image();
  try{
    img.src=url;await img.decode();
    const k=2,pad=20,v=document.createElement('canvas');v.width=(img.naturalWidth+2*pad)*k;v.height=(img.naturalHeight+2*pad)*k;
    const d=v.getContext('2d');d.fillStyle=svg.includes(c.back)?c.back:'#fff';d.fillRect(0,0,v.width,v.height);d.drawImage(img,pad*k,pad*k,img.naturalWidth*k,img.naturalHeight*k);
    return await new Promise((ok,no)=>v.toBlob(b=>b?ok(b):no(new Error('no picture')),'image/png'));
  }finally{URL.revokeObjectURL(url)}
}
