---
# Read by the hooks, the review, the evals. Schema: @lernapps/tooling/guidance/plan-front-matter.v1.schema.json
# Written by `lernapps plan` and the hooks. Never change a key or a value by hand.
# Archetype, as in the app's first plan. Allowed values: explainer, interactive, quiz.
archetype: explainer
# Current phase. Allowed values: explore, plan, code, commit.
phase: commit
# prePushFailures: failed pre-push runs of this increment, written by the hook.
prePushFailures: 0
# failedChecks: failed rules and runs, written by lernapps check and the hooks.
failedChecks: { checks-pass: 3 }
---

# Increment: ueberarbeitung

<!--
For you, the assistant. One increment of a published app: new competencies, chapters, pages, rounds, questions, or a
correction. The process is in AGENTS.md; this plan holds the method.
- `npx --no -- lernapps plan next` prints the task to do now, `plan done` ticks it and prints the next one.
- You write only below Goal, Key decisions, Notes, Answers, Content method and Retrospective, in the creator's
  language. Delete the comment of a section once the section is filled.
- The first version's decisions stand: archetype, content method, content guide. Never change an earlier plan.
- Work on the branch `increment/<NN>-<short name>`. Until Commit everything is local: push nothing.
-->

*Started 2026-12-26. Explore, Plan, Code, Commit.*

## Goal

Kinder können nach jeder Seite sagen, wozu sie da war und wie ihre Teile zusammenhängen, und wenden das an einer konkreten Lage mit Material an (Nachtrag 7).

## Key decisions

- Umbau nach Nachtrag 7, keine neuen Bausteine und keine neuen Seiten; geprüfte Fakten und Quellen bleiben.
- Branch `ueberarbeitung` von `main` (Vorgabe des Auftrags) statt `increment/<NN>-…`.
- Stimmungen im Hörspiel: „spannend“ ist kein Fach mehr. Spannung (Warten, was kommt) liegt auf einer anderen Ebene als die Stimmung.
- Das Sortieren „Welches Mittel?“ entfällt: Die Antwort stand im Wortlaut.

## Notes

Keine neuen Bausteine: `recherchieren`, `quellen-pruefen`, `eigene-mediennutzung`, `comic-und-graphic-novel` (recap `handlung-erschliessen`), `hoerspiel`. Gelesen: Nachtrag 7 und Auftrag (`docs/konzepte/epic/`, Branch `konzepte/deutsch` von lernapps/app-templates), Vorbild „Wandel“ (deutsch-sprache-und-wirkung, Branch `work`), alle Seiten und Daten dieser App, Inhaltsleitfaden.

Bestand: 16 Seiten, alle werden umgebaut (die Wiederholung nur leicht). Keine knüpft im ersten Absatz an und sagt ein Wozu; Regel, Tabelle und „Typischer Fehler“ sagen dasselbe; offene Aufgaben ohne Adressat und Material.

Didaktik je Baustein:

- `recherchieren`: Fund = eine misslungene Suche; die Kinder finden den Grund und planen besser.
- `quellen-pruefen`: Fund = abgedruckte Quelle, bei der eine Sache nicht stimmt; vier Fragen wachsen einzeln, am Ende Urteil und Vergleich mit Begründung.
- `eigene-mediennutzung`: Fund = dieselbe Tätigkeit, verschiedene Zwecke; beschreiben statt bewerten, dann raten ohne Verbot.
- `comic-und-graphic-novel`: Fund = dasselbe Bild mit anderem Text; Begriffe dienen der Begründung der Wirkung.
- `hoerspiel`: Fund = derselbe Satz, andere Anweisung; Mittel wählen und mit der gewünschten Wirkung begründen.

Umfang: drin wie bisher; draußen wie bisher (siehe `scope` der App). Ungeprüft bleibt „Comicheft“ (entfällt).

Quellen: die des ersten Stands (Inhaltsleitfaden). Neue Texte (Nachrichten, Beiträge, Skripte) sind ausgedacht; neue Tatsachen sind nicht geplant.

## Explore

<!--
- All content questions belong here; Plan maps the answers onto the app. Ask; write no code.
- Skip what earlier answers or the app already tell. At most 2 questions per message, one topic each.
-->

### Tasks

- [x] Read the README of the archetype's template (its path is in skill `lernapps-app`): what the app can do now.
      Tell the creator what is new, if it matters for this increment.
- [x] Load the content guide `.agents/skills/app-content/SKILL.md` and read the earlier plans in `.vibe/plans/`: what
      the app teaches, how its content is made, what is open.
- [x] Interview, one topic per question, the creator's words under "Answers": which competencies, chapters or rounds,
      for which school years; hurdles and examples; the amount; any change of look and feel or of terms. No answer:
      ask once more, then write your assumption with "(guess)".
- [x] Load skill `lernapps-content-research`. Research what the content guide does not cover. Write under "Notes":
      the new competencies by chapter with their ids, the sources you opened.
