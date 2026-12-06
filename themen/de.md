# Themen-Radar (Deutsch)

Wird jeden Montag vom wöchentlichen vidIQ-Check neu geschrieben. Die tägliche Aufgabe nimmt sich zuerst ein
offenes Thema von hier (Status `offen` → nach Benutzung `genutzt R###`).

**Öffentliches Repo:** Hier stehen nur eigene Themenideen und Muster in eigenen Worten – keine vidIQ-Rohdaten,
keine Aufrufzahlen, keine fremden Handles, Titel oder Links (vidIQ-Nutzungsbedingungen).

**Stand:** Lauf vom 30.11.2026 (Zeitraum der Auswertung: 16.11.–30.11.2026)

## Muster der Woche

1. **„Claude löst ein Alltagsproblem, das gar nichts mit Schreiben zu tun hat.“** Stärkstes Muster der Woche, von
   mehreren unabhängigen Accounts auf beiden Plattformen: ein greifbares Technik-/Haushaltsproblem (vor allem
   langsames WLAN), ganz am Anfang das messbare Ergebnis als Grafik (Tacho, Vorher/Nachher), dann „du kopierst
   einen Prompt, Claude führt dich durch“. Für uns: Prompts, die Claude zum Schritt-für-Schritt-Helfer bei einem
   konkreten Problem machen – ehrlich dazusagen, welche Daten man selbst liefern muss.
2. **Listen von Claude-Erweiterungen + Keyword für „alle Links und Einrichtungs-Prompts“.** Skills/Plugins als
   „solltest du sofort installieren“-Liste lief mehrfach; das Paket per DM ist „Liste + Installations-Anleitung“.
   Unser Blickwinkel (Prompt-Pflicht): nicht fremde Erweiterungen aufzählen, sondern einen Prompt, mit dem man sich
   seine **eigene** Erweiterung/Arbeitsanweisung baut.
3. **„KI-Text erkennen / unsichtbar machen“ und „Hype oder Fakt?“.** Mehrere Videos mit großen Behauptungen
   („Anthropic hat bestätigt …“, „besteht jeden Detektor“) – und daneben Gegenvideos, die solche Behauptungen
   nachprüfen. Für uns passt nur die ehrliche Seite: ein Prompt, der virale KI-Behauptungen sortiert und prüft.
   Keine Behauptungen über Wasserzeichen o. Ä. übernehmen, die wir nicht mit offizieller Quelle belegen können.
4. **Format: Ergebnis-Grafik oben + Sprecher unten/Bubble, schnelle Schnitte, Keyword-CTA am Ende** bleibt der
   Standard der gut laufenden Erklärvideos. Faceless mit Motion-Graphics funktioniert ebenfalls. Bestätigt unser
   Hook-Intro + „Ergebnis zuerst“ – kein Umbau nötig.

## Themenliste

