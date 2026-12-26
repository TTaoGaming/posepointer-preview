// Small geometry helpers shared by the parts we draw ourselves. Pure.
export const add=(a,b,k=1)=>[a[0]+b[0]*k,a[1]+b[1]*k,a[2]+b[2]*k],sub=(a,b)=>add(a,b,-1),dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
export const unit=a=>add([0,0,0],a,1/(Math.hypot(...a)||1)),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
// landmark chain per finger (MediaPipe numbering, as the rig uses)
export const CHAIN=[[1,2,3,4],[0,5,6,7,8],[0,9,10,11,12],[0,13,14,15,16],[0,17,18,19,20]];

// a flat-topped tube along a path: the cross-section is `wide` across and `thick` deep
export function band(path,across,wide,thick){
  const N=18,pos=[],idx=[];
  path.forEach((c,i)=>{
    const t=unit(sub(path[Math.min(i+1,path.length-1)],path[Math.max(i-1,0)])),u=unit(add(across,t,-dot(across,t))),v=cross(t,u);
    for(let k=0;k<N;k++){const a=2*Math.PI*k/N;pos.push(...add(add(c,u,Math.cos(a)*wide[i]),v,Math.sin(a)*thick))}
  });
  for(let i=0;i<path.length-1;i++)for(let k=0;k<N;k++){const a=i*N+k,b=i*N+(k+1)%N;idx.push(a,b,a+N,b,b+N,a+N)}
  return {positions:new Float32Array(pos),indices:new Uint16Array(idx)};
}

