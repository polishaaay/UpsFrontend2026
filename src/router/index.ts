import { createRouter, createWebHistory } from 'vue-router'

import GroupInfo from "@/components/GroupInfo.vue";
import AddStudent from '@/components/forms/AddStudent.vue';
import NewGroup from '@/components/forms/NewGroup.vue';
import GroupsView from '@/components/GroupsView.vue';

const routes = [
  { path: '/', name: 'home', component: GroupsView },
  { path: '/group-info/:groupId', name: 'group-info', component: GroupInfo, props: true },
  { path: '/add-student', name: 'add-student', component: AddStudent },
  { path: '/new-group', name: 'new-group', component: NewGroup },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
