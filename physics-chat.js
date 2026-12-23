(()=>{'use strict';
const topics=window.PHYSICS_0972_TOPICS||[],messages=document.getElementById('messages'),form=document.getElementById('chatForm'),input=document.getElementById('question'),attachment=document.getElementById('attachment');
const fallback="Sorry, I can't answer that question. Please ask Dr. Dalia.";
let last=null,pending=null,lastPaper=null,lastQuestion=null,ocrBusy=false;
const verifiedSchemes=window.DALIA_VERIFIED_MARK_SCHEMES||[];
const paperIndex=window.DALIA_QUESTION_PAPERS||[];
let matchedPaper=null;
function findPaper(text){
 const q=norm(text), ws=new Set(words(text));
 if(ws.size<5)return null;
 let best=null,second=0;
 for(const entry of paperIndex){
  if(!entry||!entry.questionText||!entry.questionPaperUrl)continue;
  const terms=[...new Set(words(entry.questionText))];
  if(terms.length<6)continue;
  const hits=terms.filter(w=>[...ws].some(v=>similar(v,w))).length;
  const coverage=hits/terms.length;
  if(coverage>(best?.score||0)){second=best?.score||0;best={entry,score:coverage,hits}}
  else second=Math.max(second,coverage);
 }
 return best&&best.score>=0.68&&best.hits>=6&&best.score-second>=0.08?best.entry:null;
}
function paperResult(entry,request){
 matchedPaper=entry;
 lastPaper=entry.syllabus+'/'+entry.paper+' · '+entry.year;
 lastQuestion='Question '+entry.question;
 const label=lastPaper+' · '+lastQuestion;
 const qp=entry.questionPaperUrl+(entry.questionPage?'#page='+encodeURIComponent(entry.questionPage):'');
 if(/mark\s*scheme|markscheme|marking scheme/i.test(request)){
  if(entry.markSchemeUrl&&/^https:\/\//.test(entry.markSchemeUrl)){
   return {text:label+'\n\nQuestion paper: '+qp+'\n\nVerified mark scheme: '+entry.markSchemeUrl+(entry.markSchemePage?'#page='+encodeURIComponent(entry.markSchemePage):''),src:'Academy-indexed question paper and mark scheme. Verify PDF provenance.'};
  }
  return {text:label+'\n\nQuestion paper: '+qp+'\n\nThe matching mark-scheme PDF is not yet indexed. Please ask Dr. Dalia.',src:'Indexed question paper; mark scheme not verified.'};
 }
 let topic=rank(entry.questionText);
 return {text:label+'\n\nMatching question paper: '+qp+(topic?'\n\nRelevant revision explanation:\n'+topic.notes:'\n\nI found the question paper, but I cannot reliably derive a complete answer from the available notes. Please ask Dr. Dalia.'),src:'Question paper indexed by the academy; explanation is not official marking guidance.'};
}
 // Only administrator-verified PDF URLs.
const norm=s=>String(s||'').toLowerCase().replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const stop=new Set('a an the i you we it is are am was were be been to from of on in for and or what why how can could would should please explain tell me about does do did give with this that these those my your its as by at more some very much question answer physics topic simple simply again detail details example examples'.split(' '));
const stem=w=>w.endsWith('ies')?w.slice(0,-3)+'y':w.endsWith('ing')&&w.length>6?w.slice(0,-3):w.endsWith('s')&&w.length>4?w.slice(0,-1):w;
const dist=(a,b)=>{if(Math.abs(a.length-b.length)>2)return 3;let row=Array.from({length:b.length+1},(_,i)=>i);for(let i=1;i<=a.length;i++){let n=[i];for(let j=1;j<=b.length;j++)n[j]=Math.min(n[j-1]+1,row[j]+1,row[j-1]+(a[i-1]===b[j-1]?0:1));row=n}return row[b.length]};
const similar=(a,b)=>{a=stem(a);b=stem(b);return a===b||(a.length>=4&&b.length>=4&&dist(a,b)<=(Math.min(a.length,b.length)>=8?2:1))};
const words=s=>norm(s).split(' ').filter(w=>w.length>2&&!stop.has(w));
const contains=(w,s)=>norm(s).split(' ').some(v=>similar(w,v));
function bubble(content,who,source,img){let el=document.createElement('div');el.className='msg '+who;if(img){let photo=document.createElement('img');photo.src=img;photo.alt='Question photo';el.appendChild(photo)}let body=document.createElement('span');body.textContent=content;el.appendChild(body);if(source){let foot=document.createElement('div');foot.className='source';foot.textContent=source;el.appendChild(foot)}messages.appendChild(el);messages.scrollTop=messages.scrollHeight;return el}
function rank(q){let ws=words(q);if(!ws.length)return null;let ranked=topics.map(t=>{let score=0,hit=0;for(let w of ws){let s=0;if(contains(w,t.title))s=12;else if((t.keywords||[]).some(k=>contains(w,k)))s=9;else if(contains(w,t.notes))s=2;else if(contains(w,t.formula))s=1;if(s){score+=s;hit++}}return{t,score,hit}}).sort((a,b)=>b.score-a.score);let b=ranked[0];if(!b||b.score<8||(ws.length>2&&b.hit/ws.length<.30))return null;if(ranked[1]&&b.score===ranked[1].score&&b.score<15)return null;return b.t}
function detect(q){
 let m=q.match(/\b(?:question|q|fig(?:ure)?\.?|^|\n)\s*(\d{1,2})\s*(?:\(?([a-h])\)?)?\s*(?:\(?([ivx]{1,4})\)?)?/im);
 if(!m)return null;
 return 'Question '+m[1]+(m[2]?'('+m[2].toLowerCase()+')':'')+(m[3]?'('+m[3].toLowerCase()+')':'');
}
function paper(q){let m=q.match(/\b(0(?:625|972))\s*\/\s*([1-6][1-3])\b/i);let yr=q.match(/\b(20\d{2})\b/);return m?m[1]+'/'+m[2]+(yr?' · '+yr[1]:''):null}
function verifiedScheme(){
 if(!lastPaper)return null;
 let match=lastPaper.match(/(0(?:625|972))\/(\d{2})\s*·\s*(20\d{2})/);
 if(!match)return null;
 return verifiedSchemes.find(s=>s.syllabus===match[1]&&s.paper===match[2]&&String(s.year)===match[3]&&/^https:\/\//.test(s.url));
}
function reply(q){let n=norm(q);let match=findPaper(q);if(match)return paperResult(match,q);let found=detect(q),p=paper(q);if(found)lastQuestion=found;if(p)lastPaper=p;
if(/^(hi|hello|hey|good morning|good evening)$/.test(n))return {text:'Hello! Send a Cambridge Physics question or a photo, and I will try to explain it.',src:''};
if(/\b(mark scheme|markscheme|marking scheme|ms pdf)\b/.test(n)){
 if(matchedPaper&&matchedPaper.markSchemeUrl&&/^https:\/\//.test(matchedPaper.markSchemeUrl)){
  return paperResult(matchedPaper,'mark scheme');
 }

 let label=[lastPaper,lastQuestion].filter(Boolean).join(' · ');
 let term=[lastPaper||'Cambridge Physics 0625 0972',lastQuestion||'',q.match(/\b(?:May\/?June|Oct\/?Nov|Feb\/?Mar|MJ|ON|FM)\b/i)?.[0]||'', 'official mark scheme PDF'].filter(Boolean).join(' ');
 let verified=verifiedScheme();
 if(verified){let page=verified.pages?.[lastQuestion]||verified.page;let url=verified.url+(page?'#page='+encodeURIComponent(page):'');return{text:(label?label+'\n\n':'')+'Verified mark-scheme PDF: '+url+'\n\nPlease check the question number on the PDF page.',src:'Verified link provided by academy index; PDF belongs to the publisher.'}}
 let url='https://www.google.com/search?q='+encodeURIComponent(term);
 return{text:(label?label+'\n\n':'')+'I cannot verify an official Cambridge mark-scheme PDF for this question from the built-in archive. Use the search link below to locate the exact paper; check the session, year, variant and question number. If you provide a verified PDF link and page, I can help you open it at that page.\n\nSearch for the matching mark scheme: '+url,src:'Search link only — not a verified Cambridge PDF.'}
}
let follow=/\b(explain again|simpler|more simply|another example|what about that|why is that|more detail|repeat|formula for that)\b/.test(n);
let t=follow&&last?last:rank(q);if(!t)return{text:fallback,src:''};last=t;
let label=found?found+'\n\n':'';let isFormula=/\b(formula|equation|calculate|relationship|rule)\b/.test(n),isExample=/\b(give me a practice|quiz me|practice question|test me)\b/.test(n);
let text;if(isExample)text=label+t.title+' — practice question:\n'+t.question+'\n\nAsk for the answer when ready.';
else if(isFormula)text=label+t.title+'\n\nExplanation:\n'+t.notes+'\n\nRelevant equation(s): '+(t.formula||'Not provided in these notes.');
else text=label+t.title+'\n\nExplanation:\n'+t.notes+(t.formula?'\n\nEquation: '+t.formula:'')+'\n\nCambridge-style revision points:\n'+(t.points||[]).map((p,i)=>(i+1)+'. '+p).join('\n');
if(/\b(gravit|free fall|weight|falling|acceleration due to gravity)\b/.test(n)||/\b(gravit)/.test(norm(t.title)))text+='\n\nDefault gravitational field strength: g = 9.8 N/kg (9.8 m/s²). If the original exam question explicitly gives a different value, use its stated value for that calculation.';
return{text,src:'Independent Physics revision notes — not an official Cambridge mark scheme.'}}
function clearPending(){if(pending){URL.revokeObjectURL(pending.url);pending=null}attachment.replaceChildren();attachment.hidden=true}
function showPending(file){clearPending();if(!file||!file.type.startsWith('image/'))return;if(file.size>12*1024*1024){bubble('Please choose an image smaller than 12 MB.','bot');return}pending={file,url:URL.createObjectURL(file)};let im=document.createElement('img');im.src=pending.url;im.alt='Selected photo';let label=document.createElement('span');label.textContent='Photo ready to send';let remove=document.createElement('button');remove.textContent='Remove';remove.type='button';remove.onclick=clearPending;attachment.append(im,label,remove);attachment.hidden=false}
document.getElementById('cameraBtn').onclick=()=>document.getElementById('cameraInput').click();document.getElementById('galleryBtn').onclick=()=>document.getElementById('galleryInput').click();
for(let id of ['cameraInput','galleryInput'])document.getElementById(id).onchange=e=>{showPending(e.target.files[0]);e.target.value=''};
async function rotatedImage(file,angle,enhance){
 const bitmap=await createImageBitmap(file);const w=bitmap.width,h=bitmap.height;
 const scale=Math.min(2,Math.max(1,1800/Math.max(w,h)));
 const swap=angle%180!==0;const canvas=document.createElement('canvas');canvas.width=Math.round((swap?h:w)*scale);canvas.height=Math.round((swap?w:h)*scale);
 const ctx=canvas.getContext('2d',{willReadFrequently:true});ctx.translate(canvas.width/2,canvas.height/2);ctx.rotate(angle*Math.PI/180);ctx.drawImage(bitmap,-w*scale/2,-h*scale/2,w*scale,h*scale);bitmap.close();
 if(enhance){const im=ctx.getImageData(0,0,canvas.width,canvas.height);const d=im.data;for(let i=0;i<d.length;i+=4){let y=.299*d[i]+.587*d[i+1]+.114*d[i+2];let v=Math.max(0,Math.min(255,(y-125)*1.5+145));d[i]=d[i+1]=d[i+2]=v}ctx.putImageData(im,0,0)}
 return canvas;
}
async function readPhoto(file,T,status){
 // Optional academy-hosted PaddleOCR endpoint. Never send photos to an unknown service.
 const endpoint=window.DALIA_OCR_ENDPOINT;
 if(endpoint){
  const url=new URL(endpoint,location.href);
  if(url.protocol!=='https:'&&url.hostname!=='localhost')throw Error('OCR endpoint must use HTTPS');
  status.querySelector('span').textContent='Reading photo with academy OCR…';
  const data=new FormData();data.append('file',file,file.name||'question.jpg');
  const controller=new AbortController();const timeout=setTimeout(()=>controller.abort(),25000);
  try{
   const res=await fetch(url.toString(),{method:'POST',body:data,signal:controller.signal,credentials:'omit'});
   if(!res.ok)throw Error('OCR service unavailable');
   const obj=await res.json();
   if(typeof obj.text!=='string')throw Error('Invalid OCR result');
   return {text:obj.text,confidence:Number(obj.confidence)||70,quality:70};
  }finally{clearTimeout(timeout)}
 }

 let best={text:'',confidence:0,quality:0};
 // Try upright and sideways orientations. Stop early for clearly readable text.
 for(const angle of [0,90,270,180]){
  status.querySelector('span').textContent='Reading photo ('+angle+'°)…';
  let canvas=await rotatedImage(file,angle,angle!==0);
  let result=await T.recognize(canvas,'eng');
  let text=(result.data.text||'').trim();let confidence=result.data.confidence||0;
  // Prefer recognisable physics sentences over random OCR fragments.
  let readable=(text.match(/\b(?:spring|force|mass|weight|energy|speed|velocity|acceleration|distance|time|current|voltage|resistance|power|temperature|pressure|density|momentum|wave|light|magnetic|electric|diagram|figure|question|calculate|explain|state|describe)\b/gi)||[]).length;
  let quality=(confidence*.65+Math.min(100,readable*14)*.35)*Math.min(1,text.length/90);
  if(quality>best.quality)best={text,confidence,quality};
  canvas.width=canvas.height=0;
  if(best.confidence>=82&&best.text.length>=130&&quality>=75)break;
 }
 return best;
}
let ocrPromise=null;function loadOCR(){if(window.Tesseract)return Promise.resolve(window.Tesseract);if(ocrPromise)return ocrPromise;ocrPromise=new Promise((resolve,reject)=>{let s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js';s.onload=()=>resolve(window.Tesseract);s.onerror=()=>reject(Error('OCR unavailable'));document.head.appendChild(s)});return ocrPromise}
async function send(){if(ocrBusy)return;let q=input.value.trim(),photo=pending;if(!q&&!photo)return;let intro=messages.querySelector('.intro');if(intro)intro.remove();input.value='';pending=null;attachment.replaceChildren();attachment.hidden=true;let img=photo?photo.url:null;let sent=bubble(q||'Photo question', 'user','',img);if(photo){ocrBusy=true;document.getElementById('send').disabled=true;let status=bubble('Reading the photo…','bot');try{let T=window.DALIA_OCR_ENDPOINT?null:await loadOCR(),result=await readPhoto(photo.file,T,status);let extracted=result.text;let confidence=result.confidence;status.remove();if(extracted.length<18||confidence<25){bubble('I could not identify enough text to solve this safely. Try a closer photo with the question and diagram fully visible.','bot')}else{// Preserve the student's request first, then extracted question content.
 let cleaned=extracted.split(/\n/).map(x=>x.trim()).filter(x=>x.length>=9&&((x.match(/[a-z]/gi)||[]).length/Math.max(1,x.length))>.48).join(' ');
 let r=reply((q?q+'\n':'')+cleaned);if(r.text===fallback)bubble('I can recognise parts of the question, but cannot determine a reliable answer from the available notes. Please ask Dr. Dalia.\n\nRecognised words: '+cleaned.slice(0,240),'bot');else bubble(r.text,'bot',r.src)}}catch(e){status.remove();bubble('I could not read the image on this device. Please type the question or try again with a clearer photo.','bot')}finally{ocrBusy=false;document.getElementById('send').disabled=false;URL.revokeObjectURL(photo.url);sent.querySelector('img')?.remove()}return}let r=reply(q);bubble(r.text,'bot',r.src)}
form.addEventListener('submit',e=>{e.preventDefault();send()});input.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();form.requestSubmit()}});document.querySelectorAll('[data-q]').forEach(b=>b.addEventListener('click',()=>{input.value=b.dataset.q;send()}));document.getElementById('clear').addEventListener('click',()=>{last=null;lastPaper=null;lastQuestion=null;matchedPaper=null;clearPending();messages.innerHTML='<div class="intro"><div class="orb">⚛</div><h1>New conversation</h1><p>Ask me a Physics question.</p></div>'});window.addEventListener('pagehide',clearPending);
})();