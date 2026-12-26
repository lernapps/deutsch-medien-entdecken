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

test("Stufe 2: zwei Bedingungen, ein halber Treffer ist falsch und wird so benannt", () => {
  for (const t of basis.themen) {
    const s = t.schwer!;
    expect(s.woerter).toHaveLength(3);
    for (const w of s.woerter.slice(1)) expect(s.frage).not.toContain(w);
    for (const w of s.fuellwoerter) expect(s.frage).toContain(w);
  }
  for (const art of ["suchwoerter", "treffer"]) {
    const props: Props = { ...basis, art, stufe: 2 };
    for (let seed = 1; seed <= 200; seed++) {
      const task = generate(seed, props);
      expect(check(task, solution(task))).toBe(true);
      expect(check(task, wrong(task))).toBe(false);
      expect(reason(task, wrong(task), props)).not.toMatch(/[{}]|^r\./);
    }
  }
  const props: Props = { ...basis, art: "treffer", stufe: 2 };
  expect(reason(generate(1, props), { treffer: "anderes" }, props)).toContain("zwei Bedingungen");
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
