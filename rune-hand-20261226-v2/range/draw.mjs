// The tracked hands as lines, until the hand model has loaded or where it cannot run.
const LINKS=[[0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[17,18],[18,19],[19,20],[0,17]];

/** Mirrored, so the left hand is on the left. The whole picture fits, so a hand near its edge stays in view. */
export function drawHands(canvas,hands,aspect){
  const w=canvas.width=canvas.clientWidth*2,h=canvas.height=canvas.clientHeight*2,g=canvas.getContext('2d'),k=Math.min(w/aspect,h),pw=k*aspect;
  g.lineCap='round';
  for(const {image:p} of hands){
    const at=q=>[w/2+(.5-q.x)*pw,h/2+(q.y-.5)*k];
    g.strokeStyle='#5ac8fa';g.lineWidth=Math.max(7,k*.012);g.beginPath();for(const [a,b] of LINKS){g.moveTo(...at(p[a]));g.lineTo(...at(p[b]))}g.stroke();
    g.fillStyle='#fff';for(const q of p){g.beginPath();g.arc(...at(q),Math.max(5,k*.009),0,7);g.fill()}
  }
}
