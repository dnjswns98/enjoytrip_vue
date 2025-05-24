<template>
  <div class="board-page">
    <div class="page-header">
      <div class="container">
        <h1 class="page-title">게시판</h1>
        <p class="page-description">
          다른 여행자들의 경험을 확인하고 나만의 여행 이야기를 공유해보세요
        </p>
      </div>
    </div>

    <div class="container">
      <!-- 검색 및 필터 섹션 -->
      <div class="search-section card">
        <div class="search-filters">
          <div class="filter-group">
            <label for="board-category">카테고리</label>
            <select id="board-category" v-model="filters.category" class="select-styled">
              <option value="">전체 카테고리</option>
              <option value="review">여행 후기</option>
              <option value="question">질문/답변</option>
              <option value="free">자유 게시판</option>
            </select>
          </div>

          <div class="filter-group">
            <label for="board-sort">정렬 기준</label>
            <select id="board-sort" v-model="filters.sort" class="select-styled">
              <option value="latest">최신순</option>
              <option value="popular">인기순</option>
              <option value="views">조회수순</option>
            </select>
          </div>
        </div>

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

      <!-- 게시글 목록 -->
      <div class="board-list card">
        <div v-if="loading" class="loading">
          <div class="spinner"></div>
          <p>게시글을 불러오는 중...</p>
        </div>

        <div v-else-if="posts.length === 0" class="no-results">
          <div class="no-results-icon">📝</div>
          <p>검색 결과가 없습니다.</p>
          <p class="no-results-sub">다른 검색어나 필터를 사용해보세요.</p>
        </div>

        <div v-else>
          <div class="board-header">
            <div class="board-column category">카테고리</div>
            <div class="board-column title">제목</div>
            <div class="board-column author">작성자</div>
            <div class="board-column date">작성일</div>
            <div class="board-column views">조회수</div>
          </div>

          <div class="board-items">
            <div
              v-for="post in posts"
              :key="post.id"
              class="board-item"
              @click="viewPostDetail(post.id)"
            >
              <div class="board-column category">
                <span :class="['category-badge', `category-${post.category}`]">
                  {{ getCategoryName(post.category) }}
                </span>
              </div>
              <div class="board-column title">
                <h3>{{ post.title }}</h3>
                <div class="post-meta mobile-only">
                  <span>{{ post.author }}</span>
                  <span>{{ formatDate(post.createdAt) }}</span>
                  <span>조회 {{ post.views }}</span>
                </div>
              </div>
              <div class="board-column author">{{ post.author }}</div>
              <div class="board-column date">{{ formatDate(post.createdAt) }}</div>
              <div class="board-column views">{{ post.views }}</div>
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
      <div class="write-button-container">
        <button class="btn btn-primary" @click="goToWritePage">
          <span class="write-icon">✏️</span>
          글쓰기
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted, inject } from 'vue'

const auth = inject('auth')

// 상태 관리
const posts = ref([])
const loading = ref(false)
const searchKeyword = ref('')
const currentPage = ref(1)
const itemsPerPage = 10
const totalItems = ref(0)

const filters = reactive({
  category: '',
  sort: 'latest',
})

// 메서드
const searchPosts = () => {
  loading.value = true
  currentPage.value = 1

  // 실제 구현에서는 API 호출
  setTimeout(() => {
    // 더미 데이터 (실제로는 API 응답)
    posts.value = generateDummyPosts()
    totalItems.value = 50 // 예시 값
    loading.value = false
  }, 800)
}

const viewPostDetail = (postId) => {
  // 실제 구현에서는 게시글 상세 페이지로 이동
  alert(`게시글 ${postId}번을 조회합니다.`)
}

const goToWritePage = () => {
  if (!auth.isLoggedIn.value) {
    alert('로그인 후 이용 가능합니다.')
    return
  }

  // 실제 구현에서는 글쓰기 페이지로 이동
  alert('글쓰기 페이지로 이동합니다.')
}

const getCategoryName = (category) => {
  const categories = {
    review: '여행 후기',
    question: '질문/답변',
    free: '자유 게시판',
  }

  return categories[category] || '기타'
}

const formatDate = (dateString) => {
  const date = new Date(dateString)
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')

  return `${year}-${month}-${day}`
}

