// Rounds off a coarse mesh: join points that sit on top of each other, then split every triangle into four along a
// curve that follows the surface normals (PN triangles). It adds no anatomical detail, only removes the facets.
// Child triangles stay in order: new triangle j comes from old triangle floor(j/4).
export function normalsOf(P,I){
  const N=new Float32Array(P.length);
  for(let i=0;i<I.length;i+=3){
    const a=3*I[i],b=3*I[i+1],c=3*I[i+2];
    const u=[P[b]-P[a],P[b+1]-P[a+1],P[b+2]-P[a+2]],v=[P[c]-P[a],P[c+1]-P[a+1],P[c+2]-P[a+2]];
    const n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];
    for(const k of [a,b,c])for(let x=0;x<3;x++)N[k+x]+=n[x];
  }
  for(let i=0;i<N.length;i+=3){const l=Math.hypot(N[i],N[i+1],N[i+2])||1;N[i]/=l;N[i+1]/=l;N[i+2]/=l}
  return N;
}
export function weld(P,I){
  const seen=new Map(),pos=[],id=[];
  for(let i=0;i<P.length;i+=3){
    const k=P[i]+','+P[i+1]+','+P[i+2];
    if(!seen.has(k)){seen.set(k,pos.length/3);pos.push(P[i],P[i+1],P[i+2])}
    id.push(seen.get(k));
  }
  return {positions:new Float32Array(pos),indices:Uint32Array.from(I,i=>id[i])};
}
export function round(P,I){
  const {positions,indices}=weld(P,I),N=normalsOf(positions,indices),pos=Array.from(positions),mids=new Map(),out=[];
  const mid=(a,b)=>{
    const key=a<b?a+'_'+b:b+'_'+a;
    if(!mids.has(key)){
      let wa=0,wb=0;
      for(let x=0;x<3;x++){const d=positions[3*b+x]-positions[3*a+x];wa+=d*N[3*a+x];wb-=d*N[3*b+x]}
      mids.set(key,pos.length/3);
      for(let x=0;x<3;x++)pos.push((positions[3*a+x]+positions[3*b+x])/2-(wa*N[3*a+x]+wb*N[3*b+x])/8);
    }
    return mids.get(key);
  };
  for(let i=0;i<indices.length;i+=3){
    const [a,b,c]=[indices[i],indices[i+1],indices[i+2]],ab=mid(a,b),bc=mid(b,c),ca=mid(c,a);
    out.push(a,ab,ca, ab,b,bc, ca,bc,c, ab,bc,ca);
  }
  const positions2=new Float32Array(pos),indices2=new Uint32Array(out);
  return {positions:positions2,indices:indices2,normals:normalsOf(positions2,indices2)};
}
