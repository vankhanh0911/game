const Controls = ({ fallingCount, onRestart, timeLeft, isGameOver }) => (
  <div className="controls">
    <button type="button" onClick={onRestart}>
      Chơi lại
    </button>
    <div className="stat">
      {isGameOver ? 'Hết giờ!' : `Thời gian: ${Math.ceil(timeLeft)}s`}
    </div>
    <div className="stat">Vật phẩm đã rơi: {fallingCount}</div>
  </div>
);

export default Controls;
