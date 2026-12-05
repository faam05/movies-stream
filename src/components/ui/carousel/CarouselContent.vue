<script setup lang="ts">
import { cn } from 'cn';

import { useCarousel } from './useCarousel';

import type { WithClassAsProps } from './interface';

defineOptions({
  inheritAttrs: false,
});

const props = defineProps<WithClassAsProps>();

const { carouselRef, orientation } = useCarousel();

const setCarouselRef = (el: unknown) => {
  carouselRef.value = el instanceof HTMLElement ? el : undefined;
};
</script>

<template>
  <div :ref="setCarouselRef" data-slot="carousel-content" class="overflow-hidden">
    <div :class="cn('flex', orientation === 'horizontal' ? '-ml-4' : '-mt-4 flex-col', props.class)" v-bind="$attrs">
      <slot />
    </div>
  </div>
</template>
