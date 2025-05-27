<template>
  <div class="plan-create-page">
    <div class="page-header">
      <div class="container">
        <h1 class="page-title">여행 계획 만들기</h1>
        <p class="page-description">나만의 맞춤형 여행 일정을 쉽게 만들고 관리하세요</p>
      </div>
    </div>

    <div class="container">
      <div class="plan-create-container" :class="{ active: isPlanActive }">
        <!-- 좌측 패널: 계획 목록 -->
        <div class="plan-list card">
          <h2 class="panel-title">여행 계획 목록</h2>
          <div class="plan-list-actions">
            <button class="btn btn-primary btn-sm" @click="createNewPlan">+ 새 계획</button>
          </div>
          <ul class="plan-list-items">
            <li
              v-for="item in plans"
              :key="item.id"
              :class="{ selected: item.id === currentPlanId }"
              @click="loadPlanDetail(item.id)"
            >
              <span class="plan-title">
                {{ item.title || '제목 없음' }}
              </span>
              <button class="btn-remove" @click="deletePlan(item.id)">🗑️</button>
            </li>
          </ul>
        </div>

        <!-- 우측 패널: 명소 검색 + 계획 -->
        <transition name="slide-fade">
          <div class="search-plan-container" v-show="isPlanActive">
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
                    <option value="">지역 선택</option>
                    <option v-for="sido in sidos" :key="sido.sidoCode" :value="sido.sidoCode">
                      {{ sido.sidoName }}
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
                      :key="gugun.gugunCode"
                      :value="gugun.gugunCode"
                    >
                      {{ gugun.gugunName }}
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
                    @click="addAttractionToPlan(attraction)"
                  >
                    <div class="result-image">
                      <img
                        v-if="attraction.firstImage1"
                        :src="attraction.firstImage1"
                        :alt="attraction.title"
                      />
                      <img v-else :src="attraction.firstImage2" :alt="attraction.title" />
                    </div>
                    <div class="result-content">
                      <h3>{{ attraction.title }}</h3>
                      <p class="result-location">
                        <span class="location-icon">📍</span>
                        {{ attraction.addr1 }}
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
            <div class="plan-panel card">
              <h2 class="panel-title">여행 계획</h2>
              <!-- 계획 상세 입력 및 리스트 생략 -->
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
                      <img
                        v-if="path.attraction && path.attraction.firstImage1"
                        :src="path.attraction.firstImage1"
                        :alt="path.attraction.title"
                      />
                      <img v-else :src="path.attraction.firstImage2" :alt="path.attraction.title" />
                    </div>
                    <div class="plan-item-content">
                      <h4>{{ path.attraction.title }}</h4>
                      <p class="plan-item-location">
                        <span class="location-icon">📍</span>
                        {{ path.attraction.addr1 }}
                      </p>
                      <input
                        type="text"
                        v-model="path.desc"
                        placeholder="메모 추가..."
                        class="item-memo input-styled"
                      />
                    </div>
                    <div class="plan-item-buttons">
                      <button class="btn-move" @click="moveUp(index)" v-if="index > 0">↑</button>
                      <button class="btn-remove" @click="removeFromPlan(index)">×</button>
                      <button
                        class="btn-move"
                        @click="moveDown(index)"
                        v-if="index < plan.paths.length - 1"
                      >
                        ↓
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <div class="plan-map" v-if="plan.paths.length > 0">
                <h3 class="section-subtitle">경로 미리보기</h3>
                <div class="map-container">
                  <div v-if="!isMapReady" class="map-placeholder">
                    <div class="map-icon">🗺️</div>
                    <p>지도 로딩 중...</p>
                  </div>
                  <TheMap
                    :paths="plan.paths"
                    :show-markers="true"
                    :show-polyline="true"
                    :is-expanded="false"
                    @expand="handleExpand"
                    @click-marker="handleMarkerClick"
                  />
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
        </transition>
      </div>
    </div>

    <Teleport to="body">
      <div v-if="isExpanded" class="map-modal-overlay" @click.self="handleCloseExpand">
        <div class="map-modal">
          <TheMap
            :paths="plan.paths"
            :show-markers="true"
            :show-polyline="true"
            :is-expanded="true"
            @expand="handleExpand"
            @click-marker="handleMarkerClick"
          />
          <button class="close-btn" @click="handleCloseExpand">✖ 닫기</button>
        </div>
      </div>
    </Teleport>
  </div>