// 더미 데이터 생성 (실제 구현에서는 제거)
const generateDummyPosts = () => {
  const categories = ['review', 'question', 'free']
  const authors = ['여행자', '산책러', '도시탐험가', '바다사랑', '등산가']

  return Array.from({ length: itemsPerPage }, (_, i) => {
    const randomCategory = categories[Math.floor(Math.random() * categories.length)]
    const randomAuthor = authors[Math.floor(Math.random() * authors.length)]
    const randomDate = new Date()
    randomDate.setDate(randomDate.getDate() - Math.floor(Math.random() * 30))

    return {
      id: (currentPage.value - 1) * itemsPerPage + i + 1,
      title: `${getCategoryName(randomCategory)} - 게시글 제목 ${(currentPage.value - 1) * itemsPerPage + i + 1}`,
      content: '게시글 내용입니다...',
      category: randomCategory,
      author: randomAuthor,
      createdAt: randomDate.toISOString(),
      views: Math.floor(Math.random() * 1000) + 1,
    }
  })
}

const totalPages = computed(() => {
  return Math.ceil(totalItems.value / itemsPerPage)
})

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

const changePage = (page) => {
  currentPage.value = page
}

const pagedPosts = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage
  const end = start + itemsPerPage
  return posts.value.slice(start, end)
})

// 초기 데이터 로드
onMounted(() => {
  searchPosts()
})
</script>

<style scoped>
.board-page {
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

.search-section {
  padding: 2rem;
  margin-bottom: 2rem;
  background-color: white;
}

.search-filters {
  display: flex;
  flex-wrap: wrap;
  gap: 1.5rem;
  margin-bottom: 1.5rem;
}

.filter-group {
  flex: 1;
  min-width: 200px;
}

.filter-group label {
  display: block;
  margin-bottom: 0.5rem;
  font-weight: 500;
  color: var(--text-dark);
}

.select-styled {
  width: 100%;
  padding: 0.75rem;
  border: 1px solid var(--border);
  border-radius: 8px;
  background-color: white;
  appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%232C3E50' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 0.75rem center;
  background-size: 1rem;
  transition:
    border-color 0.3s ease,
    box-shadow 0.3s ease;
}

.select-styled:focus {
  border-color: var(--primary);
  box-shadow: 0 0 0 3px var(--primary-light);
  outline: none;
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

.search-box {
  display: flex;
  gap: 1rem;
}

.board-list {
  margin-bottom: 2rem;
  padding: 0;
  overflow: hidden;
}

.board-header {
  display: flex;
  background-color: var(--primary-bg);
  padding: 1rem;
  font-weight: 500;
  color: var(--text-dark);
  border-bottom: 2px solid var(--primary-light);
}

.board-items {
  border-top: none;
}

.board-item {
  display: flex;
  padding: 1.25rem 1rem;
  border-bottom: 1px solid var(--border);
  cursor: pointer;
  transition: all 0.3s ease;
}

.board-item:last-child {
  border-bottom: none;
}

.board-item:hover {
  background-color: var(--primary-bg);
  transform: translateY(-3px);
  box-shadow: 0 5px 15px var(--shadow);
  z-index: 1;
  position: relative;
}

.board-column {
  padding: 0 0.5rem;
}

.board-column.category {
  width: 15%;
  display: flex;
  align-items: center;
}

.board-column.title {
  width: 50%;
  flex: 1;
}

.board-column.title h3 {
  font-size: 1.1rem;
  margin: 0;
  color: var(--text-dark);
}

.board-column.author {
  width: 10%;
  text-align: center;
  color: var(--text-medium);
}

.board-column.date {
  width: 15%;
  text-align: center;
  color: var(--text-medium);
}

.board-column.views {
  width: 10%;
  text-align: center;
  color: var(--text-medium);
}

.category-badge {
  display: inline-block;
  padding: 0.35rem 0.75rem;
  border-radius: 20px;
  font-size: 0.85rem;
  font-weight: 500;
  text-align: center;
}

.category-review {
  background-color: var(--primary-bg);
  color: var(--primary-dark);
}

.category-question {
  background-color: #e8f5e9;
  color: #388e3c;
}

.category-free {
  background-color: #fff3e0;
  color: #f57c00;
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

.no-results {
  text-align: center;
  padding: 4rem 0;
  color: var(--text-medium);
}

.no-results-icon {
  font-size: 3rem;
  margin-bottom: 1rem;
  opacity: 0.5;
}

.no-results-sub {
  margin-top: 0.5rem;
  font-size: 0.9rem;
  color: var(--text-medium);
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

  .board-header {
    display: none;
  }

  .board-item {
    flex-direction: column;
    padding: 1.5rem;
  }

  .board-column {
    width: 100% !important;
    padding: 0;
  }

  .board-column.category {
    margin-bottom: 0.75rem;
  }

  .board-column.title {
    margin-bottom: 0.75rem;
  }

  .board-column.title h3 {
    font-size: 1.2rem;
  }

  .board-column.author,
  .board-column.date,
  .board-column.views {
    display: none;
  }

  .post-meta.mobile-only {
    display: block;
  }

  .search-box {
    flex-direction: column;
  }

  .search-box button {
    margin-top: 1rem;
  }
}
</style>
