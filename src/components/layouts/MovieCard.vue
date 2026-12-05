<script setup lang="ts">
import { detailPath, year } from '@/lib/helper';
import { IconStar } from '@tabler/icons-vue';
import { ref } from 'vue';

const { item, priority } = defineProps(['item', 'priority']);

const type = item.type === 'tv' ? 'tv' : 'movie';
const id = item.tmdbId ?? item.id;
const title = item.title || item.name || 'Tanpa judul';
const y = year(item.release_date);

const broken = ref(false);
</script>

<template>
  <RouterLink
    :to="detailPath(type, id)"
    class="group block w-full rounded-xl focus-visible:outline-none space-y-2"
    :aria-label="`${title}${y ? ` (${y})` : ''}-detail`"
  >
    <div
      class="relative aspect-2/3 w-full overflow-hidden rounded-xl bg-zinc-800 shadow-card ring-1 ring-white/5 transition-transform duration-300 group-hover:-translate-y-1 group-hover:ring-primary"
    >
      <div
        v-if="broken || !item.poster"
        class="flex h-full w-full items-center justify-center bg-linear-to-br from-zinc-800 to-zinc-900 p-3 text-center text-xs text-zinc-500"
      >
        {{ title }}
      </div>
      <img
        v-else
        :src="item.poster"
        :alt="title"
        :loading="priority ? 'eager' : 'lazy'"
        decoding="async"
        :fetchpriority="priority ? 'high' : 'auto'"
        @error="broken = true"
        class="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
      />
      <span
        v-if="item.rating && item.rating > 0"
        class="absolute left-2 top-2 inline-flex items-center gap-1 rounded-md bg-black/70 px-1.5 py-0.5 text-xs font-semibold text-amber-300 backdrop-blur-sm"
      >
        <IconStar class="h-3 w-3" />
        {{ Number(item.rating).toFixed(1) }}
      </span>
      <span
        v-if="item.type === 'tv'"
        class="absolute right-2 top-2 rounded-md bg-primary px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white"
      >
        TV
      </span>
    </div>

    <div class="mt-2 px-0.5">
      <h3
        class="line-clamp-2 text-sm font-medium leading-snug text-zinc-100 transition-colors group-hover:text-primary"
      >
        {{ title }}
      </h3>
      <p v-if="y" class="mt-0.5 text-xs text-zinc-500">{{ y }}</p>
    </div>
  </RouterLink>
</template>
