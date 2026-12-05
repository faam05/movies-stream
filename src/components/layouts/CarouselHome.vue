<script setup lang="ts">
import { IconChevronLeft, IconChevronRight } from '@tabler/icons-vue';
import { onBeforeUnmount, ref } from 'vue';

import { Button } from '../ui/button';
import { Carousel, CarouselContent, CarouselItem, type CarouselApi } from '../ui/carousel';
import MovieCard from './MovieCard.vue';

const { item, title } = defineProps(['item', 'title']);

const emblaApi = ref<CarouselApi>();
const canScrollPrev = ref(false);
const canScrollNext = ref(false);

function updateScrollButtons(api?: CarouselApi) {
  if (!api) return;
  canScrollPrev.value = api.canScrollPrev();
  canScrollNext.value = api.canScrollNext();
}

function onInitApi(api: CarouselApi) {
  if (!api) return;
  emblaApi.value = api;
  updateScrollButtons(api);

  api.on('select', updateScrollButtons);
  api.on('reInit', updateScrollButtons);
}

function scrollPrev() {
  emblaApi.value?.scrollTo(emblaApi.value?.selectedScrollSnap() - 1 - 3);
}

function scrollNext() {
  emblaApi.value?.scrollTo(emblaApi.value?.selectedScrollSnap() + 1 + 3);
}

onBeforeUnmount(() => {
  const api = emblaApi.value;
  if (!api) return;
  api.off('select', updateScrollButtons);
  api.off('reInit', updateScrollButtons);
});
</script>

<template>
  <section>
    <div class="flex items-end">
      <h2 class="text-lg font-semibold tracking-tight text-white sm:text-xl">{{ title }}</h2>
      <div class="hidden sm:block ml-auto space-x-2">
        <Button
          :disabled="!canScrollPrev"
          @click="scrollPrev"
          class="inline-flex size-9 items-center justify-center rounded-full border border-zinc-700 bg-zinc-900 text-zinc-200 transition-colors hover:border-zinc-500 hover:text-white disabled:cursor-not-allowed disabled:opacity-30"
        >
          <IconChevronLeft class="size-5" />
        </Button>
        <Button
          :disabled="!canScrollNext"
          @click="scrollNext"
          class="inline-flex size-9 items-center justify-center rounded-full border border-zinc-700 bg-zinc-900 text-zinc-200 transition-colors hover:border-zinc-500 hover:text-white disabled:cursor-not-allowed disabled:opacity-30"
        >
          <IconChevronRight class="size-5" />
        </Button>
      </div>
    </div>
    <Carousel
      class="relative w-full -ml-2 space-y-2"
      :opts="{
        align: 'start',
        loop: false,
        dragFree: true,
        dragThreshold: 10,
      }"
      @init-api="onInitApi"
    >
      <CarouselContent class="pt-2">
        <CarouselItem
          v-for="(movie, index) in item"
          :key="index"
          :class="[
            'relative basis-1/3 sm:basis-1/5 w-full pt-2 pl-2',
            {
              'ml-4': index === 0,
            },
          ]"
        >
          <MovieCard :item="movie" />
        </CarouselItem>
      </CarouselContent>
    </Carousel>
  </section>
</template>
