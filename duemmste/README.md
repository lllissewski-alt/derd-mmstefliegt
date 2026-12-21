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
