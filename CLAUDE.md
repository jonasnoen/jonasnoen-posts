# Jonas Noen · Reels & Karussells (Cloud-Workflow)

Dieses Repo ist das Gedächtnis und der öffentliche Ablageort für alle automatisch erstellten
Posts von **@jonas.noen** (Instagram) und **Jonas NOEN** (TikTok). Jede neue Claude-Sitzung,
auch eine geplante Aufgabe, liest zuerst diese Datei und `register.json`.

**Alles ist öffentlich.** Keine Zugangsdaten, Tokens, Passwörter, Entwürfe oder privaten Daten
hier ablegen. Nur fertige, freigegebene Medien, die Post-Liste und Quellcode der Animationen.

## Neue Stile (seit 30.12.2026, vom Nutzer: „Verschiedenes testen und hochwertiger“, „wieder jeden Tag posten“)

**Creme (reel5), Memoji (reel2) und Karussells sind abgelöst.** Der Nutzer findet sie zu schwach. Jeden Tag ein Reel in einem
der neuen Stile, `format: "neu"` + Feld `style`. Dieser Abschnitt geht allen älteren Abschnitten vor (Format-Test, 15–20-Sekunden-Regel,
Fließtext-Label, Lipsync); Themen-, Guide-, Fakten-, Caption- und Metricool-Regeln unten gelten weiter.

| Stil | Vorlage | Machart |
|---|---|---|
| `fliessband` | `engine/neu/fliessband` | Dunkel, EINE durchgehende Kamerafahrt, ein Gegenstand fährt durch 3–5 Stationen und füllt sich |
| `tutorial` | `engine/neu/tutorial` | Hell, fester Kopfbereich mit Memoji als Sprecher, Schritte 1–4, Karten stapeln sich, dazwischen Großschrift |
| `buehne` | `engine/neu/buehne` | Dunkel, ein großer Gegenstand im Strahlenkranz, Memoji groß unten rechts, Kernwörter links, Farbe der ganzen Szene kippt einmal |

**Plan:** täglich 18:30 Uhr, reihum fliessband → tutorial → buehne (nächster = der, der am längsten nicht dran war).
**Sonntags ein ganz neuer vierter Stil** in derselben Qualität (Feld `style` = neuer Name, danach als Vorlage in `engine/neu/<name>` ablegen).
Auswertung am **14.01.2027**: Aufrufe, Zuschauzeit und Wegwisch-Rate je `style` vergleichen, schwächsten Stil ersetzen.
Ist für heute schon ein Post geplant (Metricool): nichts Neues posten, aber `python3 engine/site/build.py` ausführen und `docs/` pushen –
die Guide-Seite setzt den Guide des Tages erst an seinem Sendetag nach oben.

**Qualitätsmaßstab (Pflicht, sonst nicht posten):**
1. **Neue Szene pro Thema.** Von der Vorlage bleiben Rahmen, Untertitel, Kamera und CTA. Alle Bilder dazwischen werden für das Thema neu
   gezeichnet. Nie nur Texte austauschen. Zwei Reels mit demselben Stil dürfen nicht gleich aussehen.
2. **Metapher statt Textkarte:** Jeder Punkt wird ein Gegenstand (Radar, Schredder, Farbeimer). Pro Reel **ein neues 3D-Objektblatt**
   (4 Objekte, 2×2, `gemini-3-pro-image`, ca. 20 Cent, reines Schwarz als Grund bei dunklen, reines Weiß bei hellen Stilen, kein Text, keine Logos),
   freistellen und nach `engine/neu/img/`. Vorhandene Objekte dürfen mitbenutzt werden.
3. **Roter Faden:** ein Gegenstand läuft von Bild 1 bis zum Ende mit und verändert sich.
4. **Tempo:** mindestens jede Sekunde etwas Neues, genau auf dem Wort, das es erklärt (`S(i)` = Start von Wort i).
5. **Bild 1** hat schon Titel, Gegenstand und Bewegung. Keine leeren Karten, kein Einblenden aus dem Nichts.
6. Problem rot, Lösung grün. 25–40 Sekunden, 80–110 Wörter, Schluss gesprochen: „…, folg mir und kommentiere Prompt. Dann schick ich ihn dir.“
7. Prüfen: Kontaktbogen mit 2 Bildern pro Sekunde ansehen (`fps=2,tile`) und jeden Übergang; doppelte Objekte, abgeschnittener Text,
   verdeckte Texte, leere Flächen beheben und neu rendern.
8. Keine fremden Logos, Figuren oder Marken-Oberflächen. Beispiele als „Beispiel“ kennzeichnen. Fremde Reels sind nur Maßstab, nie Vorlage zum Abzeichnen.

