<template>
  <div class="board-write-page">
    <!-- 페이지 헤더 -->
    <div class="page-header">
      <div class="container">
        <h1 class="page-title">{{ isEditMode ? '게시글 수정' : '게시글 작성' }}</h1>
        <p class="page-description text-center">여행 경험과 정보를 다른 여행자들과 공유해보세요</p>
      </div>
    </div>

    <div class="container">
      <div class="write-form-container">
        <!-- 작성 폼 -->
        <div class="form-card card">
          <form @submit.prevent="submitPost" class="write-form">
            <!-- 카테고리 선택 -->
            <div class="form-group">
              <label for="category" class="form-label">카테고리</label>
              <select
                id="category"
                v-model="formData.category"
                class="form-select"
                :class="{ error: errors.category }"
              >
                <option value="">카테고리를 선택하세요</option>
                <option v-for="category in categories" :key="category.id" :value="category.id">
                  {{ category.name }}
                </option>
              </select>
              <p v-if="errors.category" class="error-message">{{ errors.category }}</p>
            </div>

            <!-- 제목 입력 -->
            <div class="form-group">
              <label for="title" class="form-label">제목</label>
              <input
                type="text"
                id="title"
                v-model="formData.title"
                class="form-input"
                :class="{ error: errors.title }"
                placeholder="제목을 입력하세요"
                maxlength="100"
              />
              <div class="input-meta">
                <p v-if="errors.title" class="error-message">{{ errors.title }}</p>
                <span class="char-count">{{ formData.title.length }}/100</span>
              </div>
            </div>

            <!-- 내용 입력 -->
            <div class="form-group">
              <label for="content" class="form-label">내용</label>
              <div class="editor-toolbar">
                <button
                  type="button"
                  @click="insertText('**', '**')"
                  class="toolbar-btn"
                  title="굵게"
                >
                  <strong>B</strong>
                </button>
                <button
                  type="button"
                  @click="insertText('*', '*')"
                  class="toolbar-btn"
                  title="기울임"
                >
                  <em>I</em>
                </button>
                <button
                  type="button"
                  @click="insertText('\n### ', '')"
                  class="toolbar-btn"
                  title="제목"
                >
                  H
                </button>
                <button
                  type="button"
                  @click="insertText('\n- ', '')"
                  class="toolbar-btn"
                  title="목록"
                >
                  ≡
                </button>
                <button
                  type="button"
                  @click="insertText('\n```\n', '\n```')"
                  class="toolbar-btn"
                  title="코드블럭"
                >
                  &lt;/&gt;
                </button>
                <button
                  type="button"
                  @click="insertText('`', '`')"
                  class="toolbar-btn"
                  title="인라인 코드"
                >
                  C
                </button>
                <button
                  type="button"
                  @click="insertText('- [ ] ', '')"
                  class="toolbar-btn"
                  title="체크박스"
                >
                  ☑
                </button>
                <button
                  type="button"
                  @click="insertText('<color:red>', '</color>')"
                  class="toolbar-btn"
                  title="색상"
                >
                  🎨
                </button>
              </div>
              <textarea
                id="content"
                v-model="formData.content"
                class="form-textarea"
                :class="{ error: errors.content }"
                placeholder="내용을 입력하세요. 마크다운 문법을 사용할 수 있습니다."
                rows="15"
                ref="contentTextarea"
              ></textarea>
              <div class="input-meta">
                <p v-if="errors.content" class="error-message">{{ errors.content }}</p>
                <span class="char-count">{{ formData.content.length }}자</span>
              </div>
              <div class="editor-help">
                <p>
                  💡 <strong>마크다운 문법 사용 가능:</strong> **굵게**, *기울임*, ### 제목, - 목록,
                  ```코드```, `인라인 코드`, 체크박스, 컬러
                </p>
              </div>
            </div>

            <!-- 이미지 업로드 -->
            <div class="form-group">
              <label class="form-label">이미지 첨부</label>
              <div class="image-upload-area">
                <input
                  type="file"
                  ref="imageInput"
                  @change="handleImageUpload"
                  accept="image/*"
                  multiple
                  style="display: none"
                />
                <button type="button" @click="$refs.imageInput.click()" class="upload-btn">
                  <span class="upload-icon">📷</span>
                  이미지 선택
                </button>
                <p class="upload-hint">최대 5장까지 업로드 가능 (각 파일 최대 5MB)</p>
              </div>

              <!-- 업로드된 이미지 미리보기 -->
              <div v-if="uploadedImages.length > 0" class="image-preview-list">
                <div
                  v-for="(image, index) in uploadedImages"
                  :key="index"
                  class="image-preview-item"
                >
                  <img :src="image.url" :alt="`업로드 이미지 ${index + 1}`" class="preview-image" />
                  <button type="button" @click="removeImage(index)" class="remove-image-btn">
                    <span>×</span>
                  </button>
                </div>
              </div>
            </div>

            <!-- 버튼 그룹 -->
            <div class="form-actions">
              <div class="right-actions">
                <button type="button" @click="goBack" class="btn btn-outline">취소</button>
                <button type="submit" class="btn btn-primary" :disabled="isSubmitting">
                  <span v-if="isSubmitting">{{ isEditMode ? '수정 중...' : '작성 중...' }}</span>
                  <span v-else>{{ isEditMode ? '수정하기' : '작성하기' }}</span>
                </button>
              </div>
            </div>
          </form>
        </div>

        <!-- 미리보기 카드 -->
        <div class="preview-card card">
          <h3 class="preview-title">미리보기</h3>
          <div class="preview-content">
            <div v-if="formData.category" class="preview-category">
              {{ getCategoryLabel(formData.category) }}
            </div>
            <h2 v-if="formData.title" class="preview-post-title">{{ formData.title }}</h2>
            <div
              v-if="formData.content"
              class="preview-post-content"
              v-html="renderMarkdown(formData.content)"
            ></div>
            <div v-if="uploadedImages.length > 0" class="preview-images">
              <img
                v-for="(image, index) in uploadedImages"
                :key="index"
                :src="image.url"
                :alt="`미리보기 이미지 ${index + 1}`"
                class="preview-image-item"
              />
            </div>
            <div v-if="!formData.title && !formData.content" class="preview-empty">
              내용을 입력하면 미리보기가 표시됩니다.
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { userAi } from '@/axios'
import { useUserStore } from '@/store/user'
const { _loginUser } = useUserStore()

