import { useCallback, useEffect, useRef, useState } from 'react';
import { ITEM_TYPES, SCORE_TEMPLATE } from '../constants.js';
import { BOX_HEIGHT, BOX_WIDTH, clamp, randomBetween } from '../utils.js';

export default function useGameEngine(gameRef, boxRef) {
  const [scores, setScores] = useState(() => ({ ...SCORE_TEMPLATE }));
  const [fallingCount, setFallingCount] = useState(0);
  const restartRef = useRef(null);

  useEffect(() => {
    const gameEl = gameRef.current;
    const boxEl = boxRef.current;

    if (!gameEl || !boxEl) {
      return undefined;
    }

    const sparkleEls = [];
    let items = [];
    let animationId = null;
    let lastSpawn = 0;
    let spawnInterval = 900;
    let lastTimestamp = performance.now();
    let isRunning = false;
    let boxX = 0;
    let fallen = 0;
    const scoresRef = { ...SCORE_TEMPLATE };

    const getGameRect = () => gameEl.getBoundingClientRect();

    const moveBoxToClientX = (clientX) => {
      const rect = getGameRect();
      const half = BOX_WIDTH() / 2;
      const target = clamp(clientX - rect.left, half + 6, rect.width - half - 6);
      boxX = target - half;
      boxEl.style.left = `${boxX}px`;
    };

    const updateScores = () => {
      setScores({ ...scoresRef });
    };

    const spawnItem = () => {
      const weight = Math.random();
      const type =
        weight < 0.28 ? ITEM_TYPES[0] :
        weight < 0.52 ? ITEM_TYPES[1] :
        weight < 0.78 ? ITEM_TYPES[2] :
        ITEM_TYPES[3];

      const size = randomBetween(type.sizeRange[0], type.sizeRange[1]);
      const speed = randomBetween(type.speedRange[0], type.speedRange[1]);
      const rect = getGameRect();

      const itemEl = document.createElement('div');
      itemEl.className = 'falling-item';
      itemEl.style.setProperty('--size', `${size}px`);
      itemEl.style.background = `radial-gradient(circle at center, ${type.tint}, transparent 68%)`;
      itemEl.textContent = type.emoji;

      const x = Math.random() * (rect.width - size);
      itemEl.style.left = `${x}px`;
      itemEl.style.top = `-${size}px`;
      gameEl.appendChild(itemEl);

      items.push({
        el: itemEl,
        type,
        x,
        y: -size,
        size,
        speed
      });

      fallen += 1;
      setFallingCount(fallen);
    };

    const collectItem = (item, index) => {
      item.el.remove();
      items.splice(index, 1);
      scoresRef[item.type.key] += 1;
      updateScores();
    };

    const tick = (timestamp) => {
      if (!isRunning) {
        return;
      }

      const delta = timestamp - lastTimestamp;
      lastTimestamp = timestamp;

      if (timestamp - lastSpawn > spawnInterval) {
        spawnItem();
        lastSpawn = timestamp;
        spawnInterval = Math.max(320, spawnInterval - 6);
      }

      const rect = getGameRect();
      const boxY = rect.height - BOX_HEIGHT() - 24;
      const boxLeft = boxX;
      const boxRight = boxLeft + BOX_WIDTH();

      for (let i = items.length - 1; i >= 0; i -= 1) {
        const item = items[i];
        item.y += (item.speed * delta) / 1000;
        item.el.style.top = `${item.y}px`;

        if (
          item.y + item.size >= boxY &&
          item.y + item.size <= boxY + BOX_HEIGHT() &&
          item.x + item.size >= boxLeft &&
          item.x <= boxRight
        ) {
          collectItem(item, i);
          continue;
        }

        if (item.y > rect.height + item.size) {
          item.el.remove();
          items.splice(i, 1);
        }
      }

      animationId = requestAnimationFrame(tick);
    };

    const resetGame = () => {
      if (animationId) {
        cancelAnimationFrame(animationId);
      }

      items.forEach(({ el }) => el.remove());
      items = [];

      Object.keys(scoresRef).forEach((key) => {
        scoresRef[key] = 0;
      });
      setScores({ ...scoresRef });

      fallen = 0;
      setFallingCount(0);

      spawnInterval = 900;
      lastSpawn = 0;
      lastTimestamp = performance.now();
      isRunning = true;

      const rect = getGameRect();
      moveBoxToClientX(rect.left + rect.width / 2);
      animationId = requestAnimationFrame(tick);
    };

    restartRef.current = resetGame;

    const handlePointer = (event) => {
      if (!isRunning) {
        return;
      }
      const touch = event.touches ? event.touches[0] : null;
      const clientX = touch ? touch.clientX : event.clientX;
      if (typeof clientX !== 'number') {
        return;
      }
      moveBoxToClientX(clientX);
    };

    const handlePointerDown = (event) => {
      if (event.pointerId != null) {
        gameEl.setPointerCapture(event.pointerId);
      }
      handlePointer(event);
    };

    const handlePointerUp = (event) => {
      if (event.pointerId != null) {
        gameEl.releasePointerCapture(event.pointerId);
      }
    };

    const handleKeyboard = (event) => {
      if (!isRunning) {
        return;
      }
      const step = 24;
      const rect = getGameRect();
      const center = rect.left + boxX + BOX_WIDTH() / 2;
      if (event.key === 'ArrowLeft' || event.key === 'a') {
        moveBoxToClientX(center - step);
      } else if (event.key === 'ArrowRight' || event.key === 'd') {
        moveBoxToClientX(center + step);
      }
    };

    const handleResize = () => {
      const rect = getGameRect();
      moveBoxToClientX(rect.left + rect.width / 2);
    };

    const initSparkles = () => {
      const SPARKLE_COUNT = 14;
      for (let i = 0; i < SPARKLE_COUNT; i += 1) {
        const sparkle = document.createElement('div');
        sparkle.className = 'sparkle';
        sparkle.style.left = `${Math.random() * 92 + 4}%`;
        sparkle.style.top = `${Math.random() * 70 + 8}%`;
        sparkle.style.transform = `scale(${0.6 + Math.random() * 0.8})`;
        sparkleEls.push(sparkle);
        gameEl.appendChild(sparkle);
      }
    };

    initSparkles();
    resetGame();

    gameEl.addEventListener('pointermove', handlePointer);
    gameEl.addEventListener('pointerdown', handlePointerDown);
    gameEl.addEventListener('pointerup', handlePointerUp);
    gameEl.addEventListener('touchmove', handlePointer, { passive: true });
    document.addEventListener('keydown', handleKeyboard);
    window.addEventListener('resize', handleResize);

    return () => {
      isRunning = false;
      if (animationId) {
        cancelAnimationFrame(animationId);
      }
      items.forEach(({ el }) => el.remove());
      sparkleEls.forEach((el) => el.remove());
      restartRef.current = null;

      gameEl.removeEventListener('pointermove', handlePointer);
      gameEl.removeEventListener('pointerdown', handlePointerDown);
      gameEl.removeEventListener('pointerup', handlePointerUp);
      gameEl.removeEventListener('touchmove', handlePointer);
      document.removeEventListener('keydown', handleKeyboard);
      window.removeEventListener('resize', handleResize);
    };
  }, [gameRef, boxRef]);

  const restart = useCallback(() => {
    if (typeof restartRef.current === 'function') {
      restartRef.current();
    }
  }, []);

  return { scores, fallingCount, restart };
}
