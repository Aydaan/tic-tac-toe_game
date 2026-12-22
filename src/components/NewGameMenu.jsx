import { Logo, Mark } from './Icons.jsx';

// ===== Yeni oyun menyusu =====
export default function NewGameMenu({ p1Mark, onPick, onStart }) {
  return (
    <main className="menu">
      <Logo />
      <h1 className="sr-only">New game</h1>

      {/* 1-ci oyunçu üçün X və ya O seçimi */}
      <fieldset className="picker">
        <legend className="sr-only">Pick player 1&apos;s mark</legend>
        <p className="picker__title" aria-hidden="true">Pick player 1&apos;s mark</p>
        <div className="picker__options">
          {['X', 'O'].map((mark) => (
            <label key={mark} className="picker__option">
              <input
                type="radio"
                name="mark"
                className="sr-only"
                checked={p1Mark === mark}
                onChange={() => onPick(mark)}
              />
              <span className="picker__box">
                <Mark mark={mark} />
                <span className="sr-only">{mark}</span>
              </span>
            </label>
          ))}
        </div>
        <p className="picker__hint">Remember: X goes first</p>
      </fieldset>

      {/* Oyun rejimini seçən düymələr */}
      <button type="button" className="btn btn--yellow btn--large" onClick={() => onStart('cpu')}>
        New game (vs CPU)
      </button>
      <button type="button" className="btn btn--teal btn--large" onClick={() => onStart('pvp')}>
        New game (vs player)
      </button>
    </main>
  );
}
