<script setup lang="ts">
defineProps(['count']);
</script>

<template>
  <div class="flex gap-3 overflow-hidden">
    <div
      v-for="i in Number(count) ?? 6"
      :key="i"
      class="w-[44%] shrink-0 sm:w-[30%] md:w-[23%] lg:w-[18.5%] xl:w-[15.5%]"
    >
      <div class="w-full">
        <div class="relative aspect-2/3 w-full overflow-hidden rounded-xl bg-zinc-800">
          <div
            class="absolute inset-0 -translate-x-full animate-shimmer bg-linear-to-r from-transparent via-white/10 to-transparent"
          />
        </div>
        <div class="mt-2 h-3.5 w-4/5 rounded bg-zinc-800" />
        <div class="mt-1.5 h-3 w-1/3 rounded bg-zinc-800" />
      </div>
    </div>
  </div>
</template>
