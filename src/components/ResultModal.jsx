import Modal from './Modal.jsx';
import { Mark } from './Icons.jsx';

// ===== 1. Nəticə mesajı =====
// Qalibə və rejimə uyğun mətni seçirik
function getMessage(winner, mode, p1Mark) {
  if (winner === 'tie') return null;
  const p1Won = winner === p1Mark;
  if (mode === 'cpu') return p1Won ? 'You won!' : 'Oh no, you lost…';
  return p1Won ? 'Player 1 wins!' : 'Player 2 wins!';
}

// ===== 2. Nəticə pəncərəsi =====
export default function ResultModal({ winner, mode, p1Mark, onQuit, onNext }) {
  // Heç-heçə olub-olmadığını yoxlayırıq
  const isTie = winner === 'tie';

  return (
    <Modal labelledBy="result-title">
      {!isTie && <p className="modal__subtitle">{getMessage(winner, mode, p1Mark)}</p>}
      <h2 id="result-title" className={`modal__title modal__title--${winner.toLowerCase()}`}>
        {isTie ? 'Round tied' : (
          <>
            <Mark mark={winner} />
            <span className="sr-only">{winner}</span> takes the round
          </>
        )}
      </h2>
      {/* Çıxış və növbəti raund düymələri */}
      <div className="modal__actions">
        <button type="button" className="btn btn--silver" onClick={onQuit}>Quit</button>
        <button type="button" className="btn btn--yellow" onClick={onNext}>Next round</button>
      </div>
    </Modal>
  );
}
