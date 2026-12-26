/* global performance, console, setTimeout, clearTimeout */
// Where and how the hands are tracked. One copy of this file is the source: flagship/optimize/auto-chip.mjs.
// The whiteboard carries the same text between its AUTOCHIP marks (python3 -I flagship/optimize/sync.py).
// 1. offPage: the tracker runs in a worker, so a reading never holds up the page. Where that cannot be done, or it dies or
//    goes silent, the page tracks as it always did, and says so.
// 2. oneWhenSlow: asked for two hands with one in view, the model searches the whole picture for the other one on every
//    reading. Where the person asked for one-hand speed, a second worker follows the one hand and the first one looks for the other.
// 3. createAutoChip: while the app is still starting, before the camera's picture is live, the graphics chip is built in a worker
//    and both read the same drawn hand. A chip that sees it in the same place and is clearly faster is used, and watched.
//    Anything wrong with it puts the processor back, and that is remembered for this device.
//    One that needs longer than the start may take goes on in its worker behind the live picture, and takes over between two strokes.
//    Until 12-24 a page that stood still for a second meanwhile refused the chip for good. That refused an RTX 3070 on which it was
//    three times as fast (desktop test, 12-24). Now only the chip's own readings count, not what the page was doing.
// store.json: core.offMain, core.slowOneHand and core.chipTrial are each "on" (everywhere), "mouse" (computers with a mouse) or "off".
// core.handModel is "full" or "lite", the hand model the processor uses.
// A tracker is {detectForVideo(input,stamp) -> the result, or a promise of it, check(how) -> {ms,hands}, close()}.
export const AUTO_CHIP={key:"posepointer:autochip:v2",faster:.8,apart:8,check:{warm:3,count:7,slowMs:250},again:{warm:2,count:2,slowMs:250},
  waitMs:4000,tryMs:1200,patienceMs:600,lates:3,latesMs:30000,freezeMs:1000,lostMs:700,recheckMs:300,idleMs:2000,misses:2,watchMs:10000,sameMs:1000,sameFar:.4,sameTimes:3,unfinished:2,
  steady:{pictures:14,every:[1,2,1,3],rounds:3,slight:{times:1.6,palms:.04},plain:{times:3,palms:.08},less:3,restMs:2000,laterMs:15000},holes:{most:5,of:60,rest:.15}};
