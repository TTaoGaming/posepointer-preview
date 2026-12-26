// Source adapter: finger pulleys and hand nerves DRAWN by us around the scanned parts. Illustrations, not scans.
// Pulleys: average lengths and order from 192 dissected fingers (De Las Heras 2024, J Anat, doi 10.1111/joa.14031). The
//   thumb's four names and order follow Hand 2024, doi 10.1177/15589447241302356; its sizes are ours.
// Nerves: branches and "in front of the arteries" from Gray's Anatomy, 20th ed. 1918, p. 938 (public domain). In the
//   fingers they follow the scanned arteries; the way through the palm is ours.
import {FINGERS} from './model.mjs';
import {add,sub,dot,unit,cross,CHAIN,band} from './shapes.mjs';

const MM=.001,NOTE='Drawn by us to fit the scan. Not from a scan and not checked by a hand therapist.';
const OURS='Illustration by PosePointer. ';
const PULLEY_SOURCE=OURS+'Average length from 192 dissected fingers, De Las Heras 2024, doi.org/10.1111/joa.14031.';
const THUMB_SOURCE=OURS+'Names and order: doi.org/10.1177/15589447241302356. Sizes are ours.';
const NERVE_SOURCE=OURS+"Branches: Gray's Anatomy, 1918, p. 938. Finger part follows the scanned arteries.";
// mm for index, middle, ring, little, and in how many of the 192 fingers it was found.
// Ring A5 uses the average of all fingers, because the paper's own figure (31.19) is a misprint.
const LENGTH={A1:[9.68,9.49,8.4,7.26],A2:[15.7,19.07,17.54,11.45],C1:[7.75,8.28,7.47,7.8],A3:[3.26,3.34,3.13,3.12],C2:[3.32,4.7,4.53,4.32],A4:[7.34,8.46,8.52,7.33],C3:[4.63,6.14,5.19,4.39],A5:[2.59,2.65,2.75,2.52]};
const FOUND={A1:192,A2:192,C1:145,A3:173,C2:26,A4:192,C3:76,A5:99},GAP=[2.93,2.65,2.42,3.07];
const THUMB=['A1','Av','Oblique','A2'];
const SAY={A1:'at the knuckle. A finger that catches or clicks often catches here',A2:'on the first bone, one of the two strongest',A3:'at the middle joint',A4:'on the middle bone, one of the two strongest',A5:'at the end joint'};

const name=f=>f?`${FINGERS[f]} finger`:FINGERS[f];
/** Where each pulley starts and ends along the finger in mm, 0 at the knuckle. first, second = bone lengths in mm. */
export function pulleySpans(f,first,second){
  const i=f-1,L=k=>LENGTH[k][i],out={};
  const put=(k,from)=>out[k]=[from,from+L(k)];
  put('A1',-L('A1')*.6);put('A3',first-L('A3')/2);
  // the long ones shrink together when this bone is shorter than the average one
  const room=out.A3[0]-out.A1[1],need=GAP[i]+L('A2')+L('C1')+1,k=Math.min(1,room/need);
  out.A2=[out.A1[1]+GAP[i]*k,out.A1[1]+(GAP[i]+L('A2'))*k];out.C1=[out.A2[1],out.A2[1]+L('C1')*k];
  put('A5',first+second-L('A5')/2);
  const from=out.A3[1],left=out.A5[0]-from,fit=Math.min(1,(left-1.5)/(L('C2')+L('A4')+L('C3'))),spare=left-fit*(L('C2')+L('A4')+L('C3'));
  out.C2=[from+spare/3,from+spare/3+L('C2')*fit];out.A4=[out.C2[1]+spare/3,out.C2[1]+spare/3+L('A4')*fit];out.C3=[out.A4[1],out.A4[1]+L('C3')*fit];
  return out;
}