**Bauen:** Arbeitsordner neben `lib.js` anlegen (`engine/neu/<arbeit>/` mit `scene.js`, `scene.html`, `words.json`, `voice.mp3`), Schriften einmal
`mkdir engine/neu/nm && cp engine/neu/package.json engine/neu/nm/ && (cd engine/neu/nm && npm i)`. Stimme wie unten (Klon, eleven_v4, 1 Generation, `atempo=1.15`);
Wortzeiten stehen direkt im Ergebnis der Sprach-Generierung (`words`), durch 1,15 teilen. Dann
`NODE_PATH=/opt/npm-tools/node_modules ASSETS=<repo>/assets TS=0.03,1,2 node ../render.cjs stills st` und
`… MUSIC=<repo>/assets/music/<datei> MUSIC_VOL=0.1 node ../render.cjs full reel.mp4` (Lautheit −14 LUFS macht das Skript).
**LinkedIn-Fassung:** derselbe Aufruf mit `NO_CTA=1` (`full reel_linkedin.mp4`): schneidet den PROMPT-Teil ab und zeigt „Guide im ersten Kommentar“;
`G.cta` muss dafür kurz vor dem ersten Wort des Schlusses liegen. `cut_cta.py` wird hier nicht gebraucht.
Fertig ablegen in `reels/R###/` (reel.mp4, reel_linkedin.mp4, `source/`). Kosten ca. 25 Cent pro Reel, mehr als 60 Cent nie.
Klappt ein Stil nicht sauber: lieber einen einfacheren Aufbau im selben Stil, nicht zurück zu creme/memoji.

## Wochenplan

Jeden Tag ein Reel (siehe „Neue Stile“). Karussells nur, wenn der Nutzer ausdrücklich eins will.

**YouTube-Shorts nicht automatisch posten** (vom Nutzer entschieden). Ausnahme: Eintrag `type: "clip"` mit Status `ready`,
den Jonas selbst angelegt hat – dann ersetzt er das nächste Reel (Ablauf siehe „Clips“ unten).

- Veröffentlichungszeit: **18:30 Uhr** (über Metricool planen, autoPublish).
- **LinkedIn (seit 06.11.2026, vom Nutzer gewünscht):** jedes Reel zusätzlich auf LinkedIn (Marke 7001759, Provider `linkedin`,
  gleiche Zeit) als **eigene Fassung ohne PROMPT** – dort gibt es keine Kommentar-Automatik: `NO_CTA=1 … node render.cjs full
  final_nocta.mp4` (+ gleiche Lautheits-Korrektur), dann `python3 engine/tools/cut_cta.py final_nocta.mp4 words.json
  reels/R###/reel_linkedin.mp4` (schneidet den gesprochenen PROMPT-Satz raus, Lippen bleiben synchron). Eigene sachlichere
  Caption (Mehrwert, eine Frage am Ende), endet mit „Den kompletten Guide mit allen Prompts findest du im ersten Kommentar 👇“;
  `firstCommentText` = „Hier ist der komplette Guide mit allen Prompts zum Kopieren: https://jonasnoen.github.io/jonasnoen-posts/“.
  Karussell-Tage: LinkedIn-Post mit den `ig-NN.png` und derselben Logik (kein PROMPT in der Caption). Metricool-ID unter `platforms.linkedin`.
- **Höchstens ein Post pro Tag.** Vorher prüfen, ob heute schon etwas in `register.json` oder
  in Metricool geplant/veröffentlicht ist. Wenn ja: nichts tun.
- **Niemals Duplikate:** Kein Short, dessen `sourceVideoId` schon in `register.json` steht.
  Kein Reel/Karussell mit gleichem Thema UND Blickwinkel wie ein bestehender Eintrag.
- Ein fertiges, noch nicht gepostetes Element mit Status `ready` in `register.json`
  (z. B. K001) wird bevorzugt verwendet, wenn sein Typ an dem Tag dran ist.

## ARCHIV: Format-Test Creme/Memoji (beendet 30.12.2026, nicht mehr verwenden)

Tipp-Reels wechseln der Reihe nach zwischen zwei Formaten – **Creme → Memoji → Creme …**
(nächstes Format = das auf das Format des letzten Tipp-Reels in `register.json` folgt; erstes Reel: Creme):

| Format | Vorlage | Avatar |
|---|---|---|
| `creme` | `engine/reel5/scene.html` | **echter Jonas** aus seinem Raw Cut (`assets/face/raw_teil1.mp4`, stumm, 720×720) mit Veed-Lipsync, kleine runde Bubble unten rechts |
| `memoji` | `engine/reel2/scene.html` | Memoji mit Gesten-Loops |

Split (reel3) und Bubble mit HeyGen-Zwilling (reel4) sind seit 29.10.2026 raus (vom Nutzer: echter Raw Cut ist besser).
Jeder Reel-Eintrag in `register.json` bekommt **`"format": "creme"|"memoji"`**, bei `creme` zusätzlich `faceOffset` (Startsekunde).

