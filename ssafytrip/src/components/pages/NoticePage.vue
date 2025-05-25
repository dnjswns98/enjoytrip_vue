<template>
  <div class="notice-page">
    <div class="page-header">
      <div class="container">
        <h1 class="page-title">공지 사항</h1>
        <p class="page-description"></p>
      </div>
    </div>

    <div class="container">
      <!-- 검색 섹션 -->
      <div class="search-section card">
        <div class="search-box">
          <div class="input-with-icon">
            <span class="input-icon">🔍</span>
            <input
              type="text"
              v-model="searchKeyword"
              placeholder="검색어를 입력하세요..."
              @keyup.enter="searchPosts"
              class="input-styled"
            />
          </div>
          <button class="btn btn-primary" @click="searchPosts">검색</button>
        </div>
      </div>
    </div>

    <div class="container">
      <!-- 게시글 목록 -->
      <div class="notice-list card">
        <div v-if="loading" class="loading">
          <div class="spinner"></div>
          <p>게시글을 불러오는 중...</p>
        </div>

        <div v-else>
          <div class="notice-header">
            <div class="notice-column title">제목</div>
            <div class="notice-column date">작성일</div>
            <!-- <div class="notice-column views">조회수</div> -->
          </div>

          <div class="notice-items">
            <div
              v-for="post in posts"
              :key="post.id"
              class="notice-item"
              @click="viewPostDetail(post.id)"
            >
              <div class="notice-column title">
                <h3>{{ post.title }}</h3>
                <div class="post-meta mobile-only">
                  <span>{{ formatDate(post) }}</span>
                  <!-- <span>조회 {{ post.views }}</span> -->
                </div>
              </div>
              <div class="notice-column date">{{ formatDate(post) }}</div>
              <!-- <div class="notice-column views">{{ post.views }}</div> -->
            </div>
          </div>
        </div>

        <!-- 페이지네이션 -->
        <div class="pagination" v-if="posts.length > 0">
          <button
            :disabled="currentPage === 1"
            @click="changePage(currentPage - 1)"
            class="btn btn-outline pagination-btn"
          >
            &laquo; 이전
          </button>
          <div class="pagination-numbers">
            <button
              v-for="page in paginationRange"
              :key="page"
              @click="changePage(page)"
              :class="['pagination-number', currentPage === page ? 'active' : '']"
            >
              {{ page }}
            </button>
          </div>
          <button
            :disabled="currentPage === totalPages"
            @click="changePage(currentPage + 1)"
            class="btn btn-outline pagination-btn"
          >
            다음 &raquo;
          </button>
        </div>
      </div>

      <!-- 글쓰기 버튼 -->
      <div v-if="_loginUser.role === 'ADMIN'" class="write-button-container">
        <button class="btn btn-primary" @click="goToWritePage">
          <span class="write-icon">✏️</span>
          글쓰기
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { userAi } from '@/axios'
import { useUserStore } from '@/store/user'
import { useRouter } from 'vue-router'

const router = useRouter()
const { _loginUser } = useUserStore()

// 상태 관리
const posts = ref([])
const loading = ref(false)
const currentPage = ref(1)
const itemsPerPage = 10
const totalItems = ref(0)
const totalPages = ref(1)
const searchKeyword = ref('')

// 공지사항 목록 불러오기
const fetchNotices = async () => {
  loading.value = true
  try {
    const response = await userAi.get('/api/v1/notices', {
      params: {
        title: searchKeyword.value,
        page: currentPage.value,
      },
    })

    const { result, totalCount, totalPages: serverTotalPages } = response.data.data
    posts.value = result
    totalItems.value = totalCount
    totalPages.value = serverTotalPages
  } catch (error) {
    console.error('공지사항 목록을 불러오는 데 실패했습니다:', error)
  } finally {
    loading.value = false
  }
}

const paginationRange = computed(() => {
  const range = []
  const maxVisiblePages = 5
  const startPage = Math.max(1, currentPage.value - Math.floor(maxVisiblePages / 2))
  const endPage = Math.min(totalPages.value, startPage + maxVisiblePages - 1)

  for (let i = startPage; i <= endPage; i++) {
    range.push(i)
  }

  return range
})

const searchPosts = () => {
  currentPage.value = 1
  fetchNotices()
}

const changePage = (page) => {
  currentPage.value = page
  fetchNotices()
}

