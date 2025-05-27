<template>
  <div class="map-wrapper">
    <div id="map" class="map-container" ref="mapContainer"></div>
    <button v-if="!isExpanded" class="expand-btn" @click="$emit('expand')">🔍 확대</button>
  </div>
</template>

<script setup>
import { ref, watch, onMounted } from 'vue'

const emit = defineEmits(['expand', 'marker-click'])

const props = defineProps({
  paths: Array,
  showMarkers: Boolean,
  showPolyline: Boolean,
  isExpanded: Boolean,
  selectedAttraction: Object,
  center: Object,
})

const mapContainer = ref(null)
let map = null
let markers = []
let polyline = null
let infowindow = null

onMounted(() => {
  console.log('지도 중심 좌표:', props.center)
  if (window.kakao && window.kakao.maps) {
    initMap()
    window.addEventListener('resize', handleResize)
  } else {
    console.error('카카오맵 API 로드 실패')
  }
})

watch(
  () => props.paths,
  (newPaths) => {
    if (!map || !Array.isArray(newPaths) || newPaths.length === 0) return
    drawPaths()
  },
  { deep: true, immediate: true },
)

// watch(
//   () => props.center,
//   (newCenter) => {
//     if (newCenter && map) {
//       const latlng = new kakao.maps.LatLng(newCenter.lat, newCenter.lng)
//       map.setCenter(latlng)
//     }
//   },
//   { immediate: true },
// )

// watch(
//   () => props.selectedAttraction,
//   () => {
//     if (props.selectedAttraction && map) {
//       const latlng = new kakao.maps.LatLng(
//         props.selectedAttraction.latitude,
//         props.selectedAttraction.longitude,
//       )

//       map.setCenter(latlng)
//       map.setLevel(3)
//     }
//   },
// )

const initMap = () => {
  map = new kakao.maps.Map(mapContainer.value, {
    center: new kakao.maps.LatLng(36.1071567, 128.4162316),
    level: 3,
  })

  setTimeout(() => map.relayout(), 300)

  // ✅ paths가 존재하면 첫 번째 명소 기준으로 초기 중심 설정
  if (props.paths?.length > 0) {
    const first = props.paths[0]?.attraction
    if (first?.latitude && first?.longitude) {
      const center = new kakao.maps.LatLng(first.latitude, first.longitude)
      map.setCenter(center)
      map.setLevel(3)
    }
  }

  drawPaths()
}

const drawPaths = () => {
  if (!map || !Array.isArray(props.paths) || props.paths.length === 0) return

  const bounds = new kakao.maps.LatLngBounds()
  const linePath = []

  markers.forEach((m) => m.setMap(null))
  if (polyline) polyline.setMap(null)
  markers = []

  props.paths.forEach((path, idx) => {
    const attr = path.attraction
    if (!attr || !attr.latitude || !attr.longitude) return

    const pos = new kakao.maps.LatLng(attr.latitude, attr.longitude)
    bounds.extend(pos)
    linePath.push(pos)

    if (props.showMarkers) {
      if (props.paths.length > 1) {
        const markerId = `marker-${idx}`

        const markerHtml = `
          <div id="${markerId}" class="custom-marker" style="cursor:pointer;">
            <span>${idx + 1}</span>
          </div>
          `

        const overlay = new kakao.maps.CustomOverlay({
          position: pos,
          content: markerHtml,
          yAnchor: 1,
        })

        overlay.setMap(map)
        markers.push(overlay)

        setTimeout(() => {
          const el = document.getElementById(markerId)
          if (el) {
            el.addEventListener('click', () => {
              emit('click-marker', attr)
            })
          }
        }, 0)
      } else {
        const marker = new kakao.maps.Marker({
          position: pos,
          map,
        })

        kakao.maps.event.addListener(marker, 'click', () => {
          emit('click-marker', attr)
        })

        kakao.maps.event.addListener(marker, 'mouseover', () => {
          if (infowindow) infowindow.close()
          infowindow = new kakao.maps.InfoWindow({
            content: `<div style="padding:5px; font-size:14px">${attr.title}</div>`,
          })
          infowindow.open(map, marker)
        })

        kakao.maps.event.addListener(marker, 'mouseout', () => {
          if (infowindow) infowindow.close()
        })

        markers.push(marker)
      }
    }
  })

  if (props.showPolyline && linePath.length > 1) {
    polyline = new kakao.maps.Polyline({
      path: linePath,
      strokeWeight: 3,
      strokeColor: '#4A90E2',
      strokeOpacity: 0.8,
      strokeStyle: 'dash',
    })
    polyline.setMap(map)
  }

  if (!bounds.isEmpty()) {
    if (props.paths.length === 1) {
      // 단일 명소인 경우는 해당 명소 중심으로
      const first = props.paths[0]?.attraction
      if (first?.latitude && first?.longitude) {
        const center = new kakao.maps.LatLng(first.latitude, first.longitude)
        map.setCenter(center)
        map.setLevel(3)
      }
    } else {
      // 여러 명소일 땐 전체 bounds 기준
      map.setBounds(bounds)
    }
  }
}

const handleResize = () => {
  if (map) setTimeout(() => map.relayout(), 100)
}
</script>

<style scoped>
.map-container {
  width: 100%;
  height: 100%;
  min-height: 1500px;
}
.map-wrapper {
  position: relative;
  background-color: white;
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
  background-color: #4a90e2;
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
  pointer-events: auto;
  transition: transform 0.2s;
}

.custom-marker:hover {
  transform: scale(1.1);
}
</style>
