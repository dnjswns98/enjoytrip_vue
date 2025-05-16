<template>
  <div class="attractions-page">
    <div class="page-header">
      <div class="container">
        <h1 class="page-title">명소 탐색</h1>
        <p class="page-description">전국의 다양한 관광 명소를 검색하고 정보를 확인하세요</p>
      </div>
    </div>

    <div class="container">
      <!-- 검색 및 필터 섹션 -->
      <div class="search-section card">
        <div class="search-filters">
          <div class="filter-group">
            <label for="sido">지역</label>
            <select
              id="sido"
              v-model="filters.sidoCode"
              @change="onSidoChange"
              class="select-styled"
            >
              <option value="">전체 지역</option>
              <option v-for="sido in sidos" :key="sido.sido_code" :value="sido.sido_code">
                {{ sido.sido_name }}
              </option>
            </select>
          </div>

          <div class="filter-group">
            <label for="gugun">세부 지역</label>
            <select
              id="gugun"
              v-model="filters.gugunCode"
              :disabled="!filters.sidoCode"
              class="select-styled"
            >
              <option value="">전체</option>
              <option v-for="gugun in guguns" :key="gugun.gugun_code" :value="gugun.gugun_code">
                {{ gugun.gugun_name }}
              </option>
            </select>
          </div>

          <div class="filter-group">
            <label for="contentType">유형</label>
            <select id="contentType" v-model="filters.contentTypeId" class="select-styled">
              <option value="">전체 유형</option>
              <option
                v-for="type in contentTypes"
                :key="type.content_type_id"
                :value="type.content_type_id"
              >
                {{ type.content_type_name }}
              </option>
            </select>
          </div>
        </div>

        <div class="search-box">
          <input
            type="text"
            v-model="searchKeyword"
            placeholder="명소 이름 검색..."
            @keyup.enter="searchAttractions"
            class="input-styled"
          />
          <button class="btn btn-primary" @click="searchAttractions">
            <span class="search-icon">🔍</span>
            검색
          </button>
        </div>
      </div>

      <!-- 지도 및 목록 뷰 토글 -->
      <div class="view-toggle">
        <button
          :class="['btn', viewMode === 'list' ? 'btn-primary' : 'btn-outline']"
          @click="viewMode = 'list'"
        >
          <span class="toggle-icon">📋</span>
          목록 보기
        </button>
        <button
          :class="['btn', viewMode === 'map' ? 'btn-primary' : 'btn-outline']"
          @click="viewMode = 'map'"
        >
          <span class="toggle-icon">🗺️</span>
          지도 보기
        </button>
      </div>

      <!-- 명소 목록 -->
      <div v-if="viewMode === 'list'" class="attractions-list">
        <div v-if="loading" class="loading">
          <div class="spinner"></div>
          <p>명소 정보를 불러오는 중...</p>
        </div>

        <div v-else-if="attractions.length === 0" class="no-results">
          <div class="no-results-icon">🔍</div>
          <p>검색 결과가 없습니다.</p>
          <p class="no-results-sub">다른 검색어나 필터를 사용해보세요.</p>
        </div>

        <div v-else class="attractions-grid">
          <div v-for="attraction in attractions" :key="attraction.no" class="attraction-card card">
            <div class="attraction-image">
              <img :src="attraction.first_image1" :alt="attraction.title" />
              <div class="attraction-type-badge">
                {{ getContentTypeName(attraction.content_type_id) }}
              </div>
            </div>
            <div class="attraction-content">
              <div class="attraction-location">
                <span class="location-icon">📍</span>
                {{ getLocationName(attraction.area_code, attraction.si_gun_gu_code) }}
              </div>
              <h3>{{ attraction.title }}</h3>
              <p class="attraction-description">
                {{ truncateText(attraction.overview, 100) }}
              </p>
              <div class="attraction-footer">
                <button @click="viewAttractionDetail(attraction.no)" class="btn btn-primary btn-sm">
                  자세히 보기
                </button>
                <div class="attraction-rating">
                  <span class="star">★</span>
                  <span>4.8</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- 페이지네이션 -->
        <div class="pagination">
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

      <!-- 지도 뷰 -->
      <div v-else-if="viewMode === 'map'" class="map-view card">
        <div class="map-container">
          <TheMap></TheMap>
        </div>

        <div class="map-sidebar">
          <h3>검색 결과</h3>
          <div class="map-search">
            <input type="text" placeholder="지도에서 검색..." class="input-styled" />
          </div>

          <div v-if="loading" class="loading">
            <div class="spinner"></div>
            <p>명소 정보를 불러오는 중...</p>
          </div>

          <div v-else-if="attractions.length === 0" class="no-results">
            <p>검색 결과가 없습니다.</p>
          </div>

          <div v-else class="map-list">
            <div
              v-for="attraction in attractions"
              :key="attraction.no"
              class="map-list-item"
              @click="selectAttraction(attraction)"
              :class="{ selected: selectedAttraction?.no === attraction.no }"
            >
              <div class="map-item-image">
                <img :src="attraction.first_image1" :alt="attraction.title" />
              </div>
              <div class="map-item-content">
                <h4>{{ attraction.title }}</h4>
                <p>{{ getLocationName(attraction.area_code, attraction.si_gun_gu_code) }}</p>
                <div class="map-item-rating">
                  <span class="star">★</span>
                  <span>4.8</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import TheMap from '../map/TheMap.vue'

