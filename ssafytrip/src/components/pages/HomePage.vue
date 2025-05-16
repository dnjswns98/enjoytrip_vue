<template>
  <div class="home-page">
    <!-- 히어로 섹션 -->
    <section class="hero">
      <div class="hero-overlay"></div>
      <div class="container hero-container">
        <div class="hero-content">
          <h1 class="hero-title">당신만의 특별한 여행을 계획하세요</h1>
          <p class="hero-subtitle">MyTrip과 함께 잊지 못할 여행 경험을 만들어보세요</p>
          <div class="hero-buttons">
            <button class="btn btn-primary">명소 탐색하기</button>
            <button class="btn btn-outline btn-light">여행 계획 세우기</button>
          </div>
        </div>
      </div>
    </section>

    <!-- 서비스 소개 섹션 -->
    <section class="services">
      <div class="container">
        <h2 class="section-title text-center">MyTrip과 함께하는 여행</h2>
        <p class="section-description text-center">여행의 모든 과정을 쉽고 편리하게 관리하세요</p>

        <div class="services-grid">
          <div class="service-card">
            <div class="service-icon">
              <img src="https://cdn-icons-png.flaticon.com/512/854/854878.png" alt="명소 탐색" />
            </div>
            <h3>명소 탐색</h3>
            <p>전국의 다양한 관광 명소를 검색하고 정보를 확인하세요.</p>
          </div>

          <div class="service-card">
            <div class="service-icon">
              <img src="https://cdn-icons-png.flaticon.com/512/5726/5726532.png" alt="여행 계획" />
            </div>
            <h3>여행 계획</h3>
            <p>나만의 맞춤형 여행 일정을 쉽게 만들고 관리하세요.</p>
          </div>

          <div class="service-card">
            <div class="service-icon">
              <img src="https://cdn-icons-png.flaticon.com/512/3075/3075977.png" alt="여행 후기" />
            </div>
            <h3>여행 후기</h3>
            <p>여행 경험을 공유하고 다른 여행자들의 이야기를 들어보세요.</p>
          </div>

          <div class="service-card">
            <div class="service-icon">
              <img src="https://cdn-icons-png.flaticon.com/512/2991/2991231.png" alt="커뮤니티" />
            </div>
            <h3>커뮤니티</h3>
            <p>여행자들과 소통하며 유용한 정보와 팁을 교환하세요.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- 인기 명소 섹션 -->
    <section class="popular-attractions">
      <div class="container">
        <h2 class="section-title text-center">인기 여행 명소</h2>
        <p class="section-description text-center">
          다른 여행자들이 많이 찾는 인기 명소를 확인해보세요
        </p>

        <div class="attractions-grid">
          <div
            v-for="attraction in popularAttractions"
            :key="attraction.id"
            class="attraction-card card"
          >
            <div class="attraction-image">
              <img :src="attraction.image" :alt="attraction.title" />
              <div class="attraction-badge">인기</div>
            </div>
            <div class="attraction-content">
              <div class="attraction-location">{{ attraction.location }}</div>
              <h3>{{ attraction.title }}</h3>
              <p class="attraction-description">{{ attraction.description }}</p>
              <div class="attraction-footer">
                <button class="btn btn-primary btn-sm">자세히 보기</button>
                <div class="attraction-rating">
                  <span class="star">★</span>
                  <span>4.8</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="view-all-container">
          <button class="btn btn-outline">더 많은 명소 보기</button>
        </div>
      </div>
    </section>

    <!-- 여행 계획 섹션 -->
    <section class="plan-section">
      <div class="container">
        <div class="plan-content">
          <h2 class="section-title">나만의 여행 계획 만들기</h2>
          <p class="section-description">
            MyTrip의 여행 계획 도구를 사용하여 완벽한 여행 일정을 만들어보세요. 원하는 명소를
            선택하고, 경로를 최적화하고, 일정을 관리할 수 있습니다.
          </p>
          <ul class="plan-features">
            <li>
              <span class="feature-icon">✓</span>
              <span>간편한 드래그 앤 드롭 인터페이스</span>
            </li>
            <li>
              <span class="feature-icon">✓</span>
              <span>최적의 경로 자동 계산</span>
            </li>
            <li>
              <span class="feature-icon">✓</span>
              <span>일정별 예산 관리</span>
            </li>
            <li>
              <span class="feature-icon">✓</span>
              <span>친구와 일정 공유</span>
            </li>
          </ul>
          <button class="btn btn-primary">계획 만들기</button>
        </div>
        <div class="plan-image">
          <img
            src="https://images.unsplash.com/photo-1499591934245-40b55745b905?q=80&w=2072&auto=format&fit=crop"
            alt="여행 계획"
          />
        </div>
      </div>
    </section>

    <!-- 여행 후기 섹션 -->
    <section class="reviews-section">
      <div class="container">
        <h2 class="section-title text-center">여행자들의 생생한 후기</h2>
        <p class="section-description text-center">
          MyTrip 사용자들이 공유한 실제 여행 경험을 확인해보세요
        </p>

        <div class="reviews-grid">
          <div v-for="review in latestReviews" :key="review.id" class="review-card card">
            <div class="review-header">
              <div class="review-user">
                <img :src="review.userImage" :alt="review.userName" class="user-avatar" />
                <div>
                  <h4>{{ review.userName }}</h4>
                  <p class="review-date">{{ review.date }}</p>
                </div>
              </div>
              <div class="review-rating">
                <span class="star">★</span>
                <span class="star">★</span>
                <span class="star">★</span>
                <span class="star">★</span>
                <span class="star">★</span>
              </div>
            </div>
            <h3 class="review-title">{{ review.title }}</h3>
            <p class="review-content">{{ review.content }}</p>
            <div class="review-images">
              <img
                src="https://images.unsplash.com/photo-1540448051910-09cfadd5df61?q=80&w=2070&auto=format&fit=crop"
                alt="여행 사진"
              />
              <img
                src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=2073&auto=format&fit=crop"
                alt="여행 사진"
              />
            </div>
            <button class="btn btn-outline btn-sm">전체 후기 읽기</button>
          </div>
        </div>

        <div class="view-all-container">
          <button class="btn btn-outline">모든 후기 보기</button>
        </div>
      </div>
    </section>

    <!-- CTA 섹션 -->
    <section class="cta-section">
      <div class="container">
        <div class="cta-content">
          <h2>지금 바로 MyTrip과 함께 여행을 시작하세요</h2>
          <p>무료로 가입하고 다양한 여행 서비스를 이용해보세요</p>
          <button class="btn btn-primary btn-lg">회원가입</button>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref } from 'vue'

