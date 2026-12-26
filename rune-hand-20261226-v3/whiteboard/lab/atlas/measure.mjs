// The hand picture follows the camera: runs a tracker and bends the model. No numbers here; measuring is Hand range's job.
import {FINGERS} from '../rom.mjs';
import {settle} from '../../hand-model.js';
import {cameraTracker,recordedTracker} from './tracker.mjs';

export const JOINT={mcp:'Knuckle',pip:'Middle joint',dip:'End joint',ip:'End joint'};
const LINKS=[[0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[17,18],[18,19],[19,20],[0,17]];
export const modelSide=side=>side==='Left'?'left':'right';

export function createMeasure({model,view,video,picture,clip,shared,onState}){
  let tracker=null,shown=null,raf=0,alone=0,each={};
  const state={on:false,busy:false,recorded:false,seen:false,stopped:false,failed:false,other:''};
  const tell=()=>onState(state);
  // no hand in either half: rest pose, and nothing said about being unseen
  const rest=()=>{each={};for(const s of ['left','right']){view.pose(null,null,s);view.unseen(s,false)}};
  // the picked finger carries its bones' names, and they move with it
  const bones=finger=>(finger?['First bone','Middle bone','Tip bone']:['First bone','Tip bone']).map((label,i)=>({label,point:finger?4*finger+1+i:2+i,to:finger?4*finger+2+i:3+i}));
  function draw(hands){
    const c=picture,w=c.width=c.clientWidth*2,h=c.height=c.clientHeight*2,g=c.getContext('2d');g.lineWidth=5;g.strokeStyle='#5ac8fa';g.fillStyle='#fff';
    for(const {image:p} of hands){
      g.beginPath();for(const [a,b] of LINKS){g.moveTo(p[a].x*w,p[a].y*h);g.lineTo(p[b].x*w,p[b].y*h)}g.stroke();
      for(const q of p){g.beginPath();g.arc(q.x*w,q.y*h,4,0,7);g.fill()}
    }
  }
  function frame(now){
    raf=requestAnimationFrame(frame);
    let read;
    // a tracker that breaks says so, instead of a still hand that looks live
    try{read=tracker.read(now)}catch(e){
      console.error(e);cancelAnimationFrame(raf);
      shown=null;rest();view.pose(null,bones);Object.assign(state,{failed:true,seen:false});tell();return;
    }
    if(!read)return;
    draw(read);
    // the picture follows the one hand in view, once it has been alone for a while
    alone=read.length===1&&read[0].side&&modelSide(read[0].side)!==model.state.side?alone+1:0;
    if(!view.split()&&!api.hold&&alone>=10&&modelSide(read[0].side)!==model.state.side)model.side(modelSide(read[0].side));
    const mine=read.find(r=>r.side&&modelSide(r.side)===model.state.side);
    if(mine){shown=settle(shown,mine.angles);view.pose(shown,bones)}else if(shown){shown=null;view.pose(null,bones)}
    // two hands on screen: each half follows the hand the tracker calls that side, wherever it is in the picture
    if(view.split())for(const s of ['left','right']){
      const h=read.find(h=>h.side&&modelSide(h.side)===s);each[s]=h?settle(each[s],h.angles):null;
      view.pose(each[s],bones,s);view.unseen(s,!h);
    }
    const next={seen:view.split()?read.some(h=>h.side):!!mine,stopped:!!tracker.stopped,other:view.split()||mine||!read[0]?.side?'':modelSide(read[0].side)};
    if(Object.keys(next).some(k=>state[k]!==next[k])){Object.assign(state,next);tell()}
  }
  const api={state,hold:false, // hold: the person picked which hand to show, so the view no longer follows the camera
    async start(from){
      if(state.busy)return; // one camera and one frame loop, however often it is pressed
      this.stop();state.busy=true;tell();
      try{tracker=from==='recorded'?recordedTracker(clip):shared?shared.open():await cameraTracker(video)}finally{state.busy=false;tell()}
      state.on=true;state.recorded=tracker.recorded;state.shared=!!tracker.shared;if(tracker.side&&!model.state.quiz)model.side(modelSide(tracker.side));
      view.pose(null,bones);raf=requestAnimationFrame(frame);tell();
    },
    stop(){
      cancelAnimationFrame(raf);tracker?.stop();tracker=shown=null;Object.assign(state,{on:false,seen:false,stopped:false,failed:false,other:''});
      rest();view.pose(null);tell();
    }};
  return api;
}
