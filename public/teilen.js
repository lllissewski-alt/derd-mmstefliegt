// Freunde reinholen: Einladungslinks, einfache Startseite, Zuschauer und Ergebnis-Bilder zum Teilen.
const SEITE=location.origin,linkVon=c=>SEITE+"/?c="+c,handy=()=>matchMedia("(pointer:coarse)").matches;
const kopier=async(t,m)=>{try{await navigator.clipboard.writeText(t);toast(m,true)}catch(e){prompt(tr("Kopiere diesen Text:"),t)}};
async function linkTeilen(c,zu){const u=linkVon(c),t=tr(zu?"Schau uns beim Quiz zu und stimm mit ab:":"Spiel mit mir! Einfach antippen, Name eingeben, los:");if(handy()&&navigator.share){try{await navigator.share({text:t+"\n"+u});return}catch(e){if(e.name==="AbortError")return}}kopier(u,"Link kopiert. Füg ihn jetzt bei WhatsApp oder Discord ein.")}
const zuUI=()=>{const o=$("#ov");if(o)o.remove()},karte=h=>{zuUI();const o=document.createElement("div");o.id="ov";o.innerHTML=`<div class="card tlk">${h}</div>`;o.onclick=e=>{if(e.target===o&&!o.dataset.fest)o.remove()};document.body.appendChild(o);return o};
// Name nur beim ersten Mal fragen
function nameErst(cb){if(S.name&&S.name.trim()&&S.name!=="Spieler")return cb();const o=karte(`<b style="font-size:20px">Wie heißt du?</b><input id="nmi" maxlength="14" placeholder="Dein Name" autocomplete="nickname" style="margin:12px 0"><button class="big p" id="nmo">Los geht’s</button>`);o.dataset.fest=1;const i=$("#nmi"),ok=()=>{const v=esc(i.value).trim().slice(0,14);if(!v)return i.focus();S.name=v;save();o.remove();cb()};$("#nmo").onclick=ok;i.onkeydown=e=>{if(e.key==="Enter")ok()};setTimeout(()=>i.focus(),100)}
const verbunden=f=>sock.connected?f():sock.once("connect",()=>setTimeout(f,50));
let linkJ=0;
function beitritt(k,c,m){if(k==="zu")return verbunden(()=>sock.emit("zu",{c}));nameErst(()=>verbunden(()=>{linkJ=Date.now();
k==="bd"?bdAccept(c):k==="du"?(duelUI(),sock.emit("du:join",{...duMe(),code:c})):k==="sl"?slAccept(c):k==="pk"?pkAccept(c,m):go(k==="rj"?"rejoin":"join",{...S,code:c})}))}
// Einen Code überall suchen: egal welcher Modus, egal welche Sprache
let suchC="",suchT=0;
function codeSuche(c){suchC=c;clearTimeout(suchT);suchT=setTimeout(()=>{if(suchC)toast("Der Server wacht gerade auf. Das dauert höchstens eine Minute …")},4000);verbunden(()=>sock.emit("wo",c))}
sock.on("wo",d=>{if(!suchC||d.c!==suchC)return;suchC="";clearTimeout(suchT);if(d.viel)return toast("Zu viele Versuche. Bitte warte kurz.");if(!d.k)return toast(d.c.length>4?"Hier gibt es gerade nichts zum Zuschauen.":"Diese Lobby gibt es nicht mehr. Frag nach einem neuen Link.");
const lr=lastRoom();if(d.k==="rm"&&lr&&lr.code===d.c)d.k="rj";else if(d.k==="rm"&&d.on){karte(`<b>Das Spiel läuft schon.</b><p class="mu">Du kannst zuschauen und mit abstimmen, wer der Dümmste ist.</p><div class="row"><button onclick="zuUI()">Abbrechen</button><button class="p" onclick="zuUI();hin('zu','${d.z}','${d.l}')">👀 Zuschauen</button></div>`);return}
hin(d.k,d.c,d.l,d.m)});
function hin(k,c,l,m){if(l&&l!==NS)return setLang(l,{k,c,m});beitritt(k,c,m)}
for(const e of ["bd:err","sl:err","pk:err","du:err"])sock.on(e,m=>{if(Date.now()-linkJ>6000||xmLob())return;linkJ=0;xm=null;dqOn=false;menu();toast(m)});
sock.on("zu:ende",v=>{if(room&&room.z){room=null;menu()}toast(v===2?"Es schauen schon zu viele zu.":v===1?"Hier gibt es gerade nichts zum Zuschauen.":"Der Raum wurde geschlossen.")});
sock.on("zn",n=>{if(!room)return;room.zn=n;const e=$("#zn");if(e)e.innerHTML=znHTML()});
sock.on("zwart",()=>{const e=$("#pn");if(e&&!(room&&room.z&&!voted))e.insertAdjacentHTML("beforeend",'<p class="mu">👀 Das Publikum stimmt noch ab …</p>')});
// Einfache Startseite
function einfach(){return `<div class="hsimp"><button class="hbig" onclick="mitFreunden()">🎉 MIT FREUNDEN SPIELEN</button><div class="hs2"><button onclick="hmode='pub';nameErst(playGo)"><span>⚡</span><small>Schnell spielen</small></button><button onclick="hmode='daily';nameErst(playGo)"><span>📅</span><small>Täglich</small></button><button onclick="codeUI()"><span>🔑</span><small>Code eingeben</small></button><button onclick="alleModi(true)"><span>☰</span><small>Alle Modi</small></button></div></div>`}
function alleModi(v){alleM=v;try{localStorage.setItem("df_alle",v?"1":"0")}catch(e){}menu()}
const FMOD=[["priv","✈️","Der Dümmste fliegt","Quiz mit Herzen und Abstimmung · 3 bis 10 Spieler"],["pin","📍","Karten-Pin","Wo liegt das? Tippe auf die Karte · 1 bis 8 Spieler"],["wer","👯","Wer kennt wen?","Wie gut kennt ihr euch? · 2 bis 8 Spieler"],["board","🧩","Quiz-Board","Themen wählen und buzzern · 2 bis 6 Spieler"],["slf","🔤","Stadt-Land-Fluss","Der Klassiker, ohne Zettel · 1 bis 8 Spieler"]];
function mitFreunden(){karte(`<div class="top"><b style="font-size:20px">Was wollt ihr spielen?</b><button onclick="zuUI()">✕</button></div>${NS==="de"?'<button class="fmo tvb" onclick="tvInfo()"><span>📺</span><span><b>Am Fernseher spielen</b><small>Alles groß auf einem Bildschirm, das Handy ist die Fernbedienung</small></span></button>':""}${FMOD.filter(m=>NS==="de"||m[0]!=="pin"&&m[0]!=="wer").map(([id,i,n,t])=>`<button class="fmo" onclick="zuUI();neueLobby('${id}')"><span>${i}</span><span><b>${n}</b><small>${t}</small></span></button>`).join("")}<p class="mu" style="margin-bottom:0">Danach bekommst du einen Link für deine Freunde.</p>`)}
function neueLobby(m){nameErst(()=>verbunden(()=>{if(m==="priv")return go("create",S);xm=m;dqOn=true;app.className="bq";m==="board"?bdCreate():m==="slf"?sock.emit("sl:create",duMe()):sock.emit("pk:create",{...pkMe(),mode:m})}))}
function codeUI(){karte(`<div class="top"><b>Code eingeben</b><button onclick="zuUI()">✕</button></div><input id="cdi" maxlength="6" placeholder="Code" autocomplete="off" autocapitalize="characters" style="text-transform:uppercase;text-align:center;font-size:26px;letter-spacing:6px;margin:12px 0"><button class="big p" id="cdo">Beitreten</button><p class="mu" style="margin-bottom:0">Klappt für alle Modi.</p>`);const i=$("#cdi"),ok=()=>{const c=i.value.toUpperCase().replace(/[^A-Z0-9]/g,"");if(c.length<4)return i.focus();zuUI();codeSuche(c)};$("#cdo").onclick=ok;i.onkeydown=e=>{if(e.key==="Enter")ok()};setTimeout(()=>i.focus(),100)}

