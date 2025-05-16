<template>
  <div class="plan-create-page">
    <div class="page-header">
      <div class="container">
        <h1 class="page-title">여행 계획 만들기</h1>
        <p class="page-description">나만의 맞춤형 여행 일정을 쉽게 만들고 관리하세요</p>
      </div>
    </div>

    <div class="container">
      <div class="plan-create-container">
        <!-- 왼쪽 패널: 명소 검색 및 선택 -->
        <div class="search-panel card">
          <h2 class="panel-title">명소 검색</h2>

          <div class="search-filters">
            <div class="filter-group">
              <label for="plan-sido">지역</label>
              <select
                id="plan-sido"
                v-model="planFilters.sidoCode"
                @change="onPlanSidoChange"
                class="select-styled"
              >
                <option value="">전체 지역</option>
                <option v-for="sido in sidos" :key="sido.sido_code" :value="sido.sido_code">
                  {{ sido.sido_name }}
                </option>
              </select>
            </div>

            <div class="filter-group">
              <label for="plan-gugun">세부 지역</label>
              <select
                id="plan-gugun"
                v-model="planFilters.gugunCode"
                :disabled="!planFilters.sidoCode"
                class="select-styled"
              >
                <option value="">전체</option>
                <option
                  v-for="gugun in planGuguns"
                  :key="gugun.gugun_code"
                  :value="gugun.gugun_code"
                >
                  {{ gugun.gugun_name }}
                </option>
              </select>
            </div>
          </div>

          <div class="search-box">
            <input
              type="text"
              v-model="planSearchKeyword"
              placeholder="명소 이름 검색..."
              @keyup.enter="searchPlanAttractions"
              class="input-styled"
            />
            <button class="btn btn-primary" @click="searchPlanAttractions">
              <span class="search-icon">🔍</span>
              검색
            </button>
          </div>

          <div class="search-results">
            <div v-if="planLoading" class="loading">
              <div class="spinner"></div>
              <p>명소 정보를 불러오는 중...</p>
            </div>

            <div v-else-if="planSearchResults.length === 0" class="no-results">
              <div class="no-results-icon">🔍</div>
              <p>검색 결과가 없습니다.</p>
            </div>

            <div v-else class="results-list">
              <div
                v-for="attraction in planSearchResults"
                :key="attraction.no"
                class="result-item"
                @click="addToPlan(attraction)"
              >
                <div class="result-image">
                  <img :src="attraction.first_image1" :alt="attraction.title" />
                </div>
                <div class="result-content">
                  <h3>{{ attraction.title }}</h3>
                  <p class="result-location">
                    <span class="location-icon">📍</span>
                    {{ getLocationName(attraction.area_code, attraction.si_gun_gu_code) }}
                  </p>
                </div>
                <button class="btn btn-primary btn-sm btn-add">
                  <span class="add-icon">+</span>
                  추가
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- 오른쪽 패널: 계획 구성 -->
        <div class="plan-panel card">
          <h2 class="panel-title">여행 계획</h2>

          <div class="plan-form">
            <div class="form-group">
              <label for="planTitle">계획 제목</label>
              <input
                type="text"
                id="planTitle"
                v-model="plan.title"
                placeholder="여행 계획 제목을 입력하세요"
                class="input-styled"
              />
            </div>

            <div class="form-group">
              <label for="planDesc">계획 설명</label>
              <textarea
                id="planDesc"
                v-model="plan.desc"
                placeholder="여행 계획에 대한 설명을 입력하세요"
                rows="3"
                class="input-styled"
              ></textarea>
            </div>
          </div>

          <div class="plan-items">
            <h3 class="section-subtitle">선택한 명소</h3>

            <div v-if="plan.paths.length === 0" class="empty-plan">
              <div class="empty-icon">📌</div>
              <p>아직 선택한 명소가 없습니다.</p>
              <p class="empty-sub">왼쪽에서 명소를 검색하고 추가해보세요.</p>
            </div>

            <div v-else class="plan-items-list">
              <div v-for="(path, index) in plan.paths" :key="path.id" class="plan-item">
                <div class="drag-handle">
                  <span class="order-number">{{ index + 1 }}</span>
                </div>
                <div class="plan-item-image">
                  <img :src="path.attraction.first_image1" :alt="path.attraction.title" />
                </div>
                <div class="plan-item-content">
                  <h4>{{ path.attraction.title }}</h4>
                  <p class="plan-item-location">
                    <span class="location-icon">📍</span>
                    {{ getLocationName(path.attraction.area_code, path.attraction.si_gun_gu_code) }}
                  </p>
                  <input
                    type="text"
                    v-model="path.desc"
                    placeholder="메모 추가..."
                    class="item-memo input-styled"
                  />
                </div>
                <button class="btn-remove" @click="removeFromPlan(index)">×</button>
              </div>
            </div>
          </div>

          <div class="plan-map" v-if="plan.paths.length > 0">
            <h3 class="section-subtitle">경로 미리보기</h3>
            <div class="map-container">
              <div class="map-placeholder">
                <div class="map-icon">🗺️</div>
                <p>지도 로딩 중...</p>
                <p class="map-note">
                  실제 구현 시 Kakao Maps 또는 Naver Maps API를 사용하여 경로를 표시합니다.
                </p>
              </div>
            </div>
          </div>

          <div class="plan-actions">
            <button class="btn btn-outline" @click="resetPlan">
              <span class="action-icon">↺</span>
              초기화
            </button>
            <button class="btn btn-primary" @click="savePlan" :disabled="!canSavePlan">
              <span class="action-icon">💾</span>
              저장하기
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'