**Stil `creme` (reel5, vom Nutzer freigegeben):** durchgehend **einfarbiger** Creme-Grund `#f6efe4` (kein lila Verlauf,
kein Hell/Dunkel-Wechsel), Grafik groß in der Mitte, oben großes Label und **nur das Kernwort** der Phrase (`kw` in `PH`,
kursiv) – kein Wort-für-Wort-Mitschreiben; nur der Hook in Phrase 0 steht als ganzer Satz. Bubble ca. 1/3 Bildbreite
unten rechts. **30 fps** (`FPS=30`, Takt des Raw Cuts). Schluss: Bubble blendet aus, Folgen-Karte, **Memoji `wave` winkt
hinter der Karte hervor** (kein Emoji). Keine Großaufnahme am Schluss (Mund bewegt sich nach dem letzten Wort weiter, vom Nutzer verworfen).
Gesichtsspur pro Reel: `FACE_SRC=raw_teil1.mp4 FPS=30 REEL=R### node render.cjs facebase facebase.mp4` (pro Phrase ein
sauberes Stück, harter Schnitt beim Phrasenwechsel; Start läuft im Kreis durchs Material, Reelnummer × 27 s, Wiederholungen ok;
**Sperrliste** `assets/face/raw_teil1.json` = Stellen mit Hand im Bild, werden nie verwendet; die genutzten Stücke stehen in `facebase.json`), dann Veed-Lipsync mit der
Stimme → `face.mp4`. Rendern mit `FPS=30`. Neues Rohmaterial von Jonas: stumm, Kopf-Ausschnitt 720×720, 30 fps als
`assets/face/raw_<name>.mp4` ablegen (niemals mit Originalton ins öffentliche Repo).

Memoji (reel2) bleibt wie unten beschrieben (25 fps). Nach dem Test: Gewinner wird Standard.

## ARCHIV: Die ersten 3 Sekunden (alte Stile, seit 12.11.2026)

Auswertung bis 11.11.: Jedes Reel blieb bei ca. 110 Aufrufen hängen, **63–77 % wischten in den ersten 3 s weg**,
Ø Zuschauzeit 4–5 s von ~25 s. Nur das Märchen (R003) lief besser. Deshalb ab sofort:
1. **Hook-Intro (fest in beiden Vorlagen):** Solange Phrase 0 (der Hook) läuft, ist das Bild nur Hook-Satz + Sprecher **groß**:
   `creme` = echter Jonas als große Kachel unter dem Hook-Satz, `memoji` = Memoji groß in der Mitte. Ab Phrase 1 harter Schnitt
   in die Grafiken, Bubble/Memoji wieder klein unten rechts. Phrase 0 bekommt deshalb keine Grafik (`p0` wird dort nicht gezeichnet).
   **Immer frisch aus `engine/reel5|reel2/scene.html` kopieren** (nicht aus einem alten Reel-Ordner) und prüfen, dass `hookOn` drin ist.
2. **Hook kurz:** höchstens ca. 10 Wörter, gesprochen in ≤ 2,5 s. Hook-Text liegt im 3:4-Ausschnitt des Profil-Rasters (y 240–1680) –
   nichts Wichtiges darüber platzieren.
3. **Ergebnis zuerst:** Phrase 1 (ab ca. Sekunde 2–3) zeigt sofort das **fertige Ergebnis** des Prompts (die fertige Tabelle, die rot
   markierte Klausel, die fertige Nachricht) – erst danach Problem/Schritte. Keine leere Karte, keine reine Text-Folie.
4. **Kürzer:** 15–20 Sekunden, ca. 45–55 Wörter inkl. CTA. Lieber ein Schritt weniger zeigen – der Rest steht im Guide.
5. Vor dem Posten Kontrollbilder bei 0,1 s, 1,5 s und 3 s ansehen: großes Gesicht/Memoji + Hook gut lesbar? Ab ~2,5 s Ergebnis-Grafik?

## Stil-Ideen für den Sonntag (ergänzt „Neue Stile“)

Jeden **Sonntag** ersetzt ein Stil-Experiment das Tipp-Reel. Ziel: testen, ob ein ganz anderer Look/Erzählform besser
läuft (Anlass: R003, Ukiyo-e-Märchen). Die Creme/Memoji-Rotation zählt an Sonntagen nicht weiter.
- **Inhalt bleibt ein Claude-Tipp** (Thema/Quelle/Duplikat-Regeln wie beim Reel) mit `vorlage` und dem PROMPT-CTA
  gesprochen + eingeblendet. Nur die Verpackung wechselt.
- **Stil:** jedes Mal ein anderer, noch nicht genutzter aus der Liste (Feld `format: "experiment"`, Feld `style`):
  `maerchen-holzschnitt` (Erzähler „Es war einmal …“, Ukiyo-e-Look wie R003), `papier-collage`, `kreidetafel`,
  `comic-sprechblasen`, `one-take` (eine durchgehende Kamerafahrt, keine Schnitte), `mini-doku` (Erzählerstimme,
  Zeitleiste, Archiv-Look). Neue Stile dürfen ergänzt werden.
- **Gebaut per Code** (eigene `scene.html` im Reel-Ordner auf Basis von `engine/reel5/render.cjs`, Playwright + ffmpeg,
  Sounds aus `assets/sfx`), keine KI-Videogeneratoren, keine KI-Bilder von echten Personen, keine fremden Logos/Figuren.
  Stimme: bei Erzähl-Stilen eine passende ElevenLabs-Stimme aus `creative_list_voices` (z. B. „Clay“
  `ed7QNPkbQjEAYxYSuzmM`), sonst Jonas' Klon. Lipsync/Gesicht nicht nötig. 25–40 Sekunden. Kosten wie ein Reel
  (ca. 10–50 Cent). Musik passend zum Stil (Sondertracks in `assets/music/special/`, `MUSIC=special/<datei>`).
