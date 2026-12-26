// A free session: the person opens and closes their hands as they like, and every joint is measured as they go. No steps and
// no holding still. Pure: time and hands are handed in. Rows are the same kind the guided check gives (check.mjs), so the
// file, the clinic correction and the report are shared.
import {FINGERS} from '../rom.mjs';
import {createPersonRange,edgeOn,rangeRows,totalNow,tryValues,turnsOf} from '../../hand-model.js';
export {edgeOn,totalNow,tryValues,turnsOf};
import {JOINTS,bendNow,possible,furthest,within,share} from './check.mjs';

/** Fewer readings than this is a glimpse of a hand, not play. */
const WHILE=20;
const FEWEST=3; // readings for an end
const middle=a=>[...a].sort((x,y)=>x-y)[a.length>>1];
/** taken: 'guided' when the person was asked to open and close, 'play' when the hand was only seen while an app was used. */
/** range: the person's range to write from, when the app already keeps one; then the app feeds it, not this. */
export function createSession({taken='guided',range=createPersonRange()}={}){
  if(!['guided','play'].includes(taken))throw new Error('taken is guided or play');
  const {steady,ends,visits}=range,SIDES=['Left','Right'];
  return {
    /** What the two-hand view needs: each joint as it is measured, so the drawing and the numbers agree. */
    angles:hand=>Object.fromEntries(FINGERS.map(f=>[f,{...hand.angles[f],...Object.fromEntries(JOINTS(f).map(j=>[j,possible(j,bendNow(hand,f,j))?bendNow(hand,f,j):hand.angles[f][j]]))}])),
    /** list: every hand in this frame. clock: a recording's own time, so no frame counts twice. */
    feed:range.feed,count:range.count,guessed:range.guessed,turned:range.turned,
    /** How many times this hand has closed so far: what most of its fingers say. */
    closed:side=>middle(FINGERS.slice(1).map(f=>visits(side,ends(side,f).closed).filter(g=>g.length>=FEWEST).length)),
    /** For the bands on the live screen: how far it went so far. The 5th and 95th percentile, or further once three readings in a row went
     * there: after a long open hand the first short fist is far less than 5% of the readings. */
    span(side,finger,joint='total'){
      const v=steady(side,finger).map(f=>joint==='total'?totalNow(f.hand,finger):within(joint,bendNow(f.hand,finger,joint))).filter(Number.isFinite);
      if(v.length<FEWEST)return null;let low=share(v,.05),high=share(v,.95);
      for(let i=2;i<v.length;i++){const a=[v[i-2],v[i-1],v[i]];high=Math.max(high,Math.round(Math.min(...a)));low=Math.min(low,Math.round(Math.max(...a)))}
      return {p05:low,p95:high};
    },
    /** For play, where nobody asked for a full movement: the range a joint was used over, 5th to 95th percentile. band: how far apart the
     * two camera methods put each end; null when only one of them read this joint. Not the camera's error. past: it was read as bent further
     * than that joint goes. Such a reading counts as the furthest bend: leaving it out made a full fist look half bent. */
    used(side,finger,joint){
      const of=read=>{const v=range.of(side).map(f=>read(f.hand)).map(v=>v>furthest(joint)?furthest(joint):v).filter(v=>possible(joint,v));return v.length<WHILE?null:[share(v,.05),share(v,.95)]};
      const main=of(h=>bendNow(h,finger,joint)),ways=[of(h=>h.angles[finger][joint]),of(h=>h.flat?.[finger][joint])];
      if(!main)return null;const both=ways.every(Boolean)?[...ways,main]:null,ends=i=>both.map(w=>w[i]);
      return {low:main[0],high:main[1],past:main[1]===furthest(joint),band:both&&{low:[Math.min(...ends(0)),Math.max(...ends(0))],high:[Math.min(...ends(1)),Math.max(...ends(1))]}};
    },
    /** One line for each hand, joint and movement (hand model, joint-range.ts). */
    rows:about=>rangeRows(range,about,taken),
    /** Each finger's own curl range, for hand control (../record/profile.mjs). */
    curls({time,device,sample=false}){return SIDES.flatMap(side=>FINGERS.slice(1).flatMap(finger=>{
      const end=ends(side,finger),of=list=>visits(side,list).filter(g=>g.filter(f=>Number.isFinite(f.hand.curl?.[finger])).length>=FEWEST).map(g=>Math.max(0,Math.round(middle(g.map(f=>f.hand.curl?.[finger]).filter(Number.isFinite))))).slice(0,12);
      return end.open.length?[{time,device,sample,side,finger,open:of(end.open),point:[],fist:of(end.closed)}]:[];
    }))},
  };
}
