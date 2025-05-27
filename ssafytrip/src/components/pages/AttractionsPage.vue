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
      <SearchFilter
        :model-value="filters"
        @update:modelValue="
          (updated) => {
            Object.assign(filters, updated)
          }
        "
        :filters="filterOptions"
        searchPlaceholder="명소 이름 검색..."
        @search="searchAttractions"
      />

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
        <LoadingState v-if="loading" message="명소 정보를 불러오는 중..." />

        <EmptyState v-else-if="attractions.length === 0" />

        <div v-else class="attractions-grid">
          <AttractionCard
            v-for="attraction in attractions"
            :key="attraction.no"
            :attraction="attraction"
            :content-types="contentTypes"
            :sidos="sidos"
            :guguns="guguns"
            :get-rating="getRating"
            @view-detail="viewAttractionDetail(attraction)"
          />
        </div>

        <!-- 페이지네이션 -->
        <Pagination
          v-if="attractions.length > 0"
          :current-page="currentPage"
          :total-pages="totalPages"
          @page-change="changePage"
        />
      </div>

      <!-- 지도 뷰 -->
      <div v-else-if="viewMode === 'map'" class="map-view card">
        <div class="map-container">
          <TheMap
            :paths="mapPaths"
            :show-markers="true"
            :show-polyline="false"
            :is-expanded="true"
            @expand="handleExpand"
            @click-marker="handleMarkerClick"
          />
        </div>

        <div class="map-sidebar">
          <h3>검색 결과</h3>
          <div class="map-search">
            <input
              type="text"
              v-model="mapSearchKeyword"
              placeholder="지도에서 검색..."
              class="input-styled"
              @keyup.enter="searchInMap"
            />
          </div>

          <LoadingState v-if="loading" message="명소 정보를 불러오는 중..." />

          <EmptyState
            v-else-if="attractions.length === 0"
            message="검색 결과가 없습니다."
            :sub-message="null"
          />

          <div v-else class="map-list">
            <div
              v-for="attraction in attractions"
              :key="attraction.no"
              class="map-list-item"
              @click="selectAttraction(attraction)"
              :class="{ selected: selectedAttraction?.no === attraction.no }"
            >
              <div class="map-item-image">
                <img
                  :src="
                    attraction.firstImage1 ||
                    attraction.firstImage2 ||
                    '/placeholder.svg?height=80&width=80'
                  "
                  :alt="attraction.title"
                />
              </div>

              <div class="map-item-content">
                <h4>{{ attraction.title }}</h4>
                <p>{{ getLocationName(attraction.area_code, attraction.si_gun_gu_code) }}</p>
                <p>{{ attraction.addr1 || attraction.addr2 || '주소 정보 없음' }}</p>
                <p>
                  {{
                    attraction.overview?.trim()
                      ? truncate(attraction.overview)
                      : '설명 정보가 없습니다.'
                  }}
                </p>
                <div class="map-item-rating">
                  <span class="star">★</span>
                  <span>{{ getRating(attraction.no) }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <Teleport to="body">
      <div v-if="isExpanded" class="map-modal-overlay" @click.self="handleCloseExpand">
        <div class="map-modal">
          <TheMap
            :paths="mapPaths"
            :show-markers="true"
            :show-polyline="false"
            :is-expanded="true"
            @expand="handleExpand"
            @click-marker="handleMarkerClick"
          />
          <button class="close-btn" @click="handleCloseExpand">✖ 닫기</button>
        </div>
      </div>
    </Teleport>

    <div v-if="showDetailModal" class="modal-overlay" @click="closeDetailModal">
      <div class="detail-modal" @click.stop>
        <div class="modal-left">
          <TheMap
            v-if="selectedAttraction"
            :paths="mapPaths"
            :show-markers="true"
            :is-expanded="true"
            :selected-attraction="selectedAttraction"
            :center="{ lat: selectedAttraction.latitude, lng: selectedAttraction.longitude }"
          />
        </div>

        <div class="modal-right">
          <h2 class="modal-title">{{ selectedAttraction.title }}</h2>
          <p>
            <strong>주소:</strong
            >{{ selectedAttraction.addr1 || selectedAttraction.addr2 || '주소 정보 없음' }}
          </p>
          <p><strong>카테고리:</strong> {{ getContentName(selectedAttraction.contentTypeId) }}</p>
          <p v-if="selectedAttraction.tel"><strong>연락처:</strong> {{ selectedAttraction.tel }}</p>
          <p v-if="selectedAttraction.homepage">
            <strong>홈페이지:</strong>
            <a :href="formatHomepage(selectedAttraction.homepage)" target="_blank" class="link"
              >바로가기</a
            >
          </p>
          <p v-if="selectedAttraction.overview">{{ selectedAttraction.overview }}</p>
          <div v-if="selectedAttraction.male !== 0 || selectedAttraction.female !== 0">
            <ChartGender :male="selectedAttraction.male" :female="selectedAttraction.female" />
          </div>
          <div v-else style="color: red">
            <br />
            <strong>해당 관광지를 계획에 담은 사용자가 없습니다.</strong>
          </div>
          <div class="modal-actions">
            <button class="btn btn-outline" @click="closeDetailModal">닫기</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted, watch } from 'vue'
