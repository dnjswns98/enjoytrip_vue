<template>
  <div class="notice-write-page">
    <div class="page-header">
      <div class="container">
        <h1 class="page-title">공지사항 작성</h1>
      </div>
    </div>

    <div class="container">
      <div class="notice-write card">
        <form @submit.prevent="submitNotice" class="write-form">
          <div class="form-group">
            <label for="title" class="form-label">제목</label>
            <input
              id="title"
              v-model="title"
              type="text"
              class="form-control"
              placeholder="제목을 입력하세요"
              required
            />
          </div>

          <div class="form-group">
            <label for="image" class="form-label">
              이미지 첨부
              <span class="optional-text">(선택사항)</span>
            </label>
            <div class="image-upload-container">
              <input
                id="image"
                type="file"
                class="file-input"
                @change="handleImageUpload"
                accept="image/*"
              />
              <div class="upload-button">
                <span class="upload-icon">📷</span>
                이미지 선택
              </div>
            </div>
            <div v-if="imagePreview" class="image-preview">
              <img :src="imagePreview" alt="Preview" />
              <button type="button" class="remove-image" @click="removeImage">✕</button>
            </div>
          </div>

          <div class="form-group">
            <label for="content" class="form-label">내용</label>
            <textarea
              id="content"
              v-model="content"
              class="form-control content-area"
              rows="15"
              placeholder="내용을 입력하세요"
              required
            ></textarea>
          </div>

          <div class="form-actions">
            <button type="button" class="btn btn-outline" @click="cancelWrite">
              <span class="button-icon">←</span> 취소
            </button>
            <button type="submit" class="btn btn-primary">
              <span class="button-icon">✓</span> 등록
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { userAi } from '@/axios'

const router = useRouter()
const route = useRoute()

const title = ref('')
const content = ref('')
const imagePreview = ref(null)

const isEditMode = computed(() => route.name === 'NoticeEdit')
const noticeId = route.params.id

const loadNotice = async () => {
  try {
    const res = await userAi.get(`/api/v1/notices/${noticeId}`)
    const notice = res.data.data.result
    title.value = notice.title
    content.value = notice.content
    // 이미지 필드는 API에 따라 필요 시 확장
  } catch (e) {
    console.error('공지사항 로딩 실패:', e)
  }
}

onMounted(() => {
  if (isEditMode.value) {
    loadNotice()
  }
})

const submitNotice = async () => {
  const noticeData = {
    title: title.value,
    content: content.value,
  }

  try {
    if (isEditMode.value) {
      await userAi.put(`/api/v1/notices/${noticeId}`, noticeData)
      alert('공지사항이 수정되었습니다.')
    } else {
      await userAi.post('/api/v1/notices', noticeData)
      alert('공지사항이 등록되었습니다.')
    }

    router.push('/notice')
  } catch (error) {
    console.error('공지사항 제출 실패:', error)
    alert('공지사항 제출 중 오류가 발생했습니다.')
  }
}

const cancelWrite = () => {
  router.back()
}

const handleImageUpload = (e) => {
  const file = e.target.files[0]
  if (file) {
    imagePreview.value = URL.createObjectURL(file)
  }
}

const removeImage = () => {
  imagePreview.value = null
}
</script>

<style scoped>
.notice-write-page {
  padding-bottom: 4rem;
  min-height: 100vh;
  background-color: #f8f9fa;
}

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

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1rem;
}

.notice-write {
  background-color: white;
  padding: 2rem;
  border-radius: 12px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
}

.write-form {
  max-width: 900px;
  margin: 0 auto;
}

.form-group {
  margin-bottom: 2rem;
}

.form-label {
  display: block;
  font-size: 1.1rem;
  font-weight: 500;
  color: #2d3748;
  margin-bottom: 0.75rem;
}

.optional-text {
  font-size: 0.9rem;
  color: #718096;
  font-weight: normal;
}

.form-control {
  width: 100%;
  padding: 0.75rem 1rem;
  border: 2px solid #e2e8f0;
  border-radius: 8px;
  font-size: 1rem;
  transition: all 0.2s ease;
  color: #2d3748;
  background-color: white;
}

.form-control:focus {
  border-color: #4a90e2;
  box-shadow: 0 0 0 3px rgba(74, 144, 226, 0.2);
  outline: none;
}

.content-area {
  resize: vertical;
  min-height: 300px;
  line-height: 1.6;
}

.image-upload-container {
  position: relative;
  margin-bottom: 1rem;
}

.file-input {
  position: absolute;
  width: 100%;
  height: 100%;
  opacity: 0;
  cursor: pointer;
  z-index: 2;
}

.upload-button {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1.5rem;
  background-color: #f8f9fa;
  border: 2px dashed #e2e8f0;
  border-radius: 8px;
  color: #4a5568;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
}

.upload-button:hover {
  border-color: #4a90e2;
  background-color: #edf2f7;
}

.upload-icon {
  font-size: 1.2rem;
}

.image-preview {
  position: relative;
  margin-top: 1rem;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.image-preview img {
  width: 100%;
  max-height: 300px;
  object-fit: cover;
}

.remove-image {
  position: absolute;
  top: 0.5rem;
  right: 0.5rem;
  width: 30px;
  height: 30px;
  border-radius: 50%;
  background-color: rgba(0, 0, 0, 0.5);
  color: white;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1rem;
  transition: all 0.2s ease;
}

.remove-image:hover {
  background-color: rgba(0, 0, 0, 0.7);
}

.form-actions {
  display: flex;
  justify-content: flex-end;
  gap: 1rem;
  margin-top: 3rem;
  padding-top: 2rem;
  border-top: 2px solid #eef2f7;
}

.btn {
  display: inline-flex;
  align-items: center;
  padding: 0.75rem 1.5rem;
  border-radius: 8px;
  font-weight: 500;
  transition: all 0.2s ease;
  cursor: pointer;
}

.btn-outline {
  border: 2px solid #4a90e2;
  color: #4a90e2;
  background: transparent;
}

.btn-outline:hover {
  background-color: #4a90e2;
  color: white;
}

.btn-primary {
  background-color: #4a90e2;
  color: white;
  border: none;
}

.btn-primary:hover {
  background-color: #357abd;
  transform: translateY(-2px);
}

.button-icon {
  margin-right: 0.5rem;
}

@media (max-width: 768px) {
  .page-title {
    font-size: 2rem;
  }

  .notice-write {
    padding: 1.5rem;
  }

  .form-actions {
    flex-direction: column-reverse;
  }

  .btn {
    width: 100%;
    justify-content: center;
  }
}
</style>