// a smooth line through the given points
function smooth(points,each=6){
  const out=[],at=i=>points[Math.max(0,Math.min(points.length-1,i))];
  for(let i=0;i<points.length-1;i++)for(let k=0;k<each;k++){
    const t=k/each,[a,b,c,d]=[at(i-1),at(i),at(i+1),at(i+2)];
    out.push(b.map((_,j)=>.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t*t+(3*b[j]-a[j]-3*c[j]+d[j])*t*t*t)));
  }
  return [...out,at(points.length-1)];
}
// even out kinks but keep both ends, so nerves still meet where they branch
const ease=(line,times=3)=>{for(;times--;)line=line.map((p,i)=>i&&i<line.length-1?add(add(add([0,0,0],line[i-1],.25),p,.5),line[i+1],.25):p);return line};
const mean=list=>list.reduce((s,p)=>add(s,p,1/list.length),[0,0,0]);
const pointsOf=p=>Array.from({length:p.positions.length/3},(_,i)=>[...p.positions.subarray(3*i,3*i+3)]);
// points all over a mesh, not only its corners: the light scans have few corners
const surface=p=>{
  const P=pointsOf(p),out=[...P];
  for(let i=0;i<p.indices.length;i+=3){
    const [a,b,c]=[0,1,2].map(k=>P[p.indices[i+k]]),n=Math.min(12,Math.ceil(Math.max(Math.hypot(...sub(a,b)),Math.hypot(...sub(b,c)),Math.hypot(...sub(c,a)))/MM));
    for(let u=0;u<=n;u++)for(let v=0;v<=n-u;v++)out.push(add(add(a,sub(b,a),u/n),sub(c,a),v/n));
  }
  return out;
};
const join=list=>{
  const positions=[],indices=[];
  for(const m of list){const n=positions.length/3;for(const v of m.positions)positions.push(v);for(const i of m.indices)indices.push(i+n)}
  return {positions:new Float32Array(positions),indices:new Uint32Array(indices)};
};

// One finger as a line you can walk along: where you are, which way it runs, and which way the palm side faces.
function walk(f,rest,front){
  const joints=CHAIN[f].map(i=>rest[i]),zero=1,dist=[0];
  for(let i=1;i<joints.length;i++)dist.push(dist[i-1]+Math.hypot(...sub(joints[i],joints[i-1])));
  const start=dist[zero],line=s=>{
    const d=s+start;let i=1;while(i<joints.length-1&&d>dist[i])i++;
    return add(joints[i-1],sub(joints[i],joints[i-1]),(d-dist[i-1])/(dist[i]-dist[i-1]));
  };
  const frame=s=>{
    const along=unit(sub(line(s+4*MM),line(s-4*MM))),palm=unit(add(front,along,-dot(front,along)));
    return {at:line(s),along,palm,across:cross(along,palm)};
  };
  // the place along the finger nearest to a point
  const parts=joints.slice(1).map((b,i)=>{const d=sub(b,joints[i]);return {a:joints[i],d,dd:dot(d,d),from:dist[i],long:dist[i+1]-dist[i]}});
  const place=([x,y,z])=>{
    // asked for tens of thousands of points, so it makes no lists
    let best=0,near=1e9;
    for(const {a,d,dd,from,long} of parts){
      const t=Math.max(0,Math.min(1,((x-a[0])*d[0]+(y-a[1])*d[1]+(z-a[2])*d[2])/dd)),far=Math.hypot(x-(a[0]+d[0]*t),y-(a[1]+d[1]*t),z-(a[2]+d[2]*t));
      if(far<near){near=far;best=from+t*long-start}
    }
    return {s:best,far:near};
  };
  return {joints,frame,place,bones:dist.slice(1).map((d,i)=>d-dist[i]),end:dist.at(-1)-start};
}

// How wide and how deep the bending tendons are at each millimetre, so a pulley can hug them.
function tendonShape(way,points){
  // a point further out than this on any axis cannot be within reach of the finger's line; most are, and placing one is slow
  const low=[0,1,2].map(a=>Math.min(...way.joints.map(j=>j[a]))-11*MM),high=[0,1,2].map(a=>Math.max(...way.joints.map(j=>j[a]))+11*MM);
  const near=points.filter(p=>p.every((v,a)=>v>=low[a]&&v<=high[a])).map(p=>({p,...way.place(p)})).filter(q=>q.far<11*MM&&q.s>-17*MM),rows=[];
  for(let mm=-14;mm<=way.end/MM;mm++){
    const s=mm*MM,{at,palm,across}=way.frame(s),here=near.filter(q=>Math.abs(q.s-s)<2.2*MM).map(q=>sub(q.p,at));
    if(here.length<6){rows.push(rows.at(-1));continue}
    const x=here.map(d=>dot(d,across)),y=here.map(d=>dot(d,palm));
    rows.push([Math.min(...x),Math.max(...x),Math.min(...y),Math.max(...y)]);
  }
  const first=rows.find(Boolean);for(let i=0;i<rows.length;i++)rows[i]??=first;
  return s=>{
    const i=Math.max(3,Math.min(rows.length-4,Math.round(s/MM)+14)),take=rows.slice(i-3,i+4);
    return [0,1,2,3].map(k=>take.reduce((n,r)=>n+r[k],0)/take.length);
  };
}

