// Two dates for one person, from today's readings and a profile file saved earlier. Nothing is stored; no angle maths beyond
// what the sheet already does. A change is called clear by the same rule as left against right: ranges apart, 25 degrees or more.
import {chart,apart,shown} from './glance.mjs';
export const day=t=>t?new Date(t).toLocaleDateString(undefined,{year:'numeric',month:'short',day:'numeric'}):'no date';
export const SAYS='Straightening: minus is short of straight, plus is past it. Bend: flexion. * clearly changed: the two ranges do not meet and lie 25° or more apart. ? can’t read this joint from here. Only compare files of the same person.';
const NAME={mcp:'MCP',pip:'PIP',dip:'DIP'};
/** @returns [{side,finger,joint,straight:[then,now,clear],bend:[then,now,clear]}], straightening first */
export function visits(then,now){
  const out=[];
  for(const side of shown){
    const a=chart(then,side),b=chart(now,side);
    for(const [i,row] of b.entries()){
      if(row.joint==='total')continue;
      row.cells.forEach((c,k)=>{
        if(!c)return;
        const f=now.fingers[k],j=row.joint==='dip'&&f.finger==='thumb'?'ip':row.joint,p=a[i].cells[k],q=[then.fingers[k],f].map(x=>x[side]?.[j]);
        const clear=m=>apart(...q.map(v=>v?.[m]&&[v[m].low,v[m].high]),q.map(v=>v?.[m]?.past));
        const show=(cell,key)=>!cell||cell[key]===''||cell[key]===undefined?'–':cell[key];
        out.push({side,finger:f.name,joint:j==='ip'?'IP':NAME[j],straight:[show(p,'ext'),show(c,'ext'),clear('ext')],bend:[show(p,'flex'),show(c,'flex'),clear('flex')]});
      });
    }
  }
  return out;
}
export const change=([then,now,clear])=>`${then} → ${now}${clear?' *':''}`;