- Klappt das Experiment nicht sauber: normales Tipp-Reel im nächsten Rotationsformat posten.

## Themen-Radar (wöchentlicher vidIQ-Check, seit 06.11.2026)

Jeden **Montag** sucht eine eigene geplante Aufgabe mit `vidiq_instagram_tiktok_outlier_search` nach Instagram-/TikTok-
Ausreißern (letzte 14 Tage) zu Claude, KI-Prompts und KI-Workflows im deutschsprachigen Raum und schreibt daraus
`themen/de.md` neu: 6–10 Themenideen, jeweils mit konkretem Guide-Prompt-Kern, Hook-Muster und Format-Muster
(in eigenen Worten). **Die tägliche Aufgabe nimmt zuerst ein offenes Thema aus `themen/de.md`** (passend zum Typ des
Tages, Regeln von unten gelten weiter: Prompt-Pflicht, Guide, keine Duplikate, „Hype ja, Lügen nein“) und markiert es als
`genutzt R###`. Ist nichts Passendes offen: eigenes Thema wie bisher. **Öffentliches Repo:** keine vidIQ-Rohdaten
(Aufrufzahlen, fremde Handles, Titel, Links) ablegen – nur eigene Ideen und Muster. Obergrenze 40 vidIQ-Credits pro Lauf.

## Ablauf eines Karussells

1. Thema wie beim Reel prüfen (keine Duplikate, Fakten mit offizieller Quelle, keine
   erfundenen Zahlen). **8 Slides** (7–10 erlaubt), Serie **„Claude-Prompts Teil N“** (Feld `series`):
   1. **Cover:** Behauptung als Hook, höchstens 10 Wörter, Zahl wenn passend (wie Reel-Hooks,
      z. B. „Hör auf, Claude raten zu lassen.“), Memoji-Pose, Neugier-Element (leere Slots „?“), „Wischen →“.
   2. **Problem (hell):** bestätigt das Cover-Versprechen und öffnet eine Lücke („Claude fehlen 4 Infos. Hier sind sie →“).
   3. **3–4 Schritte (dunkel):** ein Gedanke pro Slide, Badge-Nummer, Beispielkarte aus einem durchgehenden
      konkreten Beispiel, Fortschritts-Karte „DEIN PROMPT“, die sich mit Haken füllt.
   4. **Speicher-Slide (hell):** etwas, das allein nützlich ist (Vorlage zum Ausfüllen, Checkliste).
   5. **Schluss:** Rückbezug aufs Cover, ehrlicher Praxischeck, eine Frage an die Zuschauer, Memoji winkt, @jonas.noen.
   Pro Slide höchstens ca. 40 Wörter. Kern-Inhalt oben/mittig, nichts Wichtiges ganz unten rechts.
   Caption = „zweiter Post“: Hook wiederholen, Inhalt in neuen Worten, Aufforderung zum Speichern, Frage.
2. Vorlage: `carousels/K001/source/slides.html` (v2, gleicher Look wie die Reels: Manrope 800, kursive
   Akzentwörter in Instrument Serif, hell/dunkel im Wechsel, Label oben links `// …`, Zähler `N/8` oben rechts,
   Memoji-Posen aus `assets/avatar/*.png`). Jede Slide: `<section class="slide [light]" id="sN"><div class="in">…`.
3. Rendern: `NODE_PATH=/opt/npm-tools/node_modules node engine/carousel/shot.cjs slides.html <outdir>`
   (Schriften per `npm i` aus `engine/package.json` als `node_modules` neben `slides.html`, nicht committen).
   Ergibt `ig-01..NN.png` (1080×1350) und `tt-01..NN.jpg` (1080×1920, Inhalt nach unten versetzt). **TikTok-Fotos nur als JPG/WebP** – PNG lehnt TikTok ab.
   Alle Bilder ansehen: nichts abgeschnitten, nichts überlappt, Figur verdeckt keinen Text.
4. Ins Repo unter `carousels/K###/`, Eintrag in `register.json` mit `type: "carousel"`.
5. Metricool: ZWEI Posts (Formate unterscheiden sich):
   - Instagram: `media` = alle `ig-NN.png` Raw-URLs (mit Commit-SHA), `instagramData.type: "POST"`.
   - TikTok: `media` = alle `tt-NN.jpg` (kein PNG!), `tiktokData.title` Pflicht, `privacyOption: "PUBLIC_TO_EVERYONE"`.

## Ablauf eines Reels

1. **Abgleich zuerst.** `register.json` lesen. In Metricool (`getScheduledPosts`, Marke
   `blogId 7001759`) prüfen, was geplant oder veröffentlicht ist. Einträge mit Status `sending`
   oder `unknown` zuerst klären, nie blind erneut senden.