export const chipTrialWanted=setting=>setting==="on"||setting==="mouse"&&!!globalThis.matchMedia?.("(hover: hover) and (pointer: fine)").matches;
const BLIND="there is no background tracking to compare it with";
const SLOW="the graphics chip was not clearly faster";
const middle=list=>list.length?[...list].sort((a,b)=>a-b)[Math.floor(list.length/2)]:0;
// Optimize and the Menu are the owners of a choice made while the camera runs: trial() builds a winner beside the live tracker (the
// picture may pause), use() swaps the two for a fair comparison, commit() keeps one. back(why,live) hears when the watching took the chip away; live is
// false when the processor had already been reading for it.
export function createAutoChip({safe,open,busy=()=>false,hidden=()=>false,saved:kept=null,keep,device,trial=true,back=()=>{},
  now=()=>performance.now(),later=(f,ms)=>{const id=setTimeout(f,ms);return ()=>clearTimeout(id)},limits=AUTO_CHIP}){
  const L=limits;
  // keep(row or null) stores it and may answer later. false: it could not be stored.
  const write=value=>new Promise(done=>done(keep(value?{...value,device}:null))).then(()=>true,()=>false);
  // gpu: the chip's tracker, in use or ready. loaned: tried by Optimize, which has not kept it yet.
  let active=safe,gpu=null,phase="done",chip="CPU",reason="",closed=false,run=0,known=null,loaned=false,picked=!!kept?.chosen,answer=null;
  let cpuMs=null,gpuMs=null,started=null,samples=[],seenAt=null,checkedAt=0,misses=0,sameAt=0,strange=0;
  // pairs: the hands as both saw them. nth: the reading we are at. alongside: how many second readings are under way.
  let pairs=[],steady=false,steadyAt=0,nth=0,pick=0,alongside=0,holes=[],asking=false,tips=[];
  const tell=got=>{const done=answer;answer=null;done?.(got)};
  let quit=()=>{},stuck=false,lates=[];
  const drop=()=>{run++;quit();stuck=false;try{gpu?.close()}catch{/* nothing to undo */}gpu=null;active=safe;chip="CPU"};
  // Back to the processor for good on this device, until the app or the browser changes.
  function fail(why){
    console.warn("[DEGRADED] Hands are tracked on the processor: "+why+".");
    const used=chip==="GPU",live=!stuck;
    drop();phase="done";reason=why;known=null;loaned=false;write({chip:"CPU",reason:why});tell("");
    if(used)back(why,live);
  }
  let asked=!!kept?.asked,background=Promise.resolve();
  const allowed=trial||asked,old=kept?.chip==="GPU"&&!allowed,saved=!old&&!picked&&kept?.device===device?kept:null;
  if(old)void write(null);
  // "Use safe setting" is the person's own pick: it outlives a new build or browser, until they ask for a test.
  if(picked)reason="you chose it";
  const remembered=()=>({chip:"GPU",reason:"faster",cpuMs:known.cpuMs,...asked&&{asked}});
  const watch=()=>{active=gpu;chip="GPU";phase="watching";started=null;samples=[];seenAt=null;misses=strange=0;lates=[];pairs=[];steady=false;nth=pick=0;holes=[];tips=[];checkedAt=sameAt=now()};
  // Both read the drawn hand, one after the other so that neither slows the other. Answers "" when the chip may be used, or what is
  // wrong with it. It says nothing about a real hand in bad light: the watching and Optimize look at that.
  async function prove(how,measured=()=>{}){
    const mine=run,gone=()=>mine!==run||closed;
    let cpu,made,got;
    try{cpu=await safe.check(how)}catch{cpu=null}
    if(gone())return "gone";
    if(!cpu)return BLIND;
    if(!cpu.hands.length||cpu.hands.some(hands=>hands.length!==1))return "the processor did not see the test hand";
    cpuMs=middle(cpu.ms);
    measured();
    try{made=await open("GPU")}catch{return gone()?"gone":"the graphics chip could not be started here"}
    if(gone()){made.close();return "gone"}
    gpu=made;
    try{got=await made.check(how)}catch{return "the graphics chip stopped working"}
    if(gone())return "gone";
    gpuMs=middle(got.ms);
    if(got.hands.some(hands=>hands.length!==1))return "the graphics chip did not see the test hand";
    // The joint in the middle of the list: one lone joint may differ, a whole hand may not.
    if(got.hands.some(([hand],i)=>cpu.hands[i]&&!(middle(hand.map(([x,y],k)=>Math.hypot(x-cpu.hands[i][0][k][0],y-cpu.hands[i][0][k][1])))<=L.apart)))
      return "the graphics chip put the hand somewhere else";
    return gpuMs<=cpuMs*L.faster?"":SLOW;
  }
  // While the app starts. The count stays up if the page dies before the chip has proved itself.
  async function start(){
    const again=saved?.chip==="GPU",count=(again?saved.unfinished:saved?.trying)??0,mine=run;
    phase="starting";
    if(count>=L.unfinished)return fail("starts on the graphics chip did not finish");
    if(!await write(again?{chip:"GPU",reason:"faster",cpuMs:saved.cpuMs,...asked&&{asked},unfinished:count+1}:{trying:count+1,...asked&&{asked}}))return fail("storage is blocked");
    if(mine!==run||closed)return;
    let proof;
    // A chip that won here before may take up to waitMs, because it nearly always wins again. One that nobody has tried yet gets
    // tryMs after the processor's part: most of that wait was for a chip that then lost, and the camera stayed dark for it.
    let stop=()=>{},stopFirst=()=>{};
    const why=await new Promise(done=>{
      stop=later(()=>done("late"),L.waitMs);
      proof=prove(again?L.again:L.check,()=>{if(!again)stopFirst=later(()=>done("late"),L.tryMs)});
      proof.then(done);
    });
    stop();stopFirst();
    if(mine!==run||closed)return;
    if(why!=="late")return settled(why,again);
    // Slow to load: the app starts on the processor, and the chip takes over when it is ready.
    phase="trying";
    background=Promise.race([proof,new Promise(done=>{quit=()=>done("gone")})]).then(late=>settled(late,again,true));
  }
  async function settled(why,again,live=false){
    if(why==="gone"||closed)return;
    // Nobody is looking, so a slow reading says nothing. The next start tries again.
    if(why&&hidden()){drop();phase="done";reason="";write(null);return}
    if(why===BLIND){drop();phase="done";reason=why;write(null);return}
    // Timed beside the live picture, while the processor had been timed on a quiet page: only a second time counts.
    if(why===SLOW&&live&&!saved?.slow){drop();phase="done";reason=why;write({slow:1,...asked&&{asked}});return}
    if(why)return fail(why);
    known={cpuMs:again?saved.cpuMs:cpuMs};
    if(live)phase="won";else watch();
    if(!again)await write({...remembered(),unfinished:1});
  }
  if(saved?.chip==="CPU")reason=saved.reason??"";
  const ready=!picked&&allowed&&saved?.chip!=="CPU"?start():Promise.resolve();
  // On the chip: has it lost a hand that the processor still sees?
  const seen=result=>(result?.landmarks?.length??0)>0;
  function check(input,stamp,t){
    const gone=seenAt===null?t-checkedAt:t-seenAt;
    if(seenAt!==null&&gone<L.lostMs)return hole(input,stamp);
    if(t-checkedAt<(misses||(seenAt!==null&&gone<3000)?L.recheckMs:L.idleMs))return;
    checkedAt=t;
    const mine=run,hear=result=>{
      if(mine!==run||closed||chip!=="GPU")return;
      misses=seen(result)?misses+1:0;
      if(misses>=L.misses)fail("the graphics chip lost your hand");
    };
    let second;
    try{second=safe.detectForVideo(input,stamp)}catch{return}
    if(second?.then)second.then(hear,()=>{});else hear(second);
  }
  // A hand that rests and is gone from single pictures, though the processor sees it there: the chip flickers. It counts once the
  // chip sees the hand again. One that stays gone is lost, and that is asked above.
  function hole(input,stamp){
    const [a,b]=tips.slice(-2),mine=run,at=nth;
    if(asking||!b||Math.hypot(a.x-b.x,a.y-b.y)>L.holes.rest*b.palm)return;
    let second;
    asking=true;alongside++;
    const over=result=>{
      alongside--;asking=false;
      if(mine!==run||closed||chip!=="GPU"||!seen(result))return;
      holes.push(at);
    };
    try{second=safe.detectForVideo(input,stamp)}catch{return over(null)}
    if(second?.then)second.then(over,()=>over(null));else over(second);
  }
  const tipOf=hand=>({x:hand[8].x,y:hand[8].y,palm:Math.max(.02,Math.hypot(hand[0].x-hand[9].x,hand[0].y-hand[9].y))});
  // Does a hand shake more on the chip than on the processor? Both read the same pictures, so what the finger itself does is in
  // both. Asked is how far a joint lies from the straight way between its places before and after, for every joint of every hand. The two
  // tips that press have to be calmer than the rest. The pictures are picked at uneven distances: a shake to and fro on every other
  // picture would not show at even ones.
  // Every joint is asked again and again, so a good chip must not be sent back for bad luck: only a plain shake counts after one round, and
  // a slighter one has to be there in three rounds taken together. Answers what is wrong, "" for nothing, or null to look on.
  function shaky(){
    // A second hand that the processor has and the chip has not, or not always. Pictures where it is the other way round count for the chip.
    const both=pairs.filter(p=>p.length>1).length,less=pairs.filter(p=>p.less>0).length;
    if(less-pairs.filter(p=>p.less<0).length>=L.steady.less&&(both>=L.steady.less||less===pairs.length))return "the graphics chip kept missing your hand";
    const same=pairs.map((p,i)=>[pairs[i-2],pairs[i-1],p]).filter(three=>three.every(p=>p&&p.length===three[2].length)),full=pairs.length>=L.steady.rounds*L.steady.pictures;
    let answer=same.length<L.steady.pictures/2?null:"";
    for(let h=0;h<2;h++){const rows=same.filter(([a])=>a[h]);
      if(rows.length>=L.steady.pictures/2)for(let k=0;k<21;k++){
        const bend=who=>middle(rows.map(([a,b,c])=>Math.hypot(...["x","y"].map(q=>c[h][who][k][q]-2*b[h][who][k][q]+a[h][who][k][q]))/c[h].palm));
        const more=(limit,tip=k===4||k===8?1:2)=>bend("gpu")>bend("cpu")*limit.times+limit.palms*tip;
        if(more(L.steady.plain)||full&&more(L.steady.slight))return "the graphics chip was less steady";
        if(more(L.steady.slight))answer=null;
      }
    }
    return full?"":answer;
  }
  // Each of the chip's hands beside the processor's nearest one, from left to right.
  function pairUp(gpus,cpus){
    const rest=[...cpus],rows=gpus.map(gpu=>{
      const at=rest.map(cpu=>Math.hypot(cpu[0].x-gpu[0].x,cpu[0].y-gpu[0].y)),cpu=rest.splice(at.indexOf(Math.min(...at)),1)[0];
      return cpu&&{gpu,cpu,palm:tipOf(cpu).palm};
    }).filter(Boolean).sort((a,b)=>a.cpu[0].x-b.cpu[0].x);
    return Object.assign(rows,{less:cpus.length-gpus.length});
  }
  // The processor reads some of the same pictures: again and again while the chip is watched, and a round of them every 15 seconds after
  // that, because a chip can start to shake later. Hands that lie elsewhere three times in a row, by a
  // good part of a palm, are the chip's fault. A hand only one of them sees is left to the check above.
  function sameHand(input,stamp,chips,second){
    const mine=run;
    let ours;
    try{ours=safe.detectForVideo(input,stamp)}catch{return}
    alongside++;
    Promise.all([chips,ours]).finally(()=>{alongside--}).then(([a,b])=>{
      if(mine!==run||closed||chip!=="GPU"||!seen(a)||!seen(b))return;
      const far=hand=>Math.min(...b.landmarks.map(other=>middle(hand.map((p,i)=>Math.hypot(p.x-other[i].x,p.y-other[i].y)))/Math.max(.02,Math.hypot(other[0].x-other[9].x,other[0].y-other[9].y))));
      if(!steady){
        pairs.push(pairUp(a.landmarks,b.landmarks));
        if(pairs.length%L.steady.pictures===0){
          const wrong=shaky();
          if(wrong)return fail(wrong);
          if(wrong===""){steady=true;steadyAt=now();pairs=[]}
        }
      }
      if(!second)return;
      strange=a.landmarks.every(hand=>!(far(hand)<=L.sameFar))?strange+1:0;
      if(strange>=L.sameTimes)fail("the graphics chip put your hand somewhere else");
    },()=>{});
  }
  // A chip that takes far too long over one picture: the processor reads that one and the next ones, so the hand is not gone for the
  // seconds until the worker is given up. When the chip answers after all, it goes on.
  function patient(answer,input,stamp){
    const mine=run,ours=()=>mine===run&&!closed&&chip==="GPU";
    let over=false;
    return new Promise((done,no)=>{
      const stop=later(()=>{
        if(over||!ours())return;
        over=stuck=true;
        lates=[...lates,now()].filter(at=>now()-at<L.latesMs);
        if(lates.length>=L.lates)fail("the graphics chip kept your hand waiting");
        Promise.resolve(safe.detectForVideo(input,stamp)).then(result=>done({result,other:true}),no);
      },L.patienceMs);
      answer.then(result=>{
        stop();
        if(!over){over=true;done({result})}
        else if(ours()){stuck=false;if(phase==="watching"&&result?.ms>L.freezeMs)fail("the graphics chip froze")}
      },error=>{
        stop();
        if(!over){over=true;no(error)}else if(ours())fail("the graphics chip stopped working");
      });
    });
  }
  function detectForVideo(input,stamp){
    if(phase==="won"&&!busy()){watch();if(loaned)api.commit("GPU");tell("GPU")}
    const t0=now(),used=stuck?safe:active;
    const broke=error=>{
      if(closed||used===safe)throw error;
      // Switched off by hand meanwhile: that is not a fault of the chip.
      if(active===used)fail("the graphics chip stopped working");
      return safe.detectForVideo(input,stamp);
    };
    let result;
    try{result=used.detectForVideo(input,stamp)}catch(error){return broke(error)}
    nth++;
    if(used===gpu&&chip==="GPU"&&!hidden()){
      if(steady&&t0-steadyAt>=(phase==="watching"?L.steady.restMs:L.steady.laterMs)){steady=false;pairs=[]}
      const second=phase==="watching"&&t0-sameAt>=L.sameMs,looks=!steady&&!alongside&&nth>=pick&&seenAt!==null&&t0-seenAt<L.steady.restMs;
      if(looks)pick=nth+L.steady.every[pairs.length%L.steady.every.length];
      if(second)sameAt=t0;
      if(second||looks)sameHand(input,stamp,result,second);
    }
    if(result?.then&&used===gpu)return patient(result,input,stamp).then(got=>got.other?got.result:after(got.result,input,stamp,t0,used),broke);
    return result?.then?result.then(read=>after(read,input,stamp,t0,used),broke):after(result,input,stamp,t0,used);
  }
  function after(result,input,stamp,t0,used){
    // ms is the reading itself, as the worker timed it; a page tracker takes as long as the call did.
    const t=now(),ms=result?.ms??t-t0;
    if(closed||used!==active||chip!=="GPU"||hidden())return result;
    if(phase==="watching"&&ms>L.freezeMs){fail("the graphics chip froze");return result}
    if(!seen(result)){check(input,stamp,t);return result}
    seenAt=t;misses=0;started??=t;
    holes=holes.filter(k=>nth-k<L.holes.of);
    if(holes.length>=L.holes.most){fail("the graphics chip kept missing your hand");return result}
    tips=[...tips.slice(-1),tipOf(result.landmarks[0])];
    // A reading that the processor's own ran beside says little about how fast the chip is.
    if(!alongside){samples.push(ms);if(samples.length>20)samples.shift()}
    if(samples.length>=20&&known?.cpuMs&&middle(samples)>known.cpuMs){fail("the graphics chip became slower than the processor");return result}
    if(phase==="watching"&&t-started>=L.watchMs){phase="done";reason="faster";if(!loaned)write(remembered())}
    return result;
  }
  const words={starting:"Starting on the processor or the graphics chip, whichever is faster here.",trying:"Processor. Comparing it with the graphics chip…",
    won:"Processor. The graphics chip was faster and takes over after this stroke.",ready:"Processor. Comparing it with the graphics chip…",watching:"Graphics chip, being watched."};
  const api={
    detectForVideo,ready,
    check:how=>safe.check(how),
    get chip(){return chip},
    get picked(){return picked},
    // What this device needed for the same drawn hand, in ms, or null while nobody knows.
    get cpuMs(){return cpuMs??known?.cpuMs??null},
    get gpuMs(){return gpuMs},
    status(){
      const text=phase!=="done"?words[phase]:chip==="GPU"?"Graphics chip: faster on this device.":"Processor (safe setting)"+(reason?": "+reason+".":".");
      return {chip,phase,reason,text};
    },
    useSafe(){picked=true;loaned=false;drop();phase="done";reason="you chose it";known=null;write({chip:"CPU",reason,chosen:true});tell("")},
    // The person asks for the chip: it is compared now, and a winner takes over between two strokes. Answers "GPU" once it has, or "".
    testAgain(){
      if(closed)return Promise.resolve("");
      if(chip==="GPU")return Promise.resolve("GPU");
      picked=false;asked=true;
      return api.trial().then(got=>got&&!closed&&gpu?new Promise(done=>{phase="won";answer=done}):"");
    },
    // Answers "GPU" when the chip saw the test hand in the same place, was clearly faster, and is ready to be used; otherwise "".
    async trial(){
      // Still being compared since the start: that answer is as good.
      const early=phase==="trying"&&!loaned;
      if(early)await background;
      if(phase==="won"&&!loaned&&!closed&&!picked){loaned=true;phase="ready";return "GPU"}
      if(early||closed||picked||chip==="GPU"||["starting","trying","won"].includes(phase))return "";
      drop();loaned=true;phase="trying";reason="";known=null;
      const mine=run;
      if(!await write({trying:1,...asked&&{asked}})){if(mine===run&&!closed)fail("storage is blocked");return ""}
      if(mine!==run||closed)return "";
      // A chip that never answers must not keep whoever stops the trial waiting.
      const why=await Promise.race([prove(L.check),new Promise(done=>{quit=()=>done("gone")})]);
      if(why==="gone"||mine!==run||closed)return "";
      if(why){fail(why);return ""}
      known={cpuMs};phase="ready";
      return "GPU";
    },
    endTrial(){if(phase!=="trying")return;drop();phase="done";reason="";write(null)},
    use(want){
      if(closed)return false;
      if(want===chip)return true;
      if(!gpu)return false;
      if(want==="CPU"){run++;active=safe;chip="CPU";phase="ready"}else watch();
      return true;
    },
    // Keeps what is in use, here and for the next start, and closes the other one.
    commit(want){
      if(closed||picked)return;
      loaned=false;
      if(want==="GPU"&&chip==="GPU"){asked=true;known??={cpuMs:0};write(remembered())}
      else if(gpu){drop();phase="done";reason="";known=null;write(null)}
    },
    // An ordinary stop is not a crash: forget the unfinished try.
    close(){
      if(closed)return;
      closed=true;
      if(["starting","trying"].includes(phase)&&saved?.chip==="GPU")write({...saved,unfinished:undefined});
      else if(loaned||["starting","trying"].includes(phase))write(null);
      else if(known)write(remembered());
      drop();safe.close();tell("");
    }
  };
  return api;
}
// Where the person asked for one-hand speed, or on a device that reads slowly, one hand is followed on its own while only one is in
// view: `one` is asked for one hand, and
// `two` looks at a picture now and then for the other one. When it sees it, both are followed again, also in the middle of a
// press. Slowness has to last (a warm-up or a hiccup is not a slow device). Without a worker for each, two hands stay as they are.
export const SLOW_HANDS={slowMs:55,samples:10,warm:10,lastsMs:2000,aloneMs:1500,lookMs:200,lookLimitMs:3000,againMs:30000,tries:3,near:.2,
  // Seen on real people cut together (Zenodo 16040322): when the hand it follows goes, this tracker gives one empty reading and
  // then the next person's hand, or slides straight over when the hands touch. A real pointing palm crosses .2 of the picture
  // between two readings 6 times in 10 000.
  nearAfterGap:.15};
