<template>
  <div class="board-detail-page">
    <div class="container">
      <!-- 게시글 상세 -->
      <div class="post-detail card">
        <div class="post-header">
          <h1 class="post-title">{{ post.title }}</h1>
          <div class="post-meta">
            <span class="author">{{ post.userName }}</span>
            <span class="date">{{ formatDate(post) }}</span>
            <span class="views">조회수 {{ post.viewCount }}</span>
          </div>
        </div>

        <div class="post-content">
          <div v-html="renderedContent"></div>
        </div>

        <div class="post-actions">
          <button @click="goBack" class="btn btn-outline">목록으로</button>
          <div v-if="isAuthor" class="author-actions">
            <button @click="editPost" class="btn btn-primary">수정</button>
            <button @click="deletePost" class="btn btn-danger">삭제</button>
          </div>
        </div>
      </div>

      <!-- 댓글 섹션 -->
      <div class="comments-section card">
        <h2 class="comments-title">댓글 {{ comments.length }}개</h2>

        <!-- 댓글 작성 -->
        <div class="comment-form">
          <textarea
            v-model="newComment"
            placeholder="댓글을 작성해주세요..."
            class="comment-input"
            rows="3"
          ></textarea>
          <button @click="addComment" class="btn btn-primary comment-submit">댓글 작성</button>
        </div>

        <!-- 댓글 목록 -->
        <div class="comments-list">
          <div v-if="comments.length === 0" class="no-comments">
            <p>댓글이 없습니다. 첫 댓글을 남겨보세요!</p>
          </div>
          <div v-else>
            <div v-for="comment in comments" :key="comment.id" class="comment-item">
              <div class="comment-header">
                <span class="comment-author">{{ comment.userName }}</span>
                <span class="comment-date">{{ formatDate(comment) }}</span>
              </div>
              <div v-if="editingCommentId === comment.id" class="comment-edit-form">
                <textarea v-model="editingCommentContent" class="comment-input" rows="3"></textarea>
                <div class="comment-edit-actions">
                  <button @click="cancelEditComment" class="btn btn-outline btn-sm">취소</button>
                  <button @click="saveEditComment(comment.id)" class="btn btn-primary btn-sm">
                    저장
                  </button>
                </div>
              </div>
              <div v-else class="comment-content">{{ comment.content }}</div>
              <div
                v-if="comment.userName === _loginUser.nickName && editingCommentId !== comment.id"
                class="comment-actions"
              >
                <button @click="startEditComment(comment)" class="btn btn-outline btn-sm">
                  수정
                </button>
                <button @click="deleteComment(comment.id)" class="btn btn-danger btn-sm">
                  삭제
                </button>
              </div>
            </div>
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
import { marked } from 'marked'
const { _loginUser } = useUserStore()

marked.setOptions({
  breaks: true,
  gfm: true,
})

const props = defineProps(['id'])

const router = useRouter()

// 게시글 데이터
const post = ref({})

const fetchPost = async () => {
  try {
    const res = await userAi.get(`/api/v1/boards/${props.id}`)
    post.value = res.data.data.result
    console.log(post.value)
  } catch (e) {
    console.error('카테고리 목록 조회 실패:', e)
  }
}

// 댓글 데이터
const comments = ref([])

const fetchComments = async () => {
  try {
    const res = await userAi.get(`/api/v1/reviews/${props.id}`)
    comments.value = res.data.data.result
    console.log(comments.value)
  } catch (error) {
    console.error('댓글 목록 불러오기 오류:', error)
    comments.value = []
  }
}

// 새 댓글
const newComment = ref('')

// 댓글 수정 관련 변수
const editingCommentId = ref(null)
const editingCommentContent = ref('')

const isAuthor = computed(() => {
  return post.value.userId === _loginUser.uid
})

// 날짜 포맷팅
const formatDate = (comment) => {
  const created = new Date(comment.createDateTime)
  const modified = new Date(comment.modifyDateTime)
  const latest = modified > created ? modified : created

  const now = new Date()
  const diffTime = now.getTime() - latest.getTime()
  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24)) + 1

  if (diffDays === 1) {
    return '오늘'
  } else if (diffDays === 2) {
    return '어제'
  } else if (diffDays <= 7) {
    return `${diffDays - 1}일 전`
  } else {
    return `${latest.getFullYear()}.${String(latest.getMonth() + 1).padStart(2, '0')}.${String(
      latest.getDate(),
    ).padStart(2, '0')}`
  }
}

// 댓글 추가
const addComment = async () => {
  if (!newComment.value.trim()) {
    alert('댓글 내용을 입력해주세요.')
    return
  }

  try {
    await userAi.post(`/api/v1/reviews/${props.id}`, {
      content: newComment.value,
    })

    alert('댓글이 작성되었습니다.')
    newComment.value = ''
    fetchComments() // 댓글 다시 불러오기
  } catch (error) {
    console.error('댓글 작성 오류:', error)
    alert('댓글 작성 중 오류가 발생했습니다.')
  }
}

// 댓글 수정 시작
const startEditComment = (comment) => {
  editingCommentId.value = comment.id
  editingCommentContent.value = comment.content
}

// 댓글 수정 취소
const cancelEditComment = () => {
  editingCommentId.value = null
  editingCommentContent.value = ''
}

