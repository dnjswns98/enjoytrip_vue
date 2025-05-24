<template>
  <div class="notice-write-page">
    <div class="container">
      <div class="card write-card">
        <h2 class="card-title">공지사항 작성</h2>
        <form @submit.prevent="submitNotice">
          <div class="form-group">
            <label for="title">제목</label>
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
            <label for="content">내용</label>
            <textarea
              id="content"
              v-model="content"
              class="form-control"
              rows="10"
              placeholder="내용을 입력하세요"
              required
            ></textarea>
          </div>
          <div class="form-actions">
            <button type="submit" class="btn btn-primary">등록</button>
            <button type="button" class="btn btn-secondary" @click="cancelWrite">취소</button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { userAi } from '@/axios'
import { useUserStore } from '@/store/user'

const { _loginUser } = useUserStore()

const router = useRouter()
const title = ref('')
const content = ref('')

const submitNotice = async () => {
  try {
    const noticeData = {
      title: title.value,
      content: content.value,
      userId: _loginUser.uid,
    }
    await userAi.post('/api/v1/notices', noticeData, {
      headers: {
        'Content-Type': 'application/json',
      },
    })
    alert('공지사항이 등록되었습니다.')
    router.replace('/notice')
  } catch (error) {
    console.error('공지사항 등록 실패:', error)
    alert('공지사항 등록에 실패했습니다.')
  }
}

const cancelWrite = () => {
  if (confirm('작성을 취소하시겠습니까?')) {
    router.replace('/notice')
  }
}
</script>

<style scoped>
.notice-write-page {
  padding: 2rem 0;
}

.write-card {
  padding: 2rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  border-radius: 8px;
}

.card-title {
  margin-bottom: 1.5rem;
  font-size: 1.5rem;
  font-weight: bold;
}

.form-group {
  margin-bottom: 1.5rem;
}

.form-control {
  width: 100%;
  padding: 0.75rem;
  border: 1px solid #ccc;
  border-radius: 4px;
}

.form-actions {
  display: flex;
  justify-content: flex-end;
  gap: 1rem;
}

.btn {
  padding: 0.5rem 1rem;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.btn-primary {
  background-color: #007bff;
  color: white;
}

.btn-secondary {
  background-color: #6c757d;
  color: white;
}
</style>
