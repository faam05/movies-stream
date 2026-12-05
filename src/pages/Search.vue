<script setup lang="ts">
import { useQuery } from '@tanstack/vue-query';
import { computed, onBeforeUnmount, ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';

import MovieCard from '@/components/layouts/MovieCard.vue';
import { fetcher } from '@/lib/fetcher';

import type { BaseResponse } from '@/types/BaseResponse.type';
import type { SearchResponse } from '@/types/Search.type';

const route = useRoute();
const router = useRouter();

const initialQuery = typeof route.query.q === 'string' ? route.query.q : '';
const input = ref(initialQuery);
const debouncedQuery = ref(initialQuery.trim());

let debounceTimer: ReturnType<typeof setTimeout> | null = null;
const DEBOUNCE_MS = 400;

function syncQueryParam(keyword: string) {
  const currentQ = typeof route.query.q === 'string' ? route.query.q : '';
  if (currentQ === keyword) return;

  router.replace({
    name: route.name ?? undefined,
    params: route.params,
    query: {
      ...route.query,
      q: keyword || undefined,
    },
  });
}

watch(input, (val) => {
  if (debounceTimer) clearTimeout(debounceTimer);

  debounceTimer = setTimeout(() => {
    const trimmed = val.trim();
    debouncedQuery.value = trimmed;
    syncQueryParam(trimmed);
  }, DEBOUNCE_MS);
});

// Sinkronkan input jika query q di URL berubah dari navigasi browser (Back/Forward)
watch(
  () => route.query.q,
  (nextQ) => {
    const normalized = typeof nextQ === 'string' ? nextQ : '';
    if (normalized !== input.value) {
      if (debounceTimer) clearTimeout(debounceTimer);
      input.value = normalized;
      debouncedQuery.value = normalized.trim();
    }
  },
);

const fetchData = async () => {
  const q = debouncedQuery.value;
  const { data, success }: BaseResponse<SearchResponse> = await fetcher(
    `${import.meta.env.VITE_BASE_URL}/search?q=${encodeURIComponent(q)}`,
  );
  if (!success) throw new Error('Failed to fetch data');

  return data;
};

const { isPending, isError, data, error } = useQuery({
  queryKey: computed(() => ['search', debouncedQuery.value]),
  queryFn: fetchData,
  enabled: computed(() => debouncedQuery.value.length > 0),
});

const handleSubmit = () => {
  if (debounceTimer) clearTimeout(debounceTimer);
  const trimmed = input.value.trim();
  if (!trimmed) return;

  debouncedQuery.value = trimmed;
  syncQueryParam(trimmed);
};

onBeforeUnmount(() => {
  if (debounceTimer) clearTimeout(debounceTimer);
});
</script>

<template>
  <div class="container-page py-6">
    <div class="mx-auto max-w-2xl text-center">
      <h1 class="text-2xl font-extrabold text-white sm:text-3xl">Cari Film &amp; Serial</h1>
      <form @submit.prevent="handleSubmit" class="mt-5" role="search">
        <label class="relative flex items-center">
          <SearchIcon class="pointer-events-none absolute left-4 h-5 w-5 text-zinc-500" />
          <input
            type="search"
            autofocus
            v-model="input"
            placeholder="Ketik judul, mis. Batman"
            aria-label="Kata kunci pencarian"
            class="h-12 w-full rounded-full border border-zinc-800 bg-zinc-900 pl-12 pr-4 text-base text-zinc-100 placeholder:text-zinc-500 transition-colors focus:border-brand-500"
          />
        </label>
      </form>
    </div>

    <div class="mt-10">
      <p v-if="!debouncedQuery && !input.trim()" class="text-center text-sm text-zinc-500">
        Mulai mengetik untuk mencari judul.
      </p>

      <div
        v-else-if="isPending"
        className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6"
      >
        <div v-for="i in 12" :key="i" className="w-full">
          <div className="relative aspect-2/3 w-full overflow-hidden rounded-xl bg-zinc-800">
            <div
              className="absolute inset-0 -translate-x-full animate-shimmer bg-linear-to-r from-transparent via-white/10 to-transparent"
            />
          </div>
          <div className="mt-2 h-3.5 w-4/5 rounded bg-zinc-800" />
          <div className="mt-1.5 h-3 w-1/3 rounded bg-zinc-800" />
        </div>
      </div>

      <p v-else-if="isError" class="text-center text-sm text-red-300">Gagal mencari: {{ error }}</p>

      <p v-else-if="data && !data.results.length" class="text-center text-sm text-zinc-500">
        Tidak ada hasil untuk “{{ debouncedQuery }}”.
      </p>

      <template v-else-if="data && data.results">
        <p class="mb-4 text-sm text-zinc-400">
          Hasil untuk <span class="font-semibold text-zinc-200">“{{ debouncedQuery }}”</span> ·
          {{ data.results.length }} judul
        </p>
        <div class="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
          <MovieCard
            v-for="(item, i) in data.results"
            :key="`${item.tmdbId ?? item.id}${i}`"
            :item="item"
            :priority="i < 6"
          />
        </div>
      </template>
    </div>
  </div>
</template>
