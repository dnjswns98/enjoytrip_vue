<template>
  <div class="privacy-page">
    <div class="container">
      <div class="privacy-container card">
        <h1 class="page-title">개인정보 처리방침</h1>

        <div class="privacy-content">
          <h2>1. 개인정보의 수집 및 이용 목적</h2>
          <p>
            MyTrip(이하 "회사"라 함)은 다음의 목적을 위하여 개인정보를 처리합니다. 처리하고 있는
            개인정보는 다음의 목적 이외의 용도로는 이용되지 않으며, 이용 목적이 변경되는 경우에는
            개인정보 보호법 제18조에 따라 별도의 동의를 받는 등 필요한 조치를 이행할 예정입니다.
          </p>
          <ol>
            <li>
              회원 가입 및 관리: 회원 가입의사 확인, 회원제 서비스 제공에 따른 본인 식별·인증,
              회원자격 유지·관리, 서비스 부정이용 방지, 각종 고지·통지 등을 목적으로 개인정보를
              처리합니다.
            </li>
            <li>
              서비스 제공: 여행 정보 제공, 여행 계획 서비스, 콘텐츠 제공 등을 목적으로 개인정보를
              처리합니다.
            </li>
            <li>
              마케팅 및 광고에의 활용: 신규 서비스 개발 및 맞춤 서비스 제공, 이벤트 및 광고성 정보
              제공 및 참여기회 제공, 서비스의 유효성 확인, 접속빈도 파악 또는 회원의 서비스 이용에
              대한 통계 등을 목적으로 개인정보를 처리합니다.
            </li>
          </ol>

          <h2>2. 수집하는 개인정보의 항목</h2>
          <p>
            회사는 회원가입, 상담, 서비스 신청 등을 위해 아래와 같은 개인정보를 수집하고 있습니다.
          </p>
          <ul>
            <li>필수항목: 이름, 닉네임, 이메일, 비밀번호</li>
            <li>선택항목: 프로필 이미지, 관심 여행지</li>
            <li>자동수집항목: IP 주소, 쿠키, 방문 일시, 서비스 이용 기록, 기기정보</li>
          </ul>

          <h2>3. 개인정보의 보유 및 이용기간</h2>
          <p>
            회사는 법령에 따른 개인정보 보유·이용기간 또는 정보주체로부터 개인정보를 수집 시에
            동의받은 개인정보 보유·이용기간 내에서 개인정보를 처리·보유합니다.
          </p>
          <ul>
            <li>회원가입 정보: 회원탈퇴 시까지</li>
            <li>
              관련 법령에 의한 정보보유: 관계 법령의 규정에 의하여 보존할 필요가 있는 경우 회사는
              관계 법령에서 정한 일정한 기간 동안 회원정보를 보관합니다.
            </li>
          </ul>

          <!-- 추가 개인정보 처리방침 내용 -->
        </div>

        <div class="privacy-actions">
          <button @click="goBack" to="/register" class="btn btn-primary">돌아가기</button>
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
.privacy-page {
  padding: 4rem 0;
  background-color: var(--background);
}

.privacy-container {
  padding: 2.5rem;
  max-width: 800px;
  margin: 0 auto;
}

.page-title {
  text-align: center;
  margin-bottom: 2rem;
}

.privacy-content {
  margin-bottom: 2rem;
}

.privacy-content h2 {
  font-size: 1.5rem;
  margin: 1.5rem 0 1rem;
  color: var(--primary-dark);
}

.privacy-content p,
.privacy-content ol,
.privacy-content ul {
  margin-bottom: 1.5rem;
  line-height: 1.7;
  color: var(--text-medium);
}

.privacy-content ol,
.privacy-content ul {
  padding-left: 1.5rem;
}

.privacy-content li {
  margin-bottom: 0.5rem;
}

.privacy-actions {
  text-align: center;
  margin-top: 2rem;
}
</style>