import { userAiNoAuth } from '@/axios'
import { useRouter } from 'vue-router'
import { useRoute } from 'vue-router'
import TheMap from '../map/TheMap.vue'
import ChartGender from '../common/ChartGender.vue'
import SearchFilter from '../common/SearchFilter.vue'
import AttractionCard from '../common/AttractionCard.vue'
import Pagination from '../common/Pagination.vue'
import LoadingState from '../common/LoadingState.vue'
import EmptyState from '../common/EmptyState.vue'

const router = useRouter()
const isExpanded = ref(false)

const mapPaths = computed(() => {
  return selectedAttraction.value ? [{ attraction: selectedAttraction.value }] : []
})

const formatHomepage = (html) => {
  if (!html) return ''
  const match = html.match(/href="([^"]+)"/)
  return match ? match[1] : ''
}

const handleExpand = () => {
  isExpanded.value = true
}

const handleCloseExpand = () => {
  isExpanded.value = false
}

// 지도에서 마커 클릭시 상세페이지로 이동
const handleMarkerClick = (attraction) => {
  console.log('이동')

  //실제 경로 적어야함함
  // router.push(`/attractions/${attractionNo}`)
}

const route = useRoute()

const attractions = ref([])

const sidos = ref([])
const fetchSidos = async () => {
  try {
    const res = await userAiNoAuth.get('/api/v1/sidos/list')
    sidos.value = res.data.data.result
  } catch (e) {
    console.error('시도 목록 조회 실패:', e)
  }
}

const guguns = ref([])
const fetchGuguns = async (sidoCode) => {
  try {
    const res = await userAiNoAuth.get(`/api/v1/guguns/${sidoCode}`)
    guguns.value = res.data.data.result
  } catch (e) {
    console.error('구군 목록 조회 실패:', e)
  }
}

const contentTypes = ref([])
const fetchContentTypes = async () => {
  try {
    const res = await userAiNoAuth.get('/api/v1/contenttypes')
    contentTypes.value = res.data.data.result
  } catch (e) {
    console.error('콘텐츠 유형 조회 실패:', e)
  }
}

const loading = ref(false)
const viewMode = ref('list')
const currentPage = ref(1)
const totalItems = ref(0)
const selectedAttraction = ref(null)
const mapSearchKeyword = ref('')
const totalPages = ref(1)

const filters = reactive({
  sidoCode: 0,
  gugunCode: 0,
  contentTypeId: 0,
  keyword: '',
})

// 필터 옵션 설정
const filterOptions = computed(() => [
  {
    id: 'sido',
    name: 'sidoCode',
    label: '지역',
    options: [{ sidoCode: 0, sidoName: '전체 지역' }, ...sidos.value],
    optionValue: 'sidoCode',
    optionLabel: 'sidoName',
    placeholder: '전체 지역',
    onChange: onSidoChange,
  },
  {
    id: 'gugun',
    name: 'gugunCode',
    label: '세부 지역',
    options: [{ gugunCode: 0, gugunName: '전체' }, ...guguns.value],
    optionValue: 'gugunCode',
    optionLabel: 'gugunName',
    placeholder: '전체',
    disabled: !filters.sidoCode,
  },
  {
    id: 'contentType',
    name: 'contentTypeId',
    label: '유형',
    options: [{ contentTypeId: 0, contentTypeName: '전체 유형' }, ...contentTypes.value],
    optionValue: 'contentTypeId',
    optionLabel: 'contentTypeName',
    placeholder: '전체 유형',
  },
])

