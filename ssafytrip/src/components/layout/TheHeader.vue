<template>
  <header class="header">
    <div class="container header-container">
      <div class="logo">
        <h1>MyTrip</h1>
      </div>
      <nav class="nav">
        <ul class="nav-list">
          <li><a href="#" class="nav-link">명소 탐색</a></li>
          <li><a href="#" class="nav-link">여행 계획</a></li>
          <li><a href="#" class="nav-link">여행 후기</a></li>
          <li><a href="#" class="nav-link">공지사항</a></li>
        </ul>
      </nav>
      <div class="auth-buttons">
        <template v-if="auth.isLoggedIn">
          <div class="user-profile">
            <span class="user-greeting">안녕하세요, {{ auth.currentUser?.nickname }}님</span>
            <div class="user-actions">
              <button class="btn btn-outline">마이페이지</button>
              <button class="btn btn-secondary" @click="auth.logout">로그아웃</button>
            </div>
          </div>
        </template>
        <template v-else>
          <button class="btn btn-outline">로그인</button>
          <button class="btn btn-primary">회원가입</button>
        </template>
      </div>
      <button class="mobile-menu-btn">
        <span></span>
        <span></span>
        <span></span>
      </button>
    </div>
  </header>
</template>

<script setup>
import { inject } from 'vue'

const auth = inject('auth')
</script>

<style scoped>
.header {
  background-color: white;
  box-shadow: 0 4px 12px var(--shadow);
  position: sticky;
  top: 0;
  z-index: 100;
  padding: 0.5rem 0;
}

.header-container {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 70px;
}

.logo h1 {
  font-size: 2rem;
  font-weight: 700;
  color: var(--primary);
  letter-spacing: -0.5px;
  position: relative;
}

.logo h1::after {
  content: '';
  position: absolute;
  bottom: -4px;
  left: 0;
  width: 30px;
  height: 3px;
  background-color: var(--primary);
  border-radius: 2px;
}

.nav-list {
  display: flex;
  list-style: none;
  gap: 2rem;
}

.nav-link {
  text-decoration: none;
  color: var(--text-dark);
  font-weight: 500;
  transition: color 0.3s ease;
  position: relative;
  padding: 0.5rem 0;
}

.nav-link::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  width: 0;
  height: 2px;
  background-color: var(--primary);
  transition: width 0.3s ease;
}

.nav-link:hover {
  color: var(--primary);
}

.nav-link:hover::after {
  width: 100%;
}

.auth-buttons {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.user-profile {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.user-greeting {
  font-weight: 500;
  color: var(--text-medium);
}

.user-actions {
  display: flex;
  gap: 0.5rem;
}

.mobile-menu-btn {
  display: none;
  flex-direction: column;
  justify-content: space-between;
  width: 30px;
  height: 20px;
  background: transparent;
  border: none;
  cursor: pointer;
}

.mobile-menu-btn span {
  display: block;
  width: 100%;
  height: 2px;
  background-color: var(--text-dark);
  transition: all 0.3s ease;
}

@media (max-width: 992px) {
  .nav {
    display: none;
  }

  .mobile-menu-btn {
    display: flex;
  }

  .auth-buttons {
    display: none;
  }
}

@media (max-width: 768px) {
  .header-container {
    height: 60px;
  }

  .logo h1 {
    font-size: 1.75rem;
  }
}
</style>
