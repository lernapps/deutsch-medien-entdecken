---
name: app-content
description: Use for any content work in this app - researching, writing, extending, correcting or reviewing its competencies, chapters, pages, rounds, questions, exercises, figures, terms or sources. This app's own content decisions; they take precedence over the generic lernapps content skills. Load it before you change any content.
---

# Content guide of this app

## Curriculum

Lernlandkarte Deutsch, Strang `deutsch/texte-medien`, Richtstufe 5-6 (intern; keine Klassenstufe in Texten der App).
Auftrag: lernapps/apps#1488. Gemeinsame Konzepte K-11 (Quellen-Check) und K-02 (Checkliste), Beschreibungen im Branch
`konzepte/deutsch` von lernapps/app-templates.

## Competencies

`recherchieren` (Kapitel 1), `quellen-pruefen` (Kapitel 2), `eigene-mediennutzung` (Kapitel 3),
`comic-und-graphic-novel` (Kapitel 4, recap `handlung-erschliessen`), `hoerspiel` (Kapitel 5). Die Seiten stehen im Plan
`.vibe/plans/01-*.md`.

## Content structure

Geschichte: Die Klasse baut die Ausstellung „Rekorde der Tierwelt“. Jede Seite: Einstiegsaufgabe, Regel mit Beispiel,
Gegenbeispiel und typischem Fehler, Übung mit Komponente, weitere Aufgaben von leicht zu schwer. Am Kapitelende eine
offene Aufgabe (`open-task`) mit Selbstkontrolle. Jede Seite und die App haben `scope`.

## Terminology

„du“. Quellen-Check, Wer? Wann? Wozu? Belege?, „verlässlich / mit Vorsicht / nicht verlässlich“, Suchwörter, Treffer,
Impressum (Glossar), Fachbezug. Keine echten Seiten, Marken, Personen; Adressen enden auf `.example`.

## Exercise patterns

- Quellen-Check (Komponente `QuellenCheck`, Daten `quellenthemen`, `quellentypen`, `meldungen`, `checkfragen`): aktive
  Fragen je Seite wachsen (`aktiv`, `bisKapitel`), dazu `urteil` und `modus: vergleichen`.
- Fragen der Runtime (single/multiple choice, true/false): je Seite mindestens zwei, gleich viele Optionen, richtige
  Option an wechselnder Stelle, Ablenker aus demselben Thema.

## Figures

Eigene Zeichnungen (SVG) oder Komponenten; Alt-Text und Bildunterschrift; nichts Fremdes.

## Sources

Karte lernapps.net (Kartenseiten der Bausteine). Koala-Schlaf 18–22 h (Australian Koala Foundation, über Websuche).
Impressum: § 5 DDG (IHK-Merkblätter). Übrige Sachsätze sind allgemein bekannt oder erfunden (Musterstadt).

## Adding a chapter or round

Ordner mit `chapter.yaml` und Seiten, in `src/app.yaml` eintragen, Wortlisten nur in `src/data/`, Komponenten
wiederverwenden, `npx --no -- lernapps check`, Commit.

## Rules learned from mistakes

- Platzhalter in Meldungen nur aus Buchstaben (`{sAutor}`): Die Füllfunktion kennt keinen Unterstrich; ein Test prüft
  jede Meldung auf übrig gebliebene Klammern.
