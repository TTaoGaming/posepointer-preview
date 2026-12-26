// The range-of-motion clinic form from recorded joint rows: the one edge any PosePointer app calls, and no screen.
// Rows are what the recorder keeps (camera readings and any a therapist typed), with or without the hand model's error bar columns. PDF and JSON writing stay with the results sheet.
import {glance,compare,shown,showHands} from './glance.mjs';
import {pages,csv,guesses} from './cover.mjs';

/** hands: ['Left','Right'] or one of them. info: {name, therapist, notes, app}. earlier: an earlier visit's rows, or its glance.
 * picture: a drawing of the hands as an address, or none. @returns {pages: SVG text, csv, when} */
export function form(rows,{hands=['Left','Right'],info={},earlier=null,picture=null}={}){
  // the hand choice belongs to the caller: whatever another screen shows is put back
  const before=[...shown],choose=list=>showHands(list.length===1?list[0].toLowerCase():'both');
  choose(hands);
  try{
    const seen=rows.filter(r=>shown.includes(r.side)),typed=seen.filter(r=>r.kind!=='camera'),extra=guesses(seen);
    // a guided row and a play row are never one number: the sheet is the guided check's, and play alone says so
    const guided=rows.filter(r=>r.taken!=='play'),play=!guided.some(r=>r.kind==='camera'),g=glance(play?rows:guided);if(play&&rows.length)g.play=true;
    const then=Array.isArray(earlier)?glance(earlier):earlier;
    return {pages:pages(g,picture,info,compare(seen,g.when),then,typed,extra),csv:csv(g,info,typed,extra),when:g.when};
  }finally{choose(before)}
}
