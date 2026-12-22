import GameBoard from './components/GameBoard.jsx';
import NewGameMenu from './components/NewGameMenu.jsx';
import { useGame } from './hooks/useGame.js';

// ===== Əsas komponent =====
export default function App() {
  // Oyunun vəziyyətini hook-dan götürürük
  const { state, dispatch, isCpuTurn } = useGame();

  // Ekran menyudursa, yeni oyun menyusunu göstəririk
  if (state.screen === 'menu') {
    return (
      <NewGameMenu
        p1Mark={state.p1Mark}
        onPick={(mark) => dispatch({ type: 'PICK_MARK', mark })}
        onStart={(mode) => dispatch({ type: 'START', mode })}
      />
    );
  }

  // Əks halda oyun lövhəsini göstəririk
  return <GameBoard state={state} dispatch={dispatch} isCpuTurn={isCpuTurn} />;
}