// ---------- Ergebnis als Bild ----------
let erg=null,dqL=[];
const rund=(c,x,y,w,h,r)=>{c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()};
const passt=(c,t,max,gr,dick)=>{let g=gr;do{c.font=`${dick||900} ${g}px system-ui,"Segoe UI",sans-serif`;g-=4}while(c.measureText(t).width>max&&g>24);return g+4};
const kurz=(c,t,max)=>{if(c.measureText(t).width<=max)return t;while(t.length>1&&c.measureText(t+"…").width>max)t=t.slice(0,-1);return t+"…"};
// e: {kopf, gross, unter, bild (Emoji), zeilen:[[links,rechts,hervor]], text}
function ergBild(e){const W=1080,H=1350,k=document.createElement("canvas");k.width=W;k.height=H;const c=k.getContext("2d"),g=c.createLinearGradient(0,0,W,H);g.addColorStop(0,"#4c1d95");g.addColorStop(.55,"#1e1240");g.addColorStop(1,"#831843");c.fillStyle=g;c.fillRect(0,0,W,H);
c.globalAlpha=.1;c.fillStyle="#fff";for(let i=0;i<9;i++){c.beginPath();c.arc((i*397+120)%W,(i*283+90)%H,40+(i*53)%110,0,7);c.fill()}c.globalAlpha=1;c.textAlign="center";c.textBaseline="alphabetic";
c.font='150px system-ui,"Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji",sans-serif';c.fillStyle="#fff";c.fillText(e.bild,W/2,205);
c.fillStyle="#fde047";passt(c,e.kopf,W-140,52,800);c.fillText(e.kopf,W/2,300);c.fillStyle="#fff";const s=passt(c,e.gross,W-120,130);c.fillText(e.gross,W/2,300+s*1.02);let y=300+s*1.02;
if(e.unter){c.fillStyle="#d8ccf5";passt(c,e.unter,W-140,42,600);y+=68;c.fillText(e.unter,W/2,y)}
const z=e.zeilen.slice(0,8),h=Math.min(118,(1185-y-46)/Math.max(1,z.length));y+=46;c.textBaseline="middle";z.forEach((l,i)=>{const o=y+i*h;c.fillStyle=l[2]?"rgba(253,224,71,.28)":"rgba(255,255,255,.12)";rund(c,90,o,W-180,h-12,20);c.fill();c.fillStyle="#fff";const f=Math.min(42,h*.46);c.font=`800 ${f}px system-ui,"Segoe UI",sans-serif`;if(!l[1]){c.textAlign="center";c.font='62px system-ui,"Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji",sans-serif';c.fillText(l[0],W/2,o+(h-12)/2);return}c.textAlign="right";c.fillText(l[1],W-120,o+(h-12)/2);const rw=c.measureText(l[1]).width;c.textAlign="left";c.fillText(kurz(c,l[0],W-270-rw),120,o+(h-12)/2)});
c.textAlign="center";c.fillStyle="#fde047";c.font='900 44px system-ui,"Segoe UI",sans-serif';c.fillText(tr("Kannst du es besser?"),W/2,1238);c.fillStyle="#fff";passt(c,location.host,W-160,36,600);c.fillText(location.host,W/2,1294);
return new Promise(r=>k.toBlob(b=>r(b),"image/png"))}
async function ergTeilen(){const e=erg;if(!e)return;const b=await ergBild(e);if(!b)return;const f=new File([b],"ergebnis.png",{type:"image/png"}),u=URL.createObjectURL(b),txt=e.text+"\n"+SEITE;
const kann=(()=>{try{return handy()&&navigator.canShare&&navigator.canShare({files:[f]})}catch(x){return false}})();
karte(`<div class="top"><b>Ergebnis teilen</b><button onclick="zuUI()">✕</button></div><img src="${u}" alt="" style="display:block;max-width:100%;max-height:52vh;margin:0 auto 12px;border-radius:14px">${kann?'<button class="big p" id="ert">📤 Teilen</button>':""}<div class="row"><a class="ergb" href="${u}" download="ergebnis.png">⬇️ Bild speichern</a><button id="erk">📋 Text kopieren</button></div>`);
if(kann)$("#ert").onclick=async()=>{try{await navigator.share({files:[f],text:txt})}catch(x){if(x.name!=="AbortError")toast("Das hat nicht geklappt. Speichere das Bild und verschicke es selbst.")}};$("#erk").onclick=()=>kopier(txt,"Text kopiert.")}
const ergKnopf='<div class="ergk"><button onclick="ergTeilen()">📸 Ergebnis teilen</button></div>';
const ergFertig=window.ergFertig=()=>erg?ergKnopf:"";
const ergZeig=()=>{if($(".ergk"))return;const l=document.querySelectorAll("#app .card");if(l.length)l[0].insertAdjacentHTML("beforeend",ergKnopf)};
const T=(t,...a)=>{let i=0;return tr(t.replace(/\{\}/g,()=>a[i++]))};
// Liste mit Punkten: Der letzte echte Spieler ist der Dümmste
function ergListe(l,titel,modus){const me=l.findIndex(p=>p.id===sock.id),m=l.filter(p=>!p.bot),d=m.length>1?m[m.length-1]:null,zeilen=l.map((p,i)=>[`${["🥇","🥈","🥉"][i]||i+1+"."} ${p.name}`,p.r,d?p===d:i===me]);
if(d)erg={bild:"🤡",kopf:tr(titel).toUpperCase(),gross:d.name,unter:modus,zeilen,text:T("{} ist heute der Dümmste 😂 Machst du es besser?",d.name)};
else if(me>=0)erg={bild:me===0?"🏆":"🎯",kopf:modus.toUpperCase(),gross:T("Platz {}",me+1),unter:T("von {}",l.length),zeilen,text:T("Ich bin auf Platz {} gelandet. Schaffst du mehr?",me+1)};else return false;return true}
sock.on("end",d=>{if(!d.rang||!d.rang.length)return;erg=null;ergListe(d.rang.map(p=>({...p,r:`✅ ${p.ok}  ❌ ${p.no}`})),"Der Dümmste ist heute",tr("Der Dümmste fliegt"));setTimeout(()=>{if(erg&&$("#vt .card")&&!$(".ergk"))$("#vt .card").insertAdjacentHTML("beforeend",ergKnopf)},0)});
// Nach dem Quiz geht es schnell zurück in die Lobby: Dort bleibt der Knopf stehen
sock.on("room",d=>{if(d.on){if(!$("#hd")||!$("#q")||!/🏆/.test($("#q").textContent))erg=null}});
const punkte=l=>l.slice().sort((a,b)=>b.score-a.score).map(p=>({id:p.id,name:p.name,bot:p.bot,r:String(p.score)})),duellErg=(e,modus)=>{const s=e.win===null?"Unentschieden":e.win?"Gewonnen!":"Verloren",g=e.oppName||e.gegner||"";erg={bild:e.win===null?"🤝":e.win?"🏆":"😅",kopf:modus.toUpperCase(),gross:tr(s),unter:T("gegen {}",g),zeilen:[[S.name,String(e.me),e.win===true],[g,String(e.opp),e.win===false]],text:e.win?T("Ich habe {} geschlagen. Traust du dich auch?",g):T("{} gegen {}: Machst du es besser?",e.me,e.opp)};ergZeig()};
sock.on("pk:end",e=>{if(!pkOn())return;const mo=tr(e.mode==="wer"?"Wer kennt wen?":"Karten-Pin");erg=null;if(e.rang)return duellErg(e,mo+" Ranked");if(e.why)return;
if(e.team){const{ts,w}=e.team,l=[0,1].sort((a,b)=>ts[b]-ts[a]);erg={bild:w<0?"🤝":w===0?"🔴":"🔵",kopf:mo.toUpperCase()+" 2 VS 2",gross:w<0?tr("Unentschieden"):T("{} gewinnt!",tr(PKTN[w])),unter:ts[l[0]]+" : "+ts[l[1]],zeilen:l.flatMap(t=>e.players.filter(p=>p.t===t).map(p=>[`${PKTI[t]} ${p.name}`,`⭐ ${p.best||0}`,t===w])),text:w<0?tr("Unentschieden! Wer entscheidet das Rückspiel?"):T("{} gewinnt! Wer traut sich gegen uns?",tr(PKTN[w]))};return ergZeig()}
if(ergListe(punkte(e.players),e.mode==="wer"?"Kennt uns am wenigsten":"Der Dümmste ist heute",mo))ergZeig()});
const teamErg=(e,kopf,wert)=>{const{ts,w}=e.team,l=[0,1].sort((a,b)=>ts[b]-ts[a]);erg={bild:w<0?"🤝":w===0?"🔴":"🔵",kopf,gross:w<0?tr("Unentschieden"):T("{} gewinnt!",tr(PKTN[w])),unter:ts[l[0]]+" : "+ts[l[1]],zeilen:l.flatMap(t=>e.players.filter(p=>p.t===t).map(p=>[`${PKTI[t]} ${p.name}`,wert(p),t===w])),text:w<0?tr("Unentschieden! Wer entscheidet das Rückspiel?"):T("{} gewinnt! Wer traut sich gegen uns?",tr(PKTN[w]))};ergZeig()};
sock.on("bd:end",e=>{if(xm!=="board")return;erg=null;if(e.team&&!e.why)return teamErg(e,tr("Quiz-Board").toUpperCase(),p=>String(p.score));if(!e.why&&ergListe(punkte(e.players),"Der Dümmste ist heute",tr("Quiz-Board")))ergZeig()});
sock.on("sl:end",e=>{if(xm!=="slf")return;erg=null;if(ergListe(punkte(e.players),"Der Dümmste ist heute",tr("Stadt-Land-Fluss")))ergZeig()});
sock.on("du:end",e=>{if(xm!=="duel")return;duellErg(e,tr("Duell"))});
sock.on("sv:end",e=>{if(xm!=="survive")return;erg={bild:"💀",kopf:tr("Überleben").toUpperCase(),gross:String(e.score),unter:tr("richtig beantwortet"),zeilen:[],text:T("Ich habe {} Fragen überlebt. Schaffst du mehr?",e.score)};ergZeig()});
sock.on("dq:q",q=>{if(q.i===0)dqL=[]});sock.on("dq:res",r=>{dqL.push(!!r.ok)});
sock.on("dq:end",e=>{if(!dqOn||!(e.ok>=0)||e.n<1)return;const q=dqL.length===e.n?dqL.map(x=>x?"🟩":"🟥").join(""):"",dat=new Date().toLocaleDateString(LANG==="en"?"en-GB":"de-DE",{day:"numeric",month:"numeric"});erg={bild:e.ok>=8?"🧠":e.ok>=5?"🙂":"🤡",kopf:T("Tägliche Challenge vom {}",dat).toUpperCase(),gross:e.ok+" / "+e.n,unter:T("{} Punkte",e.score),zeilen:q?[[q,"",false]]:[],text:T("Tägliche Challenge vom {}",dat)+": "+e.ok+"/"+e.n+(q?"\n"+q:"")};ergZeig()});

