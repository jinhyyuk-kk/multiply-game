// 숫자 카드 끌어다 놓기 (Pointer Events: 손가락, 펜, 마우스 공통).
// 끌기가 어려우면 카드를 톡 누르고 빈칸을 톡 눌러도 됩니다.
import { onTap } from './tap.js';

const START_DISTANCE = 6; // 이만큼 움직여야 끌기로 봅니다
const FORGIVE = 28;       // 빈칸에 조금 못 미쳐도 들어갑니다

export function enableDrag({ cards, blank, onDrop, onHint }) {
  let drag = null;
  let selected = null;
  let justDragged = false; // 끌고 난 직후의 click은 누르기로 치지 않습니다

  const select = (card) => {
    selected = card;
    for (const c of cards) c.setAttribute('aria-pressed', String(c === card));
    blank.classList.toggle('ready', card !== null);
  };

  const nearBlank = (card, x, y) => {
    const b = blank.getBoundingClientRect(), c = card.getBoundingClientRect();
    const inside = (px, py) => px > b.left - FORGIVE && px < b.right + FORGIVE && py > b.top - FORGIVE && py < b.bottom + FORGIVE;
    return inside(x, y) || inside((c.left + c.right) / 2, (c.top + c.bottom) / 2);
  };

  const finish = (event, canDrop) => {
    if (!drag || event.pointerId !== drag.id) return;
    const { card, moving } = drag;
    drag = null;
    if (!moving) return; // 그냥 누른 것은 onTap에서 처리
    justDragged = true;
    setTimeout(() => { justDragged = false; }, 300);
    const hit = canDrop && nearBlank(card, event.clientX, event.clientY);
    card.classList.remove('dragging');
    blank.classList.remove('over');
    card.style.transform = '';
    if (hit) onDrop(Number(card.dataset.value));
  };

  for (const card of cards) {
    card.addEventListener('pointerdown', (event) => {
      if (drag || event.button !== 0) return;
      justDragged = false;
      drag = { card, id: event.pointerId, x: event.clientX, y: event.clientY, moving: false };
      card.setPointerCapture(event.pointerId);
    });
    card.addEventListener('pointermove', (event) => {
      if (!drag || event.pointerId !== drag.id) return;
      const dx = event.clientX - drag.x, dy = event.clientY - drag.y;
      if (!drag.moving) {
        if (Math.hypot(dx, dy) < START_DISTANCE) return;
        drag.moving = true;
        select(null);
        card.classList.add('dragging');
      }
      card.style.transform = `translate(${dx}px, ${dy}px) rotate(-3deg)`;
      blank.classList.toggle('over', nearBlank(card, event.clientX, event.clientY));
    });
    card.addEventListener('pointerup', (event) => finish(event, true));
    card.addEventListener('pointercancel', (event) => finish(event, false));
    card.addEventListener('lostpointercapture', (event) => finish(event, false));
    onTap(card, () => {
      if (justDragged) return;
      select(selected === card ? null : card);
    });
  }
  onTap(blank, () => {
    if (selected) onDrop(Number(selected.dataset.value));
    else onHint();
  });
}
