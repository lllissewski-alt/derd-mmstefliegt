// Schutz vor Abstürzen: Ein Fehler in einer Runde oder eine kaputte Nachricht darf nie den ganzen Server beenden.
const { Socket } = require("socket.io");
let n = 0; setInterval(() => (n = 0), 3600000).unref();
const log = (wo, e) => { module.exports.zahl++; if (n++ < (+process.env.LOGMAX || 30)) console.error("FEHLER (abgefangen) bei " + wo + ":", (e && e.stack) || e); };
const on = Socket.prototype.on;
Socket.prototype.on = function (ev, f) {
  return on.call(this, ev, function (...a) {
    try { const r = f.apply(this, a); if (r && typeof r.catch === "function") r.catch((e) => log(ev, e)); return r; } catch (e) { log(ev, e); }
  });
};
process.on("uncaughtException", (e) => { if (e && (e.code === "EADDRINUSE" || e.code === "MODULE_NOT_FOUND")) { console.error(e); process.exit(1); } log("Server", e); });
process.on("unhandledRejection", (e) => log("Server", e));
module.exports = { zahl: 0 };
