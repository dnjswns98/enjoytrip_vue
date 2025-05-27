<template>
  <div class="edit-profile-info">
    <!-- 페이지 헤더 -->
    <div class="page-header">
      <div class="container">
        <h1 class="page-title">개인정보 수정</h1>
        <p class="page-description text-center">
          회원님의 개인정보를 안전하게 수정하실 수 있습니다
        </p>
      </div>
    </div>

    <div class="container">
      <div class="edit-form-container">
        <!-- 폼 카드 -->
        <div class="form-card card">
          <form @submit.prevent="saveChanges" class="edit-form">
            <!-- 이름 -->
            <div class="form-group">
              <label for="name" class="form-label">이름</label>
              <input
                type="text"
                id="name"
                v-model="formData.name"
                class="form-input"
                :class="{ error: errors.name }"
                placeholder="이름을 입력하세요"
              />
              <p v-if="errors.name" class="error-message">{{ errors.name }}</p>
            </div>

            <!-- 닉네임 -->
            <div class="form-group">
              <label for="nickname" class="form-label">닉네임</label>
              <input
                type="text"
                id="nickname"
                v-model="formData.nickname"
                class="form-input"
                :class="{ error: errors.nickname }"
                placeholder="닉네임을 입력하세요"
              />
              <p v-if="errors.nickname" class="error-message">{{ errors.nickname }}</p>
              <p class="form-hint">다른 사용자에게 표시되는 이름입니다.</p>
            </div>

            <!-- 전화번호 -->
            <div class="form-group">
              <label for="phone" class="form-label">전화번호</label>
              <input
                type="tel"
                id="phone"
                v-model="formData.phone"
                class="form-input"
                :class="{ error: errors.phone }"
                placeholder="010-0000-0000"
              />
              <p v-if="errors.phone" class="error-message">{{ errors.phone }}</p>
              <p class="form-hint">'-'를 포함하여 입력해주세요.</p>
            </div>

            <!-- 성별 -->
            <div class="form-group">
              <label class="form-label">성별</label>
              <div class="radio-group">
                <label class="radio-label">
                  <input type="radio" name="gender" value="0" v-model="formData.gender" />
                  <span class="radio-text">남성</span>
                </label>
                <label class="radio-label">
                  <input type="radio" name="gender" value="1" v-model="formData.gender" />
                  <span class="radio-text">여성</span>
                </label>
              </div>
            </div>

            <!-- 생년월일 -->
            <div class="form-group">
              <label for="birthdate" class="form-label">생년월일</label>
              <div class="birthdate-inputs">
                <select
                  id="birthYear"
                  v-model="formData.birthYear"
                  class="form-select"
                  :class="{ error: errors.birthdate }"
                >
                  <option value="">년도</option>
                  <option v-for="year in years" :key="year" :value="year">{{ year }}년</option>
                </select>
                <select
                  id="birthMonth"
                  v-model="formData.birthMonth"
                  class="form-select"
                  :class="{ error: errors.birthdate }"
                >
                  <option value="">월</option>
                  <option v-for="month in 12" :key="month" :value="month">{{ month }}월</option>
                </select>
                <select
                  id="birthDay"
                  v-model="formData.birthDay"
                  class="form-select"
                  :class="{ error: errors.birthdate }"
                >
                  <option value="">일</option>
                  <option v-for="day in 31" :key="day" :value="day">{{ day }}일</option>
                </select>
              </div>
              <p v-if="errors.birthdate" class="error-message">{{ errors.birthdate }}</p>
            </div>

            <!-- 버튼 그룹 -->
            <div class="form-actions">
              <button type="button" @click="goBack" class="btn btn-outline">취소</button>
              <button type="submit" class="btn btn-primary" :disabled="isSubmitting">
                <span v-if="isSubmitting">저장 중...</span>
                <span v-else>저장하기</span>
              </button>
            </div>
          </form>
        </div>

        <!-- 안내 카드 -->
        <div class="info-card card">
          <h3 class="info-title">개인정보 보호 안내</h3>
          <div class="info-content">
            <p>회원님의 개인정보는 안전하게 보호됩니다.</p>
            <ul class="info-list">
              <li>개인정보는 서비스 제공 및 개선을 위해서만 사용됩니다.</li>
              <li>전화번호는 중요 알림 및 본인 확인용으로만 사용됩니다.</li>
              <li>생년월일과 성별 정보는 맞춤형 서비스 제공을 위해 활용됩니다.</li>
            </ul>
            <p>
              더 자세한 내용은 <a href="/privacy" class="info-link">개인정보 처리방침</a>을
              참고해주세요.
            </p>
          </div>

          <div class="info-section">
            <h4 class="info-subtitle">비밀번호 변경</h4>
            <p>
              비밀번호 변경은
              <RouterLink to="/forgot-password" class="info-link">비밀번호 설정</RouterLink>에서
              가능합니다.
            </p>
          </div>

          <div class="info-section">
            <h4 class="info-subtitle">계정 삭제</h4>
            <p>
              계정 삭제는
              <RouterLink to="/delete-account" class="info-link">회원 탈퇴</RouterLink>에서
              가능합니다.
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { userAi } from '@/axios'
import { useUserStore } from '@/store/user'
const { _loginUser, _tokens } = useUserStore()