2. **Thema.** Ein praktischer Claude-/KI-Tipp auf Deutsch, den man sofort nachmachen kann.
   **Prompt-Pflicht (vom Nutzer, 05.11.2026):** Jedes Reel/Karussell dreht sich um einen konkreten, fertigen Prompt
   für eine bestimmte Aufgabe, den man wirklich haben will (siehe „Vorlagen-Sammlung“ unten). Allgemeine Tipps,
   die man sich nach dem Video einfach merkt („Frage ans Ende“, „gib eine Rolle“), reichen NICHT – dann ist der
   PROMPT-CTA zu schwach. Das Video zeigt, was der Prompt macht, und nur einen Ausschnitt davon; der komplette Prompt kommt per DM.
   Keine Duplikate: Thema UND Blickwinkel mit allen Einträgen in `register.json` vergleichen.
   Keine erfundenen Zahlen, Tests, Zeitersparnisse oder Ergebnisse. Aktuelle Produktaussagen
   mit einer frischen offiziellen Quelle prüfen.
3. **Skript.** 15–20 Sekunden, ca. 45–55 Wörter (seit 12.11.2026, siehe „Die ersten 3 Sekunden“). Ende (beide Sätze, gesprochen, in der letzten Phrase `PH`):
   „Kommentiere PROMPT und ich schick dir den Guide. Folg mir für mehr Claude-Tipps.“ (seit 05.11.2026 „den Guide“ statt „die Vorlage“; Keyword bleibt
   immer **PROMPT** – so ist der Metricool-Flow eingestellt, keine anderen Keywords) – der Call-to-Action gehört
   **ins Video**, nicht nur in die Caption (vom Nutzer gewünscht, 03.11.2026). Die Vorlagen (reel2/reel5) blenden beim
   gesprochenen Wort „PROMPT“ automatisch die Pille „Kommentiere PROMPT → Guide per DM“ ein (abschalten nur mit
   `window.NO_PROMPT_CTA=true`, z. B. wenn ein Reel keine `vorlage` hat).
   **Hook (aus viralen Reels abgeleitet):** eine Behauptung statt einer Frage, die Neugier weckt,
   z. B. „3 Claude-Befehle, die kaum jemand kennt“, „Das kann Claude – und fast niemand nutzt es“,
   „Hör auf, Claude so zu benutzen“. Zahl im Hook, wenn es passt. Serie: Titel/Label
   **„Claude-Codes Teil N“** (N fortlaufend aus `register.json`, Feld `series`). Lieber 2–3 kurze,
   sofort nachmachbare Tipps pro Reel als einer. Hooks dürfen hypen und zuspitzen (siehe „Hype ja, Lügen nein“ unten), aber
   nichts versprechen, was Reel und Guide nicht halten.
4. **Stimme.** ElevenLabs, Jonas' eigener Klon **„Jonas Noen“, voice_id `74F3tCXf85gKkgYnJulQ`**,
   Modell `eleven_v4`, genau 1 Generation (ca. 7 US-Cent). Danach mit ffmpeg
   `atempo=1.15` beschleunigen (Jonas spricht sonst zu langsam). Pausen zwischen Sätzen
   kürzen, ohne die Stimme weiter zu beschleunigen.
5. **Wort-Zeitstempel.** ElevenLabs `creative_transcribe_audio` (scribe) auf die
   ORIGINAL-Audiodatei, dann alle Zeiten durch 1,15 teilen → `words.json`.
