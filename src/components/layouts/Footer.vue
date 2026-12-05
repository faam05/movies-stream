<script setup lang="ts"></script>

<template>
  <footer class="mt-4 border-t border-white/5 py-10">
    <div
      class="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between"
    >
      <div>
        <p class="text-base font-bold text-white">Nobar</p>
        <p class="mt-1 max-w-md text-sm text-zinc-500">
          Website Katalog film &amp; serial yang super ringan dan clean.
        </p>
      </div>
      <nav class="flex gap-4 text-sm text-zinc-400">
        <RouterLink to="/" class="transition-colors hover:text-white">
          Beranda
        </RouterLink>
        <RouterLink to="/search" class="transition-colors hover:text-white">
          Cari
        </RouterLink>
      </nav>
    </div>
  </footer>
</template>
