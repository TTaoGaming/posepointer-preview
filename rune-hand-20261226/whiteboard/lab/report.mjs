// The range-of-motion result: left and right, three held tries each. Screen and PDF print the same rows and words.
// Recording convention: degrees from 0 = straight (neutral zero), active motion, side named. An extension lag is written
// with a minus sign and hyperextension with a plus sign, the AMA Guides 6th usage as quoted in Tennessee's AdMIRable
// Review, Summer 2014. https://goniometer.io/document-range-of-motion agrees on zero and on minus for a shortfall.
// Neither the Guides nor Norkin & White was opened. rom.mjs itself stays positive = bent; only the words change.
export const NAMES={MCP:'MCP (knuckle)',PIP:'PIP (middle)',DIP:'DIP (end)',IP:'IP (end)'};
const FOUR=['index','middle','ring','little'];
// What one webcam can carry (Eir's page, 12-22). Middle and end joint bend, and the thumb, get no number.
export const ROWS=FOUR.flatMap(f=>[[f,'mcp','closed','MCP (knuckle) flexion, fist'],[f,'mcp','open','MCP (knuckle) extension, open hand'],[f,'pip','open','PIP (middle) extension, open hand']]);
export const reliable=(j,what)=>j.finger!=='thumb'&&(j.joint==='MCP'||what==='open');
const median=a=>{const s=[...a].sort((x,y)=>x-y),m=s.length>>1;return s.length%2?s[m]:(s[m-1]+s[m])/2};
export const MIN_FRAMES=8;
// One try: the middle value of the frames held. Too few tracked frames: blank, never a guess.
export const tryValue=values=>{const v=values.filter(Number.isFinite);return v.length>=MIN_FRAMES?Math.round(median(v)):null};
// Three tries: the middle value, only when at least two were seen.
export const result=tries=>{const v=tries.filter(t=>t!==null);return v.length>=2?Math.round(median(v)):null};
export const signed=(v,move)=>move==='closed'?`${v}°`:v>0?`−${v}°`:v<0?`+${-v}°`:'0°';
export const words=(v,move)=>move==='closed'?`flexion ${v}°`:signed(v,move)+(v>0?' extension lag':v<0?' hyperextension':' (straight)');
export function cell(entry,[finger,joint,move]){
  if(!entry)return {value:'not measured',tries:''};
  const t=entry.tries[`${finger} ${joint} ${move}`]??[],v=result(t);
  const weak=move==='closed'&&entry.views.fist!=='side';
  return {value:v===null?'blank (not seen)':words(v,move)+(weak?' (weak: palm view)':''),tries:t.map(x=>x===null?'–':signed(x,move)).join(', ')};
}
export const latest=(store,side)=>store.entries.filter(e=>e.side===side).at(-1);
export const CAVEATS=[
 'This page keeps nothing: results are gone when it closes. Save the PDF to keep them.',
 'Camera estimates from one ordinary webcam. Not a goniometer reading, not a clinical measurement, not a diagnosis.',
 'How far these numbers are from a goniometer has not been measured for this tool. Small differences between sessions mean nothing.',
 'The middle of three held tries is shown, with all three. A dash or "blank" means the hand was not tracked well enough.',
 'Knuckle bend is asked for from the little-finger side. "Weak: palm view" means the hand was not turned that way.',
 'Middle and end joint bend, total active motion and the thumb are not reported: one front camera cannot support them.'];
// Confidence, for any joint of any body part: 'high' or 'low' only once a test on a data set with true angles
// has an entry here ('index knuckle': {level, test}). No test, no level.
export const TESTED={};
// The finger view draws one joint: the range arc, shaded by how far apart your own tries were, and a needle for now.
const pt=(cx,cy,r,deg)=>[cx+r*Math.cos(deg*Math.PI/180),cy+r*Math.sin(deg*Math.PI/180)];
function sector(cx,cy,r0,r1,a0,a1){
  if(a1<a0)[a0,a1]=[a1,a0];
  const big=a1-a0>180?1:0,[x0,y0]=pt(cx,cy,r1,a0),[x1,y1]=pt(cx,cy,r1,a1),[x2,y2]=pt(cx,cy,r0,a1),[x3,y3]=pt(cx,cy,r0,a0);
  return `M${x0} ${y0}A${r1} ${r1} 0 ${big} 1 ${x1} ${y1}L${x2} ${y2}A${r0} ${r0} 0 ${big} 0 ${x3} ${y3}Z`;
}
export function arc(entry,finger,joint,live,ink='#f5f8fc'){
  const cx=40,cy=42,of=move=>{const t=(entry?.tries[`${finger} ${joint} ${move}`]??[]).filter(x=>x!==null),v=result(t);return v===null?null:{v,lo:Math.min(...t),hi:Math.max(...t)}};
  const a=of('open'),b=joint==='mcp'?of('closed'):null;
  let s=`<path d="${sector(cx,cy,44,62,-10,110)}" fill="none" stroke="#7b879b" stroke-width="1"/>`;
  if(a&&b)s+=`<path d="${sector(cx,cy,44,62,a.v,b.v)}" fill="#2f9e74"/>`;
  for(const x of [a,b])if(x)s+=`<path d="${sector(cx,cy,44,62,x.lo-1,x.hi+1)}" fill="#ffd38f" fill-opacity="0.7"/>`;
  if(Number.isFinite(live)){const [x,y]=pt(cx,cy,66,Math.max(-30,Math.min(130,live)));s+=`<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="${ink}" stroke-width="3"/>`;}
  return s+`<circle cx="${cx}" cy="${cy}" r="4" fill="${ink}"/>`;
}
const when=e=>e?new Date(e.at).toLocaleString():'not measured';
export function pdf(store,made){
  const L=latest(store,'Left'),R=latest(store,'Right'),two=c=>({stack:[{text:c.value},{text:c.tries&&'tries '+c.tries,fontSize:7,color:'#555'}]});
  const body=[['Finger','Measure','Left hand','Right hand'],...ROWS.map(row=>[row[0],row[3],two(cell(L,row)),two(cell(R,row))])];
  const doc={pageSize:'LETTER',pageMargins:[36,30,36,30],info:{title:'Hand range of motion, camera estimate'},content:[
    {text:(made?'SAMPLE — MADE-UP HAND · ':'')+'Hand active range of motion (AROM) · camera estimate',fontSize:16,bold:true},
    {text:'Name: ______________________________     Date: ______________     Therapist: ______________________',margin:[0,10]},
    {text:`Left measured: ${when(L)}.  Right measured: ${when(R)}.`,fontSize:9,margin:[0,0,0,6]},
    {table:{headerRows:1,widths:[50,130,'*','*'],body},layout:'lightHorizontalLines',fontSize:10},
    {text:'0° is straight. Open hand: − is an extension lag (short of straight), + is hyperextension. Flexion is bent toward the palm.',fontSize:9,margin:[0,4]},
    {ul:CAVEATS,fontSize:8.5,margin:[0,6]},
    {text:'Therapist measures by hand: ________________________________________________________',margin:[0,8],fontSize:10}
  ]};
  return globalThis.pdfMake.createPdf(doc);
}