// a strap over the tendons, fixed to the bone on both sides; lean slides its far side along the finger
function strap(way,shape,from,to,lean=0){
  const N=16,ways=Math.max(2,Math.ceil((to-from)/MM)),pos=[],idx=[];
  for(const out of [.6*MM,1*MM])for(let i=0;i<=ways;i++)for(let k=0;k<=N;k++){
    const a=Math.PI*k/N,s=from+(to-from)*i/ways+lean*(k/N-.5),{at,palm,across}=way.frame(s),[l,r,deep,top]=shape(s);
    const side=(r-l)/2+out,high=top-deep+out;
    pos.push(...add(add(at,across,(l+r)/2-Math.sign(Math.cos(a))*Math.abs(Math.cos(a))**.6*side),palm,deep+Math.sin(a)**.6*high));
  }
  const row=N+1,layer=(ways+1)*row,quad=(a,b,c,d)=>idx.push(a,b,c,b,d,c);
  for(let i=0;i<ways;i++)for(let k=0;k<N;k++){const a=i*row+k;quad(a+1,a,a+row+1,a+row);quad(layer+a,layer+a+1,layer+a+row,layer+a+row+1)}
  for(let k=0;k<N;k++){quad(k,k+1,layer+k,layer+k+1);const e=ways*row+k;quad(e+1,e,layer+e+1,layer+e)}
  for(let i=0;i<ways;i++)for(const k of [0,N]){const a=i*row+k;k?quad(a,a+row,layer+a,layer+a+row):quad(a+row,a,layer+a+row,layer+a)}
  return {positions:new Float32Array(pos),indices:new Uint32Array(idx)};
}

const PAIR=[ // nerve, the scanned arteries it runs beside, and the nerve it comes from
  ['Thumb nerve, outer side','Proper palmar digital nerve of thumb, outer side',[0],null,'median'],
  ['Thumb nerve, index finger side','Proper palmar digital nerve of thumb, index side',[0],null,'median'],
  ['Index finger nerve, thumb side','Proper palmar digital nerve of index finger, thumb side',[1],['FJ2342','FJ2363'],'median'],
  ['Index finger nerve, middle finger side','Proper palmar digital nerve of index finger, middle finger side',[1],['FJ2364'],'first'],
  ['Middle finger nerve, index finger side','Proper palmar digital nerve of middle finger, index finger side',[2],['FJ2365'],'first'],
  ['Middle finger nerve, ring finger side','Proper palmar digital nerve of middle finger, ring finger side',[2],['FJ2367'],'second'],
  ['Ring finger nerve, middle finger side','Proper palmar digital nerve of ring finger, middle finger side',[3],['FJ2366'],'second'],
  ['Ring finger nerve, little finger side','Proper palmar digital nerve of ring finger, little finger side',[3],['FJ2369'],'third'],
  ['Little finger nerve, ring finger side','Proper palmar digital nerve of little finger, ring finger side',[4],['FJ2368'],'third'],
  ['Little finger nerve, outer side','Proper palmar digital nerve of little finger, outer side',[4],['FJ2370'],'ulnar'],
];
const COMMON=[
  ['first','Palm nerve to index and middle fingers','Common palmar digital nerve, from the median nerve',[1,2],'FJ2343','median'],
  ['second','Palm nerve to middle and ring fingers','Common palmar digital nerve, from the median nerve',[2,3],'FJ2344','median'],
  ['third','Palm nerve to ring and little fingers','Common palmar digital nerve, from the ulnar nerve',[3,4],'FJ2345','ulnar'],
];
const TRUNK=[
  ['Median nerve','Median nerve',[0,1,2,3],'Runs through the tunnel at the wrist. Feeling for the thumb, index, middle and half of the ring finger. Pressure here is carpal tunnel syndrome.'],
  ['Ulnar nerve','Ulnar nerve, surface branch',[3,4],'Enters on the little finger side. Feeling for the little finger and half of the ring finger. Its deep branch to the small hand muscles is not drawn.'],
  ['Thumb muscle nerve','Recurrent branch of the median nerve',[0],'Works the muscles at the base of the thumb.'],
];

