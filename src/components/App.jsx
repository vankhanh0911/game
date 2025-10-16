import { useRef } from 'react';
import useGameEngine from '../hooks/useGameEngine.js';
import Scoreboard from './Scoreboard.jsx';
import Controls from './Controls.jsx';
import GameArea from './GameArea.jsx';

const App = () => {
  const gameRef = useRef(null);
  const boxRef = useRef(null);
  const {
    scores,
    fallingCount,
    timeLeft,
    restart,
    isGameOver
  } = useGameEngine(gameRef, boxRef);

  return (
    <>
      <h1>Hứng Quà Lung Linh</h1>
      <p className="hint">
        Kéo hộp quà bằng chuột hoặc chạm để hứng các vật phẩm. Mỗi loại vật phẩm mang lại điểm riêng, xem bạn gom được bao nhiêu nhé!
      </p>

      <div className="game-wrapper">
        <Scoreboard scores={scores} />
        <Controls
          fallingCount={fallingCount}
          timeLeft={timeLeft}
          isGameOver={isGameOver}
          onRestart={restart}
        />
        <GameArea gameRef={gameRef} boxRef={boxRef} />
      </div>
    </>
  );
};

export default App;