6. **Animation – Stil „reel2“ (aktueller Standard, Vorbild adilet.fndr).**
   Vorlage: `engine/reel2/scene.html` (Beispiel-Thema „Zeig Claude deinen Stil“). Für jedes neue
   Thema `PH` (Phrasen), die Szenen `p0…pN`, `AVP` (Posen) und `EXTRA_CUES` (Sounds) neu
   schreiben; Hintergrund, Überschrift, Avatar, Übergänge und Mischung beibehalten.
   - **Aufbau (wie adilet.fndr):** Oben links Label (`// SCHRITT 1 · KOPIEREN`), oben rechts Zähler
     (`SCHRITT 1/3`, aus `PROGRESS`), große Überschrift (Manrope 800) Wort für Wort synchron zur
     Stimme; 1–3 Akzentwörter pro Phrase in **kursiver Serifenschrift** (Instrument Serif) farbig
     (dunkel: Gelb/Lavendel, hell: Rot/Violett). Mitte (y≈450–1180): eine klare Code-Grafik pro
     Phrase (Badges 1/2/3, Stempel, Karten, Mini-Chat) – **keine KI-Illustrationen**.
     Unten links die **Fortschritts-Karte** (`PROGRESS`: Titel + 3–4 Schritte, füllt sich mit Haken).
     Unten rechts der Avatar. Kapitel wechseln zwischen **hell und dunkel** (`light:true` in `PH`,
     typisch: Problem/Trick hell, Schritte dunkel, Merksatz/Outro hell).
   - **Hook:** In Phrase 0 steht die komplette Überschrift ab Frame 0 und knallt mit `impact` rein.
   - **Schnelle Schnitte:** neue Phrase alle 1–3 Sekunden, leichter Push-in, Wechsel nur per
     kurzem Abblenden ins Dunkle (`rgba(23,20,31,…)`). KEINE weißen Blitze.
   - **Avatar = lippensynchrones Video aus Gesten-Loops (Standard):**
     `AVP` legt pro Phrase einen Loop fest: `loop:think` (Problem/Frage), `loop:explain` (offene
     Hände, Erklärung), `loop:talk` (Zeigefinger, Schritte), `loop:neutral` (ruhig, Merksatz),
     `loop:happy` (lacht, winkt – **immer fürs Outro**, nicht ernst enden).
     Ablauf pro Reel (ca. 13 Cent):
     1. `node render.cjs track base.mp4` → Avatar-Spur (Greenscreen) aus den Loops, harter Schnitt pro Phrase.
     2. `base.mp4` und `voice.mp3` nach `reels/R###/source/` committen + pushen, beide per
        `creative_attach_reference_file` (Raw-URL mit Commit-SHA) auf einen ElevenLabs-Flow legen.
     3. `creative_generate_in_flow` mit `node_type: video-generation`, `model_id: veed-lipsync`,
        `connect_from: [Video-Node, Audio-Node]` (vorher `estimate_only`, ca. 0,65 Cent/Sekunde).
     4. Ergebnis als `lipsync.mp4` in den Arbeitsordner → `render.cjs` nutzt es automatisch für das
        ganze Reel (Greenscreen wird freigestellt).
     Klappt Lipsync nicht: ohne `lipsync.mp4` rendern (Loops ohne Lippensynchronität) und in der
     Push-Nachricht erwähnen. Standbild-Posen (`surprised`, `thumbs`, `wave`, `think`, `point`) nur
     als Notlösung; deren Mund folgt dezent der Lautstärke. **Nie** die Figur skalieren/pulsieren
     lassen (wirkt wie Zittern). Posenwechsel als harter Schnitt beim Phrasenwechsel – **kein Überblenden**
     (sieht verwaschen aus, vom Nutzer abgelehnt) und kein Pop.
   - Farben: lila Grundton (`#1f1a2c → #110e17`, violetter Schein, Lampe, Staub), helle Karten
     `#f6efe4` / Chat `#f7f3fb` mit dunkler Schrift, Akzente Violett `#8b6cf0`/`#b9a6ff`, sparsam
     Gelb `#ffc65c`, Grün `#3ccf8e`, Rot `#ef5a4c`. **Nicht nur Lila.**
   - Kein Roboterkopf, keine erfundenen echten Produkt-Screenshots, keine fremden Logos.
   - 1080×1920, **25 fps** (Takt der Avatar-Videos; 30 fps ließ den Avatar ruckeln). Kerninhalte nicht ganz rechts oben (Plattform-UI), Text nicht hinter Avatar.
   - Alter Stil (Cartoon-`guy()` + große Untertitel) liegt in `reels/R001/source/` – nur noch Archiv.
   - **Alternative Stil „reel4“ (Bubble):** Vorlage `engine/reel4/scene.html` – Layout wie reel2, Jonas als
     große runde Facecam unten rechts. Gesichtsspur pro Reel: `node render.cjs facebase facebase.mp4`
     (nur echter HeyGen-Zwilling `assets/face/twin.mp4`; **kein KI-Lächeln** – wirkt unnatürlich, vom Nutzer
     abgelehnt), dann Veed-Lipsync → `face.mp4`. Schluss: Bubble blendet aus, große Folgen-Karte mit 👋 und
     @jonas.noen. Bubble: Ausschnitt fest (Zoom 1,0, Augen bei ~28 % der Kreishöhe – Option C, vom Nutzer gewählt).
   - **Alternative Stil „reel3“ (Split, echter Jonas) – nur nutzen, wenn Jonas ihn als Standard freigibt:**
     Vorlage `engine/reel3/scene.html`. `SEG` pro Phrase: `split` (oben Code-Grafik, unten Jonas,
     Einzelwort-Untertitel auf der Trennlinie), `full` (Grafik + großes kursives Wort). **Keine
     Nahaufnahmen** (kein Punch-in, kein Vollbild-Gesicht) – sonst merkt man, dass es KI ist. Gesicht = Vorschau-Video seines HeyGen-Zwillings (`assets/face/twin.mp4`), pro
     Reel mit Veed-Lipsync an die Stimme angepasst und als `face.mp4` in den Arbeitsordner gelegt.
7. **Sound.** Effekte und Musik liegen fertig in `assets/sfx/` und `assets/music/` und werden
   **immer wiederverwendet**. Nur wenn ein benötigter Sound fehlt: einmal mit ElevenLabs
   erzeugen (`eleven_text_to_sound_v2`, ca. 0,3 Cent; Musik `eleven_music_v2_5`, ca. 15 Cent,
   nur instrumental), kurz schneiden, normalisieren, in `assets/` ablegen, in `assets/README.md`
   eintragen und committen. `render.cjs` legt `whoosh` auf jeden Phrasenwechsel und `impact` auf
   Sekunde 0; weitere Effekte über `EXTRA_CUES` in der Szene. Musik läuft bei ca. 10 % Lautstärke
   unter der Stimme, Track wechselt automatisch nach Reel-Nummer.
