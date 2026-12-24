<!-- Medientag, neu für E13 (lernapps/apps#1488): ein eigener Tag mit Medien, nur aus vorgegebenen Antworten. Eine
Anzeige ohne Antwort an die App: nichts wird bewertet, gespeichert oder gesendet, beim Neuladen ist alles leer. -->
<script setup lang="ts">
import { computed, ref, useId } from "vue";
import { fuellen } from "./Zufall.ts";

const props = defineProps<{
  /** Die Auswahlen und Texte (src/data/medientag.yaml). */
  tag: {
    medien: string[];
    dauern: string[];
    zwecke: string[];
    gefuehle: string[];
    texte: {
      /** @verbatim */
      id: string;
      text: string;
    }[];
  }[];
}>();

const tag = computed(() => props.tag[0]!);

const m = (key: string) => tag.value.texte.find((x) => x.id === key)?.text ?? key;
const name = useId();
type Eintrag = { medium: string; dauer: string; zweck: string; gefuehl: string };
const leer = (): Eintrag => ({ medium: "", dauer: "", zweck: "", gefuehl: "" });
const eintraege = ref<Eintrag[]>([leer()]);
const fertig = computed(() => eintraege.value.filter((e) => e.medium && e.dauer && e.zweck && e.gefuehl));
const zusammen = computed(() => {
  const zaehle = (w: keyof Eintrag) =>
    [...new Set(fertig.value.map((e) => e[w]))]
      .map((v) => `${v} (${fertig.value.filter((e) => e[w] === v).length})`)
      .join(", ");
  return {
    anzahl: fuellen(m(fertig.value.length === 1 ? "m.eins" : "m.viele"), { n: fertig.value.length }),
    zwecke: zaehle("zweck"),
    gefuehle: zaehle("gefuehl"),
  };
});
const felder: [keyof Eintrag, "medien" | "dauern" | "zwecke" | "gefuehle", string][] = [
  ["medium", "medien", "m.medium"],
  ["dauer", "dauern", "m.dauer"],
  ["zweck", "zwecke", "m.zweck"],
  ["gefuehl", "gefuehle", "m.gefuehl"],
];
</script>

<template>
  <div class="medientag">
    <p>{{ m("m.auftrag") }}</p>
    <fieldset v-for="(e, i) in eintraege" :key="i" class="mt-eintrag">
      <legend>{{ fuellen(m("m.eintrag"), { n: i + 1 }) }}</legend>
      <label v-for="[feld, liste, wort] in felder" :key="feld" class="mt-feld" :for="`${name}-${i}-${feld}`">
        <span>{{ m(wort) }}</span>
        <select :id="`${name}-${i}-${feld}`" v-model="e[feld]">
          <option value="">{{ m("m.waehlen") }}</option>
          <option v-for="o in tag[liste]" :key="o" :value="o">{{ o }}</option>
        </select>
      </label>
    </fieldset>
    <p class="mt-zeile">
      <button v-if="eintraege.length < 4" type="button" class="mt-knopf" @click="eintraege.push(leer())">
        {{ m("m.mehr") }}
      </button>
      <button type="button" class="mt-knopf" @click="eintraege = [leer()]">{{ m("m.leeren") }}</button>
    </p>
    <div role="status" class="mt-summe">
      <p>{{ zusammen.anzahl }}</p>
      <template v-if="fertig.length">
        <p>{{ m("m.zwecke") }} {{ zusammen.zwecke }}</p>
        <p>{{ m("m.gefuehle") }} {{ zusammen.gefuehle }}</p>
      </template>
    </div>
  </div>
</template>

<style scoped>
.mt-eintrag {
  margin: 0.75rem 0;
  padding: 0.5rem 0.75rem;
  border: 0;
  border-left: 4px solid var(--page-border);
  min-width: 0;
}
.mt-feld {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  margin-top: 0.4rem;
}
.mt-feld select {
  min-height: 2.75rem;
  max-width: 100%;
  font: inherit;
}
.mt-zeile {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}
.mt-knopf {
  min-height: 2.75rem;
  padding: 0 0.8rem;
  border: 2px solid var(--page-border);
  border-radius: 0.4rem;
  background: var(--page-surface);
  color: var(--page-text);
  font: inherit;
  cursor: pointer;
}
</style>
