import { createRouter, createWebHistory } from 'vue-router'

import HomePage from '@/components/pages/HomePage.vue'
import LoginPage from '@/components/pages/LoginPage.vue'
import RegisterPage from '@/components/pages/RegisterPage.vue'
import BoardPage from '@/components/pages/BoardPage.vue'
import AttractionsPage from '@/components/pages/AttractionsPage.vue'
import PlanCreatePage from '@/components/pages/PlanCreatePage.vue'
import ForgotPasswordPage from '@/components/pages/ForgotPasswordPage.vue'
import NoticePage from '@/components/pages/NoticePage.vue'
import BoardWritePage from '@/components/pages/BoardWritePage.vue'
import BoardDetailPage from '@/components/pages/BoardDetailPage.vue'
import NoticeDetailPage from '@/components/pages/NoticeDetailPage.vue'
import NoticeWritePage from '@/components/pages/NoticeWritePage.vue'

const routes = [
  { path: '/', name: 'Home', component: HomePage },
  { path: '/login', name: 'Login', component: LoginPage },
  { path: '/register', name: 'Register', component: RegisterPage },
  { path: '/board', name: 'Board', component: BoardPage },
  { path: '/board-write', name: 'BoardWrite', component: BoardWritePage },
  {
    path: '/board/:id',
    name: 'BoardDetail',
    component: BoardDetailPage,
    props: true, // URL 파라미터를 컴포넌트 props로 전달하고 싶을 때 사용
  },
  {
    path: '/board/edit/:id',
    name: 'BoardEdit',
    component: BoardWritePage,
    props: true,
  },
  { path: '/notice', name: 'Notice', component: NoticePage },
  {
    path: '/notice/:id',
    name: 'NoticeDetail',
    component: NoticeDetailPage,
    props: true,
  },
  {
    path: '/notice/edit/:id',
    name: 'NoticeEdit',
    component: NoticeWritePage,
    props: true,
  },
  { path: '/attractions', name: 'Attractions', component: AttractionsPage },
  { path: '/plan-create', name: 'PlanCreate', component: PlanCreatePage },
  { path: '/forgot-password', name: 'ForgotPassword', component: ForgotPasswordPage },
  { path: '/terms', name: 'Terms', component: () => import('@/components/pages/TermsPage.vue') },
  {
    path: '/privacy',
    name: 'Privacy',
    component: () => import('@/components/pages/PrivacyPage.vue'),
  },
  {
    path: '/mypage',
    name: 'MyPage',
    component: () => import('@/components/pages/MyPage.vue'),
  },
  {
    path: '/edit-profile',
    name: 'EditProfile',
    component: () => import('@/components/pages/EditProfileInfo.vue'),
  },
  {
    path: '/delete-account',
    name: 'DeleteAccount',
    component: () => import('@/components/pages/DeleteAccountPage.vue'),
  },
  {
    path: '/notice-write',
    name: 'NoticeWrite',
    component: () => import('@/components/pages/NoticeWritePage.vue'),
  },
  {
    path: '/ai',
    name: 'Ai',
    component: () => import('@/components/pages/RecommendationPage.vue'),
  },
  {
    path: '/user-management',
    name: 'UserManagement',
    component: () => import('@/components/pages/UserManagement.vue'),
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
