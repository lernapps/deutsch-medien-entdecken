// K-02: Die Liste wächst um eine Frage je Stufe.
import { expect, test } from "vite-plus/test";
import { parse } from "yaml";
import checkfragen from "../data/checkfragen.yaml?raw";

const fragen = parse(checkfragen) as { nr: number; kapitel: number; text: string; hinweis: string }[];

test("die Liste wächst um eine Frage je Stufe", () => {
  expect(fragen.map((f) => f.nr)).toEqual([1, 2, 3, 4, 5]);
  for (let k = 1; k <= 5; k++) expect(fragen.filter((f) => f.kapitel <= k).length).toBe(k);
  for (const f of fragen) expect(f.hinweis.length).toBeGreaterThan(10);
});
