import { getCpuMove } from '../../shared/gameLogic.js';

// ===== CPU gedişi (API) =====
// Lövhəni serverə göndərib CPU-nun gedişini alırıq
export async function fetchCpuMove(board, mark, signal) {
  try {
    // API-yə POST sorğusu göndəririk
    const response = await fetch('/api/move', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ board, mark }),
      signal,
    });

    // Cavab uğursuzdursa, xəta atırıq
    if (!response.ok) throw new Error(`API error: ${response.status}`);

    // JSON cavabından xananın nömrəsini götürürük
    const { index } = await response.json();
    return index;
  } catch (error) {
    // Sorğu ləğv edilibsə, xətanı yuxarı ötürürük
    if (error.name === 'AbortError') throw error;
    // API işləməsə, gedişi brauzerdə hesablayırıq
    console.warn('CPU API unavailable, using local logic.', error);
    return getCpuMove(board, mark);
  }
}
