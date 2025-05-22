<template>
  <div class="search-section card">
    <div class="search-filters">
      <div class="filter-group" v-for="filter in filters" :key="filter.id">
        <label :for="filter.id">{{ filter.label }}</label>
        <select
          :id="filter.id"
          v-model="modelValue[filter.name]"
          @change="filter.onChange ? filter.onChange() : null"
          :disabled="filter.disabled"
          class="select-styled"
        >
          <option value="">{{ filter.placeholder || '전체' }}</option>
          <option
            v-for="option in filter.options"
            :key="option[filter.optionValue]"
            :value="option[filter.optionValue]"
          >
            {{ option[filter.optionLabel] }}
          </option>
        </select>
      </div>
    </div>

    <div class="search-box">
      <div v-if="withIcon" class="input-with-icon">
        <span class="input-icon">🔍</span>
        <input
          type="text"
          v-model="searchText"
          :placeholder="searchPlaceholder"
          @keyup.enter="onSearch"
          class="input-styled"
        />
      </div>
      <input
        v-else
        type="text"
        v-model="searchText"
        :placeholder="searchPlaceholder"
        @keyup.enter="onSearch"
        class="input-styled"
      />
      <button class="btn btn-primary" @click="onSearch">
        <span class="search-icon">🔍</span>
        검색
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, defineProps, defineEmits, watch } from 'vue'

const props = defineProps({
  modelValue: {
    type: Object,
    required: true,
  },
  filters: {
    type: Array,
    required: true,
  },
  searchPlaceholder: {
    type: String,
    default: '검색어를 입력하세요...',
  },
  withIcon: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits(['update:modelValue', 'search'])

const searchText = ref('')

watch(
  () => props.modelValue.keyword,
  (newVal) => {
    searchText.value = newVal || ''
  },
)

const onSearch = () => {
  const updatedFilters = { ...props.modelValue, keyword: searchText.value }
  emit('update:modelValue', updatedFilters)
  emit('search')
}
</script>

<style scoped>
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

.input-with-icon {
  position: relative;
  flex: 1;
}

.input-icon {
  position: absolute;
  left: 1rem;
  top: 50%;
  transform: translateY(-50%);
  color: var(--text-medium);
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

.input-with-icon .input-styled {
  padding-left: 2.5rem;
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

@media (max-width: 768px) {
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
