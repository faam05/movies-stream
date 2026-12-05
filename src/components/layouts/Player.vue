<script setup lang="ts">
import { IconCheck } from '@tabler/icons-vue';
import { computed, ref, watch } from 'vue';
import { Button } from '../ui/button';

const { item, isPending } = defineProps(['isPending', 'item']);

const isLoading = computed(() => isPending || !item);

const currentPlayer = ref(item?.servers?.[0] ?? null);

watch(
  () => item?.servers,
  (servers) => {
    if (!currentPlayer.value && servers?.length) {
      currentPlayer.value = servers[0];
    }
  },
  { immediate: true },
);
</script>

<template>
  <section class="space-y-4">
    <h1 v-if="item?.title" class="text-balance wrap-break-word text-xl font-bold text-white sm:text-2xl">
      {{ item.title }}
    </h1>

    <div>
      <div class="mb-2 flex items-center gap-2">
        <h2 class="text-sm font-semibold text-zinc-200">Server</h2>
        <span
          v-if="currentPlayer"
          class="inline-flex items-center gap-1 rounded-full bg-primary/15 px-2 py-0.5 text-xs font-medium text-primary ring-1 ring-primary/40"
        >
          <IconCheck class="h-3 w-3" />
          {{ currentPlayer?.name }} aktif
        </span>
      </div>

      <p v-if="isLoading" class="text-sm text-zinc-500">Memuat server…</p>
      <p v-else-if="item?.servers?.length === 0" class="text-sm text-zinc-500">Tidak ada server untuk judul ini.</p>
      <div v-else class="flex flex-wrap gap-2">
        <Button
          v-for="sv in item?.servers"
          :key="sv.server"
          :aria-pressed="currentPlayer?.server === sv.server"
          @click="currentPlayer = sv"
        >
          <IconCheck v-if="currentPlayer?.server === sv.server" class="size-4" />
          {{ sv.name }}
        </Button>
      </div>
    </div>

    <div class="relative overflow-hidden rounded-xl border border-zinc-800 bg-black">
      <div v-if="isLoading" class="absolute inset-0 z-10 grid place-items-center bg-black/60 text-sm text-white">
        Memuat stream…
      </div>
      <div v-else-if="!currentPlayer" class="grid place-items-center text-sm text-zinc-500 aspect-video">
        Pilih salah satu server untuk mulai memutar
      </div>
      <iframe
        v-else-if="currentPlayer && currentPlayer.url"
        :key="currentPlayer.server"
        :title="currentPlayer.name"
        :src="currentPlayer.url"
        allow="autoplay; fullscreen; encrypted-media"
        allowfullscreen
        class="w-full aspect-video border-0 block"
      />
    </div>
  </section>
</template>
