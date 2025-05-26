<template>
  <div class="my-page">
    <!-- 페이지 헤더 -->
    <div class="page-header">
      <div class="container">
        <h1 class="page-title">마이페이지</h1>
        <p class="page-description text-center">내 정보와 여행 기록을 한눈에 확인하세요</p>
      </div>
    </div>

    <div class="container">
      <div class="profile-section">
        <!-- 프로필 카드 -->
        <div class="profile-card card">
          <div class="profile-header">
            <div class="profile-avatar">
              <img v-if="user.profile" :src="user.profile" :alt="user.nickname" />
              <div v-else class="avatar-placeholder">{{ getInitials(user.nickName) }}</div>
            </div>
            <div class="profile-info">
              <h2 class="profile-name">{{ user.nickName }}</h2>
              <p class="profile-email">{{ user.email }}</p>
              <p class="profile-joined">가입일: {{ formatDate(user.registDateTime) }}</p>
            </div>
            <div class="profile-actions">
              <router-link to="">
                <button class="btn btn-outline edit-profile-btn">
                  <span class="edit-icon">✏️</span>
                  프로필 수정
                </button>
              </router-link>
              <router-link to="/edit-profile">
                <button class="btn btn-primary edit-info-btn">
                  <span class="edit-icon">👤</span>
                  개인정보 수정
                </button>
              </router-link>
            </div>
          </div>

          <div class="profile-stats">
            <div class="stat-item">
              <div class="stat-value">{{ myPlansCount }}</div>
              <div class="stat-label">여행 계획</div>
            </div>
            <div class="stat-item">
              <div class="stat-value">{{ boards.length }}</div>
              <div class="stat-label">작성 게시글</div>
            </div>
            <div class="stat-item">
              <div class="stat-value">{{ reviews.length }}</div>
              <div class="stat-label">작성 리뷰</div>
            </div>
            <div class="stat-item">
              <div class="stat-value">{{}}</div>
              <div class="stat-label">좋아요한 장소</div>
            </div>
          </div>
        </div>
      </div>

      <!-- 탭 메뉴 -->
      <div class="tab-menu">
        <button
          v-for="tab in tabs"
          :key="tab.id"
          :class="['tab-btn', { active: activeTab === tab.id }]"
          @click="activeTab = tab.id"
        >
          {{ tab.name }}
        </button>
      </div>

      <!-- 여행 계획 탭 -->
      <div v-if="activeTab === 'trips'" class="tab-content">
        <div class="section-header">
          <h2 class="section-title">내 여행 계획</h2>
          <router-link to="/plan-create" class="btn btn-primary">
            <span class="btn-icon">➕</span>
            새 여행 계획
          </router-link>
        </div>

        <div v-if="myPlansCount === 0" class="empty-state">
          <div class="empty-icon">🗺️</div>
          <h3>아직 여행 계획이 없습니다</h3>
          <p>새로운 여행 계획을 만들어보세요!</p>
          <router-link to="/plan-create" class="btn btn-primary">여행 계획 만들기</router-link>
        </div>

        <div v-else class="trips-grid">
          <div v-for="plan in plans" :key="plan.id" class="trip-card card">
            <div class="trip-header">
              <div class="trip-dates">
                <span class="date-icon">📅</span>
                작성일 : {{ formatDate(plan.createDateTime) }}
              </div>
            </div>
            <h3 class="trip-title">{{ plan.title }}</h3>
            <div class="trip-destinations">
              <span class="destination-icon">📍</span>
              {{ plan.destinations || '명소 정보 없음' }}
            </div>
            <div class="trip-footer">
              <button @click="viewPlan(plan.id)" class="btn btn-outline btn-sm">상세 보기</button>
              <div class="trip-meta">
                <span class="trip-places">{{ plan.paths.length }}곳</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 게시글 탭 -->
      <div v-if="activeTab === 'posts'" class="tab-content">
        <div class="section-header">
          <h2 class="section-title">내가 작성한 게시글</h2>
          <router-link to="/board-write" class="btn btn-primary">
            <span class="btn-icon">✏️</span>
            새 게시글 작성
          </router-link>
        </div>

        <div v-if="boards.length === 0" class="empty-state">
          <div class="empty-icon">📝</div>
          <h3>아직 작성한 게시글이 없습니다</h3>
          <p>여행 경험을 공유해보세요!</p>
          <router-link to="/board/write" class="btn btn-primary">게시글 작성하기</router-link>
        </div>

        <div v-else class="posts-list">
          <div v-for="post in boards" :key="post.id" class="post-item card">
            <div class="post-content">
              <div class="post-meta">
                <span class="post-date">{{ formatDate(post.createdAt) }}</span>
                <span class="post-category">{{ post.category }}</span>
              </div>
              <h3 class="post-title">{{ post.title }}</h3>
              <p class="post-excerpt">{{ post.content.substring(0, 150) }}...</p>
              <div class="post-stats">
                <span class="stat">
                  <span class="stat-icon">👁️</span>
                  {{ post.viewCount }}
                </span>
                <span class="stat">
                  <span class="stat-icon">💬</span>
                  {{ post.commentCount }}
                </span>
                <span class="stat">
                  <span class="stat-icon">❤️</span>
                  {{ post.likeCount }}
                </span>
              </div>
            </div>
            <div class="post-actions">
              <router-link :to="`/board/${post.id}`" class="btn btn-outline btn-sm">
                보기
              </router-link>
              <router-link :to="`/board/edit/${post.id}`" class="btn btn-outline btn-sm">
                수정
              </router-link>
              <button @click="deletePost(post.id)" class="btn btn-danger btn-sm">삭제</button>
            </div>
          </div>
        </div>
      </div>

      <!-- 리뷰 탭 -->
      <div v-if="activeTab === 'reviews'" class="tab-content">
        <div class="section-header">
          <h2 class="section-title">내가 작성한 리뷰</h2>
        </div>

        <div v-if="reviews.length === 0" class="empty-state">
          <div class="empty-icon">⭐</div>
          <h3>아직 작성한 리뷰가 없습니다</h3>
          <p>방문한 장소에 대한 리뷰를 남겨보세요!</p>
          <router-link to="/attractions" class="btn btn-primary">명소 탐색하기</router-link>
        </div>

        <div v-else class="reviews-list">
          <div v-for="review in reviews" :key="review.id" class="review-item card">
            <div class="review-content">
              <span class="review-date">{{ formatDate(review.modifyDateTime) }}</span>
              <p class="review-text">{{ review.content }}</p>
            </div>
            <div class="review-actions">
              <button @click="openReviewModal(review)" class="btn btn-outline btn-sm">수정</button>
              <button @click="deleteReview(review.id)" class="btn btn-danger btn-sm">삭제</button>
            </div>
          </div>
        </div>
      </div>

      <!-- 좋아요 탭 -->
      <div v-if="activeTab === 'likes'" class="tab-content">
        <div class="section-header">
          <h2 class="section-title">좋아요한 장소</h2>
        </div>

        <div v-if="likes.length === 0" class="empty-state">
          <div class="empty-icon">❤️</div>
          <h3>아직 좋아요한 장소가 없습니다</h3>
          <p>마음에 드는 장소를 찾아보세요!</p>
          <router-link to="/attractions" class="btn btn-primary">명소 탐색하기</router-link>
        </div>

        <div v-else class="likes-grid">
          <div v-for="place in likes" :key="place.id" class="place-card card">
            <div class="place-image">
              <img :src="place.image" :alt="place.name" />
              <button @click="toggleLike(place.id)" class="like-btn active">
                <span class="heart-icon">❤️</span>
              </button>
            </div>
            <div class="place-content">
              <div class="place-category">{{ place.category }}</div>
              <h3 class="place-name">{{ place.name }}</h3>
              <p class="place-location">
                <span class="location-icon">📍</span>
                {{ place.location }}
              </p>
              <div class="place-rating">
                <span class="star filled">★</span>
                <span class="rating-value">{{ place.rating }}</span>
                <span class="rating-count">({{ place.reviewCount }})</span>
              </div>
              <router-link
                :to="`/attractions/${place.id}`"
                class="btn btn-primary btn-sm btn-block"
              >
                상세 정보
              </router-link>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>

  <div v-if="showReviewModal" class="modal-overlay" @click="closeReviewModal">
    <div class="modal-box" @click.stop>
      <h3 class="modal-title">✏️ 리뷰 수정</h3>
      <textarea
        v-model="editingReview.content"
        class="modal-textarea"
        rows="5"
        placeholder="리뷰 내용을 입력하세요"
      ></textarea>
      <div class="modal-actions">
        <button class="btn btn-outline" @click="closeReviewModal">취소</button>
        <button class="btn btn-primary" @click="saveReviewEdit">저장</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { userAi } from '@/axios'
