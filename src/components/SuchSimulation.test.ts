import { expect, test } from "vite-plus/test";
import { parse } from "yaml";
import themenRaw from "../data/suchthemen.yaml?raw";
import meldungenRaw from "../data/meldungen.yaml?raw";
import { check, describe, generate, reason, solution, wrong, type Props, type Suchthema } from "./SuchSimulation.ts";
import type { Text } from "./Quellenbaukasten.ts";

const basis = { themen: parse(themenRaw) as Suchthema[], meldungen: parse(meldungenRaw) as Text[] };

test("jede Art: Lösung richtig, typische Fehler falsch, Rückmeldung ohne Lösung", () => {
  for (const art of ["suchwoerter", "treffer", "bibliothek"]) {
    const props: Props = { ...basis, art };
    for (let seed = 1; seed <= 200; seed++) {
      const task = generate(seed, props);
      expect(check(task, solution(task))).toBe(true);
      expect(check(task, wrong(task))).toBe(false);
      expect(check(task, undefined)).toBe(false);
      const r = reason(task, wrong(task), props)!;
      expect(r).not.toMatch(/[{}]|^r\./);
      expect(describe(task, props).solution).not.toMatch(/[{}]/);
    }
  }
});

test("die Seite aus dem Register ist eine der angebotenen Seiten", () => {
  for (const t of basis.themen) {
    expect(t.buch.richtig.register).toContain(`${t.buch.stichwort} ${t.buch.seite}`);
    expect(t.woerter).toHaveLength(3);
    // Die Frage sagt es in eigenen Worten: Außer dem Tier steht kein Suchwort wörtlich darin.
    for (const w of t.woerter.slice(1)) expect(t.frage).not.toContain(w);
    for (const w of t.fuellwoerter) expect(t.frage).toContain(w);
    for (const w of [t.zuWeit, t.zuEng, t.nebenbei]) expect(t.frage).not.toContain(w);
  }
});
