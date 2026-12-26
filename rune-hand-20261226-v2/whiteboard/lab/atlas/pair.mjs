// Both hands of the model at once, moving with the person's own, as in a mirror: palms to the viewer, the left hand on the
// left. Each finger's bones take that finger's colour, so they match its bands. three.js; the parts and the bending are
// the anatomy view's own (view.mjs).
import * as T from '../../vendor/three-0.170.0.module.min.js';
import {createHandModel} from './model.mjs';
import {loadScans} from './scans.mjs';
import {drawnLigaments} from './ligaments.mjs';
import {buildHand,bendHand} from './view.mjs';

const SHOWN=['bones','muscles','tendons','ligaments'];
/** colours: five, thumb to little. @returns {Promise<{pose(side,angles):void, draw():void, picture(w,h):string}>} */
export async function createPair(canvas,colours){
  const [scans,looks]=await Promise.all([loadScans(),fetch(new URL('looks.json',import.meta.url)).then(r=>r.json())]),model=createHandModel(),natural=looks.looks.natural.layers;
  model.add(scans);model.add(drawnLigaments(scans));
  const renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true,preserveDrawingBuffer:true}),scene=new T.Scene(),camera=new T.PerspectiveCamera(20,1,.02,5);
  renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.15;
  scene.add(new T.HemisphereLight(0xfff6ee,0x4a3f4c,1.5));
  for(const [x,y,z,c,k] of [[-.9,.9,.8,0xfff1e2,2.1],[1,.3,-.4,0xdfe8ff,1.2]]){const l=new T.DirectionalLight(c,k);l.position.set(x,y,z);scene.add(l)}
  const hands={};let queued=0;
  // a mirror turns a left hand into the shape of a right one, so each side wears the other side's model
  for(const [side,mesh] of [['Left','right'],['Right','left']]){
    const h=buildHand(model,scans.rig,mesh,'light');
    for(const m of [...h.group.children]){
      const {piece}=m.userData,layer=model.structures.get(piece.key).layer;
      if(!SHOWN.includes(layer)){h.group.remove(m);m.geometry.dispose();m.material.dispose();continue}
      const own=layer==='bones'&&piece.fingers.length===1;
      m.material.color.set(own?colours[piece.fingers[0]]:natural[layer]);
      if(own){m.material.vertexColors=false;m.material.roughness=.5}
    }
    // the bones are placed in the hand's own space, so the whole hand can stand to one side
    for(const m of h.group.children)m.bindMode='detached';
    bendHand(h,mesh,null);
    // below the wrist the arm is cut off
    const cut=new T.Plane(new T.Vector3(0,1,0),-h.edge);for(const m of h.group.children)m.material.clippingPlanes=[cut];
    hands[side]=Object.assign(h,{mesh});scene.add(h.group);
  }
  const wide=hands.Left.whole.size.x*1.12,tall=hands.Left.whole.size.y*1.04;
  function render(W,H,ratio){
    renderer.setPixelRatio(ratio);renderer.setSize(W,H,false);
    camera.aspect=W/H;const tan=Math.tan(camera.fov*Math.PI/360);
    const away=Math.max(tall/2/tan,wide/tan/camera.aspect);camera.position.set(0,0,away+.06);
    // each hand stands in the middle of its own half
    const x=away*tan*camera.aspect/2;hands.Left.group.position.x=-x;hands.Right.group.position.x=x;camera.lookAt(0,0,0);camera.updateProjectionMatrix();renderer.render(scene,camera);
  }
  function frame(){queued=0;const W=canvas.clientWidth,H=canvas.clientHeight;if(W&&H)render(W,H,Math.min(2,devicePixelRatio||1))}
  const draw=()=>{queued||=requestAnimationFrame(frame)};
  renderer.localClippingEnabled=true;new ResizeObserver(draw).observe(canvas);draw();
  return {draw,
    /** Both hands at rest, for print. */
    picture(w,h){for(const s of Object.keys(hands))this.pose(s,null);render(w,h,1);const url=canvas.toDataURL('image/png');draw();return url},
    /** angles as rom.mjs gives them; null = the resting hand. seen=false fades the hand. */
    pose(side,angles,seen=true){
      const h=hands[side];bendHand(h,h.mesh,angles);
      if(h.seen!==seen){h.seen=seen;for(const m of h.group.children){m.material.transparent=!seen;m.material.opacity=seen?1:.25;m.material.needsUpdate=true}}
      draw();
    }};
}
