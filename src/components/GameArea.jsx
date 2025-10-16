const GameArea = ({ gameRef, boxRef }) => (
  <div className="game-area" ref={gameRef}>
    <div className="beam" />
    <div className="beam" />
    <div id="box" ref={boxRef}>
      <div className="box-graphic" />
    </div>
  </div>
);

export default GameArea;
