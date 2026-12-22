// node tools/apply2.js tmp/e1.txt ...  (Format: Index|d1|d2|d3, Index aus tmp/need2.json) -> data/distractors.js
const fs=require("fs"),path=require("path");
const need=JSON.parse(fs.readFileSync(path.join(__dirname,"..","tmp","need2.json")));
const out=path.join(__dirname,"..","data","distractors.js");let cur=require(out);
for(const f of process.argv.slice(2))for(const line of fs.readFileSync(f,"utf8").split("\n")){if(!line.trim())continue;const [i,...d]=line.split("|");const q=need[+i];
 if(!q||d.length<3){console.log("übersprungen:",line);continue}
 if(d.some(x=>x.trim().toLowerCase()===q.a.toLowerCase())){console.log("Antwort selbst:",line);continue}
 cur[q.h]=d.map(s=>s.trim())}
fs.writeFileSync(out,"// Handgeschriebene falsche Antworten (Schlüssel = Fragen-Hash).\nmodule.exports="+JSON.stringify(cur)+";\n");console.log("Einträge:",Object.keys(cur).length);