// 상태 관리
const attractions = ref([])
const sidos = ref([
  { sido_code: 1, sido_name: '서울' },
  { sido_code: 2, sido_name: '부산' },
  { sido_code: 3, sido_name: '대구' },
  { sido_code: 4, sido_name: '인천' },
  { sido_code: 5, sido_name: '광주' },
])
const guguns = ref([])
const contentTypes = ref([
  { content_type_id: 1, content_type_name: '관광지' },
  { content_type_id: 2, content_type_name: '문화시설' },
  { content_type_id: 3, content_type_name: '축제/행사' },
  { content_type_id: 4, content_type_name: '레포츠' },
  { content_type_id: 5, content_type_name: '숙박' },
])
const loading = ref(false)
const viewMode = ref('list')
const searchKeyword = ref('')
const currentPage = ref(1)
const itemsPerPage = 12
const totalItems = ref(0)
const selectedAttraction = ref(null)

const filters = reactive({
  sidoCode: '',
  gugunCode: '',
  contentTypeId: '',
})

// 계산된 속성
const totalPages = computed(() => {
  return Math.ceil(totalItems.value / itemsPerPage)
})

const paginationRange = computed(() => {
  const range = []
  const maxVisiblePages = 5
  const startPage = Math.max(1, currentPage.value - Math.floor(maxVisiblePages / 2))
  const endPage = Math.min(totalPages.value, startPage + maxVisiblePages - 1)

  for (let i = startPage; i <= endPage; i++) {
    range.push(i)
  }

  return range
})

// 메서드
const searchAttractions = () => {
  loading.value = true
  currentPage.value = 1

  // 실제 구현에서는 API 호출
  setTimeout(() => {
    // 더미 데이터 (실제로는 API 응답)
    attractions.value = generateDummyAttractions()
    totalItems.value = 50 // 예시 값
    loading.value = false
  }, 800)
}

const onSidoChange = () => {
  filters.gugunCode = ''
  loadGuguns()
}

const loadGuguns = () => {
  // 실제 구현에서는 API 호출
  if (!filters.sidoCode) {
    guguns.value = []
    return
  }

  // 더미 데이터 (실제로는 API 응답)
  guguns.value = [
    { gugun_code: 1, gugun_name: '종로구' },
    { gugun_code: 2, gugun_name: '중구' },
    { gugun_code: 3, gugun_name: '용산구' },
  ]
}

const changePage = (page) => {
  currentPage.value = page
  searchAttractions()
}

const selectAttraction = (attraction) => {
  selectedAttraction.value = attraction
  // 실제 구현에서는 지도에 해당 명소 표시
}

const viewAttractionDetail = (attractionId) => {
  // 실제 구현에서는 명소 상세 페이지로 이동
  alert(`명소 ${attractionId}번을 조회합니다.`)
}

const getLocationName = (areaCode, siGunGuCode) => {
  const sido = sidos.value.find((s) => s.sido_code === areaCode)
  const gugun = guguns.value.find((g) => g.gugun_code === siGunGuCode)

  if (sido && gugun) {
    return `${sido.sido_name} ${gugun.gugun_name}`
  } else if (sido) {
    return sido.sido_name
  }
  return '위치 정보 없음'
}

const getContentTypeName = (contentTypeId) => {
  const type = contentTypes.value.find((t) => t.content_type_id === contentTypeId)
  return type ? type.content_type_name : '기타'
}

const truncateText = (text, maxLength) => {
  if (!text) return '설명 정보가 없습니다.'
  return text.length > maxLength ? text.substring(0, maxLength) + '...' : text
}

// 더미 데이터 생성 (실제 구현에서는 제거)
const generateDummyAttractions = () => {
  // 실제 이미지 URL 사용
  const imageUrls = [
    'https://images.unsplash.com/photo-1609138271261-a2c7e8636ff7?q=80&w=1974&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1548115184-bc6544d06a58?q=80&w=2070&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1578500351865-d6c3706f46bc?q=80&w=2072&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1617440168937-c6497888fea9?q=80&w=1974&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1540448051910-09cfadd5df61?q=80&w=2070&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=2073&auto=format&fit=crop',
  ]

  return Array.from({ length: 12 }, (_, i) => ({
    no: i + 1,
    title: `명소 ${i + 1}`,
    content_type_id: Math.floor(Math.random() * 5) + 1,
    area_code: filters.sidoCode || Math.floor(Math.random() * 5) + 1,
    si_gun_gu_code: filters.gugunCode || Math.floor(Math.random() * 3) + 1,
    first_image1: imageUrls[i % imageUrls.length],
    overview:
      '이 명소는 아름다운 자연 경관과 역사적인 가치를 지니고 있습니다. 방문객들에게 인기 있는 관광지로, 다양한 볼거리와 즐길거리를 제공합니다.',
    latitude: 37.5 + Math.random() * 0.1,
    longitude: 127 + Math.random() * 0.1,
  }))
}