// 홈페이지 데이터
const popularAttractions = ref([
  {
    id: 1,
    title: '제주 성산일출봉',
    location: '제주특별자치도 서귀포시',
    description: '유네스코 세계자연유산으로 등재된 제주의 대표 명소입니다.',
    image:
      'https://images.unsplash.com/photo-1609138271261-a2c7e8636ff7?q=80&w=1974&auto=format&fit=crop',
  },
  {
    id: 2,
    title: '경복궁',
    location: '서울특별시 종로구',
    description: '조선시대 대표적인 궁궐로, 아름다운 전통 건축물을 감상할 수 있습니다.',
    image:
      'https://images.unsplash.com/photo-1548115184-bc6544d06a58?q=80&w=2070&auto=format&fit=crop',
  },
  {
    id: 3,
    title: '해운대 해수욕장',
    location: '부산광역시 해운대구',
    description:
      '한국에서 가장 유명한 해변 중 하나로, 아름다운 해안선과 다양한 즐길거리가 있습니다.',
    image:
      'https://images.unsplash.com/photo-1578500351865-d6c3706f46bc?q=80&w=2072&auto=format&fit=crop',
  },
  {
    id: 4,
    title: '남산 서울타워',
    location: '서울특별시 용산구',
    description: '서울의 상징적인 랜드마크로, 도시의 멋진 전망을 감상할 수 있습니다.',
    image:
      'https://images.unsplash.com/photo-1617440168937-c6497888fea9?q=80&w=1974&auto=format&fit=crop',
  },
])

