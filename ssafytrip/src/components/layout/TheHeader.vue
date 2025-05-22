<template>
  <header class="header">
    <div class="container">
      <div class="header-content">
        <div class="logo">
          <router-link to="/" class="logo-link">
            <h1>MyTrip</h1>
          </router-link>
        </div>

        <nav class="nav-desktop">
          <ul class="nav-links">
            <li><router-link to="/attractions">명소 탐색</router-link></li>
            <li><router-link to="/plan-create">여행 계획</router-link></li>
            <li><router-link to="/board">게시판</router-link></li>
            <li><router-link to="/community">커뮤니티</router-link></li>
          </ul>
        </nav>

        <div class="auth-buttons">
          <template v-if="isLoggedIn">
            <span class="user-greeting">안녕하세요, {{ user.nickname }}님</span>
            <div class="dropdown">
              <button class="btn btn-outline dropdown-toggle" @click="toggleDropdown">
                <span class="user-icon">👤</span>
                <span class="dropdown-arrow">▼</span>
              </button>
              <div class="dropdown-menu" :class="{ show: isDropdownOpen }">
                <router-link to="/mypage" class="dropdown-item">마이페이지</router-link>
                <router-link to="/settings" class="dropdown-item">설정</router-link>
                <button @click="logout" class="dropdown-item">로그아웃</button>
              </div>
            </div>
          </template>
          <template v-else>
            <router-link to="/login" class="btn btn-outline">로그인</router-link>
            <router-link to="/register" class="btn btn-primary">회원가입</router-link>
          </template>
        </div>

        <button class="mobile-menu-button" @click="toggleMobileMenu" aria-label="메뉴 열기">
          <span class="hamburger-icon" :class="{ active: isMobileMenuOpen }">
            <span></span>
            <span></span>
            <span></span>
          </span>
        </button>
      </div>

      <!-- 모바일 메뉴 -->
      <div class="mobile-menu" :class="{ open: isMobileMenuOpen }">
        <nav class="nav-mobile">
          <ul class="mobile-nav-links">
            <li><router-link to="/attractions" @click="closeMobileMenu">명소 탐색</router-link></li>
            <li><router-link to="/plan-create" @click="closeMobileMenu">여행 계획</router-link></li>
            <li><router-link to="/board" @click="closeMobileMenu">여행 후기</router-link></li>
            <li><router-link to="/community" @click="closeMobileMenu">커뮤니티</router-link></li>
          </ul>

          <div class="mobile-auth-buttons">
            <template v-if="isLoggedIn">
              <div class="mobile-user-info">
                <span class="user-icon-large">👤</span>
                <span class="user-greeting">안녕하세요, {{ user.nickname }}님</span>
              </div>
              <router-link to="/mypage" class="btn btn-outline btn-block" @click="closeMobileMenu"
                >마이페이지</router-link
              >
              <router-link to="/settings" class="btn btn-outline btn-block" @click="closeMobileMenu"
                >설정</router-link
              >
              <button @click="logoutAndClose" class="btn btn-primary btn-block">로그아웃</button>
            </template>
            <template v-else>
              <router-link to="/login" class="btn btn-outline btn-block" @click="closeMobileMenu"
                >로그인</router-link
              >
              <router-link to="/register" class="btn btn-primary btn-block" @click="closeMobileMenu"
                >회원가입</router-link
              >
            </template>
          </div>
        </nav>
      </div>
    </div>
  </header>
</template>

<script setup>
import { ref, onMounted } from 'vue'

// 상태 관리
const isDropdownOpen = ref(false)
const isMobileMenuOpen = ref(false)

// 로그인 상태 확인 (실제 구현에서는 상태 관리 라이브러리나 컴포지션 API 사용)
const isLoggedIn = ref(false)
const user = ref({
  nickname: '여행자',
  email: 'user@example.com',
})

// 컴포넌트 마운트 시 로그인 상태 확인
onMounted(() => {
  checkLoginStatus()

  // 모바일 메뉴가 열려있을 때 스크롤 방지
  watchMobileMenuState()

  // 화면 크기가 변경될 때 모바일 메뉴 닫기
  window.addEventListener('resize', handleResize)

  // 클릭 이벤트 리스너 추가 (드롭다운 외부 클릭 시 닫기)
  document.addEventListener('click', handleOutsideClick)
})

// 로그인 상태 확인 (실제 구현에서는 API 호출 또는 localStorage 확인)
const checkLoginStatus = () => {
  const storedUser = localStorage.getItem('user')
  if (storedUser) {
    try {
      const parsedUser = JSON.parse(storedUser)
      user.value = parsedUser
      isLoggedIn.value = true
    } catch (error) {
      console.error('사용자 정보 파싱 오류:', error)
      isLoggedIn.value = false
    }
  } else {
    isLoggedIn.value = false
  }
}

// 드롭다운 토글
const toggleDropdown = (event) => {
  event.stopPropagation()
  isDropdownOpen.value = !isDropdownOpen.value
}

// 모바일 메뉴 토글
const toggleMobileMenu = () => {
  isMobileMenuOpen.value = !isMobileMenuOpen.value

  // 모바일 메뉴가 열려있을 때 body 스크롤 방지
  if (isMobileMenuOpen.value) {
    document.body.style.overflow = 'hidden'
  } else {
    document.body.style.overflow = ''
  }
}

// 모바일 메뉴 닫기
const closeMobileMenu = () => {
  isMobileMenuOpen.value = false
  document.body.style.overflow = ''
}

// 로그아웃 및 모바일 메뉴 닫기
const logoutAndClose = () => {
  logout()
  closeMobileMenu()
}

