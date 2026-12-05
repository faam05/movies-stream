<script setup lang="ts">
import { IconChevronLeft } from '@tabler/icons-vue';
import { useQuery } from '@tanstack/vue-query';
import { computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';

import EpisodeNav from '@/components/layouts/EpisodeNav.vue';
import Player from '@/components/layouts/Player.vue';
import { fetcher } from '@/lib/fetcher';
import { detailPath } from '@/lib/helper';

import type { BaseResponse } from '@/types/BaseResponse.type';
import type { ServersResponse } from '@/types/Servers.type';

const route = useRoute();
const router = useRouter();

const type = computed(() => route.params.type as 'movie' | 'tv');
const id = computed(() => route.params.id as string);
const s = computed(() => route.query.s as string | undefined);
const ep = computed(() => route.query.ep as string | undefined);

const fetchData = async () => {
  const queryParams = new URLSearchParams();
  if (type.value === 'tv') {
    if (s.value) queryParams.append('s', s.value);
    if (ep.value) queryParams.append('ep', ep.value);
  }
  queryParams.append('type', type.value);
  queryParams.append('id', id.value);

  const { data, success }: BaseResponse<ServersResponse> = await fetcher(
    `${import.meta.env.VITE_BASE_URL}/servers?${queryParams.toString()}`,
  );
  if (!success) throw new Error('Failed to fetch data');

  return data;
};

const { isPending, isError, data, error } = useQuery({
  queryKey: computed(() => ['servers', type.value, id.value, s.value, ep.value]),
  queryFn: fetchData,
});

const handleSelectEpisode = (seasonNumber: number, episodeNumber: number) => {
  router.push({
    name: 'watch',
    params: { type: type.value, id: id.value },
    query: {
      s: String(seasonNumber),
      ep: String(episodeNumber),
    },
  });
};
</script>

<template>
  <div class="container-page py-6" :key="`${type}-${id}-${s}-${ep}`">
    <RouterLink
      :to="detailPath(type, id)"
      class="mb-4 inline-flex items-center gap-1 text-sm text-zinc-400 transition-colors hover:text-white"
    >
      <IconChevronLeft class="size-4" />
      Kembali ke detail
    </RouterLink>

    <div :class="[{ 'grid gap-6 lg:grid-cols-3': type === 'tv' }]">
      <div :class="[{ 'min-w-0 lg:col-span-2': type === 'tv' }]">
        <Player :key="`${type}-${id}-${s}-${ep}`" :item="data" :isPending="isPending" />
      </div>

      <aside v-if="type === 'tv'" class="min-w-0 lg:col-span-1">
        <div class="lg:sticky lg:top-20 lg:h-[calc(100dvh-6rem)]">
          <div v-if="isPending" class="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-4">
            <div class="mb-3 h-4 w-24 rounded bg-zinc-800" />
            <div class="grid grid-cols-5 gap-2">
              <div v-for="i in 10" :key="i" class="aspect-square rounded-lg bg-zinc-800" />
            </div>
          </div>
          <p v-else-if="isError" class="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-4 text-sm text-red-300">
            Daftar episode gagal dimuat: {{ error }}
          </p>
          <EpisodeNav
            v-else-if="data && data.seasonsList && data.seasonsList.length"
            :seasons="data.seasonsList"
            :season="Number(s)"
            :episode="Number(ep)"
            @select="handleSelectEpisode"
          />
        </div>
      </aside>
    </div>
  </div>
</template>