const router = useRouter()

// 폼 데이터
const formData = ref({
  email: '',
  name: '',
  nickname: '',
  phone: '',
  gender: '',
  birthYear: '',
  birthMonth: '',
  birthDay: '',
  token: '',
})

// 오류 메시지
const errors = ref({
  name: '',
  nickname: '',
  phone: '',
  birthdate: '',
})

// 제출 상태
const isSubmitting = ref(false)

// 연도 목록 생성 (현재 연도부터 100년 전까지)
const currentYear = new Date().getFullYear()
const years = computed(() => {
  const yearList = []
  for (let year = currentYear; year >= currentYear - 100; year--) {
    yearList.push(year)
  }
  return yearList
})

// 컴포넌트 마운트 시 실행
onMounted(() => {
  // 실제 구현에서는 API 호출로 사용자 데이터 로드
  console.log('토큰:', _tokens.accessToken)
  loadUserData()
})

const loadUserData = async () => {
  try {
    const response = await userAi({
      url: `/api/v1/users/${_loginUser.email}`,
      method: 'get',
      headers: {
        Authorization: `Bearer ${_tokens.accessToken}`,
      },
    })

    const user = response.data.data.result

    // 생년월일 처리
    if (user.birthDate) {
      const [year, month, day] = user.birthDate.split('-')
      formData.value.birthYear = Number(year)
      formData.value.birthMonth = Number(month)
      formData.value.birthDay = Number(day)
    }

    formData.value.email = user.email
    formData.value.name = user.name
    formData.value.nickname = user.nickName
    formData.value.phone = user.phone
    formData.value.gender = user.gender
    formData.value.token = user.refresh

    // console.log(formData.value)
  } catch (err) {
    console.error('회원 정보 로딩 실패:', err)
    alert('회원 정보를 불러오는 데 실패했습니다.')
  }
}

// 폼 유효성 검사
const validateForm = () => {
  let isValid = true
  errors.value = {
    name: '',
    nickname: '',
    phone: '',
    birthdate: '',
  }

  // 이름 검사
  if (!formData.value.name.trim()) {
    errors.value.name = '이름을 입력해주세요.'
    isValid = false
  }

  // 닉네임 검사
  if (!formData.value.nickname.trim()) {
    errors.value.nickname = '닉네임을 입력해주세요.'
    isValid = false
  }

  // 전화번호 검사
  const phoneRegex = /^01[016789]-\d{3,4}-\d{4}$/
  if (!phoneRegex.test(formData.value.phone)) {
    errors.value.phone = '올바른 전화번호 형식이 아닙니다.'
    isValid = false
  }

  // 생년월일 검사
  if (!(formData.value.birthYear && formData.value.birthMonth && formData.value.birthDay)) {
    errors.value.birthdate = '생년월일을 모두 입력해주세요.'
    isValid = false
  }

  return isValid
}

// 변경사항 저장
const saveChanges = async () => {
  if (!validateForm()) {
    // 스크롤을 첫 번째 오류 메시지로 이동
    const firstError = document.querySelector('.error-message')
    if (firstError) {
      firstError.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }
    return
  }

  isSubmitting.value = true

  try {
    // 생년월일 포맷팅
    let birthdate = null
    if (formData.value.birthYear && formData.value.birthMonth && formData.value.birthDay) {
      const month = String(formData.value.birthMonth).padStart(2, '0')
      const day = String(formData.value.birthDay).padStart(2, '0')
      birthdate = `${formData.value.birthYear}-${month}-${day}`
    }

    // 저장할 데이터 준비
    const userToUpdate = {
      email: formData.value.email,
      name: formData.value.name,
      nickName: formData.value.nickname,
      phone: formData.value.phone,
      gender: formData.value.gender,
      birthDate: birthdate,
      refresh: formData.value.token,
    }

    // 실제 구현에서는 API 호출
    console.log('저장할 데이터:', userToUpdate)

    await userAi({
      url: '/api/v1/users',
      method: 'put',
      headers: {
        Authorization: `Bearer ${_tokens.accessToken}`,
      },
      data: userToUpdate,
    })
    console.log(formData.value)

    _loginUser.value.nickName = userToUpdate.nickName
    console.log(_loginUser.value.nickName)

    // 성공 메시지 표시
    alert('회원정보가 성공적으로 수정되었습니다.')

    // 마이페이지로 이동
    router.replace('/mypage')
  } catch (error) {
    console.error('회원정보 수정 오류:', error)
    alert('회원정보 수정 중 오류가 발생했습니다. 다시 시도해주세요.')
  } finally {
    isSubmitting.value = false
  }
}

// 뒤로 가기
const goBack = () => {
  router.push('/mypage')
}
</script>

<style scoped>
.edit-profile-info {
  padding-bottom: 4rem;
}

