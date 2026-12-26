// ComicStelle (neu für E13, lernapps/apps#1488): selbst gezeichnete Comic-Stellen. Drei Arten: Begriffe an Stellen,
// Zusammenspiel von Bild und Text, die Lücke zwischen zwei Panels.
import { text, type Text } from "./Quellenbaukasten.ts";
import { anders, fuellen, mischen, zufall } from "./Zufall.ts";

export type Art = "begriffe" | "zusammenspiel" | "luecke";
export type Zusammen = "gleich" | "ergaenzt" | "widerspricht";

export interface Begriff {
  /** @verbatim */
  id: string;
  name: string;
  falsch: string;
}
export interface Bild {
  /** @verbatim */
  id: string;
  /** @verbatim */
  art: string;
  text: string;
  alt: string;
  grund: string;
  /** Der Text wird gesprochen: Sprechblase statt Erzählkasten. */
  gesprochen?: boolean | undefined;
}
export interface Luecke {
  /** @verbatim */
  id: string;
  vorher: string;
  nachher: string;
  antworten: string[];
}

export interface Props {
  begriffe: Begriff[];
  bilder: Bild[];
  luecken: Luecke[];
  meldungen: Text[];
  /** @verbatim */
  art: string;
}

export interface Task {
  art: Art;
  /** begriffe: die Nummer, nach der gefragt wird (1..6), und die Begriffe je Nummer. */
  nummer: number;
  stellen: string[];
  /** zusammenspiel: das Bild. */
  bild: Bild;
  /** luecke: die Lücke und die gemischten Antworten. */
  luecke: Luecke;
  wahl: string[];
}

export type Answer = { wahl: string };

export const ZUSAMMEN: Zusammen[] = ["gleich", "ergaenzt", "widerspricht"];

const einer = <T>(xs: readonly T[], next: () => number): T => xs[Math.floor(next() * xs.length)] as T;

export function generate(seed: number, props: Props): Task {
  const next = zufall(seed);
  next();
  const art = props.art as Art;
  const stellen = anders(
    props.begriffe.map((b) => b.id),
    next,
  );
  const nummer = 1 + Math.floor(next() * stellen.length);
  const bild = einer(props.bilder, next);
  const luecke = einer(props.luecken, next);
  const wahl =
    art === "begriffe"
      ? props.begriffe.map((b) => b.id)
      : art === "zusammenspiel"
        ? mischen(ZUSAMMEN, next)
        : anders(luecke.antworten, next);
  return { art, nummer, stellen, bild, luecke, wahl };
}

const richtig = (task: Task): string =>
  task.art === "begriffe"
    ? (task.stellen[task.nummer - 1] as string)
    : task.art === "zusammenspiel"
      ? task.bild.art
      : (task.luecke.antworten[0] as string);

export const check = (task: Task, answer: Answer | undefined): boolean => answer?.wahl === richtig(task);

export const solution = (task: Task): Answer => ({ wahl: richtig(task) });

export const wrong = (task: Task): Answer => ({ wahl: task.wahl.find((w) => w !== richtig(task)) as string });

export function reason(task: Task, answer: Answer | undefined, props: Props, _lang?: string): string | undefined {
  if (!answer || check(task, answer)) return undefined;
  if (task.art === "begriffe") return props.begriffe.find((b) => b.id === answer.wahl)?.falsch;
  return text(props.meldungen, task.art === "zusammenspiel" ? "k.gleichFalsch" : "k.lueckeFalsch");
}

export const unanswered = (props: Props, _lang?: string): string => text(props.meldungen, "k.unbeantwortet");

/** Beschreibung der sechs Stellen in der Zeichnung, ohne die Begriffe zu nennen (Alt-Text). */
export const STELLEN: Record<string, string> = {
  panel: "der Rahmen um das erste Bild",
  block: "der Kasten mit „Spät am Abend.“",
  gedanke: "die Wolke mit „Ein Joghurt wäre jetzt gut.“ und kleinen Kreisen zu Ella",
  laut: "das große Wort „HATSCHI!“",
  linien: "die Striche neben dem wackelnden Kühlschrank",
  sprech: "die Blase mit Spitze und „Gesundheit!“",
};

const name = (props: Props, task: Task, w: string): string =>
  task.art === "begriffe"
    ? (props.begriffe.find((b) => b.id === w)?.name ?? w)
    : task.art === "zusammenspiel"
      ? text(props.meldungen, `k.${w}`)
      : w;

export function describe(task: Task, props: Props, _lang?: string): { task: string; solution: string } {
  const m = (id: string, werte: Record<string, string | number> = {}) => fuellen(text(props.meldungen, id), werte);
  const liste = task.wahl.map((w) => `- ${name(props, task, w)}`);
  if (task.art === "begriffe")
    return {
      task: [
        m("k.frage", { n: task.nummer }),
        ...task.stellen.map((s, i) => `- Nr. ${i + 1}: ${STELLEN[s]}`),
        "",
        ...liste,
      ].join("\n"),
      solution: m("k.loesungBegriff", { n: task.nummer, name: name(props, task, richtig(task)) }),
    };
  if (task.art === "zusammenspiel")
    return {
      task: [m("k.zusammen"), task.bild.alt, `Text im Bild: „${task.bild.text}“`, "", ...liste].join("\n"),
      solution: m("k.loesungBild", { name: name(props, task, richtig(task)), grund: task.bild.grund }),
    };
  return {
    task: [m("k.luecke"), task.luecke.vorher, task.luecke.nachher, "", ...liste].join("\n"),
    solution: richtig(task),
  };
}

export const about = {
  task: "Eine gezeichnete Comic-Stelle. Je nach Art: den Fachbegriff zu einer nummerierten Stelle wählen, das Zusammenspiel von Bild und Text bestimmen oder sagen, was zwischen zwei Panels passiert ist.",
  answer: "Eine Auswahl.",
  correct: "Der passende Begriff, die passende Art des Zusammenspiels oder das passende Geschehen.",
  mistakes: [
    "Gedankenblase und Sprechblase verwechselt.",
    "Gedacht, Bild und Text sagen immer dasselbe.",
    "Die Lücke zwischen den Panels nicht ergänzt.",
  ],
};
