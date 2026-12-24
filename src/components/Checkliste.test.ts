// K-02 an der simulierten Quelle (K-11): viele Seeds, jeder Mangel findbar, Lösung richtig.
import { expect, test } from "vite-plus/test";
import { parse } from "yaml";
import fragenRaw from "../data/checkfragen.yaml?raw";
import typenRaw from "../data/quellentypen.yaml?raw";
import themenRaw from "../data/quellenthemen.yaml?raw";
import meldungenRaw from "../data/meldungen.yaml?raw";
import { check, describe, generate, reason, solution, wrong, type Frage, type Props } from "./Checkliste.ts";
import type { Quellentyp, Text, Thema } from "./Quellenbaukasten.ts";

const props: Props = {
  fragen: parse(fragenRaw) as Frage[],
  themen: parse(themenRaw) as Thema[],
  quellentypen: parse(typenRaw) as Quellentyp[],
  meldungen: parse(meldungenRaw) as Text[],
  bisKapitel: 5,
  typen: "seite,beitrag",
};

test("ein bis drei Mängel, jede Stelle zählt, Rückmeldung ohne Klammern", () => {
  const fehlt: Record<string, number> = {};
  for (let seed = 1; seed <= 400; seed++) {
    const task = generate(seed, props);
    const n = Object.keys(task.maengel).length;
    expect(n).toBeGreaterThan(0);
    expect(n).toBeLessThan(4);
    for (const f of Object.keys(task.maengel)) fehlt[f] = (fehlt[f] ?? 0) + 1;
    expect(check(task, solution(task))).toBe(true);
    expect(check(task, wrong(task))).toBe(false);
    expect(reason(task, wrong(task), props)).toMatch(/nicht erfüllt/);
    expect(reason(task, wrong(task), props)).not.toMatch(/[{}]/);
    for (const [f, orte] of Object.entries(task.maengel)) {
      for (const stelle of orte)
        expect(check(task, { ...solution(task), [f]: { urteil: "nicht-erfuellt", stelle } })).toBe(true);
    }
    if (task.maengel["treffer"]) expect(task.suchfrage).not.toBe(task.quelle.frage);
    expect(describe(task, props).task).toContain(task.suchfrage);
  }
  for (const f of ["treffer", "wer", "wann", "wozu", "belege"]) expect(fehlt[f]).toBeGreaterThan(80);
});