document.head.insertAdjacentHTML("beforeend",`<style>.lnkb{padding:6px 12px;font-size:14px;font-weight:800}.znb{display:inline-block;background:rgba(0,0,0,.45);border-radius:10px;padding:2px 8px;font-size:13px;font-weight:800;color:#fff}.tlk{width:min(460px,calc(100vw - 32px));max-height:calc(100vh - 40px);overflow:auto;box-sizing:border-box}#ov{z-index:95}
.fmo{display:flex;align-items:center;gap:12px;width:100%;text-align:left;margin:8px 0;padding:10px 12px;border-radius:16px}.fmo>span:first-child{font-size:30px;flex:none}.fmo b,.fmo small{display:block}.fmo small{opacity:.75;font-weight:500;font-size:12px;margin-top:2px}
.hsimp{position:absolute;left:50%;bottom:26px;transform:translateX(-50%);width:min(520px,calc(100vw - 20px));display:flex;flex-direction:column;gap:12px}.hbig{height:78px;border-radius:22px;border:4px solid #1a1523;background:linear-gradient(180deg,#fde047,#f59e0b);color:#1a1523;font-weight:900;font-size:clamp(19px,5.6vw,25px);box-shadow:0 6px 0 #92400e,0 12px 24px rgba(0,0,0,.4)}.hbig:active{transform:translateY(4px);box-shadow:0 2px 0 #92400e}.hs2{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}.hs2 button{display:flex;flex-direction:column;align-items:center;gap:3px;padding:9px 2px;border-radius:16px;font-weight:700;min-width:0}.hs2 span{font-size:22px;line-height:1}.hs2 small{font-size:11px;line-height:1.15}
.hmx:has(.hsimp) .hmsg{bottom:190px}
.hwen{position:absolute;right:12px;bottom:108px;padding:6px 12px;font-size:13px;font-weight:700}@media(max-width:640px){.hwen{right:10px;bottom:206px}}
.ergk{text-align:center;margin-top:12px}.ergk button{font-weight:800}.ergb{flex:1;display:grid;place-items:center;border:1px solid var(--bd);border-radius:12px;padding:10px;color:var(--tx);text-decoration:none;font-weight:700;text-align:center}</style>`);
if(window.LINKC)setTimeout(()=>codeSuche(LINKC),200);
if(!room&&$(".hmx"))menu();
