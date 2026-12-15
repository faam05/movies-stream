<script setup lang="ts">
import { useQuery } from '@tanstack/vue-query';

import CarouselHome from '@/components/layouts/CarouselHome.vue';
import Hero from '@/components/layouts/Hero.vue';
import SkeletonHome from '@/components/layouts/SkeletonHome.vue';
import { fetcher } from '@/lib/fetcher';

import type { BaseResponse } from '@/types/BaseResponse.type';
import type { DiscoverResponse, HomeMovies, HomeResponse, HomeTv } from '@/types/Home.type';

const PATH = '/discover/movie?with_origin_country=ID';

const fetchData = async () => {
  const { data, success }: BaseResponse<HomeResponse> = await fetcher(`${import.meta.env.VITE_BASE_URL}/home`);
  if (!success) throw new Error('Failed to fetch data');

  return data;
};

const { isPending, isError, data, error } = useQuery({
  queryKey: ['home'],
  queryFn: fetchData,
});

const fetchIndonesianMovies = async () => {
  const { data, success }: BaseResponse<DiscoverResponse> = await fetcher(`${import.meta.env.VITE_BASE_URL}${PATH}`);
  if (!success) throw new Error('Failed to fetch data');

  return data.results.map((movie) => ({
    ...movie,
    type: 'movie',
    poster: movie.poster_path && `https://image.tmdb.org/t/p/w500${movie.poster_path}`,
  }));
};

const { data: indonesianMovies } = useQuery({
  queryKey: ['indonesian-movies'],
  queryFn: fetchIndonesianMovies,
});

type CarouselItem =
  { key: keyof HomeMovies; group: 'movies'; title: string } | { key: keyof HomeTv; group: 'tv'; title: string };

const carouselItems: CarouselItem[] = [
  { key: 'nowPlaying', group: 'movies', title: 'Ongoing Movies' },
  { key: 'popular', group: 'movies', title: 'Popular Movies' },
  { key: 'topRated', group: 'movies', title: 'Top Rated Movies' },
  { key: 'upcoming', group: 'movies', title: 'Upcoming Movies' },
  { key: 'latest', group: 'tv', title: 'Latest TV Shows' },
  { key: 'popular', group: 'tv', title: 'Popular TV Shows' },
  { key: 'topRated', group: 'tv', title: 'Top Rated TV Shows' },
];
</script>

<template>
  <div class="space-y-4 py-4 max-w-7xl px-4 sm:px-6 lg:px-8 mx-auto">
    <div v-if="isPending">
      <div class="space-y-10" aria-busy="true" aria-live="polite">
        <div class="aspect-16/11 w-full animate-pulse rounded-2xl bg-zinc-800 sm:aspect-21/9" />
        <SkeletonHome count="6" />
        <SkeletonHome count="6" />
      </div>
    </div>
    <div v-else-if="isError">
      <div class="rounded-xl border border-red-900/60 bg-red-950/40 p-6 text-center">
        <p class="text-sm text-red-200">Gagal memuat katalog.</p>
        <p class="mt-1 text-xs text-red-300/70">{{ error }}</p>
      </div>
    </div>
    <Hero v-else-if="!isPending && !isError && data" :item="data.movies.popular" />

    <CarouselHome
      v-if="!isPending && !isError && data"
      v-for="(movie, index) in carouselItems"
      :key="index"
      :item="movie.group === 'movies' ? data.movies[movie.key] : data.tv[movie.key]"
      :title="movie.title"
    />

    <CarouselHome v-if="indonesianMovies?.length" :item="indonesianMovies" title="Indonesian Movies" />
  </div>
</template>