// 상태 관리
const sidos = ref([
  { sido_code: 1, sido_name: '서울' },
  { sido_code: 2, sido_name: '부산' },
  { sido_code: 3, sido_name: '대구' },
  { sido_code: 4, sido_name: '인천' },
  { sido_code: 5, sido_name: '광주' },
])
const planGuguns = ref([])
const planSearchKeyword = ref('')
const planSearchResults = ref([])
const planLoading = ref(false)

const planFilters = reactive({
  sidoCode: '',
  gugunCode: '',
})

const plan = reactive({
  title: '',
  desc: '',
  paths: [],
})

// 계산된 속성
const canSavePlan = computed(() => {
  return plan.title.trim() !== '' && plan.paths.length > 0
})

// 메서드
const searchPlanAttractions = () => {
  planLoading.value = true

  // 실제 구현에서는 API 호출
  setTimeout(() => {
    // 더미 데이터 (실제로는 API 응답)
    planSearchResults.value = generateDummyPlanAttractions()
    planLoading.value = false
  }, 800)
}

const onPlanSidoChange = () => {
  planFilters.gugunCode = ''
  loadPlanGuguns()
}

const loadPlanGuguns = () => {
  // 실제 구현에서는 API 호출
  if (!planFilters.sidoCode) {
    planGuguns.value = []
    return
  }

  // 더미 데이터 (실제로는 API 응답)
  planGuguns.value = [
    { gugun_code: 1, gugun_name: '종로구' },
    { gugun_code: 2, gugun_name: '중구' },
    { gugun_code: 3, gugun_name: '용산구' },
  ]
}

const addToPlan = (attraction) => {
  // 중복 체크
  const isDuplicate = plan.paths.some((path) => path.attraction.no === attraction.no)
  if (isDuplicate) {
    alert('이미 추가된 명소입니다.')
    return
  }

  plan.paths.push({
    id: Date.now(), // 임시 ID
    attraction: attraction,
    order: plan.paths.length + 1,
    desc: '',
  })
}

const removeFromPlan = (index) => {
  plan.paths.splice(index, 1)
}

const resetPlan = () => {
  if (confirm('정말 계획을 초기화하시겠습니까?')) {
    plan.title = ''
    plan.desc = ''
    plan.paths = []
  }
}

const savePlan = () => {
  // 실제 구현에서는 API 호출
  alert('여행 계획이 저장되었습니다!')
}

