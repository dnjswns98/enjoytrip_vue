<template>
  <footer class="footer">
    <div class="footer-top">
      <div class="container footer-container">
        <div class="footer-logo">
          <h2>MyTrip</h2>
          <p>당신의 여행을 더 특별하게</p>
          <div class="social-links">
            <a href="#" class="social-link">
              <div class="social-icon">F</div>
            </a>
            <a href="#" class="social-link">
              <div class="social-icon">T</div>
            </a>
            <a href="#" class="social-link">
              <div class="social-icon">I</div>
            </a>
            <a href="#" class="social-link">
              <div class="social-icon">Y</div>
            </a>
          </div>
        </div>
        <div class="footer-links">
          <div class="footer-section">
            <h3>서비스</h3>
            <ul>
              <li><RouterLink to="/attractions">명소 탐색</RouterLink></li>
              <li><RouterLink to="/plan-create">여행 계획</RouterLink></li>
              <li><RouterLink to="/board">여행 후기</RouterLink></li>
            </ul>
          </div>
          <div class="footer-section">
            <h3>고객지원</h3>
            <ul>
              <li><RouterLink to="/notice">공지사항</RouterLink></li>
              <!-- 여기 없음 -->
              <li><RouterLink to="/">자주 묻는 질문</RouterLink></li>
              <li><RouterLink to="/">문의하기</RouterLink></li>
              <!--  -->
            </ul>
          </div>
          <div class="footer-section">
            <h3>회사정보</h3>
            <ul>
              <ul>
                <li><RouterLink to="/about">회사 소개</RouterLink></li>
                <li><RouterLink to="/terms">이용약관</RouterLink></li>
                <li><RouterLink to="/privacy">개인정보처리방침</RouterLink></li>
              </ul>
            </ul>
          </div>
        </div>
        <div class="footer-newsletter">
          <h3>뉴스레터 구독</h3>
          <p>최신 여행 정보와 특별 혜택을 받아보세요</p>
          <div class="newsletter-form">
            <input type="email" placeholder="이메일 주소" />
            <button class="btn btn-primary">구독</button>
          </div>
        </div>
      </div>
    </div>
    <div class="footer-bottom">
      <div class="container">
        <p>&copy; 2025 MyTrip. All rights reserved.</p>
      </div>
    </div>
  </footer>
</template>

<script setup></script>

<style scoped>
.footer {
  background: linear-gradient(135deg, #e3f2fd, #bbdefb);
  color: var(--text-dark);
  margin-top: 3rem;
}

.footer-top {
  padding: 4rem 0 3rem;
}

.footer-container {
  display: grid;
  grid-template-columns: 1fr 2fr 1fr;
  gap: 3rem;
}

.footer-logo h2 {
  font-size: 2rem;
  margin-bottom: 0.5rem;
  color: var(--primary);
  position: relative;
}

.footer-logo h2::after {
  content: '';
  position: absolute;
  bottom: -8px;
  left: 0;
  width: 40px;
  height: 3px;
  background-color: var(--primary);
  border-radius: 2px;
}

.footer-logo p {
  color: var(--text-medium);
  margin-bottom: 1.5rem;
}

.social-links {
  display: flex;
  gap: 1rem;
}

.social-link {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background-color: white;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
}

.social-link:hover {
  background-color: var(--primary);
  transform: translateY(-3px);
}

.social-link:hover .social-icon {
  color: white;
}

.social-icon {
  color: var(--primary);
  font-size: 1.2rem;
  font-weight: bold;
  transition: color 0.3s ease;
}

.footer-links {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2rem;
}

.footer-section h3 {
  font-size: 1.2rem;
  margin-bottom: 1.5rem;
  color: var(--primary-dark);
  position: relative;
  padding-bottom: 0.75rem;
}

.footer-section h3::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  width: 30px;
  height: 2px;
  background-color: var(--primary);
}

.footer-section ul {
  list-style: none;
}

.footer-section li {
  margin-bottom: 0.75rem;
}

.footer-section a {
  color: var(--text-medium);
  text-decoration: none;
  transition: color 0.3s ease;
  position: relative;
  padding-left: 0;
  transition:
    padding-left 0.3s ease,
    color 0.3s ease;
}

.footer-section a:hover {
  color: var(--primary);
  padding-left: 8px;
}

.footer-section a::before {
  content: '›';
  position: absolute;
  left: -8px;
  opacity: 0;
  transition:
    opacity 0.3s ease,
    left 0.3s ease;
}

.footer-section a:hover::before {
  opacity: 1;
  left: 0;
}

.footer-newsletter h3 {
  font-size: 1.2rem;
  margin-bottom: 1rem;
  color: var(--primary-dark);
}

.footer-newsletter p {
  color: var(--text-medium);
  margin-bottom: 1.5rem;
}

.newsletter-form {
  display: flex;
  gap: 0.5rem;
}

.newsletter-form input {
  flex: 1;
  padding: 0.75rem;
  border: none;
  border-radius: 8px;
  background-color: white;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.05);
}

.footer-bottom {
  background-color: rgba(255, 255, 255, 0.5);
  padding: 1.5rem 0;
  text-align: center;
  font-size: 0.9rem;
  color: var(--text-medium);
}

@media (max-width: 992px) {
  .footer-container {
    grid-template-columns: 1fr 1fr;
  }

  .footer-newsletter {
    grid-column: span 2;
  }
}

@media (max-width: 768px) {
  .footer-container {
    grid-template-columns: 1fr;
    gap: 2rem;
  }

  .footer-links {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }

  .footer-newsletter {
    grid-column: auto;
  }

  .footer-top {
    padding: 3rem 0 2rem;
  }
}
</style>
