const Controls = ({ fallingCount, onRestart }) => (
  <div className="controls">
    <button type="button" onClick={onRestart}>
      Chơi lại
    </button>
    <div className="stat">Vật phẩm đã rơi: {fallingCount}</div>
  </div>
);

export default Controls;