const getLocationName = (areaCode, siGunGuCode) => {
  const sido = sidos.value.find((s) => s.sido_code === areaCode)
  const gugun = planGuguns.value.find((g) => g.gugun_code === siGunGuCode)

  if (sido && gugun) {
    return `${sido.sido_name} ${gugun.gugun_name}`
  } else if (sido) {
    return sido.sido_name
  }
  return '위치 정보 없음'
}

// 더미 데이터 생성 (실제 구현에서는 제거)
const generateDummyPlanAttractions = () => {
  // 실제 이미지 URL 사용
  const imageUrls = [
    'https://images.unsplash.com/photo-1609138271261-a2c7e8636ff7?q=80&w=1974&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1548115184-bc6544d06a58?q=80&w=2070&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1578500351865-d6c3706f46bc?q=80&w=2072&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1617440168937-c6497888fea9?q=80&w=1974&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1540448051910-09cfadd5df61?q=80&w=2070&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=2073&auto=format&fit=crop',
  ]

  return Array.from({ length: 8 }, (_, i) => ({
    no: i + 1,
    title: `명소 ${i + 1}`,
    content_type_id: Math.floor(Math.random() * 5) + 1,
    area_code: planFilters.sidoCode || Math.floor(Math.random() * 5) + 1,
    si_gun_gu_code: planFilters.gugunCode || Math.floor(Math.random() * 3) + 1,
    first_image1: imageUrls[i % imageUrls.length],
    overview: '이 명소는 아름다운 자연 경관과 역사적인 가치를 지니고 있습니다.',
    latitude: 37.5 + Math.random() * 0.1,
    longitude: 127 + Math.random() * 0.1,
  }))
}
</script>

