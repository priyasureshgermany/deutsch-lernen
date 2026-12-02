/* Modelltests for A1 and B1: a whole exam, every Teil with its own clock,
   marked like the real one, with the right answer and the reason for every
   mistake.

   Time: each Teil has part.time minutes (the real section time split up). Its
   clock runs only while that Teil is open; when it reaches 0 the Teil is handed
   in and the next one opens. ⏸ stops the clock and covers the questions;
   leaving the test (✕, another app, the phone closing the page) pauses it too,
   so no time is lost while away.

   A page calls  Pruefung({...})  once and gets an entry card (and a button).

   Options
     mount   element the overlay goes in (the section's main)
     level   "A1" | "B1" – also the storage key
     tests   [{id, title, sub, sections:[{id, de, en, time (minutes),
               parts:[part …]}]}]
     scale   {factor, max, pass, rawLabel, note}
             points shown = raw × factor; passed from scale.pass shown points
     rate()  speaking rate of the page (Tempo)

   A part is {t, intro, type, per, text?, audio?, plays?, items:[…]}:
     mc       item {q, o:[…], a: index}            a), b), c) …
     rf       item {q, a: true|false}               Richtig / Falsch
     match    part.list:[…] (a, b, …), part.x (allow "x");
              item {q, text?, a: index | -1 for x}
     gapmc    part.text with (n); item {n, o:[…], a: index}
     gapbank  part.text with (n), part.list:[…]; item {n, a: index}
     form     part.text; item {q, a:[accepted …]} or {q, o:[…], a: index}
     write    {task, points:[…], words, model, crit:"a1"|"b1"} – evaluated by
              schreiben.js (points, letter form, LanguageTool); every
              rating can be changed on the result page
     speak    {max, turns:[{who, say} | {you, key:[[regex,label]…], min, model}]}
              virtual partners speak their turns; on "you" turns the learner
              records (microphone + speech recognition where the phone has it);
              each answer is rated automatically from the transcript (words +
              keywords) and the rating can be changed on the result page
   item.audio / part.audio: a recording ("Name: line" lines get voices);
   part.plays: how often it may be played. item.why: the reason. */
