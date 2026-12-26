// The quiz and the person's own cards, under the hand. The hand lights the part; answers are dwell targets.
import {pool,offered,choices,questions,mix} from './quiz-data.mjs';
import {keep,local} from '../store/store.mjs';
import {cardsToText,textToCards,resultsToCsv,download} from './files.mjs';

const WAYS=[['point','Find it'],['name','Name it'],['both','Both ways']];
const SOURCE='Only names that passed an outside check are asked. Scans adapted from BodyParts3D, © The Database Center for Life Science. Licensed CC BY 4.0. Nerves are our own drawing.';

export function createQuiz({model,view,dock,hide,button,el,more,bank}){
  const mine=keep('anatomy'),score=r=>`${r.right} of ${r.total}`;
  const label=r=>bank.sets.find(s=>s.key===r.quiz)?.label??r.quiz;
  const checked=new Set(bank.names),SETS=bank.sets;
  // a name is kept as listed; a few are shown shorter, so that no answer stands out by its shape
  const said=name=>(bank.shown?.[name]??name).replace(/ \(set\)$/,''); // a bracket would give the answer away
  const box=el('section','',dock);box.id='quiz';box.hidden=true;box.setAttribute('aria-live','polite');
  const count=n=>`${n} card${n===1?'':'s'}`;
  const all=()=>[...model.structures.values()];
  const part=key=>model.structures.get(key);
  const byName=name=>all().find(s=>s.standard===name);
  let before=null,want=null,way='point',picking=null;

  // while something is asked, the picture stays as asked: views, the menu and Escape are put back
  model.watch(()=>{
    if(picking&&model.state.part){const s=part(model.state.part),take=picking;picking=null;take(s);return}
    if(!model.state.quiz||!want)return;
    const same=[...model.layers.keys()].every(k=>!!model.state.on[k]===want.layers.includes(k));
    if(same&&model.state.finger===null&&model.state.part===want.part&&model.state.show===want.show)return;
    for(const k of model.layers.keys())model.state.on[k]=want.layers.includes(k);
    Object.assign(model.state,{finger:null,part:want.part,show:want.show});model.repaint();
  });
  function picture(layers,lit,show){
    want={layers,part:lit,show};
    for(const k of model.layers.keys())model.state.on[k]=layers.includes(k);
    Object.assign(model.state,{quiz:true,finger:null,part:lit,show});model.repaint();
  }
  const layersFor=s=>s.layer==='bones'?['bones']:['bones',s.layer];

  const near=s=>view.focus([s.key]);
  // the four names of "Name it" sit in the corners of the picture, far from each other and from End quiz
  const corners=el('div','',document.getElementById('stage'));corners.id='corners';corners.className='answers';corners.hidden=true;
  const clear=()=>{view.hold(false);view.targets(null);corners.replaceChildren();corners.hidden=true};
  // from the palm the pisiform covers the triquetrum and the trapezium the trapezoid, so those two are asked from the back
  const hidden=s=>s.layer==='bones'&&/triquetr|trapezoid/i.test(s.standard);
  const fromBack=s=>hidden(s)||/dorsal|back of/i.test(`${s.standard} ${s.plain}`);
  const facing=s=>view.face(fromBack(s)?'Back':'Palm');
  function enter(){
    if(box.hidden){before={on:{...model.state.on},finger:model.state.finger};box.hidden=false;hide(true);more(false)}
    clear();picking=null;
  }
  function leave(){
    clear();picking=null;want=null;box.hidden=true;hide(false);
    Object.assign(model.state,{quiz:false,show:null,finger:before.finger,part:null,on:before.on});model.repaint();
  }
  const calm=()=>{clear();want=null;Object.assign(model.state,{quiz:true,part:null,show:null});for(const k of model.layers.keys())model.state.on[k]=k==='bones';model.repaint()};
  function screen(title){box.classList.remove('asking');box.replaceChildren();el('h2',title,box);box.scrollTop=0}
  const grid=(cls='answers')=>el('div','',box,cls);

  // ---- picking a quiz
  function picker(){
    enter();calm();screen('Pick a quiz');
    const ways=grid('answers three');
    for(const [key,label] of WAYS)button(ways,label,()=>{way=key;picker()}).setAttribute('aria-pressed',String(way===key));
    const sets=grid();
    for(const set of offered(all(),SETS,checked))button(sets,`${set.label} (${set.size})`,()=>start(set));
    const foot=grid();button(foot,'Past results',history);button(foot,'Close',leave);
  }
  function start(set,only){
    enter();
    const started=new Date().toISOString(),parts=pool(all(),set,checked),list=only?mix(only):questions(parts,way),answers=[];
    let at=0;
    const ask=()=>{
      clear();
      const q=list[at],target=part(q.key);facing(target);view.hold(true); // turned for this question, then left alone
      const four=choices(target,pool(all(),SETS.find(s=>s.key===set.key),checked),view.centre);
      let done=false;
      box.classList.add('asking');box.classList.toggle('naming',q.way==='name');box.replaceChildren();box.scrollTop=0;el('p',`${set.label}, question ${at+1} of ${list.length}`,box,'src');
      el('h2',q.way==='name'?'Which part is green?':`Find: ${said(target.standard)}`,box);
      if(fromBack(target))el('p','Seen from the back of the hand.',box,'src'); // the thumb changes sides
      const marks=new Map();
      const answer=choice=>{
        if(done)return;done=true;
        const ok=choice===target;answers.push({asked:q.way==='point'?`Find: ${target.standard}`:'Which part is green?',picked:choice.standard,correct:target.standard,right:ok});
        marks.get(target.key).dataset.answer='right';marks.get(target.key).textContent='✓ '+marks.get(target.key).textContent;
        if(!ok){const m=marks.get(choice.key);m.dataset.answer='wrong';m.textContent='✗ '+m.textContent}
        if(q.way==='point')picture(want.layers,target.key,want.show);
        el('p',`${ok?'Yes.':q.way==='point'?`Not quite. That is ${said(choice.standard)}.`:'Not quite.'} ${said(target.standard)}: ${target.line}`,box);
        next.textContent=at+1<list.length?'Next':'See results';next.hidden=false;
      };
      if(q.way==='name'){
        picture(layersFor(target),target.key,target.layer==='bones'?null:new Set([target.key]));
        corners.hidden=false;
        for(const choice of four)marks.set(choice.key,button(corners,said(choice.standard),()=>answer(choice)));
        // the lit part between the answers: above and below on a tall picture, left and right on a wide one
        const b=corners.firstChild,stage=corners.parentElement,tall=stage.clientWidth<stage.clientHeight*1.1;
        view.focus([target.key],tall?{y:Math.max(...[...corners.children].map(c=>c.offsetHeight))+16}:{x:corners.offsetLeft+b.offsetLeft+b.offsetWidth+8});
      }else{
        picture(layersFor(target),null,new Set(four.map(s=>s.key)));
        view.targets(four.map(s=>s.key),key=>answer(part(key)));
        for(const s of four)marks.set(s.key,view.target(s.key));
        el('p','Hold on a letter on the hand.',box,'src');
      }
      const foot=grid('answers foot'); // End quiz keeps its own place, so a hand does not land on it where Next was
      const next=button(foot,'Next',()=>{next.disabled=true;at++;if(at<list.length)ask();else finish()});next.hidden=true;
      button(foot,'End quiz',leave);
    };
    const finish=async()=>{
      clear();box.classList.remove('asking');box.replaceChildren();el('p','Saving…',box);
      const record={quiz:set.key,set:null,started,ended:new Date().toISOString(),right:answers.filter(a=>a.right).length,total:answers.length,app_version:document.documentElement.dataset.version??null,answers};
      let result=record,kept=true;
      try{result=await mine.save('results',record)}catch(e){console.error(e);kept=false}
      results(result,set,kept);
    };
    ask();
  }

  // ---- results
  function results(result,set,kept=true){
    enter();calm();
    const right=result.answers.filter(a=>a.right),wrong=result.answers.filter(a=>!a.right);
    screen(`${score(result)} right`);
    el('p',`${label(result)} quiz, ${local(result.ended)}. ${kept?'Saved on this device.':'This browser would not save it.'}`,box,'src');
    const rows=el('div','',box,'rows');
    for(const a of wrong)el('p',`✗ ${said(a.correct)} (you picked ${said(a.picked)})`,rows,'bad');
    for(const a of right)el('p',`✓ ${said(a.correct)}`,rows);
    el('p',SOURCE,box,'src');
    const foot=grid();
    if(wrong.length&&set)button(foot,`Try the ${wrong.length} missed`,()=>start(set,wrong.map(a=>({key:byName(a.correct).key,way:a.asked.startsWith('Find:')?'point':'name'}))));
    button(foot,'Export results',()=>download(`hand-quiz-${result.ended.slice(0,19).replace(/:/g,'')}.csv`,resultsToCsv(result,label(result),result.app_version??''),'text/csv'));
    button(foot,'New quiz',picker);button(foot,'Close',leave);
  }
  async function history(){
    enter();calm();screen('Past results');
    let past=[];try{past=await mine.list('results')}catch(e){console.error(e);el('p','This browser does not keep data.',box)}
    if(!past.length)el('p','No saved quizzes yet.',box);
    const rows=el('div','',box,'rows');
    for(const r of past.slice(0,20))button(rows,`${local(r.ended)} · ${label(r)} · ${r.right}/${r.total}`,
      ()=>results(r,offered(all(),SETS,checked).find(s=>s.key===r.quiz)));
    const foot=grid();button(foot,'Back',picker);
  }
  // ---- own cards
  // only the listed fields go to the shared store, or it refuses the record
  const keepSet=({id,name,cards})=>mine.save('sets',{name,cards},id);
  async function sets(said){
    enter();calm();screen('My cards');
    if(said)el('p',said,box);
    let saved=[];try{saved=await mine.list('sets')}catch(e){console.error(e);el('p','This browser does not keep data.',box)}
    const rows=el('div','',box,'rows');
    for(const s of saved)button(rows,`${s.name} · ${count(s.cards.length)}`,()=>openSet(s));
    if(!saved.length)el('p','Make a set from parts of the hand, with your own words.',box);
    const file=el('input','',box);file.type='file';file.accept='.txt,.tsv,text/plain';file.hidden=true;
    file.addEventListener('change',async()=>{
      const f=file.files[0];if(!f)return;
      const {cards,skipped}=textToCards(await f.text(),all().map(s=>s.standard));
      if(!cards.length)return sets('No cards found: the third column must be a part name.');
      try{await keepSet({name:f.name.replace(/\.[^.]+$/,'').slice(0,400),cards})}catch(e){console.error(e);return sets('That file was not saved: too many cards, or this browser would not.')}
      sets(`Added ${count(cards.length)}${skipped?`, left out ${skipped}`:''}.`);
    });
    const foot=grid();
    button(foot,'New set',()=>openSet({name:`My set ${saved.length+1}`,cards:[]}));
    button(foot,'Import a file',()=>file.click());
    button(foot,'Close',leave);
  }
  function openSet(set){
    enter();calm();screen(set.name);
    el('p',count(set.cards.length),box,'src');
    const rows=el('div','',box,'rows');
    set.cards.forEach((c,i)=>button(rows,`✕ ${c.front} → ${c.back}`,async()=>{const cards=set.cards.filter((_,n)=>n!==i);
      try{openSet(await keepSet({...set,cards}))}catch(e){console.error(e);el('p','This browser would not save it.',box)}}));
    const foot=grid();
    button(foot,'Add a card',()=>choosePart(set));
    if(set.cards.length){button(foot,'Study',()=>study(set));button(foot,'Export set',()=>download(`${set.name}.txt`,cardsToText(set),'text/plain'))}
    button(foot,'Back',()=>sets());
  }
  function choosePart(set){
    // tap the part on the hand: the views and the menu work as usual while choosing
    want=null;Object.assign(model.state,{quiz:false,show:null,part:null,on:{...before.on}});model.repaint();
    screen('Tap a part on the hand');
    el('p','Change the view above to reach muscles or nerves. You can also find a part by name in the Menu.',box,'src');
    button(grid(),'Cancel',()=>openSet(set));
    picking=s=>writeCard(set,s);
  }
  function writeCard(set,s){
    facing(s);picture(layersFor(s),s.key,s.layer==='bones'?null:new Set([s.key]));near(s);
    screen('New card');
    const field=(label,value)=>{const l=el('label',label,box),i=el('input','',l);i.type='text';i.maxLength=400;i.value=value;return i};
    const front=field('Question','What is this?'),back=field('Answer',said(s.standard));
    const foot=grid();
    button(foot,'Save card',async()=>{
      const cards=[...set.cards,{part:s.standard,front:front.value.trim()||'What is this?',back:back.value.trim()||said(s.standard)}];
      try{openSet(await keepSet({...set,cards}))}catch(e){console.error(e);el('p','This browser would not save it.',box)}
    });
    button(foot,'Cancel',()=>openSet(set));
  }
  function study(set){
    const deck=mix(set.cards);let at=0,knew=0;
    const card=()=>{
      const c=deck[at],s=byName(c.part);facing(s);picture(layersFor(s),s.key,s.layer==='bones'?null:new Set([s.key]));near(s);
      box.replaceChildren();el('p',`${set.name}, card ${at+1} of ${deck.length}`,box,'src');el('h2',c.front,box);
      const foot=grid();
      const show=button(foot,'Show answer',()=>{
        show.remove();box.insertBefore(el('p',c.back,box),foot);const g=grid();box.insertBefore(g,foot);
        const go=ok=>{if(ok)knew++;else if(deck.filter(x=>x===c).length<2)deck.push(c);at++;if(at<deck.length)card();else done()};
        button(g,'I knew it',()=>go(true));button(g,'Again',()=>go(false));
      });
      button(foot,'Stop',()=>openSet(set));
    };
    const done=()=>{calm();screen(`Done: knew ${knew} of ${deck.length}`);const foot=grid();button(foot,'Study again',()=>study(set));button(foot,'Back',()=>openSet(set))};
    card();
  }
  return {picker,sets};
}
