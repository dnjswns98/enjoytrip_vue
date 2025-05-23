<template>
  <div class="delete-account-page">
    <div class="page-header">
      <div class="container">
        <h1 class="page-title">회원 탈퇴</h1>
        <p class="page-description text-center">
          탈퇴 시 회원님의 모든 정보가 삭제되며 복구할 수 없습니다.
        </p>
      </div>
    </div>

    <div class="container">
      <div class="form-card card">
        <form @submit.prevent="deleteAccount" class="delete-form">
          <div class="form-group">
            <label for="confirmText" class="form-label">
              아래 문구를 입력해주세요 : <strong>"탈퇴하겠습니다"</strong>
            </label>
            <input
              type="text"
              id="confirmText"
              v-model="confirmText"
              class="form-input"
              placeholder="탈퇴하겠습니다"
              :class="{ error: error }"
            />
            <p v-if="error" class="error-message">{{ error }}</p>
          </div>

          <div class="form-actions">
            <button type="button" class="btn btn-outline" @click="goBack">취소</button>
            <button type="submit" class="btn btn-primary" :disabled="isSubmitting">
              <span v-if="isSubmitting">처리 중...</span>
              <span v-else>회원 탈퇴</span>
            </button>
          </div>
        </form>

        <div class="info-section">
          <h4 class="info-subtitle">회원 탈퇴 안내</h4>
          <p class="form-hint">회원 탈퇴 시 다음과 같은 사항에 유의해주세요:</p>
          <ul class="info-list">
            <li>모든 개인 정보는 즉시 삭제됩니다.</li>
            <li>삭제된 정보는 복구할 수 없습니다.</li>
            <li>서비스 이용 기록도 함께 삭제됩니다.</li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { userAi } from '@/axios'
import { useUserStore } from '@/store/user'

const confirmText = ref('')
const error = ref('')
const isSubmitting = ref(false)
const router = useRouter()
const { _loginUser, logout, _tokens } = useUserStore()

const deleteAccount = async () => {
  if (confirmText.value !== '탈퇴하겠습니다') {
    error.value = '정확히 "탈퇴하겠습니다"를 입력해주세요.'
    return
  }
  isSubmitting.value = true
  console.log(_loginUser.uid)
  console.log('accessToken:', _tokens.accessToken)

  console.log('보낼 토큰:', _tokens.accessToken)
  console.log('Authorization 헤더:', `Bearer ${_tokens.accessToken}`)

  try {
    await userAi({
      url: `/api/v1/users/${_loginUser.uid}`,
      method: 'delete',
      headers: {
        Authorization: `Bearer ${_tokens.accessToken}`,
      },
    })

    alert('회원 탈퇴가 완료되었습니다.')
    logout()
    router.replace('/')
  } catch (err) {
    alert('회원 탈퇴에 실패했습니다. 다시 시도해주세요.')
    console.error(err)
  } finally {
    isSubmitting.value = false
  }
}

const goBack = () => {
  router.push('/mypage')
}
</script>

<style scoped>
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

.delete-account-page {
  padding-bottom: 4rem;
}
</style>
