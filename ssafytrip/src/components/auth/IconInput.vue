<template>
  <div class="form-group">
    <label :for="id">{{ label }}</label>

    <!-- 성별 select -->
    <div v-if="type === 'select'" class="input-with-icon">
      <span class="input-icon">{{ icon }}</span>
      <select
        :id="id"
        :value="modelValue"
        @change="$emit('update:modelValue', $event.target.value)"
        class="input-styled"
        :required="required"
      >
        <option value="" disabled selected>성별을 선택하세요</option>
        <option value="0">남</option>
        <option value="1">여</option>
      </select>
    </div>

    <!-- 일반 input -->
    <div v-else class="input-with-icon">
      <span class="input-icon">{{ icon }}</span>
      <input
        :type="type"
        :id="id"
        :value="modelValue"
        @input="handleInput"
        :placeholder="placeholder"
        class="input-styled"
        :required="required"
      />
    </div>
  </div>
</template>

<script setup>
defineProps({
  id: String,
  label: String,
  icon: String,
  type: { type: String, default: 'text' },
  modelValue: String,
  placeholder: String,
  required: Boolean,
})
const emit = defineEmits(['update:modelValue', 'input']) // 'input' 추가

const handleInput = (event) => {
  emit('update:modelValue', event.target.value)
  emit('input', event) // 이게 꼭 필요!
}
</script>

<style scoped>
.form-group {
  margin-bottom: 1.5rem;
}
.form-group label {
  display: block;
  margin-bottom: 0.5rem;
  font-weight: 500;
  color: var(--text-dark);
}
.input-with-icon {
  position: relative;
}
.input-icon {
  position: absolute;
  left: 1rem;
  top: 50%;
  transform: translateY(-50%);
  color: var(--text-medium);
  font-size: 1.1rem;
}
.input-styled {
  width: 100%;
  padding: 0.75rem;
  padding-left: 2.5rem;
  border: 1px solid var(--border);
  border-radius: 8px;
  transition: all 0.3s ease;
  appearance: none;
}
.input-styled:focus {
  border-color: var(--primary);
  box-shadow: 0 0 0 3px var(--primary-light);
  outline: none;
}
</style>
