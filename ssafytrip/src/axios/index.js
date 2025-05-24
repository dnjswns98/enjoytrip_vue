// index.js
import axios from 'axios'
import { useUserStore } from '@/store/user'

const userAi = axios.create({
  baseURL: 'http://localhost:8080',
  timeout: 3000,
})

userAi.interceptors.request.use(
  async (config) => {
    console.log('[요청 발신]: ', config.method, config.url, config.data)
    handleTask(true)
    // TODO: 01-2. token이 필요한 요청에는 authentication header를 추가해보자.
    const userStore = useUserStore()

    if (userStore.tokens?.accessToken) {
      config.headers['Authorization'] = `Bearer ${userStore.tokens.accessToken}`
    }
    return config
  },
  (error) => {
    console.log('[요청 실패]: ', error)
    return Promise.reject(error)
  },
)

userAi.interceptors.response.use(
  (response) => {
    console.log('[응답 수신 1]: ', response.status, response.data)
    handleTask(false)
    return response
  },
  async (error) => {
    console.log('[오류 수신 1]: ', error)
    handleTask(false)
    // TODO: 03. 401 상태 코드에 대해 따른 동작을 처리해주자.

    if (error.status === 401 && error.response?.data.message === 'TOKEN_ERROR') {
      console.log('access tokens 만료')
      const originalRequest = error.config

      const userStore = useUserStore()
      try {
        await userStore.refresh()
        return userAi(originalRequest)
      } catch (e) {
        console.log('refresh token 만료', e.name)
        alert('refresh까지 만료, 로그아웃 합니다.')
        userStore.logout()
      }
    }

    return Promise.reject(error)
  },
)

const userAiNoAuth = axios.create({
  baseURL: 'http://localhost:8080',
  timeout: 3000,
})

userAiNoAuth.interceptors.request.use(
  async (config) => {
    console.log('[요청 발신]: ', config.method, config.url, config.data)
    handleTask(true)
    return config
  },
  (error) => {
    console.log('[요청 실패]: ', error)
    handleTask(false)
    return Promise.reject(error)
  },
)

userAiNoAuth.interceptors.response.use(
  (response) => {
    console.log('[응답 수신 2]: ', response.status, response.data)
    handleTask(false)
    return response
  },
  async (error) => {
    console.log('[오류 수신 2]: ', error)
    handleTask(false)
    return Promise.reject(error)
  },
)
import { useCommonStore } from '@/store/common'
const handleTask = (add) => {
  const commonStore = useCommonStore()
  if (add) {
    commonStore.addTask()
  } else {
    commonStore.removeTask()
  }
}
export { userAi, userAiNoAuth }
