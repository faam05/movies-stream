<script setup lang="ts">
import { IconPlayerPlayFilled } from '@tabler/icons-vue';
import { computed, ref, watch } from 'vue';

export interface SeasonItem {
  id?: number | string;
  season_number: number;
  name?: string;
  episode_count?: number;
}

const props = defineProps<{
  seasons?: SeasonItem[] | null;
}>();

const emit = defineEmits<{
  play: [seasonNumber: number, episodeNumber: number];
}>();

const usable = computed(() => (props.seasons ?? []).filter((s) => s.season_number > 0));

const seasonNum = ref<number>(usable.value[0]?.season_number ?? 1);
const ep = ref<number>(1);

watch(
  usable,
  (list) => {
    if (list.length) {
      seasonNum.value = list[0].season_number;
    }
  },
  { immediate: true },
);

const current = computed(() => usable.value.find((s) => s.season_number === seasonNum.value) ?? usable.value[0]);

const maxEp = computed(() => current.value?.episode_count || 1);

watch(
  maxEp,
  (max) => {
    ep.value = Math.min(Math.max(1, ep.value), max);
  },
  { immediate: true },
);

function handlePlay() {
  emit('play', seasonNum.value, ep.value);
}

function handleKeydown(event: KeyboardEvent) {
  const allowedControlKeys = [
    'Backspace',
    'Delete',
    'Tab',
    'Escape',
    'Enter',
    'ArrowLeft',
    'ArrowRight',
    'ArrowUp',
    'ArrowDown',
    'Home',
    'End',
  ];

  // Izinkan shortcut umum seperti Ctrl/Cmd + A, C, V, X
  if (event.ctrlKey || event.metaKey) return;
  if (allowedControlKeys.includes(event.key)) return;

  // Blokir karakter apa pun selain digit 0-9
  if (!/^\d$/.test(event.key)) {
    event.preventDefault();
  }
}

function handleInput(event: Event) {
  const target = event.target as HTMLInputElement;
  const digitsOnly = target.value.replace(/\D+/g, '');
  target.value = digitsOnly;

  if (digitsOnly === '') return;

  const parsed = Number(digitsOnly);
  ep.value = Number.isNaN(parsed) ? 1 : parsed;
}

function handleChange(event: Event) {
  const target = event.target as HTMLInputElement;
  const digitsOnly = target.value.replace(/\D+/g, '');
  const parsed = Number(digitsOnly);

  if (!digitsOnly || Number.isNaN(parsed) || parsed < 1) {
    ep.value = 1;
  } else {
    ep.value = Math.min(parsed, maxEp.value);
  }

  target.value = String(ep.value);
}
</script>

<template>
  <div v-if="usable.length" class="rounded-xl border border-zinc-800 bg-zinc-900/60 p-4">
    <div class="flex min-w-0 flex-col gap-3 sm:flex-row sm:items-end">
      <label class="flex min-w-0 flex-col gap-1 text-sm sm:flex-1">
        <span class="text-zinc-400">Season</span>
        <select
          v-model="seasonNum"
          class="h-10 w-full min-w-0 rounded-lg border border-zinc-700 bg-zinc-800 px-3 text-zinc-100 focus:border-primary"
        >
          <option v-for="s in usable" :key="s.id ?? s.season_number" :value="s.season_number">
            {{ s.name || `Season ${s.season_number}` }} ({{ s.episode_count ?? 0 }} eps)
          </option>
        </select>
      </label>

      <label class="flex min-w-0 flex-col gap-1 text-sm sm:w-32">
        <span class="text-zinc-400">Episode</span>
        <input
          :value="ep"
          type="text"
          inputmode="numeric"
          pattern="[0-9]*"
          @keydown="handleKeydown"
          @input="handleInput"
          @change="handleChange"
          class="h-10 w-full min-w-0 rounded-lg border border-zinc-700 bg-zinc-800 px-3 text-zinc-100 focus:border-primary"
        />
      </label>

      <button
        type="button"
        class="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-white shadow-glow transition-colors hover:bg-primary sm:ml-auto"
        @click="handlePlay"
      >
        <IconPlayerPlayFilled class="h-4 w-4" />
        Putar S{{ seasonNum }} E{{ ep }}
      </button>
    </div>
  </div>
</template>
