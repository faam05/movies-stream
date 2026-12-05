<script setup lang="ts">
import { IconChevronLeft } from '@tabler/icons-vue';
import { useQuery } from '@tanstack/vue-query';
import { useRoute } from 'vue-router';

import Player from '@/components/layouts/Player.vue';
import { fetcher } from '@/lib/fetcher';
import { detailPath } from '@/lib/helper';

import type { BaseResponse } from '@/types/BaseResponse.type';
import type { ServersResponse } from '@/types/Servers.type';

const route = useRoute();

const type = route.params.type as 'movie' | 'tv';
const id = route.params.id as string;
const s = route.query.s as string | undefined;
const ep = route.query.ep as string | undefined;

const queryParams = new URLSearchParams();
if (type === 'tv') {
  if (s) queryParams.append('s', s);
  if (ep) queryParams.append('ep', ep);
}
queryParams.append('type', type);
queryParams.append('id', id);

const fetchData = async () => {
  const { data, success }: BaseResponse<ServersResponse> = await fetcher(
    `${import.meta.env.VITE_BASE_URL}/servers?${queryParams.toString()}`,
  );
  if (!success) throw new Error('Failed to fetch data');

  return data;
};

const { isPending, isError, data, error } = useQuery({
  queryKey: ['servers', route.params.type, route.params.id, route.query.s, route.query.ep],
  queryFn: fetchData,
});
</script>

<template>
  <div class="container-page py-6">
    <RouterLink
      :to="detailPath(type, id)"
      class="mb-4 inline-flex items-center gap-1 text-sm text-zinc-400 transition-colors hover:text-white"
    >
      <IconChevronLeft class="size-4" />
      Kembali ke detail
    </RouterLink>

    <div :class="[{ 'grid gap-6 lg:grid-cols-3': type === 'tv' }]">
      <div :class="[{ 'min-w-0 lg:col-span-2': type === 'tv' }]">
        <Player :key="`${type}-${id}-${s}-${ep}`" :item="data" />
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
            v-else
            seasons="{seasons}"
            season="{Number(s)}"
            episode="{Number(ep)}"
            onSelect="{selectEpisode}"
          />
        </div>
      </aside>
    </div>
  </div>
</template>
