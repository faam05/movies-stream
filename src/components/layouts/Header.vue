<script setup lang="ts">
import { IconMovie, IconSearch } from '@tabler/icons-vue';
import { ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';

const route = useRoute();
const router = useRouter();

const keyword = ref(typeof route.query.q === 'string' ? route.query.q : '');

watch(
  () => route.query.q,
  (nextQ) => {
    keyword.value = typeof nextQ === 'string' ? nextQ : '';
  },
);

function handleSubmit() {
  const trimmed = keyword.value.trim();
  if (!trimmed) return;
  router.push({ name: 'search', query: { q: trimmed } });
}
</script>

<template>
  <header class="sticky top-0 z-40 border-b border-white/5 bg-zinc-950/80 backdrop-blur-md">
    <nav class="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 flex h-16 items-center gap-3 sm:gap-6">
      <RouterLink
        to="/"
        class="flex shrink-0 items-center gap-2 text-lg font-extrabold tracking-tight"
        aria-label="Nobar — beranda"
      >
        <span
          class="inline-flex size-8 items-center justify-center rounded-lg bg-linear-to-br from-pink-400 to-pink-600 text-white shadow-glow"
        >
          <IconMovie class="size-5" />
        </span>
        <span class="bg-linear-to-r from-pink-300 to-pink-500 bg-clip-text text-transparent"> Nobar </span>
      </RouterLink>

      <div class="hidden items-center gap-1 md:flex">
        <RouterLink
          to="/"
          class="rounded-lg px-3 py-2 text-sm font-medium text-zinc-300 transition-colors hover:bg-white/5 hover:text-white"
        >
          Beranda
        </RouterLink>
      </div>

      <form @submit.prevent="handleSubmit" class="ml-auto flex min-w-0 flex-1 justify-end" role="search">
        <label class="relative flex w-full max-w-md items-center">
          <IconSearch class="pointer-events-none absolute left-3 size-4 text-zinc-500" />
          <input
            v-model="keyword"
            type="search"
            placeholder="Cari film atau serial…"
            aria-label="Cari film atau serial"
            class="h-10 w-full rounded-full border border-zinc-800 bg-zinc-900/80 pl-9 pr-4 text-sm text-zinc-100 placeholder:text-zinc-500 transition-colors focus:border-primary focus:bg-zinc-900"
          />
        </label>
      </form>
    </nav>
  </header>
</template>
