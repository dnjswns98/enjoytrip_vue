<template>
  <div class="home-page">
    <!-- 히어로 섹션 -->
    <section class="hero">
      <div class="container">
        <h1 class="main-title">MyTrip과 함께하는 여행</h1>
        <p class="hero-description text-center">여행의 모든 관정을 쉽고 편리하게 관리하세요</p>

        <div class="search-container">
          <div class="search-box">
            <input
              type="text"
              v-model="searchKeyword"
              placeholder="어디로 여행을 떠나시나요?"
              class="search-input"
            />
            <button class="search-button" @click="goToSearch">
              <span class="search-icon">🔍</span>
              검색
            </button>
          </div>
        </div>
      </div>
    </section>

    <!-- 서비스 특징 섹션 -->
    <section class="features">
      <div class="container">
        <div class="features-grid">
          <div class="feature-card">
            <router-link to="/ai">
              <div class="feature-icon">
                <img
                  src="https://images.unsplash.com/photo-1609138271261-a2c7e8636ff7?q=80&w=1974&auto=format&fit=crop"
                  alt="AI 추천"
                />
              </div>
              <h3 class="feature-title">AI 추천</h3>
              <p class="feature-description">
                AI에게 지역, 목적, 유형을 얘기하고 여행지를 추천 받아요.
              </p>
            </router-link>
          </div>

          <div class="feature-card">
            <router-link to="/attractions">
              <div class="feature-icon">
                <img
                  src="https://images.unsplash.com/photo-1609138271261-a2c7e8636ff7?q=80&w=1974&auto=format&fit=crop"
                  alt="명소 탐색"
                />
              </div>
              <h3 class="feature-title">명소 탐색</h3>
              <p class="feature-description">
                전국의 다양한 관광 명소를 검색하고 정보를 확인하세요.
              </p>
            </router-link>
          </div>

          <div class="feature-card">
            <router-link to="/plan-create">
              <div class="feature-icon">
                <img
                  src="https://images.unsplash.com/photo-1548115184-bc6544d06a58?q=80&w=2070&auto=format&fit=crop"
                  alt="여행 계획"
                />
              </div>
              <h3 class="feature-title">여행 계획</h3>
              <p class="feature-description">나만의 맞춤형 여행 일정을 쉽게 만들고 관리하세요.</p>
            </router-link>
          </div>

          <div class="feature-card">
            <router-link to="/board">
              <div class="feature-icon">
                <img
                  src="https://images.unsplash.com/photo-1578500351865-d6c3706f46bc?q=80&w=2072&auto=format&fit=crop"
                  alt="여행 후기"
                />
              </div>
              <h3 class="feature-title">여행 후기</h3>
              <p class="feature-description">
                여행 경험을 공유하고 다른 여행자들의 이야기를 들어보세요.
              </p>
            </router-link>
          </div>

          <div class="feature-card">
            <div class="feature-icon">
              <img
                src="https://images.unsplash.com/photo-1617440168937-c6497888fea9?q=80&w=1974&auto=format&fit=crop"
                alt="커뮤니티"
              />
            </div>
            <h3 class="feature-title">커뮤니티</h3>
            <p class="feature-description">여행자들과 소통하며 유용한 정보와 팁을 교환하세요.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- 인기 여행 명소 섹션 -->
    <section class="popular-destinations">
      <div class="container">
        <h2 class="section-title">인기 여행 명소</h2>
        <p class="section-description text-center">
          다른 여행자들이 많이 찾는 인기 명소를 확인해보세요
        </p>

        <div class="destinations-grid">
          <div class="destination-card">
            <div class="destination-image">
              <img
                src="https://images.unsplash.com/photo-1540448051910-09cfadd5df61?q=80&w=2070&auto=format&fit=crop"
                alt="서울"
              />
              <div class="destination-badge">서울</div>
            </div>
            <div class="destination-content">
              <h3>경복궁</h3>
              <p class="destination-description">
                조선시대 대표적인 궁궐로, 아름다운 건축물과 정원을 감상할 수 있습니다.
              </p>
              <div class="destination-meta">
                <span class="rating">
                  <span class="star">★</span>
                  4.8
                </span>
                <span class="reviews">리뷰 1,245개</span>
              </div>
            </div>
          </div>

          <div class="destination-card">
            <div class="destination-image">
              <img
                src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=2073&auto=format&fit=crop"
                alt="부산"
              />
              <div class="destination-badge">부산</div>
            </div>
            <div class="destination-content">
              <h3>해운대 해수욕장</h3>
              <p class="destination-description">
                한국에서 가장 유명한 해변 중 하나로, 아름다운 해안선과 다양한 즐길거리가 있습니다.
              </p>
              <div class="destination-meta">
                <span class="rating">
                  <span class="star">★</span>
                  4.7
                </span>
                <span class="reviews">리뷰 2,130개</span>
              </div>
            </div>
          </div>

          <div class="destination-card">
            <div class="destination-image">
              <img
                src="https://images.unsplash.com/photo-1609138271261-a2c7e8636ff7?q=80&w=1974&auto=format&fit=crop"
                alt="제주"
              />
              <div class="destination-badge">제주</div>
            </div>
            <div class="destination-content">
              <h3>성산일출봉</h3>
              <p class="destination-description">
                유네스코 세계자연유산으로 등재된 화산 분화구로, 장엄한 일출 명소입니다.
              </p>
              <div class="destination-meta">
                <span class="rating">
                  <span class="star">★</span>
                  4.9
                </span>
                <span class="reviews">리뷰 3,450개</span>
              </div>
            </div>
          </div>
        </div>

        <div class="view-more-container">
          <router-link to="/attractions" class="btn btn-primary">더 많은 명소 보기</router-link>
        </div>
      </div>
    </section>

    <!-- 여행 계획 섹션 -->
    <section class="trip-planning">
      <div class="container">
        <div class="planning-content">
          <h2 class="section-title">나만의 여행 계획 만들기</h2>
          <p class="planning-description">
            MyTrip과 함께 쉽고 편리하게 여행 일정을 계획하세요. 지도 기반 일정 관리, 예산 계산,
            체크리스트 등 다양한 기능을 제공합니다.
          </p>
          <div class="planning-buttons">
            <router-link to="/plan-create" class="btn btn-primary">여행 계획 시작하기</router-link>
            <router-link to="/guide" class="btn btn-outline">이용 가이드 보기</router-link>
          </div>
        </div>
        <div class="planning-image">
          <img
            src="https://images.unsplash.com/photo-1617440168937-c6497888fea9?q=80&w=1974&auto=format&fit=crop"
            alt="여행 계획"
          />
        </div>
      </div>
    </section>

    <!-- 여행 후기 섹션 -->
    <section class="travel-reviews">
      <div class="container">
        <h2 class="section-title">여행자들의 생생한 이야기</h2>
        <p class="section-description text-center">
          다른 여행자들의 경험과 팁을 확인하고 나만의 여행 계획에 참고하세요
        </p>

        <div class="reviews-slider">
          <div class="review-card">
            <div class="review-header">
              <div class="reviewer-profile">
                <div class="reviewer-avatar">👤</div>
                <div class="reviewer-info">
                  <h4>김여행</h4>
                  <p>서울 3박 4일 여행</p>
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
            <p class="review-content">
              "MyTrip 덕분에 완벽한 여행 계획을 세울 수 있었어요. 지도 기반으로 동선을 최적화해서
              시간을 효율적으로 사용할 수 있었습니다. 다음 여행에도 꼭 이용할 거예요!"
            </p>
            <div class="review-photos">
              <img
                src="https://images.unsplash.com/photo-1540448051910-09cfadd5df61?q=80&w=2070&auto=format&fit=crop"
                alt="여행 사진"
              />
              <img
                src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=2073&auto=format&fit=crop"
                alt="여행 사진"
              />
            </div>
          </div>
        </div>

        <div class="view-more-container">
          <router-link to="/board" class="btn btn-primary">더 많은 후기 보기</router-link>
        </div>
      </div>
    </section>

    <!-- 앱 다운로드 섹션 -->
    <section class="app-download">
      <div class="container">
        <div class="download-content">
          <h2 class="section-title">언제 어디서나 MyTrip과 함께하세요</h2>
          <p class="download-description">
            모바일 앱으로 오프라인에서도 여행 정보를 확인하고 일정을 관리할 수 있습니다.
          </p>
          <div class="download-buttons">
            <a href="#" class="btn btn-dark">
              <span class="app-icon">🍎</span>
              App Store
            </a>
            <a href="#" class="btn btn-dark">
              <span class="app-icon">🤖</span>
              Google Play
            </a>
          </div>
        </div>
        <div class="download-image">
          <img
            src="https://images.unsplash.com/photo-1578500351865-d6c3706f46bc?q=80&w=2072&auto=format&fit=crop"
            alt="모바일 앱"
          />
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const searchKeyword = ref('')