function nerves(rig,ways){
  const {rest,parts}=rig,part=id=>pointsOf(parts.find(p=>p.id===id)),front=[0,0,1],out=[];
  const thumbwards=Math.sign(rest[5][0]-rest[17][0]);
  const draw=(key,fingers,line,r0,r1=r0)=>{const path=smooth(ease(line));out.push({key,fingers,...band(path,front,path.map((_,i)=>r0+(r1-r0)*i/(path.length-1)),(r0+r1)/2)})};
  const slab=(points,y,h=3*MM)=>points.filter(p=>Math.abs(p[1]-y)<h);
  // the surface tendons at a height in the palm: the median nerve lies on their thumb half
  const outer=part('FJ1475'),onTendons=(y,share)=>{const s=slab(outer,y),x=s.map(p=>p[0]*thumbwards).sort((a,b)=>a-b),at=x[Math.floor((x.length-1)*share)];return [at*thumbwards,y,Math.max(...s.filter(p=>Math.abs(p[0]*thumbwards-at)<3*MM).map(p=>p[2]))+1.4*MM]};
  const wrist=rest[0][1],palm=wrist-rest[9][1],split=onTendons(wrist-.38*palm,.62);
  draw('Median nerve',[0,1,2,3],[onTendons(wrist+22*MM,.6),onTendons(wrist+8*MM,.62),onTendons(wrist-.15*palm,.62),split],1.7*MM,1.5*MM);
  const artery=part('FJ2310'),beside=y=>add(mean(slab(artery,y,4*MM)),[-thumbwards*2.6*MM,0,0]);
  const low=Math.min(...artery.map(p=>p[1])),little=part('FJ2370'),top=Math.max(...little.map(p=>p[1]));
  const ulnar=add(mean(slab(little,top,4*MM)),[thumbwards*1.5*MM,4*MM,1.5*MM]);
  draw('Ulnar nerve',[3,4],[beside(wrist+22*MM),beside(wrist+10*MM),beside(low+4*MM),ulnar],1.4*MM,1.2*MM);
  const muscle=mean(pointsOf(parts.find(p=>/abductor pollicis brevis/i.test(p.name))));
  draw('Thumb muscle nerve',[0],[split,add(split,[thumbwards*4*MM,-3*MM,1*MM]),add(add(split,sub(muscle,split),.55),[0,-1*MM,2*MM]),muscle],.7*MM,.5*MM);
  const from={median:split,ulnar},ends={};
  for(const [id,key,,fingers,scan,parent] of COMMON){
    const p=part(scan),y=p.map(v=>v[1]),hi=Math.max(...y),lo=Math.min(...y),step=(hi-lo)/4,line=[from[parent]];
    for(let k=1;k<=3;k++)line.push(add(mean(slab(p,hi-step*(k+.5),step*.6)),[thumbwards*1.4*MM,0,1*MM]));
    ends[id]=line.at(-1);draw(key,fingers,line,1.1*MM,.9*MM);
  }
  for(const [key,,[f],scan,parent] of PAIR){
    const way=ways[f],line=[from[parent]??ends[parent]],stop=way.end-9*MM;
    if(scan){
      const p=scan.flatMap(part).map(v=>({p:v,...way.place(v)}));
      for(let s=(f===1&&parent==='median'?-2:6)*MM;s<stop;s+=5*MM){const here=p.filter(q=>Math.abs(q.s-s)<5*MM);if(here.length>2)line.push(add(mean(here.map(q=>q.p)),way.frame(s).palm,1.3*MM))}
    }else{
      // the scanned thumb arteries do not run along both sides, so the thumb's two nerves sit beside its bending tendon
      const side=(key.includes('outer')?1:-1)*Math.sign(dot(way.frame(0).across,[thumbwards,0,0]));
      for(let s=-6*MM;s<stop;s+=6*MM){const {at,palm,across}=way.frame(s),[l,r,deep,high]=way.shape(s);line.push(add(add(at,across,side>0?r+2.6*MM:l-2.6*MM),palm,(deep+high)/2+1.5*MM))}
    }
    draw(key,[f],line,.8*MM,.5*MM);
  }
  return out;
}

