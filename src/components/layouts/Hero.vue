<script setup lang="ts">
import { IconPlayerPlay, IconStar } from '@tabler/icons-vue';
import Autoplay from 'embla-carousel-autoplay';

import { detailPath, watchPath, year } from '@/lib/helper.ts';
import { Carousel, CarouselContent, CarouselItem } from '../ui/carousel';

defineProps(['item']);

const plugin = Autoplay({
  delay: 2000,
  stopOnMouseEnter: true,
  stopOnInteraction: false,
});
</script>

<template>
  <section class="relative overflow-hidden rounded-2xl ring-1 ring-white/10">
    <Carousel
      class="relative w-full"
      :opts="{
        align: 'start',
        active: true,
        loop: true,
      }"
      :plugins="[plugin]"
      @mouseenter="plugin.stop()"
      @mouseleave="[plugin.reset(), plugin.play()]"
    >
      <CarouselContent>
        <CarouselItem v-for="(movie, index) in item" :key="index" class="relative w-full">
          <img :src="movie.backdrop" :alt="movie.title" class="rounded-xl object-cover aspect-16/11 sm:aspect-21/9" />
          <div class="absolute inset-0 bg-linear-to-t from-zinc-950 via-zinc-950/70 to-zinc-950/10" />
          <div class="absolute inset-0 bg-linear-to-r from-zinc-950/80 to-transparent" />
          <div class="select-none absolute inset-x-0 bottom-0 p-7 sm:p-10 animate-in fade-in duration-1000">
            <div class="max-w-xl">
              <div class="mb-2 flex flex-wrap items-center gap-2 text-xs">
                <span class="rounded bg-primary px-2 py-0.5 font-bold uppercase tracking-wide text-white">
                  {{ movie.type === 'tv' ? 'Serial' : 'Film' }}
                </span>
                <span
                  v-if="movie.vote_average != null && movie.vote_average > 0"
                  class="inline-flex items-center gap-1 rounded px-2 py-0.5 font-semibold text-amber-300"
                >
                  <IconStar class="size-3.5" />
                  {{ Number(movie.vote_average).toFixed(1) }}
                </span>
                <span v-if="movie.release_date" class="text-zinc-300">{{ year(movie.release_date) }}</span>
              </div>
              <h1
                class="text-balance text-xl font-extrabold leading-tight truncate text-white drop-shadow sm:text-4xl line-clamp-2"
              >
                {{ movie.title }}
              </h1>
              <div class="mt-4 flex flex-wrap gap-3">
                <RouterLink
                  :to="watchPath(movie.type, movie.id, movie.type === 'tv' ? { s: 1, ep: 1 } : undefined)"
                  class="inline-flex items-center gap-1 sm:gap-2 rounded-full bg-primary px-2.5 py-1.5 sm:px-5 sm:py-2.5 text-xs sm:text-sm font-semibold text-white shadow-glow transition-colors hover:bg-brand-400"
                >
                  <IconPlayerPlay class="size-3 sm:size-4" />
                  Putar
                </RouterLink>
                <RouterLink
                  :to="detailPath(movie.type, movie.id)"
                  class="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-2.5 py-1.5 sm:px-5 sm:py-2.5 text-xs sm:text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/20"
                >
                  Detail
                </RouterLink>
              </div>
            </div>
          </div>
        </CarouselItem>
      </CarouselContent>
    </Carousel>
  </section>
</template>
