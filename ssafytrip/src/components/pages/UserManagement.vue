<template>
  <div class="user-management-page">
    <div class="page-header">
      <div class="container">
        <h1 class="page-title">회원 관리</h1>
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
              v-model="searchEmail"
              placeholder="이메일로 검색..."
              @keyup.enter="searchUsers"
              class="input-styled"
            />
          </div>
          <button class="btn btn-primary" @click="searchUsers">검색</button>
        </div>
      </div>

      <!-- 사용자 목록 -->
      <div class="users-list card">
        <div v-if="loading" class="loading">
          <div class="spinner"></div>
          <p>사용자 정보를 불러오는 중...</p>
        </div>

        <div v-else>
          <div class="users-header">
            <div class="users-column email">이메일</div>
            <div class="users-column role">권한</div>
            <div class="users-column actions">관리</div>
          </div>

          <div class="users-items">
            <div v-for="user in users" :key="user.id" class="user-item">
              <div class="users-column email">
                {{ user.email }}
                <div class="user-meta mobile-only">
                  <span>권한: {{ user.role }}</span>
                </div>
              </div>
              <div class="users-column role">{{ user.role }}</div>
              <div class="users-column actions">
                <button class="btn btn-outline btn-sm" @click="openEditModal(user)">수정</button>
              </div>
            </div>
          </div>
        </div>

        <!-- 페이지네이션 -->
        <div class="pagination" v-if="users.length > 0">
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
    </div>

    <!-- 수정 모달 -->
    <div v-if="showModal" class="modal-overlay" @click="closeModal">
      <div class="modal-content" @click.stop>
        <h2 class="modal-title">사용자 정보 수정</h2>
        <div class="modal-body">
          <div class="form-group">
            <label>이메일</label>
            <input type="text" v-model="editingUser.email" class="form-control" disabled />
          </div>
          <div class="form-group">
            <label>권한</label>
            <select v-model="editingUser.role" class="form-control">
              <option value="GENERAL">일반 사용자</option>
              <option value="ADMIN">관리자</option>
            </select>
          </div>
        </div>
        <div class="modal-footer">
          <button class="btn btn-outline" @click="closeModal">취소</button>
          <button class="btn btn-primary" @click="saveUserEdit">저장</button>
        </div>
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
const users = ref([])
const loading = ref(false)
const currentPage = ref(1)
const totalPages = ref(1)
const searchEmail = ref('')
const showModal = ref(false)
const editingUser = ref(null)

const isAdmin = computed(() => _loginUser.role === 'ADMIN')

// 사용자 목록 불러오기
const fetchUsers = async () => {
  try {
    const params = { page: currentPage.value }
    if (searchEmail.value.trim()) {
      params.email = searchEmail.value
    }
    const res = await userAi.get('/api/v1/users/search', { params })
    users.value = res.data.data.result || []
    totalPages.value = res.data.data.totalPages || 1
  } catch (e) {
    console.error('회원 목록 조회 실패:', e)
  }
}

const searchUsers = () => {
  currentPage.value = 1
  fetchUsers()
}

const changePage = (page) => {
  currentPage.value = page
  fetchUsers()
}

const openEditModal = (user) => {
  editingUser.value = { ...user }
  showModal.value = true
}

const closeModal = () => {
  showModal.value = false
  editingUser.value = null
}

const saveUserEdit = async () => {
  try {
    console.log(editingUser.value)

    if (editingUser.value.role === 'ADMIN') {
      await userAi.patch(`/api/v1/users/grant/${editingUser.value.email}`)
    } else {
      await userAi.patch(`/api/v1/users/revoke/${editingUser.value.email}`)
    }
    alert('권한 변경 완료')
    showModal.value = false
    fetchUsers()
  } catch (e) {
    alert('권한 변경 실패')
    console.log(e)
  }
}

onMounted(() => {
  if (!isAdmin.value) {
    alert('접근 권한이 없습니다.')
    router.push('/')
  } else {
    fetchUsers()
  }
})
</script>

<style scoped>
.user-management-page {
  padding-bottom: 4rem;
  min-height: 100vh;
  background-color: #f8f9fa;
}

