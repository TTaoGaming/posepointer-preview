// The printed range report from any app. The numbers and the plain table are the core's goniometer (core/hand-model/goniometer.ts); the rule for
// whose hands they are and the clinic form are Hand range's own. Memory only: nothing is written or sent until report() is
// called, which is the person's own press.
import {createGoniometer} from '../../hand-model.js';
import {createOwner} from './owner.mjs';
import {form} from './form.mjs';
import {page} from './results.mjs';

/** Readings of one hand before there is anything to show. */
const SOME=20;
/** Joints read further than they usually go, in words. The sheet can't vouch for such a number, and it never hides it. */
const beyond=meter=>['Left','Right'].flatMap(side=>meter.best(side).flatMap(j=>[[j.bent,'bent'],[j.straight,'bent back']].filter(([e])=>e?.past).map(([e,way])=>`${side} ${j.name.toLowerCase()} ${way} ${Math.abs(e.deg)}°`)));

/** Fingers in words: a finger by its own name when every joint of it is in the list, or else the joints. */
const spoken=(side,joints)=>{const by=new Map();for(const j of joints)by.set(j.finger,[...(by.get(j.finger)??[]),j]);return [...by].flatMap(([finger,list])=>list.length===(finger==='thumb'?2:3)?`${side} ${finger}`:list.map(j=>`${side} ${j.name.toLowerCase()}`))};
/** Fingers that hardly moved, and joints seen too little to judge. A stiff hand is on the sheet as it moved; the sheet says which numbers can't tell stiff from not tried. */
const small=meter=>['Left','Right'].flatMap(side=>spoken(side,meter.best(side).filter(j=>j.little)));
const missed=meter=>['Left','Right'].flatMap(side=>spoken(side,meter.unseen(side)));

/** goniometer: the app's own (hand model, goniometer.ts), which the app feeds. This only reads it, and says whose hands they were. */
export function createRecorder({awayMs,range,goniometer:meter=createGoniometer({range})}){
  const owner=createOwner(awayMs),used=new Set();
  return {
    /** app: the name of the app that is open now. The sheet names the apps the hand was used in, and not the one it is saved from. */
    feed(t,hands,app){
      if(!hands?.length)return;
      owner.feed(t,hands.filter(h=>h.predicted===false).map(h=>h.side));
      if(app&&hands.some(h=>h.predicted===false))used.add(app);
    },
    ready:()=>Math.max(meter.count('Left'),meter.count('Right'))>=SOME,
    get doubt(){return owner.doubt},
    sure(){owner.sure()},
    reset(){owner.reset();meter.reset();used.clear()},
    /** app: the name of the app, when feed() was not told. loose: nobody stated that it was one person all along, and the sheet says so. @returns null when no finger was seen for long enough,
     * and {misnamed:true} alone when the only hands seen had the wrong left or right name */
    report(about,stamp,{app='',loose=false}={}){
      const rows=meter.rows(about),wrong=meter.wrongName();
      if(!rows.length)return wrong.length?{misnamed:true}:null;
      const hands=['Left','Right'].filter(side=>rows.some(r=>r.side===side));
      const apps=used.size?[...used].join(' and '):app,little=small(meter);
      const sheet=form(rows,{hands,info:{app:apps,each:{loose},wrong,past:beyond(meter),little,missed:missed(meter)}});
      return {rows,little,csv:meter.table({time:about.time,app:apps}),pages:sheet.pages,pdf:()=>page(rows,stamp,{cover:sheet.pages}).pdf()};
    },
  };
}
