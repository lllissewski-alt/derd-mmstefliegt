const A=require("./comic-avatars");const fs=require("fs");
const cells=A.map(a=>`<div style="text-align:center;font:12px sans-serif"><div style="width:150px;height:150px;background:#2b2250;border-radius:14px;margin:6px;overflow:hidden">${a.svg}</div>${a.name}<div style="width:30px;height:30px;margin:4px auto">${a.svg}</div></div>`).join("");
fs.writeFileSync("/tmp/av.html",`<body style="margin:0;background:#1c1636;color:#fff;display:flex;flex-wrap:wrap;width:760px">${cells}</body>`);
