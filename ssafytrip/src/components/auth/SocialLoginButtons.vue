<template>
  <div class="social-login">
    <button
      v-for="provider in providers"
      :key="provider.name"
      class="btn btn-outline btn-block social-btn"
      @click="handleSocialLogin(provider.name)"
    >
      <img :src="provider.iconUrl" :alt="provider.name" />
      {{ provider.text }}
    </button>
  </div>
</template>

<script setup>
import { defineProps, defineEmits } from 'vue'

const emit = defineEmits(['social-login'])

const providers = [
  {
    name: 'google',
    text: 'Google로 로그인',
    iconUrl: 'https://upload.wikimedia.org/wikipedia/commons/5/53/Google_%22G%22_Logo.svg',
  },
  {
    name: 'kakao',
    text: '카카오로 로그인',
    iconUrl:
      'https://developers.kakao.com/assets/img/about/logos/kakaolink/kakaolink_btn_medium.png',
  },
]

const handleSocialLogin = (provider) => {
  emit('social-login', provider)
}
</script>

<style scoped>
.social-login {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-bottom: 2rem;
}

.social-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  transition: all 0.3s ease;
}

.social-btn:hover {
  transform: translateY(-3px);
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
}

.social-btn img {
  width: 24px;
  height: 24px;
}
</style>
