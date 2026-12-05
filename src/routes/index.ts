import { createRouter, createWebHistory } from 'vue-router';

import Detail from '@/pages/Detail.vue';
import Home from '@/pages/Home.vue';
import NotFound from '@/pages/NotFound.vue';
import Search from '@/pages/Search.vue';
import Watch from '@/pages/Watch.vue';

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'home', component: Home },
    { path: '/search', name: 'search', component: Search },
    { path: '/detail/:type/:id', name: 'detail', component: Detail },
    { path: '/watch/:type/:id', name: 'watch', component: Watch },
    { path: '/:pathMatch(.*)*', name: 'not-found', component: NotFound },
  ],
});

export default router;