// 초기 데이터 로드
onMounted(() => {
  searchAttractions()
})
</script>

<style scoped>
.attractions-page {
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

.search-section {
  padding: 2rem;
  margin-bottom: 2rem;
  background-color: white;
}

.search-filters {
  display: flex;
  flex-wrap: wrap;
  gap: 1.5rem;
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
}

.search-box .btn {
  min-width: 100px;
  white-space: nowrap;
}

.search-icon {
  margin-right: 0.5rem;
}

.view-toggle {
  display: flex;
  gap: 1rem;
  margin-bottom: 2rem;
  justify-content: flex-end;
}

.toggle-icon {
  margin-right: 0.5rem;
}

.attractions-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 2rem;
  margin-bottom: 2rem;
}

.attraction-card {
  height: 100%;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  transition:
    transform 0.3s ease,
    box-shadow 0.3s ease;
}

.attraction-card:hover {
  transform: translateY(-10px);
  box-shadow: 0 15px 30px var(--shadow);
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

.attraction-type-badge {
  position: absolute;
  top: 1rem;
  right: 1rem;
  background-color: var(--primary);
  color: white;
  padding: 0.25rem 0.75rem;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 500;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.attraction-content {
  padding: 1.5rem;
  flex: 1;
  display: flex;
  flex-direction: column;
}

.attraction-location {
  display: flex;
  align-items: center;
  color: var(--primary);
  margin-bottom: 0.75rem;
  font-size: 0.9rem;
  font-weight: 500;
}

.location-icon {
  margin-right: 0.5rem;
}

.attraction-description {
  margin-bottom: 1.5rem;
  color: var(--text-medium);
  flex: 1;
  line-height: 1.6;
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

.pagination {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 1rem;
  margin-top: 3rem;
}

.pagination-btn {
  padding: 0.5rem 1rem;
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
  border: 1px solid var(--border);
  background-color: white;
  cursor: pointer;
  transition: all 0.3s ease;
}

.pagination-number:hover {
  background-color: var(--primary-bg);
  border-color: var(--primary);
}

.pagination-number.active {
  background-color: var(--primary);
  color: white;
  border-color: var(--primary);
}

.map-view {
  display: flex;
  gap: 2rem;
  height: 700px;
  padding: 1.5rem;
  overflow: visible;
}

.map-container {
  flex: 2;
  height: 100%;
  min-height: 600px;
  border-radius: 12px;
  overflow: hidden;
  position: relative;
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

.map-sidebar {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.map-sidebar h3 {
  margin-bottom: 1rem;
  padding-bottom: 0.5rem;
  border-bottom: 1px solid var(--border);
  color: var(--text-dark);
}

.map-search {
  margin-bottom: 1rem;
}

.map-list {
  flex: 1;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.map-list-item {
  display: flex;
  gap: 1rem;
  padding: 1rem;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s ease;
  border: 1px solid var(--border);
}

.map-list-item:hover {
  background-color: var(--primary-bg);
  transform: translateY(-3px);
  box-shadow: 0 5px 15px var(--shadow);
}

.map-list-item.selected {
  background-color: var(--primary-bg);
  border-left: 3px solid var(--primary);
}

.map-item-image {
  width: 80px;
  height: 80px;
  border-radius: 8px;
  overflow: hidden;
}

.map-item-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.map-item-content {
  flex: 1;
}

.map-item-content h4 {
  margin-bottom: 0.5rem;
  color: var(--text-dark);
}

.map-item-content p {
  font-size: 0.9rem;
  color: var(--text-medium);
  margin-bottom: 0.5rem;
}

.map-item-rating {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.9rem;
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
  border: 4px solid rgba(0, 0, 0, 0.1);
  border-radius: 50%;
  border-top-color: var(--primary);
  animation: spin 1s ease-in-out infinite;
  margin-bottom: 1.5rem;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

.no-results {
  text-align: center;
  padding: 4rem 0;
  color: var(--text-medium);
}

.no-results-icon {
  font-size: 3rem;
  margin-bottom: 1rem;
  opacity: 0.5;
}

.no-results-sub {
  margin-top: 0.5rem;
  font-size: 0.9rem;
  color: var(--text-medium);
}

@media (max-width: 992px) {
  .map-view {
    flex-direction: column;
    height: auto;
    min-height: 800px;
  }

  .map-container {
    height: 500px;
    margin-bottom: 1.5rem;
  }

  .map-sidebar {
    width: 100%;
    max-height: 300px;
    overflow-y: auto;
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

  .view-toggle {
    justify-content: center;
  }
}
</style>
