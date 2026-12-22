// Kleine Ablage für Ranglisten: Datei plus (wenn Supabase eingerichtet ist) eine Zeile in der Tabelle "accounts".
// Niemand kann sich mit dem Zeilennamen anmelden (Namen mit __ sind gesperrt).
const fs = require("fs");
const cleanUrl = (u) => { u = String(u || "").trim().replace(/^["']|["']$/g, "").replace(/\/rest\/v1.*$/, "").replace(/\/+$/, ""); if (u && !/^https?:\/\//.test(u)) u = "https://" + u; return u; };
module.exports = function store(row, file, init) {
  const URL_ = cleanUrl(process.env.SUPABASE_URL), KEY = String(process.env.SUPABASE_KEY || "").trim().replace(/^["']|["']$/g, "");
  const REMOTE = !!(URL_ && KEY);
  const sb = (method, q, body, prefer) => fetch(URL_ + "/rest/v1/" + q, { method, signal: AbortSignal.timeout(9000), headers: { apikey: KEY, ...(KEY.startsWith("eyJ") ? { authorization: "Bearer " + KEY } : {}), "content-type": "application/json", ...(prefer ? { prefer } : {}) }, body: body ? JSON.stringify(body) : undefined });
  const st = { data: init() }; let remoteOk = true, dirty = false;
  try { const j = JSON.parse(fs.readFileSync(file, "utf8")); if (j && typeof j === "object") st.data = j; } catch (e) { /* neu */ }
  st.ready = (async () => {
    if (!REMOTE) return;
    try { const r = await sb("GET", "accounts?username=eq." + row + "&select=data"); if (r.ok) { const j = await r.json(); if (j[0] && j[0].data && typeof j[0].data === "object" && Object.keys(j[0].data).length) st.data = j[0].data; } else remoteOk = false; } catch (e) { remoteOk = false; }
  })();
  st.save = () => { dirty = true; };
  setInterval(async () => {
    if (!dirty) return; dirty = false;
    try { fs.writeFileSync(file + ".tmp", JSON.stringify(st.data)); fs.renameSync(file + ".tmp", file); } catch (e) { /* Datei ist nur Reserve */ }
    if (REMOTE && remoteOk) { try { await sb("POST", "accounts?on_conflict=username", { username: row, display: row.replace(/_/g, ""), salt: "x", pass_hash: "!", data: st.data, updated_at: new Date().toISOString() }, "resolution=merge-duplicates"); } catch (e) { /* nächstes Mal */ } }
  }, 4000).unref();
  return st;
};