(function(){
const esc=s=>String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
const fill=s=>window.Me&&Me.fill?Me.plain(Me.fill(String(s))):String(s);
const T=s=>esc(fill(s));
const L="abcdefghijklmnopqrstuvwxyz";
const num=x=>String(Math.round(x*10)/10).replace(".",",");
const ICON='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3h6v1"/><path d="M8.5 13l2.5 2.5 4.5-5"/></svg>';
const store={get(k){try{return JSON.parse(localStorage.getItem(k)||"null")}catch(e){return null}},
 set(k,v){try{v==null?localStorage.removeItem(k):localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};

/* Writing: the criteria the result page asks you to tick. */
const CRIT={
 a1:{max:10,rows:p=>p.points.map((x,i)=>({id:"p"+i,label:x,opts:[[3,"vollständig und verständlich"],[1.5,"teilweise"],[0,"fehlt"]]})).concat([{id:"ag",label:"Anrede und Gruß",opts:[[1,"ja"],[0,"nein"]]}])},
 b1:{max:45,rows:p=>[{id:"lp",label:"Leitpunkte behandelt",check:p.points},
  {id:"k2",label:"Kommunikative Gestaltung (Anrede, Einleitung, Schluss, Gruß, Sätze verbunden, passendes Register)",opts:[[15,"A – ganz angemessen"],[10,"B – weitgehend"],[5,"C – kaum"],[0,"D – nicht"]]},
  {id:"k3",label:"Formale Richtigkeit (Grammatik, Wortschatz, Rechtschreibung)",opts:[[15,"A – kaum Fehler"],[10,"B – einige Fehler, gut verständlich"],[5,"C – viele Fehler"],[0,"D – kaum verständlich"]]}]}};
/* sa: the learner's own ratings, auto: schreiben.js's (the learner's win) */
function writeScore(p,sa,auto){const c=CRIT[p.crit||"a1"],v=Object.assign({},auto||{},sa||{});let s=0,all=true;
 /* telc: all four Leitpunkte = A (15), three = B (10), two = C (5), fewer = D (0) */
 c.rows(p).forEach(r=>{if(r.check){const n=r.check.filter((_,i)=>v[r.id+i]).length;s+=[0,0,5,10,15][Math.min(n,4)]}
  else if(v[r.id]==null)all=false;else s+=+v[r.id]});
 return all?Math.min(s,c.max):null}

function Pruefung(o){
 const K="dl:test:"+o.level.toLowerCase(),RUN=K+":run",RES=K+":res";
 /* B1 became the DTZ format: runs and results of the old telc-B1 tests no longer fit – start fresh once */
 if(o.scale.dtz&&store.get(K+":fmt")!=="dtz"){store.set(RUN,null);store.set(RES,null);o.tests.forEach(t=>{store.set(K+":last:"+t.id,null);store.set(RUN+":"+t.id,null)});store.set(K+":fmt","dtz")}
 const ov=document.createElement("div");ov.className="tz";ov.hidden=true;ov.setAttribute("role","region");ov.setAttribute("aria-label","Modelltest");
 ov.innerHTML=`<div class="tz-top"><b class="tz-title"></b><span class="tz-time" hidden></span><span class="sp"></span><button type="button" class="tz-pause" aria-label="Pause" title="Pause" hidden>❚❚</button><button type="button" class="tz-x" aria-label="Schließen">✕</button></div><div class="tz-body"></div><div class="tz-dock" hidden></div>`;
 o.mount.appendChild(ov);
 /* A part's tabs and its „abgeben“ live in a bar at the bottom, within reach
    of the thumb; the clock, ❚❚ and ✕ stay at the top. Each time the body is
    drawn they move down there; anything else empties the bar. */
 const dockEl=ov.querySelector(".tz-dock");
 function dock(){dockEl.textContent="";const t=body.querySelector(".tz-tabs"),h=body.querySelector('[data-go="handin"]');
  /* the pressed tab already says which part: the button only says „Abgeben“ */
  if(t)dockEl.appendChild(t);if(h){h.setAttribute("aria-label",h.textContent.replace(" ›",""));h.textContent="Abgeben ›";dockEl.appendChild(h.closest(".tz-row")||h)}
  dockEl.hidden=!dockEl.children.length}
 const body=ov.querySelector(".tz-body"),title=ov.querySelector(".tz-title"),clock=ov.querySelector(".tz-time"),pauseB=ov.querySelector(".tz-pause"),xB=ov.querySelector(".tz-x");
 new MutationObserver(dock).observe(body,{childList:true});
 const button=document.createElement("button");button.type="button";button.className="tz-open";
 button.title="Modelltest mit Punkten";button.setAttribute("aria-label","Modelltest mit Punkten");button.innerHTML=ICON+"<span>Test</span>";
 /* The entry: a small pill next to the exam's name, apart from the practice tools. */
 const entry=document.createElement("button");entry.type="button";entry.className="tz-entry";
 /* a white exam sheet with a gold star, on a colourful pill */
 entry.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="2.5" width="13" height="17.5" rx="2.4" fill="#fff"/><path d="M7 7.5h6M7 11h6M7 14.5h3.5" stroke="#9333ea" stroke-width="1.7" stroke-linecap="round" fill="none"/><path d="M17.5 11.6l1.45 2.95 3.25.47-2.35 2.29.56 3.24-2.91-1.53-2.91 1.53.56-3.24-2.35-2.29 3.25-.47z" fill="#fde047" stroke="#c2410c" stroke-width=".7" stroke-linejoin="round"/></svg><span>Test</span>`;
 /* small, next to the exam's name; amber with a dot while a test is paused */
 const label=()=>{const r=o.tests.map(t=>store.get(RUN+":"+t.id)).find(x=>x&&x.si!=null),
  t=r?`Modelltest pausiert: ${test(r.tid).title} – weitermachen`:`Modelltests: ${o.tests.length} Prüfungen mit Zeit und Punkten`;
  entry.classList.toggle("paused",!!r);entry.title=t;entry.setAttribute("aria-label",t)};
 let run=null,timer=0,view="home";
 /* from: "start" when the app's start page opened the tests – leaving them
    goes back there, never to the practice page underneath. reviewFrom: the
    page the Auswertung was opened from, so ‹ returns there. */
 let from="",reviewFrom="home";
 const test=id=>o.tests.find(t=>t.id===id);
 /* Every test keeps its own progress (RUN:<id>) until all its Prüfungsteile are done,
    so you can do Hören today and Lesen another day – in any test, in any order.
    CUR remembers the test that was open last. */
 const CUR=K+":cur",runOf=id=>store.get(RUN+":"+id),lastOf=id=>store.get(K+":last:"+id);
 {const old=store.get(RUN);if(old&&test(old.tid)){store.set(RUN+":"+old.tid,old);store.set(CUR,old.tid)}store.set(RUN,null)}
 const save=()=>{if(run){store.set(RUN+":"+run.tid,run);store.set(CUR,run.tid)}};
 /* Hören, Lesen, Schreiben, Sprechen each have a colour (test.css --sk-*) */
 const skOf=sec=>{const s=(sec.id||"")+" "+sec.de;return /h(ö|oe)r/i.test(s)?"hoeren":/sprech|mündl/i.test(s)?"sprechen":/schreib|schriftl/i.test(s)?"schreiben":/les/i.test(s)?"lesen":""};
 const tint=sec=>{if(sec)ov.dataset.sk=skOf(sec);else delete ov.dataset.sk};
 /* where a test stands: per Prüfungsteil "done" | "now" (paused inside) | "" */
 function stateOf(t){const r=runOf(t.id),l=lastOf(t.id);
  const st=t.sections.map((_,i)=>r?(r.secDone&&r.secDone[i]?"done":r.si===i?"now":""):l&&(!l.taken||l.taken.includes(i))?"done":"");
  return {run:r,last:l,st,n:st.filter(x=>x==="done").length,all:st.every(x=>x==="done"),begun:!!r||!!l}}
 const toShell=on=>{try{if(parent!==window)parent.postMessage({dlCards:on},location.origin)}catch(e){}};
 /* the app switched tabs: away → pause the clock; back and still open → full screen again */
 /* the app's start page: „Test“ */
addEventListener("message",e=>{if(e.origin===location.origin&&e.data&&e.data.dlTest){from=e.data.dlTest;open()}});
addEventListener("message",e=>{if(e.origin!==location.origin||!e.data||!("dlShown" in e.data))return;
  if(!e.data.dlShown){if(!ov.hidden&&view==="section")pause(true)}else if(!ov.hidden)toShell(true)});
 const ans=(si,p,i)=>run.ans[si+"."+p+"."+i];

 /* ---- speech: a recording plays a set number of times ---- */
 const synth=window.speechSynthesis;let speaking=null;
 function voices(){if(!synth)return[];const v=synth.getVoices().filter(x=>x.lang&&x.lang.toLowerCase().startsWith("de"));
  const pref=["premium","enhanced","natural","google","anna","helena","katja","markus","yannick","petra","martin"];
  return v.sort((a,b)=>{const f=n=>{const i=pref.findIndex(p=>n.name.toLowerCase().includes(p));return i<0?99:i};return f(a)-f(b)})}
 if(synth){synth.getVoices();synth.addEventListener&&synth.addEventListener("voiceschanged",()=>synth.getVoices())}
 function stopAudio(){if(window.Speak)Speak.stop();else if(synth)synth.cancel();if(speaking){speaking.classList.remove("on");speaking=null}}
 /* speak.js reads it sentence by sentence and never hangs; done(false) = nothing was heard */
 function play(btn,text,done){if(!synth||!window.Speak){btn.textContent="Kein Ton auf diesem Gerät";done&&done(false);return}
  stopAudio();const vs=voices(),spk={};let k=0;speaking=btn;btn.classList.add("on");
  const pieces=String(text).split("\n").map(s=>s.trim()).filter(Boolean).map(t=>{let v=vs[0]||null;const m=t.match(/^([A-Za-zÄÖÜäöüß. ]{2,24}):\s*(.+)$/);
   if(m){if(!(m[1] in spk))spk[m[1]]=k++;v=vs[spk[m[1]]%Math.max(vs.length,1)]||v;t=m[2]}
   return {text:fill(t),voice:v,lang:"de-DE",rate:o.rate?o.rate():1}});
  Speak.run(pieces,{onend:ok=>{if(speaking===btn){btn.classList.remove("on");speaking=null}done&&done(ok)}})}
 function playBtn(key,plays){const used=run.plays[key]||0,left=Math.max(0,plays-used);
  return `<button type="button" class="tz-play" data-play="${key}"${left?"":" disabled"}>▶ Abspielen <small>${left?`noch ${left}×`:"schon gehört"}</small></button>`}

 /* ---- screens ---- */
 const pk=(si,j)=>si+"."+j;
 function partMs(si,j){const sec=test(run.tid).sections[si],p=sec.parts[j];return (p.time||sec.time/sec.parts.length)*60000}
 const fmt=ms=>{ms=Math.max(0,ms);const m=Math.floor(ms/60000),x=Math.floor(ms/1000)%60;return m+":"+String(x).padStart(2,"0")};
 const tabName=p=>p.tab||p.t.split(" – ")[0];
 /* the run of test id, picked up where it was – or rebuilt from a partial result */
 function load(id){let r=runOf(id);
  if(r&&r.deadline!==undefined)r=null;   /* a run from the one-clock version */
  if(!r){const l=lastOf(id);if(!l)return null;const t=test(id);
   r={tid:id,secDone:{},sp:{},si:null,cur:0,left:{},done:{},t0:null,paused:false,ans:Object.assign({},l.ans),plays:{},sa:{},begun:new Date().toISOString()};
   t.sections.forEach((_,i)=>{if(!l.taken||l.taken.includes(i))r.secDone[i]=true})}
  if(!r.secDone){r.secDone={};for(let i=0;i<(r.next||0);i++)r.secDone[i]=true}
  if(!r.sp)r.sp={};return r}
 function open(){toShell(true);document.body.classList.add("testing");ov.hidden=false;run=null;
  const c=store.get(CUR),r=c&&test(c)?runOf(c):null;
  if(r&&r.si!=null){run=load(c);run.t0=null;run.paused=true;save();showPause();return}home()}
 function resume(id){run=load(id);if(!run){start(id);return}save();label();
  if(run.si!=null){run.t0=null;run.paused=true;save();showPause()}else choose()}
 function restart(id){store.set(RUN+":"+id,null);store.set(K+":last:"+id,null);
  const all=store.get(RES)||{};delete all[id];store.set(RES,all);start(id)}
 function close(){if(view==="section")pause(true);stopAudio();clearInterval(timer);ov.hidden=true;document.body.classList.remove("testing");toShell(false);label();
  if(from==="start")try{parent.postMessage({dlBackToStart:true},location.origin)}catch(e){}from=""}
 /* ✕ / ‹ goes one page back: a running Teil → its pause page → all tests;
    a Teil's intro or the Auswertung → the test's page → all tests; only from
    all tests does it leave the tests. */
 function up(){
  if(view==="section"){pause();return}
  if(view==="pause"){home();return}
  if(view==="intro"){choose();return}
  if(view==="review"){reviewFrom==="choose"&&run?choose():home();return}
  if(view==="choose"){home();return}
  close()}
 function setTop(t,showClock){title.textContent=t;clock.hidden=!showClock;pauseB.hidden=!showClock;
  /* all tests: ✕ leaves; every other page: ‹ one page back */
  const top=view==="home";xB.textContent=top?"✕":"‹";xB.setAttribute("aria-label",top?"Schließen":"Zurück");xB.title=top?"Schließen":"Zurück"}
 /* the mark of one Prüfungsteil for the chips: "15 / 20" or the DTZ level */
 function chipMark(s,i){const x=s&&s.rows.find(r=>r.si===i);if(!x)return "";return x.pend?"noch bewerten":num(x.a)+"/"+num(x.m)+(x.lv?" · "+x.lv:x.ok?" ✓":"")}
 function home(){view="home";clearInterval(timer);tint(null);setTop("Modelltests "+o.level,false);
  /* a run from before results were kept per Prüfungsteil: write its result now */
  o.tests.forEach(t=>{const r=runOf(t.id);if(r&&r.secDone&&Object.values(r.secDone).some(Boolean)&&!lastOf(t.id)){run=load(t.id);record()}});run=null;
  body.innerHTML=`<div class="tz-pad"><p class="tz-lead">Eine ganze Prüfung wie im echten Test. <b>Jeder Teil hat seine eigene Zeit</b> – die Uhr läuft nur für den Teil, den du gerade bearbeitest; ist sie um, wird der Teil abgegeben. Mit <b>❚❚</b> pausierst du jederzeit. <b>Du musst nicht alles auf einmal machen:</b> mach z. B. nur Hören und die anderen Teile später – jeder Test merkt sich, was du schon gemacht hast.</p>
   <div class="tz-legend"><span>✓ fertig</span><span>● pausiert</span><span>○ noch offen</span></div>
   ${LEVELS.map(([lv,name,desc])=>{const ts=o.tests.filter(t=>(t.level||"mittel")===lv);if(!ts.length)return "";
    return `<h3 class="tz-lvh lv-${lv}"><span class="tz-lv-b">${name}</span><small>${desc}</small></h3>`+ts.map(card).join("")}).join("")}
   <p class="tz-note">${esc(o.scale.note)}</p></div>`;body.scrollTop=0}
 /* Leicht → Mittel → Schwer: the order to work through the tests */
 const LEVELS=[["leicht","Leicht","zum Einstieg – kürzere Texte, die Antwort steht meist direkt im Text"],
  ["mittel","Mittel","wie in der echten Prüfung"],
  ["schwer","Schwer","längere Texte, Antworten mit anderen Worten, Fallen – wenn du sicher sein willst"]];
 const lvName=t=>(LEVELS.find(l=>l[0]===(t.level||"mittel"))||LEVELS[1])[1];
 function card(t){const S=stateOf(t);let s=null;
    if(S.last)try{s=score(S.last)}catch(e){}   /* scored again from the saved answers, so a changed scale shows right */
    const cls=S.all?"fin":S.begun?"wip":"";
    const status=S.all?"Fertig":S.run&&S.run.si!=null?`In Arbeit – pausiert in ${esc(short(t.sections[S.run.si]))}`:S.begun?`In Arbeit – ${S.n} von ${t.sections.length} Prüfungsteilen fertig`:"Noch nicht begonnen";
    const total=S.all&&s?(s.dtz?`Gesamtergebnis: <b>${s.lvl?esc(s.lvl):"noch offen"}</b>`:`<b>${num(s.pts)} / ${num(o.scale.max)}</b> Punkte · ${s.pass?"bestanden":s.pending?"noch offen":"nicht bestanden"}`):"";
    return `<div class="tz-card tz-test lv-${t.level||"mittel"} ${cls}"><div class="tz-h"><b>${esc(t.title)} <span class="tz-lv-b sm">${lvName(t)}</span></b><span class="tz-stat">${status}</span></div><div class="tz-sub">${esc(t.sub||"")}</div>
     <div class="tz-secs">${t.sections.map((x,i)=>{const st=S.st[i],m=st==="done"?chipMark(s,i):"";
      return `<span class="sk-${skOf(x)} ${st}">${st==="done"?"✓":st==="now"?"●":"○"} ${esc(short(x))}${m?` <small>${esc(m)}</small>`:""}</span>`}).join("")}</div>
     ${total?`<div class="tz-last ${s.pass?"ok":s.pending?"":"no"}">${total}${S.last&&S.last.date?" · "+esc(S.last.date):""}</div>`:""}
     <div class="tz-row">${S.all?`<button type="button" class="tz-btn" data-review="${t.id}">Auswertung ansehen</button>`
      :S.begun?`<button type="button" class="tz-btn" data-resume="${t.id}">Weitermachen</button>${S.n?`<button type="button" class="tz-btn ghost" data-review="${t.id}">Auswertung bisher</button>`:""}`
      :`<button type="button" class="tz-btn" data-start="${t.id}">Test starten</button>`}
      ${S.begun?`<button type="button" class="tz-link" data-restart="${t.id}">Neu beginnen</button>`:""}</div></div>`}
 function start(id){run={tid:id,secDone:{},sp:{},si:null,cur:0,left:{},done:{},t0:null,paused:false,ans:{},plays:{},sa:{},begun:new Date().toISOString()};save();label();choose()}
 /* All Prüfungsteile at a glance, each in its colour: ✓ done, ● running, ○ to do. */
 function strip(){const t=test(run.tid);return `<div class="tz-strip">${t.sections.map((x,i)=>{const st=run.secDone[i]?"done":run.si===i||(run.si==null&&view==="intro"&&run.pick===i)?"now":"";
  return `<span class="sk-${skOf(x)} ${st}">${st==="done"?"✓":st==="now"?"●":"○"} ${esc(short(x))}</span>`}).join('<i aria-hidden="true">›</i>')}</div>`}
 const short=x=>x.de.replace(/^Leseverstehen und Sprachbausteine$/,"Lesen + Sprachbausteine").replace(/^Hörverstehen$/,"Hören").replace(/^Mündlicher Ausdruck$/,"Sprechen").replace(/^Schriftlicher Ausdruck$/,"Schreiben");
 const partPts=p=>p.type==="write"?CRIT[p.crit||"a1"].max:p.type==="speak"?p.max:p.items.length*p.per;
 const secPts=sec=>sec.parts.reduce((a,p)=>a+partPts(p),0);
 /* The test's own start page: begin with any Prüfungsteil, in any order. */
 function choose(msg){view="choose";clearInterval(timer);tint(null);const t=test(run.tid);
  if(t.sections.every((_,i)=>run.secDone[i])){finish();return}
  setTop(t.title,false);const any=t.sections.some((_,i)=>run.secDone[i]);let s=null;
  if(any){const l=lastOf(run.tid);if(l)try{s=score(l)}catch(e){}}
  body.innerHTML=`<div class="tz-pad">${strip()}<p class="tz-lead">Wähle einen Prüfungsteil – die Reihenfolge bestimmst du. Du kannst auch nur einen Teil machen und den Rest später: mit ‹ zurück, später „Weitermachen“.</p>
   ${t.sections.map((x,i)=>{const dn=run.secDone[i],mins=x.parts.reduce((a,p,j)=>a+Math.round(partMs(i,j)/60000),0),m=dn?chipMark(s,i):"";
    return `<div class="tz-card tz-sk sk-${skOf(x)}${dn?" done":""}"><div class="tz-h"><b>${dn?"✓ ":""}${esc(x.de)}</b><span>${num(secPts(x)*o.scale.factor)} Punkte</span></div>
     <div class="tz-sub">${x.parts.map(p=>esc(tabName(p))).join(" · ")} · ${mins} Minuten</div>
     <div class="tz-row">${dn?`<span class="tz-done">✓ fertig${m?" · "+esc(m):""}</span>`:`<button type="button" class="tz-btn" data-sec="${i}">${esc(short(x))} starten</button>`}</div></div>`}).join("")}
   ${any?`<div class="tz-row"><button type="button" class="tz-btn ghost" data-review="${run.tid}">Auswertung bisher ansehen</button></div><p class="tz-note">Die Auswertung zeigt die fertigen Prüfungsteile – der Test bleibt offen, du kannst danach weitermachen.</p>`:""}</div>`;
  body.scrollTop=0;if(msg)note(msg)}
 function sectionIntro(si){view="intro";clearInterval(timer);const t=test(run.tid),sec=t.sections[si];run.pick=si;
  setTop(t.title,false);tint(sec);
  const pts=secPts(sec);
  body.innerHTML=`<div class="tz-pad">${strip()}<div class="tz-card big"><div class="tz-step">Prüfungsteil ${si+1} von ${t.sections.length}</div><h2>${esc(sec.de)}</h2><div class="tz-sub">${esc(sec.en||"")} · ${num(pts*o.scale.factor)} Punkte</div>
   <ul class="tz-list">${sec.parts.map((p,j)=>`<li><b>${esc(tabName(p))}</b> · ${Math.round(partMs(si,j)/60000)} Minuten · ${o.scale.factor!==1?"≈ ":""}${num(partPts(p)*o.scale.factor)} Punkte</li>`).join("")}</ul>
   <p class="tz-sub">Jeder Teil hat seine eigene Uhr. Sie läuft nur, solange der Teil offen ist; ist sie um, wird der Teil abgegeben.${sec.parts.some(p=>p.plays)?" Die Hörtexte kannst du nur so oft abspielen wie in der Prüfung.":""}</p>
   <button type="button" class="tz-btn wide" data-go="begin">Starten</button><button type="button" class="tz-btn ghost wide" data-go="choose">‹ Anderen Prüfungsteil wählen</button></div></div>`;body.scrollTop=0}
 function begin(){const si=run.pick,sec=test(run.tid).sections[si];run.si=si;
  sec.parts.forEach((_,j)=>{run.left[pk(si,j)]=partMs(si,j);delete run.done[pk(si,j)]});
  run.cur=0;run.paused=false;run.t0=Date.now();save();runClock();drawPart()}
 function runClock(){view="section";setTop(test(run.tid).sections[run.si].de,true);tint(test(run.tid).sections[run.si]);clearInterval(timer);timer=setInterval(tick,1000);tick()}
 /* The open Teil uses up its own time; the time is saved every second. */
 function tick(){if(!run||run.si==null||run.t0==null)return;const now=Date.now(),k=pk(run.si,run.cur);
  run.left[k]-=now-run.t0;run.t0=now;save();
  clock.textContent=fmt(run.left[k]);clock.classList.toggle("low",run.left[k]<60000);
  const tb=ov.querySelector(`.tz-tabs [data-part="${run.cur}"] small`);if(tb)tb.textContent=fmt(run.left[k]);
  if(run.left[k]<=0)partUp()}
 function partUp(){const p=test(run.tid).sections[run.si].parts[run.cur];stopAudio();
  run.left[pk(run.si,run.cur)]=0;run.done[pk(run.si,run.cur)]=true;nextPart(`Die Zeit für ${tabName(p)} ist um. Deine Antworten wurden abgegeben.`)}
 function nextPart(msg){const si=run.si,n=test(run.tid).sections[si].parts.length;let j=-1;
  for(let d=1;d<=n;d++){const c=(run.cur+d)%n;if(!run.done[pk(si,c)]){j=c;break}}
  if(j<0){finishSection(msg);return}
  run.cur=j;run.t0=Date.now();save();drawPart();if(msg)note(msg)}
 function note(msg){body.insertAdjacentHTML("afterbegin",`<div class="tz-pad tz-msg"><div class="tz-card warn"><b>${esc(msg)}</b></div></div>`)}
 function finishSection(msg){stopAudio();clearInterval(timer);const sec=test(run.tid).sections[run.si];toFehler(test(run.tid),run.si);run.secDone[run.si]=true;run.si=null;run.t0=null;save();
  const t=test(run.tid);if(t.sections.every((_,i)=>run.secDone[i])){finish();return}
  record();choose((msg?msg+" ":"")+`✓ ${short(sec)} ist fertig und gespeichert.`)}
 /* every wrong answer of a finished Prüfungsteil goes to the Fehlerheft (fehler.js), as a
    question to answer again: a choice (a/b/c, Richtig/Falsch, the list) or a word to write */
 function toFehler(t,si){if(!window.Fehler)return;try{const sec=t.sections[si];
  sec.parts.forEach((p0,j)=>{if(!p0.items||p0.type==="write"||p0.type==="speak")return;
   p0.items.forEach((it,i)=>{const p=p0.type==="mix"?one(p0,it):p0,v=run.ans[si+"."+j+"."+i];if(correct(p0,it,v))return;
    const gap=it.n!=null&&p.text?((String(fill(p.text)).match(/[^.!?\n]+[.!?]*/g)||[]).find(x=>x.includes("("+it.n+")"))||"").trim():"";
    const e={src:"Modelltest "+o.level+" · "+short(sec)+" · "+tabName(p0),q:fill(it.q||gap||p.intro||"Lücke ("+it.n+")"),g:given(p,it,v),why:it.why?fill(it.why):"",
     say:it.audio||p0.audio?fill(it.audio||p0.audio):"",ctx:it.text||(!gap&&p0.text)?fill(it.text||p0.text):""};
    if(p.type==="rf")Object.assign(e,{k:"mc",o:["Richtig","Falsch"],a:it.a?0:1});
    else if(p.type==="form"&&!it.o)Object.assign(e,{k:"text",m:"form",a:it.a.map(fill)});
    else if(p.type==="match"||p.type==="gapbank"){const o2=p.list.map(fill).concat(p.x?["x – keine passt"]:[]);Object.assign(e,{k:"mc",o:o2,a:it.a===-1?o2.length-1:it.a})}
    else Object.assign(e,{k:"mc",o:it.o.map(fill),a:it.a});
    Fehler.add(e)})})}catch(err){}}
 function switchPart(j){if(j===run.cur||run.done[pk(run.si,j)])return;tick();if(run.si==null)return;stopAudio();run.cur=j;run.t0=Date.now();save();drawPart()}
 function pause(silent){if(rec)stopRec();if(!run||run.si==null||run.t0==null)return;tick();if(run.si==null)return;
  run.t0=null;run.paused=true;save();stopAudio();clearInterval(timer);if(!silent)showPause()}
 function showPause(){view="pause";clearInterval(timer);const t=test(run.tid),sec=t.sections[run.si];setTop(t.title+" – Pause",false);tint(sec);
  body.innerHTML=`<div class="tz-pad">${strip()}<div class="tz-card big"><div class="tz-step">❚❚ Pause</div><h2>${esc(sec.de)}</h2>
   <ul class="tz-list">${sec.parts.map((x,j)=>`<li><b>${esc(tabName(x))}</b>: ${run.done[pk(run.si,j)]?"abgegeben":"noch "+fmt(run.left[pk(run.si,j)])+(j===run.cur?" – hier geht es weiter":"")}</li>`).join("")}</ul>
   <p class="tz-sub">Die Uhr steht. Während der Pause sind die Aufgaben verdeckt.</p>
   <button type="button" class="tz-btn wide" data-go="unpause">Weiter</button><button type="button" class="tz-btn ghost wide" data-go="home">Später weitermachen – zu allen Tests</button></div></div>`;body.scrollTop=0}
 function unpause(){run.paused=false;run.t0=Date.now();save();runClock();drawPart()}
 function unansweredPart(si,j){const p=test(run.tid).sections[si].parts[j];if(p.type==="write")return (ans(si,j,"w")||"").trim()?0:1;
  if(p.type==="speak")return p.turns.filter((t,i)=>t.you&&!(ans(si,j,i)||"").trim()).length;
  return p.items.filter((_,i)=>{const v=ans(si,j,i);return v==null||v===""}).length}

 /* ---- one part of the running section ---- */
 function drawPart(){const s=test(run.tid).sections[run.si],pi=run.cur,si=run.si;let p=s.parts[pi];
  const tabs=s.parts.length>1?`<div class="tz-tabs">${s.parts.map((x,j)=>{const dn=run.done[pk(si,j)];return `<button type="button" data-part="${j}" aria-pressed="${j===pi}"${dn?" disabled":""}>${esc(tabName(x))} <small>${dn?"✓":fmt(run.left[pk(si,j)])}</small></button>`}).join("")}</div>`:"";
  let h=`<div class="tz-pad">${strip()}${tabs}<h3 class="tz-pt">${esc(p.t)} <small class="tz-pts">${o.scale.factor!==1?"≈ ":""}${num(partPts(p)*o.scale.factor)} Punkte</small></h3><p class="tz-intro">${T(p.intro)}</p>`;
  if(p.audio)h+=`<div class="tz-audio">${playBtn(si+"."+pi,p.plays||1)}</div>`;
  if(p.list&&p.type==="match")h+=`<div class="tz-text list">${p.list.map((x,i)=>`<div><b>${L[i]})</b> ${T(x)}</div>`).join("")}</div>`;
  if(p.text&&p.type!=="write")h+=`<div class="tz-text">${T(p.text).replace(/\n/g,"<br>").replace(/\((\d{1,2})\)/g,'<b class="gap">($1)</b>')}</div>`;
  if(p.type==="gapbank")h+=`<div class="tz-bank">${p.list.map((x,i)=>`<span><b>${L[i]})</b> ${T(x)}</span>`).join("")}</div>`;
  if(p.type==="speak"){h+=speakView(si,pi,p)+`<div class="tz-row end"><button type="button" class="tz-btn" data-go="handin">${esc(tabName(p))} abgeben ›</button></div></div>`;body.innerHTML=h;body.scrollTop=body.scrollHeight;speakNext(si,pi,p);return}
  if(p.type==="write"){const v=ans(si,pi,"w")||"",c=ans(si,pi,"c")||0,q=wsel(p,c);
   if(p.alt)h+=`<div class="tz-opts tz-wpick">${["Aufgabe A","Aufgabe B"].map((l,i)=>`<button type="button" class="tz-opt" data-wc="${si}.${pi}" data-v="${i}" aria-pressed="${c===i}">${l}</button>`).join("")}</div>`;
   p=q;
   h+=`<div class="tz-wq"><div class="tz-qt">${T(p.task).replace(/\n/g,"<br>")}</div><ul class="tz-list">${p.points.map(x=>`<li>${T(x)}</li>`).join("")}</ul>
    <textarea class="tz-write" data-w="${si}.${pi}" rows="16" placeholder="Schreiben Sie hier …" lang="de" spellcheck="false" autocapitalize="sentences">${esc(v)}</textarea><div class="tz-wc"><span>${words(v)}</span> Wörter${p.words?` · verlangt: etwa ${p.words}`:""}</div></div>`}
  else p.items.forEach((it,i)=>{const k=si+"."+pi+"."+i,v=run.ans[k];
   h+=`<div class="tz-q" id="q${k.replace(/\./g,"-")}"><div class="tz-qn">${p.type==="gapmc"||p.type==="gapbank"?`(${it.n})`:i+1}</div><div class="tz-qb">`;
   if(it.audio)h+=playBtn(k,p.plays||1);
   if(it.text)h+=`<div class="tz-text small">${T(it.text).replace(/\n/g,"<br>")}</div>`;
   if(it.q)h+=`<div class="tz-qt">${T(it.q).replace(/\n/g,"<br>")}</div>`;
   h+=control(p,it,k,v)+`</div></div>`});
  h+=`<div class="tz-row end"><button type="button" class="tz-btn" data-go="handin">${esc(tabName(p))} abgeben ›</button></div></div>`;
  body.innerHTML=h;body.scrollTop=0}
 function control(p,it,k,v){
  const chips=(labels)=>`<div class="tz-opts">${labels.map((l,i)=>`<button type="button" class="tz-opt" data-a="${k}" data-v="${i}" aria-pressed="${v===i}">${l}</button>`).join("")}</div>`;
  if(p.type==="mix")p=one(p,it);
  if(p.type==="rf")return chips(["Richtig","Falsch"]);
  if(p.type==="mc"||p.type==="gapmc"||(p.type==="form"&&it.o))return chips(it.o.map((x,i)=>p.type==="form"?T(x):`<b>${L[i]})</b> ${T(x)}`));
  if(p.type==="match"||p.type==="gapbank"){const n=p.list.length;
   return `<select class="tz-sel" data-a="${k}"><option value="">– wählen –</option>${p.list.map((x,i)=>`<option value="${i}"${v===i?" selected":""}>${L[i]}) ${esc(fill(x)).slice(0,70)}</option>`).join("")}${p.x?`<option value="-1"${v===-1?" selected":""}>x – keine passt</option>`:""}</select>`}
  if(p.type==="form")return `<input class="tz-in" data-a="${k}" type="text" value="${esc(v||"")}" autocomplete="off" autocapitalize="off" spellcheck="false">`;
  return ""}
 const words=s=>(String(s).trim().match(/\S+/g)||[]).length;


 /* ---- Sprechen: virtual partners and your recorded answers ---- */
 /* Teil 2 (B1): the photo to describe – a free Unsplash photo in fotos/, with credit; its description is the alt text only, so the learner finds the words */
 const photoH=tn=>{const f=tn.photo;if(!f)return "";const q=x=>esc(x).replace(/"/g,"&quot;");return `<figure class="tz-photo"><img src="${q(f.src)}" alt="${q(f.alt)}" loading="lazy" decoding="async"><figcaption>Foto: <a href="${q(f.link)}" target="_blank" rel="noopener">${esc(f.by)}</a> / Unsplash</figcaption></figure>`};
 const AUD={};let rec=null;
 const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
 const MIC=!!(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia);
 function speakView(si,pi,p){const k=si+"."+pi,at=run.sp[k]||0;let h=`<div class="tz-chat">`;
  p.turns.forEach((tn,i)=>{if(i>at)return;
   if(tn.say)h+=`<div class="tz-say"><b>${esc(tn.who)}</b><span>${T(tn.say)}</span>${i===at?`<i class="tz-live">spricht …</i>`:""}</div>`;
   else{const tx=ans(si,pi,i)||"",key=k+"."+i;
    h+=`<div class="tz-you"><div class="tz-task">🎙 ${T(tn.you)}</div>${photoH(tn)}`;
    if(i<at)h+=`<div class="tz-tx">${tx?esc(tx):"<i>keine Aufnahme</i>"}</div>${AUD[key]?`<audio controls src="${AUD[key]}"></audio>`:""}`;
    else if(rec&&rec.key===key)h+=`<div class="tz-tx live" id="tzLive">${esc((rec.tx||"")+(rec.im||""))||"Sprich jetzt …"}</div><div class="tz-row"><button type="button" class="tz-btn rec on" data-rec="stop">■ Stopp</button></div>`;
    else h+=`${tx?`<div class="tz-tx">${esc(tx)}</div>`:""}${AUD[key]?`<audio controls src="${AUD[key]}"></audio>`:""}
     <div class="tz-row"><button type="button" class="tz-btn rec" data-rec="${key}">${tx||AUD[key]?"↺ Neu aufnehmen":"🎙 Aufnehmen"}</button>${tx||AUD[key]?`<button type="button" class="tz-btn" data-turn="${k}">Weiter ›</button>`:`<button type="button" class="tz-btn ghost" data-turn="${k}">Überspringen</button>`}</div>
     ${!SR?`<div class="tz-sub">Dieses Gerät erkennt keine Sprache – deine Aufnahme bewertest du am Ende selbst.</div>`:PHONE?`<div class="tz-sub">Sprich nach dem Tippen auf 🎙 – dein Text erscheint sofort. Auf dem Handy wird der Text erkannt, eine Tonaufnahme zum Anhören gibt es nur am Computer.</div>`:""}`;
    h+=`</div>`}});
  if(at>=p.turns.length)h+=`<div class="tz-sub done">Teil fertig – du kannst ihn abgeben.</div>`;
  else if(p.turns[at].say)h+=`<div class="tz-row"><button type="button" class="tz-btn ghost" data-turn="${k}">Weiter ›</button></div>`;
  return h+`</div>`}
 /* The partners' lines in a row play in one go (inside the tap, so iPhones
    allow it), then the next "you" turn opens. */
 /* the partners speak slower than the recordings: a calm exam conversation (Tempo slows it further) */
 const TALK=.8;
 function speakNext(si,pi,p){const k=si+"."+pi,at=run.sp[k]||0;if(at>=p.turns.length||!p.turns[at].say)return;
  let end=at;while(end<p.turns.length&&p.turns[end].say)end++;
  const go=()=>{if(run&&run.si===si&&run.cur===pi&&(run.sp[k]||0)===at){run.sp[k]=end;save();drawPart()}};
  if(!synth){go();return}
  stopAudio();const vs=voices(),who={};let n=0,words=0;
  for(let i=at;i<end;i++){const tn=p.turns[i];if(!(tn.who in who))who[tn.who]=n++;
   const u=new SpeechSynthesisUtterance(fill(tn.say));u.lang="de-DE";u.rate=TALK*(o.rate?o.rate():1);
   const v=vs.length?vs[(who[tn.who]*2+(tn.who.match(/Prüfer/)?0:1))%vs.length]:null;if(v)u.voice=v;
   words+=tn.say.split(/\s+/).length;if(i===end-1){u.onend=go;u.onerror=go}synth.speak(u)}
  /* some phones never report the end of speech: go on after a generous time */
  setTimeout(go,(words*600/(TALK*(o.rate?o.rate():1)))+5000)}
 /* Recording an answer – the same on every device:
    - Phones (Android, iPhone) give the microphone to ONE user at a time. Running the
      audio recorder and the speech recognition together left one of them empty
      (no text, or a silent recording). On a phone the speech recognition alone
      listens; the audio recorder runs only where there is no recognition, or on a
      computer, where both work together.
    - Android ends the recognition after a short pause and repeats earlier words in
      every new result ("ich ich heiße ich heiße Suresh"). The recognition is
      restarted until ■ Stopp, and the pieces are merged without repeats.
    - ■ Stopp waits for the last words (the recognition's end, at most 2 s).
    - A blocked microphone is said clearly instead of a silent empty answer. */
 const IOS=/iPhone|iPad|iPod/i.test(navigator.userAgent)||(navigator.maxTouchPoints>1&&/Macintosh/.test(navigator.userAgent)),PHONE=IOS||/Android/i.test(navigator.userAgent);
 /* join recognised pieces: a piece that repeats what is already there replaces it, a repeated tail is dropped */
 function joinTx(a,b){a=(a||"").trim();b=(b||"").trim();if(!a)return b;if(!b)return a;const la=a.toLowerCase(),lb=b.toLowerCase();
  if(lb.startsWith(la)||lb.includes(la))return b;if(la.endsWith(lb)||la.includes(lb))return a;
  const wa=a.split(/\s+/),wb=b.split(/\s+/);for(let n=Math.min(wa.length,wb.length);n>0;n--)if(wa.slice(-n).join(" ").toLowerCase()===wb.slice(0,n).join(" ").toLowerCase())return wa.concat(wb.slice(n)).join(" ");
  return a+" "+b}
 function liveText(st){const t=joinTx(st.tx,st.im);const el=body.querySelector("#tzLive");if(el)el.textContent=st.err||t||"Sprich jetzt …"}
 function srStart(st){if(!SR||st.stopping)return;let r;try{r=new SR()}catch(e){st.srDone=true;return}
  r.lang="de-DE";r.continuous=!/Android/i.test(navigator.userAgent);r.interimResults=true;r.maxAlternatives=1;st.sr=r;st.srDone=false;
  let fin="";
  r.onresult=e=>{let im="";for(let i=e.resultIndex;i<e.results.length;i++){const x=e.results[i],t=(x[0]&&x[0].transcript)||"";if(x.isFinal)fin=joinTx(fin,t);else im=joinTx(im,t)}
   st.cur=fin;st.im=im;st.view=joinTx(st.tx,joinTx(fin,im));const el=body.querySelector("#tzLive");if(el)el.textContent=st.view||"Sprich jetzt …"};
  r.onerror=e=>{const c=e&&e.error;
   if(c==="not-allowed"||c==="service-not-allowed"||c==="audio-capture"){st.dead=true;
    if(st.restarts||st.view){st.paused=true;setTimeout(()=>{if(rec===st){const el=body.querySelector("#tzLive");if(el)el.textContent=joinTx(st.tx,joinTx(st.cur,st.im))+" – ⏸ Das Handy hört nicht mehr zu. Tippe ■ Stopp – dein Text bis hier ist gespeichert."}},200);return}   /* a restart after a pause was refused: keep the words, say so – ■ Stopp saves them */
    st.srFailed=true;st.err=c==="audio-capture"?"Kein Mikrofon gefunden.":IOS
     ?"Die Spracherkennung ist hier nicht verfügbar (am iPhone: Einstellungen › Allgemein › Tastatur › „Diktierfunktion“ einschalten, und die Seite in Safari öffnen). Deine Aufnahme wird trotzdem gespeichert – du bewertest sie am Ende selbst."
     :"Die Spracherkennung ist nicht erlaubt – deine Aufnahme wird trotzdem gespeichert, du bewertest sie am Ende selbst.";liveText(st);soundOnly(st)}};
  r.onend=()=>{st.tx=joinTx(st.tx,joinTx(st.cur,st.im));st.cur="";st.im="";st.srDone=true;
   /* a pause ended it (Android) – listen on until ■ Stopp */
   if(rec===st&&!st.stopping&&!st.dead&&(st.restarts=(st.restarts||0)+1)<60){setTimeout(()=>{if(rec===st&&!st.stopping)srStart(st)},150);return}
   if(st.onSrEnd)st.onSrEnd()};
  try{r.start()}catch(e){st.srDone=true;if(!st.restarts){st.srFailed=true;soundOnly(st)}else{st.dead=true;const el=body.querySelector("#tzLive");if(el)el.textContent=joinTx(st.tx,joinTx(st.cur,st.im))+" – ⏸ Das Handy hört nicht mehr zu. Tippe ■ Stopp – dein Text bis hier ist gespeichert."}}}
 /* no speech recognition after all: record the sound, rated by yourself at the end */
 async function soundOnly(st){if(st.mr||!MIC||!window.MediaRecorder||rec!==st)return;
  try{const stream=await navigator.mediaDevices.getUserMedia({audio:true});if(rec!==st||st.stopping){stream.getTracks().forEach(t=>t.stop());return}st.stream=stream;
   const mr=new MediaRecorder(stream);st.mr=mr;mr.ondataavailable=e=>{if(e.data&&e.data.size)st.chunks.push(e.data)};mr.start(1000)}
  catch(e){st.err=e&&e.name==="NotAllowedError"?"Das Mikrofon ist nicht erlaubt – erlaube es in den Einstellungen (iPhone: Einstellungen › Safari › Mikrofon).":"Kein Mikrofon gefunden.";liveText(st)}}
 async function startRec(key){if(rec)return;stopAudio();const st={key,chunks:[],tx:"",im:"",cur:""};rec=st;drawPart();
  const useRec=MIC&&window.MediaRecorder&&(!SR||!PHONE);
  if(useRec){try{const stream=await navigator.mediaDevices.getUserMedia({audio:true});if(rec!==st){stream.getTracks().forEach(t=>t.stop());return}st.stream=stream;
   const mr=new MediaRecorder(stream);st.mr=mr;mr.ondataavailable=e=>{if(e.data&&e.data.size)st.chunks.push(e.data)};mr.start(1000)}
   catch(e){st.noMic=true;if(!SR){st.err=e&&e.name==="NotAllowedError"?"Das Mikrofon ist nicht erlaubt – erlaube es in den Browser-Einstellungen für diese Seite.":"Kein Mikrofon gefunden.";liveText(st)}}}
  if(rec!==st)return;
  if(SR)srStart(st);else st.srDone=true}
 function stopRec(){const st=rec;if(!st||st.stopping)return;st.stopping=true;
  let waiting=0;const done=()=>{if(st.fin||--waiting>0)return;st.fin=true;clearTimeout(st.cap);rec=null;
   if(st.chunks.length){if(AUD[st.key])URL.revokeObjectURL(AUD[st.key]);AUD[st.key]=URL.createObjectURL(new Blob(st.chunks,{type:st.mr&&st.mr.mimeType||"audio/webm"}))}
   if(st.stream)st.stream.getTracks().forEach(t=>t.stop());
   const tx=joinTx(st.tx,joinTx(st.cur,st.im)).trim();if(tx||!run.ans[st.key])run.ans[st.key]=tx;
   run.self=run.self||{};if(st.srFailed&&!tx)run.self[st.key]=1;else delete run.self[st.key];save();drawPart()};
  if(st.mr&&st.mr.state!=="inactive"){waiting++;st.mr.onstop=done;try{st.mr.stop()}catch(e){done()}}
  if(st.sr&&!st.srDone){waiting++;st.onSrEnd=done;try{st.sr.stop()}catch(e){done()}}
  if(!waiting){waiting=1;done();return}
  /* never hang: at most 2 s for the last words */
  st.cap=setTimeout(()=>{waiting=1;done()},2000)}
 /* Rating of one answer from its transcript: 1 gut, 0,5 teilweise, 0 fehlt. */
 function rate(tn,tx){if(!tx||!tx.trim())return SR?0:null;   /* nothing said = 0; without speech recognition you rate yourself */
 const w=(tx.match(/\S+/g)||[]).length,keys=tn.key||[];
  const hit=keys.filter(([rx])=>new RegExp(rx,"i").test(tx)).length,f=keys.length?hit/keys.length:1,min=tn.min||3;
  return f>=.6&&w>=min?1:(f>=.25||w>=min)?.5:0}
 /* ---- marking ---- */
 const norm=s=>String(s||"").toLowerCase().replace(/[.,!?;:()"„“]/g," ").replace(/\s+/g," ").trim();
 /* form answers: like a fair examiner – "in Darmstadt", "zwei Kinder", "Rumaenien" (no umlaut key) count as right */
 const formNorm=s=>norm(s).replace(/ae/g,"ä").replace(/oe/g,"ö").replace(/ue/g,"ü").replace(/^(in|aus|nach|am|um|ich bin|er ist|sie ist) /,"").replace(/ (kinder|kind|jahre|jahr|jahre alt|personen|person|nächte|nacht|stück)$/,"").replace(/^(ein|eins|eine)$/,"1").replace(/^zwei$/,"2").replace(/^drei$/,"3").trim();
 /* a "mix" part (DTZ Teil 3): each item is richtig/falsch (a true/false) or a/b/c */
 const one=(p,it)=>Object.assign({},p,{type:typeof it.a==="boolean"?"rf":"mc"});
 function correct(p,it,v){if(p.type==="mix")p=one(p,it);
  if(v==null||v==="")return false;
  if(p.type==="rf")return (v===0)===!!it.a;
  if(p.type==="form"&&!it.o){const f=formNorm(v);return !!f&&it.a.some(x=>formNorm(x)===f)}
  return v===it.a}
 function show(p,it){if(p.type==="mix")p=one(p,it);if(p.type==="rf")return it.a?"Richtig":"Falsch";
  if(p.type==="form")return it.o?it.o[it.a]:it.a[0];
  if(p.type==="match"||p.type==="gapbank")return it.a===-1?"x – keine passt":L[it.a]+") "+p.list[it.a];
  return L[it.a]+") "+it.o[it.a]}
 function given(p,it,v){if(p.type==="mix")p=one(p,it);if(v==null||v==="")return "keine Antwort";
  if(p.type==="rf")return v===0?"Richtig":"Falsch";if(p.type==="form"&&!it.o)return v;
  if(p.type==="form")return it.o[v];
  if(p.type==="match"||p.type==="gapbank")return v===-1?"x – keine passt":L[v]+") "+p.list[v];
  return L[v]+") "+it.o[v]}
 function score(r){const t=test(r.tid);let raw=0,max=0,pending=false;const per=[];
  const took=si=>!r.taken||r.taken.includes(si);   /* results from before have no list: all taken */
  t.sections.forEach((s,si)=>{if(!took(si)){per.push({si,id:s.id,de:s.de,sk:skOf(s),skip:true});return}let a=0,m=0,pend=false;s.parts.forEach((p,j)=>{
   if(p.type==="write"){const c=CRIT[p.crit||"a1"];m+=c.max;const w=writeScore(wpart(r,si,j),(r.sa||{})[si+"."+j],wan(r,si,j).auto);if(w==null)pend=true;else a+=w;return}
   if(p.type==="speak"){m+=p.max;const k=si+"."+j,yt=p.turns.map((t,i)=>t.you?i:-1).filter(i=>i>=0);let got=0;
    yt.forEach(i=>{const v=((r.sa||{})[k]||{})[i]!=null?+((r.sa||{})[k][i]):((r.auto||{})[k]||{})[i];if(v==null)pend=true;else got+=v});a+=got*p.max/yt.length;return}
   p.items.forEach((it,i)=>{m+=p.per;if(correct(p,it,r.ans[si+"."+j+"."+i]))a+=p.per})});
   if(pend)pending=true;
   per.push({si,id:s.id,de:s.de,sk:skOf(s),a,m,pend,oral:!!s.oral});raw+=a;max+=m});
  const pts=raw*o.scale.factor,partial=per.some(x=>x.skip),pct=max?raw/max*100:0;
  if(o.scale.dtz){const d=dtz(per,pending);return {raw,max,pts,per,pending,partial,pct,dtz:d,rows:d.rows,lvl:d.lvl,pass:d.lvl==="B1"}}
  return {raw,max,pts,per,pending,partial,pct,rows:marks(per),pass:!partial&&(o.scale.passRule?o.scale.passRule(per):pts>=o.scale.pass)}}
 /* Pass marks per Prüfungsteil and for what is done together. The exam itself only
    knows the total (bestanden ab scale.pass of scale.max); a single Teil or a few
    of them are held to the same share. */
 function marks(per){const f=o.scale.factor,q=o.scale.pass/o.scale.max,done=per.filter(x=>!x.skip);
  const row=(x,de,how)=>{const a=x.a*f,m=x.m*f,need=Math.ceil(m*q*2-1e-9)/2;return {si:x.si,sk:x.sk,de,a,m,need,pend:x.pend,ok:!x.pend&&a>=need-1e-9,how}};
  const rows=done.map(x=>row(x,x.de,`von ${num(x.m*f)} Punkten (${Math.round(q*100)} %)`));
  if(done.length>1){const sum={a:done.reduce((s,x)=>s+x.a,0),m:done.reduce((s,x)=>s+x.m,0),pend:done.some(x=>x.pend)},all=done.length===per.length;
   const r=row(sum,all?"Gesamt":"Zusammen: "+done.map(x=>short(x)).join(" + "),all?`von ${num(o.scale.max)} Punkten – wie in der Prüfung`:`von ${num(sum.m*f)} Punkten (${Math.round(q*100)} %) – bisher ${done.length} von ${per.length} Prüfungsteilen`);
   r.combo=true;if(all)r.need=o.scale.pass,r.ok=!r.pend&&r.a>=o.scale.pass;rows.push(r)}
  return rows}
 /* DTZ: Hören + Lesen together (45 tasks): B1 from 33, A2 from 20. Schreiben and
    Sprechen are judged A2/B1 by the examiners – the app uses the same share
    (B1 from 33/45, A2 from 20/45 of the points). Overall B1 = Sprechen B1 and
    Hören/Lesen or Schreiben B1; the same for A2. */
 function dtz(per,pending){const g=id=>per.find(x=>x.id===id&&!x.skip),R=["unter A2","A2","B1"];
  const need=(m,k)=>Math.ceil(m*k/45-1e-9),lv=x=>x.a>=need(x.m,33)?2:x.a>=need(x.m,20)?1:0;
  const h=g("hoeren"),l=g("lesen"),hl=h&&l?{a:h.a+l.a,m:h.m+l.m}:null,w=g("schreiben"),sp=g("sprechen");
  const row=(x,de,how,combo)=>({si:x.si,sk:x.sk,de,a:x.a,m:x.m,pend:x.pend,combo,b1:need(x.m,33),a2:need(x.m,20),how,lv:x.pend?null:R[lv(x)]});
  const rows=per.filter(x=>!x.skip).map(x=>row(x,x.de,x.id==="hoeren"||x.id==="lesen"
   ?`B1 ab ${need(x.m,33)}, A2 ab ${need(x.m,20)} von ${num(x.m)} – Orientierung; in der Prüfung zählen Hören und Lesen zusammen`
   :`B1 ab ${need(x.m,33)}, A2 ab ${need(x.m,20)} von ${num(x.m)} – Orientierung (in der Prüfung bewerten die Prüfenden)`));
  if(hl)rows.push(row(Object.assign({sk:"hl"},hl),"Hören + Lesen zusammen","B1 ab 33, A2 ab 20 von 45 Aufgaben – so zählt es in der Prüfung",true));
  let lvl=null;if(hl&&w&&sp&&!pending){const S=lv(sp),best=Math.max(lv(hl),lv(w));lvl=R[Math.min(S,best)]}
  const miss=per.filter(x=>x.skip).map(x=>short(x));
  return {rows,lvl,miss}}
 /* The result so far: written after every finished Prüfungsteil, so the evaluation
    always shows what is done. Ratings changed on the result page (sa) and the
    spelling check (lt) stay. */
 function record(){const t=test(run.tid),old=lastOf(run.tid)||{},auto=Object.assign({},old.auto||{});
  const taken=t.sections.map((_,i)=>i).filter(i=>run.secDone[i]);
  taken.forEach(si=>t.sections[si].parts.forEach((p,j)=>{if(p.type!=="speak")return;const k=si+"."+j;if(auto[k])return;auto[k]={};
   p.turns.forEach((tn,i)=>{if(tn.you){const kk=k+"."+i,v=(run.self||{})[kk]?null:rate(tn,run.ans[kk]);if(v!=null)auto[k][i]=v}})}));
  const r=Object.assign(old,{tid:run.tid,ans:Object.assign({},run.ans),sa:old.sa||{},auto,taken,date:new Date().toLocaleDateString("de-DE")});
  keep(r);return r}
 function finish(){clearInterval(timer);setTimeout(label);const r=record();
  store.set(RUN+":"+run.tid,null);run=null;review(r.tid,true)}
 /* the exam's grade for a total (only when passed) */
 const grade=p=>{const g=(o.scale.grades||[]).find(([lo])=>p>=lo);return g?g[2]:""};
 function keep(r){const s=score(r);const all=store.get(RES)||{};all[r.tid]={pts:s.pts,pass:s.pass,lvl:s.lvl,date:r.date,pending:s.pending,partial:s.partial,pct:s.pct};store.set(RES,all);store.set(K+":last:"+r.tid,r)}

 /* ---- the result: points, then every question with the right answer ---- */
 function review(tid,fresh){view="review";const r=store.get(K+":last:"+tid);if(!r){home();return}
  const t=test(tid);setTop(t.title+" – Auswertung",false);tint(null);run=null;keep(r);draw();
  function draw(){const s=score(r);keep(r);
   /* one row per Prüfungsteil (in its colour) with its pass mark, then what is done together */
   const lvB=lv=>`<b class="tz-lv ${lv==="B1"?"b1":lv==="A2"?"a2":"u"}">${esc(lv)}</b>`;
   const table=`<table class="tz-tab marks">${s.rows.map(x=>`<tr class="sk-${x.sk||"all"}${x.combo?" combo":""}"><td><span class="tz-dot"></span>${esc(x.de)}</td><td>${num(x.a)} / ${num(x.m)}</td>
     <td>${x.pend?`<span class="tz-pend">noch bewerten</span>`:s.dtz?lvB(x.lv):x.ok?`<b class="tz-lv b1">✓ bestanden</b>`:`<b class="tz-lv u">✗ noch nicht</b>`}</td></tr>
     <tr class="how"><td colspan="3">${s.dtz?"":`<b>Bestanden ab ${num(x.need)}</b> `}${esc(x.how)}</td></tr>`).join("")}</table>`;
   const rest=t.sections.filter((_,i)=>r.taken&&!r.taken.includes(i)).map(short);
   const head=s.dtz?`<div class="tz-score">${s.dtz.lvl?`<b>${esc(s.dtz.lvl)}</b> Gesamtergebnis`:rest.length?`<b>Teilergebnis</b></div><div class="tz-sub">${t.sections.length-rest.length} von ${t.sections.length} Prüfungsteilen fertig`:"<b>…</b> Gesamtergebnis noch offen"}</div>${table}
    <div class="tz-verdict">${s.dtz.lvl==="B1"?"✓ Zertifikat B1":s.dtz.lvl==="A2"?"Zertifikat A2 – für B1 fehlt noch etwas":s.dtz.lvl?"✗ unter A2":s.pending?"Noch offen":"Für das Gesamtergebnis fehlt noch: "+esc(rest.join(", "))} <small>(${esc(o.scale.passText)})</small></div>`
    :s.partial
    ?`<div class="tz-score"><b>${num(s.raw*o.scale.factor)}</b> / ${num(s.max*o.scale.factor)} Punkte · Teilergebnis</div>${table}
      <div class="tz-verdict">Für das Gesamtergebnis fehlt noch: ${esc(rest.join(", "))} <small>(${esc(o.scale.passText||"bestanden ab "+num(o.scale.pass)+" von "+num(o.scale.max)+" Punkten")})</small></div>`
    :`<div class="tz-score"><b>${num(s.pts)}</b> / ${num(o.scale.max)} Punkte</div>
    ${o.scale.factor!==1?`<div class="tz-sub">${num(s.raw)} von ${num(s.max)} ${esc(o.scale.rawLabel)}, umgerechnet auf ${num(o.scale.max)} Punkte</div>`:""}${table}
    <div class="tz-verdict">${s.pass?"✓ Bestanden"+(grade(s.pts)?" – Note: <b>"+grade(s.pts)+"</b>":""):s.pending?"Noch offen":"✗ Nicht bestanden"} <small>(${esc(o.scale.passText||"ab "+num(o.scale.pass)+" Punkten")})</small></div>`;
   const more=rest.length&&runOf(tid)?`<div class="tz-row"><button type="button" class="tz-btn" data-resume="${tid}">Weitermachen – noch offen: ${esc(rest.join(", "))}</button></div>`:"";
   /* what range is good: the exam's grade bands */
   const bands=o.scale.grades?`<div class="tz-bands">${o.scale.grades.map(([lo,hi,n])=>`<span${!s.partial&&!s.pending&&s.pts>=lo&&s.pts<=hi?' class="on"':""}><b>${esc(n)}</b> ${num(lo)}–${num(hi)}</span>`).join("")}<span><b>nicht bestanden</b> unter ${num(o.scale.pass)}</span></div>`:"";
   let h=`<div class="tz-pad"><div class="tz-card big result ${s.partial?"":s.pass?"ok":s.pending?"":"no"}"><div class="tz-step">${esc(t.title)} · ${lvName(t)} · ${esc(r.date)}</div>
    ${head}${s.partial?"":bands}
    ${s.pending?`<div class="tz-warn">${Object.values(LT).includes("busy")?"Schreiben: Rechtschreibung und Grammatik werden gerade geprüft …":"Bewerte unten noch die offenen Punkte beim Schreiben – erst dann ist die Punktzahl vollständig."}</div>`:""}
    ${more}
    <p class="tz-note">${esc(o.scale.note)}</p>
    <div class="tz-row"><button type="button" class="tz-btn ghost" data-go="home">Alle Tests</button><button type="button" class="tz-btn ghost" data-go="wrong" aria-pressed="false">Nur Fehler zeigen</button></div></div>`;
   t.sections.forEach((sec,si)=>{if(r.taken&&!r.taken.includes(si))return;h+=`<h2 class="tz-sec sk-${skOf(sec)}">${esc(sec.de)}</h2>`;
    sec.parts.forEach((p,j)=>{h+=`<div class="tz-card"><h3 class="tz-pt">${esc(p.t)}</h3>`;
     if(p.type==="speak"){const k=si+"."+j,sa=(r.sa||{})[k]||{},au=(r.auto||{})[k]||{};
      p.turns.forEach((tn,i)=>{if(tn.say){h+=`<div class="tz-say small"><b>${esc(tn.who)}</b><span>${T(tn.say)}</span></div>`;return}
       const tx=r.ans[k+"."+i]||"",v=sa[i]!=null?+sa[i]:au[i],found=(tn.key||[]).filter(([rx])=>new RegExp(rx,"i").test(tx)).map(x=>x[1]),miss=(tn.key||[]).filter(([rx])=>!new RegExp(rx,"i").test(tx)).map(x=>x[1]);
       h+=`<div class="tz-you"><div class="tz-task">🎙 ${T(tn.you)}</div>${photoH(tn)}<div class="tz-lab">Du hast gesagt</div><div class="tz-tx">${tx?esc(tx):"<i>kein Text erkannt</i>"}</div>${AUD[k+"."+i]?`<audio controls src="${AUD[k+"."+i]}"></audio>`:""}
        ${tn.key&&tn.key.length?`<div class="tz-why">${found.length?`✓ ${esc(found.join(", "))}`:""}${found.length&&miss.length?" · ":""}${miss.length?`fehlt: ${esc(miss.join(", "))}`:""}</div>`:""}
        <div class="tz-lab">So könntest du es sagen</div><div class="tz-text model small">${T(tn.model||"")}</div>
        <div class="tz-opts">${[[1,"gut"],[.5,"teilweise"],[0,"fehlt"]].map(([x,l])=>`<button type="button" class="tz-opt" data-sa="${k}" data-id="${i}" data-v="${x}" aria-pressed="${v!=null&&v===x}">${l}</button>`).join("")}${sa[i]==null&&au[i]!=null?`<span class="tz-sub">automatisch bewertet</span>`:""}</div></div>`});
      h+=`</div>`;return}
     if(p.type==="write"){h+=writeReview(r,si,j)+`</div>`;return}
     if(p.text)h+=`<details class="tz-det"><summary>${p.type==="gapmc"||p.type==="gapbank"?"Text mit Lösungen":p.audio?"Hörtext":"Text"}</summary><div class="tz-text">${solved(p).replace(/\n/g,"<br>")}</div></details>`;
     if(p.audio)h+=`<details class="tz-det"><summary>Hörtext</summary><div class="tz-text">${T(p.audio).replace(/\n/g,"<br>")}</div></details>`;
     if(p.list&&p.type==="match")h+=`<details class="tz-det"><summary>${p.listName||(o.level==="B1"&&p.x?"Anzeigen":"Überschriften")}</summary><div class="tz-text list">${p.list.map((x,i)=>`<div><b>${L[i]})</b> ${T(x)}</div>`).join("")}</div></details>`;
     p.items.forEach((it,i)=>{const v=r.ans[si+"."+j+"."+i],ok=correct(p,it,v);
      h+=`<div class="tz-rv ${ok?"ok":"no"}"><div class="tz-qn">${ok?"✓":"✗"}</div><div class="tz-qb"><div class="tz-qt">${p.type==="gapmc"||p.type==="gapbank"?`Lücke (${it.n})`:T(it.q||"").replace(/\n/g,"<br>")}</div>
       ${ok?`<div class="tz-a ok">${T(given(p,it,v))}</div>`:`${v==null||v===""?`<div class="tz-a none">Keine Antwort</div>`:`<div class="tz-a no">Deine Antwort: ${T(given(p,it,v))}</div>`}<div class="tz-a ok">Richtig: ${T(show(p,it))}</div>`}
       ${it.why?`<div class="tz-why">${T(it.why)}</div>`:""}
       ${it.audio?`<details class="tz-det"><summary>Hörtext</summary><div class="tz-text small">${T(it.audio).replace(/\n/g,"<br>")}</div></details>`:it.text?`<details class="tz-det"><summary>Text</summary><div class="tz-text small">${T(it.text).replace(/\n/g,"<br>")}</div></details>`:""}</div></div>`});
     h+=`</div>`})});
   body.innerHTML=h+`<div class="tz-pad">${more}<div class="tz-row"><button type="button" class="tz-btn" data-go="home">Zu den Tests</button></div></div>`;
   if(fresh){body.scrollTop=0;fresh=false}}
  /* changing a rating of the writing redraws the totals; "auto" gives it back to the app */
  const redraw=()=>{if(view!=="review")return;const y=body.scrollTop;draw();body.scrollTop=y};review.redraw=redraw;
  review.onSa=(k,id,v,chk)=>{r.sa=r.sa||{};r.sa[k]=r.sa[k]||{};if(v==="auto")delete r.sa[k][id];else if(chk!=null)r.sa[k][id]=chk;else r.sa[k][id]=v;redraw()};
  /* spelling and grammar: asked once per letter, kept with the result */
  review.lt=()=>t.sections.forEach((sec,si)=>{if(r.taken&&!r.taken.includes(si))return;sec.parts.forEach((p,j)=>{const k=si+"."+j,txt=(r.ans[k+".w"]||"").trim();
   if(p.type!=="write"||!txt||(r.lt||{})[k]||LT[k]==="busy"||LT[k]==="fail"||!window.Schreiben)return;
   LT[k]="busy";Schreiben.check(r.ans[k+".w"]).then(res=>{delete LT[k];r.lt=r.lt||{};r.lt[k]=res;redraw()}).catch(()=>{LT[k]="fail";redraw()})})});
  LT={};review.lt();if(Object.keys(LT).length)redraw();
 }
 /* ---- Schreiben: the evaluation, point by point ---- */
 let LT={};
/* rating controls the learner opened ("Bewertung ändern"), per result */
const EDIT=new Set();
 /* DTZ: two writing tasks, the learner picks one (ans "<si>.<j>.c": 0 = A, 1 = B) */
 function wsel(p,c){return c===1&&p.alt?Object.assign({},p,p.alt,{alt:null}):p}
 const wpart=(r,si,j)=>wsel(test(r.tid).sections[si].parts[j],r.ans[si+"."+j+".c"]);
 function wan(r,si,j){const p=wpart(r,si,j),k=si+"."+j;
  return window.Schreiben?Schreiben.analyse(p,r.tid,r.ans[k+".w"]||"",(r.lt||{})[k],fill):{auto:{},points:[],checks:[],tips:[],segs:[]}}
 function writeReview(r,si,j){const p=wpart(r,si,j),k=si+"."+j,sa=(r.sa||{})[k]||{},c=CRIT[p.crit||"a1"],an=wan(r,si,j),txt=r.ans[k+".w"]||"",b1=p.crit==="b1";
  const w=writeScore(p,sa,an.auto),val=id=>sa[id]!=null?sa[id]:an.auto[id],P=x=>num(x*o.scale.factor);
  const row=id=>c.rows(p).find(x=>x.id===id);
  const how=id=>sa[id]!=null?`<button type="button" class="sw-reset" data-sa="${k}" data-id="${id}" data-v="auto">↺ wie die App</button>`:an.auto[id]!=null?`<span class="tz-sub">automatisch</span>`:"";
  /* the app's rating with a small "Bewertung ändern"; the buttons only when opened (or when nothing is rated yet) */
  const edit=(id,ctl)=>{const open=EDIT.has(r.tid+"|"+k+"|"+id)||val(id)==null,tag=`data-swtog="${r.tid}|${k}|${id}"`;
   if(open)return `<div class="sw-edit">${ctl}${val(id)!=null?`<button type="button" class="sw-link" ${tag}>fertig</button>`:""}</div>`;
   const o=row(id)&&row(id).opts,v=val(id),cur=o?(o.find(([x])=>x===+v)||[])[1]:"";
   return `<div class="sw-cur">${cur?`<b>${esc(cur)}</b> (${P(v)}) · `:""}${sa[id]!=null?"von dir geändert":"automatisch"} <button type="button" class="sw-link" ${tag}>Bewertung ändern</button></div>`};
  const opts=id=>edit(id,`<div class="tz-opts">${row(id).opts.map(([v,l])=>`<button type="button" class="tz-opt" data-sa="${k}" data-id="${id}" data-v="${v}" aria-pressed="${val(id)!=null&&+val(id)===v}">${esc(l)} (${P(v)})</button>`).join("")}${how(id)}</div>`);
  const en=s=>`<span class="sw-en">${esc(s)}</span>`;
  const chk=x=>`<li class="${x.ok?"ok":x.half?"half":"no"}"><span>${x.ok?"✓":x.half?"~":"✗"}</span><div>${esc(x.de)}${en(x.en)}${x.ok?"":`<div class="sw-tip">${esc(x.tip[0])}</div>`}</div></li>`;
  const list=e=>`<ol class="sw-errs">${e.map(e=>`<li><b class="sw-no">${e.n}</b><div><div class="sw-fix"><s>${esc(e.w)}</s>${e.rep.length?` → <ins>${esc(e.rep[0])}</ins>`:""}${e.rep.length>1?` <small>(oder ${esc(e.rep.slice(1).join(", "))})</small>`:""} <small class="sw-kind">${esc(e.kind[0])}</small>${e.free?` <small class="sw-kind sw-free">${e.free==="again"?"schon gezählt":"kein Punktabzug"}</small>`:""}</div><div class="sw-msg">${esc((e.why||[e.msg])[0])}${(e.why&&e.why[1])?en(e.why[1]):e.en?en(e.en):""}</div></div></li>`).join("")}</ol>`;
  let h=`<div class="tz-qt">${T(p.task).replace(/\n/g,"<br>")}</div>
   <div class="tz-lab">Dein Text (${words(txt)} Wörter${p.words?`, verlangt etwa ${p.words}`:""})</div>`;
  if(!txt.trim())h+=`<div class="tz-text"><i>nichts geschrieben</i></div>`;
  else h+=`<div class="tz-text sw-text">${Schreiben.marked(an,esc)}</div>
   <div class="sw-legend"><b class="sw-chip c0">1</b> Satz zu Punkt 1 · <mark class="sw-err">Wort<sup>1</sup></mark> Fehler Nr. 1 – erklärt direkt hier unten</div>
   ${an.errs&&an.errs.length?`<div class="sw-sec sw-errbox"><h4>Deine Fehler – erklärt (${an.errs.length})</h4>${list(an.errs)}${an.ltDone?"":`<p class="tz-sub">Die Rechtschreibprüfung läuft noch – gleich können weitere Fehler dazukommen.</p>`}</div>`:an.ltDone?`<div class="sw-sec sw-errbox ok"><h4>Keine Fehler gefunden – sehr gut!</h4></div>`:""}`;
  /* the marks at a glance */
  const lpN=b1?p.points.filter((_,i)=>val("lp"+i)).length:0,I=b1?[0,0,5,10,15][Math.min(lpN,4)]:0;
  const sum=b1?[["I","Inhalt: Leitpunkte behandelt","content: points covered",I,15],["II","Kommunikative Gestaltung","letter form and linking",val("k2"),15],["III","Formale Richtigkeit","grammar and spelling",val("k3"),15]]
   :p.points.map((x,i)=>[i+1,x,"",val("p"+i),3]).concat([["",`Anrede und Gruß`,"greeting and sign-off",val("ag"),1]]);
  h+=`<div class="sw-head"><span class="tz-lab">Bewertung</span><b>${w==null?"…":P(w)} / ${P(c.max)} Punkte</b></div>
   <div class="tz-sub">Die App bewertet deinen Text automatisch nach den telc-Kriterien. Siehst du es anders, tippe auf „Bewertung ändern“ – deine Wahl zählt.</div>
   <div class="sw-sum">${sum.map(([n,de,e,v,m])=>`<div><b>${n}</b><span>${T(de)}${e?en(e):""}</span><b>${v==null?"…":P(v)} / ${P(m)}</b></div>`).join("")}</div>`;
  /* I · every point of the task */
  h+=`<div class="sw-sec"><h4>${b1?"I · Inhalt – die vier Leitpunkte":"Die drei Punkte der Aufgabe"}</h4>
   <p class="tz-sub">${b1?"telc zählt, wie viele Leitpunkte du behandelst: alle 4 = 15 Punkte · 3 = 10 · 2 = 5 · weniger = 0. Bei dir: "+lpN+" → <b>"+P(I)+" Punkte</b>.":"Pro Punkt: ganzer, verständlicher Satz = 3 · nur teilweise = 1,5 · fehlt = 0."}</p>`;
  an.points.forEach(pt=>{const id=(b1?"lp":"p")+pt.i,v=val(id),ok=b1?!!v:v===3;
   h+=`<div class="sw-pt c${pt.i%4} ${pt.st}"><div class="sw-pth"><b class="sw-chip c${pt.i%4}">${pt.i+1}</b><b>${T(pt.label)}</b><span class="sw-pts">${b1?(v?"✓ zählt":"✗ zählt nicht"):P(v)+" / "+P(3)}</span></div>
    <div class="sw-why">${pt.st==="ok"?"✓":pt.st==="short"?"~":"✗"} ${esc(pt.why[0])}${en(pt.why[1])}</div>
    ${pt.hit.length?`<div class="sw-q">${pt.hit.map(g=>`„${esc(g.body)}“`).join(" ")}</div>`:""}
    ${pt.st!=="ok"&&pt.tip?`<div class="sw-tip">So geht es: „${T(pt.tip)}“</div>`:""}
    ${b1?edit(id,`<label class="tz-chk"><input type="checkbox" data-sa="${k}" data-id="${id}"${v?" checked":""}> zählt als behandelt</label>${how(id)}`):opts(id)}</div>`});
  h+=`</div>`;
  /* II · the letter's frame */
  h+=`<div class="sw-sec"><h4>${b1?"II · Kommunikative Gestaltung":"Anrede und Gruß"}</h4>
   ${b1?`<p class="tz-sub">Alles erfüllt = A (15) · eins fehlt = B (10) · zwei bis drei = C (5) · mehr = D (0). Bei dir fehlt: ${num(an.missK2||0)}.${an.short?" Dein Text ist kürzer als die Hälfte – dann gibt es höchstens C (5).":""}</p>`:""}
   <ul class="sw-list">${an.checks.map(chk).join("")}</ul>${opts(b1?"k2":"ag")}</div>`;
  /* III · mistakes */
  const st=LT[k];
  h+=`<div class="sw-sec"><h4>${b1?"III · Formale Richtigkeit":"Fehler – zum Lernen"}</h4>`;
  const list0=e=>`<ol class="sw-errs">${e.map(e=>`<li><span><s>${esc(e.w)}</s>${e.rep.length?` → <ins>${esc(e.rep[0])}</ins>`:""}${e.rep.length>1?` <small>(oder ${esc(e.rep.slice(1).join(", "))})</small>`:""}</span><small class="sw-kind">${esc(e.kind[0])}</small><div class="sw-msg">${esc(e.msg)}${e.en?en(e.en):""}</div></li>`).join("")}</ol>`;
  if(!txt.trim())h+=`<p class="tz-sub">Kein Text – nichts zu prüfen.</p>`;
  else if(an.ltDone){const n=an.counted,free=an.errs.length-n;
   h+=`<p class="tz-sub">${n?`${n} Fehler in ${an.words} Wörtern – etwa ${num(Math.round(an.per100*10)/10)} pro 100 Wörter.`:free?"Keine Fehler, die zählen – sehr gut!":"Keine Fehler gefunden – sehr gut!"}${free?` ${free} ${free===1?"Hinweis zählt":"Hinweise zählen"} nicht (Zeichensetzung, Briefform oder derselbe Fehler noch einmal) – wie bei telc.`:""}
    ${b1?" Bis 3 pro 100 Wörter = A (15) · bis 7 = B (10) · bis 12 = C (5) · mehr = D (0).":" Bei A1 kosten Fehler keine Punkte, solange man dich versteht – aber lerne aus ihnen."}${b1&&an.short?" Dein Text ist kürzer als die Hälfte – dann gibt es höchstens C (5).":""}${n?" Alle Fehler mit Erklärung stehen direkt unter deinem Text.":""}</p>
    <p class="sw-legend">Geprüft von der App und mit LanguageTool – eine automatische Prüfung findet nicht jeden Fehler.</p>`}
  else{h+=st==="fail"?`<div class="tz-warn">Keine Verbindung zur Rechtschreibprüfung (LanguageTool).${b1?" Bewerte die Formale Richtigkeit selbst oder versuche es noch einmal.":""} <button type="button" class="sw-reset" data-go="ltretry" data-k="${k}">↻ noch einmal prüfen</button></div>`
    :`<p class="tz-sub">Rechtschreibung und Grammatik werden geprüft …</p>`;
   if(an.errs.length)h+=`<p class="tz-sub">Was die App schon gefunden hat, steht mit Erklärung direkt unter deinem Text.</p>`}
  if(b1)h+=opts("k3");
  h+=`</div>`;
  /* how to get better */
  if(an.tips.length)h+=`<div class="sw-sec better"><h4>So wirst du besser</h4><ul>${an.tips.map(x=>`<li>${T(x[0])}${en(x[1])}</li>`).join("")}</ul></div>`;
  else if(txt.trim()&&an.ltDone)h+=`<div class="sw-sec better"><h4>Sehr gut!</h4><p>Alle Punkte behandelt, Brief vollständig. Vergleiche trotzdem mit der Musterlösung.</p></div>`;
  h+=`<div class="tz-lab">Musterlösung</div><div class="tz-text model">${T(p.model).replace(/\n/g,"<br>")}</div>`;
  return h}
 function solved(p){let tx=T(p.text);if(p.type==="gapmc"||p.type==="gapbank")p.items.forEach(it=>{const w=p.type==="gapmc"?it.o[it.a]:p.list[it.a];tx=tx.replace("("+it.n+")",`<b class="gap ok">(${it.n}) ${esc(w)}</b>`)});return tx}

 /* ---- input ---- */
 ov.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;
  if(b.classList.contains("tz-x")){up();return}
  if(b.classList.contains("tz-pause")){pause();return}
  if(b.dataset.start){start(b.dataset.start);return}
  if(b.dataset.sec!=null){sectionIntro(+b.dataset.sec);return}
  if(b.dataset.review){reviewFrom=view;review(b.dataset.review,true);return}
  if(b.dataset.resume){resume(b.dataset.resume);return}
  if(b.dataset.restart){const t=test(b.dataset.restart);
   if(confirm(`${t.title} neu beginnen? Was du in diesem Test schon gemacht hast, wird gelöscht.`))restart(t.id);return}
  if(b.dataset.part!=null){switchPart(+b.dataset.part);return}
  if(b.dataset.play){const k=b.dataset.play,p=b.closest(".tz-q,.tz-audio");const s=test(run.tid).sections[run.si],[,pj]=k.split(".").map(Number),part=s.parts[pj];
   const plays=part.plays||1;if((run.plays[k]||0)>=plays)return;run.plays[k]=(run.plays[k]||0)+1;save();
   const txt=k.split(".").length===3?part.items[+k.split(".")[2]].audio:part.audio;
   const left=plays-run.plays[k];b.querySelector("small").textContent=left?`noch ${left}×`:"letztes Mal";if(!left)b.disabled=true;
   /* the device did not speak at all: this play does not count – once per recording, so the limit cannot be played around */
   play(b,txt,ok=>{if(ok||!run||!(run.plays[k]>0))return;run.refund=run.refund||{};if(run.refund[k])return;run.refund[k]=1;run.plays[k]--;save();const l=plays-run.plays[k];
    b.disabled=false;b.querySelector("small").textContent=`Kein Ton – noch ${l}× · nochmal tippen`});return}
  if(b.dataset.sa){review.onSa(b.dataset.sa,b.dataset.id,b.dataset.v==="auto"?"auto":+b.dataset.v);return}
  if(b.dataset.rec){b.dataset.rec==="stop"?stopRec():startRec(b.dataset.rec);return}
  if(b.dataset.turn){if(rec)return;const k=b.dataset.turn;run.sp[k]=(run.sp[k]||0)+1;
   const p=test(run.tid).sections[run.si].parts[run.cur];while(run.sp[k]<p.turns.length&&false);save();stopAudio();drawPart();return}
  if(b.dataset.wc){run.ans[b.dataset.wc+".c"]=+b.dataset.v;save();drawPart();return}
  if(b.dataset.a){run.ans[b.dataset.a]=+b.dataset.v;save();b.parentElement.querySelectorAll(".tz-opt").forEach(x=>x.setAttribute("aria-pressed",String(x===b)));return}
  const g=b.dataset.go;
  if(g==="choose"){choose();return}
  if(g==="unpause"){unpause();return}
  if(g==="begin"){begin();return}
  if(g==="handin"){tick();if(run.si==null)return;const n=unansweredPart(run.si,run.cur),p=test(run.tid).sections[run.si].parts[run.cur];
   if(!confirm(n?`Noch ${n} ${n===1?"Aufgabe":"Aufgaben"} ohne Antwort. ${tabName(p)} trotzdem abgeben?`:`${tabName(p)} abgeben? Danach kannst du ihn nicht mehr ändern.`))return;
   stopAudio();run.done[pk(run.si,run.cur)]=true;nextPart();return}
  if(b.dataset.swtog){const x=b.dataset.swtog;EDIT.has(x)?EDIT.delete(x):EDIT.add(x);const y=body.scrollTop;review.redraw();body.scrollTop=y;return}
  if(g==="ltretry"){delete LT[b.dataset.k];review.lt();return}
  if(g==="home"){home();return}
  if(g==="wrong"){const on=b.getAttribute("aria-pressed")!=="true";b.setAttribute("aria-pressed",String(on));body.classList.toggle("only-wrong",on);return}});
 ov.addEventListener("change",e=>{const el=e.target;
  if(el.matches(".tz-sel")){run.ans[el.dataset.a]=el.value===""?null:+el.value;save();return}
  if(el.matches("input[type=checkbox][data-sa]")){review.onSa(el.dataset.sa,el.dataset.id,null,el.checked)}});
 ov.addEventListener("input",e=>{const el=e.target;
  if(el.matches(".tz-in")){run.ans[el.dataset.a]=el.value;save();return}
  if(el.matches(".tz-write")){run.ans[el.dataset.w+".w"]=el.value;save();const wc=el.nextElementSibling;if(wc)wc.firstElementChild.textContent=words(el.value)}});
  /* Leaving for another app (or the phone closing the page) pauses the test. */
 document.addEventListener("visibilitychange",()=>{if(document.hidden&&view==="section")pause()});
 addEventListener("pagehide",()=>{if(view==="section")pause(true)});
 button.onclick=open;entry.onclick=open;label();
 return {button,entry,open,close}}
window.Pruefung=Pruefung;

/* The practice page: Hören, Lesen, Schreiben, Sprechen in their colours in the
   nav and on their headings; the nav link of the part you are reading is filled. */
window.skillNav=function(nav){
 const key=s=>/h(ö|oe)r/i.test(s)?"hoeren":/sprech/i.test(s)?"sprechen":/schreib/i.test(s)?"schreiben":/les/i.test(s)?"lesen":"";
 const pairs=[...nav.querySelectorAll('a[href^="#"]')].map(a=>{const s=document.getElementById(a.hash.slice(1));if(!s)return null;
  const k=key((s.querySelector("h2")||s).textContent);if(k){a.classList.add("sk-"+k);s.classList.add("sk-"+k)}return [a,s]}).filter(Boolean);
 let cur=null,busy=false;
 function mark(){busy=false;const top=parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop)||0;
  let on=null;pairs.forEach(([a,s])=>{if(s.offsetParent!==null&&s.getBoundingClientRect().top<=top+40)on=a});
  if(!on&&pairs.length)on=pairs[0][0];if(on===cur)return;
  if(cur){cur.classList.remove("on");cur.removeAttribute("aria-current")}cur=on;
  if(on){on.classList.add("on");on.setAttribute("aria-current","true");
   const l=on.offsetLeft-nav.offsetLeft;if(l<nav.scrollLeft||l+on.offsetWidth>nav.scrollLeft+nav.clientWidth)nav.scrollLeft=l-8}}
 addEventListener("scroll",()=>{if(!busy){busy=true;requestAnimationFrame(mark)}},{passive:true});
 addEventListener("resize",mark);mark()};
})();
