import { VueQueryPlugin } from '@tanstack/vue-query';
import { createApp } from 'vue';

import App from './App.vue';
import router from './routes/index.ts';
import './style.css';

createApp(App).use(VueQueryPlugin).use(router).mount('#app');
