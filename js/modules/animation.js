/**
 * animation.js — 스크롤 등장 애니메이션 모듈 (IntersectionObserver)
 */
const revealElements = document.querySelectorAll('.reveal');

export const initIntersectionObserver = () => {
  if (!revealElements.length) return;

  const observerOptions = {
    root: null,
    rootMargin: '-50px 0px',
    threshold: 0.2,
  };

  const observerCallback = (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target);
      }
    });
  };

  const observer = new IntersectionObserver(observerCallback, observerOptions);
  revealElements.forEach((element) => observer.observe(element));
};
