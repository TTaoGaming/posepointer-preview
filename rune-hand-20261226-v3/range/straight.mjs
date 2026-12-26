// The straightening half of the dashboard, which leads: how near straight each joint gets. It reads glance.mjs; minus is short of
// straight and plus is past it, as a clinic writes it.
import {signed,shown,CLINIC} from '../whiteboard/lab/atlas/glance.mjs';
import {DARK as c,marker} from './dashmarks.mjs';
/** A flat hand reads within this of straight on the camera, so inside it is simply straight. */
export const FLAT=10;
export const KEYS={reach:'Straight, within 10°',short:'Stops more than 10° short of straight',close:'Goes more than 10° past straight',quiet:'Not measured'};
const NAME={mcp:'knuckle',pip:'middle joint',dip:'end joint',ip:'end joint'};
function one(q){
  const x=q?.ext;if(!x)return {state:'quiet',why:q?.odd?'Can\u2019t read this joint from here':'Not measured'};
  // the file keeps bend as positive; a clinic writes short of straight as minus
  const lo=-x.high,hi=-x.low,state=hi<-FLAT?'short':lo>FLAT?'close':lo>=-FLAT&&hi<=FLAT?'reach':'quiet';
  return {state,lo,hi,avg:-x.avg,why:'',text:lo===hi?`about ${signed(-lo)}`:`${signed(x.high)} to ${signed(x.low)}`};
}
export const joints=g=>g.fingers.flatMap(f=>f.joints.map(joint=>({finger:f.finger,joint,name:`${f.name}${f.finger==='middle'?' finger':''} ${NAME[joint]} (${CLINIC[joint]})`,...Object.fromEntries(shown.map(s=>[s,one(f[s]?.[joint])]))})));
/** The range on a line from 40 short to 40 past, with straight in the middle. */
export function bar(q,x,y,w){
  const at=v=>+(x+w*(Math.max(-40,Math.min(40,v))+40)/80).toFixed(1),fill=q.state==='short'?c.short:q.state==='reach'?c.reach:c.close;
  return `<rect x="${x}" y="${y}" width="${w}" height="10" rx="5" fill="${c.track}"/><path d="M${at(0)} ${y-4}V${y+14}" stroke="${c.ink}" stroke-width="2"/><rect x="${at(q.lo)}" y="${y}" width="${Math.max(4,at(q.hi)-at(q.lo)).toFixed(1)}" height="10" rx="3" fill="${fill}"/>`;
}
export {marker};
