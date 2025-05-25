<template>
  <div class="terms-page">
    <div class="container">
      <div class="terms-container card">
        <h1 class="page-title">이용약관</h1>

        <div class="terms-content">
          <h2>제 1 조 (목적)</h2>
          <p>
            이 약관은 MyTrip(이하 "회사"라 함)이 제공하는 서비스의 이용조건 및 절차, 회사와 회원
            간의 권리, 의무, 책임사항과 기타 필요한 사항을 규정함을 목적으로 합니다.
          </p>

          <h2>제 2 조 (용어의 정의)</h2>
          <p>이 약관에서 사용하는 용어의 정의는 다음과 같습니다.</p>
          <ol>
            <li>"서비스"란 회사가 제공하는 여행 정보 제공 및 여행 계획 서비스를 의미합니다.</li>
            <li>
              "회원"이란 회사와 서비스 이용계약을 체결하고 회사가 제공하는 서비스를 이용하는 자를
              의미합니다.
            </li>
            <li>
              "아이디(ID)"란 회원의 식별과 서비스 이용을 위하여 회원이 설정하고 회사가 승인하는
              문자와 숫자의 조합을 의미합니다.
            </li>
            <li>
              "비밀번호"란 회원이 부여받은 아이디와 일치된 회원임을 확인하고 회원의 개인정보를
              보호하기 위해 회원 자신이 설정한 문자와 숫자의 조합을 의미합니다.
            </li>
          </ol>

          <h2>제 3 조 (약관의 효력 및 변경)</h2>
          <p>
            1. 이 약관은 서비스를 이용하고자 하는 모든 회원에게 적용됩니다.<br />
            2. 회사는 합리적인 사유가 있는 경우 약관을 변경할 수 있으며, 변경된 약관은 회사가
            제공하는 웹사이트에 공지함으로써 효력이 발생합니다.<br />
            3. 회원은 변경된 약관에 동의하지 않을 경우 회원 탈퇴를 요청할 수 있으며, 변경된 약관의
            효력 발생일 이후에도 서비스를 계속 이용할 경우 약관의 변경사항에 동의한 것으로
            간주됩니다.
          </p>

          <!-- 추가 약관 내용 -->
        </div>

        <div class="terms-actions">
          <button @click="goBack" class="btn btn-primary">돌아가기</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()

const goBack = () => {
  router.back() // 또는 router.go(-1)
}
</script>

<style scoped>
.terms-page {
  padding: 4rem 0;
  background-color: var(--background);
}

.terms-container {
  padding: 2.5rem;
  max-width: 800px;
  margin: 0 auto;
}

.page-title {
  text-align: center;
  margin-bottom: 2rem;
}

.terms-content {
  margin-bottom: 2rem;
}

.terms-content h2 {
  font-size: 1.5rem;
  margin: 1.5rem 0 1rem;
  color: var(--primary-dark);
}

.terms-content p,
.terms-content ol {
  margin-bottom: 1.5rem;
  line-height: 1.7;
  color: var(--text-medium);
}

.terms-content ol {
  padding-left: 1.5rem;
}

.terms-content li {
  margin-bottom: 0.5rem;
}

.terms-actions {
  text-align: center;
  margin-top: 2rem;
}
</style>