- [x] Write under "Notes" the didactic approach per competency and the scope (in, out, data range).
- [x] (skipped: keine neue Art von Inhalt: Seitenaufbau, Komponenten und Übungsarten stehen im Leitfaden) The increment needs a kind of content the guide does not cover (a new page structure, screen, component or kind
      of exercise): load skills `lernapps-explainer-design` and `lernapps-exercise-patterns`. Else skip this task.
- [x] **Checkpoint:** research. Show in plain words: the new competencies by chapter, the didactic approach, the
      scope, every "(guess)", the sources and what is unchecked. Stop and wait. Changes: change them, then ask again.
      Creator: Orchestrator: Ja zu Recherche und Plan und zu allen vier Entscheidungen. Weiter bis Fertig ohne Zwischenstopp.

### Answers

- Auftrag (Creator, Nachtrag 7): „Ich verstehe den Aufbau vieler Kapitel nicht, es wird wenig hergeleitet, warum man etwas lernt. Dafür werden viele Boxen aneinandergereiht, deren Zusammenhang sich mir nicht immer erschließt.“ Offene Aufgaben: „sie sind wiederum zu unkonkret.“
- Inhalt, Umfang, Gestaltung, Begriffe: unverändert.

## Plan

<!--
- Map the new content onto the app with the guide's patterns. The creator confirms the plan in one read.
- After the yes you work on your own.
-->

### Tasks

- [x] Load skill `lernapps-content-growth`. Add the tasks of Code as slices, one per competency, in the guide's
      order, one call each: `npx --no -- lernapps plan add --at slices "<task>"`. Say in each which sub-agent may
      write it in parallel, if any.
- [x] Write "Content method": the guide's patterns, figures and components per slice. Anything new: map it as skill
      `lernapps-explainer-design` says, and say why the guide's patterns do not fit.
- [x] (skipped: keine neue Komponente oder Übungsart) Draw a sketch of each new component or interactive exercise, in `.vibe/sketches/`.
- [x] Show the creator, short: goal, new competencies by chapter, slices; in plain words what learners see and do and
      what is new. At most 2 questions.
- [x] **Checkpoint:** confirm the plan and the content method. Stop and wait for an explicit yes. Changes: change
      them, then ask again.
      Creator: Orchestrator: Ja zu Recherche und Plan und zu allen vier Entscheidungen. Weiter bis Fertig ohne Zwischenstopp.

### Content method

Jede Seite: (1) Absatz, der an die vorige Seite anknüpft und das Wozu an einer Lage nennt; (2) Fund: ausgedachtes Material mit einer Frage, die bemerken lässt; (3) eine Erklärung im Fließtext, höchstens ein Merksatz, Definition nur für ein neues Fachwort, keine „Typischer Fehler“-Box daneben; (4) Komponente wie bisher; (5) Fragen, die begründen oder anwenden. Am Kapitelende eine offene Aufgabe mit Adressat, abgedrucktem Material, 3–4 inhaltlichen Punkten und Musterlösung.

Offene Aufgaben (je Kapitelende):

- bibliothek: Jonas schreibt, seine Suche nach der Fressdauer des Elefanten scheitert (ganzer Satz, Anzeige, Buch von vorn). Antwort mit besserem Plan.
- urteil: Seite eines Tierpflegers über das schwerste Kaninchen, mit Wiegeliste, ohne Datum; „Nehmen wir das?“ (mit Vorsicht, weil Gewichte sich ändern).
- vergleichen: zwei Quellen zum Strauß (alt, Biologin, Buch / neu, ohne Namen, Anzeige, „Fachleute“); Ben will die neuere. Ersetzt „eigene Quelle erfinden“.
- medientag: Nachricht über einen Abend (Videoanruf mit Opa, Rennspiel bis spät, müde; „Tablet ganz weg?“). Ersetzt „drei Sätze über dich“; der eigene Tag bleibt im Medientag-Bogen.
- zwischen-den-bildern: langweiliger Streifen-Entwurf (Text sagt, was das Bild zeigt); verbessern und begründen.
- szene: Dialog ohne Regieanweisungen, Wunsch der Regie (erst Angst, dann erleichtert lachen); Anweisungen ergänzen und begründen.

Ordnung: Zwecke dürfen sich überschneiden, das wird erklärt und in der Aufgabe begründet; Comicheft/Streifen/Graphic-Novel-Zuordnung entfällt (überlappend, „Comicheft“ ohne Quelle).

Musterseite: `quellen/wer`.
<!-- An explainer: per figure, model and component its learning action in two to four sentences
(`explainer-representation-explained`); per page its prerequisites the app does not practise, and which get a recap
page, which a link. -->

## Code

<!--
- Build locally on the branch, on your own. After each task: `plan done`, then one commit with the work and this
  plan. The hooks check each commit; a failing check is fixed from its message, as skill `lernapps-cli` says.
- What you cannot decide: choose, write it under "Key decisions" with "(guess)", go on.
- The creator asks for a change: say your reading in one sentence first.
-->

### Tasks

- [x] `git switch -c increment/<NN>-<short name>` from `main`. Commit this plan on it.
- [x] Load skill `lernapps-cli`. Update the app as its section "Update" says. Commit the update alone and fix its
      findings before any content. The update replaces the `lernapps-*` skills: read again those you use.
