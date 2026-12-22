# Dateien viel einfacher hochladen: GitHub Desktop

**Warum?** Bisher hast du jede Datei einzeln im Browser hochgeladen. Mit **GitHub Desktop** geht das mit einem Klick, auch für ganze Ordner. Render baut danach automatisch neu.

Du musst das nur **einmal** einrichten.

---

## Teil 1: Einmal einrichten

1. Geh auf **desktop.github.com** und klick auf **Download for Windows**.
2. Öffne die heruntergeladene Datei. Das Programm installiert sich selbst.
3. Beim Start klick auf **Sign in to GitHub.com**. Dein Browser öffnet sich. Melde dich mit deinem GitHub-Konto an und klick auf **Authorize**.
4. Zurück im Programm: Klick auf **Finish** (Name und E-Mail kannst du so lassen).
5. Jetzt holst du dein Spiel auf den Computer:
   - Klick auf **Clone a repository from the Internet** (oder oben links auf *File → Clone repository*).
   - Such in der Liste dein Projekt (das Repository, in dem dein Spiel liegt) und klick darauf.
   - Unten steht, **wo** es gespeichert wird, zum Beispiel `C:\Users\Louis\Documents\GitHub\dein-projekt`. Merk dir diesen Ordner.
   - Klick auf **Clone**.

Dein Spiel liegt jetzt als normaler Ordner auf deinem Computer.

---

## Teil 2: Neue Dateien hochladen (jedes Mal)

1. **ZIP entpacken:** Ich schicke dir immer die Datei `duemmste-fliegt-server.zip`. Mach einen Rechtsklick darauf und wähle **Alle extrahieren**. Es entsteht ein Ordner mit allen Dateien.
2. **Alles kopieren:** Öffne den entpackten Ordner. Drück `Strg + A` (alles markieren) und `Strg + C` (kopieren).
3. **In deinen Projektordner einfügen:** Öffne den Ordner aus Teil 1 (zum Beispiel `...\GitHub\dein-projekt`). Drück `Strg + V`. Wenn Windows fragt „Dateien ersetzen?“, wähle **Dateien im Ziel ersetzen**.
4. **GitHub Desktop öffnen.** Links siehst du eine Liste aller geänderten Dateien. Das ist normal. Es sind genau die, die neu oder anders sind.
5. Unten links steht ein Feld **Summary**. Schreib dort kurz, was neu ist, zum Beispiel `Neue Modi`.
6. Klick auf den blauen Knopf **Commit to main**.
7. Klick oben auf **Push origin** (der Knopf zeigt einen Pfeil nach oben).

Fertig! Nach 2 bis 3 Minuten ist das neue Spiel bei Render online.

---

## Wichtig

- **Die geheimen Schlüssel** (zum Beispiel `ANTHROPIC_API_KEY` oder `SUPABASE_KEY`) liegen nur bei Render unter *Environment*. Sie stehen **nicht** in den Dateien und kommen **nie** zu GitHub. So soll es bleiben.
- Die Datei **`.gitignore`** sorgt dafür, dass unwichtige Dateien (zum Beispiel `node_modules` oder `accounts.json`) nicht hochgeladen werden. Du musst nichts dafür tun.
- Wenn GitHub Desktop nach dem Einfügen **gar keine Änderungen** zeigt, hast du vermutlich in den falschen Ordner eingefügt. Prüfe den Ordner aus Teil 1 (Menü *Repository → Show in Explorer*).
- Wenn beim Push eine Fehlermeldung kommt: Klick erst auf **Fetch origin** (oben) und danach nochmal auf **Push origin**.
- Du kannst auch einzelne Dateien ersetzen. Dann musst du nicht alles kopieren, nur die, die ich dir nenne.
