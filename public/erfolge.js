// Auszeichnungen für alle Modi. Eintrag: [Symbol, Name, Beschreibung, Ziel, Stand(ST)]. Die Zähler liegen in ST (nur Zahlen, damit das Konto sie zusammenführen kann).
const n0=k=>s=>+s[k]||0,ERFREG=["welt","europa","de","afrika","asien","amerika"];
const ERF=[
["🎮 Allgemein",[
["🏁","Erstes Spiel","1 Spiel gespielt",1,n0("games")],["🎮","Stammspieler","10 Spiele",10,n0("games")],["🕹️","Dauerspieler","50 Spiele",50,n0("games")],["🎰","Nicht zu stoppen","200 Spiele",200,n0("games")],
["⭐","Aufsteiger","Level 5",5,s=>lvl(s)],["🌟","Meisterklasse","Level 10",10,s=>lvl(s)],["💫","Lebende Legende","Level 20",20,s=>lvl(s)],
["🌱","Dranbleiber","3 Tage am Stück",3,n0("sbest")],["🔥","Wochenserie","7 Tage am Stück",7,n0("sbest")],["🌋","Monatsserie","30 Tage am Stück",30,n0("sbest")],
["👋","Nicht allein","1 Freund hinzugefügt",1,()=>S.friends.length],["🥳","Volle Runde","5 Freunde hinzugefügt",5,()=>S.friends.length],
["🧭","Allrounder","In 6 verschiedenen Modi gespielt",6,s=>["rgq","pg","kg","bdg","sg","dug","svg","dqg"].filter(k=>s[k]>0).length]]],
["✈️ Der Dümmste fliegt",[
["🏆","Erster Sieg","1 Spiel gewonnen",1,n0("wins")],["👑","Quiz-König","10 Siege",10,n0("wins")],["💎","Quizkaiser","25 Siege",25,n0("wins")],["🥊","Finalist","3-mal im Finale",3,n0("finals")],
["🧠","Besserwisser","200 richtige Antworten",200,n0("correct")],["📚","Wandelndes Lexikon","1000 richtige Antworten",1000,n0("correct")],["🎯","Treffsicher","75 % richtig bei 100 Antworten",100,s=>s.answers>=100?(s.correct/s.answers>=.75?100:99):s.answers],
["✨","Serie 5","5 richtig in Folge",5,n0("best")],["🚀","Serie 10","10 richtig in Folge",10,n0("best")],["☄️","Serie 20","20 richtig in Folge",20,n0("best")],
["🎉","Perfekte Runde","Alle richtig in einer Runde",1,n0("perfect")],["🦾","Unfliegbar","5 perfekte Runden",5,n0("perfect")],["🃏","Joker-Fan","5 Joker genutzt",5,n0("jokers")],["💔","Herzensbrecher","10 Herzen verloren",10,n0("hl")]]],
["📍 Karten-Pin",[
["📍","Erster Pin","1 Spiel Karten-Pin",1,n0("pg")],["🗺️","Kartenleser","25 Spiele Karten-Pin",25,n0("pg")],["🥇","Pin-Sieger","1 Sieg bei Karten-Pin",1,n0("pw")],["🏰","Herr der Karte","15 Siege bei Karten-Pin",15,n0("pw")],
["🎯","Volltreffer","1-mal genau getroffen",1,n0("ph")],["🏹","Scharfschütze","25-mal genau getroffen",25,n0("ph")],["🛰️","Menschliches GPS","100-mal genau getroffen",100,n0("ph")],["⚡","Dreierpack","3 Volltreffer in einem Spiel",3,n0("pm")],
["🤏","Haarscharf","20 Pins mit höchstens 50 km Abstand",20,n0("pn")],["🌍","Weltreisender","Alle 6 Karten gespielt",6,s=>ERFREG.filter(r=>s["pr_"+r]>0).length],["🙃","Falscher Kontinent","Mehr als 10.000 km daneben",1,n0("pf")]]],
["🏅 Karten-Pin Ranked",[
["🎖️","Es wird ernst","1 Ranked-Spiel",1,n0("rg")],["🏅","Ranked-Sieger","1 Ranked-Sieg",1,n0("rw")],["🥈","Aufstiegskandidat","10 Ranked-Siege",10,n0("rw")],["🐐","Ranglisten-Schreck","50 Ranked-Siege",50,n0("rw")]]],
["👥 Karten-Pin im Team",[
["🤝","Teamplayer","1 Team-Spiel",1,n0("tg")],["🏆","Dream-Team","5 Siege im Team",5,n0("tw")],["💪","Rückenschmerzen","25-mal hat dein Pin fürs Team gezählt",25,n0("tb")],["🎒","Rucksack","Im Team gewonnen, ohne dass dein Pin je gezählt hat",1,n0("tr")]]],
["💞 Wer kennt wen?",[
["💬","Kennenlernrunde","1 Spiel Wer kennt wen",1,n0("kg")],["🔮","Gedankenleser","10-mal richtig getippt",10,n0("kr")],["💞","Beste Freunde","50-mal richtig getippt",50,n0("kr")],["📖","Offenes Buch","Alle anderen lagen bei dir richtig",1,n0("ko")],["🥇","Menschenkenner","3 Siege bei Wer kennt wen",3,n0("kw")]]],
["🧩 Quiz-Board",[
["🧩","Erstes Board","1 Spiel Quiz-Board",1,n0("bdg")],["🥇","Board-Sieger","1 Sieg beim Quiz-Board",1,n0("bdw")],["🏛️","Board-Boss","10 Siege beim Quiz-Board",10,n0("bdw")],["💰","Alles auf 500","5 Felder mit 500 Punkten gewonnen",5,n0("b5")]]],
["✏️ Stadt, Land, Fluss",[
["✏️","Stift gezückt","1 Spiel Stadt, Land, Fluss",1,n0("sg")],["🥇","Schnellschreiber","1 Sieg bei Stadt, Land, Fluss",1,n0("sw")],["🖋️","Wortakrobat","10 Siege bei Stadt, Land, Fluss",10,n0("sw")],["🌊","Starker Buchstabe","60 Punkte in einer Runde",60,n0("sm")]]],
["⚔️ Duell, Überleben und Challenge",[
["⚔️","Duellant","1 Duell gewonnen",1,n0("duw")],["🗡️","Duell-Meister","10 Duelle gewonnen",10,n0("duw")],["💀","Überlebender","10 richtig in einer Überleben-Runde",10,n0("surv")],["🧟","Unkaputtbar","30 richtig in einer Überleben-Runde",30,n0("surv")],
["📅","Tagesform","1 Tägliche Challenge",1,n0("dqg")],["🗓️","Frühstücksritual","10 Tägliche Challenges",10,n0("dqg")],["🔟","Zehn von zehn","Alle 10 Fragen der Challenge richtig",10,n0("dqm")]]]];
const ERFALL=ERF.flatMap(g=>g[1]),erfOk=b=>b[4](ST)>=b[3],erfId=b=>b[1];
let erfDa=null;try{const x=JSON.parse(localStorage.getItem("df_erf"));if(Array.isArray(x))erfDa=new Set(x)}catch(e){}
const erfQ=[];let erfAn=false;
function erfShow(){if(erfAn||!erfQ.length)return;erfAn=true;const b=erfQ.shift(),d=document.createElement("div");d.className="erfp";d.innerHTML=`<span style="font-size:34px">${b[0]}</span><span><small>Neue Auszeichnung</small><b>${b[1]}</b><small>${b[2]}</small></span>`;document.body.appendChild(d);setTimeout(()=>{d.remove();erfAn=false;erfShow()},4200)}
// Nach jeder Änderung der Statistik: Was ist neu geschafft? Beim ersten Start und nach dem Anmelden wird Altes still übernommen.
function erfCheck(){const ok=ERFALL.filter(erfOk),neu=erfDa?ok.filter(b=>!erfDa.has(erfId(b))):[];if(erfDa&&!neu.length)return;const still=!erfDa||neu.length>3;erfDa=new Set([...(erfDa||[]),...ok.map(erfId)]);try{localStorage.setItem("df_erf",JSON.stringify([...erfDa]))}catch(e){}if(!still){erfQ.push(...neu);erfShow()}}
function erfHTML(){const n=ERFALL.filter(erfOk).length;return `<div class="card"><b>Auszeichnungen</b> (${n}/${ERFALL.length})<div class="tbar" style="margin-top:8px"><div style="height:100%;width:${Math.round(n/ERFALL.length*100)}%;background:linear-gradient(90deg,#f59e0b,#facc15)"></div></div></div>`+ERF.map(([t,l])=>`<div class="card"><div style="display:flex;justify-content:space-between;gap:8px"><b>${t}</b><span class="mu">${l.filter(erfOk).length}/${l.length}</span></div><div class="badges">${l.map(b=>{const on=erfOk(b),v=Math.min(b[3],Math.floor(b[4](ST)));return `<div class="bd ${on?"on":""}"><div style="font-size:30px">${b[0]}</div><div style="font-weight:700;font-size:13px;overflow-wrap:anywhere">${b[1]}</div><div class="mu" style="font-size:11px">${b[2]}</div>${!on&&b[3]>1?`<div class="erfb"><i style="width:${Math.round(v/b[3]*100)}%"></i></div><div class="mu" style="font-size:11px">${v}/${b[3]}</div>`:""}</div>`}).join("")}</div></div>`).join("")}
document.head.insertAdjacentHTML("beforeend",`<style>.erfp{position:fixed;left:50%;top:14px;transform:translateX(-50%);z-index:9999;display:flex;gap:12px;align-items:center;background:#1e1b4b;color:#fff;border:2px solid #facc15;border-radius:16px;padding:10px 16px;box-shadow:0 8px 30px rgba(0,0,0,.5);pointer-events:none;width:max-content;max-width:calc(100vw - 24px);animation:erfin .35s ease-out}.erfp b,.erfp small{display:block}.erfp small{opacity:.8;font-size:12px}@keyframes erfin{from{opacity:0;transform:translate(-50%,-30px)}}.erfb{height:5px;border-radius:4px;background:rgba(127,127,127,.35);margin:6px 4px 2px;overflow:hidden}.erfb i{display:block;height:100%;background:#facc15}</style>`);
// Zähler: hören nur mit, was der Server ohnehin schickt
const erfUp=o=>{for(const k in o)ST[k]=(+ST[k]||0)+o[k];saveST()},erfMax=(k,v)=>{if(v>(+ST[k]||0)){ST[k]=v;saveST()}};
let erfHit=0;
sock.on("pk:round",d=>{if(d.n===1)erfHit=0});
sock.on("pk:res",d=>{const id=sock.id;
if(d.mode==="pin"){const p=d.pins.find(x=>x.id===id),o={};if(!p||p.km==null)return;if(p.km===0){erfHit++;o.ph=1}if(p.km<=50)o.pn=1;if(p.km>10000)o.pf=1;if(d.team&&d.team.best.includes(id))o.tb=1;if(d.reg&&!ST["pr_"+d.reg])o["pr_"+d.reg]=1;erfUp(o);erfMax("pm",erfHit);return}
if(d.art!=="ueber"||d.right==null)return;if(d.about===id){const l=d.picks.filter(p=>p.id!==id);if(l.length&&l.every(p=>p.a===d.right))erfUp({ko:1})}else if(d.picks.some(p=>p.id===id&&p.a===d.right))erfUp({kr:1})});
sock.on("pk:end",e=>{if(e.schon)return;const id=sock.id;if(e.rang)return erfUp({pg:1,rg:1,...(e.win?{pw:1,rw:1}:{})});if(e.why)return;const me=e.players.find(p=>p.id===id),won=e.players.length>1&&e.winners.length<e.players.length&&e.winners.includes(id);
if(e.mode==="wer")return erfUp({kg:1,...(won?{kw:1}:{})});const o={pg:1};if(won)o.pw=1;if(e.team){o.tg=1;if(won){o.tw=1;if(me&&!me.best&&e.team.n>=3)o.tr=1}}erfUp(o)});
sock.on("bd:res",r=>{if(!r.spaet&&r.winner===sock.id&&r.r===4)erfUp({b5:1})});
sock.on("bd:end",e=>{if(!e.schon)erfUp({bdg:1})});
sock.on("sl:res",d=>{const m=d.gain.find(x=>x.id===sock.id);if(m)erfMax("sm",m.g)});
sock.on("sl:end",e=>e.schon||erfUp({sg:1,...(e.players.length>1&&e.winners.length<e.players.length&&e.winners.includes(sock.id)?{sw:1}:{})}));
sock.on("du:end",e=>{if(!e.schon)erfUp({dug:1})});sock.on("sv:end",()=>erfUp({svg:1}));sock.on("dq:end",e=>{if(e.ok>=0){erfUp({dqg:1});erfMax("dqm",e.ok)}});
sock.on("end",()=>{if(room&&room.ps.some(p=>p.id===sock.id))erfUp({rgq:1})});
erfCheck();
