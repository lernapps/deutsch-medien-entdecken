<!-- ComicStelle, neu für E13 (lernapps/apps#1488). Alle Zeichnungen sind selbst gebaut (SVG). -->
<script setup lang="ts">
import { computed, ref, watch } from "vue";
import { STELLEN, generate, type Answer } from "./ComicStelle.ts";
import { text } from "./Quellenbaukasten.ts";
import { fuellen } from "./Zufall.ts";

const props = defineProps<{
  begriffe: {
    /** @verbatim */
    id: string;
    name: string;
    falsch: string;
  }[];
  bilder: {
    /** @verbatim */
    id: string;
    /** @verbatim */
    art: string;
    text: string;
    alt: string;
    grund: string;
  }[];
  luecken: {
    /** @verbatim */
    id: string;
    vorher: string;
    nachher: string;
    antworten: string[];
  }[];
  meldungen: {
    /** @verbatim */
    id: string;
    text: string;
  }[];
  /** @verbatim */
  art: string;
  seed: number;
  checked: boolean;
}>();
const emit = defineEmits<{ answer: [Answer | undefined] }>();

const m = (key: string) => text(props.meldungen, key);
const task = computed(() => generate(props.seed, props));
const wahl = ref<string>();
watch(
  () => props.seed,
  () => {
    wahl.value = undefined;
    emit("answer", undefined);
  },
);
function nimm(w: string): void {
  wahl.value = w;
  emit("answer", { wahl: w });
}
const name = (w: string) =>
  task.value.art === "begriffe"
    ? (props.begriffe.find((b) => b.id === w)?.name ?? w)
    : task.value.art === "zusammenspiel"
      ? m(`k.${w}`)
      : w;
const frage = computed(() =>
  task.value.art === "begriffe"
    ? fuellen(m("k.frage"), { n: task.value.nummer })
    : m(task.value.art === "zusammenspiel" ? "k.zusammen" : "k.luecke"),
);
/** Wo die Nummern stehen (x, y) je Stelle. */
const ORT: Record<string, [number, number]> = {
  panel: [14, 14],
  block: [144, 48],
  gedanke: [272, 80],
  laut: [18, 204],
  linien: [132, 244],
  sprech: [288, 218],
};
const alt = computed(
  () => `Comic-Seite mit vier Bildern. ${task.value.stellen.map((s, i) => `Nr. ${i + 1}: ${STELLEN[s]}`).join("; ")}.`,
);
</script>

<template>
  <div class="comic">
    <svg v-if="task.art === 'begriffe'" viewBox="0 0 320 320" role="img" :aria-label="alt" class="co-bild">
      <g class="co-strich">
        <rect x="4" y="4" width="152" height="152" />
        <rect x="164" y="4" width="152" height="152" />
        <rect x="4" y="164" width="152" height="152" />
        <rect x="164" y="164" width="152" height="152" />
      </g>
      <!-- Bild 1: Ella in der Küche -->
      <rect x="28" y="12" width="120" height="26" class="co-kasten" />
      <text x="88" y="30" text-anchor="middle">Spät am Abend.</text>
      <g class="co-strich">
        <circle cx="70" cy="80" r="14" />
        <path d="M70 94 v34 M70 104 l-16 14 M70 104 l16 14 M70 128 l-12 20 M70 128 l12 20" />
        <path d="M110 60 h36 v90 h-36 z M110 96 h36" />
      </g>
      <!-- Bild 2: Gedanke -->
      <g class="co-strich">
        <path
          d="M192 66 c-22 2 -26 -20 -12 -26 c-6 -18 16 -28 30 -20 c8 -12 34 -12 42 0 c14 -12 40 -4 38 12 c18 2 20 28 2 32 c-2 14 -26 18 -36 8 c-10 10 -34 8 -40 -2 c-8 6 -20 4 -24 -4 z"
        />
        <circle cx="222" cy="74" r="5" />
        <circle cx="214" cy="86" r="3" />
        <circle cx="200" cy="108" r="14" />
        <path d="M200 122 v22 M200 130 l-14 10 M200 130 l14 10" />
      </g>
      <text x="242" y="39" text-anchor="middle">Ein Joghurt</text>
      <text x="242" y="55" text-anchor="middle">wäre gut.</text>
      <!-- Bild 3: Niesen -->
      <text x="80" y="192" text-anchor="middle" class="co-laut">HATSCHI!</text>
      <g class="co-strich">
        <path d="M52 214 l64 -8 l10 94 l-64 8 z M57 246 l64 -8" />
        <path d="M128 214 h18 M130 228 h20 M132 242 h16 M40 240 h-18 M42 254 h-20" />
      </g>
      <!-- Bild 4: Gesundheit -->
      <g class="co-strich">
        <path
          d="M184 176 h108 a10 10 0 0 1 10 10 v18 a10 10 0 0 1 -10 10 h-56 l-14 20 l-2 -20 h-36 a10 10 0 0 1 -10 -10 v-18 a10 10 0 0 1 10 -10 z"
        />
        <circle cx="214" cy="252" r="14" />
        <path d="M214 266 v26 M214 274 l-14 12 M214 274 l22 2 M214 292 l-10 18 M214 292 l10 18" />
        <path d="M250 270 h18 l-3 20 h-12 z" />
      </g>
      <text x="238" y="200" text-anchor="middle">Gesundheit!</text>
      <g v-for="(s, i) in task.stellen" :key="s" class="co-nummer" :class="{ 'co-gefragt': i + 1 === task.nummer }">
        <circle :cx="ORT[s]![0]" :cy="ORT[s]![1]" r="11" />
        <text :x="ORT[s]![0]" :y="ORT[s]![1] + 5" text-anchor="middle">{{ i + 1 }}</text>
      </g>
    </svg>

    <svg
      v-else-if="task.art === 'zusammenspiel'"
      viewBox="0 0 240 220"
      role="img"
      :aria-label="`${task.bild.alt} Text: ${task.bild.text}`"
      class="co-bild co-klein"
    >
      <rect x="4" y="4" width="232" height="212" class="co-strich" />
      <rect x="12" y="10" width="216" height="28" class="co-kasten" />
      <text x="120" y="29" text-anchor="middle">{{ task.bild.text }}</text>
      <g class="co-strich">
        <template v-if="task.bild.id === 'regen'">
          <path d="M70 80 q10 -30 40 -18 q20 -22 46 0 q28 -6 22 22 q-4 14 -22 12 h-70 q-22 2 -16 -16" />
          <path d="M80 110 l-6 16 M110 110 l-6 16 M140 110 l-6 16 M165 110 l-6 16" />
          <circle cx="120" cy="140" r="14" />
          <path d="M120 154 v34 M120 164 l-16 14 M120 164 l16 14 M120 188 l-12 20 M120 188 l12 20" />
        </template>
        <template v-else-if="task.bild.id === 'hund'">
          <path
            d="M60 130 h80 v40 h-80 z M75 170 v30 M125 170 v30 M140 130 l24 -28 l22 8 l-4 16 l-22 0 l-6 18 M150 104 l-4 -18 l16 14 M60 134 l-20 -20"
          />
          <path d="M194 108 l16 -8 M196 122 h20 M194 136 l16 8" />
        </template>
        <template v-else-if="task.bild.id === 'vase'">
          <circle cx="70" cy="90" r="16" />
          <path d="M70 106 v46 M70 120 l24 20 M70 120 l-18 18 M70 152 l-14 40 M70 152 l14 40" />
          <path d="M130 190 l20 -26 l10 24 z M165 195 l18 -10 l4 14 z M190 182 l14 14 l-16 4 z" />
        </template>
        <template v-else-if="task.bild.id === 'baby'">
          <path d="M110 140 h100 l-14 46 h-72 z M118 186 l-6 14 M192 186 l6 14" />
          <circle cx="140" cy="130" r="14" />
          <path d="M135 128 l6 0 M148 128 l4 0 M154 130 q20 -6 44 10" />
          <circle cx="50" cy="96" r="20" />
          <path d="M50 116 v46 M58 96 v30 M50 162 l-12 34 M50 162 l12 34" />
          <path d="M196 80 h10 l-10 12 h10" />
        </template>
        <template v-else-if="task.bild.id === 'zimmer'">
          <path d="M20 190 h200 M30 190 l14 -34 h30 l14 34 M44 156 l-10 -16 M74 156 l12 -14" />
          <circle cx="120" cy="178" r="12" />
          <path
            d="M108 178 h24 M145 188 h34 v-12 h-34 z M150 166 h30 v-12 h-30 z M190 190 l-6 -40 l26 8 z M100 150 q18 -20 30 0 M60 110 h40 l-6 24 h-28 z"
          />
        </template>
        <template v-else>
          <circle cx="166" cy="170" r="30" />
          <circle cx="166" cy="124" r="20" />
          <path d="M154 108 h24 l-4 -18 h-16 z M160 122 h2 M172 122 h2" />
          <circle cx="68" cy="112" r="14" />
          <path
            d="M54 104 h28 l-8 -12 h-12 z M68 126 v40 M68 136 l-22 12 M68 136 l22 -22 M68 166 l-12 30 M68 166 l12 30"
          />
          <path
            d="M30 70 h6 M33 67 v6 M110 60 h6 M113 57 v6 M200 76 h6 M203 73 v6 M120 100 h6 M123 97 v6 M20 205 h200"
          />
        </template>
      </g>
    </svg>

    <div v-else class="co-luecke">
      <p class="co-panel">{{ task.luecke.vorher }}</p>
      <p class="co-zwischen" aria-hidden="true">?</p>
      <p class="co-panel">{{ task.luecke.nachher }}</p>
    </div>

    <p>
      <strong>{{ frage }}</strong>
    </p>
    <div class="co-wahl">
      <button
        v-for="w in task.wahl"
        :key="`${seed}-${w}`"
        type="button"
        class="co-knopf"
        :class="{ 'co-gewaehlt': wahl === w }"
        :aria-pressed="wahl === w"
        @click="nimm(w)"
      >
        {{ name(w) }}
      </button>
    </div>
  </div>
</template>

<style scoped>
.co-bild {
  display: block;
  width: 100%;
  max-width: 26rem;
  margin: 0 auto;
  font-size: 14px;
  fill: var(--page-text);
}
.co-klein {
  max-width: 20rem;
}
.co-strich,
.co-strich * {
  fill: none;
  stroke: var(--page-text);
  stroke-width: 2;
}
.co-kasten {
  fill: var(--page-surface);
  stroke: var(--page-text);
  stroke-width: 2;
}
.co-laut {
  font-size: 24px;
  font-weight: 900;
}
.co-nummer circle {
  fill: var(--page-surface);
  stroke: var(--page-accent);
  stroke-width: 2;
}
.co-nummer text {
  font-weight: 700;
}
.co-gefragt circle {
  fill: var(--page-accent);
}
.co-gefragt text {
  fill: var(--page-on-accent);
}
.co-panel {
  margin: 0;
  padding: 0.75rem;
  border: 3px solid var(--page-text);
}
.co-zwischen {
  margin: 0.25rem 0;
  text-align: center;
  font-weight: 900;
  font-size: 1.5rem;
}
.co-wahl {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}
.co-knopf {
  min-height: 2.75rem;
  padding: 0.3rem 0.8rem;
  border: 2px solid var(--page-border);
  border-radius: 0.4rem;
  background: var(--page-surface);
  color: var(--page-text);
  font: inherit;
  text-align: left;
  cursor: pointer;
}
.co-gewaehlt {
  border: 3px solid var(--page-accent);
  font-weight: 700;
}
</style>