const route = useRoute()
const router = useRouter()

// 편집 모드 여부
const isEditMode = computed(() => route.name === 'BoardEdit')

// 폼 데이터
const formData = ref({
  category: '',
  title: '',
  content: '',
})

const categories = ref([]) // 카테고리 목록

const fetchCategories = async () => {
  try {
    const response = await userAi.get('/api/v1/category')
    categories.value = response.data.data.result
    console.log(categories.value)
  } catch (e) {
    console.error('카테고리 목록 조회 실패:', e)
  }
}

// 카테고리 라벨 가져오기
const getCategoryLabel = (id) => {
  const category = categories.value.find((cat) => cat.id === id)
  return category ? category.name : ''
}

// 오류 메시지
const errors = ref({
  category: 0,
  title: '',
  content: '',
})

// 상태 관리
const isSubmitting = ref(false)
const uploadedImages = ref([])
const contentTextarea = ref(null)

const postId = route.params.id // postId를 컴포넌트 스코프에서 정의

// 편집 모드일 때만 postId를 사용
const loadPostData = async (id) => {
  try {
    const res = await userAi.get(`/api/v1/boards/${id}`)
    const post = res.data.data.result
    formData.value = {
      category: post.categoryId,
      title: post.title,
      content: post.content,
    }
  } catch (error) {
    console.error('게시글 로딩 실패:', error)
  }
}

// 폼 유효성 검사
const validateForm = () => {
  let isValid = true
  errors.value = {
    category: '',
    title: '',
    content: '',
  }

  if (!formData.value.category) {
    errors.value.category = '카테고리를 선택해주세요.'
    isValid = false
  }

  if (!formData.value.title.trim()) {
    errors.value.title = '제목을 입력해주세요.'
    isValid = false
  } else if (formData.value.title.length < 5) {
    errors.value.title = '제목은 5자 이상이어야 합니다.'
    isValid = false
  }

  if (!formData.value.content.trim()) {
    errors.value.content = '내용을 입력해주세요.'
    isValid = false
  } else if (formData.value.content.length < 10) {
    errors.value.content = '내용은 10자 이상이어야 합니다.'
    isValid = false
  }

  return isValid
}

// 게시글 제출
const submitPost = async () => {
  if (!validateForm()) {
    const firstError = document.querySelector('.error-message')
    if (firstError) {
      firstError.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }
    return
  }

  isSubmitting.value = true

  try {
    const postData = {
      userId: _loginUser.uid,
      title: formData.value.title,
      content: formData.value.content,
      categoryId: parseInt(formData.value.category),

      //   images: uploadedImages.value.map((img) => img.url),
    }
    if (isEditMode.value) {
      await userAi.put('/api/v1/boards', {
        ...postData,
        id: postId,
      })
      alert('게시글이 수정되었습니다.')
    } else {
      await userAi.post('/api/v1/boards', postData)
      alert('게시글이 작성되었습니다.')
    }

    router.replace('/board')
  } catch (error) {
    console.error('게시글 제출 오류:', error)
    alert('게시글 제출 중 오류가 발생했습니다.')
  } finally {
    isSubmitting.value = false
  }
}

