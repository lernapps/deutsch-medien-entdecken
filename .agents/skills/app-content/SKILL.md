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

Fünf Kapitel, 16 Seiten (Reihenfolge in `src/app.yaml`):

| Ordner | Baustein | Seiten | Übung |
|---|---|---|---|
| `recherchieren` | `recherchieren` | suchen, bibliothek | `SuchSimulation` (`suchwoerter`, `treffer`, `bibliothek`) |
| `quellen` | `quellen-pruefen` | wer, wann, wozu, belege, urteil, vergleichen | `QuellenCheck`, auf `urteil` auch `Checkliste` |
| `mediennutzung` | `eigene-mediennutzung` | zwecke, medientag | `Sortieren` (Runde `medienwoche`), `Medientag` |
| `comic` | `comic-und-graphic-novel`, Wiederholung `handlung-erschliessen` | das-brauchst-du, bausteine, bild-und-text, zwischen-den-bildern | `ComicStelle` (`begriffe`, `zusammenspiel`, `luecke`), `Ordnen` |
| `hoerspiel` | `hoerspiel` | mittel, szene | `Sortieren` (Runde `stimmungen`), `Ordnen` (Runde `szene-fenster`) |

Kein Ton: Die Hörspielszenen stehen als Skript mit Regieanweisungen.

## Content structure

Geschichte: Die Klasse baut die Ausstellung „Rekorde der Tierwelt“. Jede Seite: Einstiegsfrage, Regel mit Tabelle oder
Definition und typischem Fehler, Übung mit Komponente, weitere Aufgaben. Am Kapitelende eine offene Aufgabe
(`open-task`) mit Selbstkontrolle (auf urteil, vergleichen, bibliothek, medientag, zwischen-den-bildern, szene).
Jede Seite und die App haben `scope`. Die Wiederholungsseite hat `recap` statt `competencies`.

## Components and data

| Komponente | Daten in `src/data/` | Herkunft |
|---|---|---|
| `QuellenCheck`, `QuelleAnzeige`, `Quellenbaukasten` | quellenthemen, quellentypen, meldungen, checkfragen | neu (K-11) |
| `Checkliste`, `ChecklisteAnzeige` | checkfragen | K-02, Kopie aus deutsch-vortragen-und-szenen-spielen |
| `Sortieren`, `Ordnen` | sortieren, ordnen | Kopie aus deutsch-schreiben-planen-beschreiben; Sortieren kann `auch` (mehrere richtige Fächer) |
| `SuchSimulation` | suchthemen | neu |
| `ComicStelle` (Zeichnungen als SVG in der Komponente) | comicbegriffe, comicbilder, comicluecken | neu |
| `Medientag` (Anzeige ohne Antwort, speichert nichts) | medientag (Liste mit einem Eintrag) | neu |

Jede Komponente hat einen Test; `Zufall.ts` ist aus deutsch-vortragen-und-szenen-spielen. Texte für Kinder kommen aus
den Daten.

## Terminology

„du“. Quellen-Check, Wer? Wann? Wozu? Belege?, „verlässlich / mit Vorsicht / nicht verlässlich“, Suchwörter, Treffer,
Impressum (Glossar), Fachbezug. Keine echten Seiten, Marken, Personen; Adressen enden auf `.example`.

## Exercise patterns

- Quellen-Check: aktive Fragen je Seite wachsen (`aktiv`, `bisKapitel`), dazu `urteil` und `modus: vergleichen`.
- Suchsimulation: Suchwörter stehen in der Frage; Füllwörter und zu weite Wörter sind die Fehler.
- Fragen der Runtime: je Seite mindestens zwei, gleich viele Optionen, plausible Ablenker aus demselben Thema. Die
  Runtime mischt die Optionen.
- Rückmeldungen nennen die Lösung nicht. Bei mehreren richtigen Fächern nennt die Erklärung beide mit Grund.

## Figures

Eigene Zeichnungen (SVG) oder Komponenten; Alt-Text und Bildunterschrift; nichts Fremdes.

## Sources

Ungeprüft an einer Textquelle: Begriffe Panel, Blocktext, Lautmalerei; die Tierangaben in Beispielen sind allgemein gehalten.

Karte lernapps.net (Kartenseiten der Bausteine). Koala-Schlaf 18–22 h (Australian Koala Foundation, über Websuche).
Impressum: § 5 DDG (IHK-Merkblätter). Übrige Sachsätze sind allgemein bekannt oder erfunden (Musterstadt).

## Adding a chapter or round

Ordner mit `chapter.yaml` und Seiten, in `src/app.yaml` eintragen, Wortlisten nur in `src/data/`, Komponenten
wiederverwenden, 1 bis 3 ihrer Übungen in `selfAssessment` des `chapter.yaml` aufnehmen (Skill
`lernapps-explainer-self-assessment`), `npx --no -- lernapps check`, Commit.

## Rules learned from mistakes

- In YAML-Flow-Listen und -Maps (`[a, b]`, `{ … }`) trennt jedes Komma: Texte mit Komma in Anführungszeichen.
- Jede Komponentendatei braucht eine Testdatei; eine Komponente ohne Antwort braucht `nojs`.
- Platzhalter in Meldungen nur aus Buchstaben (`{sAutor}`): Die Füllfunktion kennt keinen Unterstrich; ein Test prüft
  jede Meldung auf übrig gebliebene Klammern.