// 댓글 수정 저장
const saveEditComment = async (commentId) => {
  if (!editingCommentContent.value.trim()) {
    alert('내용을 입력해주세요.')
    return
  }

  try {
    await userAi.put(`/api/v1/reviews/${commentId}`, {
      content: editingCommentContent.value,
    })

    alert('댓글이 수정되었습니다.')
    editingCommentId.value = null
    editingCommentContent.value = ''
    fetchComments() // 최신 댓글 목록 다시 불러오기
  } catch (error) {
    console.error('댓글 수정 오류:', error)
    alert('댓글 수정 중 오류가 발생했습니다.')
  }
}

// 댓글 삭제
const deleteComment = async (id) => {
  if (confirm('정말 삭제하시겠습니까?')) {
    await userAi.delete(`/api/v1/reviews/${id}`)
    fetchComments()
  }
}

// 뒤로 가기
const goBack = () => {
  router.go(-1)
}

// 게시글 수정
const editPost = () => {
  router.push({ name: 'BoardEdit', params: { id: props.id } })
}

// 게시글 삭제
const deletePost = async () => {
  if (confirm('정말 삭제하시겠습니까?')) {
    await userAi({
      url: `/api/v1/boards/${props.id}`,
      method: 'delete',
    })

    alert('게시글이 삭제되었습니다.')
    router.replace('/board')
  }
}

const renderedContent = computed(() => {
  return marked(post.value.content || '')
})

onMounted(() => {
  fetchPost()
  fetchComments()
})
</script>

<style scoped>
.board-detail-page {
  padding: 2rem 0;
  background-color: var(--background);
  min-height: 100vh;
}

.container {
  max-width: 800px;
  margin: 0 auto;
  padding: 0 1rem;
}

.card {
  background-color: white;
  border-radius: 12px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  margin-bottom: 2rem;
}

/* 게시글 상세 */
.post-detail {
  padding: 2rem;
}

.post-header {
  border-bottom: 1px solid var(--border);
  padding-bottom: 1.5rem;
  margin-bottom: 2rem;
}

.post-title {
  font-size: 2rem;
  font-weight: bold;
  color: var(--text-dark);
  margin-bottom: 1rem;
  line-height: 1.4;
}

.post-meta {
  display: flex;
  gap: 1rem;
  color: var(--text-medium);
  font-size: 0.9rem;
}

.post-content {
  line-height: 1.8;
  color: var(--text-dark);
  margin-bottom: 2rem;
}

.post-content h3 {
  margin: 2rem 0 1rem 0;
  color: var(--text-dark);
  font-size: 1.3rem;
}

.post-content p {
  margin-bottom: 1rem;
}

.post-actions {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 1.5rem;
  border-top: 1px solid var(--border);
}

.author-actions {
  display: flex;
  gap: 1rem;
}

/* 댓글 섹션 */
.comments-section {
  padding: 2rem;
}

.comments-title {
  font-size: 1.5rem;
  margin-bottom: 2rem;
  color: var(--text-dark);
}

.comment-form {
  margin-bottom: 2rem;
  padding-bottom: 2rem;
  border-bottom: 1px solid var(--border);
}

.comment-input {
  width: 100%;
  padding: 1rem;
  border: 1px solid var(--border);
  border-radius: 8px;
  resize: vertical;
  font-family: inherit;
  font-size: 1rem;
  line-height: 1.5;
  margin-bottom: 1rem;
}

.comment-input:focus {
  border-color: var(--primary);
  box-shadow: 0 0 0 3px var(--primary-light);
  outline: none;
}

.comment-submit {
  align-self: flex-end;
}

.comments-list {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.comment-item {
  padding: 1.5rem;
  background-color: var(--background);
  border-radius: 8px;
}

.comment-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
}

.comment-author {
  font-weight: 500;
  color: var(--text-dark);
}

.comment-date {
  font-size: 0.85rem;
  color: var(--text-dark);
}

.comment-content {
  line-height: 1.6;
  color: var(--text-dark);
}

/* 버튼 스타일 */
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
  font-size: 0.9rem;
}

.btn-primary {
  background-color: var(--primary);
  color: white;
}

.btn-primary:hover {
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

.btn-danger {
  background-color: #f44336;
  color: white;
}

.btn-danger:hover {
  background-color: #d32f2f;
}

/* 반응형 스타일 */
@media (max-width: 768px) {
  .post-title {
    font-size: 1.5rem;
  }

  .post-meta {
    flex-direction: column;
    gap: 0.5rem;
  }

  .post-actions {
    flex-direction: column;
    gap: 1rem;
    align-items: stretch;
  }

  .author-actions {
    justify-content: center;
  }
}

@media (max-width: 576px) {
  .post-detail,
  .comments-section {
    padding: 1.5rem;
  }

  .btn {
    width: 100%;
  }

  .author-actions {
    flex-direction: column;
  }
}

.comment-actions {
  display: flex;
  gap: 0.5rem;
  margin-top: 1rem;
  justify-content: flex-end;
}

.comment-edit-form {
  margin-bottom: 1rem;
}

.comment-edit-actions {
  display: flex;
  gap: 0.5rem;
  margin-top: 1rem;
  justify-content: flex-end;
}

.btn-sm {
  padding: 0.5rem 1rem;
  font-size: 0.8rem;
}
</style>
