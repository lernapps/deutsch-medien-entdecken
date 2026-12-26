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

Geschichte: Die Klasse baut die Ausstellung „Rekorde der Tierwelt“. Jede Seite hat denselben roten Faden:

1. Erster Absatz: Anschluss an die vorige Seite und ein Satz, wozu man das braucht, an einer Lage aus dem Alltag.
   Nie „Hier lernst du …“.
2. Fund: ausgedachtes Material (`example`, Tabelle) und eine Frage, an der das Kind selbst etwas bemerkt. Der Fund
   verrät keine Lösung der Übungen danach (keine Namen, Suchwörter oder Sätze aus den generierten Aufgaben).
3. Eine Erklärung als Fließtext, die diesen Fund erklärt, mit höchstens einem `**Merke:**`. Keine Box, die dasselbe
   noch einmal sagt („Typischer Fehler“, Tabelle). `definition` nur für ein neues Fachwort.
4. Komponente, danach Fragen, die begründen oder anwenden.

Am Ende jedes Kapitels eine offene Aufgabe (`open-task`) auf urteil, vergleichen, bibliothek, medientag,
zwischen-den-bildern, szene: Lage mit Adressat, abgedrucktes Material (als Absätze, Markdown erlaubt keine Zitate),
Transfer oder Urteil, 3–4 Punkte mit dem Inhalt, der an diesem Material stimmen muss, Musterlösung mit genau diesen
Punkten. Jede Seite und die App haben `scope`. Die Wiederholungsseite hat `recap` statt `competencies`.

Kategorien: Zwecke der Mediennutzung überschneiden sich; die Seite sagt das und lässt es begründen. Stimmungen im
Hörspiel sind unheimlich, fröhlich, traurig. Spannung (Warten auf etwas) ist eine andere Ebene und kein Fach.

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
- Suchsimulation: Die Fehler sind Füllwörter und zu weite, zu enge oder nebensächliche Wörter.
- Fragen der Runtime: je Seite mindestens zwei, gleich viele Optionen, plausible Ablenker aus demselben Thema. Die
  Runtime mischt die Optionen.
- Rückmeldungen nennen die Lösung nicht. Bei mehreren richtigen Fächern nennt die Erklärung beide mit Grund.

- Suchwörter stehen nicht wörtlich in der Frage (außer dem Tier); falsche Karten sind zu weit, zu eng oder ein
  Nebenthema. `SuchSimulation.test.ts` prüft das.
- Quellenaufgaben variieren Name und Wortlaut (`variante`); `knapp: true` in `QuellenCheck` macht höchstens eine Frage
  schlecht, damit ein Merkmal entscheidet (Seite urteil).

## Figures

Eigene Zeichnungen (SVG) oder Komponenten; Alt-Text und Bildunterschrift; nichts Fremdes.

## Sources

Karte lernapps.net (Kartenseiten der Bausteine).

Sachangaben, geprüft am 24.12.2026 (Texte in Funden und offenen Aufgaben sind ausgedacht). Neue Tatsachen nur mit Quelle; was nicht belegt ist, wird ersetzt.

- Koala schläft meist 18 bis 22 Stunden, frisst Eukalyptus, der wenig Energie gibt:
  https://www.edinburghzoo.org.uk/animals-and-experiences/animals/koala (Zoo Leipzig nennt 18 bis 20 mit Ruhen).
- Spinnen haben acht Beine, Insekten sechs:
  https://www.nabu.de/tiere-und-pflanzen/insekten-und-spinnen/spinnen/index.html
- Elefanten saugen Wasser in den Rüssel und spritzen es ins Maul: Mitteilung des Zoo Basel,
  https://www.deutscherpresseindex.de/?p=367864 ; sie werden sehr alt (Zoo-Angaben, etwa 50 Jahre und mehr):
  https://stlzoo.org/news/three-elephants-turned-50
- Strauß läuft bis zu 70 km/h: https://www.wissen.de/lexikon/strauss-zoologie
- Igel halten Winterschlaf, fressen sich im Herbst Fett an:
  https://www.nabu.de/natur-und-artenwissen/saeugetiere/portraets-saeugetiere/der-igel-im-portraet
- Kaninchen-, Zoo- und Tierparkangaben sind erfunden (Tierpark Musterstadt), so auch alle Namen und Bücher.

Wortbedeutungen (belegen den Begriff, nicht die Einteilung):

