import { createApp } from 'vue'
import App from './App.vue'
import {createMemoryHistory, createRouter, createWebHistory} from 'vue-router'
import routes from "./config/routes";
const router = createRouter({
    history: createWebHistory(),
    routes,
})
createApp(App).use(router).mount('#app')
