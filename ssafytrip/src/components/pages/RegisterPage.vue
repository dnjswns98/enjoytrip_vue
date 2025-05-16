<template>
  <div class="register-page">
    <div class="container">
      <div class="auth-container">
        <div class="auth-card card">
          <div class="auth-header">
            <h1>회원가입</h1>
            <p>MyTrip에 가입하고 여행의 즐거움을 경험하세요</p>
          </div>

          <form @submit.prevent="handleRegister" class="auth-form">
            <div class="form-group">
              <label for="name">이름</label>
              <input
                type="text"
                id="name"
                v-model="registerForm.name"
                placeholder="이름을 입력하세요"
                required
              />
            </div>

            <div class="form-group">
              <label for="nickname">닉네임</label>
              <input
                type="text"
                id="nickname"
                v-model="registerForm.nickname"
                placeholder="닉네임을 입력하세요"
                required
              />
            </div>

            <div class="form-group">
              <label for="register-email">이메일</label>
              <input
                type="email"
                id="register-email"
                v-model="registerForm.email"
                placeholder="이메일 주소를 입력하세요"
                required
              />
            </div>

            <div class="form-group">
              <label for="register-password">비밀번호</label>
              <input
                type="password"
                id="register-password"
                v-model="registerForm.password"
                placeholder="비밀번호를 입력하세요"
                required
              />
              <p class="form-hint">8자 이상, 영문, 숫자, 특수문자를 포함해야 합니다.</p>
            </div>

            <div class="form-group">
              <label for="confirm-password">비밀번호 확인</label>
              <input
                type="password"
                id="confirm-password"
                v-model="registerForm.confirmPassword"
                placeholder="비밀번호를 다시 입력하세요"
                required
              />
            </div>

            <div class="form-agreements">
              <div class="agreement-item">
                <input type="checkbox" id="terms" v-model="registerForm.termsAgreed" required />
                <label for="terms">
                  <span class="required">[필수]</span> 이용약관에 동의합니다.
                  <a href="#" class="view-terms">보기</a>
                </label>
              </div>

              <div class="agreement-item">
                <input type="checkbox" id="privacy" v-model="registerForm.privacyAgreed" required />
                <label for="privacy">
                  <span class="required">[필수]</span> 개인정보 처리방침에 동의합니다.
                  <a href="#" class="view-terms">보기</a>
                </label>
              </div>

              <div class="agreement-item">
                <input type="checkbox" id="marketing" v-model="registerForm.marketingAgreed" />
                <label for="marketing">
                  <span class="optional">[선택]</span> 마케팅 정보 수신에 동의합니다.
                </label>
              </div>
            </div>

            <button type="submit" class="btn btn-primary btn-block" :disabled="registerLoading">
              <span v-if="registerLoading">가입 중...</span>
              <span v-else>회원가입</span>
            </button>
          </form>

          <div class="auth-footer">
            <p>
              이미 계정이 있으신가요?
              <a href="#">로그인</a>
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref } from 'vue'

// 상태 관리
const registerForm = reactive({
  name: '',
  nickname: '',
  email: '',
  password: '',
  confirmPassword: '',
  termsAgreed: false,
  privacyAgreed: false,
  marketingAgreed: false,
})
const registerLoading = ref(false)

// 메서드
const handleRegister = async () => {
  // 비밀번호 확인
  if (registerForm.password !== registerForm.confirmPassword) {
    alert('비밀번호가 일치하지 않습니다.')
    return
  }

  // 비밀번호 유효성 검사
  const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&])[A-Za-z\d@$!%*#?&]{8,}$/
  if (!passwordRegex.test(registerForm.password)) {
    alert('비밀번호는 8자 이상, 영문, 숫자, 특수문자를 포함해야 합니다.')
    return
  }

  registerLoading.value = true

  try {
    // 실제 구현에서는 API 호출
    await new Promise((resolve) => setTimeout(resolve, 1000))

    // 회원가입 성공 메시지
    alert('회원가입에 성공했습니다! 로그인 페이지로 이동합니다.')

    // 로그인 페이지로 이동 (실제 구현에서는 라우터 사용)
  } catch (error) {
    console.error('회원가입 실패:', error)
    alert('회원가입에 실패했습니다. 다시 시도해주세요.')
  } finally {
    registerLoading.value = false
  }
}
</script>

<style scoped>
.register-page {
  padding: 4rem 0;
  background-color: #f8f9fa;
  min-height: calc(100vh - 70px - 300px); /* 헤더와 푸터 높이를 뺀 값 */
}

.auth-container {
  max-width: 500px;
  margin: 0 auto;
}

.auth-card {
  padding: 2rem;
}

.auth-header {
  text-align: center;
  margin-bottom: 2rem;
}

.auth-header h1 {
  font-size: 2rem;
  margin-bottom: 0.5rem;
}

.auth-header p {
  color: #666;
}

.auth-form {
  margin-bottom: 1.5rem;
}

.form-group {
  margin-bottom: 1.5rem;
}

.form-group label {
  display: block;
  margin-bottom: 0.5rem;
  font-weight: 500;
}

.form-group input {
  width: 100%;
  padding: 0.75rem;
  border: 1px solid var(--border);
  border-radius: 4px;
}

.form-hint {
  margin-top: 0.5rem;
  font-size: 0.85rem;
  color: #666;
}

.form-agreements {
  margin-bottom: 1.5rem;
}

.agreement-item {
  display: flex;
  align-items: flex-start;
  margin-bottom: 0.75rem;
}

.agreement-item input {
  margin-top: 0.25rem;
  margin-right: 0.5rem;
}

.required {
  color: #e74c3c;
}

.optional {
  color: #7f8c8d;
}

.view-terms {
  margin-left: 0.5rem;
  color: var(--primary);
  text-decoration: none;
  font-size: 0.85rem;
}

.view-terms:hover {
  text-decoration: underline;
}

.btn-block {
  width: 100%;
  padding: 0.75rem;
  font-size: 1rem;
}

.auth-footer {
  text-align: center;
  color: #666;
}

.auth-footer a {
  color: var(--primary);
  text-decoration: none;
  font-weight: 500;
}

.auth-footer a:hover {
  text-decoration: underline;
}
</style>