export function drawnSoftParts(scans){
  const layers=[['pulleys','Pulleys',0xb8c4d6],['nerves','Nerves',0xf0d23c]].map(([key,label,colour])=>({key,label,colour,on:key==='nerves'}));
  const structures=[],part=(key,standard,layer,fingers,line,source)=>structures.push({key,plain:key,standard,layer,fingers,line,note:NOTE,source});
  FINGERS.forEach((_,f)=>{
    for(const k of f?Object.keys(LENGTH):THUMB){
      const ring=k[0]!=='C';
      part(`${name(f)}, pulley ${k}`,f?`${ring?'Annular':'Cruciform'} pulley ${k}`:k==='Oblique'?'Oblique pulley of the thumb':k==='Av'?'Variable annular pulley of the thumb':`Annular pulley ${k} of the thumb`,'pulleys',[f],
        f?`${ring?`A band that holds the bending tendons against the bone, ${SAY[k]}.`:'A thin crossed band that folds as the finger bends.'} Found in ${FOUND[k]} of 192 fingers studied.`:'A band that holds the long thumb tendon against the bone.',f?PULLEY_SOURCE:THUMB_SOURCE);
    }
  });
  for(const [key,standard,fingers,line] of TRUNK)part(key,standard,'nerves',fingers,line,OURS+"Branches: Gray's Anatomy, 1918, p. 938. The exact path is ours.");
  for(const [,key,standard,fingers] of COMMON)part(key,standard,'nerves',fingers,'Splits in two where the fingers part.',NERVE_SOURCE);
  for(const [key,standard,fingers,scan] of PAIR)part(key,standard,'nerves',fingers,'Feeling for this side of the '+(fingers[0]?'finger':'thumb')+'. It lies in front of the artery.',scan?NERVE_SOURCE:OURS+"Branches: Gray's Anatomy, 1918, p. 938. The exact path is ours.");
  return {
    layers,structures,
    pieces(side){
      const rig=scans.rig(side),{rest,parts}=rig,tendons=['FJ1475','FJ1497'].flatMap(id=>surface(parts.find(p=>p.id===id))),long=surface(parts.find(p=>p.id==='FJ1498'));
      const ways=FINGERS.map((_,f)=>{
        const J=rest[2],near=long.filter(v=>Math.hypot(...sub(v,J))<15*MM),way=walk(f,rest,f?[0,0,1]:unit(sub(mean(near),J)));
        return {...way,shape:tendonShape(way,f?tendons:long)};
      });
      // the thumb's slanted band runs from the finger side up to the outer side, on either hand
      const outer=Math.sign(dot(ways[0].frame(0).across,[rest[5][0]-rest[17][0],0,0])),out=[];
      ways.forEach((way,f)=>{
        const b=way.bones.map(v=>v/MM),spans=f?pulleySpans(f,b[1],b[2]):{A1:[-5,2],Av:[4,8],Oblique:[10,17],A2:[b[1]-4,b[1]+4]};
        for(const [k,[from,to]] of Object.entries(spans)){
          const s=from*MM,e=to*MM,thin=1.1*MM,middle=(s+e)/2,lean=e-s-thin;
          const mesh=k[0]==='C'?join([1,-1].map(d=>strap(way,way.shape,middle-thin/2,middle+thin/2,d*lean))):k==='Oblique'?strap(way,way.shape,middle-2*MM,middle+2*MM,lean*.6*outer):strap(way,way.shape,s,e);
          out.push({key:`${name(f)}, pulley ${k}`,fingers:[f],...mesh});
        }
      });
      return [...out,...nerves(rig,ways)];
    },
  };
}
