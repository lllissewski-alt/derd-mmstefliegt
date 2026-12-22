// Liest tmp-Listen "index|d1|d2|d3" (Index = Position in need.json, nur lvl<=2 oder alle) und schreibt data/distractors.js
// node tools/apply-distractors.js tmp/d1.txt [tmp/d2.txt ...]
const fs=require("fs"),path=require("path");
const need=JSON.parse(fs.readFileSync(path.join(__dirname,"..","tmp","need.json")));
const out=path.join(__dirname,"..","data","distractors.js");
let cur={};try{cur=require(out)}catch(e){}
for(const f of process.argv.slice(2)){const base=f.includes("@")?0:0;
 for(const line of fs.readFileSync(f,"utf8").split("\n")){if(!line.trim())continue;const [i,...d]=line.split("|");const q=need[+i];if(!q||d.length<3){console.log("übersprungen:",line);continue}
  if(d.some(x=>x.toLowerCase()===q.a.toLowerCase())){console.log("Antwort selbst als Distraktor:",line);continue}cur[q.h]=d.map(s=>s.trim())}}
fs.writeFileSync(out,"// Handgeschriebene falsche Antworten (Schlüssel = Fragen-Hash). Von tools/apply-distractors.js erzeugt.\nmodule.exports="+JSON.stringify(cur)+";\n");
console.log("Einträge:",Object.keys(cur).length);
