<template>
  <div class="register-page">
    <AuthCard title="회원가입" subtitle="MyTrip에 가입하고 여행의 즐거움을 경험하세요">
      <form @submit.prevent="handleRegister" class="auth-form">
        <IconInput
          id="register-email"
          label="이메일"
          icon="✉️"
          type="email"
          v-model="registerForm.email"
          placeholder="이메일 주소를 입력하세요"
          @change="checkEmail"
          :class="{ 'is-valid': canUseEmail === 'true', 'is-invalid': canUseEmail === 'false' }"
          required
        />
        <p v-if="canUseEmail === 'false'" class="form-hint error">이미 사용중인 email입니다.</p>

        <div class="form-group">
          <label for="register-password">비밀번호</label>
          <div class="input-with-icon">
            <span class="input-icon">🔒</span>
            <input
              type="password"
              id="register-password"
              v-model="registerForm.password"
              placeholder="비밀번호를 입력하세요"
              class="input-styled"
              required
            />
          </div>
          <p class="form-hint">8자 이상, 영문, 숫자, 특수문자를 포함해야 합니다.</p>
        </div>

        <IconInput
          id="confirm-password"
          label="비밀번호 확인"
          icon="🔒"
          type="password"
          v-model="registerForm.confirmPassword"
          placeholder="비밀번호를 다시 입력하세요"
          @change="validatePasswordMatch"
          required
        />
        <p v-if="!passwordMatch" class="form-hint error">비밀번호가 다릅니다.</p>

        <IconInput
          id="name"
          label="이름"
          icon="👤"
          type="text"
          v-model="registerForm.name"
          placeholder="이름을 입력하세요"
          required
        />

        <IconInput
          id="nickname"
          label="닉네임"
          icon="🏷️"
          type="text"
          v-model="registerForm.nickName"
          placeholder="닉네임을 입력하세요"
          @change="checkNickName"
          :class="{
            'is-valid': canUseNickName === 'true',
            'is-invalid': canUseNickName === 'false',
          }"
          required
        />
        <p v-if="canUseNickName === 'false'" class="form-hint error">이미 사용중인 닉네임입니다.</p>

        <IconInput
          id="phone"
          label="전화번호"
          icon="📞"
          type="text"
          v-model="registerForm.phone"
          placeholder="-를 붙여서 입력해주세요"
          @change="validatePhone"
          required
        />
        <p v-if="!isValidPhone" class="form-hint error">전화번호 형식이 다릅니다.</p>

        <IconInput
          id="gender"
          label="성별"
          icon="🎎"
          type="select"
          v-model="registerForm.gender"
          required
        />

        <IconInput
          id="birthdate"
          label="생년월일"
          icon="📅"
          type="date"
          v-model="registerForm.birthdate"
          placeholder="생년월일을 선택하세요"
          required
        />

        <div class="form-agreements">
          <div class="agreement-item">
            <input type="checkbox" id="terms" v-model="registerForm.termsAgreed" required />
            <label for="terms">
              <span class="required">[필수]</span> 이용약관에 동의합니다.
              <router-link to="/terms" class="view-terms">보기</router-link>
            </label>
          </div>

          <div class="agreement-item">
            <input type="checkbox" id="privacy" v-model="registerForm.privacyAgreed" required />
            <label for="privacy">
              <span class="required">[필수]</span> 개인정보 처리방침에 동의합니다.
              <router-link to="/privacy" class="view-terms">보기</router-link>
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
          <span v-if="registerLoading">
            <span class="btn-spinner"></span>
            가입 중...
          </span>
          <span v-else>회원가입</span>
        </button>
      </form>

      <template #footer>
        <p>
          이미 계정이 있으신가요?
          <router-link to="/login">로그인</router-link>
        </p>
      </template>
    </AuthCard>
  </div>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import AuthCard from '../auth/AuthCard.vue'
import IconInput from '../auth/IconInput.vue'

const router = useRouter()

// 상태 관리
const registerForm = reactive({
  name: '',
  nickName: '',
  email: '',
  password: '',
  confirmPassword: '',
  phone: '',
  gender: '',
  birthdate: '',
  termsAgreed: false,
  privacyAgreed: false,
  marketingAgreed: false,
})
const registerLoading = ref(false)

const error = ref('') // error 관리
const canUseEmail = ref('') // email 중복 관리 '', 'true', 'false' 3가지 값이 필요!
const canUseNickName = ref('')

import { userAiNoAuth } from '@/axios'
const checkEmail = async () => {
  try {
    const response = await userAiNoAuth({
      url: '/user/checkEmail',
      method: 'get',
      params: { email: registerForm.email },
    })
    // console.log('API 응답:', response)
    // console.log('응답 데이터:', response.data)
    canUseEmail.value = response.data.canUseEmail + ''
  } catch (e) {
    const message = e.response.data.error
    if (message.includes('Duplicate entry')) {
      error.value = '이메일이 중복되었습니다.'
    }
  }
}

const checkNickName = async () => {
  try {
    const response = await userAiNoAuth({
      url: '/user/checkNickName',
      method: 'get',
      params: { nickName: registerForm.nickName },
    })
    // console.log('API 응답:', response)
    // console.log('응답 데이터:', response.data)
    canUseNickName.value = response.data.canUseNickName + ''
  } catch (e) {
    const message = e.response.data.error
    if (message.includes('Duplicate entry')) {
      error.value = '닉네임이 중복되었습니다.'
    }
  }
}

const isValidPhone = ref(true)
const validatePhone = () => {
  const phoneRegex = /^01[016789]-\d{3,4}-\d{4}$/
  if (!phoneRegex.test(registerForm.phone)) {
    isValidPhone.value = false
  } else {
    isValidPhone.value = true
  }
}

const passwordMatch = ref(true)
const validatePasswordMatch = () => {
  passwordMatch.value = registerForm.password === registerForm.confirmPassword
}

const handleRegister = async () => {
  // 비밀번호 확인
  if (!passwordMatch.value) {
    alert('비밀번호가 다릅니다.')
    return
  }

  // 비밀번호 유효성 검사
  const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&])[A-Za-z\d@$!%*#?&]{8,}$/
  if (!passwordRegex.test(registerForm.password)) {
    alert('비밀번호는 8자 이상, 영문, 숫자, 특수문자를 포함해야 합니다.')
    return
  }

  // 닉네임 확인
  if (canUseNickName.value === 'false') {
    alert('이미 사용중인 닉네임입니다.')
    return
  }

  // 전화번호 유효성 검사
  if (!isValidPhone.value) {
    alert('전화번호 형식이 다릅니다.')
    return
  }

  registerLoading.value = true

  console.log("regist : " + registerForm.email)
  console.log("regist : " + registerForm.nickName)
  

  try {
    await userAiNoAuth({
      url: '/api/v1/users',
      method: 'post',
      data: {
        email: registerForm.email,
        password: registerForm.password,
        name: registerForm.name,
        gender: Number(registerForm.gender),
        birthDate: registerForm.birthdate,
        phone: registerForm.phone,
        nickName: registerForm.nickName,
      },
      headers: {
        'Content-Type': 'application/json',
      },
    })
    alert('회원 가입 되었습니다. 로그인 후 사용하세요.')

    registerForm.value = {}
    canUseEmail.value = ''

    // 로그인 페이지로 이동
    router.replace('/login')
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

.form-hint {
  margin-top: 0.5rem;
  font-size: 0.85rem;
  color: var(--text-medium);
}

.error {
  color: var(--error);
  font-weight: 500;
  margin-bottom: 10px;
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
  color: var(--error);
}

.optional {
  color: var(--text-medium);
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
</style>
