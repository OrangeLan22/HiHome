import { createApp } from 'vue';
import "@/style/style.scss";
import nav from './components/bingzheng/Navigation.vue';
import router from './router';
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'


import { createPinia } from "pinia";
import piniaPluginPersistedstate from "pinia-plugin-persistedstate";

const app = createApp(nav);
app.use(router);
app.use(ElementPlus);
app.mount("#nav");


const pinia = createPinia();
pinia.use(piniaPluginPersistedstate);
app.use(pinia);
