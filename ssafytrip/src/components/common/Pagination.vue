<template>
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
</template>

<script setup>
import { computed, defineProps, defineEmits } from 'vue'

const props = defineProps({
  currentPage: {
    type: Number,
    required: true,
  },
  totalPages: {
    type: Number,
    required: true,
  },
  maxVisiblePages: {
    type: Number,
    default: 5,
  },
})

const emit = defineEmits(['page-change'])

const paginationRange = computed(() => {
  const range = []
  const maxVisiblePages = props.maxVisiblePages
  const startPage = Math.max(1, props.currentPage - Math.floor(maxVisiblePages / 2))
  const endPage = Math.min(props.totalPages, startPage + maxVisiblePages - 1)

  for (let i = startPage; i <= endPage; i++) {
    range.push(i)
  }

  return range
})

const changePage = (page) => {
  if (page < 1 || page > props.totalPages) return
  emit('page-change', page)
}
</script>

<style scoped>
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
</style>
