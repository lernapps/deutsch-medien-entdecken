import { expect, test } from "vite-plus/test";
import { parse } from "yaml";
import raw from "../data/ordnen.yaml?raw";
import { check, describe, generate, reason, solution, wrong, type Props } from "./Ordnen.ts";

const runden = parse(raw) as Props["runden"];
const texte: Props["texte"] = {
  frage: "Ordne.",
  hoch: "Nach oben",
  runter: "Nach unten",
  falsch: "„{karte}“ steht zu früh. {hinweis}",
  unbeantwortet: "Ordne.",
};

const vertauschungen = <T>(l: T[]): T[][] =>
  l.length <= 1
    ? [l]
    : l.flatMap((x, i) => vertauschungen([...l.slice(0, i), ...l.slice(i + 1)]).map((r) => [x, ...r]));

test("jede zulässige Vertauschung gilt als richtig, jede andere Folge als falsch", () => {
  for (const r of runden) {
    const props: Props = { runden, auswahl: r.id, texte };
    const task = generate(1, props);
    for (const folge of vertauschungen(task.saetze)) {
      const zulaessig = folge.every((id, i) => i === 0 || task.platz[folge[i - 1]!]! <= task.platz[id]!);
      expect(check(task, folge)).toBe(zulaessig);
      if (!zulaessig) expect(reason(task, folge, props)).toMatch(/zu früh/);
    }
  }
});

test("viele Startwerte: die gezeigte Folge ist nie richtig, die Lösung immer", () => {
  for (const r of runden) {
    const props: Props = { runden, auswahl: r.id, texte };
    for (let seed = 1; seed <= 100; seed++) {
      const task = generate(seed, props);
      expect(check(task, wrong(task))).toBe(false);
      expect(check(task, solution(task))).toBe(true);
      expect(describe(task, props).solution).toContain("1.");
    }
  }
});

test("Daten: Kennungen eindeutig, höchstens sechs Sätze, mindestens drei Plätze", () => {
  for (const r of runden) {
    expect(new Set(r.saetze.map((s) => s.id)).size).toBe(r.saetze.length);
    expect(r.saetze.length).toBeLessThanOrEqual(6);
    expect(new Set(r.saetze.map((s) => s.platz)).size).toBeGreaterThanOrEqual(3);
  }
});