8. **Rendern.** Arbeitsordner mit `scene.html`, `words.json`, `voice.mp3` (beschleunigt) und
   `engine/reel2/render.cjs`; Schriften per `npm i` mit `engine/package.json` (oder `node_modules`
   verlinken). Dann
   `NODE_PATH=/opt/npm-tools/node_modules ASSETS=<repo>/assets node render.cjs stills stills`
   (Kontrollbilder, Zeiten über `TS=0.1,1.5,...`) und
   `REEL=R### NODE_PATH=/opt/npm-tools/node_modules ASSETS=<repo>/assets node render.cjs full final.mp4`
   – das mischt Stimme, Musik und Effekte und normalisiert die Lautheit (-14 LUFS) in einem Schritt.
   **Prüfen:** Kontrollbilder ansehen: Text abgeschnitten? Überlappungen? Avatar verdeckt Text?
   Wörter synchron? Mund offen in Sprechpassagen? Weiße Blitze? Erst dann weiter.
9. **Ablegen.** `reels/R###/reel.mp4` + `reels/R###/source/` committen und pushen. Den
   Eintrag in `register.json` VOR dem Posten mit Status `sending` anlegen.
10. **Posten über Metricool** (`createScheduledPost`, `blogId 7001759`), Medien-URL:
    `https://raw.githubusercontent.com/jonasnoen/jonasnoen-posts/<commit-sha>/reels/R###/reel.mp4`
    (immer mit Commit-SHA, nicht `main`). Provider `instagram` und `tiktok`, `autoPublish: true`.
    - `instagramData`: `type: "REEL"`, `showReelOnFeed: true`, `isAiGenerated: true`
    - `tiktokData`: `title` ist PFLICHT (kurzer Titel), `privacyOption: "PUBLIC_TO_EVERYONE"`, `isAigc: true`
    - Datum mindestens ein paar Minuten in der Zukunft, Zeitzone Europe/Berlin.
11. **Nachtragen.** Metricool-Post-ID und Status in `register.json` speichern und pushen.
    Unklare Antwort beim Posten → Status `unknown`, NICHT erneut senden, Jonas per
    Push-Nachricht bitten, in Metricool nachzusehen. Mit dem nächsten Thema normal weitermachen.

## Clips aus Jonas' YouTube-Videos

**NUR der Kanal „JONAS NØEN“, @jonasnoen, Channel-ID `UC2fWOn9AWZjHZyHaxoXS3wQ`.**
Das vidIQ-Konto hat auch den Kanal „Cryptocat-Guru“ (`UC09Itc3_iZi9BCNp-oZ21Kg`).
Davon NIEMALS Videos, Clips, Titel oder Inhalte verwenden. Vor jedem Clip die Channel-ID
des Quellvideos prüfen; passt sie nicht exakt, abbrechen.

**Nur auf ausdrücklichen Wunsch von Jonas** (Eintrag `type: "clip"`, Status `ready`), nicht
automatisch. Ablauf:
1. `vidiq_user_videos` mit `channelId: "UC2fWOn9AWZjHZyHaxoXS3wQ"`, `videoType: ["short"]`,
   `privacyStatus: ["public"]`. Nur Videos aus genau dieser Liste sind erlaubt.
2. Einen Short wählen, der noch nicht in `register.json` steht (Feld `sourceVideoId`)
   **und dessen `publishedAt` höchstens 14 Tage zurückliegt** (Vorgabe des Nutzers).
   Gibt es keinen solchen Short, an diesem Tag ein animiertes Tipp-Reel posten.
   Unter den passenden bevorzugt den mit den meisten YouTube-Aufrufen. Schon vorher auf Instagram gepostet:
   Reel vom 28.09.2026 „Strategie für den Sales-Erfolg mit KI!“ (vermutlich der Sales-Short
   `Xdgfbc4q7rQ`) – nicht doppelt posten.
3. `vidiq_video_upload` mit dem Shorts-Link (kostenlos), per `vidiq_job_poll` warten,
   die zurückgegebene `videoUrl` herunterladen.
4. Ins Repo legen (`clips/C###/clip.mp4`), Eintrag mit `type: "clip"`, `sourceVideoId`,
   `channelId`, Titel. Dann über Metricool wie ein Reel posten (eigene Caption auf Deutsch,
   TikTok-Titel nicht vergessen). `isAiGenerated` nur setzen, wenn der Short KI-Inhalte zeigt.

Alternative, falls keine passenden Shorts mehr übrig sind: `vidiq_generate_clips` mit dem
YouTube-Link eines Long-Form-Videos desselben Kanals (9 vidIQ-Credits pro Minute).

## Vorlagen-Sammlung + Kommentar-Automatik (seit 31.10.2026)

Öffentliche Seite **https://jonasnoen.github.io/jonasnoen-posts/** (GitHub Pages aus `docs/`). In Metricool läuft ein
Flow (vom Nutzer angelegt): Kommentar mit **PROMPT** unter einem beliebigen Post → DM → Button → Link zu dieser Seite.
**Jeder neue Reel/Karussell-Eintrag bekommt in `register.json` das Feld `vorlage`:** `{"titel": …, "text": <der Prompt
wörtlich zum Kopieren, Lücken als ___>, "hinweis": <1 Satz, wie man ihn nutzt>}`. Danach `python3 engine/site/build.py`
ausführen und `docs/` mitcommitten (neueste Vorlage steht automatisch oben). Caption endet mit
„Kommentiere PROMPT und ich schick dir den Guide.“ (nur wenn `vorlage` gesetzt ist; Keyword immer PROMPT).

