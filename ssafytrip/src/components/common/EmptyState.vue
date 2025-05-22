<template>
  <div class="no-results">
    <div class="no-results-icon">{{ icon }}</div>
    <p>{{ message }}</p>
    <p v-if="subMessage" class="no-results-sub">{{ subMessage }}</p>
    <slot></slot>
  </div>
</template>

<script setup>
import { defineProps } from 'vue'

defineProps({
  icon: {
    type: String,
    default: '🔍',
  },
  message: {
    type: String,
    default: '검색 결과가 없습니다.',
  },
  subMessage: {
    type: String,
    default: '다른 검색어나 필터를 사용해보세요.',
  },
})
</script>

<style scoped>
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
</style>
