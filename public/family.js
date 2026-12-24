// 패밀리 사이트 목록: 바깥을 누르거나 Esc를 누르면 닫힙니다.
const family = document.querySelector('.family');
document.addEventListener('pointerdown', (event) => {
  if (!family.contains(event.target)) family.open = false;
});
document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape' || !family.open) return;
  family.open = false;
  family.querySelector('summary').focus();
});
