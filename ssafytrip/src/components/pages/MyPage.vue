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
              <img v-if="user.profileImage" :src="user.profileImage" :alt="user.nickname" />
              <div v-else class="avatar-placeholder">{{ getInitials(user.nickname) }}</div>
            </div>
            <div class="profile-info">
              <h2 class="profile-name">{{ user.nickname }}</h2>
              <p class="profile-email">{{ user.email }}</p>
              <p class="profile-joined">가입일: {{ formatDate(user.joinDate) }}</p>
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
              <div class="stat-value">{{ user.tripCount }}</div>
              <div class="stat-label">여행 계획</div>
            </div>
            <div class="stat-item">
              <div class="stat-value">{{ user.postCount }}</div>
              <div class="stat-label">작성 게시글</div>
            </div>
            <div class="stat-item">
              <div class="stat-value">{{ user.reviewCount }}</div>
              <div class="stat-label">작성 리뷰</div>
            </div>
            <div class="stat-item">
              <div class="stat-value">{{ user.likeCount }}</div>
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
          <router-link to="/plan" class="btn btn-primary">
            <span class="btn-icon">➕</span>
            새 여행 계획
          </router-link>
        </div>

        <div v-if="trips.length === 0" class="empty-state">
          <div class="empty-icon">🗺️</div>
          <h3>아직 여행 계획이 없습니다</h3>
          <p>새로운 여행 계획을 만들어보세요!</p>
          <router-link to="/plan" class="btn btn-primary">여행 계획 만들기</router-link>
        </div>

        <div v-else class="trips-grid">
          <div v-for="trip in trips" :key="trip.id" class="trip-card card">
            <div class="trip-header">
              <div class="trip-dates">
                <span class="date-icon">📅</span>
                {{ formatDateRange(trip.startDate, trip.endDate) }}
              </div>
              <div class="trip-status" :class="trip.status">
                {{ getTripStatusText(trip.status) }}
              </div>
            </div>
            <h3 class="trip-title">{{ trip.title }}</h3>
            <div class="trip-destinations">
              <span class="destination-icon">📍</span>
              {{ trip.destinations.join(' → ') }}
            </div>
            <div class="trip-footer">
              <router-link :to="`/plan/${trip.id}`" class="btn btn-outline btn-sm">
                상세 보기
              </router-link>
              <div class="trip-meta">
                <span class="trip-days">{{ trip.days }}일</span>
                <span class="trip-places">{{ trip.placeCount }}곳</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 게시글 탭 -->
      <div v-if="activeTab === 'posts'" class="tab-content">
        <div class="section-header">
          <h2 class="section-title">내가 작성한 게시글</h2>
          <router-link to="/board/write" class="btn btn-primary">
            <span class="btn-icon">✏️</span>
            새 게시글 작성
          </router-link>
        </div>

        <div v-if="posts.length === 0" class="empty-state">
          <div class="empty-icon">📝</div>
          <h3>아직 작성한 게시글이 없습니다</h3>
          <p>여행 경험을 공유해보세요!</p>
          <router-link to="/board/write" class="btn btn-primary">게시글 작성하기</router-link>
        </div>

        <div v-else class="posts-list">
          <div v-for="post in posts" :key="post.id" class="post-item card">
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
            <div class="review-place">
              <img :src="review.placeImage" :alt="review.placeName" class="place-image" />
              <div class="place-info">
                <h3 class="place-name">{{ review.placeName }}</h3>
                <p class="place-location">{{ review.placeLocation }}</p>
              </div>
            </div>
            <div class="review-content">
              <div class="review-rating">
                <span v-for="i in 5" :key="i" class="star" :class="{ filled: i <= review.rating }">
                  ★
                </span>
                <span class="rating-text">{{ review.rating }}.0</span>
                <span class="review-date">{{ formatDate(review.createdAt) }}</span>
              </div>
              <p class="review-text">{{ review.content }}</p>
              <div v-if="review.images.length > 0" class="review-images">
                <img
                  v-for="(image, index) in review.images"
                  :key="index"
                  :src="image"
                  alt="리뷰 이미지"
                  class="review-image"
                  @click="openImageViewer(review.images, index)"
                />
              </div>
            </div>
            <div class="review-actions">
              <button @click="editReview(review.id)" class="btn btn-outline btn-sm">수정</button>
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
</template>

<script setup>
import { ref, onMounted } from 'vue'

// 사용자 정보
const user = ref({
  nickname: '여행자',
  email: 'traveler@example.com',
  profileImage: null,
  joinDate: '2023-01-15',
  tripCount: 5,
  postCount: 8,
  reviewCount: 12,
  likeCount: 24,
})

// 탭 메뉴
const tabs = [
  { id: 'trips', name: '여행 계획' },
  { id: 'posts', name: '게시글' },
  { id: 'reviews', name: '리뷰' },
  { id: 'likes', name: '좋아요' },
]
const activeTab = ref('trips')

