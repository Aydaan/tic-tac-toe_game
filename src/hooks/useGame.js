import { useEffect, useReducer } from 'react';
import { emptyBoard, getResult, otherMark } from '../../shared/gameLogic.js';
import { fetchCpuMove } from '../services/cpuApi.js';
import { loadState, saveState } from '../utils/storage.js';

// ===== 1. İlkin vəziyyət =====
const initialState = {
  screen: 'menu', // açıq olan ekran: menyu və ya oyun
  mode: 'cpu', // rejim: CPU-ya qarşı və ya iki oyunçu
  p1Mark: 'O', // 1-ci oyunçunun işarəsi
  board: emptyBoard(), // oyun lövhəsi
  turn: 'X', // növbə kimdədir
  starter: 'X', // bu raundu kim başlayıb
  scores: { X: 0, O: 0, tie: 0 }, // xallar
  result: null, // raundun nəticəsi
  confirmRestart: false, // restart pəncərəsi açıqdırmı
};

// ===== 2. Reducer =====
// Gələn əmrə görə yeni vəziyyət qaytarırıq
function reducer(state, action) {
  switch (action.type) {
    // 1-ci oyunçunun işarəsini seçirik
    case 'PICK_MARK':
      return { ...state, p1Mark: action.mark };

    // Seçilmiş rejimdə yeni oyun başladırıq
    case 'START':
      return { ...initialState, screen: 'game', mode: action.mode, p1Mark: state.p1Mark };

    // Xanaya işarə qoyuruq
    case 'PLACE': {
      const { index } = action;
      // Oyun bitibsə və ya xana doludursa, heç nə etmirik
      if (state.result || state.board[index]) return state;

      // Yeni lövhəni yaradıb nəticəni yoxlayırıq
      const board = state.board.map((v, i) => (i === index ? state.turn : v));
      const result = getResult(board);
      // Raund bitibsə, uyğun xalı 1 artırırıq
      const scores = result
        ? { ...state.scores, [result.winner]: state.scores[result.winner] + 1 }
        : state.scores;

      // Növbəni digər oyunçuya veririk
      return { ...state, board, result, scores, turn: otherMark(state.turn) };
    }

    // Növbəti raundu digər işarə ilə başladırıq
    case 'NEXT_ROUND': {
      const starter = otherMark(state.starter);
      return { ...state, board: emptyBoard(), result: null, starter, turn: starter };
    }

    // Restart pəncərəsini açırıq
    case 'ASK_RESTART':
      return { ...state, confirmRestart: true };

    // Restart pəncərəsini bağlayırıq
    case 'CANCEL_RESTART':
      return { ...state, confirmRestart: false };

    // Cari raundu sıfırlayırıq, xallar qalır
    case 'RESTART':
      return {
        ...state,
        board: emptyBoard(),
        result: null,
        turn: state.starter,
        confirmRestart: false,
      };

    // Oyundan çıxıb menyuya qayıdırıq
    case 'QUIT':
      return { ...initialState, p1Mark: state.p1Mark };

    default:
      return state;
  }
}

// ===== 3. Hook =====
export function useGame() {
  // Yaddaşda saxlanmış oyun varsa, onunla başlayırıq
  const [state, dispatch] = useReducer(reducer, initialState, (init) => loadState() ?? init);
  const { screen, mode, p1Mark, board, turn, result, confirmRestart } = state;

  // CPU-nun işarəsini və növbənin onda olub-olmadığını tapırıq
  const cpuMark = otherMark(p1Mark);
  const isCpuTurn = screen === 'game' && mode === 'cpu' && turn === cpuMark && !result;

  // ===== 4. Yaddaşda saxlamaq =====
  // Vəziyyət dəyişəndə onu yadda saxlayırıq
  useEffect(() => {
    saveState(state);
  }, [state]);

  // ===== 5. CPU-nun növbəsi =====
  useEffect(() => {
    // CPU-nun növbəsi deyilsə və ya restart pəncərəsi açıqdırsa, gözləyirik
    if (!isCpuTurn || confirmRestart) return;

    // Lazım olsa, sorğunu ləğv etmək üçün controller yaradırıq
    const controller = new AbortController();
    // 500 ms sonra API-dən gedişi istəyirik
    const timer = setTimeout(async () => {
      try {
        const index = await fetchCpuMove(board, cpuMark, controller.signal);
        if (!controller.signal.aborted) dispatch({ type: 'PLACE', index });
      } catch (error) {
        if (error.name !== 'AbortError') console.error(error);
      }
    }, 500);

    // Vəziyyət dəyişəndə taymeri və sorğunu ləğv edirik
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [isCpuTurn, confirmRestart, board, cpuMark]);

  return { state, dispatch, isCpuTurn };
}