// 이미지 업로드 처리
const handleImageUpload = (event) => {
  const files = Array.from(event.target.files)

  if (uploadedImages.value.length + files.length > 5) {
    alert('이미지는 최대 5장까지 업로드할 수 있습니다.')
    return
  }

  files.forEach((file) => {
    if (file.size > 5 * 1024 * 1024) {
      alert(`${file.name}은 5MB를 초과합니다.`)
      return
    }

    const reader = new FileReader()
    reader.onload = (e) => {
      uploadedImages.value.push({
        file: file,
        url: e.target.result,
        name: file.name,
      })
    }
    reader.readAsDataURL(file)
  })

  // 입력 초기화
  event.target.value = ''
}

// 이미지 제거
const removeImage = (index) => {
  uploadedImages.value.splice(index, 1)
}

// 텍스트 삽입 (마크다운 도구)
const insertText = (before, after) => {
  const textarea = contentTextarea.value
  const start = textarea.selectionStart
  const end = textarea.selectionEnd
  const selectedText = formData.value.content.substring(start, end)

  const newText = before + selectedText + after
  formData.value.content =
    formData.value.content.substring(0, start) + newText + formData.value.content.substring(end)

  // 커서 위치 조정
  setTimeout(() => {
    textarea.focus()
    textarea.setSelectionRange(start + before.length, start + before.length + selectedText.length)
  }, 0)
}

