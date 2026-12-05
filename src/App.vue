<script setup lang="ts">
import { VueQueryDevtools } from '@tanstack/vue-query-devtools';

import Footer from './components/layouts/Footer.vue';
import Header from './components/layouts/Header.vue';
</script>

<template>
  <div class="flex min-h-dvh flex-col overflow-x-clip">
    <Header />
    <main class="flex-1">
      <RouterView />
    </main>
    <Footer />
    <VueQueryDevtools />
  </div>
</template>
