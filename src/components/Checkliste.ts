// K-02 Wachsende Checkliste, Modus pruefen. Zuerst gebaut in lernapps/deutsch-satzzeichen, kopiert aus der Fassung in
// lernapps/deutsch-vortragen-und-szenen-spielen (Branch work, Commit 1147714) nach docs/konzepte/K-02-checkliste.md.
// Antwortform, Prüfregel und Rückmeldearten wie dort. Neu für E13 (lernapps/apps#1488): Prüfgegenstand „simulierte
// Quelle“ aus dem Quellenbaukasten (K-11). Eine Quelle ohne Mangel wird gebaut und bekommt ein bis drei Mängel.
import {
  FRAGEN,
  baue,
  text,
  type Bauplan,
  type FrageId,
  type Quelle,
  type Quellentyp,
  type Rolle,
  type Text,
  type Thema,
} from "./Quellenbaukasten.ts";
import { fuellen, mischen, zufall } from "./Zufall.ts";

export interface Frage {
  /** @verbatim */
  id: string;
  nr: number;
  text: string;
  textFremd?: string;
  kapitel: number;
  hinweis: string;
}

export interface Props {
  fragen: Frage[];
  themen: Thema[];
  quellentypen: Quellentyp[];
  meldungen: Text[];
  /** Die Liste gilt bis zu dieser Stufe. */
  bisKapitel: number;
  /** Quellentypen dieser Übung, durch Komma getrennt; leer: alle. @verbatim */
  typen?: string | undefined;
}

export interface Task {
  fragen: Frage[];
  quelle: Quelle;
  suchfrage: string;
  /** Je Frage, die nicht erfüllt ist: die Stellen, an denen man den Mangel sieht. */
  maengel: Record<string, Rolle[]>;
  /** Fragen, bei denen beide Urteile gelten: Passt der Treffer nicht, ist offen, ob „Fachbezug“ zur Suchfrage zählt. */
  offen: string[];
}

export type Urteil = { urteil: "erfuellt" | "nicht-erfuellt"; stelle?: Rolle | undefined };
export type Answer = Record<string, Urteil>;

const einer = <T>(xs: readonly T[], next: () => number): T => xs[Math.floor(next() * xs.length)] as T;

export function generate(seed: number, props: Props): Task {
  const next = zufall(seed);
  next();
  const fragen = props.fragen.filter((f) => f.kapitel <= props.bisKapitel).sort((a, b) => a.nr - b.nr);
  const nurTypen = (props.typen ?? "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  const typ = einer(
    props.quellentypen.filter((t) => nurTypen.length === 0 || nurTypen.includes(t.id)),
    next,
  ).id;
  const thema = einer(props.themen, next);
  const wieviele = einer([1, 2, 2, 3], next);
  const kandidaten = fragen.map((f) => f.id);
  const schlecht = new Set(mischen(kandidaten, next).slice(0, wieviele));
  const plan: Bauplan = {
    typ,
    thema: thema.id,
    wer: schlecht.has("wer") ? einer(["ohne", "unbekannt"] as const, next) : "fach",
    // Ein altes Datum ist nur bei zeitkritischen Themen ein Mangel.
    datum: schlecht.has("wann")
      ? thema.zeitkritisch
        ? einer(["alt", "kein"] as const, next)
        : "kein"
      : thema.zeitkritisch
        ? "neu"
        : einer(["neu", "alt"] as const, next),
    wozu: schlecht.has("wozu") ? einer(["unterhalten", "verkaufen", "ueberzeugen"] as const, next) : "informieren",
    belege: schlecht.has("belege") ? einer(["vage", "keine"] as const, next) : "genannt",
  };
  plan.variante = Math.floor(next() * 6);
  const quelle = baue(plan, props.themen, props.quellentypen, props.meldungen);
  // „Passt der Treffer?“: nicht erfüllt, wenn die Suchfrage zu einem anderen Thema gehört.
  const suchfrage = schlecht.has("treffer")
    ? einer(
        props.themen.filter((t) => t.id !== thema.id),
        next,
      ).frage
    : thema.frage;
  const maengel: Record<string, Rolle[]> = {};
  if (schlecht.has("treffer")) maengel["treffer"] = ["kopf", "text"];
  for (const f of FRAGEN as FrageId[]) if (schlecht.has(f)) maengel[f] = quelle.orte[f];
  // Passt der Treffer nicht, ist offen, ob „Wer?“ und „Wann?“ zur Suchfrage oder zur Quelle gemeint sind. Eine Seite,
  // die verkauft, darf man auch als Treffer ablehnen.
  const offen = schlecht.has("treffer")
    ? [...(schlecht.has("wer") ? [] : ["wer"]), ...(plan.datum === "kein" ? [] : ["wann"])]
    : plan.wozu === "verkaufen"
      ? ["treffer"]
      : [];
  return { fragen, quelle, suchfrage, maengel, offen };
}

