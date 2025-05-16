<template>
  <div>
    <div id="map" class="map-container" ref="mapContainer"></div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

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

const initMap = () => {
  const options = {
    center: new window.kakao.maps.LatLng(33.450701, 126.570667), // 지도의 중심좌표
    level: 3, // 지도의 확대 레벨
  }

  // 지도 생성
  map = new window.kakao.maps.Map(mapContainer.value, options)

  // 지도 크기 재설정 (지도가 보이지 않는 문제 해결을 위해)
  window.setTimeout(() => {
    map.relayout()
  }, 300)

  // 마커 생성 예시
  const markerPosition = new window.kakao.maps.LatLng(33.450701, 126.570667)
  const marker = new window.kakao.maps.Marker({
    position: markerPosition,
  })
  marker.setMap(map)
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
</style>
