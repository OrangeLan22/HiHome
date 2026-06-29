import "@/style/style.scss"; // 导入样式文件
import { createApp } from 'vue';  // 导入 Vue 3
import ElementPlus from 'element-plus';  // 导入 ElementPlus 组件库
import 'element-plus/dist/index.css';  // 导入 ElementPlus 样式文件


import Login from './components/login/LoginApp.vue';  // 导入登录组件


import router from './router';  // 导入路由

import { createPinia } from "pinia";  // 导入 Pinia状态管理库
import piniaPluginPersistedstate from "pinia-plugin-persistedstate";  // 导入 Pinia 插件


const app = createApp(Login);  // 创建 Vue 实例
const pinia = createPinia(); // 创建 Pinia 实例
pinia.use(piniaPluginPersistedstate); // 使用持久化插件
app.use(pinia); // 确保在挂载之前使用 Pinia

app.use(router);  // 注册路由
app.use(ElementPlus);  // 注册 ElementPlus 组件库
app.mount("#login"); // 挂载到 login.html 中的元素
