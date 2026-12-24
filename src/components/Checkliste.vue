<!-- K-02 Wachsende Checkliste, Modus pruefen. Zuerst gebaut in lernapps/deutsch-satzzeichen, kopiert aus der Fassung in
lernapps/deutsch-vortragen-und-szenen-spielen (work, 1147714). Neu für E13 (lernapps/apps#1488): Prüfgegenstand
„simulierte Quelle“ (K-11) statt Notizen. -->
<script setup lang="ts">
import { computed, ref, watch } from "vue";
import QuelleAnzeige from "./QuelleAnzeige.vue";
import { generate, type Answer, type Urteil } from "./Checkliste.ts";
import { text, type Rolle } from "./Quellenbaukasten.ts";

const props = defineProps<{
  fragen: {
    /** @verbatim */
    id: string;
    nr: number;
    text: string;
    textFremd?: string;
    kapitel: number;
    hinweis: string;
  }[];
  themen: {
    /** @verbatim */
    id: string;
    frage: string;
    zeitkritisch: boolean;
    /** @verbatim */
    adresse: string;
    titelInfo: string;
    titelSpass: string;
    titelVerkauf: string;
    titelMeinung: string;
    info: string;
    spass: string;
    meinung: string;
    werbung: string;
    beleg: string;
    vage: string;
    fachName: string;
    fachRolle: string;
    ohneName: string;
    ohneRolle: string;
    fachGrund: string;
    ohneGrund: string;
    fachName2: string;
    ohneName2: string;
  }[];
  quellentypen: {
    /** @verbatim */
    id: string;
    name: string;
    adresse: boolean;
    datumWort: string;
    impressumWort: string;
    autorLeer: string;
    fussLeer: string;
    fussFest?: string;
    stellen: {
      /** @verbatim */
      rolle: string;
      name: string;
    }[];
  }[];
  meldungen: {
    /** @verbatim */
    id: string;
    text: string;
  }[];
  bisKapitel: number;
  /** @verbatim */
  typen?: string;
  seed: number;
  checked: boolean;
}>();
const emit = defineEmits<{ answer: [Answer | undefined] }>();

const m = (key: string) => text(props.meldungen, key);
const task = computed(() => generate(props.seed, props));
const urteile = ref<Record<string, Urteil>>({});
const zeigt = ref<string>();

watch(
  () => props.seed,
  () => {
    urteile.value = {};
    zeigt.value = undefined;
    emit("answer", undefined);
  },
);

function melde(): void {
  const alle = task.value.fragen.every((f) => {
    const u = urteile.value[f.id];
    return !!u && (u.urteil === "erfuellt" || typeof u.stelle === "string");
  });
  emit("answer", alle ? { ...urteile.value } : undefined);
}
function waehle(id: string, urteil: Urteil["urteil"]): void {
  urteile.value = {
    ...urteile.value,
    [id]: urteil === "erfuellt" ? { urteil } : { urteil, stelle: urteile.value[id]?.stelle },
  };
  zeigt.value = urteil === "nicht-erfuellt" ? id : zeigt.value === id ? undefined : zeigt.value;
  melde();
}
function setze(rolle: string): void {
  const id = zeigt.value;
  if (!id) return;
  urteile.value = { ...urteile.value, [id]: { urteil: "nicht-erfuellt", stelle: rolle as Rolle } };
  zeigt.value = undefined;
  melde();
}
const stellenName = (r: string | undefined) => task.value.quelle.stellen.find((s) => s.rolle === r)?.name;
</script>

<template>
  <div class="checkliste">
    <p class="cl-auftrag">{{ m("c.auftrag") }}</p>
    <p>
      {{ m("q.suchfrage") }} <strong>{{ task.suchfrage }}</strong>
    </p>
    <QuelleAnzeige
      :key="seed"
      :name="m('q.quelle')"
      :typ="task.quelle.typName"
      :adresse="task.quelle.adresse ?? ''"
      :adresse-text="m('q.adresse')"
      :stellen="task.quelle.stellen"
      :werbung-text="m('q.werbung')"
      :kaufen-text="m('q.kaufen')"
      :waehlbar="!!zeigt"
      @stelle="setze"
    />
    <p v-if="zeigt" role="status">
      <strong>{{ m("q.tippen") }}</strong>
    </p>
    <fieldset v-for="f in task.fragen" :key="`${seed}-${f.id}`" class="cl-pruefen">
      <legend>
        <strong>{{ f.nr }}.</strong> {{ f.text }}
      </legend>
      <div class="cl-zeile">
        <label
          v-for="u in ['erfuellt', 'nicht-erfuellt'] as const"
          :key="u"
          class="cl-urteil"
          :class="{ 'cl-gewaehlt': urteile[f.id]?.urteil === u }"
        >
          <input
            type="radio"
            :name="`urteil-${seed}-${f.id}`"
            :checked="urteile[f.id]?.urteil === u"
            @change="waehle(f.id, u)"
          />
          {{ m(u === "erfuellt" ? "c.erfuellt" : "c.nicht") }}
        </label>
      </div>
      <p v-if="urteile[f.id]?.urteil === 'nicht-erfuellt'" class="cl-zeile">
        {{ m("q.stelle") }} <strong>{{ stellenName(urteile[f.id]?.stelle) ?? m("q.keineStelle") }}</strong>
        <button type="button" class="cl-urteil" :aria-pressed="zeigt === f.id" @click="zeigt = f.id">
          {{ m("q.zeigen") }}
        </button>
      </p>
    </fieldset>
  </div>
</template>

<style scoped>
.cl-auftrag {
  font-weight: 700;
}
.cl-pruefen {
  margin: 0.75rem 0;
  padding: 0.5rem 0.75rem;
  border: 0;
  border-left: 4px solid var(--page-border);
  min-width: 0;
}
.cl-pruefen legend {
  padding: 0;
}
.cl-zeile {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem;
  margin-top: 0.4rem;
}
.cl-urteil {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  min-height: 2.75rem;
  padding: 0 0.8rem;
  border: 2px solid var(--page-border);
  border-radius: 0.4rem;
  background: var(--page-surface);
  color: var(--page-text);
  font: inherit;
  cursor: pointer;
}
.cl-gewaehlt {
  border: 3px solid var(--page-accent);
  font-weight: 700;
}
</style>
