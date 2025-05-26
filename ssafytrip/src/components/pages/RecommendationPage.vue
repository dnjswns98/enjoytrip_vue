<template>
  <div class="recommendation-page">
    <!-- 페이지 헤더 -->
    <div class="page-header">
      <div class="container">
        <h1 class="page-title">AI 관광지 추천</h1>
        <p class="page-description">AI가 당신의 취향에 맞는 완벽한 여행지를 추천해드립니다</p>
      </div>
    </div>

    <div class="container">
      <div class="recommendation-container">
        <!-- 추천 폼 -->
        <div class="form-card card">
          <h2 class="form-title">여행 정보를 입력해주세요</h2>
          <form @submit.prevent="getRecommendations" class="recommendation-form">
            <!-- 지역 선택 -->
            <div class="form-group">
              <label for="region" class="form-label">
                <span class="label-icon">📍</span>
                여행 지역
              </label>
              <select
                id="region"
                v-model="formData.region"
                class="form-select"
                :class="{ error: errors.region }"
              >
                <option value="">지역을 선택하세요</option>
                <option v-for="region in regions" :key="region.value" :value="region.value">
                  {{ region.label }}
                </option>
              </select>
              <p v-if="errors.region" class="error-message">{{ errors.region }}</p>
            </div>

            <!-- 여행 목적 선택 -->
            <div class="form-group">
              <label for="purpose" class="form-label">
                <span class="label-icon">🎯</span>
                여행 목적
              </label>
              <select
                id="purpose"
                v-model="formData.purpose"
                class="form-select"
                :class="{ error: errors.purpose }"
              >
                <option value="">여행 목적을 선택하세요</option>
                <option v-for="purpose in purposes" :key="purpose.value" :value="purpose.value">
                  {{ purpose.label }}
                </option>
              </select>
              <p v-if="errors.purpose" class="error-message">{{ errors.purpose }}</p>
            </div>

            <!-- 관광지 카테고리 선택 -->
            <div class="form-group">
              <label for="type" class="form-label">
                <span class="label-icon">🏛️</span>
                관광지 카테고리
              </label>
              <select
                id="type"
                v-model="formData.type"
                class="form-select"
                :class="{ error: errors.type }"
              >
                <option value="">카테고리를 선택하세요</option>
                <option v-for="type in types" :key="type.value" :value="type.value">
                  {{ type.label }}
                </option>
              </select>
              <p v-if="errors.type" class="error-message">{{ errors.type }}</p>
            </div>

            <!-- 제출 버튼 -->
            <button type="submit" class="btn btn-primary btn-large" :disabled="isLoading">
              <span v-if="isLoading" class="loading-spinner">⏳</span>
              <span v-else class="btn-icon">🤖</span>
              {{ isLoading ? 'AI가 추천 중...' : 'AI 추천 받기' }}
            </button>
          </form>
        </div>

        <!-- 추천 결과 -->
        <div v-if="recommendations.length > 0" class="results-section">
          <div class="results-header">
            <h2 class="results-title">
              <span class="title-icon">✨</span>
              AI 추천 결과
            </h2>
            <p class="results-subtitle">
              {{ formData.region }}의 {{ getTypeLabel(formData.type) }} 추천 장소
            </p>
          </div>

          <!-- 지도 영역 -->
          <div class="map-container card">
            <TheMap :paths="paths" :show-markers="true" :is-expanded="true" />
          </div>

          <!-- 추천 장소 리스트 -->
          <div class="places-grid">
            <div v-for="(place, index) in recommendations" :key="index" class="place-card card">
              <div class="place-header">
                <div class="place-number">{{ index + 1 }}</div>
                <h3 class="place-name">{{ place.name }}</h3>
              </div>
              <p class="place-description">{{ place.description }}</p>
              <div class="place-address">
                <span class="address-icon">📍</span>
                {{ place.address }}
              </div>
              <div class="place-actions">
                <button @click="showOnMap(place)" class="btn btn-outline btn-sm">
                  <span class="btn-icon">🗺️</span>
                  지도에서 보기
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- 빈 상태 -->
        <div v-else-if="!isLoading && hasSearched" class="empty-state card">
          <div class="empty-icon">🤔</div>
          <h3 class="empty-title">추천 결과가 없습니다</h3>
          <p class="empty-description">다른 조건으로 다시 검색해보세요.</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { userAiNoAuth } from '@/axios'