const gueltig = (task: Task, answer: Answer | undefined): answer is Answer =>
  typeof answer === "object" &&
  answer !== null &&
  task.fragen.every((f) => {
    const u = answer[f.id];
    return !!u && (u.urteil === "erfuellt" || (u.urteil === "nicht-erfuellt" && typeof u.stelle === "string"));
  });

export function check(task: Task, answer: Answer | undefined): boolean {
  if (!gueltig(task, answer)) return false;
  return task.fragen.every((f) => {
    const orte = task.maengel[f.id];
    const u = answer[f.id] as Urteil;
    if (task.offen.includes(f.id)) return true;
    return orte ? u.urteil === "nicht-erfuellt" && orte.includes(u.stelle as Rolle) : u.urteil === "erfuellt";
  });
}

export const solution = (task: Task): Answer =>
  Object.fromEntries(
    task.fragen.map((f): [string, Urteil] => {
      const orte = task.maengel[f.id];
      return [f.id, orte ? { urteil: "nicht-erfuellt", stelle: orte[0] } : { urteil: "erfuellt" }];
    }),
  );

/** Die typische falsche Antwort: ein Mangel wird übersehen. */
export function wrong(task: Task): Answer {
  const a = solution(task);
  const f = task.fragen.find((x) => task.maengel[x.id] && !task.offen.includes(x.id));
  if (f) a[f.id] = { urteil: "erfuellt" };
  return a;
}

export function reason(task: Task, answer: Answer | undefined, props: Props, _lang?: string): string | undefined {
  if (!gueltig(task, answer)) return undefined;
  for (const f of task.fragen) {
    const orte = task.maengel[f.id];
    const u = answer[f.id] as Urteil;
    if (task.offen.includes(f.id)) continue;
    const werte = { nr: f.nr, hinweis: f.hinweis };
    const id = !orte
      ? u.urteil === "nicht-erfuellt"
        ? "r.c.zuviel"
        : undefined
      : u.urteil === "erfuellt"
        ? "r.c.uebersehen"
        : orte.includes(u.stelle as Rolle)
          ? undefined
          : "r.c.stelle";
    if (id) return fuellen(text(props.meldungen, id), werte);
  }
  return undefined;
}

export const unanswered = (props: Props, _lang?: string): string => text(props.meldungen, "r.c.unbeantwortet");

export function describe(task: Task, props: Props, _lang?: string): { task: string; solution: string } {
  const m = (id: string) => text(props.meldungen, id);
  const q = task.quelle;
  return {
    task: [
      m("c.auftrag"),
      `${m("q.suchfrage")} ${task.suchfrage}`,
      "",
      ...q.stellen.map((s) => `- ${s.name}: ${s.werbung ? `${m("q.werbung")}: ` : ""}${s.text}`),
      "",
      ...task.fragen.map((f) => `- ${f.nr}: ${f.text}`),
    ].join("\n"),
    solution: task.fragen
      .map((f) => {
        const orte = task.maengel[f.id];
        return fuellen(m(orte ? "c.loesungNein" : "c.loesungJa"), {
          nr: f.nr,
          stelle: q.stellen.find((s) => s.rolle === orte?.[0])?.name ?? "",
        });
      })
      .join(" "),
  };
}

export const about = {
  task: "Eine erfundene Quelle zu einer Suchfrage. Das Kind geht die Checkliste durch: je Frage „erfüllt“ oder „nicht erfüllt“, bei „nicht erfüllt“ mit der Stelle. Dann drückt es „Prüfen“.",
  answer: "Je Frage ein Urteil, bei „nicht erfüllt“ die Stelle.",
  correct: "Jedes Urteil stimmt, und bei „nicht erfüllt“ zeigt die Stelle den Mangel.",
  mistakes: [
    "Ein altes Datum bei einem Thema beanstandet, das sich nicht ändert.",
    "„Fachleute sagen“ als Beleg gezählt.",
    "Nicht gemerkt, dass die Quelle zu einer anderen Frage gehört.",
  ],
};