- informieren, unterhalten, lernen, Kontakt, gestalten (die fünf Zwecke): https://www.dwds.de/wb/informieren,
  https://www.dwds.de/wb/unterhalten, https://www.dwds.de/wb/lernen, https://www.dwds.de/wb/Kontakt,
  https://www.dwds.de/wb/gestalten
- Regieanweisung: https://www.duden.de/rechtschreibung/Regieanweisung; Hörspiel:
  https://www.duden.de/rechtschreibung/Hoerspiel
- Mittel des Tons: Bundeszentrale für politische Bildung, „Tongestaltung – Hörkino“. Sie schreibt über den Filmton,
  nennt Sprache, Musik, Geräusche und Atmo als Ebenen und Stille als Mittel; die Vierteilung der App belegt sie nicht: https://www.bpb.de/lernen/filmbildung/56063/tongestaltung-hoerkino/

Ohne Fachquelle (eigene Einteilung nach der Karte): dass es genau fünf Zwecke und vier Mittel sind.

Offene Aufgaben nehmen keine Themen aus `quellenthemen.yaml`, und die Funde auch nicht.

Auswahlfragen: Die Antworten einer Frage sind gleich gebaut und etwa gleich lang (höchstens 8 Zeichen Unterschied); die
richtige ist nicht meist die längste oder kürzeste. Ablenker nicht mit Füllwörtern („ganz“, „sicher“) auffüllen.
`Antwortlaenge.test.ts` prüft Länge und Satzschlusszeichen, den Satzbau liest man selbst.

Suchsimulation in zwei Stufen: `stufe: 2` stellt eine Frage mit zwei Bedingungen (`schwer` je Thema in
`suchthemen.yaml`). `passt` erfüllt beide erkennbar, `anderes` und `allgemein` je genau eine (Rückmeldung `r.s.halb`),
`anzeige` ist eine Anzeige. Die Länge (Titel und Vorschau) des passenden Treffers streut über die Themen.

Comic-Begriffe:

- Panel, Soundwords/Lautmalerei, Sprech- und Denkblasen, Speedlines/Bewegungslinien: Fachbegriffe zur Analyse von
  Comics, Universität Oldenburg (nach Abel/Klein, Comics und Graphic Novels, 2016),
  https://wp.uni-oldenburg.de/wp-content/uploads/sites/8459/2022/11/Fachbegriffe-zur-Analyse-von-Comics.pdf
- Blocktext (Erzählertext im Textkasten), Denkblase mit wolkigem Rand: LISA Sachsen-Anhalt,
  https://www.bildung-lsa.de/files/ac0727cb50fddde6a8f0bf3a800c3dd7/Merkmale_Comicstrip.pdf
- Comicstrip und Graphic Novel: https://www.duden.de/rechtschreibung/Comicstrip und
  https://www.duden.de/rechtschreibung/Graphic_Novel
- „Gedankenblase“ heißt in den Quellen „Denkblase“; die App nennt beide. Nachtgeräusche (Grillen, Eule) sind
  Allgemeinwissen.

Impressum: § 5 DDG (IHK-Merkblätter). Übrige Sachsätze sind allgemein bekannt oder erfunden (Musterstadt).

## Adding a chapter or round

Ordner mit `chapter.yaml` und Seiten, in `src/app.yaml` eintragen, Wortlisten nur in `src/data/`, Komponenten
wiederverwenden, 1 bis 3 ihrer Übungen in `selfAssessment` des `chapter.yaml` aufnehmen (Skill
`lernapps-explainer-self-assessment`), `npx --no -- lernapps check`, Commit.

## Rules learned from mistakes

- In YAML-Flow-Listen und -Maps (`[a, b]`, `{ … }`) trennt jedes Komma: Texte mit Komma in Anführungszeichen.
- Kein Sortieren, bei dem die Antwort im Wortlaut steht (früher „Welches Mittel?“ mit „(flüstert)“).
- Jede Runde von `Sortieren` braucht mindestens eine Karte mit `grenzfall` (Test und Ziehung verlangen sie).
- Zeilen eines Skripts in einem `text`-Block mit Leerzeilen trennen, sonst laufen sie zusammen.
- Jede Komponentendatei braucht eine Testdatei; eine Komponente ohne Antwort braucht `nojs`.
- Platzhalter in Meldungen nur aus Buchstaben (`{sAutor}`): Die Füllfunktion kennt keinen Unterstrich; ein Test prüft
  jede Meldung auf übrig gebliebene Klammern.