| # | Aufgabe + Kern des Guide-Prompts | Hook-Vorschlag | Format | Status |
|---|---|---|---|---|
| T16 | **WLAN-Doktor:** Man fügt Speedtest-Werte (nah am Router / im Problemzimmer), Router-Modell, Anzahl Geräte, Router-Standort und – falls vorhanden – die Liste der Nachbarnetze aus einer WLAN-Scan-App ein → Prompt nennt die wahrscheinlichsten Ursachen nach Rangfolge, einen Schritt-für-Schritt-Plan (Standort, Kanal, 2,4 vs. 5 GHz, Repeater/Mesh), wo man das im Router-Menü findet, und wann es am Anschluss/Anbieter liegt. Ehrlich: Claude misst nichts selbst, es wertet deine Werte aus. Vor dem Bau Grundlagen (Kanäle, Frequenzbänder) mit seriöser Quelle prüfen. | „Dein WLAN ist lahm? Gib Claude diese 5 Infos.“ | Tipp-Reel | genutzt R024 |
| T17 | **Technik-Support für die Eltern (Weihnachten):** Man beschreibt, was Mama/Papa können soll (z. B. Videoanruf, Fotos verschicken, Update installieren) und welches Gerät sie haben → Prompt schreibt eine Anleitung in großen, einfachen Schritten ohne Fachwörter, mit „Was du siehst“-Beschreibung pro Schritt, einer „Wenn es nicht klappt“-Liste und einer Druckfassung für den Kühlschrank; Prompt 2 übt per Rollenspiel die Erklärung am Telefon. | „Dieses Jahr erklärst du WhatsApp nicht zum zehnten Mal.“ | Karussell | genutzt K006 |
| T18 | **Eigene Claude-Arbeitsanweisung (Skill) bauen:** Prompt interviewt dich zu einer Aufgabe, die du ständig wiederholst (Ziel, Eingaben, Schritte, Ausgabeformat, No-Gos, ein gutes Beispiel) und schreibt daraus eine fertige, wiederverwendbare Anleitung im Skill-Format zum Hochladen bzw. als Projekt-Anweisung; Prompt 2 testet sie mit einem Beispiel und schärft nach. Abgrenzung zu R003 (fertige Video-Skills) und R020 (persönliches Profil): hier eine eigene Anleitung für eine konkrete Aufgabe. Vor dem Bau aktuelle offizielle Doku zu Skills/Projekten prüfen. | „Hör auf, jeden Tag denselben Prompt zu tippen.“ | Tipp-Reel | genutzt R028 |
| T19 | **Hype-Check für KI-Behauptungen:** Man fügt einen viralen Post/Videotext über KI ein → Prompt zerlegt ihn in einzelne Behauptungen, sortiert jede in „prüfbar / Meinung / Werbung“, nennt, welche Quelle sie belegen müsste (offizielle Ankündigung, Doku, Studie), gibt ein vorläufiges Urteil (belegt / unklar / unwahrscheinlich) und 3 Fragen, die man stellen sollte, bevor man etwas kauft oder installiert. Ehrlich: Claude ohne Websuche kann Neuigkeiten nicht bestätigen – der Prompt sagt das ausdrücklich. | „Bevor du den nächsten KI-Hype glaubst: Lass ihn durch diesen Prompt laufen.“ | Sonntags-Experiment (`mini-doku`) | genutzt R029 |
| T20 | **Rohaufnahme → Schnittliste:** Man fügt das Transkript einer Handy-Aufnahme (mit Zeitstempeln) ein → Prompt markiert, was raus kann (Versprecher, Wiederholungen, lange Pausen), schlägt den stärksten Einstieg vor, baut eine Schnittliste „von–bis behalten“ in der richtigen Reihenfolge plus Text-Einblendungen und Titelvorschläge. Ehrlich: Claude schneidet im Chat nicht selbst, es liefert den Plan für jede Schnitt-App. Abgrenzung zu R019 (Skript aus einer Notiz, also vor dem Dreh): hier nach dem Dreh. | „Alle schneiden gerade mit Claude – so geht's ohne eine Zeile Code.“ | Tipp-Reel | genutzt R027 |
| T21 | **Jahresrückblick + Ziele 2027:** Prompt interviewt dich mit 10 Fragen zu 2026 (Highlights, was nicht lief, was Energie gekostet hat) → schreibt einen ehrlichen Rückblick, leitet 3 Ziele für 2027 mit Meilensteinen pro Quartal ab, eine „Hör auf damit“-Liste und eine Erinnerung, die man sich für Ende März speichert. Passt zum Anlass-Muster (Dezember). | „Mach diesen Prompt, bevor du dir Vorsätze ausdenkst.“ | Karussell | offen |
| T22 | **Laptop/Handy-Speicher voll:** Man fügt die Speicheraufteilung aus den Einstellungen (Kategorien + Größen) und die größten Apps/Ordner ein → Prompt erstellt eine Aufräumliste nach „bringt am meisten / ist am sichersten“, mit Hinweis, wo man es im System findet, was man vorher sichern sollte und was man auf keinen Fall löschen darf. Abgrenzung zu R018 (Ordnerstruktur/Namensschema): hier Speicherplatz frei bekommen. | „Speicher voll? Dieser Prompt findet die Platzfresser.“ | Tipp-Reel | genutzt R026 |
| T23 | **Weihnachtspost/Jahresmail an Kunden oder Team:** Stichpunkte zum Jahr + Ton (locker/förmlich) + Empfängergruppe → Prompt schreibt 3 Varianten (kurz, persönlich, mit Rückblick), passende Betreffzeilen, eine Version für LinkedIn und eine Checkliste gegen Floskeln. Abgrenzung zu R015 (eigener Stil allgemein): fester Anlass mit Termin. | „Nie wieder ‚Frohe Weihnachten und einen guten Rutsch‘ als ganze Mail.“ | Tipp-Reel | genutzt R025 |