const latestReviews = ref([
  {
    id: 1,
    title: '제주도 3박 4일 여행 후기',
    content:
      '제주도의 아름다운 자연과 맛있는 음식들을 즐기며 잊지 못할 추억을 만들었습니다. 특히 성산일출봉에서 본 일출은 정말 환상적이었어요!',
    userName: '여행좋아',
    userImage: 'https://randomuser.me/api/portraits/women/44.jpg',
    date: '2025-05-10',
  },
  {
    id: 2,
    title: '부산 여행 추천 코스',
    content:
      '해운대와 광안리를 중심으로 부산의 명소들을 둘러보았습니다. 특히 야경이 정말 아름다웠고, 해산물 먹거리도 풍부해서 만족스러웠어요.',
    userName: '바다사랑',
    userImage: 'https://randomuser.me/api/portraits/men/32.jpg',
    date: '2025-05-05',
  },
  {
    id: 3,
    title: '서울 당일치기 여행',
    content:
      '경복궁과 북촌한옥마을을 중심으로 서울의 전통과 현대가 공존하는 모습을 느낄 수 있었습니다. 하루만으로는 부족할 정도로 볼거리가 많았어요.',
    userName: '도시탐험가',
    userImage: 'https://randomuser.me/api/portraits/women/68.jpg',
    date: '2025-04-28',
  },
])
</script>

<style scoped>
/* 히어로 섹션 */
.hero {
  position: relative;
  height: 80vh;
  min-height: 600px;
  background-image: url('https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=2070&auto=format&fit=crop');
  background-size: cover;
  background-position: center;
  color: white;
  display: flex;
  align-items: center;
}

.hero-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(to right, rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.3));
}

.hero-container {
  position: relative;
  z-index: 1;
}

.hero-content {
  max-width: 600px;
}

.hero-title {
  font-size: 3.5rem;
  margin-bottom: 1.5rem;
  color: white;
  line-height: 1.2;
}

.hero-subtitle {
  font-size: 1.5rem;
  margin-bottom: 2.5rem;
  color: rgba(255, 255, 255, 0.9);
}

.hero-buttons {
  display: flex;
  gap: 1rem;
}

.btn-light {
  border-color: white;
  color: white;
}

.btn-light:hover {
  background-color: white;
  color: var(--primary);
}

.btn-lg {
  padding: 0.8rem 2rem;
  font-size: 1.1rem;
}

.btn-sm {
  padding: 0.4rem 0.8rem;
  font-size: 0.9rem;
}

/* 서비스 소개 섹션 */
.services {
  padding: 5rem 0;
  background-color: white;
}

.text-center {
  text-align: center;
}

.services-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 2rem;
  margin-top: 3rem;
}

.service-card {
  text-align: center;
  padding: 2rem;
  border-radius: 12px;
  background-color: white;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.05);
  transition: transform 0.3s ease;
}

.service-card:hover {
  transform: translateY(-10px);
}

.service-icon {
  width: 80px;
  height: 80px;
  margin: 0 auto 1.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: var(--primary-bg);
  border-radius: 50%;
}

.service-icon img {
  width: 40px;
  height: 40px;
}

.service-card h3 {
  margin-bottom: 1rem;
  color: var(--text-dark);
}

.service-card p {
  color: var(--text-medium);
}

/* 인기 명소 섹션 */
.popular-attractions {
  padding: 5rem 0;
  background-color: var(--background);
}

.attractions-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 2rem;
  margin-top: 3rem;
}

.attraction-card {
  height: 100%;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.attraction-image {
  position: relative;
  height: 200px;
  overflow: hidden;
}

.attraction-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;
}

.attraction-card:hover .attraction-image img {
  transform: scale(1.1);
}

.attraction-badge {
  position: absolute;
  top: 1rem;
  right: 1rem;
  background-color: var(--primary);
  color: white;
  padding: 0.25rem 0.75rem;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 500;
}

