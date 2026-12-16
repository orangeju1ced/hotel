import { createApp } from 'vue'
import App from './App.vue'
import router from '@/router/index.js';
import { auth } from '@/store/token.js';

const app = createApp(App);

app.use(router);
app.config.globalProperties.$auth = auth;

app.mount('#app');