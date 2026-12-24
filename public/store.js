// 최고 점수와 소리 설정. 저장이 막힌 브라우저에서도 게임은 계속됩니다.
const KEY = 'multiply-game';

function read() {
  try {
    const data = JSON.parse(localStorage.getItem(KEY));
    return { best: { ...data?.best }, sound: data?.sound === true };
  } catch {
    return { best: {}, sound: false };
  }
}
const state = read();
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* 사생활 보호 모드 등 */ }
}

export const bestOf = (table) => (Number.isFinite(state.best[table]) ? state.best[table] : null);
export function saveBest(table, score) {
  const before = bestOf(table);
  if (before !== null && before >= score) return false;
  state.best[table] = score;
  save();
  return true;
}
export const soundOn = () => state.sound;
export function toggleSound() {
  state.sound = !state.sound;
  save();
}
