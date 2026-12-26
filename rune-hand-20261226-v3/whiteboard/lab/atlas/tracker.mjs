// Input adapters: a camera, the whiteboard's shared camera, or a recorded hand. All give, for each new frame, the core's finished
// readings {side, angles, flat, curl, square, share, at, image}; undefined = no new frame. No hand math here or in the page. Neither ever makes up a hand.
import {readHands} from '../../hand-model.js';
/** A camera that stops gives no new frame, so the last hand would stay on screen as if it were live. After this long without
 * a frame the tracker says once that no hand is there, and `stopped` stays true until the next frame. */
const SILENT=1000;
export function watched(t){
  const read=t.read;let seen=null;t.stopped=false;
  t.read=now=>{
    const hands=read.call(t,now);if(hands){seen=now;t.stopped=false;return hands}
    seen??=now;if(t.stopped||now-seen<=SILENT)return undefined;
    t.stopped=true;return [];
  };
  return t;
}
const here=p=>new URL('../../vendor/'+p,import.meta.url).href;
// busy: true while hands are being measured, when the chip must not change.
export async function cameraTracker(video,busy=()=>false){
  // The same starting camera as the whiteboard (shell-look.json), and the same pick if the person made one there.
  const look=await fetch(new URL('../../shell-look.json',import.meta.url)).then(r=>r.json()).then(j=>j.cameraQuality).catch(()=>null);
  let pick={};try{pick=JSON.parse(localStorage.getItem('posepointer:camerapick:v1'))||{}}catch{}
  // then what Optimize found on this device
  let kept=null;try{kept=JSON.parse(localStorage.getItem('posepointer:optimize:v1'))}catch{}
  const found=kept?.device===navigator.userAgent?kept.setting:null;
  const short=pick.cameraShort||found?.short||look?.cameraShort||480,rate=pick.cameraFps||found?.fps||look?.cameraFps||30;
  const stream=await navigator.mediaDevices.getUserMedia({video:{width:{ideal:Math.round(short*16/18)*2},height:{ideal:short},frameRate:{ideal:rate},facingMode:'user'}});
  const stop=()=>{for(const t of stream.getTracks())t.stop();video.srcObject=null};
  try{
    video.srcObject=stream;const lens=stream.getVideoTracks()[0];
    // a camera that another tab or app holds never sends a picture, and play() would wait for one for ever
    await Promise.race([video.play(),new Promise(done=>setTimeout(done,3000))]);
    const {HandLandmarker}=await import(here('tasks-vision/vision_bundle.mjs'));
    const files={wasmLoaderPath:here('tasks-vision/wasm/vision_wasm_internal.js'),wasmBinaryPath:here('tasks-vision/wasm/vision_wasm_internal-20261027UTC.wasm')};
    // the whiteboard's own setting: a phone or tablet tracks on its processor, where the graphics chip can fail without a word
    const use=(await (await fetch(new URL('../../bindings.json',import.meta.url))).json()).delegate[matchMedia('(pointer: fine)').matches?'fine':'coarse'];
    const model={baseOptions:{modelAssetPath:here('models/hand_landmarker-20261027UTC.task'),delegate:'CPU'},runningMode:'VIDEO',numHands:2};
    // The same tracker, settings and memory as the whiteboard: in a worker, so the 3D hand keeps turning while a picture is
    // read, and on the graphics chip once that proved faster.
    const {fastTracker,besideChip}=await import('../optimize/auto-chip.mjs');
    const [store,build]=await Promise.all([import('../store/store.mjs').catch(()=>null),
      fetch(new URL('../../../build.json',import.meta.url)).then(r=>r.ok?r.json():null).catch(()=>null)]);
    const open=chip=>{
      // Angles are measured here, so it is always the full hand model, whatever the apps use for speed.
      const settingsOf=({delegate=chip,...more})=>({...model,...more,baseOptions:{...model.baseOptions,delegate}});
      return fastTracker({make:more=>HandLandmarker.createFromOptions(files,settingsOf(more)),delegate:chip,hands:model.numHands,busy,pressing:busy,hidden:()=>document.hidden,
        beside:more=>besideChip({url:new URL('../optimize/track-worker.mjs',import.meta.url),load:{bundle:here('tasks-vision/vision_bundle.mjs'),
          wasm:here('tasks-vision/wasm/vision_wasm_internal.js').replace(/\/[^/]+$/,''),kind:'hand',settings:settingsOf(more)}}),
        settings:store&&(async name=>name==='core.handModel'?'full':store.setting(name)),choose:store?.choose,
        device:navigator.userAgent.slice(0,250)+' '+(build?.commit??'').slice(0,12)});
    };
    const tracker=await (use==='gpu'?open('GPU').catch(()=>open('CPU')):open('CPU')).catch(e=>{console.error(e);throw Object.assign(new Error('the hand tracker did not load'),{name:'TrackerError'})});
    // One picture is with the tracker at a time; its answer is handed over on the next call.
    let last=-1,failed=false,reading=false,got=null,stopped=false;
    const ask=async now=>{
      reading=true;
      try{const r=await tracker.detectForVideo(video,now);if(!stopped)got=r;failed=false}catch(e){if(!failed&&!stopped)console.error(e);failed=true}
      reading=false;
    };
    return watched({recorded:false,name:lens.label||'camera',aspect:()=>video.videoWidth/video.videoHeight||16/9,
      read(now){
        if(!reading&&!(lens.readyState==='ended'||lens.muted||video.readyState<2||video.currentTime===last)){last=video.currentTime;void ask(now)}
        // what is really in use, on the page for a checker
        const cam=lens.getSettings(),now_=JSON.stringify({width:cam.width,height:cam.height,fps:cam.frameRate,chip:tracker.chip,where:tracker.place.where});
        if(document.documentElement.dataset.inUse!==now_)document.documentElement.dataset.inUse=now_;
        if(!got)return undefined;
        const r=got;got=null;
        return readHands(r.landmarks.map((image,i)=>({image,world:r.worldLandmarks[i],label:(r.handedness??r.handednesses)[i][0].categoryName,score:(r.handedness??r.handednesses)[i][0].score})),this.aspect());
      },
      // why there was no new frame, in words for the person
      problem:()=>lens.readyState==='ended'?'The camera stopped.':failed?'Hand tracking stopped. Reload the page.':'No camera picture. Another tab or app may be using the camera.',
      stop(){stopped=true;got=null;stop();try{tracker.close()}catch(e){console.error(e)}}});
  }catch(e){stop();throw e}
}

