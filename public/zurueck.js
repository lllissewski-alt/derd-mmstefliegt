/* Zurück ins Spiel: klappt in jedem Modus. Der Server hält den Platz eine Weile frei (platz.js), der Schlüssel dafür liegt in diesem Browser (df_room).
   Startseite: Knopf „Zurück“, aber nur, wenn es den Platz noch gibt. Reißt die Verbindung mitten im Spiel ab, geht es von selbst weiter. */
const WDN={rm:"Klassisch",bd:"Quiz-Board",sl:"Stadt-Land-Fluss",du:"Duell",sv:"Überleben",tr:"Training",dq:"Tägliche Challenge"},wdId=r=>r?String(r.key||r.code):"";
let wdOk="",wdDrin="",wdCb=null,wdSuch=null;
const wdWeg=()=>{wdDrin="";wdOk="";try{localStorage.removeItem("df_room")}catch(e){}const b=$("#hrej");if(b)b.remove()};
window.wdKnopf=r=>{const n=!r.k||r.k==="rm"?"Zurück in Raum "+(S.streamer?"••••":r.code):"Zurück: "+(r.k==="pk"?r.m==="wer"?"Wer kennt wen?":"Karten-Pin":WDN[r.k]);setTimeout(()=>wdPruef(),0);return `<button class="hrej" id="hrej" ${wdOk===wdId(r)?"":"hidden"} onclick="wdHin()">↩️ ${n}</button>`};
// Gibt es den Platz noch? Ergebnis geht an cb, oder der Knopf erscheint
function wdPruef(cb){const r=lastRoom();if(!r){if(cb)cb(false);return}if(cb)wdCb=cb;if(sock.connected)sock.emit("wd:gibts",{k:r.k||"rm",code:r.code,key:r.key,pid:S.pid,ns:r.ns||"de"})}
sock.on("wd:gibts",d=>{const r=lastRoom(),cb=wdCb;wdCb=null;if(!r||d.id!==wdId(r)){if(cb)cb(false);return}if(d.ok){wdOk=d.id;const b=$("#hrej");if(b)b.hidden=false}else if(!wdDrin&&!room)wdWeg();if(cb)cb(d.ok)});
function wdHin(){const r=lastRoom();if(!r)return toast("Das Spiel gibt es nicht mehr.");if(r.ns&&r.ns!==NS)return setLang(r.ns,{k:"rj",c:r.code||"x"});if(!r.k||r.k==="rm")return go("rejoin",{...S,code:r.code});sock.emit("wd",{key:r.key})}
sock.on("wd:key",d=>{wdDrin=d.key;wdSuch=null;try{localStorage.setItem("df_room",JSON.stringify({...d,ts:Date.now(),ns:NS}))}catch(e){}});
// Der Server setzt uns auf den alten Platz: alles Alte wegräumen, gleich kommt der aktuelle Stand
sock.on("wd:da",d=>{clearInterval(slTick);clearInterval(pkTickWeg());["ov","pmo"].forEach(i=>document.getElementById(i)?.remove());room=null;bdQ=null;bdL=null;bdTs=null;slL=null;if(window.pkOn||typeof pkL!=="undefined"){pkL=null;pkQ=null}xm=d.k==="bd"?"board":d.k==="sl"?"slf":d.k==="du"?"duel":d.k==="sv"?"survive":d.k==="tr"?"train":d.k==="dq"?null:d.m;dqOn=true;app.className=/^(bd|sl|pk)$/.test(d.k)?"bq":"";curQ=null});
const pkTickWeg=()=>{try{return pkTick}catch(e){return null}};
sock.on("wd:weg",d=>{const spiel=xm||dqOn;if(d.woanders){wdDrin="";if(spiel||room){room=null;xm=null;dqOn=false;menu()}return toast("Du spielst in einem anderen Fenster weiter.")}const war=wdDrin;wdWeg();if(war&&spiel){xm=null;dqOn=false;room=null;menu()}toast("Das Spiel gibt es nicht mehr.")});
// Die Gruppe ist inzwischen in einen anderen Modus gewechselt
sock.on("wd:um",d=>{wdWeg();["ov","pmo"].forEach(i=>document.getElementById(i)?.remove());linkJ=Date.now();if(d.to==="priv"){xm=null;dqOn=false;go("join",{...S,code:d.code})}else if(d.to==="board")bdAccept(d.code);else if(d.to==="slf")slAccept(d.code);else pkAccept(d.code,d.to)});
// Verbindung wieder da, die App war die ganze Zeit offen: von selbst weiterspielen (am Fernseher macht das fernseher.js)
sock.on("connect",()=>setTimeout(()=>{if(tvAktiv()&&NS==="de"&&(xm==="board"||xm==="slf"||pkOn()))return;if(wdDrin&&(xm||dqOn)&&!room)sock.emit("wd",{key:wdDrin});else if(wdSuch&&xm)sock.emit(...wdSuch);else if(!xm&&!room&&$(".hmx"))wdPruef()},80));
for(const e of ["sv:end","dq:end"])sock.on(e,()=>wdWeg());
// Raum im Hauptspiel ist weg (z. B. Server neu gestartet): nicht im alten Bild hängen bleiben
sock.on("err",m=>{if(room&&!room.z&&/existiert nicht mehr/.test(m)){room=null;xm=null;dqOn=false;stopSay();menu()}});
sock.on("kicked",wdWeg);sock.on("lob:kick",wdWeg);
// Wer selbst geht oder etwas Neues anfängt, gibt seinen alten Platz her
{const se=sock.emit.bind(sock),GEH=new Set(["leave","bd:leave","sl:leave","pk:leave","du:leave","sv:quit","tr:quit"]),NEU=new Set(["create","join","pub","bd:create","bd:join","sl:create","sl:join","pk:create","pk:join","pk:rang","du:find","du:create","du:join","du:bot","du:rfind","sv:start","dq:start","tr:start"]);
sock.emit=(e,...a)=>{if(GEH.has(e)){wdSuch=null;const r=lastRoom();if(wdDrin&&r&&r.key===wdDrin||e==="leave")wdWeg();wdDrin=""}
else if(NEU.has(e)&&sock.connected){const r=lastRoom();if(r&&r.key&&!tvAktiv()){se("wd:nein",{key:r.key});wdWeg()}wdSuch=e==="du:find"||e==="du:rfind"||e==="pk:rang"?[e,...a]:null}
return se(e,...a)}}
// Mitspieler ist kurz weg oder wieder da (am Fernseher steht das auf dem Bildschirm)
let wdFehlt=new Set();sock.on("tv:wer",d=>{const n=new Set(d.players.filter(p=>p.weg).map(p=>p.name));if(!window.TVAN){for(const p of d.players)if(p.id!==sock.id){if(p.weg&&!wdFehlt.has(p.name))toast(p.name+" ist kurz weg. Der Platz bleibt frei.");else if(!p.weg&&wdFehlt.has(p.name))toast(p.name+" ist wieder da.",true)}}wdFehlt=n});
// Schon geantwortet, dann neu geladen: Antwort wieder zeigen
sock.on("du:q",q=>{if(xm==="duel"&&q.mein>=0){document.querySelectorAll("#xmo .dqb").forEach(b=>b.disabled=true);const b=document.querySelector(`#xmo .dqb[data-k="${q.mein}"]`);if(b)b.style.outline="3px solid #facc15"}});
if(!room&&$(".hmx")&&lastRoom())menu();