// 여행 계획 데이터
const trips = ref([
  {
    id: 1,
    title: '제주도 힐링 여행',
    startDate: '2023-05-15',
    endDate: '2023-05-18',
    destinations: ['제주시', '서귀포시'],
    status: 'completed',
    days: 4,
    placeCount: 12,
  },
  {
    id: 2,
    title: '부산 맛집 투어',
    startDate: '2023-07-22',
    endDate: '2023-07-24',
    destinations: ['해운대', '광안리', '남포동'],
    status: 'completed',
    days: 3,
    placeCount: 8,
  },
  {
    id: 3,
    title: '서울 근교 당일치기',
    startDate: '2023-09-10',
    endDate: '2023-09-10',
    destinations: ['가평', '청평'],
    status: 'completed',
    days: 1,
    placeCount: 4,
  },
  {
    id: 4,
    title: '강원도 스키 여행',
    startDate: '2024-01-20',
    endDate: '2024-01-22',
    destinations: ['평창', '강릉'],
    status: 'upcoming',
    days: 3,
    placeCount: 5,
  },
])

// 게시글 데이터
const posts = ref([
  {
    id: 1,
    title: '제주도 3박 4일 여행 후기 - 렌트카 없이 대중교통으로 다녀온 여행',
    content:
      '안녕하세요! 지난 5월에 다녀온 제주도 여행 후기를 공유합니다. 이번 여행은 렌트카 없이 대중교통만으로 다녀왔는데요, 생각보다 불편함 없이 잘 다녀왔습니다. 제주도 버스는 생각보다 노선도 많고 배차 간격도 괜찮았어요. 특히 제주시 내에서는 버스가 정말 편리했습니다. 첫째 날에는 제주공항에 도착해서 바로 시내로 이동했습니다. 공항 리무진 버스를 타고 시내 중심가로 이동한 후, 숙소에 체크인했어요. 숙소는 제주시 중심가에 위치한 게스트하우스로 예약했는데, 위치가 정말 좋았습니다.',
    createdAt: '2023-05-20',
    category: '여행 후기',
    viewCount: 245,
    commentCount: 18,
    likeCount: 42,
  },
  {
    id: 2,
    title: '부산 맛집 추천 - 현지인이 알려준 숨은 맛집 8곳',
    content:
      "부산에 살고 있는 친구가 알려준 현지인만 아는 숨은 맛집들을 소개합니다! 관광객들이 많이 가는 유명 맛집도 좋지만, 현지인들이 자주 찾는 맛집은 또 다른 매력이 있더라고요. 첫 번째로 소개할 곳은 남포동에 위치한 '할매국밥'입니다. 이름 그대로 할머니가 운영하시는 국밥집인데, 정말 깊은 맛이 일품이에요. 아침 일찍부터 문을 열어서 현지 상인들이 아침식사로 많이 찾는 곳이기도 합니다. 두 번째는 광안리 근처의 '바다회사랑'이라는 회 전문점입니다.",
    createdAt: '2023-07-28',
    category: '맛집 정보',
    viewCount: 312,
    commentCount: 24,
    likeCount: 56,
  },
  {
    id: 3,
    title: '가을 단풍 명소 추천 - 서울 근교 당일치기 코스',
    content:
      '안녕하세요! 가을이 깊어가는 요즘, 서울 근교에서 당일치기로 다녀올 수 있는 단풍 명소를 소개합니다. 첫 번째로 추천드리는 곳은 가평의 아침고요수목원입니다. 서울에서 차로 약 1시간 거리에 위치해 있어 접근성이 좋고, 다양한 테마 정원과 함께 가을 단풍을 즐길 수 있어요. 특히 한국 정원의 아름다움을 잘 느낄 수 있는 곳이라 외국인 친구들에게 소개하기도 좋습니다. 두 번째는 청평의 청평호수길입니다. 호수를 따라 조성된 산책로를 걸으며 물에 비친 단풍을 감상할 수 있어요.',
    createdAt: '2023-10-15',
    category: '여행 정보',
    viewCount: 189,
    commentCount: 12,
    likeCount: 37,
  },
])

