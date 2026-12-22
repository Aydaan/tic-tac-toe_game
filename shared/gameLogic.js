// ===== 1. Sabitlər və köməkçi funksiyalar =====
// Qalib gətirən bütün xətlər (sətir, sütun, diaqonal)
export const WIN_LINES = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6],
];

// 9 boş xanadan ibarət yeni lövhə yaradırıq
export const emptyBoard = () => Array(9).fill(null);

// Verilən işarənin əksini qaytarırıq (X → O, O → X)
export const otherMark = (mark) => (mark === 'X' ? 'O' : 'X');

// ===== 2. Oyunun nəticəsi =====
// Qalibi və ya heç-heçəni tapırıq, oyun davam edirsə null qaytarırıq
export function getResult(board) {
  // Hər xətdə üç eyni işarə olub-olmadığını yoxlayırıq
  for (const line of WIN_LINES) {
    const [a, b, c] = line;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return { winner: board[a], line };
    }
  }
  // Qalib yoxdursa və bütün xanalar doludursa, heç-heçədir
  return board.every(Boolean) ? { winner: 'tie', line: [] } : null;
}

// ===== 3. CPU-nun gedişi =====
// İki işarəsi və bir boş xanası olan xətt axtarırıq
function findWinningCell(board, mark) {
  for (const line of WIN_LINES) {
    const marks = line.map((i) => board[i]);
    const empty = line.find((i) => !board[i]);
    if (empty !== undefined && marks.filter((m) => m === mark).length === 2) {
      return empty;
    }
  }
  return null;
}

// Siyahıdan təsadüfi bir element seçirik
const randomFrom = (list) => list[Math.floor(Math.random() * list.length)];

// CPU üçün ən uyğun xananı seçirik
export function getCpuMove(board, cpuMark) {
  // Əvvəlcə qazanmağa çalışırıq
  const win = findWinningCell(board, cpuMark);
  if (win !== null) return win;

  // Qazana bilmiriksə, rəqibi bloklayırıq
  const block = findWinningCell(board, otherMark(cpuMark));
  if (block !== null) return block;

  // Mərkəz boşdursa, onu tuturuq
  if (!board[4]) return 4;

  // Boş künclərdən birini seçirik
  const corners = [0, 2, 6, 8].filter((i) => !board[i]);
  if (corners.length) return randomFrom(corners);

  // Qalan boş xanalardan birini seçirik
  return randomFrom(board.map((v, i) => (v ? null : i)).filter((i) => i !== null));
}
