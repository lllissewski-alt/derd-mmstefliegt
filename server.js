const express=require("express"),http=require("http"),{Server}=require("socket.io");
const app=express(),srv=http.createServer(app),io=new Server(srv);
app.use(express.static(__dirname+"/public"));
const KEY=process.env.ANTHROPIC_API_KEY,MODEL=process.env.CLAUDE_MODEL||"claude-haiku-5-5",TTS=process.env.OPENAI_API_KEY;
const COL=["#7c3aed","#db2777","#f59e0b","#16a34a","#0ea5e9","#ef4444","#14b8a6","#64748b"],JT=["pass","hint","time"];
const sleep=ms=>new Promise(r=>setTimeout(r,ms)),pick=a=>a[Math.random()*a.length|0],shuf=a=>[...a].sort(()=>Math.random()-.5),rnd=(a,b)=>a+(Math.random()*(b-a+1)|0);
const TXT=`Wie heißt die Hauptstadt von Australien?|Canberra
Wie viele Bundesländer hat Deutschland?|16|sechzehn
Welches Tier ist das größte Landsäugetier?|Elefant
Welcher Planet ist der Sonne am nächsten?|Merkur
Wer malte die Mona Lisa?|Leonardo da Vinci|da Vinci
Wie lautet das chemische Symbol für Gold?|Au
In welchem Land steht der Eiffelturm?|Frankreich
Wie viele Kontinente gibt es?|7|sieben
Welche Farbe entsteht aus Blau und Gelb?|Grün
Wie heißt der längste Fluss Deutschlands?|Rhein
In welchem Jahr fiel die Berliner Mauer?|1989
Wie heißt die Hauptstadt von Spanien?|Madrid
Wie viele Beine hat eine Spinne?|8|acht
Welcher Ozean ist der größte?|Pazifik|Pazifischer Ozean
Wer schrieb Faust?|Goethe
Wie heißt die Währung in Japan?|Yen
Wie heißt der höchste Berg der Welt?|Mount Everest|Everest
Welches Metall ist bei Raumtemperatur flüssig?|Quecksilber
Wie heißt die Hauptstadt von Kanada?|Ottawa
Wie viele Saiten hat eine normale Gitarre?|6|sechs
Welches ist das größte Land der Erde?|Russland
Welcher Planet ist der größte?|Jupiter
Welches Element hat das Symbol O?|Sauerstoff
Wer entdeckte 1492 Amerika?|Kolumbus|Christoph Kolumbus
Welche Sprache spricht man in Brasilien?|Portugiesisch
Wie heißt die Hauptstadt von Italien?|Rom
Welches Tier ist das schnellste Landtier?|Gepard
Wer gilt als Erfinder der Glühbirne?|Edison|Thomas Edison
Aus welchem Land kommt Sushi?|Japan
Wie heißt die Hauptstadt der Schweiz?|Bern
Wie viele Farben hat ein Regenbogen?|7|sieben
Welches Gas brauchen Pflanzen zur Fotosynthese?|Kohlendioxid|CO2
Wer komponierte die Mondscheinsonate?|Beethoven
In welcher Stadt steht das Brandenburger Tor?|Berlin
Wie heißt Marios Bruder im Videospiel?|Luigi
Welcher Vogel legt die größten Eier?|Strauß
Wie nennt man Wasser im festen Zustand?|Eis
Welches Land hat die Form eines Stiefels?|Italien
Wie heißt die Hauptstadt von Portugal?|Lissabon
Welcher Vogel kann rückwärts fliegen?|Kolibri
Wie heißt der Kapitän der Nautilus bei Jules Verne?|Nemo|Kapitän Nemo
Wie viele Ringe hat die olympische Flagge?|5|fünf`.split("\n").map(l=>{const [q,...a]=l.split("|");return{q,a,type:"text"}});
const EST=`Wie hoch ist der Eiffelturm in Metern?|330|.15
Wie viele Millionen Einwohner hat Berlin (gerundet)?|3.8|.15
Wie viele Knochen hat ein erwachsener Mensch?|206|.15
Wie lang ist der Rhein in Kilometern?|1230|.15
Wie hoch ist die Zugspitze in Metern?|2962|.1
Wie viele Minuten braucht das Sonnenlicht bis zur Erde?|8.3|.25
Wie alt ist die Erde in Milliarden Jahren?|4.5|.2
Wie viele Tasten hat ein Klavier?|88|.1
Wie viele Länder sind in der EU?|27|.1
Wie viele Zähne hat ein Erwachsener?|32|.15
Wie tief ist der Marianengraben in Metern?|10900|.15
Wie lang ist der Äquator in Kilometern?|40075|.1
Wie hoch ist der Mount Everest in Metern?|8849|.1`.split("\n").map(l=>{const [q,a,t]=l.split("|");return{q:"Schätze: "+q,a:[a],type:"est",tol:+t}});
const WORDS=["Schmetterling","Kartoffel","Fahrrad","Regenbogen","Bibliothek","Krokodil","Computer","Schokolade","Wasserfall","Fußball","Känguru","Sonnenschein","Elefant","Kühlschrank","Abenteuer","Gitarre","Zauberer","Pinguin","Feuerwehr","Marmelade"];
const DUMB=["Pizza","Der Mond","Bayern München","42","Hund","Schnitzel","Napoleon","Ich sag mal Berlin","Mario","WLAN","Kartoffel","Dinosaurier"];
const NAMES=["Lena","Max","Tobi","Jule","Finn","Mia","Ole","Emma","Ben"],AV=["🐸","🐼","🦁","🐙","🦄","🐵","🐧","🤖","👽","🧙","🥷","🦖","🐱","🐶","🐷"];
function gen(){const x=Math.random(),w=pick(WORDS);
if(x<.5){const a=rnd(3,19),b=rnd(3,19),p=pick([10,20,25,50]),n=rnd(2,9)*20;const t=pick([[`${a} × ${b}`,a*b],[`${rnd(100,500)} + ${rnd(100,500)}`],[`${p}% von ${n*5}`,n*5*p/100],[`${a*b} ÷ ${b}`,a]]);
const v=t[1]!==undefined?t[1]:eval(t[0].replace("+","+"));return{q:"Rechne: "+t[0],a:[String(v)],type:"num",tol:0}}
const k=Math.random();
if(k<.4)return{q:`Buchstabiere rückwärts: ${w}`,a:[w.split("").reverse().join("")],type:"exact"};
if(k<.7)return{q:`Wie viele Buchstaben hat das Wort „${w}“?`,a:[String(w.length)],type:"num",tol:0};
const i=rnd(1,Math.min(5,w.length));return{q:`Welcher ist der ${i}. Buchstabe von „${w}“?`,a:[w[i-1].toUpperCase()],type:"exact"}}
const fold=s=>String(s).toLowerCase().trim().replace(/[.!?]/g,"").replace(/ä/g,"ae").replace(/ö/g,"oe").replace(/ü/g,"ue").replace(/ß/g,"ss");
function lev(a,b){const m=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){let p=m[0];m[0]=i;for(let j=1;j<=b.length;j++){const t=m[j];m[j]=Math.min(m[j]+1,m[j-1]+1,p+(a[i-1]===b[j-1]?0:1));p=t}}return m[b.length]}
const fuzzy=(a,ans)=>{a=fold(a);return ans.some(r=>{r=fold(r);return r.length<=3?a.split(/\s+/).includes(r):a.includes(r)||lev(a,r)<=Math.floor(r.length/4)})};
async function claude(prompt,max){const r=await fetch("https://api.anthropic.com/v1/messages",{method:"POST",headers:{"content-type":"application/json","x-api-key":KEY,"anthropic-version":"2023-06-01"},body:JSON.stringify({model:MODEL,max_tokens:max,messages:[{role:"user",content:prompt}]})});const j=await r.json();return j.content[0].text}
async function judge(Q,a,ai){a=String(a);
if(Q.type==="exact"){const n=s=>fold(s).replace(/[^a-z0-9]/g,"");return n(a)===n(Q.a[0])}
if(Q.type==="num"||Q.type==="est"){const m=a.replace(",",".").match(/-?\d+(\.\d+)?/);if(!m)return false;const v=parseFloat(Q.a[0]);return Math.abs(+m[0]-v)<=Math.abs(v)*(Q.tol||0)+1e-9}
if(!ai||!KEY)return fuzzy(a,Q.a);
try{const t=await claude(`Quizfrage: ${Q.q}\nRichtige Antwort: ${Q.a.join(" / ")}\nAntwort des Spielers: ${a}\nIst die Antwort inhaltlich richtig? Rechtschreib- und Tippfehler, andere Formulierungen und Synonyme sind egal. Antworte nur mit JA oder NEIN.`,5);return /^ja/i.test(t.trim())}catch(e){return fuzzy(a,Q.a)}}
function hintFor(Q){if(Q.hint)return Q.hint;const a=Q.a[0],v=parseFloat(a);
if(Q.type==="num"||Q.type==="est")return `Die Zahl liegt zwischen ${Math.floor(v*.6)} und ${Math.ceil(v*1.5)}.`;
if(a.length===1)return "Es ist ein "+("AEIOUÄÖÜ".includes(a)?"Vokal.":"Konsonant.");
return Q.type==="exact"?`Das Wort beginnt mit „${a[0].toUpperCase()}“ und hat ${a.length} Buchstaben.`:`Die Antwort hat ${a.replace(/ /g,"").length} Buchstaben.`}
async function refill(r){if(KEY)try{const t=await claude(`Erstelle 20 abwechslungsreiche deutsche Quizfragen (Thema: ${r.set.cat==="Mix"?"gemischtes Wissen":r.set.cat}, leicht bis mittel), 14 normale Fragen mit kurzer eindeutiger Antwort und 6 Schätzfragen (t="est", a = eine Zahl, tol = erlaubte Abweichung 0.1 bis 0.25). Gib zu jeder Frage einen kleinen Tipp "h", der die Antwort nicht verrät. Bereits gestellt, nicht wiederholen: ${[...r.seen].slice(-40).join(" | ")}. Nur JSON: [{"q":"...","a":["Antwort","Alternative"],"t":"text","tol":0,"h":"..."}]`,4000);
r.pool=JSON.parse(t.slice(t.indexOf("["),t.lastIndexOf("]")+1)).map(x=>({q:x.t==="est"&&!/^Schätze/.test(x.q)?"Schätze: "+x.q:x.q,a:x.a.map(String),type:x.t==="est"?"est":"text",tol:x.tol||.15,hint:x.h}))}catch(e){}
if(!r.pool.length)r.pool=shuf([...TXT,...EST,...TXT])}
async function nextQ(r){for(let i=0;i<40;i++){let Q;if(Math.random()<.3)Q=gen();else{if(!r.pool.length)await refill(r);Q=r.pool.pop()}
if(Q&&!r.seen.has(Q.q)){r.seen.add(Q.q);return Q}}r.seen.clear();return gen()}
function typo(s){if(s.length<4)return s;const i=1+Math.random()*(s.length-2)|0;return Math.random()<.5?s.slice(0,i)+s.slice(i+1):s.slice(0,i)+s[i]+s.slice(i)}
function botAns(p,Q){const ok=Math.random()<p.skill,v=parseFloat(Q.a[0]);
if(Q.type==="num"||Q.type==="est"){const t=Q.tol||0;if(ok)return String(Math.round(v*(1+(Math.random()*2-1)*t*.8)*100)/100);const d=Math.random()<.5?-1:1;return String(t?Math.round(v*(1+d*(t+.15+Math.random()*.6))):v+d*rnd(1,9))}
if(Q.type==="exact")return ok?Q.a[0]:typo(Q.a[0]);
if(ok){const a=pick(Q.a);return Math.random()<.25?typo(a):a}
const x=Math.random();if(x<.5)return pick(TXT).a[0];if(x<.65)return pick(["Keine Ahnung","Hmm, weiß nicht","Ähm... Dienstag?"]);return pick(DUMB)}
const rooms=new Map();
function mk(pub){let c;do c=Array.from({length:4},()=>"ABCDEFGHJKMNPQRSTUVWXYZ23456789"[Math.random()*31|0]).join("");while(rooms.has(c));const r={code:c,pub,ps:[],on:false,dead:false,pool:[],seen:new Set(),pend:null,cur:null,timer:null,set:{hearts:3,t:15,per:2,fin:5,cat:"Mix",jok:3}};rooms.set(c,r);return r}
const emit=(r,e,d)=>io.to(r.code).emit(e,d),host=r=>r.ps.find(p=>!p.bot);
const sync=r=>emit(r,"room",{code:r.code,pub:r.pub,on:r.on,host:host(r)?.id,hmax:r.set.hearts,per:r.set.per,t:r.set.t,ai:!!KEY,tts:!!TTS,ps:r.ps.map(p=>({id:p.id,name:p.name,av:p.av,color:p.color,motto:p.motto,pic:p.pic,h:p.h,dots:p.dots,jk:p.jk,bot:!!p.bot}))});
function join(sock,r,d){if(r.on||r.ps.length>=10)return sock.emit("err","Raum ist voll oder das Spiel läuft schon.");
clearTimeout(r.grace);sock.join(r.code);sock.rm=r;const pic=typeof d.pic==="string"&&d.pic.startsWith("data:image/jpeg;base64,")&&d.pic.length<45000?d.pic:"";
r.ps.push({id:sock.id,name:String(d.name||"Spieler").slice(0,14),av:String(d.av||"🦊").slice(0,4),color:/^#[0-9a-f]{6}$/i.test(d.color)?d.color:"#7c3aed",motto:String(d.motto||"").slice(0,30),pic,h:3,log:[],dots:[],jk:[]});sync(r);
if(r.pub){if(r.ps.length>=10)begin(r,4);else if(!r.timer){r.timer=setTimeout(()=>begin(r,4),20000);emit(r,"count",20)}}}
function drop(sock){const r=sock.rm;if(!r)return;sock.leave(r.code);sock.rm=null;const p=r.ps.find(x=>x.id===sock.id);if(!p)return;
if(!r.on)r.ps=r.ps.filter(x=>x!==p);else{p.bot=true;p.skill=.5}
if(r.pend){r.pend.ids=r.pend.ids.filter(i=>i!==p.id);if(r.pend.ids.every(i=>i in r.pend.got))r.pend.done()}
if(!host(r)){if(r.on){r.dead=true;clearTimeout(r.timer);rooms.delete(r.code);if(r.pend)r.pend.done()}else{clearTimeout(r.grace);r.grace=setTimeout(()=>{if(!host(r)){r.dead=true;clearTimeout(r.timer);rooms.delete(r.code)}},120000)}}else sync(r)}
function submit(sock,v){const r=sock.rm,w=r&&r.pend;if(!w||!w.ids.includes(sock.id)||sock.id in w.got)return;w.got[sock.id]=v;if(w.ids.every(i=>i in w.got))w.done()}
const ask=(r,ids,ms)=>new Promise(res=>{const got={};let t,end=Date.now()+ms;const done=()=>{clearTimeout(t);r.pend=null;res(got)};t=setTimeout(done,ms);
r.pend={ids,got,done,left:()=>Math.max(0,end-Date.now()),ext:x=>{clearTimeout(t);const l=Math.max(0,end-Date.now())+x;end=Date.now()+l;t=setTimeout(done,l)}}});
function begin(r,min,d){if(r.on||r.dead||!host(r))return;clearTimeout(r.timer);r.timer=null;
if(d){const c=(v,a,b)=>Math.min(b,Math.max(a,Math.round(+v)||a));r.set={hearts:c(d.hearts,1,5),t:[10,15,20].includes(+d.t)?+d.t:15,per:c(d.per,1,3),fin:+d.fin===10?10:5,cat:String(d.cat||"Mix").slice(0,20),jok:c(d.jok,0,3)}}
const want=Math.max(min,r.ps.length);while(r.ps.length<want){const n=pick(NAMES.filter(x=>!r.ps.some(p=>p.name===x)));const used=r.ps.map(p=>p.av);r.ps.push({id:"bot"+Math.random(),name:n,av:pick(AV.filter(a=>!used.includes(a))),color:pick(COL),motto:"",h:3,log:[],dots:[],jk:[],bot:true,skill:.45+Math.random()*.35})}
r.ps.forEach(p=>{p.h=r.set.hearts;p.jk=p.bot?[]:JT.slice(0,r.set.jok);p.dots=[];p.log=[]});r.on=true;sync(r);play(r).catch(e=>{if(e!=="x")console.error(e)})}
async function play(r){
const T=r.set.t*1000,nap=async ms=>{await sleep(ms);if(r.dead)throw"x"},alive=()=>r.ps.filter(p=>p.h>0),lead=t=>800+t.length*75+(TTS?1200:0);
async function doTurn(p,Q,label,forced){
r.cur={id:p.id,Q,forced:!!forced,fin:false};emit(r,"q",{id:p.id,text:Q.q,label,forced:!!forced});await nap(lead(Q.q));emit(r,"go",{id:p.id,ms:T});
let a;if(p.bot){await nap(2500+Math.random()*(T-5500));a=botAns(p,Q)}else{const g=await ask(r,[p.id],T);if(r.dead)throw"x";a=g[p.id]||"(keine Antwort)"}
emit(r,"stop");
if(a==="__pass__"&&!forced){p.dots.push("s");sync(r);emit(r,"verdict",{id:p.id,name:p.name,pass:1});await nap(2500);const al=alive(),o=al[(al.indexOf(p)+1)%al.length];if(o&&o!==p)await doTurn(o,Q,"Weitergegeben von "+p.name,true);return}
const ok=await judge(Q,a,!p.bot);p.log.push({q:Q.q,a,ok,r:Q.a[0]});p.dots.push(ok?"g":"r");sync(r);
emit(r,"verdict",{id:p.id,name:p.name,a,ok,right:Q.a[0]});await nap(ok?3000:5000)}
let round=0;
while(alive().length>2){round++;const order=alive();order.forEach(p=>{p.log=[];p.dots=[]});sync(r);emit(r,"round",round);await nap(1500);
for(let k=0;k<r.set.per;k++)for(const p of order){if(p.h<1)continue;await doTurn(p,await nextQ(r),"Runde "+round)}
const cand=alive();emit(r,"vote",{ps:cand.map(p=>({id:p.id,wrong:p.log.filter(l=>!l.ok)})),ms:30000});
const humans=cand.filter(p=>!p.bot).map(p=>p.id);const g=humans.length?await ask(r,humans,30000):{};if(r.dead)throw"x";
const tally=Object.fromEntries(cand.map(p=>[p.id,0]));
for(const [id,v] of Object.entries(g))if(v!==id&&id in tally&&v in tally)tally[v]++;
for(const b of cand.filter(p=>p.bot)){const w=cand.filter(x=>x!==b).map(x=>[x,x.log.filter(l=>!l.ok).length+Math.random()*1.2]).sort((x,y)=>y[1]-x[1])[0][0];tally[w.id]++}
const mx=Math.max(...Object.values(tally)),out=pick(cand.filter(p=>tally[p.id]===mx));out.h--;sync(r);
emit(r,"result",{tally:cand.map(p=>({name:p.name,v:tally[p.id]})),out:out.name,dead:out.h<1});await nap(6000)}
const f=alive();f.forEach(p=>p.dots=[]);sync(r);let sc=[0,0],n=0;emit(r,"final",f.map(p=>p.name));await nap(4000);
while(n<r.set.fin||sc[0]===sc[1]){n++;const Q=await nextQ(r);r.cur={id:"all",Q,fin:true};
emit(r,"q",{id:"all",text:Q.q,label:n>r.set.fin?"Stechen":`Finale ${n} von ${r.set.fin}`});await nap(lead(Q.q));emit(r,"go",{id:"all",ms:T});
const hs=f.filter(p=>!p.bot).map(p=>p.id);let g={};if(hs.length)g=await ask(r,hs,T);else await nap(5000);if(r.dead)throw"x";
emit(r,"stop");const res=await Promise.all(f.map(p=>p.bot?judge(Q,botAns(p,Q),false):judge(Q,g[p.id]||"",true)));
res.forEach((x,i)=>{if(x)sc[i]++});
emit(r,"fverdict",{right:Q.a[0],res:f.map((p,i)=>({name:p.name,ok:res[i]})),sc});await nap(6000)}
const w=sc[0]>sc[1]?f[0]:f[1];emit(r,"end",{name:w.name,av:w.av,sc});await nap(8000);
r.ps=r.ps.filter(p=>!p.bot);r.ps.forEach(p=>{p.h=r.set.hearts;p.log=[];p.dots=[];p.jk=[]});r.on=false;r.cur=null;sync(r)}
const cache=new Map(),hits=new Map();setInterval(()=>hits.clear(),60000);
app.get("/tts",async(q,res)=>{const t=String(q.query.t||"").slice(0,300);if(!TTS||!t)return res.sendStatus(404);
const n=(hits.get(q.ip)||0)+1;hits.set(q.ip,n);if(n>150)return res.sendStatus(429);
try{let b=cache.get(t);if(!b){const r=await fetch("https://api.openai.com/v1/audio/speech",{method:"POST",headers:{"content-type":"application/json",authorization:"Bearer "+TTS},body:JSON.stringify({model:process.env.TTS_MODEL||"gpt-4o-mini-tts",voice:process.env.TTS_VOICE||"ash",input:t,instructions:"Sprich Deutsch wie ein charmanter, lebendiger Quizshow-Moderator.",response_format:"mp3"})});if(!r.ok)return res.sendStatus(502);b=Buffer.from(await r.arrayBuffer());cache.set(t,b);if(cache.size>300)cache.delete(cache.keys().next().value)}
res.set("content-type","audio/mpeg").send(b)}catch(e){res.sendStatus(500)}});
io.on("connection",s=>{
s.on("pub",d=>{drop(s);join(s,[...rooms.values()].find(x=>x.pub&&!x.on&&x.ps.length<10)||mk(true),d)});
s.on("create",d=>{drop(s);join(s,mk(false),d)});
s.on("join",d=>{drop(s);const r=rooms.get(String(d.code||"").toUpperCase().replace(/[^A-Z0-9]/g,""));if(!r)return s.emit("err","Diesen Raum gibt es nicht.");join(s,r,d)});
s.on("start",d=>{const r=s.rm;if(r&&!r.pub&&host(r)?.id===s.id&&d)begin(r,Math.min(10,Math.max(3,+d.fill||4)),d)});
s.on("answer",v=>{v=String(v).slice(0,200);submit(s,v==="__pass__"?"__pass":v)});s.on("vote",v=>submit(s,String(v)));
s.on("joker",t=>{const r=s.rm;if(!r||!r.on||!r.cur||!r.pend)return;const p=r.ps.find(x=>x.id===s.id);
if(!p||!r.pend.ids.includes(s.id)||!p.jk.includes(t)||(!r.cur.fin&&r.cur.id!==s.id)||(t==="pass"&&(r.cur.fin||r.cur.forced)))return;
p.jk=p.jk.filter(x=>x!==t);
if(t==="hint")s.emit("hint",hintFor(r.cur.Q));
if(t==="time"){const left=r.pend.left();r.pend.ext(15000);emit(r,"pause",{ms:15000,left})}
if(t==="pass")submit(s,"__pass__");sync(r)});
s.on("rtc",d=>{const r=s.rm;if(!r||r.pub||!d)return;const to=io.sockets.sockets.get(d.to);if(to&&to.rm===r)to.emit("rtc",{from:s.id,data:d.data})});
s.on("leave",()=>{drop(s);s.emit("left")});s.on("disconnect",()=>drop(s))});
srv.listen(process.env.PORT||3000,()=>console.log("läuft auf Port "+(process.env.PORT||3000)));