import { ref, computed } from 'vue'
import TheMap from '../map/TheMap.vue'

// 폼 데이터
const formData = ref({
  region: '',
  purpose: '',
  type: '',
})

// 선택 옵션들
const regions = [
  { value: '서울', label: '서울' },
  { value: '부산', label: '부산' },
  { value: '제주도', label: '제주도' },
  { value: '강원도', label: '강원도' },
  { value: '경기도', label: '경기도' },
  { value: '인천', label: '인천' },
  { value: '대구', label: '대구' },
  { value: '대전', label: '대전' },
  { value: '광주', label: '광주' },
  { value: '울산', label: '울산' },
]

const purposes = [
  { value: '힐링/휴식', label: '힐링/휴식' },
  { value: '모험/액티비티', label: '모험/액티비티' },
  { value: '문화/역사', label: '문화/역사' },
  { value: '맛집 탐방', label: '맛집 탐방' },
  { value: '자연 감상', label: '자연 감상' },
  { value: '쇼핑', label: '쇼핑' },
  { value: '야간 활동', label: '야간 활동' },
  { value: '가족 여행', label: '가족 여행' },
  { value: '로맨틱', label: '로맨틱' },
  { value: '사진 촬영', label: '사진 촬영' },
]

const types = [
  { value: '식당', label: '식당' },
  { value: '카페', label: '카페' },
  { value: '박물관', label: '박물관' },
  { value: '공원', label: '공원' },
  { value: '해변', label: '해변' },
  { value: '산/등산로', label: '산/등산로' },
  { value: '쇼핑몰', label: '쇼핑몰' },
  { value: '사찰/종교시설', label: '사찰/종교시설' },
  { value: '엔터테인먼트', label: '엔터테인먼트' },
  { value: '숙박시설', label: '숙박시설' },
  { value: '바/클럽', label: '바/클럽' },
  { value: '갤러리', label: '갤러리' },
]

// 상태 관리
const isLoading = ref(false)
const hasSearched = ref(false)
const recommendations = ref([])
const errors = ref({
  region: '',
  purpose: '',
  type: '',
})

// AI 추천 요청
const getRecommendations = async () => {
  // 입력값 유효성 검사
  if (!formData.value.region || !formData.value.purpose || !formData.value.type) {
    errors.value = {
      region: !formData.value.region ? '지역을 선택해주세요' : '',
      purpose: !formData.value.purpose ? '목적을 선택해주세요' : '',
      type: !formData.value.type ? '카테고리를 선택해주세요' : '',
    }
    return
  }

  // 로딩 시작
  isLoading.value = true
  errors.value = {
    region: '',
    purpose: '',
    type: '',
  }

  try {
    // POST 요청 보내기
    const response = await userAiNoAuth.post(
      '/api/ai/recommend',
      {
        region: formData.value.region,
        purpose: formData.value.purpose,
        type: formData.value.type,
      },
      {
        timeout: 20000, // 이 요청에만 10초 설정
      },
    )

    // 응답 처리
    recommendations.value = response.data.data.places
  } catch (error) {
    console.error('추천 요청 실패:', error)
  } finally {
    isLoading.value = false
    hasSearched.value = true
  }
}

// 유틸리티 함수
const getTypeLabel = (value) => {
  const type = types.find((t) => t.value === value)
  return type ? type.label : ''
}

const showOnMap = (place) => {
  // 실제 구현에서는 지도 API를 사용하여 해당 위치로 이동
  console.log('지도에서 보기:', place)
  alert(`${place.name}의 위치를 지도에서 확인합니다.`)
}

const paths = computed(() =>
  recommendations.value.map((place, index) => ({
    attraction: {
      title: place.name,
      latitude: parseFloat(place.latitude),
      longitude: parseFloat(place.longitude),
    },
    index: index + 1,
  })),
)
</script>

<style scoped>
.recommendation-page {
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

/* 컨테이너 */
.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1rem;
}

.recommendation-container {
  display: grid;
  grid-template-columns: 1fr;
  gap: 2rem;
}

.card {
  background-color: white;
  border-radius: 12px;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.05);
  overflow: hidden;
}

/* 폼 카드 */
.form-card {
  padding: 2rem;
  margin-bottom: 2rem;
}

.form-title {
  font-size: 1.5rem;
  margin-bottom: 2rem;
  color: var(--text-dark);
  text-align: center;
}

.recommendation-form {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
  align-items: end;
}

.form-group {
  display: flex;
  flex-direction: column;
}

