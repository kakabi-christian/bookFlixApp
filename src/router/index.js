import {createRouter,createWebHistory} from 'vue-router';
import Connexion from '../pages/Connexion.vue';
import Inscription from '../pages/Inscription.vue';
import Accueil from '@/pages/AdminDashBoard/Accueil.vue';
import Avis from '@/pages/AdminDashBoard/Avis.vue';
import Film from '@/pages/AdminDashBoard/Film.vue';
import Livres from '@/pages/AdminDashBoard/Livres.vue';
import Notes from '@/pages/AdminDashBoard/Notes.vue';
import Stat from '@/pages/AdminDashBoard/Stat.vue';
import userHome from '@/pages/UserDashboard/userHome.vue';
import User from '@/pages/AdminDashBoard/User.vue';
import BookUser from '@/pages/UserDashboard/BookUser.vue';
import Affiche from '@/pages/UserDashboard/Affiche.vue';

const routes = [
  { path: '/', name: 'Connexion', component: Connexion },
  { path: '/Inscription', name: 'Inscription', component: Inscription },
  { path: '/Accueil', name: 'Accueil', component: Accueil },
  { path: '/Avis', name: 'Avis', component: Avis },
  { path: '/Film', name: 'Film', component: Film },
  { path: '/Livres', name: 'Livres', component: Livres },
  { path: '/Notes', name: 'Notes', component: Notes },
  { path: '/Stat', name: 'Stat', component: Stat },
  {path:'/User',name:'User',component:User},
  {path:'/userHome',name:'userHome',component:userHome},
  {path:'/BookUser',name:'BookUser',component:BookUser},
  {path:'/Affiche',name:'Affiche',component:Affiche}
];

const router = createRouter({
    history: createWebHistory(),
    routes
  });
  
  export default router;