.page-header {
  background: linear-gradient(135deg, #4a90e2, #357abd);
  color: white;
  padding: 3rem 0;
  margin-bottom: 2rem;
  text-align: center;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

.page-title {
  font-size: 2.5rem;
  margin-bottom: 1rem;
  color: white;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.2);
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1rem;
}

.search-section {
  padding: 2rem;
  margin-bottom: 2rem;
  background-color: white;
  border-radius: 12px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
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
  color: #718096;
}

.input-styled {
  width: 100%;
  padding: 0.75rem;
  padding-left: 2.5rem;
  border: 2px solid #e2e8f0;
  border-radius: 8px;
  transition: all 0.3s ease;
}

.input-styled:focus {
  border-color: #4a90e2;
  box-shadow: 0 0 0 3px rgba(74, 144, 226, 0.2);
  outline: none;
}

.users-list {
  background-color: white;
  border-radius: 12px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
  overflow: hidden;
}

.users-header {
  display: flex;
  background-color: #f8f9fa;
  padding: 1rem;
  font-weight: 500;
  color: #2d3748;
  border-bottom: 2px solid #e2e8f0;
}

.users-column {
  padding: 0 1rem;
}

.users-column.email {
  flex: 1;
}

.users-column.role {
  width: 120px;
  text-align: center;
}

.users-column.actions {
  width: 100px;
  text-align: center;
}

.user-item {
  display: flex;
  padding: 1rem;
  border-bottom: 1px solid #e2e8f0;
  transition: all 0.3s ease;
}

.user-item:hover {
  background-color: #f8f9fa;
}

.user-meta {
  display: none;
  margin-top: 0.5rem;
  font-size: 0.9rem;
  color: #718096;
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

.btn-sm {
  padding: 0.5rem 1rem;
  font-size: 0.875rem;
}

.btn-primary {
  background-color: #4a90e2;
  color: white;
  border: none;
}

.btn-primary:hover {
  background-color: #357abd;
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

.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.modal-content {
  background-color: white;
  padding: 2rem;
  border-radius: 12px;
  width: 100%;
  max-width: 500px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

.modal-title {
  font-size: 1.5rem;
  color: #2d3748;
  margin-bottom: 1.5rem;
}

.modal-body {
  margin-bottom: 2rem;
}

.form-group {
  margin-bottom: 1.5rem;
}

.form-group label {
  display: block;
  margin-bottom: 0.5rem;
  color: #4a5568;
  font-weight: 500;
}

.form-control {
  width: 100%;
  padding: 0.75rem;
  border: 2px solid #e2e8f0;
  border-radius: 8px;
  transition: all 0.3s ease;
}

.form-control:focus {
  border-color: #4a90e2;
  box-shadow: 0 0 0 3px rgba(74, 144, 226, 0.2);
  outline: none;
}

.form-control:disabled {
  background-color: #f8f9fa;
  cursor: not-allowed;
}

.modal-footer {
  display: flex;
  justify-content: flex-end;
  gap: 1rem;
  margin-top: 2rem;
  padding-top: 1.5rem;
  border-top: 2px solid #e2e8f0;
}

.pagination {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 1rem;
  padding: 2rem 0 1rem;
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
  border: 1px solid #e2e8f0;
  background-color: white;
  cursor: pointer;
  transition: all 0.3s ease;
}

.pagination-number:hover {
  background-color: #f8f9fa;
  border-color: #4a90e2;
}

.pagination-number.active {
  background-color: #4a90e2;
  color: white;
  border-color: #4a90e2;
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

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

@media (max-width: 768px) {
  .page-title {
    font-size: 2rem;
  }

  .search-box {
    flex-direction: column;
  }

  .search-box button {
    margin-top: 1rem;
  }

  .users-header {
    display: none;
  }

  .user-item {
    flex-direction: column;
    gap: 1rem;
  }

  .users-column {
    width: 100% !important;
    padding: 0;
    text-align: left;
  }

  .user-meta.mobile-only {
    display: block;
  }

  .modal-content {
    margin: 1rem;
    padding: 1.5rem;
  }
}
</style>
