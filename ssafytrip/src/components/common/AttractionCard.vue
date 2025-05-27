<template>
  <div class="attraction-card card" @click="$emit('view-detail', attraction.no)">
    <div class="attraction-image">
      <img :src="imageUrl" :alt="attraction.title" />
      <div class="attraction-type-badge">
        {{ typeName }}
      </div>
    </div>
    <div class="attraction-content">
      <div class="attraction-location">
        <span class="location-icon">📍</span>
        {{ attraction.addr1 || attraction.addr2 || '주소 정보 없음' }}
      </div>
      <p class="attraction-address">{{ attraction.addr2 || '' }}</p>
      <h3>{{ attraction.title }}</h3>
      <p class="attraction-description">
        {{ truncatedDescription }}
      </p>
      <div class="attraction-footer">
        <button @click.stop="$emit('view-detail', attraction.no)" class="btn btn-primary btn-sm">
          자세히 보기
        </button>
        <div class="attraction-rating">
          <span class="star">★</span>
          <span>{{ getRating(attraction.no) }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, defineProps, defineEmits } from 'vue'

const props = defineProps({
  attraction: {
    type: Object,
    required: true,
  },
  contentTypes: {
    type: Array,
    default: () => [],
  },
  sidos: {
    type: Array,
    default: () => [],
  },
  guguns: {
    type: Array,
    default: () => [],
  },
  maxDescriptionLength: {
    type: Number,
    default: 100,
  },
  getRating: {
    type: Function,
    required: true,
  },
})

const imageUrl = computed(() => {
  return props.attraction.firstImage1 || props.attraction.firstImage2 || defaultImage
})

defineEmits(['view-detail'])

const defaultImage = '/placeholder.svg?height=200&width=300'

const typeName = computed(() => {
  // console.log(props.contentTypes)
  // console.log(props.attraction)

  const type = props.contentTypes.find((t) => t.contentTypeId === props.attraction.contentTypeId)
  return type ? type.contentTypeName : '기타'
})

const locationName = computed(() => {
  const sido = props.sidos.find((s) => s.sido_code === props.attraction.area_code)
  const gugun = props.guguns.find((g) => g.gugun_code === props.attraction.si_gun_gu_code)

  if (sido && gugun) {
    return `${sido.sido_name} ${gugun.gugun_name}`
  } else if (sido) {
    return sido.sido_name
  }
  return '위치 정보 없음'
})

const truncatedDescription = computed(() => {
  const desc = props.attraction.overview
  if (!desc || desc.trim() === '') return '설명 정보가 없습니다.'
  return desc.length > props.maxDescriptionLength
    ? desc.substring(0, props.maxDescriptionLength) + '...'
    : desc
})
</script>

<style scoped>
.attraction-card {
  height: 100%;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  transition:
    transform 0.3s ease,
    box-shadow 0.3s ease;
  cursor: pointer;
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

.attraction-content h3 {
  font-size: 1.1rem;
  margin-bottom: 0.75rem;
  color: var(--text-dark);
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

.btn-sm {
  padding: 0.35rem 0.75rem;
  font-size: 0.85rem;
}
</style>
