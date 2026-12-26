// View adapter: draws whatever the model's sources hold, with three.js. Turning, zoom and picking live here.
import * as T from '../../vendor/three-0.170.0.module.min.js';
import {posed,matrices,bindings,SEGMENTS} from './pose.mjs';

const PICKED=0x2ee66b,BUSY=40,REST=300,SECOND=2500,STEP=30; // ms
// soft unevenness, so a surface does not look like plastic; muscle gets streaks that run along the hand
const hash=(x,y,z)=>{const s=Math.sin(x*127.1+y*311.7+z*74.7)*43758.5453;return s-Math.floor(s)};
function noise(x,y,z){
  const i=Math.floor(x),j=Math.floor(y),k=Math.floor(z),f=[x-i,y-j,z-k].map(t=>t*t*(3-2*t));
  let v=0;for(let c=0;c<8;c++){const d=[c&1,c>>1&1,c>>2&1];v+=hash(i+d[0],j+d[1],k+d[2])*d.reduce((w,b,n)=>w*(b?f[n]:1-f[n]),1)}
  return v;
}
function mottle(geo,layer){
  const P=geo.attributes.position,C=new Float32Array(P.count*3),streak=layer==='muscles'||layer==='tendons';
  for(let i=0;i<P.count;i++){
    const x=P.getX(i),y=P.getY(i),z=P.getZ(i);
    const n=streak?noise(x*1400,y*90,z*1400):noise(x*420,y*420,z*420)*.6+noise(x*1500,y*1500,z*1500)*.4;
    const v=1+(n-.5)*(layer==='muscles'?.55:streak?.25:.2);C.fill(v,3*i,3*i+3);
  }
  geo.setAttribute('color',new T.BufferAttribute(C,3));
}
/** One side's hand, standing up with its palm to the viewer, ready to bend. */
export function buildHand(...of){const steps=handSteps(...of);for(;;){const s=steps.next();if(s.done)return s.value}}
/** The same in short steps, so that a page can answer the person in between. */
function* handSteps(model,rigOf,side,detail){
  const rest=rigOf(side).rest,V=i=>new T.Vector3(...rest[i]);
  // Stand the hand up: fingers to the top, palm to the viewer. The atlas faces +Z with the arm hanging down.
  const up=V(12).sub(V(0)).normalize(),palm=new T.Vector3(0,0,1).addScaledVector(up,-up.z).normalize();
  const turn=new T.Matrix4().makeBasis(new T.Vector3().crossVectors(up,palm),up,palm).transpose();
  let edge=V(0).applyMatrix4(turn).y-.02;const box=new T.Box3(),v=new T.Vector3(),group=new T.Group();
  for(let i=0;i<21;i++)box.expandByPoint(V(i).applyMatrix4(turn));
  box.min.y=edge;box.expandByScalar(.008);
  const mid=box.getCenter(new T.Vector3()),size=box.getSize(new T.Vector3());
  turn.premultiply(new T.Matrix4().makeTranslation(-mid.x,-mid.y,-mid.z));edge-=mid.y;
  yield;const pieces=[];for(const s of model.sources){pieces.push(...s.pieces(side,detail));yield}
  const binds=bindings(rigOf('right').parts,pieces,side);yield;
  let made=performance.now();
  // the graphics chip does the bending: every point follows one or two bones
  const bones=Array.from({length:SEGMENTS},()=>{const b=new T.Bone();b.matrixAutoUpdate=b.matrixWorldAutoUpdate=false;return b});
  const skeleton=new T.Skeleton(bones,bones.map(()=>new T.Matrix4()));
  for(const piece of pieces){
    const geo=new T.BufferGeometry();
    geo.setAttribute('position',new T.BufferAttribute(piece.positions.slice(),3).applyMatrix4(turn));
    if(piece.normals)geo.setAttribute('normal',new T.BufferAttribute(piece.normals.slice(),3).transformDirection(turn));
    geo.setIndex(new T.BufferAttribute(piece.indices,1));
    if(!piece.normals)geo.computeVertexNormals();
    const colour=piece.colour??model.layers.get(model.structures.get(piece.key).layer).colour;
    const layer=model.structures.get(piece.key).layer;mottle(geo,layer);
    // a thin glossy coat reads as moist tissue
    const n=piece.positions.length/3,which=new Uint8Array(4*n),share=new Float32Array(4*n),bind=binds.get(piece.positions);
    for(let i=0;i<n;i++)if(bind){which[4*i]=bind.s[2*i];which[4*i+1]=bind.s[2*i+1];share[4*i]=bind.w[2*i];share[4*i+1]=bind.w[2*i+1]}else{which[4*i]=piece.segment;share[4*i]=1}
    geo.setAttribute('skinIndex',new T.BufferAttribute(which,4));geo.setAttribute('skinWeight',new T.BufferAttribute(share,4));
    const mesh=new T.SkinnedMesh(geo,new T.MeshPhysicalMaterial({color:colour,vertexColors:true,roughness:layer==='bones'?.55:.42,clearcoat:layer==='skin'?.1:.35,clearcoatRoughness:.35,side:T.DoubleSide}));
    mesh.userData={piece,colour};mesh.frustumCulled=false;mesh.bind(skeleton,new T.Matrix4());group.add(mesh);
    if(performance.now()-made>STEP){yield;made=performance.now()}
  }
  // where each finger is, for framing it
  const fingers=[[1,4],[5,8],[9,12],[13,16],[17,20]].map(([a,b])=>{
    const box=new T.Box3();for(let i=a;i<=b;i++)box.expandByPoint(V(i).applyMatrix4(turn));
    return {at:box.getCenter(new T.Vector3()),size:box.getSize(new T.Vector3()).addScalar(.028)};
  });
  return {group,whole:{at:new T.Vector3(),size},fingers,edge,turn,back:turn.clone().invert(),bones,rest};
}

