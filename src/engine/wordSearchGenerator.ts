import { GradePreset } from '../types';

export interface WordSearchResult {
  size: number;
  grid: string[][];
  placedWords: string[];
  skippedWords: string[];
}

function createRng(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const ALPHABET = 'ABCDEFGHIJKLMNOPRSTUWYZ';

export function generateWordSearch(
  rawWords: string[],
  gradePreset: GradePreset,
  seed: number
): WordSearchResult {
  const size = gradePreset === 'low' ? 8 : 10;
  const rng = createRng(seed + size * 31);

  // Low grade: strictly Left->Right and Top->Bottom only.
  // High grade: adds Down-Right and Up-Right diagonals.
  const directions: Array<[number, number]> =
    gradePreset === 'low'
      ? [
          [0, 1],
          [1, 0],
        ]
      : [
          [0, 1],
          [1, 0],
          [1, 1],
          [-1, 1],
        ];

  const grid: string[][] = Array.from({ length: size }, () =>
    Array.from({ length: size }, () => '')
  );

  const uniqueSanitized: string[] = [];
  const skippedWords: string[] = [];

  for (const w of rawWords) {
    const clean = w.toUpperCase().replace(/[^A-Z]/g, '');
    if (!clean || clean.length < 2) continue;
    if (clean.length > size) {
      if (!skippedWords.includes(clean)) skippedWords.push(clean);
      continue;
    }
    if (!uniqueSanitized.includes(clean)) {
      uniqueSanitized.push(clean);
    }
  }

  // Place longer words first for higher placement success
  const sortedWords = [...uniqueSanitized].sort((a, b) => b.length - a.length);
  const placedWords: string[] = [];

  const MAX_ATTEMPTS = 240;

  for (const word of sortedWords) {
    let placed = false;

    for (let attempt = 0; attempt < MAX_ATTEMPTS; attempt++) {
      const [dr, dc] = directions[Math.floor(rng() * directions.length)];

      const minRow = dr < 0 ? word.length - 1 : 0;
      const maxRow = dr > 0 ? size - word.length : size - 1;
      const minCol = dc < 0 ? word.length - 1 : 0;
      const maxCol = dc > 0 ? size - word.length : size - 1;

      if (minRow > maxRow || minCol > maxCol) continue;

      const startRow = minRow + Math.floor(rng() * (maxRow - minRow + 1));
      const startCol = minCol + Math.floor(rng() * (maxCol - minCol + 1));

      let fits = true;
      for (let i = 0; i < word.length; i++) {
        const r = startRow + dr * i;
        const c = startCol + dc * i;
        const existing = grid[r][c];
        if (existing !== '' && existing !== word[i]) {
          fits = false;
          break;
        }
      }

      if (fits) {
        for (let i = 0; i < word.length; i++) {
          const r = startRow + dr * i;
          const c = startCol + dc * i;
          grid[r][c] = word[i];
        }
        placedWords.push(word);
        placed = true;
        break;
      }
    }

    if (!placed) {
      skippedWords.push(word);
    }
  }

  // Fill empty cells with random letters
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      if (grid[r][c] === '') {
        grid[r][c] = ALPHABET[Math.floor(rng() * ALPHABET.length)];
      }
    }
  }

  // Preserve original user ordering for the displayed word list
  const orderedPlaced = uniqueSanitized.filter((w) => placedWords.includes(w));

  return {
    size,
    grid,
    placedWords: orderedPlaced,
    skippedWords,
  };
}