/** Inside the whiteboard's frame its one camera already tracks the hands, so none is opened here. */
export function sharedCamera(){
  let next,at=-Infinity,aspect=16/9,camera='camera';
  return {
    get live(){return performance.now()-at<1500},
    // the frame hands over finished readings (shareHands in host.js)
    take(f){at=performance.now();aspect=f.aspect;camera=f.camera||'camera';next=f.hands},
    open(){return watched({recorded:false,shared:true,get name(){return camera},aspect:()=>aspect,read(){const hands=next;next=undefined;return hands},stop(){}})}};
}

/** A recording is tracked points of a real hand, no picture:
 * {side, aspect, loop:[ms,ms], holds:{open:ms, fist:ms}, both?:{open,point?,fist} (a time, or one for each try), frames:[{t, hands:[{label,score,image:[[x,y]..],world:[[x,y,z]..]}]}]} */
export function recordedTracker(clip){
  const xyz=a=>a.map(([x,y,z])=>({x,y,z})),frames=clip.frames.map(f=>({t:f.t,hands:readHands(f.hands.map(h=>({label:h.label,score:h.score,image:xyz(h.image),world:xyz(h.world)})),clip.aspect)}));
  let from=null,at=clip.loop[0],last=null,loops=0;
  return {recorded:true,side:clip.side,name:'recorded hand',aspect:()=>clip.aspect,
    read(now){
      from??=now;
      let t=at+now-from;
      if(t>clip.loop[1]){at=t=clip.loop[0];from=now;loops++}
      const f=frames.findLast(f=>f.t<=t);
      if(!f||f===last)return undefined;
      last=f;return f.hands;
    },
    /** Every frame of the recording's loop, for measuring it the same on any device. */
    all:()=>frames.filter(f=>f.t>=clip.loop[0]&&f.t<=clip.loop[1]),
    ended:()=>loops>0,
    /** The recording's own time of the last frame given. */
    clock:()=>last?.t,
    // jump to just before the moment this hand (or both hands) really held the asked shape, each time it did
    seek(move,lead,both,rep=1){const t=[(both?clip.both:clip.holds)[move]].flat();at=t[Math.min(rep,t.length)-1]-lead;from=null},
    stop(){}};
}
