<template>
  <div class="notice-detail-page">
    <div class="page-header">
      <div class="container">
        <h1 class="page-title">공지 사항</h1>
      </div>
    </div>

    <div class="container">
      <div class="notice-detail card">
        <div v-if="loading" class="loading">
          <div class="spinner"></div>
          <p>게시글을 불러오는 중...</p>
        </div>

        <div v-else-if="notice" class="notice-content">
          <div class="notice-header">
            <h2 class="notice-title">{{ notice.title }}</h2>
            <div class="notice-meta">
              <span class="date">{{ formatDate(notice) }}</span>
              <span v-if="notice.author" class="author">작성자: {{ notice.author }}</span>
            </div>
          </div>

          <div class="notice-body">
            <div v-if="notice.imageUrl" class="notice-image">
              <img :src="notice.imageUrl" :alt="notice.title" />
            </div>
            <div class="notice-text" v-html="formatContent(notice.content)"></div>
          </div>

          <div class="notice-attachments" v-if="notice.attachments && notice.attachments.length">
            <h3>첨부 파일</h3>
            <div class="attachment-list">
              <a
                v-for="attachment in notice.attachments"
                :key="attachment.id"
                :href="attachment.url"
                class="attachment-item"
                target="_blank"
              >
                <span class="attachment-icon">📎</span>
                {{ attachment.name }}
              </a>
            </div>
          </div>

          <div class="notice-footer">
            <div class="button-group">
              <button class="btn btn-outline" @click="goBack">
                <span class="button-icon">←</span> 목록으로
              </button>
              <div v-if="_loginUser.role === 'ADMIN'" class="admin-buttons">
                <button class="btn btn-primary" @click="editNotice">
                  <span class="button-icon">✏️</span> 수정
                </button>
                <button class="btn btn-danger" @click="confirmDelete">
                  <span class="button-icon">🗑️</span> 삭제
                </button>
              </div>
            </div>
          </div>
        </div>

        <div v-else class="not-found">
          <div class="not-found-content">
            <span class="not-found-icon">😢</span>
            <p>존재하지 않는 게시글입니다.</p>
            <button class="btn btn-primary" @click="goBack">목록으로</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { userAi } from '@/axios'
import { useUserStore } from '@/store/user'

const route = useRoute()
const router = useRouter()
const { _loginUser } = useUserStore()

const notice = ref(null)
const loading = ref(false)

const fetchNoticeDetail = async () => {
  loading.value = true
  try {
    const response = await userAi.get(`/api/v1/notices/${route.params.id}`)
    notice.value = response.data.data.result
    console.log(notice.value)
  } catch (error) {
    console.error('공지사항을 불러오는 데 실패했습니다:', error)
    notice.value = null
  } finally {
    loading.value = false
  }
}

const formatDate = (notice) => {
  const create = new Date(notice.createDateTime)
  const modify = new Date(notice.modifyDateTime)
  const latest = modify > create ? modify : create

  const year = latest.getFullYear()
  const month = String(latest.getMonth() + 1).padStart(2, '0')
  const day = String(latest.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

const formatContent = (content) => {
  if (!content) return ''
  return content.replace(/\n/g, '<br>')
}

const goBack = () => {
  router.replace('/notice')
}

const editNotice = () => {
  router.push({ name: 'NoticeEdit', params: { id: notice.value.id } })
}

const confirmDelete = async () => {
  if (confirm('정말로 이 공지사항을 삭제하시겠습니까?')) {
    try {
      await userAi.delete(`/api/v1/notices/${route.params.id}`)
      alert('공지사항이 삭제되었습니다.')
      router.replace('/notice')
    } catch (error) {
      console.error('공지사항 삭제에 실패했습니다:', error)
      alert('공지사항 삭제에 실패했습니다.')
    }
  }
}

onMounted(() => {
  fetchNoticeDetail()
})
</script>

<style scoped>
.notice-detail-page {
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

.notice-detail {
  background-color: white;
  padding: 2rem;
  border-radius: 12px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
}

.notice-header {
  border-bottom: 2px solid #eef2f7;
  padding-bottom: 1.5rem;
  margin-bottom: 2rem;
}

.notice-title {
  font-size: 2rem;
  color: #2d3748;
  margin-bottom: 1rem;
  line-height: 1.3;
}

.notice-meta {
  display: flex;
  gap: 1.5rem;
  color: #718096;
  font-size: 0.95rem;
  align-items: center;
}

.notice-meta span {
  display: flex;
  align-items: center;
}

.notice-body {
  min-height: 200px;
  line-height: 1.8;
  color: #4a5568;
  margin-bottom: 2rem;
  font-size: 1.1rem;
}

.notice-image {
  margin: 2rem 0;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

.notice-image img {
  width: 100%;
  height: auto;
  display: block;
}

.notice-text {
  white-space: pre-line;
}

.notice-attachments {
  margin-top: 2rem;
  padding-top: 2rem;
  border-top: 1px solid #eef2f7;
}

.notice-attachments h3 {
  font-size: 1.2rem;
  color: #2d3748;
  margin-bottom: 1rem;
}

.attachment-list {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.attachment-item {
  display: flex;
  align-items: center;
  padding: 0.75rem 1rem;
  background-color: #f8f9fa;
  border-radius: 6px;
  color: #4a5568;
  text-decoration: none;
  transition: all 0.2s ease;
}

.attachment-item:hover {
  background-color: #edf2f7;
  transform: translateX(5px);
}

.attachment-icon {
  margin-right: 0.75rem;
}

.notice-footer {
  border-top: 2px solid #eef2f7;
  padding-top: 1.5rem;
  margin-top: 2rem;
}

.button-group {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.admin-buttons {
  display: flex;
  gap: 1rem;
}

.btn {
  display: inline-flex;
  align-items: center;
  padding: 0.75rem 1.5rem;
  border-radius: 8px;
  font-weight: 500;
  transition: all 0.2s ease;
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

.btn-danger {
  background-color: #e53e3e;
  color: white;
  border: none;
}

.btn-danger:hover {
  background-color: #c53030;
}

.button-icon {
  margin-right: 0.5rem;
}

.loading {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 4rem 0;
}

.spinner {
  width: 50px;
  height: 50px;
  border: 4px solid rgba(74, 144, 226, 0.1);
  border-radius: 50%;
  border-top-color: #4a90e2;
  animation: spin 1s ease-in-out infinite;
  margin-bottom: 1.5rem;
}

.not-found {
  text-align: center;
  padding: 4rem 0;
}

.not-found-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.5rem;
}

.not-found-icon {
  font-size: 4rem;
}

.not-found p {
  font-size: 1.2rem;
  color: #718096;
  margin-bottom: 1.5rem;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

@media (max-width: 768px) {
  .page-title {
    font-size: 2rem;
  }

  .notice-title {
    font-size: 1.5rem;
  }

  .notice-detail {
    padding: 1.5rem;
  }

  .button-group {
    flex-direction: column-reverse;
    gap: 1rem;
  }

  .admin-buttons {
    width: 100%;
    gap: 0.5rem;
  }

  .btn {
    width: 100%;
    justify-content: center;
  }

  .notice-meta {
    flex-direction: column;
    gap: 0.5rem;
  }
}
</style>
