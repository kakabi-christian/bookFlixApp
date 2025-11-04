import './Style/Style.css'
import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import 'bootstrap/dist/css/bootstrap.min.css';
import './Style/admin.css'
import './Style/home.css'

createApp(App).use(router).mount('#app');