</template>

<script setup>
import TheMap from '@/components/map/TheMap.vue'
import { ref, reactive, computed, onMounted, watch } from 'vue'
import { userAi } from '@/axios'
import { useRouter } from 'vue-router'
import { useRoute } from 'vue-router'
const route = useRoute()

const router = useRouter()
const isExpanded = ref(false)
const isMapReady = ref(false)

const handleExpand = () => {
  isExpanded.value = true
}

const handleCloseExpand = () => {
  isExpanded.value = false
}

const handleMarkerClick = (attraction) => {
  console.log('이동')

  // 경로 넣어야함
  // router.push(`/attractions/${attraction.no}`)
}

const isPlanActive = computed(() => currentPlanId.value !== null)

onMounted(() => {
  loadSidos()
  fetchPlans()
  const myPageToplanId = route.query.planId
  if (myPageToplanId) {
    loadPlanDetail(myPageToplanId) // myPage에서 planId 기반으로 기존 계획 불러오기
  }
})

const plans = ref([])
const currentPlanId = ref(null)

const plan = reactive({
  title: '',
  desc: '',
  paths: [],
})

watch(
  () => plan.paths.length,
  (newVal) => {
    if (newVal > 0) {
      isMapReady.value = false
      // 300ms 후 지도가 DOM에 렌더링되었을 때 ready로 설정
      setTimeout(() => {
        isMapReady.value = true
      }, 300)
    }
  },
)

const fetchPlans = async () => {
  try {
    const { data } = await userAi.get('/api/v1/plans/me')
    plans.value = data.data.result
  } catch (e) {
    console.error('계획 목록 조회 실패:', e)
  }
}

// 상세 불러오기
const loadPlanDetail = async (id) => {
  try {
    const { data } = await userAi.get(`/api/v1/plans/me/${id}`)
    const planData = data.data.result

    plan.title = planData.title
    plan.desc = planData.desc

    plan.paths = await Promise.all(
      planData.paths.map(async (p) => {
        try {
          const { data } = await userAi.get(`/api/v1/attractions/detail/${p.attractionsNo}`)
          const detail = data.data.result
          console.log(detail)
          console.log('📍', detail.title, detail.latitude, detail.longitude)
          return {
            ...p,
            attraction: {
              no: p.attractionsNo,
              title: p.attractionsTitle,
              firstImage1: detail.firstImage1,
              firstImage2: detail.firstImage2,
              addr1: detail.addr1,
              latitude: detail.latitude,
              longitude: detail.longitude,
            },
          }
        } catch (e) {
          console.warn(`명소 ${p.attractionsNo} 상세 조회 실패`, e)
          return {
            ...p,
            attraction: {
              no: p.attractionsNo,
              title: p.attractionsTitle,
              firstImage1: '',
              firstImage2: '',
              addr1: '',
              latitude: '',
              longitude: '',
            },
          }
        }
      }),
    )

    currentPlanId.value = id
  } catch (e) {
    console.error('계획 불러오기 실패:', e)
  }
}

const createNewPlan = async () => {
  try {
    const { data } = await userAi.post('/api/v1/plans/me')
    const newPlan = data.data.result

    plan.title = ''
    plan.desc = ''
    plan.paths = []
    currentPlanId.value = newPlan.id
    fetchPlans()
  } catch (e) {
    console.error('계획 생성 실패:', e)
  }
}

// 계획 삭제
const deletePlan = async (id) => {
  if (!confirm('정말 삭제하시겠습니까?')) return
  await userAi.delete(`/api/v1/plans/me/${id}`)
  if (currentPlanId.value === id) {
    currentPlanId.value = null
    plan.title = ''
    plan.desc = ''
    plan.paths = []
  }
  fetchPlans()
}

const savePlan = async () => {
  console.log(plan.paths)
  if (!canSavePlan.value || currentPlanId.value === null) return

  const convertedPaths = plan.paths.map((p, idx) => ({
    id: 0, // 수정이면 pathId 필요, 신규면 0 또는 생략 가능
    planId: currentPlanId.value,
    order: idx + 1,
    attractionsNo: p.attraction.no,
    attractionsTitle: p.attraction.title,
    desc: p.desc || '',
  }))
  console.log('converted path:', convertedPaths)

  try {
    const payload = {
      id: currentPlanId.value,
      title: plan.title,
      desc: plan.desc,
      paths: convertedPaths,
      isPlanDirty: true,
      isPathsDirty: true,
    }

    await userAi.patch(`/api/v1/plans/me/${currentPlanId.value}`, payload)

    alert('여행 계획이 저장되었습니다!')
    fetchPlans()
  } catch (e) {
    console.error('계획 저장 실패:', e)
  }
}

