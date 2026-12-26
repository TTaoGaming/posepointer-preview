// Named hand checks: which shapes to hold, in order, and when to move on. They only guide: every number still comes from the
// whole recording, the same way with or without them. The shapes come from a named source; the hold time and limits are ours.
const OPEN=['Open flat','Fingers straight and together, palms to the camera'],FIST=['Full fist','Curl every joint, thumb outside'],
  HOOK=['Hook fist','Knuckles straight, bend the other joints'],FLAT=['Straight fist','Bend knuckles and middle joints, end joints straight'],THUMB=['Thumb across','Reach the thumb to the base of the little finger'];
const s=([say,how],want)=>({say,how,want});
export const PROTOCOLS={
  quick:{name:'Quick check',takes:'about 20 seconds',source:{name:'Total active motion (full straightening and full bend of each joint), as Hand Surgery Resource describes it; the American Society for Surgery of the Hand scores it',link:'https://handsurgeryresource.net/total-active-rom'},
    steps:[s(OPEN,'open'),s(HOOK,'hook'),s(FIST,'fist'),s(OPEN,'open')]},
  full:{name:'Full check',takes:'1 to 2 minutes',source:{name:'Positions from the tendon gliding exercises of Wehbé, Am J Occup Ther 1987 (an exercise program, used here to reach each shape)',link:'https://doi.org/10.5014/ajot.41.3.164'},
    steps:[1,2,3].flatMap(()=>[s(OPEN,'open'),s(HOOK,'hook'),s(OPEN,'open'),s(FIST,'fist'),s(OPEN,'open'),s(FLAT,'bent'),s(THUMB,'any')]).concat(s(OPEN,'open'))},
  free:{name:'Free moves',takes:'you press Done',source:null,steps:[]},
};
export const HOLD=1500; // ms a shape is held before the next one
const STILL=10; // degrees a finger's middle joint may wander while held
const mean=a=>a.reduce((x,y)=>x+y,0)/a.length,FOUR=['index','middle','ring','little'];
const bend=(angles,joint)=>mean(FOUR.map(f=>angles[f]?.[joint]).filter(Number.isFinite));
const WAIT=10000; // how long one position is waited for while a hand is in view
/** Does this hand look like the shape asked for? Loose on purpose: a stiff hand must not get stuck, and Next is always there. */
export function holds(want,angles){
  const pip=bend(angles,'pip');if(!Number.isFinite(pip))return false;
  return want==='open'?pip<35:want==='fist'?pip>55&&bend(angles,'mcp')>35:want==='bent'?pip>35:want==='hook'?pip>45&&bend(angles,'mcp')<45:true;
}
export function createRun(steps){
  let at=0,since=null,from=null,began=null;
  const state=(progress=0)=>({at,total:steps.length,step:steps[at]??null,progress,done:at>=steps.length});
  return {
    next(){at++;since=null;began=null;return state()},
    /** hands: the joint angles of every hand in view. A shape counts only while every one of them holds it still. */
    feed(now,hands){
      if(at>=steps.length)return state();
      if(!hands.length){since=null;began=null;return state()}
      // a stiff hand may never make the shape: after a while the check moves on by itself and keeps what it saw (HR-35)
      began??=now;if(now-began>=(since===null?WAIT:WAIT+HOLD))return this.next();
      if(!hands.every(a=>holds(steps[at].want,a))){since=null;return state()}
      const pose=hands.map(a=>bend(a,'pip'));
      if(since===null||pose.length!==from.length||pose.some((v,i)=>Math.abs(v-from[i])>STILL)){since=now;from=pose}
      if(now-since>=HOLD)return this.next();
      return state((now-since)/HOLD);
    },
  };
}