import { useUserStore } from '@/store/user'
import { useRouter } from 'vue-router'

const router = useRouter()
const { _loginUser } = useUserStore()

const reviews = ref([])
const fetchMyReviews = async () => {
  try {
    const res = await userAi.get('/api/v1/reviews/me')
    reviews.value = res.data.data.result
    console.log(reviews.value)
  } catch (error) {
    console.error('내 댓글 불러오기 실패:', error)
  }
}

const boards = ref([])
const plans = ref([])
const user = ref({})
const myPlansCount = ref(0)

const fetchBoard = async () => {
  try {
    const response = await userAi({
      url: 'api/v1/boards/me',
      method: 'get',
    })
    boards.value = response.data.data.result
    console.log(boards.value)
  } catch (e) {
    console.error('게시판 정보 조회 실패:', e)
  }
}

const fetchUser = async () => {
  try {
    const response = await userAi({
      url: `/api/v1/users/${_loginUser.email}`,
      method: 'get',
    })
    user.value = response.data.data.result
    console.log(user.value)
  } catch (e) {
    console.error('사용자 정보 조회 실패:', e)
  }
}

const fetchPlanDetail = async () => {
  try {
    const { data } = await userAi.get('/api/v1/plans/me')
    const planList = data.data.result
    myPlansCount.value = planList.length

    const fullPlans = await Promise.all(
      planList.map(async (p) => {
        try {
          const detailRes = await userAi.get(`/api/v1/plans/me/${p.id}`)
          const detail = detailRes.data.data.result

          const destinations = detail.paths.map((path) => path.attractionsTitle).join(' → ')

          return {
            ...p,
            createDateTime: detail.createDateTime,
            paths: detail.paths,
            destinations,
          }
        } catch (e) {
          console.warn(`계획 ${p.id}의 상세 정보를 불러오지 못함`, e)
          return {
            ...p,
            paths: [],
            destinations: '',
          }
        }
      }),
    )

    plans.value = fullPlans
    // console.log(plans.value)

    myPlansCount.value = fullPlans.length
  } catch (e) {
    console.error('전체 계획 불러오기 실패:', e)
  }
}

