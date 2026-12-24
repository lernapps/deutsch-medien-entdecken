// Medientag: nur feste Auswahlen, keine identifizierenden Angaben, nichts wird gespeichert oder gesendet.
import { expect, test } from "vite-plus/test";
import { parse } from "yaml";
import raw from "../data/medientag.yaml?raw";
import quelle from "./Medientag.vue?raw";

test("Daten: feste Auswahlen und alle Texte vorhanden", () => {
  const [tag] = parse(raw) as { [k: string]: unknown[] }[];
  for (const k of ["medien", "dauern", "zwecke", "gefuehle"]) expect(tag![k]!.length).toBeGreaterThan(2);
  const ids = (tag!["texte"] as { id: string }[]).map((t) => t.id);
  for (const id of quelle.match(/"m\.[a-z]+"/g)!) expect(ids).toContain(id.slice(1, -1));
});

test("kein Freitextfeld, kein Speicher, kein Netz", () => {
  expect(quelle).not.toMatch(/<input|<textarea|localStorage|sessionStorage|fetch\(|XMLHttpRequest|sendBeacon/);
});