.attraction-content {
  padding: 1.5rem;
  flex: 1;
  display: flex;
  flex-direction: column;
}

.attraction-location {
  color: var(--primary);
  margin-bottom: 0.5rem;
  font-size: 0.9rem;
  font-weight: 500;
}

.attraction-description {
  margin-bottom: 1.5rem;
  color: var(--text-medium);
  flex: 1;
}

.attraction-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.attraction-rating {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: var(--text-medium);
}

.star {
  color: var(--accent);
}

.view-all-container {
  text-align: center;
  margin-top: 3rem;
}

/* 여행 계획 섹션 */
.plan-section {
  padding: 5rem 0;
  background-color: white;
}

.plan-section .container {
  display: flex;
  align-items: center;
  gap: 4rem;
}

.plan-content {
  flex: 1;
}

.plan-features {
  list-style: none;
  margin: 2rem 0;
}

.plan-features li {
  display: flex;
  align-items: center;
  margin-bottom: 1rem;
}

.feature-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  background-color: var(--primary-bg);
  color: var(--primary);
  border-radius: 50%;
  margin-right: 1rem;
  font-weight: bold;
}

.plan-image {
  flex: 1;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 20px 40px var(--shadow);
}

.plan-image img {
  width: 100%;
  height: auto;
  display: block;
  transition: transform 0.5s ease;
}

.plan-image:hover img {
  transform: scale(1.05);
}

/* 여행 후기 섹션 */
.reviews-section {
  padding: 5rem 0;
  background-color: var(--background);
}

.reviews-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 2rem;
  margin-top: 3rem;
}

.review-card {
  padding: 2rem;
  height: 100%;
  display: flex;
  flex-direction: column;
}

.review-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 1.5rem;
}

.review-user {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.user-avatar {
  width: 50px;
  height: 50px;
  border-radius: 50%;
  object-fit: cover;
  border: 3px solid white;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
}

.review-date {
  font-size: 0.85rem;
  color: var(--text-medium);
}

.review-title {
  margin-bottom: 1rem;
  font-size: 1.3rem;
}

.review-content {
  margin-bottom: 1.5rem;
  color: var(--text-medium);
  flex: 1;
}

.review-images {
  display: flex;
  gap: 0.5rem;
  margin-bottom: 1.5rem;
  overflow-x: auto;
}

.review-images img {
  width: 100px;
  height: 70px;
  object-fit: cover;
  border-radius: 8px;
  transition: transform 0.3s ease;
}

.review-images img:hover {
  transform: scale(1.1);
}

/* CTA 섹션 */
.cta-section {
  padding: 5rem 0;
  background: linear-gradient(135deg, var(--primary), var(--primary-dark));
  color: white;
  text-align: center;
}

.cta-content h2 {
  font-size: 2.5rem;
  margin-bottom: 1rem;
  color: white;
}

.cta-content p {
  font-size: 1.2rem;
  margin-bottom: 2rem;
  color: rgba(255, 255, 255, 0.9);
}

.cta-content .btn {
  background-color: white;
  color: var(--primary);
  border: none;
}

.cta-content .btn:hover {
  background-color: rgba(255, 255, 255, 0.9);
  transform: translateY(-3px);
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1);
}

/* 반응형 스타일 */
@media (max-width: 992px) {
  .hero-title {
    font-size: 2.8rem;
  }

  .hero-subtitle {
    font-size: 1.3rem;
  }

  .services-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .plan-section .container {
    flex-direction: column;
  }

  .plan-content {
    text-align: center;
    margin-bottom: 2rem;
  }

  .plan-features li {
    justify-content: center;
  }
}

@media (max-width: 768px) {
  .hero {
    height: 70vh;
  }

  .hero-title {
    font-size: 2.2rem;
  }

  .hero-subtitle {
    font-size: 1.1rem;
  }

  .services-grid {
    grid-template-columns: 1fr;
  }

  .reviews-grid {
    grid-template-columns: 1fr;
  }

  .cta-content h2 {
    font-size: 2rem;
  }
}
</style>
