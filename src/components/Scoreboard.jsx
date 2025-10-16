import { useMemo } from 'react';
import { ITEM_TYPES } from '../constants.js';
import ScoreCard from './ScoreCard.jsx';

const Scoreboard = ({ scores }) => {
  const items = useMemo(
    () => ITEM_TYPES.map(({ key, emoji, label }) => ({ key, emoji, label })),
    []
  );

  return (
    <div className="scoreboard">
      {items.map((item) => (
        <ScoreCard
          key={item.key}
          emoji={item.emoji}
          label={item.label}
          value={scores[item.key]}
        />
      ))}
    </div>
  );
};

export default Scoreboard;
