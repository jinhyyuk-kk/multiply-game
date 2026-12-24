// 카드를 휙 던지듯 놓으면 브라우저가 바로 다음 탭의 click을 버리는 일이 있습니다.
// 손을 뗀 뒤 click이 오지 않으면 대신 실행해서, 빠르게 눌러도 빠지지 않게 합니다.
const WAIT_FOR_CLICK_MS = 120;
const MAX_MOVE = 12;

export function onTap(element, action) {
  let start = null;
  let fallback = 0;
  element.addEventListener('pointerdown', (event) => {
    if (event.button === 0) start = { id: event.pointerId, x: event.clientX, y: event.clientY };
  });
  element.addEventListener('pointercancel', () => { start = null; });
  element.addEventListener('pointerup', (event) => {
    if (start?.id !== event.pointerId) return;
    const moved = Math.hypot(event.clientX - start.x, event.clientY - start.y);
    start = null;
    if (moved > MAX_MOVE) return;
    clearTimeout(fallback);
    fallback = setTimeout(() => { if (element.isConnected) action(); }, WAIT_FOR_CLICK_MS);
  });
  element.addEventListener('click', () => {
    clearTimeout(fallback);
    action();
  });
}
