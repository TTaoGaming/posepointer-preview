// Source adapter: side (collateral) ligaments and palm (volar) plates DRAWN by us, fitted to the scanned bones.
// No open scan under this licence was found, so these are illustrations. Attachment offsets follow the published
// cadaver footprints quoted in the parts note (AAHS abstracts 2012/20 and 2018/EP211); shapes are ours.
import {FINGERS} from './model.mjs';
import {add,sub,dot,unit,cross,CHAIN,band} from './shapes.mjs';

// the joints that get ligaments
const JOINTS=f=>f?[['knuckle','MCP',1],['middle joint','PIP',2],['end joint','DIP',3]]:[['knuckle','MCP',2],['end joint','IP',3]];

export function drawnLigaments(scans){
  const layer={key:'ligaments',label:'Ligaments',colour:0xa983e0,on:true};
  const note='Drawn by us to fit the bones. Not from a scan and not checked by a hand therapist.';
  const structures=[];
  FINGERS.forEach((name,f)=>{
    const who=f?`${name} finger`:name;
    for(const [joint,code] of JOINTS(f)){
      structures.push(
        {key:`${who}, ${joint} side ligaments`,plain:`${who}, ${joint} side ligaments`,standard:`Collateral ligaments, ${code} joint`,layer:'ligaments',fingers:[f],line:'Two cords, one each side, that stop the joint bending sideways.',note,source:'Illustration by PosePointer.'},
        {key:`${who}, ${joint} palm plate`,plain:`${who}, ${joint} palm plate`,standard:`Volar plate, ${code} joint`,layer:'ligaments',fingers:[f],line:'A tough pad on the palm side that stops the joint bending backwards.',note,source:'Illustration by PosePointer.'});
    }
  });
  return {
    layers:[layer],structures,
    pieces(side){
      const {rest,parts}=scans.rig(side),out=[],bones=parts.filter(p=>p.system==='skeletal');
      const thumbFlexor=parts.find(p=>/flexor pollicis longus/i.test(p.name));
      const points=p=>Array.from({length:p.positions.length/3},(_,i)=>[...p.positions.subarray(3*i,3*i+3)]);
      const all=bones.flatMap(points);
      FINGERS.forEach((name,f)=>{
        const chain=CHAIN[f],who=f?`${name} finger`:name;
        for(const [joint,,at] of JOINTS(f)){
          // at = place of this joint in the chain
          const i=f?at:at-1,J=rest[chain[i]],A=rest[chain[i-1]],B=rest[chain[i+1]],along=unit(sub(B,A));
          let palm=[0,0,1];
          if(!f){const near=points(thumbFlexor).filter(v=>Math.hypot(...sub(v,J))<.015);palm=sub(near.reduce((s,v)=>add(s,v,1/near.length),[0,0,0]),J)}
          palm=unit(add(palm,along,-dot(palm,along)));
          const across=cross(along,palm);
          // how big the two bone ends are at this joint
          const size=(from,to)=>{
            const near=all.map(v=>sub(v,J)).filter(d=>{const a=dot(d,along);return a>=from&&a<=to&&Math.hypot(...add(d,along,-a))<.011});
            const max=axis=>Math.max(.003,...near.map(d=>dot(d,axis)));
            return {wide:(max(across)+max(add([0,0,0],across,-1)))/2,volar:max(palm),dorsal:max(add([0,0,0],palm,-1))};
          };
          const head=size(-.006,0),base=size(0,.006),mid=Math.max(head.wide,base.wide);
          const point=(a,p,x)=>add(add(add(J,along,a),palm,p),across,x);
          for(const s of [-1,1]){
            const path=[point(-.0045,-head.dorsal+.0026,s*head.wide*.92),point(-.001,-.0002,s*(mid+.0004)),point(.0028,base.volar-.00375,s*base.wide*.92)];
            out.push({key:`${who}, ${joint} side ligaments`,fingers:[f],...band(path,palm,[.0014,.0018,.0016],.0006)});
          }
          const w=mid*.6,plate=[point(-.005,head.volar*.95,0),point(-.0012,head.volar+.0006,0),point(.0026,base.volar+.0002,0)];
          out.push({key:`${who}, ${joint} palm plate`,fingers:[f],...band(plate,across,[w*.7,w,w*.8],.0006)});
        }
      });
      return out;
    },
  };
}
