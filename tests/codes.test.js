// Freischalt-Codes: Einlösen nur mit Konto, geheime Codes aus CODES, Rechte bleiben im Konto.
const test=require("node:test"),assert=require("node:assert"),{spawn}=require("node:child_process"),path=require("path"),fs=require("fs");
const PORT=3900+Math.floor(Math.random()*90),F="/tmp/code-test-"+PORT+"-"+process.pid+"-"+Date.now()+".json",B="http://localhost:"+PORT;let proc;
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const post=async(p,b,t)=>{const r=await fetch(B+"/api/"+p,{method:"POST",headers:{"content-type":"application/json",...(t?{authorization:"Bearer "+t}:{})},body:JSON.stringify(b)});return{s:r.status,j:await r.json()}};
const U=require("../public/unlocks.js");
test.before(async()=>{proc=spawn("node",["server.js"],{cwd:path.join(__dirname,".."),env:{...process.env,PORT,ACCOUNTS_FILE:F,SEEN_FILE:"/tmp/seen-code-"+PORT+".json",SUPABASE_URL:"",SUPABASE_KEY:"",REG_LIMIT:"100",CODES:"GOAT=alles;Freunde = pro+karte:nebel+titel:koenig; kaputt=karte:gibtesnicht;ab=pro"}});await wait(1500)});
test.after(()=>{proc.kill();try{fs.unlinkSync(F)}catch(e){}});
test("Code einlösen: nur mit Konto, falsche Codes abgelehnt, Rechte bleiben nach dem Speichern",async()=>{
  assert.equal((await post("redeem",{code:"GOAT"})).s,401,"ohne Konto");
  const a=await post("register",{user:"Code_1",pass:"geheim123",agree:true,data:{S:{fid:"CODE0001"}}});assert.equal(a.s,200);const t=a.j.token;
  assert.equal((await post("redeem",{code:"falsch"},t)).s,404);
  assert.equal((await post("redeem",{code:"kaputt"},t)).s,404,"ungültiges Recht wird ignoriert");
  assert.equal((await post("redeem",{code:"ab"},t)).s,404,"zu kurzer Code zählt nicht");
  const r=await post("redeem",{code:" freunde "},t);assert.equal(r.s,200,"Groß/Klein und Leerzeichen egal");assert.deepEqual(r.j.added.sort(),["crd:nebel","pro","ttl:koenig"]);
  const r2=await post("redeem",{code:"FREUNDE"},t);assert.equal(r2.s,200);assert.equal(r2.j.already,true);assert.deepEqual(r2.j.added,[]);
  const g=await post("redeem",{code:"goat"},t);assert.ok(g.j.cx.includes("all")&&g.j.cx.includes("pro"));
  await post("save",{data:{S:{name:"X"},ST:{xp:1}}},t); // Client schickt kein cx
  const me=await (await fetch(B+"/api/me",{headers:{authorization:"Bearer "+t}})).json();assert.ok(me.data.cx.includes("all")&&me.data.cx.includes("crd:nebel"),"Codes bleiben nach dem Speichern");
  const l=await post("login",{user:"code_1",pass:"geheim123"});assert.ok(l.j.data.cx.includes("pro"),"und nach dem Anmelden")});
test("Ratenbegrenzung beim Code-Raten",async()=>{
  const a=await post("register",{user:"Rater_1",pass:"geheim123",agree:true});let last=0;for(let i=0;i<9;i++)last=(await post("redeem",{code:"x"+i+"xx"},a.j.token)).s;assert.equal(last,429)});
test("Freischaltungen: einzelnes Recht und 'alles'",()=>{
  const st0=U.normStats({xp:0});assert.equal(U.isUnlocked(U.CARDS,"dschungelnacht",st0,"crd"),false);
  assert.equal(U.isUnlocked(U.CARDS,"dschungelnacht",U.normStats({cx:["crd:dschungelnacht"]}),"crd"),true,"einzelne Karte");
  assert.equal(U.isUnlocked(U.TITLES,"koenig",U.normStats({cx:["crd:dschungelnacht"]}),"ttl"),false,"andere Kategorie bleibt gesperrt");
  const all=U.normStats({cx:["all"]});for(const [f,l] of Object.entries(U.CATALOG))for(const x of l)assert.equal(U.isUnlocked(l,x[0],all,f),true,f+":"+x[0]);
  const c=U.sanitize({crd:"dschungelnacht",ttl:"koenig",av:"p.vampir"},all);assert.equal(c.crd,"dschungelnacht");assert.equal(c.ttl,"koenig");assert.equal(c.av,"p.vampir");
  const n=U.sanitize({crd:"dschungelnacht",ttl:"koenig",av:"p.vampir"},st0);assert.equal(n.crd,"none");assert.equal(n.av,"p.cowboy");
  assert.deepEqual(U.normStats({cx:["all","x:y","crd:../..","pro",5]}).cx,["all","pro"],"unsaubere Einträge fliegen raus")});
