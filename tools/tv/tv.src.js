// Fernseher-Modus: zeigt Lobby mit QR-Code, Fragen, Karte und Ergebnisse groß. Wird von tools/tv/bauen.js zu public/tv.js gebaut.
const $=s=>document.querySelector(s),B=$("#buehne"),K=$("#kopf"),F=$("#fuss"),esc=x=>String(x==null?"":x).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
/*QR*/
/*FIGUREN*/
const PICS={},BILD=/^data:image\/jpeg;base64,[A-Za-z0-9+\/=]+$/;
const KN={pin:["📍","Karten-Pin"],wer:["👯","Wer kennt wen?"]},REG={welt:"🌍 Welt",europa:"🇪🇺 Europa",de:"🇩🇪 Deutschland",afrika:"🦁 Afrika",asien:"🐼 Asien",amerika:"🗽 Amerika"},ART={ort:"📍 Wo liegt …",verein:"⚽ Wo ist dieser Verein zu Hause?",land:"🏳️ Tippe irgendwo hinein:",natur:"🏔️ Wo ist …",fluss:"🌊 Wo fließt …",wissen:"💡 Wo war oder ist das?"};
const FB=["#facc15","#38bdf8","#f472b6","#4ade80","#fb923c","#a78bfa","#f87171","#2dd4bf","#bef264","#e879f9","#cbd5e1","#c08457"],TB=["#ef4444","#3b82f6"],TI=["🔴","🔵"],TN=["Team Rot","Team Blau"];
let L=null,P=[],Q=null,fertig=new Set(),ts=[0,0],wartet=[],uhr=null,uhrEnd=0,code="";
const po=id=>P.find(p=>p.id===id),nm=id=>{const p=po(id);return p?esc(p.name):"?"},col=p=>FB[(p&&p.c||0)%12];
const bild=p=>`<span class="av" data-p="${esc(p.id)}">${PICS[p.id]?`<img src="${PICS[p.id]}" alt="">`:avf(p.av)}</span>`;
const nach=(ms,f)=>{wartet.push(setTimeout(f,ms))},stopp=()=>{wartet.forEach(clearTimeout);wartet=[];clearInterval(uhr);uhr=null};
/* Größe: 1rem = 1 % der Breite, aber immer ganz auf dem Bildschirm */
const mass=()=>{document.documentElement.style.fontSize=Math.min(innerWidth/100,innerHeight/56.25)+"px"};mass();addEventListener("resize",()=>{mass();if(pkV&&$("#pks"))pkV.draw()});
/* Ton */
let AC=null;const ton=(f,t,d,a,g)=>{const o=AC.createOscillator(),e=AC.createGain(),z=AC.currentTime+t;o.type=a;o.frequency.value=f;e.gain.setValueAtTime(0,z);e.gain.linearRampToValueAtTime(g,z+.01);e.gain.exponentialRampToValueAtTime(.0001,z+d);o.connect(e);e.connect(AC.destination);o.start(z);o.stop(z+d+.05)};
const TON={neu:[[660,0,.15,"triangle",.3],[880,.1,.25,"triangle",.3]],frage:[[330,0,.15,"square",.1],[330,.2,.15,"square",.1],[440,.4,.4,"square",.1]],tick:[[900,0,.05,"square",.08]],ok:[[520,0,.1,"triangle",.25]],plopp:[[300,0,.08,"sine",.4],[600,.05,.12,"sine",.35]],da:[[784,0,.18,"triangle",.35],[1047,.12,.4,"triangle",.35]],buzz:[[110,0,.5,"sawtooth",.2],[116,0,.5,"square",.1]],trommel:[0,1,2,3,4,5,6,7,8,9].map(i=>[95,i*.13,.12,"sine",.5]),sieg:[523,659,784,1047,784,1047].map((f,i)=>[f,i*.15,.5,"triangle",.35])};
const sfx=n=>{if(AC&&AC.state==="running")try{TON[n].forEach(a=>ton(...a))}catch(e){}};
const wach=()=>{try{if(navigator.wakeLock&&!document.hidden)navigator.wakeLock.request("screen").catch(()=>{})}catch(e){}};document.addEventListener("visibilitychange",wach);
const los=()=>{try{if(!AC)AC=new (window.AudioContext||window.webkitAudioContext)();if(AC.state!=="running")AC.resume()}catch(e){}document.body.className="";wach();const d=document.documentElement;try{if(!document.fullscreenElement&&!document.webkitFullscreenElement){const r=(d.requestFullscreen||d.webkitRequestFullscreen||(()=>{})).call(d);if(r&&r.catch)r.catch(()=>{})}}catch(e){}setTimeout(()=>sfx("da"),200)};
let an=false;const erst=e=>{if(an||e.type==="keydown"&&/^(Escape|F\d+|Shift|Control|Alt|Meta|Tab)$/.test(e.key))return;an=true;los()};addEventListener("keydown",erst);addEventListener("click",erst);
/*KARTE*/
/* Bausteine */
const kopf=t=>{K.innerHTML=`<span class="lg">✈️ Der Dümmste <b>fliegt</b></span><span>${t}</span><span class="cd">Mitmachen: Code<b>${code}</b></span>`};
const teamK=g=>`<div class="team">${[0,1].map(t=>`<div class="tk" style="border-color:${TB[t]}"><span>${TI[t]} ${TN[t]}<b>${ts[t]}${g?` <span style="color:#4ade80">+${g[t]}</span>`:""}</b></span><span class="le">${P.filter(p=>p.t===t).map(p=>bild(p)).join("")}</span></div>`).join("")}</div>`;
const fuss=()=>{const tm=P.some(p=>p.t!=null);F.className=P.length>7?"viel":"";F.innerHTML=tm?teamK():P.filter(p=>!p.neu).map(p=>`<span class="chip${fertig.has(p.id)?" ok":""}${p.weg?" weg":""}" data-i="${esc(p.id)}">${bild(p)}${esc(p.name)}<b>${p.score}</b></span>`).join("")};
const zeit=ms=>{clearInterval(uhr);uhrEnd=Date.now()+ms;let was=99;const f=()=>{const l=Math.max(0,Math.ceil((uhrEnd-Date.now())/1000)),e=$(".uhr");if(!e)return;e.textContent=l;if(l<=5)e.classList.add("eng");if(l<was&&l<=5&&l>0)sfx("tick");was=l};f();uhr=setInterval(f,200)};
const fertigZ=()=>{const z=$("#fz");if(z){const a=P.filter(p=>!p.neu&&!p.weg);z.textContent=a.filter(p=>fertig.has(p.id)).length+" von "+a.length+" sind fertig"}};
/* Lobby */
const qr=u=>{const q=qrcode(0,"M");q.addData(u);q.make();return q.createSvgTag({cellSize:4,margin:0,scalable:true})};
let qrC="",qrS="",war=0;
function lobby(){stopp();Q=null;fertig=new Set();F.innerHTML="";kopf("");K.lastChild.style.visibility="hidden";if(qrC!==code){qrC=code;qrS=qr(location.origin+"/?c="+code)}
const c=P[0],z=KN[L.mode],info=L.mode==="pin"?[L.rounds+" Runden",REG[L.reg],L.time+" Sekunden",L.team?"👥 Team gegen Team":""]:[L.rounds+" Fragen",L.time+" Sekunden"];
B.innerHTML=`<div class="lob"><div class="qr"><div class="w">${qrS}</div><div class="ad">${esc(location.host)}</div><div class="co">${code}</div></div><div class="lre"><h1>${P.length?`${z[0]} ${z[1]}`:"Handys raus! 📱"}</h1><div class="ste"><span><b>1</b>Code mit der Kamera scannen</span><span><b>2</b>Namen eingeben</span><span><b>3</b>Losspielen</span></div><div class="leu">${P.map(p=>`<div class="sp${p.weg?" weg":""}" style="--c:${L.team&&p.t!=null?TB[p.t]:col(p)};animation-duration:${PW.has(p.id)?".01s":".4s"}">${bild(p)}<span class="n">${p===c?"👑 ":p.bot?"🤖 ":""}${esc(p.name)}</span></div>`).join("")||'<p style="font-size:2.2rem">Scannt den Code, dann erscheint ihr hier.</p>'}</div>${c?`<div class="zeile">👑 ${esc(c.name)} startet das Spiel am Handy<small>${info.filter(Boolean).join(" · ")} · ${P.length} von ${L.max} dabei</small></div>`:""}</div></div>`;
if(P.length>war)sfx("neu");war=P.length;PW=new Set(P.map(p=>p.id))}
let PW=new Set();
/* Runde */
const pin=(M,p,z)=>{const[x,y]=pkXY(M,p.la,p.lo);return`<g data-px="${x}" data-py="${y}" data-gr="${GR()}"><path d="M0 0C-3-9-11-13-11-22A11 11 0 0 1 11-22C11-13 3-9 0 0Z" fill="${z}" stroke="#0b1220" stroke-width="2"/><circle cy="-22" r="4" fill="#0b1220"/><text y="16" text-anchor="middle" class="pkt">${nm(p.id)}</text></g>`},GR=()=>Math.max(1,parseFloat(document.documentElement.style.fontSize)/8.5);
function runde(d){stopp();Q=d;P=d.players;ts=d.ts||[0,0];fertig=new Set();if(!d.spaet)sfx("frage");kopf(`${KN[d.mode].join(" ")} · ${d.mode==="pin"?"Runde":"Frage"} ${d.n} von ${d.total}`);const lang=d.q.length>34?"lang":"";
if(d.mode==="pin"){B.innerHTML=`<div class="frage"><div><small>${ART[d.art]||""}</small><h1 class="${lang}">${esc(d.q)}</h1></div><div class="uhr"></div></div><div class="kar"><div id="pkmap"></div></div>`;pkMap(d.reg)}
else{const u=po(d.about);B.innerHTML=`<div class="wer"><div class="uhr"></div>${d.art==="eher"?'<div class="um">👉 Stimmt am Handy ab!</div>':u?`<div class="um">${bild(u)}<span>Es geht um ${esc(u.name)}! Was ist die Antwort?</span></div>`:""}<h1 class="${lang}">${esc(d.q)}</h1>${d.art==="eher"?`<div class="ant viel">${P.filter(p=>!p.neu).map(p=>`<div class="an"><span class="le">${bild(p)}${esc(p.name)}</span></div>`).join("")}</div>`:`<div class="ant">${d.opts.map(t=>`<div class="an"><span class="le">${esc(t)}</span></div>`).join("")}</div>`}<p id="fz" style="margin-top:1rem"></p></div>`}
fuss();fertigZ();zeit(d.ms)}
const ban=(t,k)=>{const m=$("#pkmap");if(m)m.insertAdjacentHTML("beforeend",`<div class="ban ${k||""}">${t}</div>`)};
/* Auflösung */
function ergebnis(d){stopp();Q=null;fertig=new Set();P=d.players;if(d.team)ts=d.team.ts;const sp=!!d.spaet;kopf(KN[d.mode].join(" ")+" · Auflösung");if(d.mode==="wer")return ergWer(d,sp);
const o=d.ort,l=d.pins.slice().sort((a,b)=>(a.km==null?1e9:a.km)-(b.km==null?1e9:b.km)),z=l.filter(p=>p.km!=null);F.innerHTML="";
B.innerHTML=`<div class="frage"><div><small>${o.frage?esc(o.frage):"Wo war es?"}</small><h1 id="lsg">…</h1></div></div><div class="kar"><div id="pkmap"></div><div class="rang${l.length>7?" viel":""}"></div></div>`;
pkMap(d.reg).then(V=>{if(!V||!V.s||!V.s.isConnected)return;const M=V.M,g=$("#pkg"),lager=()=>{g.innerHTML='<g id="g0"></g><g id="g1"></g><g id="g2"></g>'};lager();
const step=sp?0:Math.min(650,3600/Math.max(1,z.length)),t0=sp?0:500,t1=t0+step*z.length+(sp?0:700);
z.slice().reverse().forEach((p,i)=>nach(t0+i*step,()=>{$("#g1").insertAdjacentHTML("beforeend",pin(M,p,col(po(p.id))));V.draw();sfx("plopp")}));
if(!z.length)ban("Keiner hat getippt 😅","tip");
nach(t1,()=>{$("#lsg").textContent=o.name;$("#g0").innerHTML=pkZone(M,o)+z.filter(p=>p.km>0).map(p=>`<path fill="none" d="${pkWeg(M,p.la,p.lo,p.za,p.zo)}" stroke="${col(po(p.id))}" class="pkln"/>`).join("");$("#g2").innerHTML=pkFlag(M,o.la,o.lo,esc(o.name.replace(/ \(.*/,""))).replace("<g ",`<g data-gr="${GR()}" `);
const t=pkXY(M,o.la,o.lo),q=z.map(p=>pkXY(M,p.la,p.lo)),X=[t[0]].concat(q.map(c=>c[0])),Y=[t[1]].concat(q.map(c=>c[1])),r=V.s.getBoundingClientRect(),w=Math.min(V.w,Math.max(M.w/5,(Math.max(...X)-Math.min(...X))*1.5,(Math.max(...Y)-Math.min(...Y))*1.8*r.width/r.height)),cx=(Math.max(...X)+Math.min(...X))/2,cy=(Math.max(...Y)+Math.min(...Y))/2,h=w*r.height/r.width;fahr(V,[cx-w/2,cy-h/2-h*.04,w],sp?0:900);sfx("da")});
const R=$(".rang");l.slice().reverse().forEach((p,i)=>nach(t1+(sp?0:1000+i*Math.min(300,1500/l.length)),()=>{const x=po(p.id);if(x)R.insertAdjacentHTML("afterbegin",`<div class="rz" style="--c:${col(x)}">${bild(x)}<span class="n">${esc(x.name)}${d.team&&d.team.best.indexOf(p.id)>=0?" ⭐":""}</span><small>${p.km==null?"nicht getippt":p.km===0?"🎯":p.km.toLocaleString("de-DE")+" km"}</small><b>+${d.gain[p.id]||0}</b></div>`);sfx("ok")}));
nach(t1+(sp?0:2700),()=>{if(d.team)F.innerHTML=teamK(d.team.g);else fuss()})})}
// Kamerafahrt zum Ziel
function fahr(V,z,ms){const a=[V.x,V.y,V.w],t0=Date.now(),f=()=>{if(!V.s.isConnected)return;const t=ms?Math.min(1,(Date.now()-t0)/ms):1,e=t*t*(3-2*t);V.x=a[0]+(z[0]-a[0])*e;V.y=a[1]+(z[1]-a[1])*e;V.w=a[2]+(z[2]-a[2])*e;V.draw();if(t<1)requestAnimationFrame(f)};f()}
function ergWer(d,sp){const st=id=>{const p=po(id);return p?bild(p):""},mx=d.art==="eher"?3:6,by=k=>{const l=d.picks.filter(p=>p.a===k&&p.id!==d.about);return l.slice(0,mx).map(p=>st(p.id)).join("")+(d.art==="ueber"&&l.length>mx?`<span class="zl">+${l.length-mx}</span>`:"")};let rows,kpf;
if(d.art==="ueber"){const ok=d.picks.filter(p=>p.id!==d.about&&p.a===d.right).length,of=d.picks.length-1;kpf=d.right==null?`${nm(d.about)} hat nicht geantwortet.`:ok?`${ok} von ${of} kennen ${nm(d.about)} gut!`:`Keiner kennt ${nm(d.about)} 😅`;rows=d.opts.map((t,i)=>[i===d.right,esc(t),by(i),""])}
else{kpf=d.win.length?d.win.map(nm).join(" und ")+"!":"Keine Mehrheit, keine Punkte.";rows=P.filter(p=>!p.neu).map(p=>[d.win.indexOf(p.id)>=0,bild(p)+esc(p.name),by(p.id),d.picks.filter(x=>x.a===p.id).length])}
F.innerHTML="";B.innerHTML=`<div class="wer"><p>${esc(d.q)}</p><h1 id="lsg" style="margin-top:.6rem">${d.art==="ueber"?"Und die Antwort ist …":"Ihr habt gewählt …"}</h1><div class="ant${d.art==="eher"?" viel":""}">${rows.map(r=>`<div class="an"><span class="le">${r[1]}</span><span class="stapel" style="visibility:hidden">${r[2]}${r[3]!==""?`<span class="zl">${r[3]}</span>`:""}</span></div>`).join("")}</div></div>`;
const A=[].slice.call(document.querySelectorAll(".an"));if(!sp)sfx("trommel");nach(sp?0:1300,()=>{A.forEach(a=>{a.querySelector(".stapel").style.visibility=""});sfx("plopp")});nach(sp?0:2600,()=>{A.forEach((a,i)=>a.classList.add(rows[i][0]?"gut":"aus"));$("#lsg").innerHTML=kpf;sfx("da")});nach(sp?0:3600,fuss)}
/* Ende */
function ende(e){stopp();Q=null;P=e.players;F.innerHTML="";kopf(KN[e.mode].join(" ")+" · Siegerehrung");const l=e.players,m=l.filter(p=>!p.bot),sp=!!e.spaet;
if(e.team){ts=e.team.ts;const w=e.team.w;B.innerHTML=`<div class="mitte"><div class="dreh">${w<0?"🤝":TI[w]}</div><h1>${w<0?"Unentschieden!":TN[w]+" gewinnt!"}</h1><h2>${ts[0]} : ${ts[1]}</h2><p>👑 ${esc(chef())} kann am Handy nochmal starten.</p></div>`;sfx("sieg");return konf()}
const d=m.length>1&&e.winners.indexOf(m[m.length-1].id)<0?m[m.length-1]:null,T=l.slice(0,3),O=T.length>2?[2,0,1].map(i=>[T[[1,0,2][i===2?0:i===0?1:2]],0]):null,ord=T.length>2?[1,0,2]:T.length>1?[1,0]:[0],FP=["#facc15","#cbd5e1","#d97706"],HP=[13,9.5,7];
B.innerHTML=`<div class="mitte"><h1 id="lsg">${e.why?esc(e.why):"Gewonnen hat …"}</h1><div class="pod">${ord.map(i=>`<div class="po" style="--c:${col(T[i])};visibility:hidden" data-o="${i}">${bild(T[i])}<span class="n">${esc(T[i].name)}</span><div class="st" style="height:${HP[i]}rem;background:${FP[i]}">${["🥇","🥈","🥉"][i]}<br>${T[i].score}</div></div>`).join("")}</div><div id="du" style="min-height:9rem"></div><p>👑 ${esc(chef())} kann am Handy nochmal starten.</p></div>`;
if(!sp)sfx("trommel");T.forEach((p,i)=>nach(sp?0:700+(T.length-1-i)*900,()=>{const x=$(`[data-o="${i}"]`);x.style.visibility="";x.style.animation="none";x.offsetWidth;x.style.animation="";if(i===0){if(!e.why)$("#lsg").textContent=e.winners.length>1?"Unentschieden!":p.name+" gewinnt! 🏆";sfx("sieg");konf()}else sfx("plopp")}));
if(d&&!e.why)nach(sp?0:700+T.length*900+900,()=>{$("#du").innerHTML=`<span class="dumm">${bild(d)}${esc(d.name)} ${e.mode==="wer"?"kennt euch am wenigsten 😅":"ist heute der Dümmste 🤡"}</span>`;sfx("buzz")})}
const chef=()=>{const p=P.find(x=>x.host);return p?p.name:"Der Gastgeber"};
const konf=()=>{for(let i=0;i<46;i++){const k=document.createElement("i");k.className="konf";k.style.left=Math.random()*100+"%";k.style.background=FB[i%12];k.style.animationDuration=2.4+Math.random()*2.6+"s";k.style.animationDelay=Math.random()*1.2+"s";document.body.appendChild(k);setTimeout(()=>k.remove(),6600)}};
/* Verbindung */
const sock=io("/",{transports:["websocket","polling"]});let key=null;try{key=JSON.parse(sessionStorage.getItem("df_tvk")||"null")}catch(e){}
sock.on("connect",()=>{$("#netz").style.display="none";sock.emit("tv:neu",key||{})});
sock.on("disconnect",()=>{if(L)$("#netz").style.display="block"});
sock.on("tv:da",d=>{key=d;code=d.code;try{sessionStorage.setItem("df_tvk",JSON.stringify(d))}catch(e){}});
sock.on("pk:lobby",x=>{L=x;code=x.code;P=x.players;if(x.phase==="lobby")lobby()});
sock.on("pk:round",runde);sock.on("pk:res",ergebnis);sock.on("pk:end",ende);
sock.on("pk:done",d=>{const n=fertig.size;d.ids.forEach(i=>{fertig.add(i);const e=document.querySelector(`[data-i="${i}"]`);if(e)e.classList.add("ok")});if(fertig.size>n&&Q)sfx("ok");fertigZ()});
sock.on("pk:eil",d=>{if(!Q)return;zeit(d.ms);ban(`⏰ ${esc(d.name)} hat getippt! Noch ${Math.round(d.ms/1000)} Sekunden!`);sfx("buzz")});
sock.on("pk:tipp",d=>{if(Q)ban("💡 "+esc(d.t),"tip")});
sock.on("pk:wer",d=>{P=d.players;if(Q)fuss(),fertigZ()});sock.on("pk:left",d=>{P=d.players;if(Q)fuss(),fertigZ()});
sock.on("pk:id",d=>{P=d.players;if(PICS[d.alt])PICS[d.neu]=PICS[d.alt];if(fertig.delete(d.alt))fertig.add(d.neu);if(Q)fuss(),fertigZ()});
sock.on("pics",m=>{for(const k in m)if(BILD.test(m[k]))PICS[k]=m[k];[].forEach.call(document.querySelectorAll(".av[data-p]"),e=>{const b=PICS[e.getAttribute("data-p")];if(b&&!e.querySelector("img"))e.innerHTML=`<img src="${b}" alt="">`})});
