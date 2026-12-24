import { expect, test } from "vite-plus/test";
import { parse } from "yaml";
import begriffeRaw from "../data/comicbegriffe.yaml?raw";
import bilderRaw from "../data/comicbilder.yaml?raw";
import lueckenRaw from "../data/comicluecken.yaml?raw";
import meldungenRaw from "../data/meldungen.yaml?raw";
import { STELLEN, check, describe, generate, reason, solution, wrong, type Props } from "./ComicStelle.ts";

const basis = {
  begriffe: parse(begriffeRaw) as Props["begriffe"],
  bilder: parse(bilderRaw) as Props["bilder"],
  luecken: parse(lueckenRaw) as Props["luecken"],
  meldungen: parse(meldungenRaw) as Props["meldungen"],
};

test("jede Art: Lösung richtig, falsche falsch, Rückmeldung nennt die Lösung nicht", () => {
  for (const art of ["begriffe", "zusammenspiel", "luecke"]) {
    const props: Props = { ...basis, art };
    for (let seed = 1; seed <= 300; seed++) {
      const task = generate(seed, props);
      expect(check(task, solution(task))).toBe(true);
      expect(check(task, wrong(task))).toBe(false);
      expect(check(task, undefined)).toBe(false);
      expect(reason(task, wrong(task), props)).toBeTruthy();
      expect(describe(task, props).solution).not.toMatch(/[{}]/);
    }
  }
});

test("jeder Begriff hat eine Stelle; jedes Zusammenspiel hat Bilder", () => {
  expect(basis.begriffe.map((b) => b.id).sort()).toEqual(Object.keys(STELLEN).sort());
  expect(new Set(basis.bilder.map((b) => b.art)).size).toBe(3);
});