const viewPostDetail = (postId) => {
  // 실제 구현에서는 게시글 상세 페이지로 이동
  alert(`게시글 ${postId}번을 조회합니다.`)
}

const goToWritePage = () => {
  router.push('/notice-write')
}

const formatDate = (post) => {
  const create = new Date(post.createDateTime)
  const modify = new Date(post.modifyDateTime)
  const latest = modify > create ? modify : create

  const year = latest.getFullYear()
  const month = String(latest.getMonth() + 1).padStart(2, '0')
  const day = String(latest.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

// 초기 데이터 로드
onMounted(() => {
  fetchNotices()
})
</script>

<style scoped>
.search-section {
  padding: 2rem;
  margin-bottom: 2rem;
  background-color: white;
}

.search-box {
  display: flex;
  gap: 1rem;
}

.input-with-icon {
  position: relative;
  flex: 1;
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

.notice-page {
  padding-bottom: 4rem;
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

.page-description {
  font-size: 1.2rem;
  max-width: 700px;
  margin: 0 auto;
  color: rgba(255, 255, 255, 0.9);
}

.notice-list {
  margin-bottom: 2rem;
  padding: 0;
  overflow: hidden;
}

.notice-header {
  display: flex;
  background-color: var(--primary-bg);
  padding: 1rem;
  font-weight: 500;
  color: var(--text-dark);
  border-bottom: 2px solid var(--primary-light);
}

.notice-items {
  border-top: none;
}

.notice-item {
  display: flex;
  padding: 1.25rem 1rem;
  border-bottom: 1px solid var(--border);
  cursor: pointer;
  transition: all 0.3s ease;
}

.notice-item:last-child {
  border-bottom: none;
}

.notice-item:hover {
  background-color: var(--primary-bg);
  transform: translateY(-3px);
  box-shadow: 0 5px 15px var(--shadow);
  z-index: 1;
  position: relative;
}

.notice-column {
  padding: 0 0.5rem;
}

.notice-column.title {
  width: 50%;
  flex: 1;
}

.notice-column.title h3 {
  font-size: 1.1rem;
  margin: 0;
  color: var(--text-dark);
}

.notice-column.date {
  width: 15%;
  text-align: center;
  color: var(--text-medium);
}

.notice-column.views {
  width: 10%;
  text-align: center;
  color: var(--text-medium);
}

.post-meta {
  display: none;
  font-size: 0.85rem;
  color: var(--text-medium);
  margin-top: 0.5rem;
}

.post-meta span:not(:last-child)::after {
  content: '•';
  margin: 0 0.5rem;
}

.pagination {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 1rem;
  padding: 2rem 0 1rem;
}

.pagination-btn {
  padding: 0.5rem 1rem;
}

.pagination-numbers {
  display: flex;
  gap: 0.5rem;
}

.pagination-number {
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  border: 1px solid var(--border);
  background-color: white;
  cursor: pointer;
  transition: all 0.3s ease;
}

.pagination-number:hover {
  background-color: var(--primary-bg);
  border-color: var(--primary);
}

.pagination-number.active {
  background-color: var(--primary);
  color: white;
  border-color: var(--primary);
}

.write-button-container {
  display: flex;
  justify-content: flex-end;
  margin-top: 1.5rem;
}

.write-icon {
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
  border: 4px solid rgba(0, 0, 0, 0.1);
  border-radius: 50%;
  border-top-color: var(--primary);
  animation: spin 1s ease-in-out infinite;
  margin-bottom: 1.5rem;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

@media (max-width: 992px) {
  .search-filters {
    flex-direction: column;
  }

  .filter-group {
    width: 100%;
  }
}

@media (max-width: 768px) {
  .page-title {
    font-size: 2rem;
  }

  .page-description {
    font-size: 1rem;
  }

  .notice-header {
    display: none;
  }

  .notice-item {
    flex-direction: column;
    padding: 1.5rem;
  }

  .notice-column {
    width: 100% !important;
    padding: 0;
  }

  .notice-column.title {
    margin-bottom: 0.75rem;
  }

  .notice-column.title h3 {
    font-size: 1.2rem;
  }

  .notice-column.date,
  .notice-column.views {
    display: none;
  }

  .post-meta.mobile-only {
    display: block;
  }
}

@media (max-width: 768px) {
  .search-box {
    flex-direction: column;
  }

  .search-box button {
    margin-top: 1rem;
  }
}
</style>
