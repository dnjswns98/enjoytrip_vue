<template>
  <div class="map-wrapper">
    <div id="map" class="map-container" ref="mapContainer"></div>
    <button class="expand-btn" @click="emit('expand')">🔍 확대</button>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'

const emit = defineEmits(['expand'])

const props = defineProps({
  paths: {
    type: Array,
    default: () => [],
  },
  showMarkers: {
    type: Boolean,
    default: false,
  },
  showPolyline: {
    type: Boolean,
    default: false,
  },
})

let markers = []
let polyline = null
const mapContainer = ref(null)
let map = null

onMounted(() => {
  // 카카오맵 API가 로드되었는지 확인
  if (window.kakao && window.kakao.maps) {
    initMap()

    // 윈도우 리사이즈 이벤트에 맵 리사이즈 함수 연결
    window.addEventListener('resize', handleResize)
  } else {
    console.error('카카오맵 API가 로드되지 않았습니다.')
  }
})

watch(
  () => props.paths,
  () => {
    if (props.showMarkers || props.showPolyline) drawPaths()
  },
  { deep: true },
)

const initMap = () => {
  map = new window.kakao.maps.Map(mapContainer.value, {
    center: new window.kakao.maps.LatLng(36.1071567, 128.4162316),
    level: 3,
  })
  setTimeout(() => map.relayout(), 300)
  drawPaths()
}

const getBoundsLevel = (bounds) => {
  const sw = bounds.getSouthWest()
  const ne = bounds.getNorthEast()
  const latDiff = Math.abs(ne.getLat() - sw.getLat())
  const lngDiff = Math.abs(ne.getLng() - sw.getLng())
  const maxDiff = Math.max(latDiff, lngDiff)

  if (maxDiff < 0.01) return 3
  if (maxDiff < 0.02) return 4
  if (maxDiff < 0.04) return 5
  if (maxDiff < 0.08) return 6
  return 9
}

const drawPaths = () => {
  if (!map || props.paths.length === 0) return

  const linePath = []
  const bounds = new kakao.maps.LatLngBounds()

  // 기존 마커 제거
  markers.forEach((marker) => marker.setMap(null))
  markers = []

  props.paths.forEach((path, idx) => {
    const { latitude, longitude, title } = path.attraction || {}
    if (!latitude || !longitude) return

    const position = new kakao.maps.LatLng(latitude, longitude)
    bounds.extend(position)
    linePath.push(position)

    if (props.showMarkers) {
      const markerHtml = `
        <div class="custom-marker">
          <span>${idx + 1}</span>
        </div>
      `

      const overlay = new kakao.maps.CustomOverlay({
        position,
        content: markerHtml,
        yAnchor: 1,
      })

      overlay.setMap(map)
      markers.push(overlay)
    }
  })

  if (props.showPolyline && linePath.length > 1) {
    const polyline = new kakao.maps.Polyline({
      path: linePath,
      strokeWeight: 3,
      strokeColor: '#4A90E2',
      strokeOpacity: 0.8,
      strokeStyle: 'dash',
    })
    polyline.setMap(map)
  }

  if (!bounds.isEmpty()) {
    // 확대 레벨 먼저 계산
    const level = getBoundsLevel(bounds)

    // 중심은 무조건 첫 번째 명소
    const first = props.paths[0]?.attraction
    if (first?.latitude && first?.longitude) {
      const center = new kakao.maps.LatLng(first.latitude, first.longitude)
      map.setCenter(center)
    }

    // 그리고 확대 레벨 설정
    map.setLevel(level)
  }
}

// 윈도우 크기 변경 시 지도 크기 재조정
const handleResize = () => {
  if (map) {
    setTimeout(() => {
      map.relayout()
    }, 100)
  }
}
</script>

<style scoped>
.map-container {
  width: 100%;
  height: 100%;
  min-height: 600px; /* 최소 높이 증가 */
  position: relative;
  z-index: 1;
}

.number-label {
  background: #4a90e2;
  color: white;
  border-radius: 50%;
  padding: 4px 8px;
  font-weight: bold;
  font-size: 14px;
  text-align: center;
  box-shadow: 0 0 4px rgba(0, 0, 0, 0.3);
}

.map-wrapper {
  position: relative;
}
.expand-btn {
  position: absolute;
  top: 10px;
  right: 10px;
  z-index: 10;
  padding: 6px 10px;
  background: #4a90e2;
  color: white;
  border: none;
  border-radius: 4px;
  font-weight: bold;
  cursor: pointer;
}
</style>

<style>
.custom-marker {
  background: #4a90e2;
  color: white;
  border-radius: 50%;
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
  font-size: 16px;
  border: 2px solid white;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.3);
  text-align: center;
}
</style>