const viewPlan = (planId) => {
  router.push({ name: 'PlanCreate', query: { planId } })
}

onMounted(() => {
  fetchPlanDetail()
  fetchUser()
  fetchBoard()
  fetchMyReviews()
})

// 탭 메뉴
const tabs = [
  { id: 'trips', name: '여행 계획' },
  { id: 'posts', name: '게시글' },
  { id: 'reviews', name: '리뷰' },
  { id: 'likes', name: '좋아요' },
]
const activeTab = ref('trips')

// 유틸리티 함수
const getInitials = (name) => {
  return name ? name.charAt(0).toUpperCase() : '?'
}

const formatDate = (dateString) => {
  const date = new Date(dateString)
  return `${date.getFullYear()}.${String(date.getMonth() + 1).padStart(2, '0')}.${String(date.getDate()).padStart(2, '0')}`
}

const deletePost = async (postId) => {
  if (confirm('정말 이 게시글을 삭제하시겠습니까?')) {
    await userAi({
      url: `/api/v1/boards/${postId}`,
      method: 'delete',
    })

    alert('게시글이 삭제되었습니다.')
    fetchBoard()
  }
}

const showReviewModal = ref(false)
const editingReview = ref({ id: null, content: '' })

const closeReviewModal = () => {
  showReviewModal.value = false
  editingReview.value = { id: null, content: '' }
}

