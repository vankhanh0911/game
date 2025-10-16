export const BOX_WIDTH = () =>
  parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--box-width'));

export const BOX_HEIGHT = () =>
  parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--box-height'));

export const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

export const randomBetween = (min, max) => Math.random() * (max - min) + min;
