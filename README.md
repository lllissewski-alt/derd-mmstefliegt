# Der Dümmste fliegt (Mehrspieler)

## Lokal testen
1. Node.js (Version 18 oder neuer) installieren: https://nodejs.org
2. Im Projektordner im Terminal: `npm install` und dann `npm start`
3. Im Browser http://localhost:3000 öffnen (zum Testen zwei Tabs benutzen).

## Online stellen (z. B. Render.com)
1. Projekt auf GitHub hochladen.
2. Bei Render: "New" > "Web Service", das GitHub-Projekt auswählen.
3. Build Command: `npm install`, Start Command: `npm start`.
4. Unter "Environment" optional `ANTHROPIC_API_KEY` eintragen (Schlüssel von console.anthropic.com).
   Mit Schlüssel erfindet die KI neue Fragen und bewertet Antworten fair, ohne Schlüssel gibt es 24 feste Fragen und eine einfache Rechtschreib-Toleranz.
5. Den Link, den Render dir gibt, schickst du deinen Freunden.

Hinweis: Der Gratis-Tarif schläft nach Inaktivität ein, der erste Aufruf dauert dann etwa eine Minute.

## Optional: bessere Stimme
Trage bei Render zusätzlich `OPENAI_API_KEY` ein (Schlüssel von platform.openai.com). Dann spricht der Quizmaster mit einer natürlichen KI-Stimme statt mit der Browser-Stimme. Optional: `TTS_VOICE` (z. B. `ash`, `nova`, `onyx`).

## Sprachchat
In privaten Räumen gibt es den Knopf "Mikro". Er nutzt WebRTC und funktioniert nur über https (bei Render automatisch). Hinter manchen Firmen- oder Mobilfunknetzen kann die Verbindung scheitern.

## Server immer erreichbar halten
Der kostenlose Render-Tarif schläft nach etwa 15 Minuten ohne Besucher ein. Mit einem kostenlosen Dienst wie UptimeRobot (uptimerobot.com) kannst du alle 5 Minuten die Adresse `https://DEIN-LINK.onrender.com/health` aufrufen lassen, dann bleibt er wach. Dein eigener PC muss dafür nie an sein.

## Fragen-Historie dauerhaft speichern
Die Historie pro Spieler liegt in `seen.json` und wird alle 30 Sekunden sowie beim Beenden des Servers (SIGTERM) gespeichert.
Auf dem kostenlosen Render-Tarif ist das Dateisystem flüchtig, die Datei geht bei einem Neustart verloren.
Dauerhaft wird sie mit einer Render-"Disk" (kostenpflichtig): Disk anlegen, Mount-Pfad z. B. `/var/data`, dazu die Umgebungsvariable `SEEN_FILE=/var/data/seen.json`.
Ohne Disk greift zusätzlich die Historie im Browser (die letzten 10 Spiele), das Spiel funktioniert also trotzdem.

## Freischaltungen
Alle Titel, Banner, Animationen und gesperrten Charaktere stehen in `public/unlocks.js` (Client und Server nutzen dieselbe Datei).
Der Server setzt beim Beitritt nicht freigeschaltete Kosmetik auf den Standard zurück.
Hinweis: Die Statistik kommt vom Browser des Spielers. Das stoppt Manipulation über die Socket-Nachricht, nicht aber das Bearbeiten des eigenen `localStorage`.
Echte Sicherheit bräuchte Spielerprofile auf dem Server.
Neue Assets: Eintrag in der passenden Liste ergänzen. Neue Kategorien (z. B. Rahmen) in `CATALOG` aufnehmen.

## Tests
`npm test` prüft die Fragenauswahl (Fairness, keine doppelten Schlüssel) und die Freischalt-Logik.

## Comic-Assets (Avatare, Kartenhintergründe, Rahmen, Embleme)
Alles ist als SVG im frankobelgischen Comic-Stil selbst gezeichnet (dicke Tuschekonturen, flache Farben, Rasterpunkte) und enthält keinen Text.
- 12 Figuren: Kleiner Prinz, Cowboy, P.I.X.A.L.-Bot (frei), Astronaut, Pirat, Detektiv, Erfinder, Champion, Wikinger, Ritter, Magierin, Professorin
- 7 Kartenhintergründe, 6 Rahmen (Gold und Stahl glänzen animiert), 8 Banner-Embleme

Die Dateien liegen einzeln unter `public/assets/`. Der Client nutzt `public/comic.js` (Figuren) und `public/comic.css` (Karten, Rahmen, Embleme).
Diese beiden Dateien und `public/assets/` sind erzeugt, nicht von Hand bearbeiten.
Ändern oder ergänzen: Zeichnungen in `tools/comic-avatars.js` bzw. `tools/comic-scenes.js` anpassen und dann `node tools/build-comic-assets.js` ausführen.
Freischalt-Bedingungen stehen in `public/unlocks.js`. Der Test `npm test` meldet, wenn Katalog und Assets nicht zusammenpassen.