// 마크다운 렌더링 (간단한 구현)
const renderMarkdown = (text) => {
  return (
    text
      // 코드블럭 (```...```)
      .replace(/```([\s\S]*?)```/g, '<pre><code>$1</code></pre>')

      // 인라인 코드
      .replace(/`([^`]+)`/g, '<code>$1</code>')

      // 굵게
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')

      // 기울임
      .replace(/\*(.*?)\*/g, '<em>$1</em>')

      // 제목
      .replace(/^### (.*?)$/gm, '<h3>$1</h3>')

      // 체크박스
      .replace(/- \[ \] (.*)/g, '<input type="checkbox" disabled> $1')
      .replace(/- \[x\] (.*)/gi, '<input type="checkbox" checked disabled> $1')

      // 리스트
      .replace(/^- (.*?)$/gm, '<li>$1</li>')
      .replace(/(<li>.*<\/li>)/g, '<ul>$1</ul>')

      // 색상 지원 (직접 HTML)
      .replace(
        /<color:(#[0-9a-fA-F]{6}|red|blue|green)>(.*?)<\/color>/g,
        '<span style="color:$1">$2</span>',
      )

      // 줄바꿈
      .replace(/\n/g, '<br>')
  )
}

// 뒤로 가기
const goBack = () => {
  if (confirm('작성 중인 내용이 있습니다. 정말 나가시겠습니까?')) {
    router.push('/board')
  }
}

onMounted(() => {
  fetchCategories()
  if (isEditMode.value) {
    loadPostData(postId)
  }
})
</script>

<style scoped>
.board-write-page {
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
.write-form-container {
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
.write-form {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.form-group {
  display: flex;
  flex-direction: column;
}

.form-label {
  font-weight: 500;
  margin-bottom: 0.75rem;
  color: var(--text-dark);
}

.form-input,
.form-select,
.form-textarea {
  padding: 0.75rem;
  border: 1px solid var(--border);
  border-radius: 8px;
  font-size: 1rem;
  font-family: inherit;
  transition: all 0.3s ease;
}

.form-input:focus,
.form-select:focus,
.form-textarea:focus {
  border-color: var(--primary);
  box-shadow: 0 0 0 3px var(--primary-light);
  outline: none;
}

.form-input.error,
.form-select.error,
.form-textarea.error {
  border-color: #f44336;
}

.form-select {
  background-color: white;
  appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%232C3E50' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 0.75rem center;
  background-size: 1rem;
}

.form-textarea {
  resize: vertical;
  min-height: 300px;
  line-height: 1.6;
}

.input-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 0.5rem;
}

.error-message {
  color: #f44336;
  font-size: 0.85rem;
}

.char-count {
  font-size: 0.85rem;
  color: var(--text-medium);
}

.form-hint {
  font-size: 0.85rem;
  color: var(--text-medium);
  margin-top: 0.5rem;
}

/* 에디터 툴바 */
.editor-toolbar {
  display: flex;
  gap: 0.5rem;
  margin-bottom: 0.75rem;
  padding: 0.75rem;
  background-color: var(--background);
  border-radius: 8px;
}

.toolbar-btn {
  padding: 0.5rem;
  border: 1px solid var(--border);
  border-radius: 4px;
  background-color: white;
  cursor: pointer;
  transition: all 0.3s ease;
  min-width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.toolbar-btn:hover {
  background-color: var(--primary-bg);
  border-color: var(--primary);
}

.editor-help {
  margin-top: 0.75rem;
  padding: 1rem;
  background-color: var(--primary-bg);
  border-radius: 8px;
  font-size: 0.9rem;
  color: var(--text-medium);
}

/* 이미지 업로드 */
.image-upload-area {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 2rem;
  border: 2px dashed var(--border);
  border-radius: 8px;
  background-color: var(--background);
  margin-bottom: 1rem;
}

.upload-btn {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1.5rem;
  background-color: var(--primary);
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: background-color 0.3s ease;
}

.upload-btn:hover {
  background-color: var(--primary-dark);
}

.upload-icon {
  font-size: 1.2rem;
}

.upload-hint {
  margin-top: 0.75rem;
  font-size: 0.85rem;
  color: var(--text-medium);
  text-align: center;
}

.image-preview-list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
  gap: 1rem;
}

.image-preview-item {
  position: relative;
  border-radius: 8px;
  overflow: hidden;
}

.preview-image {
  width: 100%;
  height: 120px;
  object-fit: cover;
}

.remove-image-btn {
  position: absolute;
  top: 0.5rem;
  right: 0.5rem;
  width: 24px;
  height: 24px;
  background-color: rgba(0, 0, 0, 0.7);
  color: white;
  border: none;
  border-radius: 50%;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.2rem;
}

/* 버튼 그룹 */
.form-actions {
  display: flex;
  justify-content: flex-end;
  align-items: center;
  margin-top: 1rem;
}

.left-actions,
.right-actions {
  display: flex;
  gap: 1rem;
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

.btn-outline:hover:not(:disabled) {
  background-color: var(--primary-bg);
  border-color: var(--primary);
  color: var(--primary);
}

.btn-outline:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.btn-icon {
  margin-right: 0.5rem;
}

/* 미리보기 카드 */
.preview-card {
  padding: 2rem;
  position: sticky;
  top: 2rem;
  max-height: calc(100vh - 4rem);
  overflow-y: auto;
}

.preview-title {
  font-size: 1.5rem;
  margin-bottom: 1.5rem;
  color: var(--text-dark);
  padding-bottom: 0.5rem;
  border-bottom: 1px solid var(--border);
}

.preview-content {
  line-height: 1.6;
}

.preview-category {
  display: inline-block;
  background-color: var(--primary-bg);
  color: var(--primary);
  padding: 0.25rem 0.75rem;
  border-radius: 20px;
  font-size: 0.9rem;
  font-weight: 500;
  margin-bottom: 1rem;
}

.preview-post-title {
  font-size: 1.5rem;
  margin-bottom: 1.5rem;
  color: var(--text-dark);
}

.preview-post-content {
  color: var(--text-dark);
  margin-bottom: 1.5rem;
}

.preview-post-content h3 {
  margin: 1.5rem 0 1rem 0;
  color: var(--text-dark);
}

.preview-images {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(100px, 1fr));
  gap: 0.5rem;
  margin-bottom: 1.5rem;
}

.preview-image-item {
  width: 100%;
  height: 100px;
  object-fit: cover;
  border-radius: 8px;
}

.preview-empty {
  color: var(--text-medium);
  font-style: italic;
  text-align: center;
  padding: 2rem 0;
}

/* 반응형 스타일 */
@media (max-width: 992px) {
  .write-form-container {
    grid-template-columns: 1fr;
  }

  .preview-card {
    position: static;
    max-height: none;
    order: -1;
  }
}

@media (max-width: 768px) {
  .page-title {
    font-size: 2rem;
  }

  .form-actions {
    flex-direction: column;
    gap: 1rem;
  }

  .left-actions,
  .right-actions {
    width: 100%;
    justify-content: center;
  }

  .editor-toolbar {
    flex-wrap: wrap;
  }

  .image-preview-list {
    grid-template-columns: repeat(auto-fill, minmax(100px, 1fr));
  }
}

@media (max-width: 576px) {
  .form-card,
  .preview-card {
    padding: 1.5rem;
  }

  .image-upload-area {
    padding: 1.5rem;
  }

  .btn {
    width: 100%;
  }

  .right-actions {
    flex-direction: column-reverse;
  }
}
</style>