<style scoped>
.plan-create-page {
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

.plan-create-container {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
}

.search-panel,
.plan-panel {
  padding: 2rem;
  background-color: white;
}

.panel-title {
  font-size: 1.5rem;
  margin-bottom: 1.5rem;
  padding-bottom: 0.75rem;
  border-bottom: 1px solid var(--border);
  color: var(--text-dark);
  position: relative;
}

.panel-title::after {
  content: '';
  position: absolute;
  bottom: -1px;
  left: 0;
  width: 50px;
  height: 3px;
  background-color: var(--primary);
  border-radius: 2px;
}

.section-subtitle {
  font-size: 1.2rem;
  margin-bottom: 1rem;
  color: var(--text-dark);
}

.search-filters {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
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

.input-styled {
  width: 100%;
  padding: 0.75rem;
  border: 1px solid var(--border);
  border-radius: 8px;
  transition:
    border-color 0.3s ease,
    box-shadow 0.3s ease;
}

.input-styled:focus {
  border-color: var(--primary);
  box-shadow: 0 0 0 3px var(--primary-light);
  outline: none;
}

.search-box {
  display: flex;
  gap: 1rem;
  margin-bottom: 1.5rem;
}

.search-box .btn {
  min-width: 100px;
  white-space: nowrap;
}

.search-icon {
  margin-right: 0.5rem;
}

.search-results {
  max-height: 500px;
  overflow-y: auto;
  border-radius: 8px;
  border: 1px solid var(--border);
}

.results-list {
  display: flex;
  flex-direction: column;
}

.result-item {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem;
  border-bottom: 1px solid var(--border);
  cursor: pointer;
  transition:
    background-color 0.3s ease,
    transform 0.3s ease;
}

.result-item:last-child {
  border-bottom: none;
}

.result-item:hover {
  background-color: var(--primary-bg);
  transform: translateY(-3px);
}

.result-image {
  width: 80px;
  height: 60px;
  overflow: hidden;
  border-radius: 8px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
}

.result-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.result-item:hover .result-image img {
  transform: scale(1.1);
}

.result-content {
  flex: 1;
}

.result-content h3 {
  font-size: 1rem;
  margin-bottom: 0.25rem;
  color: var(--text-dark);
}

.result-location {
  display: flex;
  align-items: center;
  font-size: 0.9rem;
  color: var(--text-medium);
}

.location-icon {
  margin-right: 0.5rem;
}

.btn-add {
  padding: 0.4rem 0.8rem;
  font-size: 0.9rem;
  display: flex;
  align-items: center;
}

.add-icon {
  margin-right: 0.5rem;
  font-size: 1.1rem;
}

.plan-form {
  margin-bottom: 2rem;
}

.form-group {
  margin-bottom: 1.5rem;
}

.form-group label {
  display: block;
  margin-bottom: 0.5rem;
  font-weight: 500;
  color: var(--text-dark);
}

.plan-items {
  margin-bottom: 2rem;
}

.empty-plan {
  padding: 3rem 2rem;
  text-align: center;
  background-color: var(--background);
  border-radius: 8px;
  color: var(--text-medium);
}

.empty-icon {
  font-size: 3rem;
  margin-bottom: 1rem;
  opacity: 0.5;
}

.empty-sub {
  margin-top: 0.5rem;
  font-size: 0.9rem;
  color: var(--text-medium);
}

.plan-items-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.plan-item {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem;
  border: 1px solid var(--border);
  border-radius: 8px;
  background-color: white;
  transition:
    transform 0.3s ease,
    box-shadow 0.3s ease;
}

.plan-item:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 16px var(--shadow);
}

.drag-handle {
  cursor: move;
  display: flex;
  align-items: center;
  justify-content: center;
}

.order-number {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 30px;
  height: 30px;
  background-color: var(--primary);
  color: white;
  border-radius: 50%;
  font-size: 0.9rem;
  font-weight: bold;
  box-shadow: 0 2px 4px var(--shadow);
}

.plan-item-image {
  width: 80px;
  height: 80px;
  overflow: hidden;
  border-radius: 8px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
}

.plan-item-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.plan-item:hover .plan-item-image img {
  transform: scale(1.1);
}

.plan-item-content {
  flex: 1;
}

.plan-item-content h4 {
  font-size: 1.1rem;
  margin-bottom: 0.5rem;
  color: var(--text-dark);
}

.plan-item-location {
  display: flex;
  align-items: center;
  font-size: 0.9rem;
  color: var(--text-medium);
  margin-bottom: 0.75rem;
}

.item-memo {
  font-size: 0.9rem;
}

.btn-remove {
  background: none;
  border: none;
  color: var(--secondary);
  font-size: 1.5rem;
  cursor: pointer;
  width: 30px;
  height: 30px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  transition: all 0.3s ease;
}

.btn-remove:hover {
  background-color: rgba(231, 76, 60, 0.1);
  transform: rotate(90deg);
}

.plan-map {
  margin-bottom: 2rem;
}

.map-container {
  height: 250px;
  background-color: #f0f0f0;
  border-radius: 8px;
  overflow: hidden;
}

.map-placeholder {
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  color: var(--text-medium);
}

.map-icon {
  font-size: 3rem;
  margin-bottom: 1rem;
}

.map-note {
  font-size: 0.9rem;
  margin-top: 1rem;
  max-width: 300px;
  text-align: center;
  color: var(--text-medium);
}

.plan-actions {
  display: flex;
  justify-content: flex-end;
  gap: 1rem;
}

.action-icon {
  margin-right: 0.5rem;
}

.loading {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 3rem 0;
}

.spinner {
  width: 40px;
  height: 40px;
  border: 4px solid rgba(0, 0, 0, 0.1);
  border-radius: 50%;
  border-top-color: var(--primary);
  animation: spin 1s ease-in-out infinite;
  margin-bottom: 1rem;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

.no-results {
  text-align: center;
  padding: 3rem 0;
  color: var(--text-medium);
}

.no-results-icon {
  font-size: 3rem;
  margin-bottom: 1rem;
  opacity: 0.5;
}

@media (max-width: 992px) {
  .plan-create-container {
    grid-template-columns: 1fr;
  }

  .search-panel {
    margin-bottom: 2rem;
  }
}

@media (max-width: 768px) {
  .page-title {
    font-size: 2rem;
  }

  .page-description {
    font-size: 1rem;
  }

  .search-filters {
    flex-direction: column;
  }

  .filter-group {
    width: 100%;
  }

  .search-box {
    flex-direction: column;
  }

  .search-box button {
    margin-top: 1rem;
    width: 100%;
  }
}
</style>
