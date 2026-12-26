// Die Länge darf die Lösung nicht verraten: Antworten einer Frage sind etwa gleich lang,
// und die richtige ist über die ganze App nicht auffällig oft die längste oder die kürzeste.
import { expect, test } from "vite-plus/test";
import { parse } from "yaml";
import suchRaw from "../data/suchthemen.yaml?raw";
import type { Suchthema } from "./SuchSimulation.ts";

const seiten = import.meta.glob("../*/*.yaml", { query: "?raw", import: "default", eager: true }) as Record<
  string,
  string
>;

interface Frage {
  wo: string;
  art: string;
  optionen: { text: string; correct: boolean }[];
}

function fragen(o: unknown, wo: string, out: Frage[] = []): Frage[] {
  if (!o || typeof o !== "object") return out;
  const b = o as { id?: string; type?: string; options?: Frage["optionen"] };
  if (b.options) out.push({ wo: `${wo}#${b.id}`, art: b.type ?? "", optionen: b.options });
  for (const x of Object.values(o)) fragen(x, wo, out);
  return out;
}

const alle = Object.entries(seiten).flatMap(([wo, roh]) => fragen(parse(roh), wo));

test("Antworten einer Frage sind etwa gleich lang", () => {
  expect(alle.length).toBeGreaterThan(30);
  const zuVerschieden = alle.filter(({ optionen }) => {
    const l = optionen.map((o) => o.text.length);
    return Math.max(...l) - Math.min(...l) > 8;
  });
  expect(zuVerschieden.map((f) => f.wo)).toEqual([]);
});

test("die richtige Antwort ist nicht systematisch die längste oder die kürzeste", () => {
  const eine = alle.filter((f) => f.art === "single-choice");
  const anteil = (passt: (richtig: number, falsch: number[]) => boolean) =>
    eine.filter(({ optionen }) =>
      passt(
        optionen.find((o) => o.correct)!.text.length,
        optionen.filter((o) => !o.correct).map((o) => o.text.length),
      ),
    ).length / eine.length;
  expect(anteil((r, f) => r > Math.max(...f))).toBeLessThanOrEqual(0.4);
  expect(anteil((r, f) => r < Math.min(...f))).toBeLessThanOrEqual(0.4);
});

test("Suchtreffer: die Länge verrät den passenden nicht", () => {
  const themen = parse(suchRaw) as Suchthema[];
  const listen = themen.flatMap((t) => [t.treffer, t.schwer!.treffer]);
  const l = (h: { titel: string; vorschau: string }) => h.titel.length + h.vorschau.length;
  // Rang des passenden Treffers nach Länge (0 = längster): Er streut, kein Rang kommt in mehr als der Hälfte vor.
  const raenge = listen.map((t) => [t.anderes, t.anzeige, t.allgemein].filter((h) => l(h) > l(t.passt)).length);
  for (const rang of [0, 1, 2, 3])
    expect(raenge.filter((r) => r === rang).length / listen.length).toBeLessThanOrEqual(0.5);
  expect(raenge).toContain(0);
});

test("Antworten einer Frage sind gleich abgeschlossen: alle mit oder alle ohne Satzzeichen", () => {
  const punkt = (t: string) => /[.!?]$/.test(t.replace(/[)“]+$/, ""));
  expect(alle.filter(({ optionen }) => new Set(optionen.map((o) => punkt(o.text))).size > 1).map((f) => f.wo)).toEqual(
    [],
  );
});
