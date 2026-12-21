const test=require("node:test"),assert=require("node:assert"),{spawn}=require("node:child_process"),{io}=require("socket.io-client"),path=require("path");
const PORT=3100+Math.floor(Math.random()*500);let proc;
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const conn=()=>new Promise(res=>{const s=io("http://localhost:"+PORT,{transports:["websocket"]});s.room=null;s.on("room",d=>s.room=d);s.on("ackreq",k=>s.emit("spoken",k));s.on("connect",()=>res(s))});
const until=async(f,ms=8000)=>{const t=Date.now();while(Date.now()-t<ms){const v=f();if(v)return v;await wait(30)}throw new Error("Timeout")};
const me={name:"Anna",av:"🐸",color:"#7c3aed",pid:"pidAnna12345",hist:[]};
test.before(async()=>{proc=spawn("node",["server.js"],{cwd:path.join(__dirname,".."),env:{...process.env,PORT,SEEN_FILE:"/tmp/seen-test-"+PORT+".json",FREE_TTS:"0",ANTHROPIC_API_KEY:""}});await until(()=>{return true});await wait(1500)});
test.after(()=>proc.kill());
test("Profil live ändern wird an alle synchronisiert",async()=>{
  const a=await conn(),b=await conn();a.emit("create",me);const code=(await until(()=>a.room)).code;b.emit("join",{...me,name:"Bob",pid:"pidBob123456",code});await until(()=>a.room.ps.length===2);
  a.emit("profile",{name:"Neuer Name",motto:"Hallo <b>",av:"🐼",color:"#db2777"});
  await until(()=>b.room.ps.find(p=>p.name==="Neuer Name"));const p=b.room.ps.find(p=>p.name==="Neuer Name");
  assert.equal(p.motto,"Hallo b");assert.equal(p.av,"🐼");assert.equal(p.color,"#db2777");a.close();b.close()});
test("Kick: nur der Host, mit Cooldown für Rejoin",async()=>{
  const a=await conn(),b=await conn();a.emit("create",me);const code=(await until(()=>a.room)).code;b.emit("join",{...me,name:"Bob",pid:"pidBob123456",code});await until(()=>a.room.ps.length===2);
  const bid=b.id,aid=a.id;let kicked=false;b.on("kicked",()=>kicked=true);
  b.emit("host:kick",aid);await wait(300);assert.equal(a.room.ps.length,2,"Nicht-Host darf nicht kicken");
  a.emit("host:kick",bid);await until(()=>a.room.ps.length===1);await until(()=>kicked);
  let err="";b.on("err",m=>err=m);b.emit("join",{...me,name:"Bob",pid:"pidBob123456",code});await until(()=>err);assert.match(err,/entfernt/);a.close();b.close()});
test("Tipp-Joker nur 1x pro Runde, +7 s",async()=>{
  const a=await conn();a.emit("create",me);const code=(await until(()=>a.room)).code;
  let pauses=[],denied=0,hints=0,cur=null;a.on("pause",d=>pauses.push(d));a.on("jokerDenied",()=>denied++);a.on("hint",()=>hints++);a.on("q",d=>cur=d);
  a.emit("start",{fill:3,hearts:3,t:20,per:2,fin:5,cat:"Mix",jok:3,diff:"mittel",topic:"",pics:true});
  await until(()=>cur&&cur.id===a.id,30000);await until(()=>false===!1&&a.room.on&&a.room.ps.find(p=>p.id===a.id).jk.includes("hint"),5000);
  await wait(800);a.emit("joker","hint");await until(()=>pauses.length===1,5000);assert.equal(pauses[0].ms,7000);await until(()=>hints===1);
  a.emit("joker","hint");await wait(400);assert.equal(pauses.length,1);assert.equal(hints,1);a.close()});