const goToSearch = () => {
  if (!searchKeyword.value.trim()) return
  console.log('검색 이동:', searchKeyword.value)
  router.push({ name: 'Attractions', query: { keyword: searchKeyword.value.trim() } })
}
</script>

<style scoped>
.home-page {
  padding-bottom: 4rem;
}

/* 히어로 섹션 */
.hero {
  background: linear-gradient(135deg, var(--primary), var(--primary-dark));
  color: white;
  padding: 5rem 0;
  text-align: center;
  margin-bottom: 4rem;
}

.main-title {
  font-size: 3rem;
  margin-bottom: 1.5rem;
  font-weight: 700;
  text-align: center;
}

.hero-description {
  font-size: 1.2rem;
  margin-bottom: 2.5rem;
  color: rgba(255, 255, 255, 0.9);
  max-width: 800px;
  margin-left: auto;
  margin-right: auto;
}

.text-center {
  text-align: center;
  width: 100%;
  display: block;
}

.search-container {
  max-width: 700px;
  margin: 0 auto;
}

.search-box {
  display: flex;
  background-color: white;
  border-radius: 50px;
  overflow: hidden;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
}

.search-input {
  flex: 1;
  padding: 1.2rem 2rem;
  border: none;
  font-size: 1.1rem;
}

.search-input:focus {
  outline: none;
}

