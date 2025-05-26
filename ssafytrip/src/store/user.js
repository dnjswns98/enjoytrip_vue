import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import router from '@/router'
import { jwtDecode } from 'jwt-decode'
import { userAi } from '@/axios'
export const useUserStore = defineStore(
  'user',
  () => {
    const _isLoggedIn = ref(false)
    const _loginUser = ref({})

    const isLoggedIn = computed(() => _isLoggedIn.value)
    const loginUser = computed(() => _loginUser.value)

    const login = async ({ email, password }) => {
      // TODO: 02-1. memberAi를 통해서 로그인 하고 token을 처리해보자.
      const response = await userAi({
        url: '/api/auth/login',
        method: 'post',
        data: { email, password },
        headers: {
          'Content-Type': 'application/json',
        },
      })
      //  서버의 응답을 이용해 _isLoggedIn, _loginUser, _tokens 정보를 갱신한다.
      _tokens.value = response.data.data
      _isLoggedIn.value = true
      const decoded = jwtDecode(_tokens.value.accessToken)
      _loginUser.value = {
        name: decoded.name,
        email: decoded.email,
        role: decoded.role,
        nickName: decoded.nickName,
        uid: decoded.uid,
      }
      console.log(_loginUser.value)
      resetTokenTime()
    }

    const logout = async () => {
      // TODO: 02-2. logout 처리해보자.
      //  목적은 refresh token 전송. 이미 access token은 만료되었을 수도 있으므로 검증은 패스
      //   try {
      //     _tokens.value.accessToken = null // 토큰 검증은 통과
      //     await userAi({
      //       url: '/auth/logout',
      //       method: 'post',
      //       headers: {
      //         'Refresh-Token': _tokens.value.refreshToken,
      //       },
      //     })
      //   } finally {
      //     _loginUser.value = {}
      //     _isLoggedIn.value = false
      //     _tokens.value = {}
      //     router.push({ name: 'Home' })
      //   }
      _tokens.value = {}
      _isLoggedIn.value = false
      _loginUser.value = {}
      router.replace('/')
    }

    // TODO: 01-1. _tokens를 선언하고 getter를 제공하자.
    const _tokens = ref({})
    const tokens = computed(() => _tokens.value)

    // TODO: 02-3. refresh를 호출해서 새로운 token을 받아온다.
    const refresh = async () => {
      _tokens.value.accessToken = null // 토큰 검증은 통과
      const response = await userAi({
        url: '/api/auth/refresh',
        method: 'post',
        headers: {
          'Refresh-Token': _tokens.value.refreshToken,
        },
      })
      _tokens.value = response.data.data
      resetTokenTime()
    }

    // token의 만료 상태를 확인하기 위한 부분----------
    const tokenTime = ref(0)
    let intervalId
    const resetTokenTime = () => {
      window.clearInterval(intervalId)
      tokenTime.value = 0
      intervalId = setInterval(() => {
        tokenTime.value++
      }, 1000)
    }

    const tokenStatus = computed(() => {
      if (!_tokens.value.refreshToken) {
        window.clearInterval(intervalId)
        tokenTime.value = 0
        return '로그아웃 상태'
      }
      if (tokenTime.value > 172800) {
        return 'refresh token 만료'
      } else if (tokenTime.value > 86400) {
        return 'access token 만료'
      } else {
        return 'token 유효'
      }
    })
    // token의 만료 상태를 확인하기 위한 부분----------

    // TODO: 공개할 기능들을 등록해주자.
    return {
      isLoggedIn,
      loginUser,
      login,
      logout,
      _isLoggedIn,
      _loginUser,
      tokens,
      _tokens,
      refresh,
      tokenTime,
      tokenStatus,
    }
  },
  {
    persist: { storage: sessionStorage },
  },
)