const openReviewModal = (review) => {
  editingReview.value = { ...review }
  showReviewModal.value = true
}

const saveReviewEdit = async () => {
  try {
    await userAi.put(`/api/v1/reviews/${editingReview.value.id}`, {
      content: editingReview.value.content,
    })
    alert('리뷰가 수정되었습니다')
    showReviewModal.value = false
    fetchMyReviews() // 리뷰 목록 갱신 함수
  } catch (e) {
    alert('수정 실패')
  }
}

const deleteReview = async (id) => {
  if (confirm('정말 이 리뷰를 삭제하시겠습니까?')) {
    await userAi.delete(`/api/v1/reviews/${id}`)
    fetchMyReviews()
  }
}

const toggleLike = (placeId) => {
  // 실제 구현에서는 API 호출
  console.log(`장소 ${placeId} 좋아요 취소`)
  // likes.value = likes.value.filter((place) => place.id !== placeId)
}
</script>

<style scoped>
.my-page {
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

/* 프로필 섹션 */
.profile-section {
  margin-bottom: 2rem;
}

.card {
  background-color: white;
  border-radius: 12px;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.05);
  overflow: hidden;
}

.profile-card {
  padding: 2rem;
}

.profile-header {
  display: flex;
  align-items: center;
  margin-bottom: 2rem;
}

.profile-avatar {
  width: 100px;
  height: 100px;
  border-radius: 50%;
  overflow: hidden;
  margin-right: 2rem;
  background-color: var(--primary-bg);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2.5rem;
  color: var(--primary);
  font-weight: bold;
}

.profile-avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.profile-info {
  flex: 1;
}

.profile-name {
  font-size: 1.8rem;
  margin-bottom: 0.5rem;
  color: var(--text-dark);
}

.profile-email {
  color: var(--text-medium);
  margin-bottom: 0.5rem;
}

.profile-joined {
  font-size: 0.9rem;
  /* color: var(--text-light); */
}

.profile-actions {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.edit-profile-btn,
.edit-info-btn {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  white-space: nowrap;
}

.edit-icon {
  font-size: 1.2rem;
}

.profile-stats {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1rem;
  text-align: center;
}

.stat-item {
  padding: 1rem;
  background-color: var(--primary-bg);
  border-radius: 8px;
}

.stat-value {
  font-size: 1.8rem;
  font-weight: bold;
  color: var(--primary);
  margin-bottom: 0.5rem;
}

.stat-label {
  font-size: 0.9rem;
  color: var(--text-medium);
}

/* 탭 메뉴 */
.tab-menu {
  display: flex;
  border-bottom: 1px solid var(--border);
  margin-bottom: 2rem;
  overflow-x: auto;
}

.tab-btn {
  padding: 1rem 2rem;
  background: none;
  border: none;
  border-bottom: 3px solid transparent;
  font-size: 1.1rem;
  font-weight: 500;
  color: var(--text-medium);
  cursor: pointer;
  transition: all 0.3s ease;
  white-space: nowrap;
}

.tab-btn:hover {
  color: var(--primary);
}

.tab-btn.active {
  color: var(--primary);
  border-bottom-color: var(--primary);
}

/* 섹션 헤더 */
.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
}

.section-header .section-title {
  font-size: 1.8rem;
  color: var(--text-dark);
  margin: 0;
}

.btn-icon {
  margin-right: 0.5rem;
}

/* 빈 상태 */
.empty-state {
  text-align: center;
  padding: 4rem 0;
  background-color: white;
  border-radius: 12px;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.05);
}

.empty-icon {
  font-size: 4rem;
  margin-bottom: 1.5rem;
  opacity: 0.5;
}

.empty-state h3 {
  font-size: 1.5rem;
  margin-bottom: 1rem;
  color: var(--text-dark);
}

