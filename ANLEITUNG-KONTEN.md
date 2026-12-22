# Konten einrichten (Supabase)

1. Auf https://supabase.com mit GitHub anmelden, "New project": Name `duemmste`, ein Datenbank-Passwort (aufschreiben), Region Frankfurt, Free-Plan.
2. Links "SQL Editor" -> "New query", das hier einfügen und auf "Run" klicken:

```sql
create table accounts (
  username text primary key,
  display text not null,
  salt text not null,
  pass_hash text not null,
  data jsonb not null default '{}',
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);
alter table accounts enable row level security;
```

3. Zahnrad (Project Settings) -> "API Keys": die "Project URL" und den geheimen Schlüssel ("service_role" oder "Secret key") kopieren.
4. Bei Render: Dienst -> "Environment" -> zwei Einträge anlegen: `SUPABASE_URL` (die Project URL) und `SUPABASE_KEY` (der geheime Schlüssel). Speichern. Render startet neu.

Den geheimen Schlüssel niemals in GitHub oder auf die Webseite schreiben.

## Tägliche Challenge

Die Tages-Rangliste wird automatisch in derselben Supabase-Tabelle `accounts` gespeichert (Zeile `__daily__`). Du musst nichts extra einrichten. Sie bleibt erhalten, auch wenn du neue Dateien bei GitHub hochlädst und Render neu startet. Die Zeile bitte nicht löschen.

---

## Neu: Rangliste „Überleben“ und gemeldete Fragen

- Die **Bestenliste von „Überleben“** liegt (wie die Tägliche Challenge) in Supabase in der Tabelle `accounts`, in der Zeile `__survive__`. Die Meldungen zu Fragen liegen in der Zeile `__reports__`. **Diese Zeilen bitte nicht löschen.** Du musst nichts Neues in Supabase einrichten.
- **Gemeldete Fragen ansehen (freiwillig):** Lege bei Render unter *Environment* einen Eintrag `ADMIN_KEY` an. Der Wert ist ein langes Passwort, das du dir ausdenkst. Danach zeigt `https://deine-seite.onrender.com/api/reports?key=DEIN_PASSWORT` eine Liste aller Meldungen. Eine Frage, die 3 verschiedene Spieler melden, kommt nicht mehr vor.
