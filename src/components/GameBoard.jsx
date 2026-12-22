import Cell from './Cell.jsx';
import ScoreBoard from './ScoreBoard.jsx';
import ResultModal from './ResultModal.jsx';
import RestartModal from './RestartModal.jsx';
import { IconRestart, Logo, Mark } from './Icons.jsx';

// ===== Oyun ekranı =====
export default function GameBoard({ state, dispatch, isCpuTurn }) {
  // Lazım olan məlumatları vəziyyətdən götürürük
  const { board, turn, result, scores, mode, p1Mark, confirmRestart } = state;

  return (
    <main className="game">
      <h1 className="sr-only">Tic Tac Toe</h1>

      {/* Yuxarı hissə: loqo, növbə və restart düyməsi */}
      <header className="game__header">
        <Logo />
        <p className="turn" aria-live="polite">
          <Mark mark={turn} />
          <span className="sr-only">{turn}</span> Turn
        </p>
        <button
          type="button"
          className="btn btn--silver btn--icon"
          aria-label="Restart game"
          onClick={() => dispatch({ type: 'ASK_RESTART' })}
        >
          <IconRestart />
        </button>
      </header>

      {/* 9 xanadan ibarət lövhə */}
      <div className="board">
        {board.map((value, index) => (
          <Cell
            key={index}
            index={index}
            value={value}
            turn={turn}
            isWinning={Boolean(result?.line.includes(index))}
            disabled={isCpuTurn || Boolean(result)}
            onClick={() => dispatch({ type: 'PLACE', index })}
          />
        ))}
      </div>

      {/* Xallar */}
      <ScoreBoard scores={scores} mode={mode} p1Mark={p1Mark} />

      {/* Raund bitəndə nəticə pəncərəsini göstəririk */}
      {result && (
        <ResultModal
          winner={result.winner}
          mode={mode}
          p1Mark={p1Mark}
          onQuit={() => dispatch({ type: 'QUIT' })}
          onNext={() => dispatch({ type: 'NEXT_ROUND' })}
        />
      )}

      {/* Restart təsdiqi pəncərəsi */}
      {confirmRestart && !result && (
        <RestartModal
          onCancel={() => dispatch({ type: 'CANCEL_RESTART' })}
          onConfirm={() => dispatch({ type: 'RESTART' })}
        />
      )}
    </main>
  );
}
