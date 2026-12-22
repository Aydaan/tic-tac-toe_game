import { getCpuMove, getResult } from '../shared/gameLogic.js';

// ===== CPU gedişi üçün API (POST /api/move) =====
// Lövhəni və CPU-nun işarəsini alır, gedəcəyi xananın nömrəsini qaytarırıq
export default function handler(req, res) {
  // ===== 1. Sorğunun növünü yoxlamaq =====
  // POST deyilsə, 405 xətası qaytarırıq
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Only POST is allowed' });
  }

  // ===== 2. Göndərilən məlumatı yoxlamaq =====
  // Sorğunun içindən lövhəni və işarəni götürürük
  const { board, mark } = req.body ?? {};

  // Lövhə 9 xanalı massiv olmalı, hər xana X, O və ya boş olmalıdır
  const validBoard =
    Array.isArray(board) &&
    board.length === 9 &&
    board.every((v) => v === null || v === 'X' || v === 'O');

  // Məlumat səhvdirsə, 400 xətası qaytarırıq
  if (!validBoard || (mark !== 'X' && mark !== 'O')) {
    return res.status(400).json({ error: 'Invalid board or mark' });
  }

  // Oyun artıq bitibsə, gediş hesablamırıq
  if (getResult(board)) {
    return res.status(400).json({ error: 'Game is already over' });
  }

  // ===== 3. Cavab =====
  // CPU-nun gedişini hesablayıb JSON kimi göndəririk
  return res.status(200).json({ index: getCpuMove(board, mark) });
}
