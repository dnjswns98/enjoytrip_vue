<template>
  <div class="app">
    <!-- 헤더 컴포넌트 -->
    <TheHeader />

    <!-- 메인 콘텐츠 -->
    <main class="main-content">
      <router-view />
      <!-- 
        원하는 페이지만 주석 해제하여 사용하세요.
        한 번에 하나의 페이지만 주석 해제하는 것이 좋습니다.
      -->

      <!-- 홈페이지 -->
      <!-- <HomePage /> -->

      <!-- 명소 탐색 페이지 -->
      <!-- <AttractionsPage /> -->

      <!-- 여행 계획 페이지 -->
      <!-- <PlanCreatePage /> -->

      <!-- 게시판 페이지 -->
      <!-- <BoardPage /> -->

      <!-- 로그인 페이지 -->
      <!-- <LoginPage /> -->

      <!-- 회원가입 페이지 -->
      <!-- <RegisterPage /> -->
    </main>

    <!-- 푸터 컴포넌트 -->
    <TheFooter />
  </div>
</template>

<script setup>
import { ref, provide, onMounted } from 'vue'
import TheHeader from './components/layout/TheHeader.vue'
import TheFooter from './components/layout/TheFooter.vue'
import HomePage from './components/pages/HomePage.vue'
import AttractionsPage from './components/pages/AttractionsPage.vue'
import PlanCreatePage from './components/pages/PlanCreatePage.vue'
import BoardPage from './components/pages/BoardPage.vue'
import LoginPage from './components/pages/LoginPage.vue'
import RegisterPage from './components/pages/RegisterPage.vue'

// 인증 상태
const isLoggedIn = false
const currentUser = null

// 인증 관련 메서드
const login = (user) => {
  currentUser.value = user
  isLoggedIn.value = true
  localStorage.setItem('user', JSON.stringify(user))
}

const logout = () => {
  currentUser.value = null
  isLoggedIn.value = false
  localStorage.removeItem('user')
}

// 인증 상태를 provide로 제공
const auth = ref({
  isLoggedIn,
  currentUser,
  login,
  logout,
})

provide('auth', auth)

// 로컬 스토리지에서 사용자 정보 복원
onMounted(() => {
  const storedUser = localStorage.getItem('user')
  if (storedUser) {
    try {
      // const user = JSON.parse(storedUser)
      const user = JSON.parse(storedUser)
      currentUser.value = user
      isLoggedIn.value = true
    } catch (e) {
      console.error('저장된 사용자 정보를 복원하는 중 오류가 발생했습니다:', e)
      localStorage.removeItem('user')
    }
  }
})
</script>

<style>
@import url('https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@300;400;500;700&display=swap');

:root {
  /* 하늘색 계열의 새로운 색상 팔레트 */
  --primary: #4cacff;
  --primary-dark: #1e88e5;
  --primary-light: #bbdefb;
  --primary-bg: #e3f2fd;
  --secondary: #ff6b6b;
  --secondary-dark: #e53935;
  --accent: #ffd166;
  --text-dark: #2c3e50;
  --text-medium: #546e7a;
  --text-light: #ffffff;
  --background: #f8fafc;
  --card-bg: #ffffff;
  --border: #e0e7ff;
  --shadow: rgba(0, 123, 255, 0.1);
  --success: #06d6a0;
  --warning: #ffd166;
  --error: #ef476f;
}

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Noto Sans KR', sans-serif;
  color: var(--text-dark);
  background-color: var(--background);
  line-height: 1.6;
}

.app {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.main-content {
  flex: 1;
  padding: 2rem 0;
}

.container {
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1.5rem;
}

.btn {
  display: inline-block;
  padding: 0.6rem 1.2rem;
  border-radius: 8px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
  border: none;
  font-size: 0.95rem;
  letter-spacing: 0.02em;
}

.btn-primary {
  background-color: var(--primary);
  color: white;
  box-shadow: 0 4px 6px var(--shadow);
}

.btn-primary:hover {
  background-color: var(--primary-dark);
  transform: translateY(-2px);
  box-shadow: 0 6px 8px var(--shadow);
}

.btn-primary:active {
  transform: translateY(0);
}

.btn-secondary {
  background-color: var(--secondary);
  color: white;
  box-shadow: 0 4px 6px rgba(239, 71, 111, 0.2);
}

.btn-secondary:hover {
  background-color: var(--secondary-dark);
  transform: translateY(-2px);
  box-shadow: 0 6px 8px rgba(239, 71, 111, 0.2);
}

.btn-outline {
  background-color: transparent;
  border: 2px solid var(--primary);
  color: var(--primary);
}

.btn-outline:hover {
  background-color: var(--primary);
  color: white;
  transform: translateY(-2px);
}

.card {
  background-color: var(--card-bg);
  border-radius: 12px;
  box-shadow: 0 8px 16px var(--shadow);
  overflow: hidden;
  transition:
    transform 0.3s ease,
    box-shadow 0.3s ease;
}

.card:hover {
  transform: translateY(-5px);
  box-shadow: 0 12px 20px var(--shadow);
}

h1,
h2,
h3,
h4,
h5,
h6 {
  font-weight: 700;
  line-height: 1.3;
  margin-bottom: 0.5rem;
  color: var(--text-dark);
}

a {
  color: var(--primary);
  text-decoration: none;
  transition: color 0.3s ease;
}

a:hover {
  color: var(--primary-dark);
}

input,
select,
textarea {
  font-family: 'Noto Sans KR', sans-serif;
  font-size: 1rem;
  transition:
    border-color 0.3s ease,
    box-shadow 0.3s ease;
}

input:focus,
select:focus,
textarea:focus {
  outline: none;
  border-color: var(--primary);
  box-shadow: 0 0 0 3px var(--primary-light);
}

.page-title {
  font-size: 2.5rem;
  text-align: center;
  margin-bottom: 2rem;
  color: var(--text-dark);
  position: relative;
  padding-bottom: 1rem;
}

.page-title::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 80px;
  height: 4px;
  background-color: var(--primary);
  border-radius: 2px;
}

.section-title {
  font-size: 2rem;
  margin-bottom: 1rem;
  color: var(--text-dark);
}

.section-description {
  color: var(--text-medium);
  margin-bottom: 2rem;
  max-width: 800px;
}

@media (max-width: 768px) {
  .page-title {
    font-size: 2rem;
  }

  .section-title {
    font-size: 1.75rem;
  }

  .btn {
    padding: 0.5rem 1rem;
  }
}
</style>
