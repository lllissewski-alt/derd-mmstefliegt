# Dein Spiel immer wach halten (UptimeRobot)

**Das Problem:** Auf Render (kostenlos) schläft dein Spiel nach etwa 15 Minuten ein, wenn niemand drauf ist. Der erste Besucher wartet dann bis zu einer Minute.

**Die Lösung:** UptimeRobot ist ein kostenloser Dienst. Er „klopft“ alle 5 Minuten bei deinem Spiel an. Dann schläft es nicht ein.

Du brauchst dafür: deine Render-Adresse. Sie sieht so aus: `https://dein-name.onrender.com`

---

## Schritt für Schritt

1. Geh auf **uptimerobot.com** und klick auf **Register for FREE** (kostenlos registrieren).
2. Gib deine E-Mail und ein Passwort ein. Dann kommt eine Bestätigungs-Mail. Klick auf den Link darin.
3. Melde dich an. Du siehst das **Dashboard**.
4. Klick auf **+ New monitor** (oder „Add New Monitor“).
5. Stell Folgendes ein:
   - **Monitor Type:** `HTTP(s)`
   - **Friendly Name:** `Der Dümmste fliegt` (irgendein Name)
   - **URL (or IP):** deine Render-Adresse **mit `/health` am Ende**, zum Beispiel
     `https://dein-name.onrender.com/health`
   - **Monitoring Interval:** `5 minutes` (alle 5 Minuten)
6. Klick unten auf **Create Monitor**.

Fertig! Nach ein paar Sekunden steht dort ein grünes **Up**. Das heißt: Dein Spiel antwortet.

## Testen, ob die Adresse stimmt

Öffne die Adresse mit `/health` am Ende einmal im Browser. Es muss nur das Wort **ok** erscheinen. Wenn ja, ist alles richtig.

## Gut zu wissen

- Render gibt dir im Monat **750 kostenlose Stunden**. Ein Monat hat etwa 720 Stunden. Wenn dein Spiel der **einzige** kostenlose Dienst bei Render ist, reicht das genau für den ganzen Monat ohne Schlaf.
- Wenn du mehrere Dienste bei Render hast, teilen sie sich die 750 Stunden. Dann kann es am Monatsende knapp werden.
- Wenn UptimeRobot **Down** (rot) anzeigt, ist dein Spiel gerade nicht erreichbar. Schau dann bei Render nach, ob das Neu-Bauen (Deploy) noch läuft.
- Deine Rangliste und Konten sind in Supabase sicher. Die gehen auch dann nicht verloren, wenn Render neu startet.
