---
# Read by the hooks, the review, the evals. Schema: @lernapps/tooling/guidance/plan-front-matter.v1.schema.json
# Written by `lernapps plan` and the hooks: never change a key or a value by hand.
archetype: explainer
phase: commit
prePushFailures: 0
failedChecks: { checks-pass: 5 }
---

# Plan: deutsch-medien-entdecken, first version

<!--
For you, the assistant. The process is in AGENTS.md; this plan holds the method.
- You write only below Goal, Key decisions, Notes, Answers, Entry draft, Content method and Retrospective, in the
  creator's language. Delete the comment of a section once the section is filled.
- Work on the branch `work`, locally: push nothing before Commit.
-->

*Started 2026-12-24. Explore, Plan, Code, Commit.*

## Goal

<!-- 1–2 sentences: what learners do, what they learn. -->

Kinder recherchieren zu einer Suchfrage, prüfen Quellen mit vier Fragen (Wer? Wann? Wozu? Belege?), denken über ihre Mediennutzung nach und erklären, wozu Bild, Text und Ton in Comic und Hörspiel da sind.


## Key decisions

<!-- One line each: decision and reason. Archetype first. Your own choice without the creator: mark "(guess)". -->

- Archetyp `explainer`, Format 2: Erklärseiten mit Übungen; für Suche, Quellen-Check und Zuordnen eigene Komponenten.
- Strang-App `deutsch/texte-medien` (Issue #1488).
- Gerüst und Kapitelschnitt aus Issue #1488, fünf Kapitel, ein Baustein je Kapitel.
- Gestaltung: die der Runtime.


## Notes

Fable-Prüfer und zweite Runde (Kind, Deutsch) behoben: Urteilsregel (drei Mängel: nicht verlässlich), Sortierrunde zu den
Mitteln, Mias Beispieltag, Speicherhinweis bei der offenen Aufgabe, Register je Buch und alphabetisch, Einstiegsfragen
ohne vorweggenommene Lösung, deutlichere Zeichnungen, offene Fälle der Checkliste. Offen: wenig Varianz in den
Quellen-Bausteinen; Suchwörter stehen wörtlich in der Frage; Impressum-Stelle bei genannter Person zählt nicht (dort
steht kein Beruf); einzelne leichte Ablenker; Wahr/Falsch-Rückmeldung und KI-Tutor-Kasten kommen aus der Vorlage.

Prüfung der ganzen App (Kind- und Deutsch-Unteragent), behoben: Urteil zählt „Fachleute sagen“ nicht als Beleg;
Checkliste wertet „Wer?“ nicht, wenn der Treffer nicht passt; zwei Adressen beim Vergleichen; Profil statt Autorzeile in
Hinweisen; Stimmungen mit zwei richtigen Fächern; Comic-Lücken gezeichnet, Gedankenblase als Wolke; doppelte Namen;
Figuren eingeführt; Hörspiel ohne Ton erklärt; leichte Aufgaben ersetzt. Offen: Ordnen-Aufgaben bleiben Sätze; die
Rückmeldung der Runtime bei Wahr/Falsch und Zuordnen nennt keinen Grund (Fund an der Vorlage); Überblicksgeschichte
„Rekorde“ trägt nicht in jede Frage.

<!-- Strand or subject, competencies by chapter (ids), didactic approach, scope, sources and licences, open questions. -->

Aufgabe: lernapps/apps#1488 (gelesen im Spiegel `docs/konzepte/epic/` von lernapps/app-templates, Branch `konzepte/deutsch`; lernapps/apps ist in dieser Session gesperrt). Regeln des Epics mit Nachträgen 1–5.

### Bausteine (Karte, Strang `deutsch/texte-medien`, Richtstufe 5-6; Seiten gelesen am 2026-12-24)

| Kapitel | Baustein | Ich kann … | baut auf |
|---|---|---|---|
| 1 | `recherchieren` | mit Suchmaschinen und in der Bibliothek gezielt Informationen zu einem Thema finden | – |
| 2 | `quellen-pruefen` | prüfen, ob eine Internetseite verlässlich ist (Impressum, Autorin oder Autor, Belege) | `recherchieren` |
| 3 | `eigene-mediennutzung` | beschreiben, wie lange und wozu ich Medien nutze, und darüber nachdenken, was mir guttut | – |
| 4 | `comic-und-graphic-novel` | beschreiben, wie Bild und Text zusammen erzählen | `handlung-erschliessen` (E14, als recap) |
| 5 | `hoerspiel` | beschreiben, wie Stimmen, Geräusche und Musik eine Stimmung erzeugen | – |

### Didaktik

Ein Modell: der Quellen-Check (K-11) als wachsende Checkliste (K-02). „Wozu?“ trägt weiter zur eigenen Nutzung und zu den Mitteln in Comic und Hörspiel. Anker: Die Klasse baut eine Ausstellung „Rekorde der Tierwelt“; alles ist simuliert und erfunden.

### Übung und Fehlvorstellung je Baustein

- `recherchieren`: Suchwörter und Treffer selbst wählen und sehen, was sie finden. Fehlvorstellung: ganzer Satz sucht besser; der erste Treffer ist der richtige.
- `quellen-pruefen`: Stelle in der Quelle zeigen, dann urteilen. Fehlvorstellung: gut aussehend heißt verlässlich; „Fachleute sagen“ ist ein Beleg; alt ist immer schlecht.
- `eigene-mediennutzung`: Tätigkeiten dem Zweck zuordnen, eigene Zeit festhalten. Fehlvorstellung: ein Gerät = ein Zweck. Beim Nachdenken keine Bewertung.
- `comic-und-graphic-novel`: Begriffe an Stellen zuordnen, Lücke zwischen Panels füllen. Fehlvorstellung: Bild zeigt nur, was der Text sagt; Graphic Novel heißt „Comic für Erwachsene“.
- `hoerspiel`: Mittel und Stimmung zuordnen, Szene einrichten. Fehlvorstellung: nur die Wörter erzählen.

### Umfang und Quellen

Drin: die fünf Bausteine, nur Deutsch. Nicht drin: Infografik, Referat, Privatsphäre (E24), Schnitt und Filmton (E25), Falschmeldungen, Quellenangaben, Algorithmen (E28). Alle Beispiele (Seiten, Personen, Comics, Szenen) sind erfunden und selbst gezeichnet; kein fremdes Material. Quellen: Karte, KMK-Bildungsstandards (Angabe der Kartenseiten). Sachtatsachen über Tiere werden vor dem Bauen an einer Textquelle geprüft (noch ungeprüft), ebenso die Fachbegriffe Impressum, Panel, Blocktext, Lautmalerei, Graphic Novel.

### Offen

- Ton: Die Audio-Skill hat keine deutsche Stimme. Die Hörspielszenen stehen als Skript mit Regieanweisungen (vom Issue erlaubt). (Vermutung)


## Explore

<!--
- Find out what the app teaches, for whom, how much and how it looks. Ask; write no code, run no `create`.
- An answer counts only in the creator's words under "Answers". At most 2 questions per message, one topic each.
-->

### Tasks

- [x] Check the start: the folder `.agents/skills/lernapps-app` exists (else stop and tell the creator that the folder
      was not started with `init`), and `git branch --show-current` prints `work` (else `git switch -c work`).
- [x] Load skill `lernapps-app`. Tell the creator in two sentences what a lernapps app is and where it will live,
      and that you do the technical part (GitHub) at the end.
- [x] Interview: ask the topics "Goal" and "Learners" of "Answers".
- [x] Load skill `lernapps-map-assignment` and do what it says: the map's competencies under "Notes", or its
      assignment. A subject without a map: skip this task and say so.
- [x] Load skill `lernapps-exercise-patterns` and read its reference for the subject. Note under "Notes" how learners
      will practise what the goal names.
- [x] Choose the archetype as skill `lernapps-app` says. Write it and its reason under "Key decisions".
- [x] Run `npx --no -- lernapps skills --archetype <name>` with the chosen archetype. It installs the archetype's
      skills and adds the archetype's tasks to this plan.
- [x] Load skill `lernapps-explainer-design`. An explainer has the look of the runtime: write "fixed by the
      archetype" under the topic "Look and feel" of "Answers".
- [x] Interview: ask every other topic of "Answers", in order. Leave out only a topic that an answer of the creator
      already covers, and note which answer. A topic nobody answered is asked once before you write an assumption
      with "(guess)".
- [x] Load skill `lernapps-content-research` and research as it says. Write under "Notes": the strand or subject, the
      competencies by chapter with their ids, the sources you opened.
- [x] Write under "Notes" which competency goes on which page and which pages form a chapter, as "Map the content" of
      skill `lernapps-explainer-design` says. Per page, name the prerequisites the app does not practise.
- [x] Write under "Notes", one line per competency: how learners get there (they derive it, they do not only read it
      off), and which misconception the feedback catches.
- [x] Write under "Notes" the scope: what is in, what is out and why, the data range (for example "all main-group
      elements", never a silent "1–20"), the languages.
- [x] **Checkpoint:** research. Show in plain words: the strand or why none, the competencies by chapter, the didactic
      approach, the scope, every "(guess)", the sources and what is unchecked, the archetype and its reason. Stop and
      wait. Changes: change them, then ask again.
      Creator: Orchestrator: K-11 zuerst bauen, Typen als Daten; K-02 von E09 kopieren; Wann: kein Datum ist nie passend; Modus vergleichen mit Steigerung; Hörspiel nur als Skript ohne Ton, offene Aufgabe eigene Szene.

### Answers

<!-- The interview: per topic the creator's answer, in their words. Keep the topics. -->

- Goal: aus Issue #1488: recherchieren, Quellen prüfen, eigene Mediennutzung, Comic, Hörspiel.
- Learners: aus Issue #1488: Deutsch, Richtstufe 5-6; keine Klassenstufe in Texten der App.
- Model and focus: aus dem Auftrag: die Deutsch-Apps der Welle 1; Übungen und ihre Rückmeldung zählen am meisten.
- Hurdles: siehe „Übung und Fehlvorstellung je Baustein“. (Vermutung)
- Content: aus dem Issue und den Regeln; ich schreibe ihn, nichts Fremdes.
- Amount: fünf Kapitel vollständig.
- Languages: nur Deutsch (Regeln, Abschnitt 2).
- Look and feel: ruhig wie ein Arbeitsblatt (Runtime).
- Terms: „Quellen-Check“, die vier Fragen, „verlässlich / mit Vorsicht / nicht verlässlich“ (K-11).
- Finding the app: „Recherchieren, Quellen prüfen, Mediennutzung, Comic, Hörspiel Deutsch“. (Vermutung)

## Plan

<!--
- Map the confirmed content onto the archetype. No new content questions: a gap in the content goes back to Explore.
- The creator confirms the plan in one read.
-->

### Tasks

- [x] Map the content as "Map the content" of skill `lernapps-explainer-design` says, and write the result under
      "Content method".
- [x] Choose a pattern per competency as skill `lernapps-exercise-patterns` says, and add it to "Content method".
- [x] Add to "Content method" one line per page, as "Engagement" of skill `lernapps-explainer-design` says: the
      opening task, the change of activity, the reward, the story.
- [x] Add the tasks of Code, each one a piece of work that ends in a commit. First the pattern: one complete page or
      screen, `npx --no -- lernapps plan add --at pattern "<task>"`. Then the others, one call each:
      `npx --no -- lernapps plan add --at pages "<task>"`. Each task says what it builds and what it shows.
- [x] Draw a sketch of each screen, component or interactive exercise: a static SVG or image, or the steps with what
      learners see after each. Keep the files in `.vibe/sketches/`.
- [x] Show the creator, short: goal, competencies by chapter, the Code tasks, the sketches, and the content method in
      plain words (what learners see and do, what the app cannot do). At most 2 questions.
- [x] **Checkpoint:** confirm the plan and the content method. Stop and wait for an explicit yes. Changes: change
      them, then ask again.
      Creator: Ja zum Plan E13, auch zur Annahme, dass kapitel eine steigende Stufe ist. Sortieren: Rückmeldung nennt beide Fächer und den Grund, Test für jedes erlaubte Fach. Medientag: nichts speichern, nichts bewerten, keine identifizierenden Angaben.

### Content method

<!-- One line each: the patterns and where; the figures and how they are made; the data files; each component, what it
checks and what it cannot; how a later agent adds a chapter. It becomes the content guide in Code. -->

- Seiten: 1 Recherchieren: `suchen`, `bibliothek`. 2 Quellen prüfen: `wer`, `wann`, `wozu`, `belege`, `urteil`, `vergleichen`. 3 Mediennutzung: `zwecke`, `medientag`. 4 Comic: `das-brauchst-du` (recap handlung-erschliessen), `bausteine`, `bild-und-text`, `zwischen-den-bildern`. 5 Hörspiel: `mittel`, `szene`.
- Komponenten: `QuellenCheck` + `Quellenbaukasten.ts` (K-11, neu; Quellentypen als Daten); `Checkliste`/`ChecklisteAnzeige` (Kopie E09, Prüfgegenstand simulierte Quelle); `SuchSimulation` (Suchwörter, Treffer, Bibliothek); `Sortieren` (Kopie E10, neu: eine Karte darf mehrere richtige Fächer haben); `Ordnen` (Kopie E10); `ComicStelle` (gezeichnete Seiten aus Daten); `Medientag` (eigene Einträge, nur im Browser, nicht gespeichert).
- Daten in `src/data/`: Quellenwortlisten, Fragen, Suchfragen, Bücher, Zwecke, Stimmungen, Comicseiten, Meldungen.
- Muster: Suchwörter/Treffer wählen (recherchieren; Komponente). Quelle prüfen mit Stelle (quellen-pruefen; Komponente). Zuordnen (Mediennutzung, Hörspiel). Stelle benennen (Comic). Reihenfolge (Comic). Dazu je Seite eine Frage der Runtime zum typischen Fehler und am Kapitelende eine offene Aufgabe (`open-task`, mit Punkten und Musterlösung).
- Steigerung in Kapitel 2: erst eine Frage je Seite, dann alle vier und Urteil, dann Vergleich; beim Vergleich zuerst mehrere Unterschiede, dann nur einer.
- Grenzen: Die App prüft keine freien Texte (offene Aufgaben mit Selbstkontrolle). Kein Ton: Hörspiel als Skript mit Regieanweisungen.
- Neues Kapitel: Ordner mit `chapter.yaml`, Seiten, Daten in `src/data/`, Komponenten wiederverwenden.

Seite für Seite (Einstieg → Wechsel → Ergebnis):
- suchen: „Womit suchst du?“ → Regel Suchwörter, Treffer mit Anzeige → Suchwörter für die Ausstellung.
- bibliothek: „Welches Buch?“ → Sachbuch/Lexikon, Inhalt, Register → Seitenzahl gefunden.
- wer / wann / wozu / belege: erst eine Frage an eine Seite → Prinzip, Beispiel, Gegenbeispiel → QuellenCheck mit den bisher bekannten Fragen; die Checkliste wächst um eine.
- urteil: alle Fragen → Regel fürs Urteil → eigener Check, Checkliste prüfen → offene Aufgabe.
- vergleichen: zwei Seiten zum selben Thema → Unterschied benennen → offene Aufgabe: eigene Ausstellungsquelle beurteilen.
- zwecke: Zwecke zuordnen → Geräte sind kein Zweck → Mias Woche lesen.
- medientag: eigene Tabelle → Nachdenken (offene Aufgabe, ohne Bewertung).
- das-brauchst-du: Ort, Zeit, Figuren, Handlungsschritte, Höhepunkt, kompakt.
- bausteine: Panel, Sprechblase, Gedankenblase, Blocktext, Lautmalerei, Bewegungslinien an Stellen.
- bild-und-text: Was steht nur im Bild? Bild und Text widersprechen sich.
- zwischen-den-bildern: Lücke füllen, Reihenfolge, Comic oder Graphic Novel; offene Aufgabe: eigener Strip.
- mittel: Stimme, Geräusch, Musik, Stille → passt zur Stimmung oder nicht.
- szene: Skript lesen, Mittel und Wirkung, Szene einrichten; offene Aufgabe: eigene Szene mit Regieanweisungen.

<!-- An explainer: per figure, model and component its learning action in two to four sentences
(`explainer-representation-explained`); per page its prerequisites the app does not practise, and which get a recap
page, which a link. -->

## Code

<!--
- Build the app, locally on `work`, on your own. After each task: `plan done`, then one commit with the work and this
  plan. The hooks check each commit; a failing check is fixed from its message, as skill `lernapps-cli` says.
-->

### Tasks

- [x] Load skill `lernapps-cli`. Create the app as its section "Create" says:
      `npx --no -- lernapps create --archetype explainer`.
- [x] Fill the content guide `.agents/skills/app-content/SKILL.md` from "Notes" and "Content method": every heading,
      no "FILL IN" left. Commit it before any content.
- [x] Load skill `lernapps-explainer`.
- [x] Load skill `lernapps-content-questions`. Read whole, with your file tool, each reference that "Read when" of
      skill `lernapps-explainer` names for this app's content.
- [x] Decide whether the app needs `scope`, as "`scope`" in
      `.agents/skills/lernapps-explainer/references/structure.md` says. Write the choice under "Key decisions".
- [x] Musterseite quellen/wer: QuellenCheck, Quellenbaukasten, ChecklisteAnzeige mit Daten; Seite vollständig (Prinzip, Beispiel, Übungen)
<!-- tasks: pattern (1 added): the one page or screen that is the pattern for the others -->
- [x] Load skill `lernapps-learner-check` and do its learner check on the pattern page. Fix what it finds.
- [x] Do the subject check of skill `lernapps-learner-check` on the pattern page. Fix what it finds.
- [x] **Checkpoint:** the pattern page. Show the creator the page and ask whether the others may follow it. Stop
      and wait. A change: change the pattern first.
      Creator: Ja zum Muster; drei Korrekturen: Impressum im Netzwerk nennt den Betreiber (Test für alle Typen); stärkere Ablenker in der Einstiegsfrage; Runden der Seite Wer entscheiden nur über Wer, keine Anzeigen. Danach weiter.
- [x] Kapitel 2: wann, wozu, belege, urteil, vergleichen; Checkliste mit simulierter Quelle
- [x] Kapitel 1: SuchSimulation, Seiten suchen und bibliothek
- [x] Kapitel 3: Sortieren (Kopie), Medientag, Seiten zwecke und medientag
- [x] Kapitel 4: Wiederholung, ComicStelle, Ordnen (Kopie), drei Seiten
- [x] Kapitel 5: Seiten mittel und szene
<!-- tasks: pages (5 added): the other pages or screens, after the pattern -->
- [x] Update the content guide so that it describes the app as built (`app-content-matches`).
- [x] Run `npx --no -- lernapps check` until it passes.
- [x] Look at every screen and state, at 360 px and on a desktop, as "Look at the app" of skill `lernapps-cli` says.
      Compare each with its sketch.
- [x] Do the whole-app check of skill `lernapps-learner-check`. Fix what it finds; write under "Notes" what.
- [x] Do the subject check of skill `lernapps-learner-check` on all pages. Fix what it finds; write under "Notes" what.

## Commit

<!--
- Put the app on GitHub, publish it with the creator's yes, then list it. A push to `main` publishes.
- Open the pull requests (to `main`, to the catalog) without asking: they publish nothing.
- The creator asked to stop before publishing (a trial): stop here and say so.
-->

### Tasks

- [x] Load skill `lernapps-explainer-self-assessment`. Add the self-assessment as it says, or write under "Key
      decisions" why the app has none. Commit.
- [x] Load skill `lernapps-github`. Set up the repository and Pages as it says.
- [x] Push `work`, open the preview pull request and see its checks to green, as skill `lernapps-github` says.
- [ ] **Checkpoint:** publish. Show what the app does and the preview link from the comment "Vorschau der App". Ask
      whether it may go online. Stop and wait for the yes.
- [ ] Load skill `lernapps-commit`. Publish as skill `lernapps-github` says, and confirm at the address it names that
      the app shows.
- [ ] Load skill `lernapps-listing`. Write the entry under "Entry draft" as it says, with the creator's answer to
      "Finding the app".
- [ ] Fill the retrospective.
- [ ] Commit this plan on `main` and push it: the listing check and the review read it there.
- [ ] **Checkpoint:** list. Open the listing pull request as skill `lernapps-listing` says, without asking first: the
      pull request is the review. See it to "bestanden", then show the creator the pull request and its result.
- [ ] If the plan changed since its last push, commit it on `main` and push again.

### Entry draft

<!-- YAML valid against the entry schema the listing skill names. Only known values, never invented. -->

```yaml
```

## Retrospective

<!-- At the end of Commit, before the listing pull request. Facts, short, no names. Read by review and evals. -->

### Phases reached

<!-- Last phase completed, checkpoints passed. E.g. "commit; confirmed, published". -->

### Creator turns after the plan

<!-- Number of creator messages after the confirmation, topic of each. Target: at most 3. -->

### Where I had to guess

<!-- Each gap in plan, skills, messages or answers, and your choice. "None" if none. -->
