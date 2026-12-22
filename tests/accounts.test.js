const test=require("node:test"),assert=require("node:assert"),{spawn}=require("node:child_process"),path=require("path"),fs=require("fs");
const PORT=3700+Math.floor(Math.random()*200),F="/tmp/acc-test-"+PORT+"-"+process.pid+"-"+Date.now()+".json",B="http://localhost:"+PORT;let proc;
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const post=async(p,b,t)=>{const r=await fetch(B+"/api/"+p,{method:"POST",headers:{"content-type":"application/json",...(t?{authorization:"Bearer "+t}:{})},body:JSON.stringify(b)});return{s:r.status,j:await r.json()}};
test.before(async()=>{proc=spawn("node",["server.js"],{cwd:path.join(__dirname,".."),env:{...process.env,PORT,ACCOUNTS_FILE:F,SEEN_FILE:"/tmp/seen-acc-"+PORT+".json",SUPABASE_URL:"",SUPABASE_KEY:"",REG_LIMIT:"100"}});await wait(1500)});
test.after(()=>{proc.kill();try{fs.unlinkSync(F)}catch(e){}});
test("Konto erstellen, anmelden, speichern, laden",async()=>{
  const a=await post("register",{user:"Louis_1",pass:"geheim123",agree:true,data:{S:{name:"Louis",fid:"ABCDEF12"},ST:{xp:50}}});assert.equal(a.s,200);assert.ok(a.j.token);
  assert.equal((await post("register",{user:"louis_1",pass:"anderes123",agree:true})).s,409,"Name nur einmal, Groß/Klein egal");
  assert.equal((await post("login",{user:"Louis_1",pass:"falsch"})).s,401);
  const l=await post("login",{user:"louis_1",pass:"geheim123"});assert.equal(l.s,200);assert.equal(l.j.data.S.name,"Louis");
  const sv=await post("save",{data:{S:{name:"Neu"},ST:{xp:99},H:[["a"]]}},l.j.token);assert.equal(sv.s,200);
  const me=await (await fetch(B+"/api/me",{headers:{authorization:"Bearer "+l.j.token}})).json();assert.equal(me.data.S.name,"Neu");assert.equal(me.data.ST.xp,99);
  assert.equal((await post("save",{data:{}},"kaputt.token")).s,401);
  const pw=await post("password",{old:"geheim123",pass:"neues-pw-1"},l.j.token);assert.equal(pw.s,200);assert.equal((await post("login",{user:"louis_1",pass:"neues-pw-1"})).s,200)});
test("Ungültige Eingaben werden abgelehnt",async()=>{
  assert.equal((await post("register",{user:"a",pass:"123456",agree:true})).s,400);assert.equal((await post("register",{user:"Gueltig",pass:"123",agree:true})).s,400);assert.equal((await post("register",{user:"böse<>",pass:"123456",agree:true})).s,400)});
test("Ohne Bestätigung keine Registrierung, Konto löschen nur mit Passwort",async()=>{
  assert.equal((await post("register",{user:"Ohne_Haken",pass:"geheim123"})).s,400);
  const a=await post("register",{user:"Weg_1",pass:"geheim123",agree:true,data:{S:{fid:"ZZZZZZ12"}}});assert.equal(a.s,200);
  assert.equal((await post("delete",{pass:"falsch"},a.j.token)).s,401);
  assert.equal((await post("delete",{pass:"geheim123"})).s,401,"ohne Anmeldung");
  assert.equal((await post("delete",{pass:"geheim123"},a.j.token)).s,200);
  assert.equal((await post("login",{user:"weg_1",pass:"geheim123"})).s,401,"Konto ist weg");
  assert.equal((await post("register",{user:"Weg_1",pass:"neu12345",agree:true})).s,200,"Name wieder frei")});
