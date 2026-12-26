// SuchSimulation (neu für E13, lernapps/apps#1488): Suchwörter wählen, Treffer wählen, im Buch nachschlagen.
// Alles erfunden, nichts wird gesendet oder geladen.
import { text, type Text } from "./Quellenbaukasten.ts";
import { anders, fuellen, zufall } from "./Zufall.ts";

export type Art = "suchwoerter" | "treffer" | "bibliothek";
export type TrefferArt = "passt" | "anderes" | "anzeige" | "allgemein";
export type BuchArt = "richtig" | "geschichte" | "allgemein";

export interface Treffer {
  titel: string;
  adresse: string;
  vorschau: string;
}
export interface Buch {
  titel: string;
  art: string;
  inhalt: string[];
  register: string[];
}
export interface Suchthema {
  /** @verbatim */
  id: string;
  frage: string;
  woerter: string[];
  zuWeit: string;
  zuEng: string;
  fuellwoerter: string[];
  nebenbei: string;
  treffer: {
    passt: Treffer;
    anderes: Treffer;
    anzeige: Treffer;
    allgemein: Treffer;
  };
  buch: {
    stichwort: string;
    seite: number;
    richtig: Buch;
    geschichte: Buch;
    allgemein: Buch;
  };
  /** Zweite Stufe: eine Frage mit zwei Bedingungen. anderes und allgemein erfüllen je nur eine. */
  schwer?: {
    frage: string;
    woerter: string[];
    zuWeit: string;
    zuEng: string;
    fuellwoerter: string[];
    nebenbei: string;
    treffer: Suchthema["treffer"];
  };
}

export interface Props {
  themen: Suchthema[];
  meldungen: Text[];
  /** @verbatim */
  art: string;
  stufe?: number | undefined;
}

export interface Task {
  art: Art;
  thema: Suchthema;
  /** suchwoerter: gemischte Wortkarten. */
  karten: string[];
  /** treffer und bibliothek: gemischte Reihenfolge. */
  treffer: TrefferArt[];
  buecher: BuchArt[];
  /** bibliothek: angebotene Seitenzahlen je Buch, aus seinem Register. */
  seiten: Record<BuchArt, number[]>;
}

export type Answer = { woerter?: string[]; treffer?: string; buch?: string; seite?: number | string };

const zahlen = (b: Buch): number[] => b.register.map((r) => Number(r.match(/\d+$/)?.[0])).filter((n) => n > 0);

export function generate(seed: number, props: Props): Task {
  const next = zufall(seed);
  next();
  const basis = props.themen[Math.floor(next() * props.themen.length)] as Suchthema;
  const thema = props.stufe === 2 ? { ...basis, ...basis.schwer } : basis;
  const art = props.art as Art;
  const karten = anders([...thema.woerter, thema.zuWeit, thema.zuEng, thema.nebenbei, ...thema.fuellwoerter], next);
  const treffer = anders<TrefferArt>(["passt", "anderes", "anzeige", "allgemein"], next);
  const buecher = anders<BuchArt>(["richtig", "geschichte", "allgemein"], next);
  const von = (b: BuchArt): number[] => [...new Set(zahlen(thema.buch[b]))].sort((x, y) => x - y);
  const seiten = { richtig: von("richtig"), geschichte: von("geschichte"), allgemein: von("allgemein") };
  return { art, thema, karten, treffer, buecher, seiten };
}

const gleich = (a: string[], b: string[]): boolean => a.length === b.length && b.every((x) => a.includes(x));

export function check(task: Task, answer: Answer | undefined): boolean {
  if (!answer) return false;
  if (task.art === "suchwoerter") return !!answer.woerter && gleich(answer.woerter, task.thema.woerter);
  if (task.art === "treffer") return answer.treffer === "passt";
  return answer.buch === "richtig" && Number(answer.seite) === task.thema.buch.seite;
}

export function solution(task: Task): Answer {
  if (task.art === "suchwoerter") return { woerter: [...task.thema.woerter] };
  if (task.art === "treffer") return { treffer: "passt" };
  return { buch: "richtig", seite: task.thema.buch.seite };
}