// 상태 관리
const sidos = ref([])

const loadSidos = async () => {
  try {
    const { data } = await userAi.get('/api/v1/sidos/list')
    sidos.value = data.data.result
    console.log('sidos:', sidos.value)
  } catch (e) {
    console.error('시도 조회 실패:', e)
  }
}

const planGuguns = ref([])
const planSearchKeyword = ref('')
const planSearchResults = ref([])
const planLoading = ref(false)

const planFilters = reactive({
  sidoCode: '',
  gugunCode: '',
})

// 계산된 속성
const canSavePlan = computed(() => {
  return plan.title.trim() !== '' && plan.paths.length > 0
})

// 메서드
const searchPlanAttractions = async () => {
  if (!planFilters.sidoCode) {
    alert('지역을 선택해주세요.')
    return
  }

  const contentType = 0 // 모든 콘텐츠 타입

  // 빈 문자열로 오는 경우 0으로 치환 (해당 지역의 모든 명소)
  if (planFilters.gugunCode === '') planFilters.gugunCode = 0

  planLoading.value = true
  try {
    const { data } = await userAi.get(
      `/api/v1/attractions/list/${planFilters.sidoCode}/${planFilters.gugunCode}/${contentType}`,
    )
    planSearchResults.value = data.data.result
  } catch (e) {
    console.error('명소 검색 실패:', e)
    planSearchResults.value = []
  } finally {
    planLoading.value = false
  }
}

const onPlanSidoChange = () => {
  planFilters.gugunCode = ''
  loadPlanGuguns()
}

const loadPlanGuguns = async () => {
  if (!planFilters.sidoCode) {
    planGuguns.value = []
    return
  }

  try {
    const { data } = await userAi.get(`/api/v1/guguns/${planFilters.sidoCode}`)
    planGuguns.value = data.data.result
  } catch (e) {
    console.error('구군 조회 실패:', e)
  }
}

const addAttractionToPlan = (attraction) => {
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

const moveUp = (index) => {
  if (index > 0) {
    const temp = plan.paths[index]
    plan.paths.splice(index, 1)
    plan.paths.splice(index - 1, 0, temp)
  }
}

const moveDown = (index) => {
  if (index < plan.paths.length - 1) {
    const temp = plan.paths[index]
    plan.paths.splice(index, 1)
    plan.paths.splice(index + 1, 0, temp)
  }
}
</script>

<style scoped>
.plan-create-container {
  display: grid;
  grid-template-columns: 1fr;
  transition: grid-template-columns 0.5s ease;
  gap: 2rem;
}
.plan-create-container.active {
  grid-template-columns: 250px 1fr;
}

.search-plan-container {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
}

.slide-fade-enter-active,
.slide-fade-leave-active {
  transition: all 0.5s ease;
}
.slide-fade-enter-from,
.slide-fade-leave-to {
  opacity: 0;
  transform: translateX(20px);
}

.plan-list.card,
.search-panel.card,
.plan-panel.card {
  padding: 2rem;
  background-color: white;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
}

.panel-title {
  font-size: 1.5rem;
  margin-bottom: 1.25rem;
  font-weight: bold;
  color: var(--text-dark);
  border-bottom: 2px solid var(--primary);
  padding-bottom: 0.5rem;
}

.plan-list-items {
  margin-top: 1rem;
  list-style: none;
  padding: 0;
}

.plan-list-items li {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.75rem 1rem;
  border-bottom: 1px solid var(--border);
  cursor: pointer;
  transition: background-color 0.3s;
}
.plan-list-items li:hover {
  background-color: var(--primary-bg);
}
.plan-list-items li.selected {
  background-color: var(--primary-light);
  font-weight: bold;
  color: var(--primary);
}
.plan-title {
  flex: 1;
}
.btn-move,
.btn-remove {
  background: none;
  border: none;
  font-size: 1rem;
  color: #c0392b;
  cursor: pointer;
}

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
  width: 80vw;
  height: 60vh;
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
</style>