export function oneWhenSlow({two,makeOne,wanted=()=>false,bySpeed=true,pressing=()=>false,stranger=()=>{},now=()=>performance.now(),limits=SLOW_HANDS}){
  const L=limits,hands=result=>result?.landmarks?.length??0,mid=list=>[...list].sort((a,b)=>a-b)[Math.floor(list.length/2)];
  let one=null,using=two,making=false,failed=0,retryAt=0,closed=false,times=[],warm=0,slowSince=null,aloneSince=null;
  let looking=null,lookedAt=0,blank=0,found=false,held=null,path=null;
  const back=()=>{using=two;found=false;blank=0;times=[];warm=0;slowSince=aloneSince=null};
  async function prepare(){
    making=true;
    try{const made=await makeOne();if(closed)made.close();else one=made}
    catch(error){failed++;retryAt=now()+L.againMs;console.warn("[DEGRADED] One hand cannot be followed on its own here: "+(error?.message??error)+".")}
    making=false;
  }
  // The looking tracker answers beside the readings. If it goes silent, or a stroke is running and it does not see the hand
  // that is pressing, nothing changes under that hand.
  function look(input,stamp,t){
    if(looking){if(t-looking.at>L.lookLimitMs)back();return}
    if(t-lookedAt<L.lookMs)return;
    const job=looking={at:t};lookedAt=t;
    const done=result=>{
      if(looking===job)looking=null;
      if(closed||using!==one)return;
      const same=!held||result?.landmarks?.some(h=>Math.hypot(h[0].x-held.x,h[0].y-held.y)<L.near);
      if(hands(result)>=2&&(same||!pressing()))found=true;
      // Twice in a row it sees no hand, or only one somewhere else: the one that is followed is not there any more.
      // Once is not enough: a fast hand moves on between the two readings.
      blank=held&&hands(result)<2&&!(hands(result)&&same)?blank+1:0;
      if(blank>1)found=true;
    };
    let answer;
    try{answer=two.detectForVideo(input,stamp)}catch{looking=null;return back()}
    if(answer?.then)answer.then(done,()=>{if(looking===job)looking=null;if(using===one)back()});else done(answer);
  }
  // Whether this palm is somebody else's. Only the hand it follows is known here, so the page cannot see two and tell them apart.
  function changed(palm,t){
    const was=path;
    if(!palm){if(was)was.gap=true;return false}
    const ms=was?Math.max(1,t-was.t):1;
    path={x:palm.x,y:palm.y,t,vx:was?(palm.x-was.x)/ms:0,vy:was?(palm.y-was.y)/ms:0,gap:false};
    if(!was||!was.gap&&!pressing())return false;
    // A fast hand goes on the way it went, at up to one and a half times its speed; somebody else's hand does not. So the leap is
    // measured from the nearest place on that way, over the time that passed, missed readings included.
    const wayX=was.vx*ms*1.5,wayY=was.vy*ms*1.5,long=wayX*wayX+wayY*wayY,
      along=long?Math.min(1,Math.max(0,((palm.x-was.x)*wayX+(palm.y-was.y)*wayY)/long)):0;
    return Math.hypot(palm.x-was.x-wayX*along,palm.y-was.y-wayY*along)>(was.gap?Math.min(.25,L.nearAfterGap+Math.max(0,ms-200)*.0005):L.near); // two missed: further
  }
  function after(used,result,t0){
    const t=now();
    held=result?.landmarks?.[0]?.[0]??null;
    if(used!==using){path=null;return result}
    if(changed(held,t0)&&used===one){
      // Told before the reading is handed over, so a line ends where the first hand left it.
      found=true;stranger();
    }
    if(used===two){
      if(++warm>L.warm){times.push(result?.ms??t-t0);if(times.length>L.samples)times.shift()}
      slowSince=times.length>=L.samples&&mid(times)>L.slowMs?slowSince??t:null;
      aloneSince=hands(result)>=2?null:aloneSince??t;
    }
    return result;
  }
  return {
    get hands(){return using===two?2:1},
    check:how=>two.check(how),
    // The hand model changed: the one-hand tracker is built again with the new one.
    renew(){back();const was=one;one=null;try{was?.close()}catch{/* nothing to undo */}},
    detectForVideo(input,stamp){
      const t0=now();
      const asked=wanted();
      if(using===one&&(found||!asked&&!bySpeed))back();
      else if(using===two&&(asked||bySpeed&&slowSince!==null&&t0-slowSince>=L.lastsMs)&&aloneSince!==null&&t0-aloneSince>=L.aloneMs&&!pressing()){
        if(one){using=one;lookedAt=t0;found=false}
        else if(!making&&failed<L.tries&&t0>=retryAt)void prepare();
      }
      const used=using;
      const broke=error=>{
        if(closed||used===two)throw error;
        // The one-hand tracker is gone: both hands again, on the same picture.
        try{one?.close()}catch{/* nothing to undo */}
        one=null;failed++;retryAt=now()+L.againMs;back();
        console.warn("[DEGRADED] One hand can no longer be followed on its own: "+(error?.message??error)+".");
        return two.detectForVideo(input,stamp);
      };
      let result;
      try{result=used.detectForVideo(input,stamp)}catch(error){return broke(error)}
      // Asked after the reading, so the picture for the hand on screen goes first.
      if(used===one)look(input,stamp,t0);
      return result?.then?result.then(later=>after(used,later,t0),broke):after(used,result,t0);
    },
    close(){if(closed)return;closed=true;one?.close();two.close()}
  };
}
// A tracker in its own worker: the page only hands over a copy of the picture and takes back the points.
// One that does not load or answer in time is ended, so nothing waits for it for ever.
// The copy is made at once, not later: the camera's canvas is drawn over again, and a copy that comes when the page has time
// would wait behind the page's own work.
export function pictureOf(input){
  const width=input.videoWidth??input.width,height=input.videoHeight??input.height,canvas=pictureOf.canvas??=new globalThis.OffscreenCanvas(width,height);
  if(canvas.width!==width||canvas.height!==height){canvas.width=width;canvas.height=height}
  (pictureOf.context??=canvas.getContext("2d",{alpha:false})).drawImage(input,0,0,width,height);
  return canvas.transferToImageBitmap();
}
export const BESIDE={loadMs:30000,checkMs:20000,firstMs:10000,answerMs:2500,settled:5,lateMs:500};
export function besideChip({url,load,Worker:Kind=globalThis.Worker,copy=pictureOf,limits=BESIDE,now=()=>performance.now(),
  later=(f,ms)=>{const id=setTimeout(f,ms);return ()=>clearTimeout(id)}}){
  return new Promise((done,no)=>{
    if(!Kind||!globalThis.OffscreenCanvas)return no(new Error("no background tracking in this browser"));
    const worker=new Kind(url,{type:"module"}),waiting=[];
    let ended=null,answers=0;
    const end=error=>{if(ended)return;ended=error;worker.terminate();for(const job of waiting.splice(0)){job.stop();job.no(error)}};
    // A timer that itself comes late (the computer slept, the page was frozen) says nothing about the worker: wait once more.
    const limit=(ms,again=true)=>{
      const due=now()+ms;
      let stop=later(()=>{if(again&&now()-due>limits.lateMs)stop=limit(ms,false);else end(new Error("the background tracker did not answer"))},ms);
      return ()=>stop();
    };
    const ask=(message,ms,transfer=[])=>new Promise((yes,fail)=>{
      if(ended)return fail(ended);
      waiting.push({yes,no:fail,stop:limit(ms)});
      try{worker.postMessage(message,transfer)}catch(error){end(error)}
    });
    worker.onerror=event=>end(new Error(event.message||"the background tracker stopped"));
    worker.onmessageerror=()=>end(new Error("the background tracker sent something unreadable"));
    // The worker answers in the order it is asked.
    worker.onmessage=({data})=>{const job=waiting.shift();if(!job)return;job.stop();answers++;if(data?.error)job.no(new Error(data.error));else job.yes(data)};
    const read=async input=>{
      if(ended)throw ended;
      const picture=copy(input);
      return ask({picture},answers>limits.settled?limits.answerMs:limits.firstMs,[picture]);
    };
    ask(load,limits.loadMs).then(()=>done({
      read,
      detectForVideo:input=>read(input).then(({result,ms})=>({...result,ms})),
      check:how=>ask({check:how},limits.checkMs),
      close(){end(new Error("closed"))}
    }),error=>{end(error);no(error)});
  });
}
// The page's own tracker, off the page's thread. open() gives a worker tracker, onPage() one on the page, as it was before:
// that one is built only when there can be no worker, or when the worker dies or goes silent. say(where,why) hears which.
export async function offPage({open,onPage,say=()=>{}}){
  let side=null,page=null,closed=false,last=0;
  // The page's tracker refuses a picture stamped earlier than one before it, so it gets a clock that only goes on.
  const onPageNow=input=>page.detectForVideo(input,last=Math.max(performance.now(),last+1));
  const degrade=why=>{console.warn("[DEGRADED] Hands are tracked on the page's own thread: "+why+".");say("page",why)};
  try{side=await open();say("worker","")}catch(error){page=await onPage();degrade(error?.message??String(error))}
  const instead=async(input,stamp,error,from)=>{
    if(closed)throw error;
    // Changed for another one while it was reading: that one takes the picture.
    if(side&&side!==from)return side.detectForVideo(input,stamp);
    if(side){
      try{side.close()}catch{/* nothing to undo */}
      side=null;degrade(error?.message??String(error));
      const made=await onPage();
      if(closed){made.close();throw error}
      page=made;
    }
    if(!page)throw error;
    return onPageNow(input);
  };
  return {
    get inWorker(){return !!side},
    detectForVideo(input,stamp){
      if(page)return onPageNow(input);
      if(!side)return Promise.reject(new Error("the tracker is being built again"));
      const from=side;
      return from.detectForVideo(input,stamp).catch(error=>instead(input,stamp,error,from));
    },
    check:how=>side?side.check(how):Promise.reject(new Error("no background tracker")),
    // Another tracker in the worker's place. The old one goes on until the new one has read its first picture.
    async change(){
      const made=await open(),was=side,wasPage=page;
      if(closed){made.close();throw new Error("closed")}
      side=made;page=null;say("worker","");
      try{was?.close();wasPage?.close()}catch{/* nothing to undo */}
    },
    close(){closed=true;side?.close();page?.close()}
  };
}
// The three together, the same for every page that opens a camera. make(more) builds the tracker on the page, as before, and
// beside(more) the same one in a worker; both take settings that replace the usual ones, among them lite:true for the smaller hand
// model. settings(name) reads store.json, choose(name,value) writes it.
export async function fastTracker({make,beside,hands=2,delegate="CPU",settings=null,choose=()=>{},device="",busy,pressing,stranger,back,oneHand=()=>false,hidden,chipToo=true}){
  const read=async name=>{try{return settings?await settings(name):undefined}catch{return undefined}};
  const wanted=async name=>chipTrialWanted(await read(name));
  let where="page",why="",pair=null,auto=null,lite=await read("core.handModel")==="lite",changing=false;
  const offMain=await wanted("core.offMain"),model=()=>lite?{lite}:{},say=(a,b)=>{where=a;why=b};
  if(!offMain)why="core.offMain is off";
  const base=offMain?await offPage({open:()=>beside(model()),onPage:()=>make(model()),say}):await make(model());
  let tracker=base;
  if(base.inWorker&&hands>1&&delegate==="CPU")
    tracker=pair=oneWhenSlow({two:base,makeOne:()=>beside({...model(),numHands:1}),wanted:oneHand,bySpeed:await wanted("core.slowOneHand"),pressing,stranger});
  if(chipToo&&delegate==="CPU"&&settings){
    let saved=null;
    try{saved=JSON.parse(await read("core.autoChip"))}catch{/* nothing to undo */}
    tracker=auto=createAutoChip({safe:tracker,open:chip=>beside({delegate:chip}),trial:offMain&&await wanted("core.chipTrial"),busy,hidden,back,saved,
      keep:row=>choose("core.autoChip",row?JSON.stringify(row):""),device});
    await auto.ready;
  }
  // The smaller hand model, or the full one again, for the processor. Built and warmed beside the one in use.
  async function useModel(name){
    const want=name==="lite";
    if(want===lite)return true;
    if(!base.change)return false;
    const was=lite;
    lite=want;
    try{await base.change()}catch(error){lite=was;console.warn("[DEGRADED] The "+name+" hand model could not be used: "+(error?.message??error)+".");return false}
    pair?.renew();
    await choose("core.handModel",name);
    return true;
  }
  return {
    detectForVideo:(input,stamp)=>tracker.detectForVideo(input,stamp),
    close:()=>tracker.close(),
    auto,
    get chip(){return auto?.chip??delegate},
    // Where the readings are made now: "worker", or "page" and why.
    get place(){return auto?.chip==="GPU"?{where:"worker",why:""}:{where,why}},
    get hands(){return auto?.chip==="GPU"?hands:pair?.hands??hands},
    // For whoever offers presets: what runs now, and one call to change it while the camera goes on.
    get now(){return {chip:auto?.chip??delegate,place:this.place.where,why:this.place.why,model:lite&&auto?.chip!=="GPU"?"lite":"full",hands:this.hands,cpuMs:auto?.cpuMs??null,gpuMs:auto?.gpuMs??null}},
    // Answers false when something asked for could not be had; what was there before then goes on.
    async use({chip,model:name}={}){
      if(changing)return false;
      changing=true;
      try{
        if(name&&!await useModel(name))return false;
        if(!chip||chip===(auto?.chip??delegate))return true;
        if(!auto)return false;
        if(chip==="CPU"){auto.useSafe();return true}
        return await auto.testAgain()==="GPU";
      }finally{changing=false}
    }
  };
}