.search-button {
  background-color: var(--accent);
  color: white;
  border: none;
  padding: 1.2rem 2.5rem;
  font-size: 1.1rem;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.3s ease;
  display: flex;
  align-items: center;
}

.search-button:hover {
  background-color: var(--accent-dark);
}

.search-icon {
  margin-right: 0.5rem;
}

/* 서비스 특징 섹션 */
.features {
  padding: 4rem 0;
  background-color: var(--background);
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
}

.feature-card {
  background-color: white;
  border-radius: 12px;
  padding: 2rem;
  text-align: center;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.05);
  transition:
    transform 0.3s ease,
    box-shadow 0.3s ease;
}

.feature-card:hover {
  transform: translateY(-10px);
  box-shadow: 0 15px 30px rgba(0, 0, 0, 0.1);
}

.feature-icon {
  width: 100px;
  height: 100px;
  background-color: var(--primary-bg);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 1.5rem;
  overflow: hidden;
}

.feature-icon img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.feature-title {
  font-size: 1.5rem;
  margin-bottom: 1rem;
  color: var(--text-dark);
}

.feature-description {
  color: var(--text-medium);
  line-height: 1.6;
}

/* 인기 여행 명소 섹션 */
.popular-destinations {
  padding: 4rem 0;
}

.section-title {
  font-size: 2.5rem;
  margin-bottom: 1rem;
  text-align: center;
  color: var(--text-dark);
}

.section-description {
  font-size: 1.1rem;
  margin-bottom: 3rem;
  color: var(--text-medium);
  max-width: 800px;
  margin-left: auto;
  margin-right: auto;
}

.destinations-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 2rem;
  margin-bottom: 3rem;
}

.destination-card {
  background-color: white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.05);
  transition:
    transform 0.3s ease,
    box-shadow 0.3s ease;
}

.destination-card:hover {
  transform: translateY(-10px);
  box-shadow: 0 15px 30px rgba(0, 0, 0, 0.1);
}

.destination-image {
  height: 200px;
  position: relative;
  overflow: hidden;
}

.destination-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;
}

.destination-card:hover .destination-image img {
  transform: scale(1.1);
}

