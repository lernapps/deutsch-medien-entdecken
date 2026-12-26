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
    gesprochen?: boolean;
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
      <text x="242" y="34" text-anchor="middle">Ein Joghurt</text>
      <text x="242" y="49" text-anchor="middle">wäre jetzt</text>
      <text x="242" y="64" text-anchor="middle">gut.</text>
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
      <path
        v-if="task.bild.gesprochen"
        d="M20 10 h200 a8 8 0 0 1 8 8 v12 a8 8 0 0 1 -8 8 h-138 l-14 16 v-16 h-48 a8 8 0 0 1 -8 -8 v-12 a8 8 0 0 1 8 -8 z"
        class="co-strich"
      />
      <rect v-else x="12" y="10" width="216" height="28" class="co-kasten" />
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
          <path d="M112 196 h118 M134 194 q-16 -20 0 -40 l8 -6 v-10 M150 140 v8 l6 6 l-6 8 l10 8 l-8 10 l10 8" />
          <path d="M172 196 l12 -30 l16 12 q4 12 -6 18 M204 188 l18 -8 l4 14 z" />
          <path d="M122 196 q-4 -16 -22 -18 M100 178 m-7 0 a7 7 0 1 0 14 0 a7 7 0 1 0 -14 0" />
        </template>
        <template v-else-if="task.bild.id === 'baby'">
          <path d="M110 140 h100 l-14 46 h-72 z M118 186 l-6 14 M192 186 l6 14" />
          <circle cx="140" cy="130" r="14" />
          <path d="M135 128 l6 0 M148 128 l4 0 M154 130 q20 -6 44 10" />
          <circle cx="50" cy="96" r="20" />
          <path d="M42 90 h2 M56 90 h2 M50 116 l34 22 l-26 -12 l-6 -12 v-12" />
          <path d="M50 116 v46 M58 96 v30 M50 162 l-12 34 M50 162 l12 34" />
          <path d="M196 80 h10 l-10 12 h10" />
        </template>
        <template v-else-if="task.bild.id === 'zimmer'">
          <circle cx="70" cy="70" r="14" />
          <path d="M70 84 v34 M70 94 l-18 12 M70 94 l18 12 M70 118 l-12 20 M70 118 l12 20" />
          <path d="M20 196 h200" />
          <path d="M26 196 v-60 M26 160 h70 v36 M26 150 h24 v10" />
          <path d="M34 146 q16 -22 30 0 q14 -20 30 10 l6 26" />
          <path d="M112 196 v-22 h16 v10 h16 v12 z M150 196 v-18 l-10 -4 l6 -12 h24 l6 12 l-10 4 v18 z" />
          <path d="M196 196 m-14 -14 a14 14 0 1 0 28 0 a14 14 0 1 0 -28 0 M182 182 h28 M196 168 v28" />
          <path d="M108 130 l40 -8 l6 18 l-40 8 z M168 140 v-24 h18 v24 z" />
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
      <figure class="co-panel">
        <svg viewBox="0 0 160 120" aria-hidden="true" class="co-strich co-mini">
          <template v-if="task.luecke.id === 'glas'">
            <path d="M10 70 h120 M30 70 v45 M110 70 v45 M106 70 l-6 -34 h24 l-6 34 M102 46 h20" />
            <circle cx="56" cy="52" r="18" />
            <path d="M40 43 l-2 -18 l14 10 M72 43 l2 -18 l-14 10" />
            <circle cx="50" cy="48" r="1.5" />
            <circle cx="62" cy="48" r="1.5" />
            <path d="M53 55 l3 3 l3 -3 M48 58 l-16 -3 M48 62 l-15 3 M64 58 l16 -3 M64 62 l15 3 M73 64 q22 0 14 -30" />
          </template>
          <template v-if="task.luecke.id === 'ball'">
            <circle cx="32" cy="44" r="10" />
            <path d="M32 54 v30 M32 62 l-14 10 M32 62 l16 6 M32 84 l-10 24 M32 84 l20 16" />
            <circle cx="68" cy="96" r="8" />
            <path d="M100 20 h48 v60 h-48 z M124 20 v60 M100 50 h48" />
            <path d="M46 96 h10" />
          </template>
          <template v-if="task.luecke.id === 'kuchen'">
            <path
              d="M14 66 h130 M34 66 v50 M122 66 v50 M54 66 v-22 h52 v22 M54 52 q7 8 13 0 q7 8 13 0 q7 8 13 0 q7 8 13 0"
            />
            <circle cx="80" cy="37" r="6" />
            <circle cx="80" cy="90" r="15" />
            <path d="M69 79 q-18 -4 -12 22 q8 4 10 -10 M91 79 q18 -4 12 22 q-8 4 -10 -10" />
            <circle cx="75" cy="86" r="1.5" />
            <circle cx="85" cy="86" r="1.5" />
            <ellipse cx="80" cy="94" rx="4" ry="3" />
            <path d="M72 104 v14 h16 v-14 M88 114 q18 0 14 -16" />
          </template>
          <template v-if="task.luecke.id === 'pflanze'">
            <path d="M56 80 h48 l-8 36 h-32 z M54 80 h52" />
            <ellipse cx="80" cy="50" rx="4" ry="6" />
            <path d="M80 60 v12 M75 68 l5 5 l5 -5" />
          </template>
        </svg>
        <figcaption>{{ task.luecke.vorher }}</figcaption>
      </figure>
      <p class="co-zwischen" aria-hidden="true">?</p>
      <figure class="co-panel">
        <svg viewBox="0 0 160 120" aria-hidden="true" class="co-strich co-mini">
          <template v-if="task.luecke.id === 'glas'">
            <path d="M10 60 h100 M30 60 v55 M90 60 v55" />
            <circle cx="62" cy="42" r="18" />
            <path d="M46 33 l-2 -18 l14 10 M78 33 l2 -18 l-14 10" />
            <circle cx="56" cy="38" r="1.5" />
            <circle cx="68" cy="38" r="1.5" />
            <path d="M59 45 l3 3 l3 -3 M54 48 l-16 -3 M54 52 l-15 3 M70 48 l16 -3 M70 52 l15 3 M79 54 q22 0 14 -30" />
            <ellipse cx="130" cy="110" rx="26" ry="7" />
            <path d="M120 106 l8 -12 l4 14 z M138 110 l14 -8 l-2 12 z" />
          </template>
          <template v-if="task.luecke.id === 'ball'">
            <circle cx="36" cy="44" r="10" />
            <path d="M36 54 v30 M36 62 l16 -8 l-8 -6 M36 62 l-14 10 M36 84 l-10 24 M36 84 l10 24" />
            <path d="M90 20 h58 v68 h-58 z M119 20 v68 M90 54 h58" />
            <path d="M126 30 l8 6 l8 -6 l-3 10 l6 6 l-9 0 l-3 8 l-4 -9 l-9 -1 l8 -6 z" />
          </template>
          <template v-if="task.luecke.id === 'kuchen'">
            <path d="M14 66 h130 M34 66 v50 M122 66 v50" />
            <ellipse cx="80" cy="62" rx="32" ry="4" />
            <path d="M68 62 l2 -3 M90 62 l3 -2" />
            <circle cx="80" cy="90" r="15" />
            <path d="M69 79 q-18 -4 -12 22 q8 4 10 -10 M91 79 q18 -4 12 22 q-8 4 -10 -10" />
            <circle cx="75" cy="86" r="1.5" />
            <circle cx="85" cy="86" r="1.5" />
            <ellipse cx="80" cy="94" rx="4" ry="3" />
            <path d="M72 104 v14 h16 v-14 M88 114 q18 0 14 -16" />
            <circle cx="83" cy="93" r="6" />
          </template>
          <template v-if="task.luecke.id === 'pflanze'">
            <path
              d="M36 80 h48 l-8 36 h-32 z M34 80 h52 M60 80 v-44 M60 66 q-18 2 -20 -14 q18 0 20 14 M60 56 q18 2 20 -14 q-18 0 -20 14"
            />
            <ellipse cx="60" cy="14" rx="4" ry="8" transform="rotate(0 60 26)" />
            <ellipse cx="60" cy="14" rx="4" ry="8" transform="rotate(45 60 26)" />
            <ellipse cx="60" cy="14" rx="4" ry="8" transform="rotate(90 60 26)" />
            <ellipse cx="60" cy="14" rx="4" ry="8" transform="rotate(135 60 26)" />
            <ellipse cx="60" cy="14" rx="4" ry="8" transform="rotate(180 60 26)" />
            <ellipse cx="60" cy="14" rx="4" ry="8" transform="rotate(225 60 26)" />
            <ellipse cx="60" cy="14" rx="4" ry="8" transform="rotate(270 60 26)" />
            <ellipse cx="60" cy="14" rx="4" ry="8" transform="rotate(315 60 26)" />
            <circle cx="60" cy="26" r="7" />
            <path d="M110 80 h30 v34 h-30 z M110 90 l-18 -14 M96 72 l-6 8 M140 86 q18 6 0 22" />
          </template>
        </svg>
        <figcaption>{{ task.luecke.nachher }}</figcaption>
      </figure>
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
.co-mini {
  display: block;
  width: 100%;
  max-width: 16rem;
  margin: 0 auto 0.5rem;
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
