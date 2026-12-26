<!-- SuchSimulation, neu für E13 (lernapps/apps#1488). Erfundene Suchtreffer und Bücher, nichts wird gesendet. -->
<script setup lang="ts">
import { computed, ref, watch } from "vue";
import { generate, type Answer, type BuchArt, type TrefferArt } from "./SuchSimulation.ts";
import { text } from "./Quellenbaukasten.ts";

const props = defineProps<{
  themen: {
    /** @verbatim */
    id: string;
    frage: string;
    woerter: string[];
    zuWeit: string;
    zuEng: string;
    fuellwoerter: string[];
    nebenbei: string;
    treffer: {
      passt: { titel: string; adresse: string; vorschau: string };
      anderes: { titel: string; adresse: string; vorschau: string };
      anzeige: { titel: string; adresse: string; vorschau: string };
      allgemein: { titel: string; adresse: string; vorschau: string };
    };
    buch: {
      stichwort: string;
      seite: number;
      richtig: { titel: string; art: string; inhalt: string[]; register: string[] };
      geschichte: { titel: string; art: string; inhalt: string[]; register: string[] };
      allgemein: { titel: string; art: string; inhalt: string[]; register: string[] };
    };
    schwer?: {
      frage: string;
      woerter: string[];
      zuWeit: string;
      zuEng: string;
      fuellwoerter: string[];
      nebenbei: string;
      treffer: {
        passt: { titel: string; adresse: string; vorschau: string };
        anderes: { titel: string; adresse: string; vorschau: string };
        anzeige: { titel: string; adresse: string; vorschau: string };
        allgemein: { titel: string; adresse: string; vorschau: string };
      };
    };
  }[];
  meldungen: {
    /** @verbatim */
    id: string;
    text: string;
  }[];
  /** @verbatim */
  art: string;
  stufe?: number;
  seed: number;
  checked: boolean;
}>();
const emit = defineEmits<{ answer: [Answer | undefined] }>();

const m = (key: string) => text(props.meldungen, key);
const task = computed(() => generate(props.seed, props));
const woerter = ref<string[]>([]);
const treffer = ref<TrefferArt>();
const buch = ref<BuchArt>();
const seite = ref<number>();

watch(
  () => props.seed,
  () => {
    woerter.value = [];
    treffer.value = undefined;
    buch.value = undefined;
    seite.value = undefined;
    emit("answer", undefined);
  },
);

function wort(w: string): void {
  if (woerter.value.includes(w)) woerter.value = woerter.value.filter((x) => x !== w);
  else if (woerter.value.length < 3) woerter.value = [...woerter.value, w];
  emit("answer", woerter.value.length === 3 ? { woerter: [...woerter.value] } : undefined);
}
function nimm(a: TrefferArt): void {
  treffer.value = a;
  emit("answer", { treffer: a });
}
function waehleBuch(b: BuchArt): void {
  buch.value = b;
  seite.value = undefined;
  // Ein Buch ohne Register hat keine Seite zu wählen: Die Wahl allein ist die Antwort.
  emit("answer", task.value.seiten[b].length === 0 ? { buch: b } : undefined);
}
function waehleSeite(n: number): void {
  seite.value = n;
  if (buch.value) emit("answer", { buch: buch.value, seite: n });
}
const gewaehlt = computed(() => (buch.value ? task.value.thema.buch[buch.value] : undefined));
</script>

<template>
  <div class="suche">
    <p>
      {{ m("s.frage") }} <strong>{{ task.thema.frage }}</strong>
    </p>

    <template v-if="task.art === 'suchwoerter'">
      <p>{{ m("s.woerter") }}</p>
      <p class="su-feld" role="status">
        {{ m("s.feld") }} <strong>{{ woerter.join(" ") || m("s.leer") }}</strong>
      </p>
      <div class="su-zeile">
        <button
          v-for="w in task.karten"
          :key="`${seed}-${w}`"
          type="button"
          class="su-knopf"
          :class="{ 'su-gewaehlt': woerter.includes(w) }"
          :aria-pressed="woerter.includes(w)"
          @click="wort(w)"
        >
          {{ w }}
        </button>
      </div>
    </template>

    <template v-else-if="task.art === 'treffer'">
      <p>{{ m("s.treffer") }}</p>
      <ul class="su-liste">
        <li v-for="a in task.treffer" :key="`${seed}-${a}`">
          <label class="su-treffer" :class="{ 'su-gewaehlt': treffer === a }">
            <input type="radio" :name="`treffer-${seed}`" :checked="treffer === a" @change="nimm(a)" />
            <span class="su-inhalt">
              <span v-if="a === 'anzeige'" class="su-anzeige">{{ m("s.anzeige") }}</span>
              <strong class="su-titel">{{ task.thema.treffer[a].titel }}</strong>
              <span class="su-adresse">{{ task.thema.treffer[a].adresse }}</span>
              <span>{{ task.thema.treffer[a].vorschau }}</span>
            </span>
          </label>
        </li>
      </ul>
    </template>

    <template v-else>
      <p>{{ m("s.buecher") }}</p>
      <div class="su-zeile">
        <button
          v-for="b in task.buecher"
          :key="`${seed}-${b}`"
          type="button"
          class="su-knopf su-ruecken"
          :class="{ 'su-gewaehlt': buch === b }"
          :aria-pressed="buch === b"
          @click="waehleBuch(b)"
        >
          {{ task.thema.buch[b].titel }}
          <small>{{ task.thema.buch[b].art }}</small>
        </button>
      </div>
      <div v-if="gewaehlt" class="su-buch">
        <p>
          <strong>{{ m("s.inhalt") }}</strong>
        </p>
        <ul>
          <li v-for="k in gewaehlt.inhalt" :key="k">{{ k }}</li>
        </ul>
        <p>
          <strong>{{ m("s.register") }}</strong>
        </p>
        <ul v-if="gewaehlt.register.length">
          <li v-for="r in gewaehlt.register" :key="r">{{ r }}</li>
        </ul>
        <p v-else>{{ m("s.kein") }}</p>
        <p v-if="task.seiten[buch!].length">{{ m("s.seite") }}</p>
        <div class="su-zeile">
          <button
            v-for="n in task.seiten[buch!]"
            :key="`${seed}-${n}`"
            type="button"
            class="su-knopf"
            :class="{ 'su-gewaehlt': seite === n }"
            :aria-pressed="seite === n"
            @click="waehleSeite(n)"
          >
            {{ m("s.seiteWort") }} {{ n }}
          </button>
        </div>
      </div>
    </template>
  </div>
</template>

<style scoped>
.su-zeile {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin: 0.5rem 0;
}
.su-knopf {
  min-height: 2.75rem;
  padding: 0 0.8rem;
  border: 2px solid var(--page-border);
  border-radius: 0.4rem;
  background: var(--page-surface);
  color: var(--page-text);
  font: inherit;
  cursor: pointer;
}
.su-ruecken {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  padding: 0.4rem 0.8rem;
}
.su-gewaehlt {
  border: 3px solid var(--page-accent);
  font-weight: 700;
}
.su-feld {
  padding: 0.5rem 0.75rem;
  border: 2px solid var(--page-border);
  border-radius: 1.5rem;
}
.su-liste {
  padding: 0;
  list-style: none;
}
.su-treffer {
  display: flex;
  gap: 0.6rem;
  margin: 0.5rem 0;
  padding: 0.5rem 0.75rem;
  border: 2px solid var(--page-border);
  border-radius: 0.4rem;
  cursor: pointer;
}
.su-inhalt {
  display: flex;
  flex-direction: column;
  min-width: 0;
  overflow-wrap: anywhere;
}
.su-anzeige {
  align-self: flex-start;
  padding: 0 0.3rem;
  border: 2px solid var(--page-text);
  border-radius: 0.2rem;
  font-weight: 700;
}
.su-adresse {
  font-size: 0.9em;
  opacity: 0.85;
}
.su-buch {
  padding: 0.25rem 0.75rem;
  border-left: 4px solid var(--page-border);
}
</style>
