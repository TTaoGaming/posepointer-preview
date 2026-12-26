// Bends the model by measured joint angles. Pure. The palm stays where it is and each finger keeps its own spread.
// The angles mean exactly what rom.mjs says they mean: rom(posed(angles)) gives the same angles back (pose.test.mjs).
export {posed,asWorld,restAngles} from '../../hand-model.js';
import {buildRig,solve,SEGMENT_INDEX} from '../rig.mjs';

export const matrices=(rest,points)=>solve(rest,{hand:points}).mats;
export const SEGMENTS=Object.keys(SEGMENT_INDEX).length;

/** Which one or two bones each point follows, for meshes the rig does not know (drawn parts, skin, rounded copies). */
export function bindings(rightParts,pieces,side){
  const bones=rightParts.filter(p=>p.system==='skeletal'),sheets=[...new Set(pieces.filter(p=>p.segment===undefined).map(p=>p.positions))];
  const flip=P=>{if(side==='right')return P;const Q=P.slice();for(let i=0;i<Q.length;i+=3)Q[i]=-Q[i];return Q};
  const rig=buildRig([...bones,...sheets.map(P=>({id:'',name:'',system:'soft',positions:flip(P),indices:new Uint32Array(0)}))],'right');
  return new Map(sheets.map((P,i)=>[P,rig.parts[bones.length+i].bind]));
}
