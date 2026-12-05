<script setup lang="ts">
import { computed, ref, watch } from 'vue';

export interface EpisodeSeasonItem {
  id?: number | string;
  season_number: number;
  name?: string;
  episode_count?: number;
}

const props = defineProps<{
  seasons?: EpisodeSeasonItem[] | null;
  season?: number | null;
  episode?: number | null;
}>();

const emit = defineEmits<{
  select: [seasonNumber: number, episodeNumber: number];
}>();

const usable = computed(() => (props.seasons ?? []).filter((s) => (s.episode_count || 0) > 0));

const activeSeason = ref<number>(props.season ?? usable.value[0]?.season_number ?? 0);

watch(
  () => props.season,
  (nextSeason) => {
    if (nextSeason != null) {
      activeSeason.value = nextSeason;
    }
  },
);

watch(
  [usable, activeSeason],
  ([list, currentActive]) => {
    if (!list.length) return;
    if (!list.some((s) => s.season_number === currentActive)) {
      activeSeason.value = list[0].season_number;
    }
  },
  { immediate: true },
);

const current = computed(() => usable.value.find((s) => s.season_number === activeSeason.value) ?? usable.value[0]);

const maxEp = computed(() => current.value?.episode_count || 0);

const episodes = computed(() => Array.from({ length: maxEp.value }, (_, i) => i + 1));

function handleSelectSeason(seasonNumber: number) {
  activeSeason.value = seasonNumber;
}

function handleSelectEpisode(episodeNumber: number) {
  if (!current.value) return;
  emit('select', current.value.season_number, episodeNumber);
}
</script>

<template>
  <div v-if="usable.length && current" class="flex h-full flex-col rounded-2xl border border-zinc-800 bg-zinc-900/50">
    <div class="border-b border-zinc-800 p-4">
      <h2 class="text-base font-semibold text-white">Episode</h2>
      <p class="mt-0.5 text-xs text-zinc-500">
        {{ current.name || `Season ${current.season_number}` }} · {{ maxEp }} episode
      </p>

      <div class="no-scrollbar mt-3 flex gap-2 overflow-x-auto overscroll-x-contain pb-1">
        <button
          v-for="s in usable"
          :key="s.id ?? s.season_number"
          type="button"
          :aria-pressed="s.season_number === activeSeason"
          class="shrink-0 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors"
          :class="
            s.season_number === activeSeason
              ? 'border-brand-500 bg-brand-500 text-white'
              : 'border-zinc-700 bg-zinc-800/70 text-zinc-200 hover:border-zinc-500 hover:text-white'
          "
          @click="handleSelectSeason(s.season_number)"
        >
          {{ s.season_number === 0 ? 'Specials' : `S${s.season_number}` }}
        </button>
      </div>
    </div>

    <div class="min-h-0 flex-1 overflow-y-auto p-4">
      <div class="grid grid-cols-5 gap-2 sm:grid-cols-6 lg:grid-cols-5">
        <button
          v-for="n in episodes"
          :key="n"
          type="button"
          :aria-current="n === props.episode && current.season_number === props.season ? 'true' : undefined"
          :aria-label="`Putar ${current.name || 'Season'} episode ${n}`"
          class="flex aspect-square items-center justify-center rounded-lg border text-sm font-semibold transition-colors"
          :class="
            n === props.episode && current.season_number === props.season
              ? 'border-brand-500 bg-brand-500 text-white shadow-glow'
              : 'border-zinc-700 bg-zinc-800 text-zinc-200 hover:border-zinc-500 hover:bg-zinc-700 hover:text-white'
          "
          @click="handleSelectEpisode(n)"
        >
          {{ n }}
        </button>
      </div>
    </div>
  </div>
</template>
