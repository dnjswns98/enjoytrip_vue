<template>
  <div class="auth-background">
    <div class="container">
      <div class="auth-container">
        <div class="auth-card card">
          <div class="auth-header">
            <h1>{{ title }}</h1>
            <p>{{ subtitle }}</p>
          </div>

          <slot></slot>

          <div class="auth-footer">
            <slot name="footer"></slot>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { defineProps } from 'vue'

defineProps({
  title: {
    type: String,
    required: true,
  },
  subtitle: {
    type: String,
    default: '',
  },
})
</script>

<style scoped>
.auth-background {
  background: linear-gradient(135deg, var(--primary-light), var(--primary));
  padding: 5rem 0;
  min-height: 100%;
}

.auth-container {
  max-width: 450px;
  margin: 0 auto;
}

.auth-card {
  padding: 2.5rem;
  background-color: white;
  border-radius: 12px;
  box-shadow: 0 15px 30px rgba(0, 0, 0, 0.1);
}

.auth-header {
  text-align: center;
  margin-bottom: 2.5rem;
}

.auth-header h1 {
  font-size: 2rem;
  margin-bottom: 0.75rem;
  color: var(--text-dark);
}

.auth-header p {
  color: var(--text-medium);
}

.auth-footer {
  text-align: center;
  color: var(--text-medium);
  margin-top: 1.5rem;
}

@media (max-width: 768px) {
  .auth-background {
    padding: 3rem 1rem;
  }

  .auth-card {
    padding: 2rem 1.5rem;
  }

  .auth-header h1 {
    font-size: 1.75rem;
  }
}
</style>