/** Die typische falsche Antwort. */
export function wrong(task: Task): Answer {
  const t = task.thema;
  if (task.art === "suchwoerter") return { woerter: [t.woerter[0] as string, t.zuWeit, t.fuellwoerter[0] as string] };
  if (task.art === "treffer") return { treffer: "anzeige" };
  return { buch: "allgemein", seite: task.seiten.allgemein[0] as number };
}

export function reason(task: Task, answer: Answer | undefined, props: Props, _lang?: string): string | undefined {
  if (!answer || check(task, answer)) return undefined;
  const m = (id: string, werte: Record<string, string> = {}) => fuellen(text(props.meldungen, id), werte);
  const t = task.thema;
  if (task.art === "suchwoerter") {
    const w = answer.woerter ?? [];
    const fuell = w.find((x) => t.fuellwoerter.includes(x));
    if (fuell) return m("r.s.fuell", { wort: fuell });
    if (w.includes(t.zuWeit)) return m("r.s.weit", { wort: t.zuWeit });
    if (w.includes(t.zuEng)) return m("r.s.eng", { wort: t.zuEng });
    if (w.includes(t.nebenbei)) return m("r.s.neben", { wort: t.nebenbei });
    return m("r.s.fehlt");
  }
  if (task.art === "treffer") {
    const halb = props.stufe === 2 && (answer.treffer === "anderes" || answer.treffer === "allgemein");
    return answer.treffer ? m(halb ? "r.s.halb" : `r.s.${answer.treffer}`) : undefined;
  }
  if (answer.buch === "geschichte") return m("r.s.geschichte");
  if (answer.buch === "allgemein") return m("r.s.keinStichwort");
  return m("r.s.falscheSeite");
}

export const unanswered = (props: Props, _lang?: string): string => text(props.meldungen, "r.s.unbeantwortet");

export function describe(task: Task, props: Props, _lang?: string): { task: string; solution: string } {
  const m = (id: string, werte: Record<string, string | number> = {}) => fuellen(text(props.meldungen, id), werte);
  const t = task.thema;
  const frage = `${m("s.frage")} ${t.frage}`;
  if (task.art === "suchwoerter")
    return {
      task: [m("s.woerter"), frage, "", ...task.karten.map((k) => `- ${k}`)].join("\n"),
      solution: m("s.loesungWoerter", { woerter: t.woerter.join(", ") }),
    };
  if (task.art === "treffer")
    return {
      task: [
        m("s.treffer"),
        frage,
        "",
        ...task.treffer.map((a) => {
          const h = t.treffer[a];
          return `- ${a === "anzeige" ? `${m("s.anzeige")}: ` : ""}${h.titel} (${h.adresse}): ${h.vorschau}`;
        }),
      ].join("\n"),
      solution: m("s.loesungTreffer", { titel: t.treffer.passt.titel }),
    };
  return {
    task: [
      m("s.buecher"),
      frage,
      "",
      ...task.buecher.map((b) => {
        const x = t.buch[b];
        return `- ${x.titel} (${x.art}). ${m("s.inhalt")}: ${x.inhalt.join("; ")}. ${
          x.register.length ? `${m("s.register")}: ${x.register.join(", ")}` : m("s.kein")
        }`;
      }),
    ].join("\n"),
    solution: m("s.loesungBuch", {
      titel: t.buch.richtig.titel,
      stichwort: t.buch.stichwort,
      seite: t.buch.seite,
    }),
  };
}

export const about = {
  task: "Eine Suchfrage. Je nach Art: drei Suchwörter aus Wortkarten wählen, den passenden Treffer wählen oder Buch und Seite aus Inhaltsverzeichnis und Register wählen.",
  answer: "Die gewählten Wörter, der Treffer oder Buch und Seite.",
  correct:
    "Genau die drei Suchwörter, die das Gesuchte nennen (nicht wörtlich die Wörter der Frage), der passende Treffer oder das Sachbuch mit der Seite aus dem Register.",
  mistakes: [
    "Füllwörter, ein zu weites, zu enges oder nebensächliches Wort in die Suche geschrieben.",
    "Die Anzeige oder einen Treffer zu einer anderen Frage gewählt.",
    "Bei zwei Bedingungen einen Treffer gewählt, der nur eine erfüllt.",
    "Eine Geschichte statt eines Sachbuchs genommen.",
  ],
};
