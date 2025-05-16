<template>
  <div class="login-page">
    <div class="auth-background">
      <div class="container">
        <div class="auth-container">
          <div class="auth-card card">
            <div class="auth-header">
              <h1>로그인</h1>
              <p>MyTrip에 오신 것을 환영합니다</p>
            </div>

            <form @submit.prevent="handleLogin" class="auth-form">
              <div class="form-group">
                <label for="email">이메일</label>
                <div class="input-with-icon">
                  <span class="input-icon">✉️</span>
                  <input
                    type="email"
                    id="email"
                    v-model="loginEmail"
                    placeholder="이메일 주소를 입력하세요"
                    class="input-styled"
                    required
                  />
                </div>
              </div>

              <div class="form-group">
                <label for="password">비밀번호</label>
                <div class="input-with-icon">
                  <span class="input-icon">🔒</span>
                  <input
                    type="password"
                    id="password"
                    v-model="loginPassword"
                    placeholder="비밀번호를 입력하세요"
                    class="input-styled"
                    required
                  />
                </div>
              </div>

              <div class="form-options">
                <div class="remember-me">
                  <input
                    type="checkbox"
                    id="remember"
                    v-model="rememberMe"
                    class="checkbox-styled"
                  />
                  <label for="remember">로그인 상태 유지</label>
                </div>
                <a href="#" class="forgot-password"> 비밀번호 찾기 </a>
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

            <div class="social-login">
              <button class="btn btn-outline btn-block social-btn">
                <img
                  src="https://upload.wikimedia.org/wikipedia/commons/5/53/Google_%22G%22_Logo.svg"
                  alt="Google"
                />
                Google로 로그인
              </button>
              <button class="btn btn-outline btn-block social-btn">
                <img
                  src="https://developers.kakao.com/assets/img/about/logos/kakaolink/kakaolink_btn_medium.png"
                  alt="Kakao"
                />
                카카오로 로그인
              </button>
            </div>

            <div class="auth-footer">
              <p>
                계정이 없으신가요?
                <a href="#">회원가입</a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, inject } from 'vue'

const auth = inject('auth')

// 상태 관리
const loginEmail = ref('')
const loginPassword = ref('')
const rememberMe = ref(false)
const loginLoading = ref(false)

// 메서드
const handleLogin = async () => {
  loginLoading.value = true

  try {
    // 실제 구현에서는 API 호출
    await new Promise((resolve) => setTimeout(resolve, 1000))

    // 더미 사용자 데이터 (실제로는 API 응답)
    const user = {
      uid: 1,
      email: loginEmail.value,
      name: '홍길동',
      nickname: '여행자',
      role: 'GENERAL',
    }

    // 로그인 상태 업데이트
    auth.login(user)

    // 로그인 성공 메시지
    alert('로그인에 성공했습니다!')
  } catch (error) {
    console.error('로그인 실패:', error)
    alert('로그인에 실패했습니다. 이메일과 비밀번호를 확인해주세요.')
  } finally {
    loginLoading.value = false
  }
}
</script>

<style scoped>
.login-page {
  min-height: calc(100vh - 70px - 300px); /* 헤더와 푸터 높이를 뺀 값 */
}

.auth-background {
  background: linear-gradient(135deg, var(--primary-light), var(--primary));
  padding: 5rem 0;
  min-height: 100%;
}

.auth-container {
  max-width: 450px;
  margin: 0 auto;
}

.auth-card {
  padding: 2.5rem;
  background-color: white;
  border-radius: 12px;
  box-shadow: 0 15px 30px rgba(0, 0, 0, 0.1);
}

.auth-header {
  text-align: center;
  margin-bottom: 2.5rem;
}

.auth-header h1 {
  font-size: 2rem;
  margin-bottom: 0.75rem;
  color: var(--text-dark);
}

.auth-header p {
  color: var(--text-medium);
}

.auth-form {
  margin-bottom: 2rem;
}

.form-group {
  margin-bottom: 1.5rem;
}

.form-group label {
  display: block;
  margin-bottom: 0.5rem;
  font-weight: 500;
  color: var(--text-dark);
}

.input-with-icon {
  position: relative;
}

.input-icon {
  position: absolute;
  left: 1rem;
  top: 50%;
  transform: translateY(-50%);
  color: var(--text-medium);
}

.input-styled {
  width: 100%;
  padding: 0.75rem;
  padding-left: 2.5rem;
  border: 1px solid var(--border);
  border-radius: 8px;
  transition: all 0.3s ease;
}

.input-styled:focus {
  border-color: var(--primary);
  box-shadow: 0 0 0 3px var(--primary-light);
  outline: none;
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

.social-login {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-bottom: 2rem;
}

.social-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  transition: all 0.3s ease;
}

.social-btn:hover {
  transform: translateY(-3px);
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
}

.social-btn img {
  width: 24px;
  height: 24px;
}

.auth-footer {
  text-align: center;
  color: var(--text-medium);
}

.auth-footer a {
  color: var(--primary);
  text-decoration: none;
  font-weight: 500;
  transition: color 0.3s ease;
}

.auth-footer a:hover {
  color: var(--primary-dark);
  text-decoration: underline;
}

@media (max-width: 768px) {
  .auth-background {
    padding: 3rem 1rem;
  }

  .auth-card {
    padding: 2rem 1.5rem;
  }

  .auth-header h1 {
    font-size: 1.75rem;
  }
}
</style>
