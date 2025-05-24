<template>
  <div class="login-page">
    <AuthCard title="로그인" subtitle="MyTrip에 오신 것을 환영합니다">
      <form @submit.prevent="handleLogin" class="auth-form">
        <IconInput
          id="email"
          label="이메일"
          icon="✉️"
          type="email"
          v-model="loginEmail"
          placeholder="이메일 주소를 입력하세요"
          required
        />

        <IconInput
          id="password"
          label="비밀번호"
          icon="🔒"
          type="password"
          v-model="loginPassword"
          placeholder="비밀번호를 입력하세요"
          required
        />

        <div class="form-options">
          <div class="remember-me">
            <input type="checkbox" id="remember" v-model="rememberMe" class="checkbox-styled" />
            <label for="remember">로그인 유지</label>
          </div>
          <router-link to="/forgot-password" class="forgot-password"> 비밀번호 찾기 </router-link>
        </div>

        <button type="submit" class="btn btn-primary btn-block" :disabled="loginLoading">
          <span v-if="loginLoading">
            <span class="btn-spinner"></span>
            로그인 중...
          </span>
          <span v-else>로그인</span>
        </button>
      </form>

      <div class="auth-divider">
        <span>또는</span>
      </div>

      <SocialLoginButtons @social-login="handleSocialLogin" />

      <template #footer>
        <p>
          계정이 없으신가요?
          <router-link to="/register">회원가입</router-link>
        </p>
      </template>
    </AuthCard>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import AuthCard from '../auth/AuthCard.vue'
import IconInput from '../auth/IconInput.vue'
import SocialLoginButtons from '../auth/SocialLoginButtons.vue'
import { useUserStore } from '@/store/user'

const router = useRouter()

// 상태 관리
const loginPassword = ref('')
const rememberMe = ref(localStorage.getItem('email') ? true : false)
const loginEmail = ref(rememberMe.value ? localStorage.getItem('email') : '')
const loginLoading = ref(false)

const userStore = useUserStore()
const user = ref({
  email: loginEmail,
  password: loginPassword,
})

// 메서드
const handleLogin = async () => {
  loginLoading.value = true

  try {
    // 실제 구현에서는 API 호출
    await userStore.login(user.value)

    // 로그인 성공 메시지
    alert('로그인에 성공했습니다!')

    // 홈페이지로 이동
    router.replace('/')
  } catch (error) {
    console.error('로그인 실패:', error)
    alert('로그인에 실패했습니다. 이메일과 비밀번호를 확인해주세요.')
  } finally {
    loginLoading.value = false
  }
  // console.log(rememberMe.value)
  if (rememberMe.value) {
    localStorage.setItem('email', user.value.email)
  } else {
    localStorage.removeItem('email')
  }
}

const handleSocialLogin = (provider) => {
  console.log(`${provider} 로그인 시도`)
  // 실제 구현에서는 소셜 로그인 API 호출
  alert(`${provider} 로그인은 현재 개발 중입니다.`)
}
</script>

<style scoped>
.login-page {
  min-height: calc(100vh - 70px - 300px); /* 헤더와 푸터 높이를 뺀 값 */
}

.auth-form {
  margin-bottom: 2rem;
}

.form-options {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
}

.remember-me {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.checkbox-styled {
  width: 18px;
  height: 18px;
  accent-color: var(--primary);
}

.forgot-password {
  color: var(--primary);
  text-decoration: none;
  font-size: 0.9rem;
  transition: color 0.3s ease;
}

.forgot-password:hover {
  color: var(--primary-dark);
  text-decoration: underline;
}

.btn-block {
  width: 100%;
  padding: 0.85rem;
  font-size: 1rem;
  display: flex;
  justify-content: center;
  align-items: center;
}

.btn-spinner {
  display: inline-block;
  width: 20px;
  height: 20px;
  border: 3px solid rgba(255, 255, 255, 0.3);
  border-radius: 50%;
  border-top-color: white;
  animation: spin 1s ease-in-out infinite;
  margin-right: 0.5rem;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

.auth-divider {
  position: relative;
  text-align: center;
  margin: 2rem 0;
}

.auth-divider::before {
  content: '';
  position: absolute;
  top: 50%;
  left: 0;
  right: 0;
  height: 1px;
  background-color: var(--border);
}

.auth-divider span {
  position: relative;
  background-color: white;
  padding: 0 1rem;
  color: var(--text-medium);
}
</style>