- [x] (skipped: tooling 0.27.1 und Laufzeit 0.45.6 sind aktuell) Load skill `lernapps-explainer` and the content guide.
- [x] Load skill `lernapps-content-questions`. Read whole, with your file tool, each reference that "Read when" of
      skill `lernapps-explainer` names for this app's content.
- [x] Decide whether the app needs `scope`, as "`scope`" in
      `.agents/skills/lernapps-explainer/references/structure.md` says. Write the choice under "Key decisions".
- [x] Musterseite quellen/wer umbauen
- [x] Quellen: wann, wozu, belege, urteil, vergleichen
- [x] Recherchieren: suchen, bibliothek
- [x] Mediennutzung: zwecke, medientag (Tag freiwillig, nichts gespeichert, nichts Erkennbares)
- [x] Comic: vier Seiten
- [x] Hörspiel: mittel, szene
<!-- tasks: slices (6 added): one per competency, as written in Plan -->
- [x] A new pattern: load skill `lernapps-learner-check`, do its learner check on the page. Fix what it finds.
- [x] Do the learner check of skill `lernapps-learner-check` on each new or changed chapter or round, with its
      whole-app brief. Fix what it finds.
- [x] A new pattern: do the subject check of skill `lernapps-learner-check` on the page. Fix what it finds.
- [x] **Checkpoint:** the pattern page, after the first slice. Show it to the creator. A new pattern: ask whether
      the others may follow it, and wait.
      Creator: Orchestrator: Weiter bis Fertig ohne Zwischenstopp.
- [x] Update the content guide so that it describes the app as it is now (`app-content-matches`).
- [x] Run `npx --no -- lernapps check` until it passes.
- [x] Look at every changed screen, at 360 px and on a desktop, as "Look at the app" of skill `lernapps-cli` says.

## Commit

<!--
- Publish with the creator's yes. A push to `main` publishes.
- Open the pull requests (to `main`, to the catalog) without asking: they publish nothing.
-->

### Tasks

- [x] If pages or exercises changed, load skill `lernapps-explainer-self-assessment` and update the self-assessment
      as it says. Commit.
- [x] Load skill `lernapps-github`. Push the branch, open the preview pull request and see its checks to green, as it
      says.
- [x] **Checkpoint:** publish. Show what the increment adds and the preview link. Ask whether it may go online. Stop
      and wait for the yes.
      Creator: Orchestrator: Gemergt (PR #3). Er zitiert den Creator: „guck Dir die PRs an und merge, wenn es für Dich schlüssig ist“.
- [x] Load skill `lernapps-commit`. Publish as skill `lernapps-github` says: the pull request squash-merged into
      `main`, the run of `Pages` watched to its end.
- [x] Open the address the job `deploy` printed and confirm the new content. Never use a derived address.
- [x] (skipped: Eintragen ist nicht Teil des Auftrags; der Katalogeintrag ändert sich nicht.) The app is listed and its entry changes (school years, summary): load skill `lernapps-listing` and write the
      changed entry. Else skip this task.
- [x] Fill the retrospective.
- [x] (skipped: Kein Push auf main: Der Plan kommt als eigener kleiner PR.) Commit this plan on `main` and push it. A push of only `.vibe/` publishes nothing.
- [x] (skipped: entry unchanged) The entry changed: open the pull request to the catalog as skill `lernapps-listing` says, without asking first,
      and see it to "bestanden". Else skip this task: `npx --no -- lernapps plan skip "entry unchanged"`.
- [ ] **Checkpoint:** list. Tell the creator the result: the pull request and its result, or, when the entry did not
      change, that the catalog takes over the app by itself. Tick it with their reply.
- [ ] If the plan changed since its last push, commit it on `main` and push again.

## Retrospective

<!-- At the end of Commit. Facts, short, no names. Read by review and evals. -->

### Phases reached

Commit: Plan bestätigt, veröffentlicht. Die Orchestrator-Session hat PR #3 gemergt; die neue Fassung ist auf der veröffentlichten Seite nachgesehen. „Eintragen“ gehört nicht zum Auftrag.

### Creator turns after the plan

Keine Nachricht des Creators. Von der Orchestrator-Session nach der Bestätigung: zwei Nachbesserungen (Antwortlängen, schwerere Suchaufgaben, Quellen) und die Merge-Meldung.

### Where I had to guess

- Branch `ueberarbeitung` statt `increment/02-…`: Vorgabe des Auftrags geht vor dem Plan.
- „spannend“ als eigene Ebene statt als Stimmung; das Sortieren der Mittel entfällt.
- Definitionskarten bleiben neben dem Fließtext, weil sie das Glossar füllen.
- „Gleich lang“ heißt höchstens 8 Zeichen Unterschied; „leichte Suchaufgaben“ heißt: zweite Stufe mit zwei Bedingungen.
- Für die Hörspielmittel nur eine Quelle zum Filmton gefunden.
- Ein grüner `lernapps check` hieß nicht, dass die Aufgaben gut sind: Eine Frage passte nach dem Umbau nicht zum Fund, und die Länge der Suchtreffer verriet die Lösung; beides fanden erst Ansehen und Prüfung durch Dritte.
