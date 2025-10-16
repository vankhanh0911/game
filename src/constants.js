export const ITEM_TYPES = Object.freeze([
  {
    key: 'diamond',
    label: 'Kim cương',
    emoji: '💎',
    tint: 'rgba(49, 219, 255, 0.35)',
    sizeRange: [46, 58],
    speedRange: [180, 260]
  },
  {
    key: 'star',
    label: 'Ngôi sao',
    emoji: '🌟',
    tint: 'rgba(255, 215, 90, 0.35)',
    sizeRange: [42, 54],
    speedRange: [190, 280]
  },
  {
    key: 'bolt',
    label: 'Năng lượng',
    emoji: '⚡',
    tint: 'rgba(87, 186, 255, 0.35)',
    sizeRange: [40, 50],
    speedRange: [210, 300]
  },
  {
    key: 'spark',
    label: 'Tia sáng',
    emoji: '✨',
    tint: 'rgba(255, 160, 255, 0.32)',
    sizeRange: [34, 46],
    speedRange: [220, 320]
  }
]);

export const SCORE_TEMPLATE = Object.freeze({
  diamond: 0,
  star: 0,
  bolt: 0,
  spark: 0
});
