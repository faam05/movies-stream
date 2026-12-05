import { VueQueryPlugin } from '@tanstack/vue-query';
import { createApp } from 'vue';

import App from './App.vue';
import router from './routes/index.ts';
import './style.css';

const app = createApp(App);

app.config.errorHandler = (err, instance, info) => {
  console.error('Error:', err);
  console.error('Instance:', instance);
  console.error('Info:', info);
};
app.use(VueQueryPlugin).use(router).mount('#app');
