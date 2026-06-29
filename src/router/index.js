import { createRouter, createWebHistory } from 'vue-router';
import Home from '../App.vue';
import Login from '../components/login/Login.vue';
import BHome from  '../components/bingzheng/Home.vue';
import Help from  '../components/bingzheng/Help.vue';
import DepressionInfo from  '../components/bingzheng/DepressionInfo.vue';
import Resources from'../components/bingzheng/Resources.vue';
import Contact from  '../components/bingzheng/Contact.vue';

const routes = [
  { path: '/', component: Home },
  { path: '/login', component: Login },
  { path: '/b/home', component: BHome }, // 默认路由
  { path: '/b/help', component: Help },
  { path: '/b/depression-info', component: DepressionInfo },
  { path: '/b/resources', component: Resources },
  { path: '/b/contact', component: Contact },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;