const name=side=>side==='left'?'Left':'Right';
/** Puts a built hand in the measured pose. angles as rom.mjs gives them, or null for the resting hand. */
export function bendHand(h,side,angles){
  const points=posed(h.rest,name(side),angles),m=matrices(h.rest,points);
  h.bones.forEach((b,i)=>{const o=12*i;b.matrixWorld.set(m[o],m[o+1],m[o+2],m[o+9],m[o+3],m[o+4],m[o+5],m[o+10],m[o+6],m[o+7],m[o+8],m[o+11],0,0,0,1).premultiply(h.turn).multiply(h.back)});
  h.points=points.map(p=>new T.Vector3(...p).applyMatrix4(h.turn));
  for(const mesh of h.group.children)mesh.boundingSphere=null; // tapping looks for the bent shape
}
export function createView(canvas,model,rigOf,looks,onPick){
  let detail='smooth',look=looks.start,pins=[],tags=null,both=false;
  const posed_={left:null,right:null},unseen={left:false,right:false}; // each hand keeps its own pose
  const tint=key=>{const c=looks.looks[look].layers[key];return c?parseInt(c.slice(1),16):null};
  const marks=canvas.parentElement.querySelector('#pins'),names=new Map(); // a name keeps its button while the picture moves
  const renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true,preserveDrawingBuffer:true});
  const scene=new T.Scene(),camera=new T.PerspectiveCamera(24,1,.02,5),cut=new T.Plane(new T.Vector3(0,1,0)),hands={};
  renderer.clippingPlanes=[cut];renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.15;
  camera.add(new T.HemisphereLight(0xfff6ee,0x4a3f4c,1.25));
  const rim=new T.DirectionalLight(0xdfe8ff,1.2);rim.position.set(1,.3,-.4);camera.add(rim);
  const sun=new T.DirectionalLight(0xfff1e2,2.1);sun.position.set(-.9,.9,.8);camera.add(sun);
  const view={yaw:0,pitch:0,zoom:1,x:0,y:0};
  let queued=0,later=0,took=0,drawn='',anim=null,shown=null,aimed={},targets=[],focus=[],choose=null,clearOf=null,still=false,missed=null;
  const layer=canvas.parentElement.appendChild(document.createElement('div'));layer.id='targets';
  const captions=canvas.parentElement.appendChild(document.createElement('div'));captions.id='which';
  // two hands side by side, left on the left; a quiz or a zoom is about one hand, so it gets the whole space
  const split=()=>both&&!model.state.quiz&&!focus.length;
  const inView=()=>split()?['left','right']:[model.state.side];
  // a picture that holds the page up is followed by as long a rest, so the pointer and the bar still answer on a slow device
  let cost=0;const old=new Set(['left','right']); // the hands whose picture is out of date
  const draw=(...sides)=>{for(const s of sides.length?sides:['left','right'])old.add(s);if(queued)return;queued=1;const go=()=>requestAnimationFrame(frame);cost>BUSY?setTimeout(go,Math.min(cost,REST)):go()};

  const build=side=>buildHand(model,rigOf,side,detail),bend=side=>bendHand(hands[side],side,posed_[side]);
  const aim=()=>{
    // zoom to the answers of the question being asked
    if(focus.length){
      // answers lie over the picture: an artery, vein or nerve needs the whole hand to tell which finger it goes to
      if(clearOf){
        if(clearOf.keys.some(k=>['arteries','veins','nerves'].includes(model.structures.get(k).layer)))return hands[model.state.side].whole;
        const box=new T.Box3();for(const k of clearOf.keys)seen(k,v=>box.expandByPoint(v));const size=box.getSize(new T.Vector3());
        return {at:box.getCenter(new T.Vector3()),size:new T.Vector3(Math.max(.05,size.x*1.5),Math.max(.07,size.y*1.25),size.z)};
      }
      const box=new T.Box3().setFromPoints(focus),size=box.getSize(new T.Vector3());
      return {at:box.getCenter(new T.Vector3()),size:new T.Vector3(Math.max(.05,size.x*1.9),Math.max(.07,size.y*1.9),size.z)};
    }
    const h=hands[model.state.side],f=model.state.finger;if(split())return h.whole;
    // a picked part keeps its finger in view when it belongs to one finger, and the whole hand otherwise
    const of=model.state.part?model.structures.get(model.state.part).fingers:null;
    if(of&&!tags)return of.length===1?{at:h.fingers[of[0]].at,size:h.fingers[of[0]].size.clone().multiplyScalar(1.5)}:h.whole;
    if(f===null)return h.whole;if(!tags)return h.fingers[f];
    // a finger that is being measured swings around its knuckle, so leave room for the whole swing
    const k=f?4*f+1:2,long=h.points[k].distanceTo(h.points[k+1])*2.6;
    return {at:h.points[k].clone().add(new T.Vector3(0,long*.2,0)),size:new T.Vector3(long*1.5,long*1.7,long)};
  };
  function frame(now){
    queued=0;
    const W=canvas.clientWidth,H=canvas.clientHeight;if(!shown||!W||!H)return;
    if(anim){const t=Math.min(1,(now-anim.t0)/anim.ms),e=1-(1-t)**3;for(const k in anim.to)view[k]=anim.from[k]+(anim.to[k]-anim.from[k])*e;if(t<1)draw();else anim=null}
    const two=split(),whole=W;
    const part=two?W/2:W,want=aim(),tan=Math.tan(camera.fov*Math.PI/360),wide=Math.max(want.size.x,want.size.z*.6);
    const keep=clearOf??{x:0,y:0},room=(all,side)=>Math.max(all*.3,all-2*side); // what the answers leave free
    const far=Math.max(want.size.y/2/tan*H/room(H,keep.y),wide/2/tan/(room(part,keep.x)/H))*1.08+want.size.z/2;
    aimed.at??=want.at.clone();aimed.far??=far;
    aimed.at.lerp(want.at,.25);aimed.far+=(far-aimed.far)*.25;
    if(aimed.at.distanceTo(want.at)>1e-4||Math.abs(aimed.far-far)>1e-3)draw();
    // names beside a finger get their own room on the left, so the hand stands clear of them
    const named=!two&&model.state.finger!==null&&!model.state.part&&(tags||pins.length)?Math.min(64,W*.16):0;
    camera.aspect=part/H;camera.zoom=view.zoom;camera.setViewOffset(part,H,-view.x-named,-view.y,part,H);
    camera.position.setFromSphericalCoords(aimed.far,Math.PI/2-view.pitch,view.yaw).add(aimed.at);camera.lookAt(aimed.at);
    camera.updateProjectionMatrix();requestAnimationFrame(t=>{cost=t-now});
    // each hand has its own half of the picture and turns about its own middle
    renderer.setScissorTest(two);
    // a slow device draws one hand at a time, so that two hands hold the page up no longer than one does
    const due=inView().filter(s=>!two||old.has(s)),now_=two&&cost>BUSY&&due.length>1?[due.find(s=>s!==drawn)]:due;
    inView().forEach((side,i,all)=>{
      if(!now_.includes(side))return;
      old.delete(side);drawn=side;
      for(const other of Object.keys(hands))if(hands[other].group.parent===scene)hands[other].group.visible=other===side;
      renderer.setViewport(i*whole/all.length,0,whole/all.length,H);renderer.setScissor(i*whole/all.length,0,whole/all.length,H);renderer.render(scene,camera);
    });
    if(two&&old.size)draw(...old);
    captions.replaceChildren(...(two?inView():[]).map(side=>{const c=document.createElement('span');c.textContent=`${name(side)} hand${unseen[side]?': not seen':''}`;return c}));
    place(W,H);
    // names sit in one column beside the finger, each with a line to its part; they never overlap
    if(two){marks.replaceChildren();return}
    const live=tags&&model.state.finger!==null&&!model.state.part;
    const spots=(live?tags(model.state.finger).map(t=>({label:t.label,at:hands[shown].points[t.point].clone().lerp(hands[shown].points[t.to??t.point],.5)})):pins).map(p=>{const v=p.at.clone().project(camera);return {...p,x:(v.x+1)/2*W,y:(1-v.y)/2*H}}).sort((a,b)=>a.y-b.y);
    let low=8;
    marks.replaceChildren();
    const ns='http://www.w3.org/2000/svg',add=(tag,attrs,parent=marks)=>{const e=document.createElement(tag);Object.assign(e,attrs);parent.append(e);return e};
    const nameButton=s=>{const b=names.get(s.key)??add('button',{type:'button',onclick:()=>onPick(s.key)});names.set(s.key,b);b.textContent=s.label;marks.append(b);return b};
    const lines=document.createElementNS(ns,'svg');marks.append(lines);
    const column=Math.max(8,Math.min(...spots.map(s=>s.x),W)-150);
    const picked=model.state.part&&centreOf(model.state.part);
    if(picked){
      const p=picked.clone().project(camera),x=(p.x+1)/2*W,y=(1-p.y)/2*H;
      // one thin line from the part to the side the name is on
      const tall=matchMedia('(orientation:portrait)').matches;
      const l=document.createElementNS(ns,'path');l.setAttribute('class','lead');l.setAttribute('d',tall?`M${x} ${y}L${W-14} ${y}L${W-14} ${H}`:`M${x} ${y}L${W} ${y}`);
      const dot=document.createElementNS(ns,'circle');for(const [k,v] of [['cx',x],['cy',y],['r',5]])dot.setAttribute(k,v);
      if(!model.state.quiz)lines.append(l); // in a quiz there is no name beside the hand to lead to
      lines.append(dot);
    }
    for(const s of spots){
      if(s.y<0||s.y>H||s.x<0||s.x>W)continue;
      const y=Math.min(H-34,Math.max(low,s.y-17));low=y+40;
      const b=live?add('span',{textContent:s.label}):nameButton(s);b.style.left=column+'px';b.style.top=y+'px';if(!live)b.dataset.dwell='';
      const l=document.createElementNS(ns,'path');l.setAttribute('d',`M${column+b.offsetWidth} ${y+17}L${s.x} ${s.y}`);lines.append(l);
    }
  }
  // the middle of the picked part as it is drawn now, bent or not
  let centre=null;
  function centreOf(key){
    if(centre?.key===key+shown)return centre.at;
    const v=new T.Vector3(),box=new T.Box3(),drawn=[];
    for(const mesh of hands[shown].group.children){
      if(mesh.userData.piece.key!==key)continue;
      const index=mesh.geometry.index.array,every=Math.max(1,Math.floor(index.length/400))|1;
      for(let i=0;i<index.length;i+=every){mesh.getVertexPosition(index[i],v);box.expandByPoint(v);drawn.push(v.clone())}
    }
    // a curved part's middle can be empty air, so the dot goes to the drawn point nearest it
    const middle=box.getCenter(new T.Vector3());
    centre={key:key+shown,at:drawn.sort((a,b)=>a.distanceToSquared(middle)-b.distanceToSquared(middle))[0]??null};
    return centre.at;
  }
  // the points of one part that are drawn: the forearm bones are cut off below the wrist
  function seen(key,use){
    const v=new T.Vector3(),floor=hands[shown].edge;
    for(const mesh of hands[shown].group.children)if(mesh.userData.piece.key===key){
      const pos=mesh.geometry.attributes.position;for(const i of mesh.geometry.index.array)if(v.fromBufferAttribute(pos,i).y>=floor)use(v);
    }
  }
  // the middle of one part, from what is seen of it
  function middleOf(key){const box=new T.Box3();seen(key,v=>box.expandByPoint(v));return box.getCenter(new T.Vector3())}
  // the point of a part nearest its own middle, so a line to it ends on the part
  function anchor(key){
    const mid=middleOf(key),best=new T.Vector3();let near=Infinity;
    seen(key,v=>{const d=v.distanceToSquared(mid);if(d<near){near=d;best.copy(v)}});
    return best;
  }
  // four answer targets at fixed, evenly spaced places round the zoomed parts, each with a line to its own part
  function place(W,H){
    layer.replaceChildren(...targets.map(t=>t.button));if(!targets.length)return;
    const dx=Math.min(W/2-40,250),dy=Math.min(H/2-40,210),ns='http://www.w3.org/2000/svg';
    const lines=document.createElementNS(ns,'svg');layer.prepend(lines);
    const spot=t=>{const v=t.at.clone().project(camera);return [(v.x+1)/2*W,(1-v.y)/2*H]};
    const corner=i=>[W/2+(i%2?dx:-dx),H/2+(i>1?dy:-dy)];
    if(targets[0].slot===undefined){
      // give each part the place that keeps all the lines shortest together, so no two lines cross; then it stays put
      const spots=targets.map(spot),length=order=>order.reduce((sum,slot,n)=>sum+Math.hypot(spots[n][0]-corner(slot)[0],spots[n][1]-corner(slot)[1]),0);
      const orders=slots=>slots.length?slots.flatMap(s=>orders(slots.filter(o=>o!==s)).map(rest=>[s,...rest])):[[]];
      const best=orders(targets.map((_,n)=>n)).sort((a,b)=>length(a)-length(b))[0];
      targets.forEach((t,n)=>{t.slot=best[n];t.button.textContent='ABCD'[t.slot]});
      targets.sort((a,b)=>a.slot-b.slot);layer.replaceChildren(lines,...targets.map(t=>t.button));
    }
    targets.forEach(t=>{
      const [x,y]=spot(t),[bx,by]=corner(t.slot);
      t.button.style.left=bx-32+'px';t.button.style.top=by-32+'px';
      const l=document.createElementNS(ns,'path'),dot=document.createElementNS(ns,'circle');
      l.setAttribute('d',`M${bx} ${by}L${x} ${y}`);dot.setAttribute('cx',x);dot.setAttribute('cy',y);dot.setAttribute('r',5);dot.dataset.key=t.key;
      lines.append(l,dot);
    });
  }
  function second(side){
    const steps=handSteps(model,rigOf,side,detail),of=detail;
    const step=()=>{
      if(!inView().includes(side)||hands[side]||of!==detail){later=0;paint();return} // no longer wanted, or already there
      const s=steps.next();if(!s.done){later=setTimeout(step,REST/10);return}
      later=0;hands[side]=s.value;paint();
    };
    later=setTimeout(step,Math.min(SECOND,2*took)); // a slow device first gets its camera and its bar going
  }
  function paint(){
    const side=model.state.side;
    // the hand the model names comes first; making the other one takes a moment, so it follows once the first is on screen
    if(!hands[side]){const t0=performance.now();hands[side]=build(side);took=performance.now()-t0}
    const missing=inView().find(s=>!hands[s]);
    if(missing&&!later)second(missing);
    const ready=inView().filter(s=>hands[s]);
    ready.forEach(bend);
    shown=side;scene.clear();scene.add(camera,...ready.map(s=>hands[s].group));cut.constant=-hands[side].edge;
    for(const mesh of ready.flatMap(s=>hands[s].group.children)){
      const {piece,colour}=mesh.userData,a=model.appearance(piece),m=mesh.material,key=model.structures.get(piece.key).layer,bone=key==='bones';
      const see=model.layers.get(key).seeThrough,full=a.lit&&!see;
      mesh.visible=a.visible;mesh.userData.lit=a.lit;
      m.color.setHex(a.picked?PICKED:tint(key)??colour);
      // behind a picked part the rest stays about half seen; a quiz fades it further, to show what hides behind
      const rest=model.state.part&&!model.state.quiz?(bone?.5:.3):bone?.16:.05;
      m.transparent=!full;m.depthWrite=full;m.opacity=full?1:a.lit?see:rest;m.side=full?T.DoubleSide:T.FrontSide;m.needsUpdate=true;
      mesh.renderOrder=full?0:see?2:1;
    }
    pins=[];
    if(model.state.finger!==null&&!model.state.part)for(const mesh of hands[side].group.children){
      const {piece}=mesh.userData,s=model.structures.get(piece.key);
      if(s.layer!=='bones'||!mesh.visible||!piece.fingers.includes(model.state.finger)||pins.some(p=>p.key===s.key))continue;
      mesh.geometry.computeBoundingBox();
      // a mesh shares its points with its neighbours, so take the middle of the triangles it draws
      const box=new T.Box3(),v=new T.Vector3(),pos=mesh.geometry.attributes.position;
      for(const i of mesh.geometry.index.array)box.expandByPoint(v.fromBufferAttribute(pos,i));
      pins.push({key:s.key,label:s.plain.split(', ')[1]??s.plain,at:box.getCenter(new T.Vector3())});
    }
    draw();
  }
  function go(to){
    view.yaw=Math.atan2(Math.sin(view.yaw),Math.cos(view.yaw));
    if(to.yaw-view.yaw>Math.PI)view.yaw+=2*Math.PI;if(view.yaw-to.yaw>Math.PI)view.yaw-=2*Math.PI;
    if(matchMedia('(prefers-reduced-motion: reduce)').matches)Object.assign(view,to);else anim={from:{...view},to,t0:performance.now(),ms:380};
    draw();
  }

  const ray=new T.Raycaster(),touches=new Map();
  function partAt(x,y){
    const box=canvas.getBoundingClientRect(),sides=inView(),width=box.width/sides.length,i=Math.min(sides.length-1,Math.max(0,Math.floor((x-box.left)/width)));
    const r={left:box.left+i*width,top:box.top,width,height:box.height},meshes=(hands[sides[i]]?.group.children??[]).filter(m=>m.visible);
    const at=(dx,dy)=>{
      ray.setFromCamera(new T.Vector2((x+dx-r.left)/r.width*2-1,1-(y+dy-r.top)/r.height*2),camera);
      const hits=ray.intersectObjects(meshes,false).filter(h=>cut.distanceToPoint(h.point)>=0);
      const solid=hits.filter(h=>!model.layers.get(model.structures.get(h.object.userData.piece.key).layer).seeThrough);
      return solid.find(h=>h.object.userData.lit)||solid[0]||hits[0];
    };
    let hit=at(0,0);
    for(const d of [6,12])for(let a=0;a<8&&!hit;a++)hit=at(d*Math.cos(a*Math.PI/4),d*Math.sin(a*Math.PI/4));
    return hit?.object.userData.piece.key??null;
  }
  const zoomBy=k=>{view.zoom=Math.max(.8,Math.min(8,view.zoom*k));if(view.zoom<=1)view.x=view.y=0;draw()};
  const turn=(dx,dy)=>{view.yaw-=dx*.009;view.pitch=Math.max(-1.45,Math.min(1.45,view.pitch+dy*.009));draw()};
  let moved=0;
  canvas.addEventListener('pointerdown',e=>{if(e.button||still)return;canvas.setPointerCapture(e.pointerId);touches.set(e.pointerId,[e.clientX,e.clientY]);moved=touches.size>1?99:0;anim=null});
  canvas.addEventListener('pointermove',e=>{
    const p=touches.get(e.pointerId);if(!p)return;
    const dx=e.clientX-p[0],dy=e.clientY-p[1],other=[...touches].find(([id])=>id!==e.pointerId)?.[1];
    if(other){view.x+=dx/2;view.y+=dy/2;zoomBy(Math.hypot(e.clientX-other[0],e.clientY-other[1])/Math.max(20,Math.hypot(p[0]-other[0],p[1]-other[1])))}
    else{moved+=Math.hypot(dx,dy);if(moved<=7)return;turn(dx,dy)}
    p[0]=e.clientX;p[1]=e.clientY;
  });
  canvas.addEventListener('pointerup',e=>{if(touches.delete(e.pointerId)&&moved<=7&&!touches.size)onPick(partAt(e.clientX,e.clientY))});
  canvas.addEventListener('pointercancel',e=>touches.delete(e.pointerId));
  canvas.addEventListener('wheel',e=>{e.preventDefault();if(still)return;anim=null;zoomBy(Math.exp(-e.deltaY*.0015))},{passive:false});
  new ResizeObserver(()=>{renderer.setPixelRatio(Math.min(2,devicePixelRatio||1));renderer.setSize(canvas.clientWidth,canvas.clientHeight,false);draw()}).observe(canvas);

  let last='';
  model.watch(()=>{
    // a new finger or hand starts centred
    const now=model.state.side+model.state.finger;if(now!==last){last=now;view.zoom=1;view.x=view.y=0}
    paint();
  });
  return {
    paint,
    /** angles as rom.mjs gives them, or null for the resting hand. tags(finger) -> [{label, point, to?}] while measuring. */
    pose(next,tagsOf=null,side=model.state.side){const same=!next&&!posed_[side]&&split();posed_[side]=next;tags=tagsOf;centre=null;if(hands[side]&&!same){bend(side);split()?draw(side):draw()}},
    /** Where the 21 hand points are in the picture now, as shares of its width and height (picture.py). */
    spots:()=>hands[shown].points.map(p=>{const v=p.clone().project(camera);return [(v.x+1)/2,(1-v.y)/2]}),
    /** Two hands at once, or the one the model names. */
    setBoth(on){if(on===both)return;both=on;view.zoom=1;view.x=view.y=0;aimed={};paint()},
    split,
    /** What each hand is posed with and whether it is reported unseen, for checks. */
    handsNow:()=>Object.fromEntries(['left','right'].map(s=>[s,{angles:posed_[s],unseen:unseen[s],shown:inView().includes(s)}])),
    /** In the two-hand view: this hand is not in the camera's picture. */
    unseen(side,gone){if(unseen[side]!==gone){unseen[side]=gone;draw(side)}},
    look:()=>look,
    setLook(next){look=next;paint()},
    colourOf:key=>tint(key)??model.layers.get(key).colour,
    detail:()=>detail,
    centre:key=>anchor(key).toArray(),
    /** Where the picture is cut off below the wrist; nothing lower is drawn. */
    floor:()=>hands[shown].edge,
    /** Zoom to these parts, or back to the whole hand. A turn already on its way is finished at once. */
    /** clear: pixels at the sides (x) or top and bottom (y) that answers cover, so the parts are framed between them. */
    focus(keys,clear){
      clearOf=keys&&clear?{x:0,y:0,...clear,keys}:null;
      if(keys){Object.assign(view,anim?.to,{zoom:1,x:0,y:0});anim=null;aimed={}}
      focus=(keys??[]).map(anchor);draw();
    },
    /** Answer targets round the parts in view: a list of keys, or none. */
    targets(keys,onChoose){
      this.focus(keys);choose=onChoose;targets=(keys??[]).map(key=>{
        const button=document.createElement('button');button.type='button';button.dataset.dwell='';button.dataset.key=key;
        button.addEventListener('click',()=>choose(key));return {key,at:anchor(key),button};
      });
    },
    /** While a question is asked nothing outside it turns or zooms the picture; a turn asked for meanwhile comes after. */
    hold(on){still=on;if(on)touches.clear();else if(missed){const name=missed;missed=null;this.face(name)}},
    /** Where the drawn points of a part are, as shares of the picture's width and height (quiz.test.py). */
    share(key){const out=[];seen(key,v=>{const p=v.clone().project(camera);out.push([(p.x+1)/2,(1-p.y)/2])});return out},
    target:key=>targets.find(t=>t.key===key)?.button,
    setDetail(next){detail=next;centre=null;for(const k in hands)delete hands[k];paint()},
    turnBy(angle){if(!still)go({yaw:view.yaw+angle,pitch:view.pitch,zoom:view.zoom,x:view.x,y:view.y})},
    triangles:()=>hands[shown].group.children.reduce((n,m)=>n+m.geometry.index.count/3,0),
    face(name){if(still){missed=name;return}go({yaw:name==='Palm'?0:name==='Back'?Math.PI:(name==='Three-quarter'?.62:1)*(model.state.side==='right'?Math.PI/2:-Math.PI/2),pitch:0,zoom:1,x:0,y:0})},
  };
}
