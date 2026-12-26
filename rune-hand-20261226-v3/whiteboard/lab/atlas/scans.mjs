// Source adapter: the BodyParts3D meshes (CC BY 4.0), in their rest pose.
import {decodeAsset,buildRig,SEGMENT_INDEX} from '../rig.mjs';
import {round,weld,normalsOf} from './smooth.mjs';

const FILES=new URL('../../vendor/anatomy/',import.meta.url);
const COLOUR={bones:0xf0e2c6,muscles:0xc4524a,tendons:0xd2a23f,arteries:0xd8263c,veins:0x3f6fd0};
export const EXTENSOR=0x4f9b97; // the tendons on the back and thumb side, in the teaching colours
const LAYERS=[['bones','Bones',true],['muscles','Muscles',true],['tendons','Tendons',true],['arteries','Arteries',true],['veins','Veins',true]]
  .map(([key,label,on])=>({key,label,on,colour:COLOUR[key]}));

// Which finger each point of a shared mesh serves: start from the points on the finger bones and spread along the mesh,
// so a tendon in the palm belongs to the finger it runs to, not to the nearest bone. (From the OT tools anatomy page.)
function fingerOfPoints(p){
  const P=p.positions,n=P.length/3,same=new Map(),id=new Int32Array(n);
  for(let i=0;i<n;i++){const k=P[3*i]+','+P[3*i+1]+','+P[3*i+2];if(!same.has(k))same.set(k,i);id[i]=same.get(k)}
  const finger=new Int8Array(n).fill(-1),far=new Float32Array(n).fill(Infinity);
  for(const [seg,k] of Object.entries(SEGMENT_INDEX))if(/^[pmd]p\d/.test(seg))
    for(let i=0;i<n;i++)if(p.bind.s[2*i]===k){finger[id[i]]=+seg[2]-1;far[id[i]]=0}
  for(let moved=true;moved;){
    moved=false;
    for(let i=0;i<p.indices.length;i++){
      const a=id[p.indices[i]],b=id[p.indices[i%3===2?i-2:i+1]],d=Math.hypot(P[3*a]-P[3*b],P[3*a+1]-P[3*b+1],P[3*a+2]-P[3*b+2]);
      for(const [u,v] of [[a,b],[b,a]])if(far[u]+d<far[v]-1e-7){far[v]=far[u]+d;finger[v]=finger[u];moved=true}
    }
  }
  return Array.from(id,i=>finger[i]);
}

// The scanned vein on the back of the hand runs through the finger tendons; in a hand it lies over them. We raise it by
// just enough to clear them: [degrees around the vein's loop, millimetres]. softparts.test.mjs checks that it clears.
export const VEIN_LIFT=[[48,2.9],[60,2.8],[72,1.7],[84,1],[116,.4],[130,2.4],[140,3],[156,3.8],[190,3.8],[205,3.6],[216,4.6],[224,5.6],[232,6],[244,5.8],[252,4.4],[260,3.2],[272,0]];
export function raise(positions,table=VEIN_LIFT){
  const out=positions.slice();
  for(let i=0;i<out.length;i+=3){
    const a=(Math.atan2(out[i]+.26,out[i+1]-.845)*180/Math.PI+360)%360,k=table.findIndex(([d])=>d>=a);
    const [d1,m1]=table[k<0?table.length-1:k],[d0,m0]=table[k<0?table.length-1:Math.max(0,k-1)];
    out[i+2]-=(d1>d0?m0+(m1-m0)*(a-d0)/(d1-d0):m1)/1000;
  }
  return out;
}

export async function loadScans(){
  const get=async(name,as)=>{const r=await fetch(new URL(name,as==='list'?import.meta.url:FILES));if(!r.ok)throw new Error(name);return as==='bin'?r.arrayBuffer():r.json()};
  const load=async n=>decodeAsset(await get(n+'.json'),await get(n+'.bin','bin'));
  const finer=async()=>decodeAsset(await get('fine.json','list'),await(await fetch(new URL('fine.bin',import.meta.url))).arrayBuffer());
  const [names,arm,vessels,fine]=await Promise.all([get('names.json','list'),load('upper-limb'),load('vessels'),finer()]);
  const better=new Map(fine.map(p=>[p.id,p]));
  const parts=[...arm,...vessels.map(p=>p.id==='FJ2280'?{...p,positions:raise(p.positions)}:p)],info=new Map(names.map(n=>[n.id,n])),structures=new Map(),built={};
  for(const n of names){
    const s=structures.get(n.plain);
    if(s){s.ids.push(n.id);continue}
    structures.set(n.plain,{key:n.plain,plain:n.plain,standard:n.standard,layer:n.layer,fingers:Array.isArray(n.fingers)?n.fingers:[],line:n.line,note:n.note,ids:[n.id]});
  }
  for(const s of structures.values())s.source=`BodyParts3D ${s.ids.join(', ')}, modified. Licensed CC BY 4.0.`;
  const rig=(side,full)=>built[side+(full?'+':'')]??=buildRig(full?parts.map(p=>better.get(p.id)??p):parts,side);
  return {
    layers:LAYERS,structures:[...structures.values()],rig,
    // detail: 'smooth' uses the official muscle meshes and rounds the rest; 'light' keeps the small meshes as they are
    pieces(side,detail='smooth'){
      const out=[];
      for(const p of rig(side,detail==='smooth').parts){
        const n=info.get(p.id);if(!n)continue;
        const colour=n.layer==='tendons'&&/^(Ext|Abd)/.test(n.standard)?EXTENSOR:COLOUR[n.layer];
        let mesh;
        const split=detail==='smooth'&&!better.has(p.id); // the official meshes need no rounding, only shared normals
        if(split)mesh=round(p.positions,p.indices);
        else{const w=weld(p.positions,p.indices);mesh={...w,normals:normalsOf(w.positions,w.indices)}}
        const each=split?12:3; // indices made from one scan triangle
        const piece=(fingers,keep)=>{
          const index=[];
          for(let i=0;i<p.indices.length;i+=3)if(keep(p.indices[i]))for(let k=0;k<each;k++)index.push(mesh.indices[i/3*each+k]);
          if(index.length)out.push({key:n.plain,fingers,positions:mesh.positions,normals:mesh.normals,indices:new Uint32Array(index),colour,segment:p.seg});
        };
        if(n.fingers==='split'){const f=fingerOfPoints(p);for(let k=-1;k<5;k++)piece(k<0?[]:[k],a=>f[a]===k)}
        else piece(n.fingers||[],()=>true);
      }
      return out;
    },
  };
}
