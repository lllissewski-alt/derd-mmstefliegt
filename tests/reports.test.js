const test=require("node:test"),assert=require("node:assert"),path=require("path");
process.env.REPORTS_FILE="/tmp/rep-test-"+process.pid+"-"+Date.now()+".json";process.env.SUPABASE_URL="";process.env.SUPABASE_KEY="";
const Q=require("../questions"),R=require("../reports");
test("Frage wird ab 3 verschiedenen Meldern gesperrt",()=>{
  const x=Q.BASE.find(y=>y.type==="text"&&!y.img),add=R._test.add;
  assert.ok(!Q.BANNED.has(x.h));
  assert.equal(add("AAAAAA",x.q,"","falsch").dup,false);
  assert.equal(add("AAAAAA",x.q,"","falsch").dup,true,"derselbe Melder zählt nur einmal");
  add("BBBBBB",x.q,"","doof");assert.ok(!Q.BANNED.has(x.h));
  add("CCCCCC",x.q,"","unklar");assert.ok(Q.BANNED.has(x.h));
  for(let i=0;i<300;i++){const q=Q.pickQuestion("Mix",new Set(),"mittel",null,[]);assert.notEqual(q.h,x.h)}
  const e=R._test.db().r[x.h];assert.equal(e.by.length,3);assert.equal(e.a,x.a[0]);
});
test("Bilderfragen mit Bild werden über Text+Bild gefunden",()=>{
  const x=Q.BASE.find(y=>y.img);assert.ok(x);const r=R._test.add("DDDDDD",x.q,x.img,"unklar");assert.equal(r.n,1);assert.ok(R._test.db().r[x.h]);
});