// 시도 목록 로드 후 적용
watch(sidos, () => {
  if (route.query.keyword) {
    const match = sidos.value.find((s) => s.sidoName === route.query.keyword)
    if (match) {
      filters.sidoCode = match.sidoCode
      searchAttractions()
    }
  }
})

const searchAttractions = async () => {
  loading.value = true

  try {
    const response = await userAiNoAuth.get(
      `/api/v1/attractions/list/${filters.sidoCode || 0}/${filters.gugunCode || 0}/${filters.contentTypeId || 0}/search`,
      {
        params: {
          title: filters.keyword || '',
          page: currentPage.value,
        },
      },
    )
    // console.log('filters : ' + filters.keyword)

    const { result, totalPages: apiTotalPages, totalCount } = response.data.data

    attractions.value = result
    // console.log('overview:', attractions.value)
    totalPages.value = apiTotalPages
    totalItems.value = totalCount
  } catch (e) {
    console.error('명소 목록 불러오기 실패:', e)
  } finally {
    loading.value = false
  }
}

const searchInMap = () => {
  filters.keyword = mapSearchKeyword.value
  searchAttractions()
}

const onSidoChange = () => {
  filters.gugunCode = 0
  if (filters.sidoCode) {
    fetchGuguns(filters.sidoCode)
  } else {
    guguns.value = []
  }
}

const changePage = (page) => {
  currentPage.value = page
  searchAttractions()
}

const selectAttraction = (attraction) => {
  selectedAttraction.value = attraction
}

const showDetailModal = ref(false)

const viewAttractionDetail = async (attraction) => {
  // console.log(attraction)
  const response = await userAiNoAuth(`api/v1/attractions/detail/${attraction.no}`)
  const temp = response.data.data.result

  selectedAttraction.value = {
    ...temp,
    latitude: parseFloat(temp.latitude),
    longitude: parseFloat(temp.longitude),
    male: parseInt(response.data.data.maleCount),
    female: parseInt(response.data.data.femaleCount),
  }
  console.log('temp: ', selectedAttraction.value)
  showDetailModal.value = true
}

const getContentName = (id) => {
  console.log(contentTypes.value)
  const found = contentTypes.value.find((content) => content.contentTypeId === id)
  console.log(found)

  return found ? found.contentTypeName : ''
}

const closeDetailModal = () => {
  showDetailModal.value = false
  selectedAttraction.value = null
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

const truncate = (text, length = 60) => {
  return text.length > length ? text.substring(0, length) + '...' : text
}

const ratingCache = new Map()
const getRating = (key) => {
  if (!ratingCache.has(key)) {
    const value = (Math.random() * (4.9 - 3.3) + 3.3).toFixed(1)
    ratingCache.set(key, value)
  }
  return ratingCache.get(key)
}

onMounted(async () => {
  await Promise.all([fetchSidos(), fetchContentTypes()])
  searchAttractions() // 초기 명소 데이터 불러오기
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

.input-styled {
  width: 100%;
  padding: 0.75rem;
  border: 1px solid var(--border);
  border-radius: 8px;
  transition:
    border-color 0.3s ease,
    box-shadow 0.3s ease;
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

.star {
  color: var(--accent);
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

  .view-toggle {
    justify-content: center;
  }
}

.map-modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background-color: rgba(0, 0, 0, 0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
}
.map-modal {
  width: 90vw;
  height: 90vh;
  background-color: white;
  border-radius: 8px;
  overflow: hidden;
  position: relative;
}
.close-btn {
  position: absolute;
  top: 10px;
  right: 10px;
  background: #f44336;
  color: white;
  border: none;
  border-radius: 4px;
  padding: 6px 12px;
  cursor: pointer;
  font-weight: bold;
  z-index: 10;
}

.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  z-index: 999;
  width: 100vw;
  height: 100vh;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
}

.detail-modal {
  display: flex;
  width: 90%;
  max-width: 1000px;
  height: 600px;
  background: white;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 0 20px rgba(0, 0, 0, 0.25);
}

.modal-left {
  width: 50%;
  background: #f5f5f5;
}

.modal-right {
  width: 50%;
  padding: 2rem;
  overflow-y: auto;
}

.modal-title {
  font-size: 1.5rem;
  font-weight: bold;
  margin-bottom: 1rem;
}

.modal-actions {
  margin-top: 2rem;
  text-align: right;
}
</style>
