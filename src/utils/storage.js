// Oyunun yaddaşda saxlandığı açar
const KEY = 'tic-tac-toe-state';

// ===== 1. Oyunu yaddaşdan oxumaq =====
export function loadState() {
  try {
    // Saxlanmış mətni obyektə çevirib lövhənin düzgünlüyünü yoxlayırıq
    const saved = JSON.parse(localStorage.getItem(KEY));
    return saved && Array.isArray(saved.board) && saved.board.length === 9 ? saved : null;
  } catch {
    return null;
  }
}

// ===== 2. Oyunu yaddaşa yazmaq =====
export function saveState(state) {
  try {
    // Vəziyyəti mətnə çevirib localStorage-a yazırıq
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    // Yaddaş bağlıdırsa, oyun yaddaşsız davam edir
  }
}
