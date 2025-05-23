<template>
  <div class="forgot-password-page">
    <div class="auth-background">
      <div class="container">
        <div class="auth-container">
          <div class="auth-card card">
            <div class="auth-header">
              <h1>비밀번호 찾기/변경</h1>
              <p>가입한 이메일 주소를 입력하시면 비밀번호 재설정 링크를 보내드립니다</p>
            </div>

            <form @submit.prevent="handleForgotPassword" class="auth-form">
              <div class="form-group">
                <label for="email">이메일</label>
                <div class="input-with-icon">
                  <span class="input-icon">✉️</span>
                  <input
                    type="email"
                    id="email"
                    v-model="email"
                    placeholder="가입한 이메일 주소를 입력하세요"
                    class="input-styled"
                    required
                  />
                </div>
              </div>

              <button type="submit" class="btn btn-primary btn-block" :disabled="isLoading">
                <span v-if="isLoading">
                  <span class="btn-spinner"></span>
                  처리 중...
                </span>
                <span v-else>비밀번호 재설정 링크 전송</span>
              </button>
            </form>

            <div v-if="isEmailSent" class="success-message">
              <div class="success-icon">✓</div>
              <p>비밀번호 재설정 링크가 이메일로 전송되었습니다.</p>
              <p class="success-sub">이메일을 확인하여 비밀번호를 재설정해주세요.</p>
            </div>

            <div class="auth-footer">
              <p>
                <router-link to="/login">로그인 페이지로 돌아가기</router-link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const email = ref('')
const isLoading = ref(false)
const isEmailSent = ref(false)

const handleForgotPassword = async () => {
  if (!email.value) {
    alert('이메일을 입력해주세요.')
    return
  }

  isLoading.value = true

  try {
    // 실제 구현에서는 API 호출
    await new Promise((resolve) => setTimeout(resolve, 1500))

    // 이메일 전송 성공 처리
    isEmailSent.value = true

    // 실제 구현에서는 아래 코드 대신 성공 메시지 표시
    // setTimeout(() => {
    //   router.push('/login')
    // }, 3000)
  } catch (error) {
    console.error('비밀번호 찾기 요청 실패:', error)
    alert('비밀번호 찾기 요청에 실패했습니다. 다시 시도해주세요.')
  } finally {
    isLoading.value = false
  }
}
</script>

<style scoped>
.forgot-password-page {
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

.success-message {
  background-color: #e8f5e9;
  border-radius: 8px;
  padding: 1.5rem;
  text-align: center;
  margin-bottom: 2rem;
  animation: fadeIn 0.5s ease;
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

.success-icon {
  width: 50px;
  height: 50px;
  background-color: var(--success);
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  margin: 0 auto 1rem;
}

.success-sub {
  font-size: 0.9rem;
  color: var(--text-medium);
  margin-top: 0.5rem;
}

.auth-footer {
  text-align: center;
  color: var(--text-medium);
  margin-top: 1.5rem;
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
