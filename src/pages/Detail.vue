<script setup lang="ts">
import { IconPlayerPlay, IconProgress, IconStar } from '@tabler/icons-vue';
import { useQuery } from '@tanstack/vue-query';
import { computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';

import CarouselHome from '@/components/layouts/CarouselHome.vue';
import SeasonPicker from '@/components/layouts/SeasonPicker.vue';
import { fetcher } from '@/lib/fetcher';
import { formatDate, watchPath, year } from '@/lib/helper';

import type { BaseResponse } from '@/types/BaseResponse.type';
import type { DetailResponse } from '@/types/Detail.type';

const route = useRoute();
const router = useRouter();

const fetchData = async () => {
  const { data, success }: BaseResponse<DetailResponse> = await fetcher(
    `${import.meta.env.VITE_BASE_URL}/detail?id=${route.params.id}&type=${route.params.type}`,
  );
  if (!success) throw new Error('Failed to fetch data');

  return data;
};

const { isPending, isError, data, error } = useQuery({
  queryKey: computed(() => ['detail', route.params.type, route.params.id]),
  queryFn: fetchData,
});
</script>

<template>
  <div v-if="isPending" class="container-page flex min-h-[60vh] items-center justify-center py-10">
    <IconProgress class="animate-spin text-primary size-8" />
    <span className="sr-only">Memuat…</span>
  </div>
  <p v-if="isError || !data">{{ error }}</p>
  <div v-else-if="data" class="relative">
    <div class="relative aspect-16/11 w-full sm:aspect-21/9">
      <img
        v-if="data.cover || data.poster"
        :src="data.cover || data.poster"
        :alt="data.title"
        aria-hidden="true"
        class="absolute inset-0 h-full w-full object-cover"
      />
      <div v-else class="absolute inset-0 bg-zinc-800" />
      <div class="absolute inset-0 bg-linear-to-t from-zinc-950 via-zinc-950/70 to-transparent" />
      <div class="absolute inset-0 bg-linear-to-r from-zinc-950/80 to-transparent" />
    </div>

    <div class="container-page relative -mt-24 sm:-mt-32">
      <div class="flex flex-col gap-6 sm:flex-row sm:items-end">
        <div class="mx-auto w-32 shrink-0 sm:mx-0 sm:w-44">
          <div class="aspect-2/3 w-full overflow-hidden rounded-xl bg-zinc-800 shadow-card ring-1 ring-white/10">
            <img v-if="data.poster" :src="data.poster" :alt="data.title" class="h-full w-full object-cover" />
            <div v-else class="flex h-full items-center justify-center text-xs text-zinc-500">
              {{ data.title }}
            </div>
          </div>
        </div>

        <div class="min-w-0 flex-1 text-center sm:text-left">
          <h1 class="text-balance wrap-break-word text-2xl font-extrabold text-white sm:text-4xl">
            {{ data.title }}
          </h1>
          <p v-if="data.tagline" class="mt-1 wrap-break-word text-sm italic text-zinc-400">{{ data.tagline }}</p>

          <div class="mt-3 flex flex-wrap items-center justify-center gap-2 text-sm text-zinc-300 sm:justify-start">
            <span
              v-if="data.rating && data.rating > 0"
              class="inline-flex items-center gap-1 rounded bg-zinc-800 px-2 py-1 font-semibold text-amber-300"
            >
              <IconStar class="size-4" />
              {{ Number(data.rating).toFixed(1) }}
            </span>
            <span v-if="data.release_date">{{ year(data.release_date) }}</span>
            <span v-if="data.duration" class="text-zinc-600">•</span>
            <span v-if="data.duration">{{ data.duration }}</span>
            <span
              v-if="data.certification || data.content_rating"
              class="rounded border border-zinc-700 px-2 py-0.5 text-xs"
            >
              {{ data.certification || data.content_rating }}
            </span>
            <span v-if="data.type === 'tv' && data.number_of_seasons > 0" class="text-zinc-400">
              {{ data.number_of_seasons }} season · {{ data.number_of_episodes }} episode
            </span>
          </div>

          <div class="mt-4 flex flex-wrap justify-center gap-2 sm:justify-start">
            <span v-for="g in data.genres || []" :key="g.id ?? g.name" class="chip"> {{ g.name }} </span>
          </div>

          <div class="mt-5 flex flex-wrap justify-center gap-3 sm:justify-start">
            <span v-if="data.type === 'tv'" class="text-sm text-zinc-500">
              Pilih season &amp; episode di bawah untuk mulai menonton.
            </span>
            <RouterLink
              v-else
              :to="watchPath('movie', data.tmdbId ?? data.id)"
              class="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-white shadow-glow transition-colors hover:bg-primary"
            >
              <IconPlayerPlay class="size-4" />
              Putar Film
            </RouterLink>
            <a
              v-if="data.trailers[0]?.url"
              :href="data.trailers[0]?.url"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-6 py-2.5 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/20"
            >
              Trailer
            </a>
          </div>
        </div>
      </div>
    </div>
  </div>

  <div v-if="data" class="container-page mt-8 grid gap-8 lg:grid-cols-3">
    <div class="min-w-0 space-y-8 lg:col-span-2">
      <section v-if="data.synopsis">
        <h2 class="mb-2 text-lg font-semibold text-white sm:text-xl">Sinopsis</h2>
        <p class="text-pretty wrap-break-word leading-relaxed text-zinc-300">{{ data.synopsis }}</p>
      </section>

      <section v-if="data && data.type === 'tv' && data?.seasons?.length > 0">
        <h2 class="mb-3 text-lg font-semibold text-white sm:text-xl">Mulai Menonton</h2>
        <SeasonPicker
          :seasons="data.seasons"
          @play="(s, ep) => router.push(watchPath('tv', data?.tmdbId ?? data?.id ?? '', { s, ep }))"
        />
      </section>

      <section v-if="data.casts && data.casts.length > 0">
        <h2 class="mb-3 text-lg font-semibold text-white sm:text-xl">Pemeran</h2>
        <div class="no-scrollbar flex snap-x gap-3 overflow-x-auto overscroll-x-contain pb-2">
          <div v-for="c in data.casts" :key="c.id ?? c.name" class="w-28 shrink-0 snap-start text-center sm:w-32">
            <div class="aspect-square w-full overflow-hidden rounded-full bg-zinc-800 ring-1 ring-white/10">
              <img
                v-if="c.image"
                :src="c.image"
                :alt="c.name"
                loading="lazy"
                decoding="async"
                class="h-full w-full object-cover"
              />
              <div v-else class="flex h-full w-full items-center justify-center text-xs text-zinc-500">
                {{ c.name?.charAt(0) }}
              </div>
            </div>
            <p class="mt-2 truncate text-sm font-medium text-zinc-100">{{ c.name }}</p>
            <p v-if="c.character" class="truncate text-xs text-zinc-500">{{ c.character }}</p>
          </div>
        </div>
      </section>
    </div>

    <aside class="min-w-0 space-y-4 text-sm">
      <div class="space-y-3 rounded-xl border border-zinc-800 bg-zinc-900/50 p-4">
        <div v-if="data.director" class="flex justify-between gap-3">
          <dt class="shrink-0 text-zinc-500">Sutradara</dt>
          <dd class="min-w-0 wrap-break-word text-right text-zinc-200">{{ data.director }}</dd>
        </div>
        <div v-if="data.status" class="flex justify-between gap-3">
          <dt class="shrink-0 text-zinc-500">Status</dt>
          <dd class="min-w-0 wrap-break-word text-right text-zinc-200">{{ data.status }}</dd>
        </div>
        <div v-if="data.release_date" class="flex justify-between gap-3">
          <dt class="shrink-0 text-zinc-500">Rilis</dt>
          <dd class="min-w-0 wrap-break-word text-right text-zinc-200">{{ formatDate(data.release_date) }}</dd>
        </div>
        <div v-if="data.original_language" class="flex justify-between gap-3">
          <dt class="shrink-0 text-zinc-500">Bahasa</dt>
          <dd class="min-w-0 wrap-break-word text-right uppercase text-zinc-200">{{ data.original_language }}</dd>
        </div>
        <div v-if="data.budget_formatted" class="flex justify-between gap-3">
          <dt class="shrink-0 text-zinc-500">Anggaran</dt>
          <dd class="min-w-0 wrap-break-word text-right text-zinc-200">{{ data.budget_formatted }}</dd>
        </div>
        <div v-if="data.revenue_formatted" class="flex justify-between gap-3">
          <dt class="shrink-0 text-zinc-500">Pendapatan</dt>
          <dd class="min-w-0 wrap-break-word text-right text-zinc-200">{{ data.revenue_formatted }}</dd>
        </div>
      </div>

      <div
        v-if="data.networks && data.networks.length > 0"
        class="rounded-xl border border-zinc-800 bg-zinc-900/50 p-4"
      >
        <p class="mb-2 text-zinc-500">Jaringan</p>
        <div class="flex flex-wrap gap-2">
          <span v-for="n in data.networks" :key="n.id ?? n.name" class="chip"> {{ n.name }} </span>
        </div>
      </div>

      <div v-if="data.production_companies?.length > 0" class="rounded-xl border border-zinc-800 bg-zinc-900/50 p-4">
        <p class="mb-2 text-zinc-500">Produksi</p>
        <div class="flex flex-wrap gap-2">
          <span v-for="c in data.production_companies.slice(0, 6)" :key="c.id ?? c.name" class="chip">
            {{ c.name }}
          </span>
        </div>
      </div>
    </aside>
  </div>

  <div v-if="data && data.recommendations && data.recommendations.length > 0" class="container-page mt-12">
    <CarouselHome title="Rekomendasi" :item="data.recommendations" />
  </div>
</template>
