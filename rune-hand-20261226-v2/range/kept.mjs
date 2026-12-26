// Range readings kept on this device, only when the person switches it on. The shared store does the keeping and holds the
// switch; this picks the fields it allows, so no picture, video or hand point can go in. Recorded hands are never kept.
import {keep,setting,choose,local} from '../whiteboard/lab/store/store.mjs';
const SWITCH='range.keepReadings',mine=keep('range');
export const on=()=>setting(SWITCH).catch(()=>false),turn=v=>choose(SWITCH,v),when=local;
const fields=fetch(new URL('../whiteboard/lab/store/store.json',import.meta.url)).then(r=>r.json()).then(j=>Object.keys(j.kinds.range.sessions.rows[0]));
/** One visit, a record for each hand. @returns how many were kept: 0 with the switch off */
export async function save(rows,version){
  const allowed=await fields;let n=0;
  for(const side of ['Left','Right']){
    const of=rows.filter(r=>r.side===side&&!r.sample);if(!of.length)continue;
    const started=of.map(r=>r.time).sort().at(-1);
    const session={started,side,app_version:String(version),rows:of.map(r=>Object.fromEntries(allowed.filter(k=>r[k]!==undefined).map(k=>[k,r[k]])))};
    if(await mine.save('sessions',session,`${started}/${side}`))n++;
  }
  return n;
}
/** Visits, newest first: {started, ids, rows}. */
export async function list(){
  const visits=new Map();
  for(const s of await mine.list('sessions')){const v=visits.get(s.started)??{started:s.started,ids:[],rows:[]};v.ids.push(s.id);v.rows.push(...s.rows);visits.set(s.started,v)}
  return [...visits.values()].sort((a,b)=>a.started<b.started?1:-1);
}
export const remove=async visit=>{for(const id of visit.ids)await mine.remove('sessions',id)};