.destination-badge {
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

.destination-content {
  padding: 1.5rem;
}

.destination-content h3 {
  font-size: 1.5rem;
  margin-bottom: 0.75rem;
  color: var(--text-dark);
}

.destination-description {
  color: var(--text-medium);
  margin-bottom: 1.5rem;
  line-height: 1.6;
}

.destination-meta {
  display: flex;
  justify-content: space-between;
  color: var(--text-medium);
  font-size: 0.9rem;
}

.rating {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.star {
  color: var(--accent);
}

.view-more-container {
  text-align: center;
}

/* 여행 계획 섹션 */
.trip-planning {
  padding: 4rem 0;
  background-color: var(--primary-bg);
}

.trip-planning .container {
  display: flex;
  align-items: center;
  gap: 4rem;
}

.planning-content {
  flex: 1;
}

.planning-content .section-title {
  text-align: left;
  margin-bottom: 1.5rem;
}

.planning-description {
  color: var(--text-medium);
  margin-bottom: 2rem;
  line-height: 1.8;
  font-size: 1.1rem;
}

.planning-buttons {
  display: flex;
  gap: 1rem;
}

.planning-image {
  flex: 1;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
}

.planning-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* 여행 후기 섹션 */
.travel-reviews {
  padding: 4rem 0;
}

.reviews-slider {
  margin-bottom: 3rem;
}

.review-card {
  background-color: white;
  border-radius: 12px;
  padding: 2rem;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.05);
}

.review-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
}

.reviewer-profile {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.reviewer-avatar {
  width: 50px;
  height: 50px;
  background-color: var(--primary-bg);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
}

.reviewer-info h4 {
  margin: 0;
  color: var(--text-dark);
}

.reviewer-info p {
  margin: 0;
  color: var(--text-medium);
  font-size: 0.9rem;
}

.review-rating {
  color: var(--accent);
}

.review-content {
  color: var(--text-medium);
  line-height: 1.8;
  margin-bottom: 1.5rem;
  font-style: italic;
}

.review-photos {
  display: flex;
  gap: 1rem;
  overflow-x: auto;
  padding-bottom: 1rem;
}

.review-photos img {
  width: 120px;
  height: 80px;
  object-fit: cover;
  border-radius: 8px;
}

/* 앱 다운로드 섹션 */
.app-download {
  padding: 4rem 0;
  background-color: var(--primary-bg);
}

.app-download .container {
  display: flex;
  align-items: center;
  gap: 4rem;
}

.download-content {
  flex: 1;
}

.download-content .section-title {
  text-align: left;
  margin-bottom: 1.5rem;
}

.download-description {
  color: var(--text-medium);
  margin-bottom: 2rem;
  line-height: 1.8;
  font-size: 1.1rem;
}

.download-buttons {
  display: flex;
  gap: 1rem;
}

.app-icon {
  margin-right: 0.5rem;
}

.download-image {
  flex: 1;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
}

.download-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* 반응형 스타일 */
@media (max-width: 992px) {
  .trip-planning .container,
  .app-download .container {
    flex-direction: column;
  }

  .planning-content,
  .download-content {
    order: 1;
  }

  .planning-image,
  .download-image {
    order: 0;
    margin-bottom: 2rem;
  }

  .planning-content .section-title,
  .download-content .section-title {
    text-align: center;
  }

  .planning-buttons,
  .download-buttons {
    justify-content: center;
  }
}

@media (max-width: 768px) {
  .main-title {
    font-size: 2.5rem;
  }

  .hero-description {
    font-size: 1rem;
  }

  .search-box {
    flex-direction: column;
    border-radius: 12px;
  }

  .search-input {
    padding: 1rem;
  }

  .search-button {
    width: 100%;
    padding: 1rem;
    border-radius: 0;
  }

  .features-grid {
    grid-template-columns: 1fr;
  }

  .section-title {
    font-size: 2rem;
  }

  .planning-buttons,
  .download-buttons {
    flex-direction: column;
  }
}

@media (max-width: 576px) {
  .hero {
    padding: 3rem 0;
  }

  .main-title {
    font-size: 2rem;
  }

  .destinations-grid {
    grid-template-columns: 1fr;
  }

  .review-header {
    flex-direction: column;
    align-items: flex-start;
  }

  .review-rating {
    margin-top: 1rem;
  }
}
</style>
