import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/Home.vue'
import Team from '../views/Team.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'Home',
      component: HomeView
    },
    {
      path: '/team',
      name: 'Team',
      component: Team
    }
  ]
})

export default router