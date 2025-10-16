const ScoreCard = ({ emoji, label, value }) => (
  <div className="score">
    <span className="icon">{emoji}</span>
    <span className="value">{value}</span>
    <span className="label">{label}</span>
  </div>
);

export default ScoreCard;
