// The files a person takes away. Cards use Anki's text import format (tab separated, '#' header lines),
// so a set opens in Anki too: https://docs.ankiweb.net/importing/text-files.html
const cell=v=>{const s=String(v??'');return /["\t\r\n]/.test(s)?`"${s.replace(/"/g,'""')}"`:s};
const tag=part=>part.trim().replace(/ /g,'_');

export const cardsToText=set=>['#separator:tab','#html:false','#columns:Front\tBack\tPart','#tags column:3',
  ...set.cards.map(c=>[c.front,c.back,tag(c.part)].map(cell).join('\t'))].join('\n')+'\n';

/** Reads our own file or any tab separated one with the part's standard name in the third column. */
export function textToCards(text,parts){
  const rows=[];let row=[],value='',quoted=false;
  for(let i=0;i<text.length;i++){
    const c=text[i];
    if(quoted){if(c!=='"')value+=c;else if(text[i+1]==='"'){value+='"';i++}else quoted=false}
    else if(c==='"'&&!value)quoted=true;
    else if(c==='\t'){row.push(value);value=''}
    else if(c==='\n'){row.push(value);rows.push(row);row=[];value=''}
    else if(c!=='\r')value+=c;
  }
  if(value||row.length){row.push(value);rows.push(row)}
  const known=new Map(parts.map(p=>[tag(p),p])),cards=[];let skipped=0;
  for(const r of rows){
    if(!r.length||(r.length===1&&!r[0])||r[0].startsWith('#'))continue;
    const part=known.get(tag(r[2]??''));
    if(part&&r[0])cards.push({front:r[0].slice(0,400),back:(r[1]??'').slice(0,400),part});else skipped++;
  }
  return {cards,skipped};
}

const quote=v=>{let s=String(v??'');if(/^[=+\-@]/.test(s))s="'"+s;return /[",\r\n]/.test(s)?`"${s.replace(/"/g,'""')}"`:s};
export const resultsToCsv=(result,set,version='')=>['question,right_answer,your_answer,correct,quiz,finished_utc,app_version',
  ...result.answers.map(a=>[a.asked,a.correct,a.picked,a.right?'yes':'no',set,result.ended,version].map(quote).join(','))].join('\n')+'\n';

export function download(name,text,type){
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type}));a.download=name;document.body.append(a);a.click();a.remove();
  setTimeout(()=>URL.revokeObjectURL(a.href),10000);
}