**Guide statt Einzel-Vorlage (vom Nutzer, 05.11.2026, Vorbild claudebyseb: Keyword → kompletter Guide):** Jeder neue
Eintrag bekommt zusätzlich das Feld `guide` – das, was man per DM bekommt, muss deutlich mehr sein als im Video:
`{"titel": "Guide: …", "ziel": 1 Satz, "schritte": [{"titel","text"}] (3–5), "prompts": [{"titel","text","wann"}] (2–4
fertige Prompts, die aufeinander aufbauen), "beispiel": 1 durchgehendes Beispiel, "check": [2–4 Punkte]}`.
`vorlage.text` = der Haupt-Prompt (Prompt 1). `build.py` zeigt Guides als ausführliche Karte mit Kopier-Knöpfen pro Prompt.
**Hype ja, Lügen nein (vom Nutzer, 05.11.2026: „muss man ja bisschen verkaufen“).** Hooks, Ton und Guide-Ankündigung dürfen
richtig verkaufen: laut, zugespitzt, mit Neugier-Lücke, Dringlichkeit und starken Wörtern – z. B. „Dieser Prompt liest
jeden Vertrag für dich“, „Die meisten nutzen Claude komplett falsch“, „Ich hab dir den kompletten Ablauf gebaut – 3 Prompts,
einfach kopieren“, „Speicher das, bevor du's vergisst“, „Das ist der Prompt, den ich jedem schicke“, „Kein Mensch erklärt
dir das“. Superlative, Meinung und Begeisterung sind erlaubt. **Nicht erlaubt bleibt nur, was faktisch falsch ist oder
sich nicht belegen lässt:** erfundene Zahlen/Statistiken („spart 10 Stunden“, „90 % machen es falsch“), erfundene
Personen/Firmen/Zitate („Hedgefonds zahlen Millionen dafür“), falsche Fähigkeiten („verbessert sich selbst“, „verdient
Geld von allein“), Ergebnisse/Tests, die nicht gemacht wurden, und Versprechen, die der Guide nicht einlöst. Faustregel:
Gefühl und Zuspitzung frei – jede Tatsachenbehauptung muss stimmen.

**Die Vorlage muss den Kommentar wert sein (vom Nutzer, 05.11.2026).** Thema immer von der Vorlage aus planen, nicht umgekehrt:
- Ein **kompletter, sofort nutzbarer Prompt für eine konkrete Aufgabe** (z. B. Vertrag/Mietvertrag prüfen, Bewerbung gegen
  Stellenanzeige abgleichen, Meeting-Notizen → Aufgabenliste, Wochenplan/Essensplan, E-Mail-Antwort im eigenen Ton,
  Angebot/Rechnung prüfen, Lernplan, Social-Post aus Notizen). Ca. 80–250 Wörter, klare Schritte, Ausgabeformat, Lücken `___`.
- **Test vor dem Bauen:** Könnte man den Prompt nach einmal Anschauen aus dem Kopf abtippen? Wenn ja → zu dünn, Thema wechseln
  oder Prompt ausbauen. Ein Einzeiler („Schreib kurz, weil …“) ist keine Vorlage.
- Im Video: Problem → was der Prompt macht/liefert (Ergebnis zeigen) → Prompt-Karte nur angeschnitten oder ausgeblendet
  → CTA. Ehrlich bleiben: das Video muss trotzdem verständlich sein, keine Versprechen, die der Prompt nicht hält.
- `vorlage.text` = genau dieser komplette Prompt; Caption verrät den Kern, aber nicht den ganzen Prompt.

## Caption

Deutsch, 3–5 kurze Absätze: Problem → der konkrete Tipp (wörtlich zum Abschreiben) → was dann
passiert → Aufforderung zum Speichern. 4–6 Hashtags, immer `#JonasNoen`. Darf verkaufen und hypen (siehe
„Hype ja, Lügen nein“), aber keine falschen Tatsachen und keine Reichweitenversprechen.

## Kosten pro Reel

ElevenLabs-Stimme ca. 7 US-Cent, Transkription ca. 1–3 Cent, Lipsync (Veed) ca. 13 Cent → zusammen
ca. 23 Cent. Avatar-Posen, Gesten-Loops, Sounds, Musik: 0 (liegen in `assets/`, einmalig ca. 5 US-Dollar).
Rendern, GitHub, Metricool: 0.

## Weitere Referenzen

- Jonas' Design Guidelines (lokal auf seinem Mac, nicht hier): Manrope, Video-Hintergrund
  `#030616`, Purple `#AD72FF`. Für Reels gilt aber der freigegebene Look oben (Vorlage R001),
  weil der Nutzer ihn ausdrücklich bevorzugt.
- Altes Karussell-System lag lokal unter `z_JN_tiktok:insta` (Buffer + WordPress) und ist
  nicht mehr aktiv. Karussells laufen jetzt über den Ablauf oben.
