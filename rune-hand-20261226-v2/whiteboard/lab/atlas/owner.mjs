// Whose hands these are. Hand range's own rule, lifted so the report from any app follows the same one: a hand that was
// away longer than awayMs may be someone else's when it is back, and two of one hand for longer than that are two people.
// Pure: time and the sides seen are handed in.
export function createOwner(awayMs){
  let seen={},twin={},doubt=false;
  return {
    feed(at,sides){
      for(const s of ['Left','Right']){const n=sides.filter(side=>side===s).length;
        if(n){if(seen[s]!==undefined&&at-seen[s]>awayMs)doubt||='gone';seen[s]=at}
        if(n>1){twin[s]??=at;if(at-twin[s]>awayMs)doubt='two'}else delete twin[s]}
    },
    /** false, 'gone' or 'two' */
    get doubt(){return doubt},
    /** The person said it was them all along. */
    sure(){doubt=false},
    reset(){seen={};twin={};doubt=false},
  };
}
