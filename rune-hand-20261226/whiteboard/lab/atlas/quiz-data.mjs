// Which questions a quiz may ask and which four answers go with each. No DOM, no drawing.
// The sets and the checked names are data, one file per body region (quiz-hand.json).

export const ENOUGH=6; // fewer checked names than this and the set is not offered

/** Parts of a set that may be asked: a name that passed the outside check and that no other part shares. */
export function pool(structures,set,checked){
  const all=[...structures],uses={};for(const s of all)uses[s.standard]=(uses[s.standard]??0)+1;
  return all.filter(s=>set.layers.includes(s.layer)&&checked.has(s.standard)&&uses[s.standard]===1);
}
export const offered=(structures,sets,checked)=>sets.map(set=>({...set,size:pool(structures,set,checked).length})).filter(s=>s.size>=ENOUGH);

export function mix(list,random=Math.random){const a=[...list];for(let i=a.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}

const kind=s=>s.layer!=='bones'?s.layer:/phalanx/i.test(s.standard)?'finger':/metacarpal/i.test(s.standard)?'hand':/^(Radius|Ulna)$/.test(s.standard)?'forearm':'wrist';

/** The right answer and three believable ones: the same kind, among the nearest, and far enough apart on the
 *  picture that their lines end in visibly different places. In random order, one per fixed target. */
export function choices(target,parts,centreOf,random=Math.random){
  const others=parts.filter(s=>s.key!==target.key&&s.standard!==target.standard&&s.layer===target.layer);
  let same=others.filter(s=>kind(s)===kind(target));if(same.length<3)same=others;
  const at=new Map([target,...same].map(s=>[s.key,centreOf(s.key)]));
  const gap=(a,b,n=3)=>Math.hypot(...at.get(a.key).slice(0,n).map((v,i)=>v-at.get(b.key)[i]));
  const near=[...same].sort((a,b)=>gap(a,target)-gap(b,target));
  let got=[];
  for(const apart of [.012,.006,0]){
    const chosen=[target];
    // the nearest six that can be told apart, then three of them by chance
    for(const s of near){if(chosen.length<7&&chosen.every(c=>gap(c,s,2)>=apart))chosen.push(s)}
    got=mix(chosen.slice(1),random).slice(0,3);
    if(got.length===3)break;
  }
  return mix([target,...got],random);
}

/** direction: 'name' (the part is lit, pick its name), 'point' (the name is given, pick the part) or 'both'. */
export function questions(parts,direction,count=10,random=Math.random){
  return mix(parts,random).slice(0,count).map((s,i)=>({key:s.key,way:direction==='both'?(i%2?'point':'name'):direction}));
}