.empty-state p {
  color: var(--text-medium);
  margin-bottom: 2rem;
}

/* 여행 계획 그리드 */
.trips-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 2rem;
}

.trip-card {
  padding: 1.5rem;
  transition:
    transform 0.3s ease,
    box-shadow 0.3s ease;
}

.trip-card:hover {
  transform: translateY(-10px);
  box-shadow: 0 15px 30px rgba(0, 0, 0, 0.1);
}

.trip-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
}

.trip-dates {
  display: flex;
  align-items: center;
  font-size: 0.9rem;
  color: var(--text-medium);
}

.date-icon {
  margin-right: 0.5rem;
}

.trip-status {
  padding: 0.25rem 0.75rem;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 500;
}

.trip-status.upcoming {
  background-color: var(--primary-bg);
  color: var(--primary);
}

.trip-status.ongoing {
  background-color: #e3f2fd;
  color: #1976d2;
}

.trip-status.completed {
  background-color: #e8f5e9;
  color: #388e3c;
}

.trip-title {
  font-size: 1.5rem;
  margin-bottom: 1rem;
  color: var(--text-dark);
}

.trip-destinations {
  display: flex;
  align-items: center;
  color: var(--text-medium);
  margin-bottom: 1.5rem;
}

.destination-icon {
  margin-right: 0.5rem;
}

.trip-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.trip-meta {
  display: flex;
  gap: 1rem;
  color: var(--text-medium);
  font-size: 0.9rem;
}