// 리뷰 데이터
const reviews = ref([
  {
    id: 1,
    placeName: '성산일출봉',
    placeLocation: '제주 서귀포시 성산읍',
    placeImage:
      'https://images.unsplash.com/photo-1609138271261-a2c7e8636ff7?q=80&w=1974&auto=format&fit=crop',
    rating: 5,
    content:
      '정말 아름다운 곳이었습니다. 일출을 보기 위해 새벽에 방문했는데, 그 광경은 정말 잊을 수 없을 것 같아요. 등산로도 잘 정비되어 있어서 오르기 편했습니다. 정상에서 바라보는 전망이 일품이에요!',
    createdAt: '2023-05-16',
    images: [
      'https://images.unsplash.com/photo-1609138271261-a2c7e8636ff7?q=80&w=1974&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1548115184-bc6544d06a58?q=80&w=2070&auto=format&fit=crop',
    ],
  },
  {
    id: 2,
    placeName: '해운대 해수욕장',
    placeLocation: '부산 해운대구',
    placeImage:
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=2073&auto=format&fit=crop',
    rating: 4,
    content:
      '부산 여행의 필수 코스! 해변이 넓고 깨끗해서 좋았어요. 주변에 맛집과 카페도 많아서 편리했습니다. 다만 성수기에는 사람이 너무 많아서 조금 붐비는 느낌이었어요.',
    createdAt: '2023-07-23',
    images: [
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=2073&auto=format&fit=crop',
    ],
  },
  {
    id: 3,
    placeName: '아침고요수목원',
    placeLocation: '경기 가평군',
    placeImage:
      'https://images.unsplash.com/photo-1578500351865-d6c3706f46bc?q=80&w=2072&auto=format&fit=crop',
    rating: 5,
    content:
      '가을에 방문했는데, 단풍이 정말 아름다웠습니다. 여러 테마로 구성된 정원들이 잘 관리되어 있어서 산책하기 좋았어요. 특히 한국 정원의 아름다움을 잘 느낄 수 있는 곳이라 추천합니다!',
    createdAt: '2023-10-10',
    images: [
      'https://images.unsplash.com/photo-1578500351865-d6c3706f46bc?q=80&w=2072&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1617440168937-c6497888fea9?q=80&w=1974&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1540448051910-09cfadd5df61?q=80&w=2070&auto=format&fit=crop',
    ],
  },
])

// 좋아요 데이터
const likes = ref([
  {
    id: 1,
    name: '경복궁',
    location: '서울 종로구',
    category: '역사/문화',
    image:
      'https://images.unsplash.com/photo-1540448051910-09cfadd5df61?q=80&w=2070&auto=format&fit=crop',
    rating: 4.7,
    reviewCount: 1245,
  },
  {
    id: 2,
    name: '해운대 해수욕장',
    location: '부산 해운대구',
    category: '자연/경관',
    image:
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=2073&auto=format&fit=crop',
    rating: 4.5,
    reviewCount: 2130,
  },
  {
    id: 3,
    name: '성산일출봉',
    location: '제주 서귀포시',
    category: '자연/경관',
    image:
      'https://images.unsplash.com/photo-1609138271261-a2c7e8636ff7?q=80&w=1974&auto=format&fit=crop',
    rating: 4.9,
    reviewCount: 3450,
  },
  {
    id: 4,
    name: '남산서울타워',
    location: '서울 용산구',
    category: '랜드마크',
    image:
      'https://images.unsplash.com/photo-1617440168937-c6497888fea9?q=80&w=1974&auto=format&fit=crop',
    rating: 4.6,
    reviewCount: 1876,
  },
])

// 컴포넌트 마운트 시 실행
onMounted(() => {
  // 실제 구현에서는 API 호출로 데이터 로드
  loadUserData()
})

// 사용자 데이터 로드
const loadUserData = () => {
  // 실제 구현에서는 API 호출
  console.log('사용자 데이터 로드')
}

// 유틸리티 함수
const getInitials = (name) => {
  return name ? name.charAt(0).toUpperCase() : '?'
}

const formatDate = (dateString) => {
  const date = new Date(dateString)
  return `${date.getFullYear()}.${String(date.getMonth() + 1).padStart(2, '0')}.${String(date.getDate()).padStart(2, '0')}`
}

const formatDateRange = (startDate, endDate) => {
  return `${formatDate(startDate)} - ${formatDate(endDate)}`
}

const getTripStatusText = (status) => {
  switch (status) {
    case 'upcoming':
      return '예정된 여행'
    case 'ongoing':
      return '진행 중'
    case 'completed':
      return '완료됨'
    default:
      return '상태 미정'
  }
}

const deletePost = (postId) => {
  if (confirm('정말 이 게시글을 삭제하시겠습니까?')) {
    // 실제 구현에서는 API 호출
    console.log(`게시글 ${postId} 삭제`)
    posts.value = posts.value.filter((post) => post.id !== postId)
  }
}

const editReview = (reviewId) => {
  // 실제 구현에서는 리뷰 수정 페이지로 이동
  console.log(`리뷰 ${reviewId} 수정`)
}

const deleteReview = (reviewId) => {
  if (confirm('정말 이 리뷰를 삭제하시겠습니까?')) {
    // 실제 구현에서는 API 호출
    console.log(`리뷰 ${reviewId} 삭제`)
    reviews.value = reviews.value.filter((review) => review.id !== reviewId)
  }
}

const toggleLike = (placeId) => {
  // 실제 구현에서는 API 호출
  console.log(`장소 ${placeId} 좋아요 취소`)
  likes.value = likes.value.filter((place) => place.id !== placeId)
}

const openImageViewer = (images, index) => {
  // 실제 구현에서는 이미지 뷰어 모달 표시
  console.log('이미지 뷰어 열기', images, index)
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
  color: var(--text-light);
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
  color: var(--text-light);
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
</style>