// 로그아웃
const logout = () => {
  // 실제 구현에서는 API 호출 및 상태 관리 라이브러리 업데이트
  localStorage.removeItem('user')
  isLoggedIn.value = false
  user.value = {}
  isDropdownOpen.value = false
}

// 화면 크기 변경 시 모바일 메뉴 닫기
const handleResize = () => {
  if (window.innerWidth > 768 && isMobileMenuOpen.value) {
    closeMobileMenu()
  }
}

// 드롭다운 외부 클릭 시 닫기
const handleOutsideClick = (event) => {
  const dropdown = document.querySelector('.dropdown')
  if (dropdown && !dropdown.contains(event.target) && isDropdownOpen.value) {
    isDropdownOpen.value = false
  }
}

// 모바일 메뉴 상태 감시
const watchMobileMenuState = () => {
  // 모바일 메뉴가 열려있을 때 body 스크롤 방지
  if (isMobileMenuOpen.value) {
    document.body.style.overflow = 'hidden'
  } else {
    document.body.style.overflow = ''
  }
}
</script>

<style scoped>
.header {
  background-color: white;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  position: sticky;
  top: 0;
  z-index: 1000;
}

.header-content {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1rem 0;
}

.logo-link {
  text-decoration: none;
  color: var(--primary);
  display: flex;
  align-items: center;
}

.logo h1 {
  font-size: 1.8rem;
  margin: 0;
  font-weight: 700;
  background: linear-gradient(135deg, var(--primary), var(--primary-dark));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.nav-desktop {
  display: flex;
}

.nav-links {
  display: flex;
  list-style: none;
  margin: 0;
  padding: 0;
  gap: 2rem;
}

.nav-links li a {
  color: var(--text-dark);
  text-decoration: none;
  font-weight: 500;
  padding: 0.5rem 0;
  position: relative;
  transition: color 0.3s ease;
}

.nav-links li a:hover {
  color: var(--primary);
}

.nav-links li a::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  width: 0;
  height: 2px;
  background-color: var(--primary);
  transition: width 0.3s ease;
}

.nav-links li a:hover::after,
.nav-links li a.router-link-active::after {
  width: 100%;
}

.nav-links li a.router-link-active {
  color: var(--primary);
}

.auth-buttons {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.user-greeting {
  display: none;
  color: var(--text-dark);
  font-weight: 500;
  margin-right: 0.5rem;
}

@media (min-width: 992px) {
  .user-greeting {
    display: block;
  }
}

.dropdown {
  position: relative;
}

.dropdown-toggle {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 1rem;
}

.user-icon {
  font-size: 1.2rem;
}

.dropdown-arrow {
  font-size: 0.7rem;
  transition: transform 0.3s ease;
}

.dropdown-toggle:hover .dropdown-arrow {
  transform: rotate(180deg);
}

.dropdown-menu {
  position: absolute;
  top: 100%;
  right: 0;
  background-color: white;
  border-radius: 8px;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
  min-width: 180px;
  padding: 0.5rem 0;
  display: none;
  z-index: 1000;
}

.dropdown-menu.show {
  display: block;
  animation: fadeIn 0.3s ease;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.dropdown-item {
  display: block;
  padding: 0.75rem 1.5rem;
  color: var(--text-dark);
  text-decoration: none;
  transition: background-color 0.3s ease;
  text-align: left;
  border: none;
  background: none;
  width: 100%;
  cursor: pointer;
  font-size: 1rem;
}

.dropdown-item:hover {
  background-color: var(--primary-bg);
  color: var(--primary);
}

/* 모바일 메뉴 */
.mobile-menu-button {
  display: none;
  background: none;
  border: none;
  cursor: pointer;
  padding: 0.5rem;
}

.hamburger-icon {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  width: 24px;
  height: 18px;
  position: relative;
}

.hamburger-icon span {
  display: block;
  height: 2px;
  width: 100%;
  background-color: var(--text-dark);
  border-radius: 2px;
  transition: all 0.3s ease;
}

.hamburger-icon.active span:nth-child(1) {
  transform: translateY(8px) rotate(45deg);
}

.hamburger-icon.active span:nth-child(2) {
  opacity: 0;
}

.hamburger-icon.active span:nth-child(3) {
  transform: translateY(-8px) rotate(-45deg);
}

.mobile-menu {
  display: none;
  background-color: white;
  position: fixed;
  top: 70px; /* 헤더 높이에 맞게 조정 */
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 999;
  padding: 2rem;
  transform: translateX(100%);
  transition: transform 0.3s ease;
  overflow-y: auto;
}

.mobile-menu.open {
  transform: translateX(0);
}

.mobile-nav-links {
  list-style: none;
  padding: 0;
  margin: 0 0 2rem 0;
}

.mobile-nav-links li {
  margin-bottom: 1.5rem;
}

.mobile-nav-links li a {
  color: var(--text-dark);
  text-decoration: none;
  font-size: 1.2rem;
  font-weight: 500;
  display: block;
  padding: 0.5rem 0;
  transition: color 0.3s ease;
}

.mobile-nav-links li a:hover,
.mobile-nav-links li a.router-link-active {
  color: var(--primary);
}

.mobile-auth-buttons {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-top: 2rem;
}

.mobile-user-info {
  display: flex;
  align-items: center;
  margin-bottom: 1.5rem;
}

.user-icon-large {
  font-size: 2rem;
  margin-right: 1rem;
}

.btn-block {
  width: 100%;
  text-align: center;
}

@media (max-width: 992px) {
  .nav-desktop {
    display: none;
  }

  .auth-buttons {
    display: none;
  }

  .mobile-menu-button {
    display: block;
  }

  .mobile-menu {
    display: block;
  }
}

@media (min-width: 993px) {
  .mobile-menu {
    display: none !important;
  }
}
</style>
