"use strict";
let lang=localStorage.getItem("chital-lang")||"en",tab="guide",answers={},clueSel={};
let logs=[];try{logs=JSON.parse(localStorage.getItem("chital-logs")||"[]");}catch(e){logs=[];}
let best=Number(localStorage.getItem("chital-best")||0);
const T={en:{sub:"Offline bilingual field guide to the chital (spotted deer, Axis axis) of Bangladesh — Sundarbans herds, survey numbers with their sources, and how to tell it from the barking deer.",tabs:{guide:"Guide",places:"Places",survey:"Surveys",id:"ID Helper",log:"Sighting Log",quiz:"Quiz",data:"Data"},foot:"Facts are source-labelled in the app. Survey figures differ by source and are shown with attribution — not merged. Works fully offline; your log stays in this browser.",search:"Search places…",all:"All",current:"Current range",introduced:"Introduced",historical:"Historical",empty:"Nothing matches. Try another search.",from:"From survey",to:"To survey",calc:"Compare",area:"Area (hectares)",density:"Assumed density (deer per km²) — your assumption, not a published figure",estimate:"Estimate",expected:"Expected deer (rough, from your assumption):",place:"Place",date:"Date",kind:"Sign type",count:"How many (1–500, optional)",add:"Add entry",sighting:"Sighting",tracks:"Tracks / hoofprints",call:"Call heard",antler:"Shed antler found",noLog:"No entries yet. Add your first sighting above.",del:"Delete",score:"Score",best:"Best score",submit:"Check answers",export:"Export JSON",import:"Import JSON",erase:"Erase all data",eraseHint:"Type DELETE to confirm erasing your log and scores.",clueHint:"Pick the deer each clue points to, then check.",check:"Check clues",correct:"correct",dataHint:"Export downloads a JSON backup of your sighting log. Import validates every entry before replacing your log."},
bn:{sub:"বাংলাদেশের চিত্রা হরিণের (Axis axis) অফলাইন দ্বিভাষিক ফিল্ড গাইড — সুন্দরবনের দল, সূত্রসহ জরিপের সংখ্যা, আর মায়া হরিণ থেকে আলাদা করার উপায়।",tabs:{guide:"গাইড",places:"জায়গা",survey:"জরিপ",id:"শনাক্তকরণ",log:"দেখার লগ",quiz:"কুইজ",data:"ডেটা"},foot:"তথ্যগুলো অ্যাপে সূত্রসহ দেওয়া। জরিপের সংখ্যা সূত্রভেদে আলাদা — মিশিয়ে না দিয়ে সূত্রসহ দেখানো হয়েছে। পুরোপুরি অফলাইনে চলে; আপনার লগ এই ব্রাউজারেই থাকে।",search:"জায়গা খুঁজুন…",all:"সব",current:"বর্তমান বিস্তার",introduced:"ছাড়া হয়েছে",historical:"ঐতিহাসিক",empty:"কিছু মিলল না। অন্য কিছু খুঁজুন।",from:"যে জরিপ থেকে",to:"যে জরিপ পর্যন্ত",calc:"তুলনা করুন",area:"এলাকা (হেক্টর)",density:"ধরা ঘনত্ব (প্রতি বর্গকিমিতে হরিণ) — আপনার অনুমান, প্রকাশিত সংখ্যা নয়",estimate:"হিসাব করুন",expected:"প্রত্যাশিত হরিণ (মোটামুটি, আপনার অনুমান থেকে):",place:"জায়গা",date:"তারিখ",kind:"চিহ্নের ধরন",count:"কয়টি (১–৫০০, ঐচ্ছিক)",add:"যোগ করুন",sighting:"দেখা",tracks:"পায়ের ছাপ",call:"ডাক শোনা",antler:"ঝরা শিং পাওয়া",noLog:"এখনো কোনো এন্ট্রি নেই। উপরে প্রথম দেখাটি যোগ করুন।",del:"মুছুন",score:"স্কোর",best:"সেরা স্কোর",submit:"উত্তর যাচাই করুন",export:"JSON রপ্তানি",import:"JSON আমদানি",erase:"সব ডেটা মুছুন",eraseHint:"লগ ও স্কোর মোছা নিশ্চিত করতে DELETE লিখুন।",clueHint:"প্রতিটি সূত্র কোন হরিণের দিকে ইঙ্গিত করে বাছুন, তারপর যাচাই করুন।",check:"সূত্র যাচাই করুন",correct:"সঠিক",dataHint:"রপ্তানিতে আপনার দেখার লগের JSON ব্যাকআপ নামবে। আমদানিতে লগ বদলানোর আগে প্রতিটি এন্ট্রি যাচাই হয়।"}};
const $=id=>document.getElementById(id),t=()=>T[lang],num=n=>lang==="bn"?toBnDigits(n):String(n);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
function save(){localStorage.setItem("chital-logs",JSON.stringify(logs));localStorage.setItem("chital-best",String(best));}
function renderTabs(){$("tabs").innerHTML=Object.keys(t().tabs).map(k=>`<button type="button" role="tab" data-tab="${k}" class="${tab===k?"on":""}">${t().tabs[k]}</button>`).join("");
document.querySelectorAll("[data-tab]").forEach(b=>b.onclick=()=>{tab=b.dataset.tab;render();});}
function render(){$("subtitle").textContent=t().sub;$("foot").textContent=t().foot;$("langBtn").textContent=lang==="en"?"বাংলা":"English";document.documentElement.lang=lang==="bn"?"bn":"en";renderTabs();
const m=$("main");
if(tab==="guide"){m.innerHTML=`<div class="grid">${FACTS.map(f=>`<article class="card"><p>${esc(lang==="bn"?f.bn:f.en)}</p><p class="src">${esc(f.src)}</p></article>`).join("")}</div>`;}
else if(tab==="places"){m.innerHTML=`<input id="q" type="search" placeholder="${t().search}" aria-label="${t().search}">
<select id="cat"><option value="all">${t().all}</option><option value="current">${t().current}</option><option value="introduced">${t().introduced}</option><option value="historical">${t().historical}</option></select><div id="list"></div>`;
const draw=()=>{const r=searchPlaces($("q").value,$("cat").value);$("list").innerHTML=r.length?`<div class="grid">${r.map(p=>`<article class="card"><span class="tag">${t()[p.cat]}</span><h3>${esc(lang==="bn"?p.bn:p.en)}</h3><p>${esc(lang==="bn"?p.dbn:p.den)}</p></article>`).join("")}</div>`:`<p class="empty">${t().empty}</p>`;};
$("q").oninput=draw;$("cat").onchange=draw;draw();}
else if(tab==="survey"){const opts=SURVEYS.map((s,i)=>`<option value="${i}">${num(s.year)} — ${num(s.count.toLocaleString("en-IN"))} (${esc(lang==="bn"?s.srcbn:s.src)})</option>`).join("");
m.innerHTML=`<div class="grid">${SURVEYS.map(s=>`<article class="card"><div class="big">${num(s.count.toLocaleString("en-IN"))}</div><p>${num(s.year)}</p><p class="src">${esc(lang==="bn"?s.srcbn:s.src)}</p></article>`).join("")}</div>
<div class="card" style="margin-top:14px"><label>${t().from}</label><select id="from">${opts}</select><label>${t().to}</label><select id="to">${opts}</select>
<button class="btn" id="cmp" type="button">${t().calc}</button><p id="cmpOut" aria-live="polite"></p></div>
<div class="card" style="margin-top:14px"><label>${t().area}</label><input id="area" type="number" min="1" value="1000">
<label>${t().density}</label><input id="dens" type="number" min="0" step="0.1" value="10">
<button class="btn" id="est" type="button">${t().estimate}</button><p id="estOut" aria-live="polite"></p></div>`;
$("to").value="1";
$("cmp").onclick=()=>{const r=growth(Number($("from").value),Number($("to").value));$("cmpOut").innerHTML=r.error?`<span class="err">${esc(r.error)}</span>`:`<span class="big">${r.diff>=0?"+":""}${num(r.diff.toLocaleString("en-IN"))}</span> (${num(r.pct)}%, ${num(r.years)} ${lang==="bn"?"বছর":"years"})`;};
$("est").onclick=()=>{const r=herdEstimate(Number($("area").value),Number($("dens").value));$("estOut").innerHTML=r.error?`<span class="err">${esc(r.error)}</span>`:`${t().expected} <span class="big">${num(r.expected)}</span>`;};}
else if(tab==="id"){m.innerHTML=`<p>${t().clueHint}</p>`+CLUES.map((c,i)=>`<div class="card" style="margin-bottom:10px"><p>${esc(lang==="bn"?c.bn:c.en)}</p>${DEER.map(d=>`<button type="button" class="quizopt ${clueSel[i]===d.id?"sel":""}" data-clue="${i}" data-deer="${d.id}">${esc(lang==="bn"?d.bn:d.en)}</button>`).join("")}</div>`).join("")+
`<button class="btn" id="checkClues" type="button">${t().check}</button><p id="clueOut" aria-live="polite"></p>`;
document.querySelectorAll("[data-clue]").forEach(b=>b.onclick=()=>{clueSel[b.dataset.clue]=b.dataset.deer;render();});
$("checkClues").onclick=()=>{const s=CLUES.reduce((a,c,i)=>a+(clueSel[i]===c.a?1:0),0);$("clueOut").innerHTML=`<span class="big">${num(s)}/${num(CLUES.length)}</span> ${t().correct}`;};}
else if(tab==="log"){const today=new Date().toISOString().slice(0,10);
m.innerHTML=`<div class="card"><label>${t().place}</label><input id="lp" type="text" placeholder="Sundarbans fringe / সুন্দরবনের কিনারা">
<label>${t().date}</label><input id="ld" type="date" value="${today}" max="${today}">
<label>${t().kind}</label><select id="lk"><option value="sighting">${t().sighting}</option><option value="tracks">${t().tracks}</option><option value="call">${t().call}</option><option value="antler">${t().antler}</option></select>
<label>${t().count}</label><input id="lc" type="number" min="1" max="500">
<button class="btn" id="addLog" type="button">${t().add}</button><p id="logErr" class="err" aria-live="polite"></p></div>
<div id="logList" style="margin-top:14px">${logs.length?logs.map((l,i)=>`<div class="card" style="margin-bottom:10px"><strong>${esc(l.place)}</strong> — ${num(l.date)} · ${t()[l.kind]||esc(l.kind)}${l.count?" · ×"+num(l.count):""} <button type="button" class="btn danger" data-del="${i}" style="float:right;padding:4px 12px">${t().del}</button></div>`).join(""):`<p class="empty">${t().noLog}</p>`}</div>`;
$("addLog").onclick=()=>{const e={place:$("lp").value.trim(),date:$("ld").value,kind:$("lk").value,count:$("lc").value?Number($("lc").value):""};
const errs=validateLog(e,today);if(errs.length){$("logErr").textContent=errs.join("; ");return;}logs.unshift(e);save();render();};
document.querySelectorAll("[data-del]").forEach(b=>b.onclick=()=>{logs.splice(Number(b.dataset.del),1);save();render();});}
else if(tab==="quiz"){m.innerHTML=QUIZ.map((q,i)=>`<div class="card" style="margin-bottom:10px"><p><strong>${num(i+1)}.</strong> ${esc(lang==="bn"?q.qbn:q.q)}</p>${(lang==="bn"?q.obn:q.o).map((o,j)=>`<button type="button" class="quizopt ${answers[i]===j?"sel":""}" data-q="${i}" data-o="${j}">${esc(o)}</button>`).join("")}</div>`).join("")+
`<button class="btn" id="checkQuiz" type="button">${t().submit}</button><p id="quizOut" aria-live="polite">${t().best}: ${num(best)}/${num(QUIZ.length)}</p>`;
document.querySelectorAll("[data-q]").forEach(b=>b.onclick=()=>{answers[b.dataset.q]=Number(b.dataset.o);render();});
$("checkQuiz").onclick=()=>{const s=scoreQuiz(answers);if(s>best){best=s;save();}$("quizOut").innerHTML=`<span class="big">${num(s)}/${num(QUIZ.length)}</span> · ${t().best}: ${num(best)}/${num(QUIZ.length)}`;renderTabs();};}
else if(tab==="data"){m.innerHTML=`<div class="card"><p>${t().dataHint}</p>
<button class="btn" id="exp" type="button">${t().export}</button>
<label style="display:block;margin-top:16px">${t().import}</label><input id="imp" type="file" accept="application/json">
<p id="dataOut" aria-live="polite"></p>
<label style="display:block;margin-top:16px">${t().eraseHint}</label><input id="eraseWord" type="text" autocomplete="off">
<button class="btn danger" id="erase" type="button">${t().erase}</button></div>`;
$("exp").onclick=()=>{const blob=new Blob([JSON.stringify({app:"chital-bd",version:1,logs},null,2)],{type:"application/json"});const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="chital-bd-export.json";a.click();URL.revokeObjectURL(a.href);};
$("imp").onchange=()=>{const f=$("imp").files[0];if(!f)return;f.text().then(txt=>{let d;try{d=JSON.parse(txt);}catch(e){$("dataOut").innerHTML=`<span class="err">Invalid JSON</span>`;return;}
const errs=validateImport(d);if(errs.length){$("dataOut").innerHTML=`<span class="err">${esc(errs.join("; "))}</span>`;return;}
logs=d.logs;save();$("dataOut").innerHTML=`<span class="ok">Imported ${num(logs.length)} entries.</span>`;});};
$("erase").onclick=()=>{if($("eraseWord").value!=="DELETE"){$("dataOut").innerHTML=`<span class="err">Type DELETE first.</span>`;return;}
logs=[];best=0;answers={};clueSel={};save();$("dataOut").innerHTML=`<span class="ok">Erased.</span>`;};}}
$("langBtn").onclick=()=>{lang=lang==="en"?"bn":"en";localStorage.setItem("chital-lang",lang);render();};
render();
