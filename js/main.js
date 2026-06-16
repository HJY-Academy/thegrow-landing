/* ============================================================
   THE GROW Landing Page - Interactions
   왜: 스크롤 애니메이션, 모바일 메뉴, 헤더 효과 등 인터랙티브 요소 구현
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  // --- 1. 스크롤 시 헤더 배경 변경 ---
  const header = document.getElementById('header');
  
  const handleHeaderScroll = () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };
  
  window.addEventListener('scroll', handleHeaderScroll, { passive: true });
  handleHeaderScroll(); // 초기 상태 설정

  // --- 2. Intersection Observer 기반 스크롤 페이드인 애니메이션 ---
  const fadeElements = document.querySelectorAll('.fade-up');
  
  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -80px 0px', // 뷰포트 하단 80px 전에 트리거
    threshold: 0.1
  };

  const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        // 순차적 딜레이로 자연스러운 등장 효과
        const delay = entry.target.dataset.delay || 0;
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, delay);
        
        // 한 번 보이면 더 이상 관찰하지 않음
        fadeObserver.unobserve(entry.target);
      }
    });
  }, observerOptions);

  fadeElements.forEach((el, i) => {
    // 같은 섹션 내 카드들에 순차 딜레이 부여
    const parent = el.closest('.features__grid, .testimonials__grid, .differentiator__grid, .gallery__grid, .principles__list');
    if (parent) {
      const siblings = parent.querySelectorAll('.fade-up');
      const idx = Array.from(siblings).indexOf(el);
      el.dataset.delay = idx * 100; // 100ms 간격
    }
    fadeObserver.observe(el);
  });

  // --- 3. 모바일 메뉴 토글 ---
  const menuBtn = document.getElementById('menuBtn');
  const nav = document.getElementById('nav');
  const navClose = document.getElementById('navClose');
  const navLinks = nav.querySelectorAll('.header__nav-link');

  const openMenu = () => {
    nav.classList.add('open');
    document.body.style.overflow = 'hidden';
  };

  const closeMenu = () => {
    nav.classList.remove('open');
    document.body.style.overflow = '';
  };

  menuBtn.addEventListener('click', openMenu);
  navClose.addEventListener('click', closeMenu);

  // 네비게이션 링크 클릭 시 메뉴 닫기
  navLinks.forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  // --- 4. 부드러운 스크롤 네비게이션 ---
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;
      
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        const headerHeight = header.offsetHeight;
        const targetPosition = target.getBoundingClientRect().top + window.scrollY - headerHeight - 20;
        
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

  // --- 5. 커리큘럼 타임라인 스텝 순차 등장 ---
  const curriculumSteps = document.querySelectorAll('.curriculum-step');
  
  const timelineObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        timelineObserver.unobserve(entry.target);
      }
    });
  }, {
    rootMargin: '0px 0px -50px 0px',
    threshold: 0.2
  });

  curriculumSteps.forEach(step => {
    timelineObserver.observe(step);
  });

});
