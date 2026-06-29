import "@/style/style.scss";  // 导入样式文件
import { createApp } from 'vue';  // 导入 vue
import chat from './components/chatroom/ChatApp.vue';  // 导入组件
// import router from './router';  // 导入路由
import { createPinia } from "pinia";  // 导入 pinia
import piniaPluginPersistedstate from "pinia-plugin-persistedstate";  // 导入 pinia 插件


const app = createApp(chat);  // 创建 vue 实例
const pinia = createPinia();

pinia.use(piniaPluginPersistedstate);
app.use(pinia);
// app.use(router);  // 注册路由
app.mount("#chat"); // 挂载到 login.html 中的元素