/* 게시글 목록 */
.posts-list {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.post-item {
  display: flex;
  padding: 1.5rem;
  transition:
    transform 0.3s ease,
    box-shadow 0.3s ease;
}

.post-item:hover {
  transform: translateY(-5px);
  box-shadow: 0 15px 30px rgba(0, 0, 0, 0.1);
}

.post-content {
  flex: 1;
}

.post-meta {
  display: flex;
  gap: 1rem;
  margin-bottom: 0.5rem;
  font-size: 0.9rem;
  color: var(--text-light);
}

.post-category {
  color: var(--primary);
  font-weight: 500;
}

.post-title {
  font-size: 1.3rem;
  margin-bottom: 1rem;
  color: var(--text-dark);
}

.post-excerpt {
  color: var(--text-medium);
  margin-bottom: 1rem;
  line-height: 1.6;
}

.post-stats {
  display: flex;
  gap: 1.5rem;
  color: var(--text-medium);
  font-size: 0.9rem;
}

.stat {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.stat-icon {
  font-size: 1.1rem;
}

.post-actions {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin-left: 1.5rem;
}

/* 리뷰 목록 */
.reviews-list {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.review-item {
  padding: 1.5rem;
  transition:
    transform 0.3s ease,
    box-shadow 0.3s ease;
}

.review-item:hover {
  transform: translateY(-5px);
  box-shadow: 0 15px 30px rgba(0, 0, 0, 0.1);
}

.review-place {
  display: flex;
  align-items: center;
  margin-bottom: 1.5rem;
}

.place-image {
  width: 80px;
  height: 80px;
  border-radius: 8px;
  object-fit: cover;
  margin-right: 1.5rem;
}

.place-name {
  font-size: 1.3rem;
  margin-bottom: 0.5rem;
  color: var(--text-dark);
}

.place-location {
  color: var(--text-medium);
  font-size: 0.9rem;
}

.review-rating {
  display: flex;
  align-items: center;
  margin-bottom: 1rem;
}

.star {
  color: #ddd;
  font-size: 1.2rem;
}

.star.filled {
  color: var(--accent);
}

.rating-text {
  margin-left: 0.5rem;
  font-weight: 500;
  color: var(--text-dark);
}

.review-date {
  margin-left: auto;
  font-size: 0.9rem;
  color: var(--text-dark);
}

.review-text {
  color: var(--text-medium);
  line-height: 1.8;
  margin-bottom: 1.5rem;
}

.review-images {
  display: flex;
  gap: 1rem;
  overflow-x: auto;
  padding-bottom: 1rem;
}

.review-image {
  width: 120px;
  height: 80px;
  border-radius: 8px;
  object-fit: cover;
  cursor: pointer;
  transition: transform 0.3s ease;
}

.review-image:hover {
  transform: scale(1.05);
}

.review-actions {
  display: flex;
  justify-content: flex-end;
  gap: 1rem;
  margin-top: 1rem;
}

/* 좋아요 그리드 */
.likes-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 2rem;
}

.place-card {
  overflow: hidden;
  transition:
    transform 0.3s ease,
    box-shadow 0.3s ease;
}

.place-card:hover {
  transform: translateY(-10px);
  box-shadow: 0 15px 30px rgba(0, 0, 0, 0.1);
}

.place-image {
  height: 180px;
  position: relative;
}

.place-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.like-btn {
  position: absolute;
  top: 1rem;
  right: 1rem;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background-color: white;
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease;
}

.like-btn:hover {
  transform: scale(1.1);
}

.heart-icon {
  font-size: 1.2rem;
}

.place-content {
  padding: 1.5rem;
}

.place-category {
  font-size: 0.9rem;
  color: var(--primary);
  margin-bottom: 0.5rem;
}

.place-name {
  font-size: 1.3rem;
  margin-bottom: 0.75rem;
  color: var(--text-dark);
}

.place-location {
  display: flex;
  align-items: center;
  color: var(--text-medium);
  font-size: 0.9rem;
  margin-bottom: 1rem;
}

.location-icon {
  margin-right: 0.5rem;
}

.place-rating {
  display: flex;
  align-items: center;
  margin-bottom: 1.5rem;
  font-size: 0.9rem;
}

.rating-value {
  margin-left: 0.5rem;
  font-weight: 500;
  color: var(--text-dark);
}

.rating-count {
  color: var(--text-light);
  margin-left: 0.25rem;
}

.btn-block {
  width: 100%;
  text-align: center;
}

/* 버튼 스타일 */
.btn {
  width: 180px;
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

.btn-dark {
  background-color: var(--text-dark);
  color: white;
}

.btn-dark:hover {
  background-color: black;
}

.btn-sm {
  padding: 0.5rem 1rem;
  font-size: 0.9rem;
}

/* 반응형 스타일 */
@media (max-width: 992px) {
  .profile-stats {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .page-title {
    font-size: 2rem;
  }

  .profile-header {
    flex-direction: column;
    text-align: center;
  }

  .profile-avatar {
    margin-right: 0;
    margin-bottom: 1.5rem;
  }

  .profile-info {
    margin-bottom: 1.5rem;
  }

  .profile-actions {
    flex-direction: row;
    justify-content: center;
    gap: 1rem;
  }

  .post-item {
    flex-direction: column;
  }

  .post-actions {
    flex-direction: row;
    margin-left: 0;
    margin-top: 1.5rem;
  }

  .trips-grid,
  .likes-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 576px) {
  .profile-stats {
    grid-template-columns: 1fr;
  }

  .tab-btn {
    padding: 1rem;
  }

  .review-place {
    flex-direction: column;
    text-align: center;
  }

  .place-image {
    margin-right: 0;
    margin-bottom: 1rem;
  }

  .review-rating {
    flex-wrap: wrap;
  }

  .review-date {
    margin-left: 0;
    width: 100%;
    margin-top: 0.5rem;
  }

  .profile-actions {
    flex-direction: column;
  }
}

.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.modal-box {
  background: #fff;
  border-radius: 12px;
  padding: 2rem;
  width: 100%;
  max-width: 500px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
}

.modal-title {
  font-size: 1.25rem;
  font-weight: bold;
  margin-bottom: 1rem;
  color: #333;
}

.modal-textarea {
  width: 100%;
  padding: 1rem;
  border: 1px solid #ddd;
  border-radius: 8px;
  font-size: 1rem;
  resize: vertical;
  margin-bottom: 1.5rem;
}

.modal-actions {
  display: flex;
  justify-content: flex-end;
  gap: 1rem;
}
</style>
