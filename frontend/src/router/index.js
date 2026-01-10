import { createRouter, createWebHistory } from 'vue-router'

import Login from '/src/views/Login.vue'
import LoginVerify from '/src/views/LoginVerify.vue'
import Register from '/src/views/Register.vue'
import ForgottenPassword from '/src/views/ForgottenPassword.vue'
import VisitList from '/src/views/VisitList.vue'
import RegisterVerify from '/src/views/RegisterVerify.vue'
import SetNamePassword from '/src/views/SetNamePassword.vue'
import ForgottenPasswordVerify from '/src/views/ForgottenPasswordVerify.vue'
import ResetPassword from '/src/views/ResetPassword.vue'

const routes = [
  {
    path: '/',
    component: Login,
  },
  {
    path:'/login',
    component: Login
  },
  {
    path: '/login_verify',
    component: LoginVerify,
  },
  {
    path: '/register',
    component: Register,
  },
  {
    path: '/register_verify',
    component: RegisterVerify
  }, 
  {
    path: "/visit_list",
    component: VisitList,
  },
  {
    path: "/set_name_password",
    component: SetNamePassword,
  },
  {
    path: "/forgotten_password",
    component: ForgottenPassword,
  },
  {
    path:'/forgotten_password_verify',
    component: ForgottenPasswordVerify,
  },
  {
    path:'/reset_password',
    component: ResetPassword,
  },
]

const router = createRouter({
  history: createWebHistory('/'),
  routes
})

export default router