.form-label {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-weight: 500;
  margin-bottom: 0.75rem;
  color: var(--text-dark);
}

.label-icon {
  font-size: 1.2rem;
}

.form-select {
  padding: 0.75rem;
  border: 1px solid var(--border);
  border-radius: 8px;
  font-size: 1rem;
  background-color: white;
  transition: all 0.3s ease;
  appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%232C3E50' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 0.75rem center;
  background-size: 1rem;
}

.form-select:focus {
  border-color: var(--primary);
  box-shadow: 0 0 0 3px var(--primary-light);
  outline: none;
}

.form-select.error {
  border-color: #f44336;
}

.error-message {
  color: #f44336;
  font-size: 0.85rem;
  margin-top: 0.5rem;
}

/* 버튼 스타일 */
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 0.75rem 1.5rem;
  border-radius: 8px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
  text-decoration: none;
  border: none;
  font-size: 1rem;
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

.btn-outline:hover {
  background-color: var(--primary-bg);
  border-color: var(--primary);
  color: var(--primary);
}

.btn-large {
  padding: 1rem 2rem;
  font-size: 1.1rem;
  grid-column: 1 / -1;
}

.btn-sm {
  padding: 0.5rem 1rem;
  font-size: 0.9rem;
}

.btn-icon {
  font-size: 1.2rem;
}

.loading-spinner {
  animation: spin 1s linear infinite;
}

@keyframes spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

/* 결과 섹션 */
.results-section {
  margin-top: 2rem;
}

.results-header {
  text-align: center;
  margin-bottom: 2rem;
}

.results-title {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  font-size: 2rem;
  margin-bottom: 0.5rem;
  color: var(--text-dark);
}

.title-icon {
  font-size: 2rem;
}

.results-subtitle {
  color: var(--text-medium);
  font-size: 1.1rem;
}

/* 지도 컨테이너 */
.map-container {
  margin-bottom: 2rem;
}

.map-placeholder {
  padding: 3rem;
  text-align: center;
  background: linear-gradient(135deg, #f8f9fa, #e9ecef);
  color: var(--text-medium);
}

.map-icon {
  font-size: 3rem;
  margin-bottom: 1rem;
}

.map-markers {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 1rem;
  margin-top: 2rem;
}

.marker-info {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 1rem;
  background-color: white;
  border-radius: 20px;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
}

.marker-number {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  background-color: var(--primary);
  color: white;
  border-radius: 50%;
  font-size: 0.8rem;
  font-weight: bold;
}

.marker-name {
  font-weight: 500;
  color: var(--text-dark);
}

/* 장소 그리드 */
.places-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 1.5rem;
}

.place-card {
  padding: 1.5rem;
  transition:
    transform 0.3s ease,
    box-shadow 0.3s ease;
}

.place-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
}

.place-header {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1rem;
}

.place-number {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  background-color: var(--primary);
  color: white;
  border-radius: 50%;
  font-weight: bold;
  font-size: 1.2rem;
}

.place-name {
  font-size: 1.3rem;
  color: var(--text-dark);
  margin: 0;
}

.place-description {
  line-height: 1.6;
  color: var(--text-medium);
  margin-bottom: 1rem;
}

.place-address {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: var(--text-medium);
  margin-bottom: 1.5rem;
  font-size: 0.9rem;
}

.address-icon {
  color: var(--primary);
}

.place-actions {
  display: flex;
  gap: 1rem;
}

/* 빈 상태 */
.empty-state {
  padding: 4rem 2rem;
  text-align: center;
}

.empty-icon {
  font-size: 4rem;
  margin-bottom: 1rem;
}

.empty-title {
  font-size: 1.5rem;
  margin-bottom: 1rem;
  color: var(--text-dark);
}

.empty-description {
  color: var(--text-medium);
  font-size: 1.1rem;
}

/* 반응형 스타일 */
@media (max-width: 768px) {
  .page-title {
    font-size: 2rem;
  }

  .recommendation-form {
    grid-template-columns: 1fr;
  }

  .places-grid {
    grid-template-columns: 1fr;
  }

  .place-actions {
    flex-direction: column;
  }

  .map-markers {
    flex-direction: column;
    align-items: center;
  }
}

@media (max-width: 576px) {
  .form-card {
    padding: 1.5rem;
  }

  .place-card {
    padding: 1rem;
  }

  .empty-state {
    padding: 2rem 1rem;
  }
}
</style>