/* 페이지 헤더 */
.page-header {
  background: linear-gradient(135deg, var(--primary), var(--primary-dark));
  color: white;
  padding: 3rem 0;
  margin-bottom: 2rem;
  text-align: center;
}

.page-title {
  font-size: 2.5rem;
  margin-bottom: 1rem;
  color: white;
}

.page-description {
  font-size: 1.2rem;
  max-width: 700px;
  margin: 0 auto;
  color: rgba(255, 255, 255, 0.9);
}

.text-center {
  text-align: center;
  width: 100%;
  display: block;
}

/* 폼 컨테이너 */
.edit-form-container {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 2rem;
}

.card {
  background-color: white;
  border-radius: 12px;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.05);
  overflow: hidden;
}

.form-card {
  padding: 2rem;
}

/* 폼 스타일 */
.edit-form {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.form-group {
  display: flex;
  flex-direction: column;
}

.form-label {
  font-weight: 500;
  margin-bottom: 0.5rem;
  color: var(--text-dark);
}

.form-input {
  padding: 0.75rem;
  border: 1px solid var(--border);
  border-radius: 8px;
  font-size: 1rem;
  transition: all 0.3s ease;
}

.form-input:focus {
  border-color: var(--primary);
  box-shadow: 0 0 0 3px var(--primary-light);
  outline: none;
}

.form-input.error {
  border-color: #f44336;
}

.form-hint {
  font-size: 0.85rem;
  color: var(--text-medium);
  margin-top: 0.5rem;
}

.error-message {
  color: #f44336;
  font-size: 0.85rem;
  margin-top: 0.5rem;
}

/* 라디오 버튼 스타일 */
.radio-group {
  display: flex;
  gap: 1.5rem;
  margin-top: 0.5rem;
}

.radio-label {
  display: flex;
  align-items: center;
  cursor: pointer;
}

.radio-label input {
  margin-right: 0.5rem;
}

.radio-text {
  color: var(--text-dark);
}

/* 생년월일 입력 스타일 */
.birthdate-inputs {
  display: flex;
  gap: 1rem;
}

.form-select {
  flex: 1;
  padding: 0.75rem;
  border: 1px solid var(--border);
  border-radius: 8px;
  font-size: 1rem;
  background-color: white;
  transition: all 0.3s ease;
  appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%232C3E50' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 0.75rem center;
  background-size: 1rem;
}

.form-select:focus {
  border-color: var(--primary);
  box-shadow: 0 0 0 3px var(--primary-light);
  outline: none;
}

.form-select.error {
  border-color: #f44336;
}

/* 버튼 스타일 */
.form-actions {
  display: flex;
  justify-content: flex-end;
  gap: 1rem;
  margin-top: 1rem;
}

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.75rem 1.5rem;
  border-radius: 8px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
  text-decoration: none;
  border: none;
}

.btn-primary {
  background-color: var(--primary);
  color: white;
}

.btn-primary:hover:not(:disabled) {
  background-color: var(--primary-dark);
}

.btn-primary:disabled {
  background-color: #cccccc;
  cursor: not-allowed;
}

.btn-outline {
  background-color: transparent;
  color: var(--text-dark);
  border: 1px solid var(--border);
}

.btn-outline:hover {
  background-color: var(--primary-bg);
  border-color: var(--primary);
  color: var(--primary);
}

/* 안내 카드 스타일 */
.info-card {
  padding: 2rem;
}

.info-title {
  font-size: 1.5rem;
  margin-bottom: 1.5rem;
  color: var(--text-dark);
  padding-bottom: 0.5rem;
  border-bottom: 1px solid var(--border);
}

.info-content {
  color: var(--text-medium);
  line-height: 1.6;
  margin-bottom: 2rem;
}

.info-list {
  margin: 1rem 0;
  padding-left: 1.5rem;
}

.info-list li {
  margin-bottom: 0.5rem;
}

.info-section {
  margin-top: 1.5rem;
  padding-top: 1.5rem;
  border-top: 1px solid var(--border);
}

.info-subtitle {
  font-size: 1.2rem;
  margin-bottom: 0.75rem;
  color: var(--text-dark);
}

.info-link {
  color: var(--primary);
  text-decoration: none;
  font-weight: 500;
  transition: color 0.3s ease;
}

.info-link:hover {
  text-decoration: underline;
}

/* 반응형 스타일 */
@media (max-width: 992px) {
  .edit-form-container {
    grid-template-columns: 1fr;
  }

  .info-card {
    order: -1;
    margin-bottom: 2rem;
  }
}

@media (max-width: 768px) {
  .page-title {
    font-size: 2rem;
  }

  .birthdate-inputs {
    flex-direction: column;
    gap: 0.75rem;
  }
}

@media (max-width: 576px) {
  .form-card,
  .info-card {
    padding: 1.5rem;
  }

  .radio-group {
    flex-direction: column;
    gap: 0.75rem;
  }

  .form-actions {
    flex-direction: column-reverse;
    gap: 0.75rem;
  }

  .btn {
    width: 100%;
  }
}
</style>
