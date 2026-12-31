import { MazeDifficulty } from '../types';

export interface MazeCell {
  row: number;
  col: number;
  top: boolean;
  right: boolean;
  bottom: boolean;
  left: boolean;
}

export interface MazeData {
  cols: number;
  rows: number;
  cells: MazeCell[][];
  svgWallPath: string;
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

export function getMazeDimensions(difficulty: MazeDifficulty): { cols: number; rows: number } {
  switch (difficulty) {
    case 'easy':
      return { cols: 9, rows: 10 };
    case 'medium':
      return { cols: 13, rows: 15 };
    case 'hard':
      return { cols: 17, rows: 19 };
  }
}

/**
 * Iterative randomized Depth-First Search (Recursive Backtracker) maze generator.
 * Produces crisp SVG wall path commands with entrance at (0,0) and exit at (rows-1, cols-1).
 */
export function generateMaze(difficulty: MazeDifficulty, seed: number): MazeData {
  const { cols, rows } = getMazeDimensions(difficulty);
  const rng = createRng(seed + cols * 97 + rows * 13);

  const cells: MazeCell[][] = Array.from({ length: rows }, (_, row) =>
    Array.from({ length: cols }, (_, col) => ({
      row,
      col,
      top: true,
      right: true,
      bottom: true,
      left: true,
    }))
  );

  const visited: boolean[][] = Array.from({ length: rows }, () =>
    Array.from({ length: cols }, () => false)
  );

  const stack: Array<[number, number]> = [[0, 0]];
  visited[0][0] = true;

  const neighborsDir: Array<{
    dr: number;
    dc: number;
    currWall: keyof Pick<MazeCell, 'top' | 'right' | 'bottom' | 'left'>;
    nextWall: keyof Pick<MazeCell, 'top' | 'right' | 'bottom' | 'left'>;
  }> = [
    { dr: -1, dc: 0, currWall: 'top', nextWall: 'bottom' },
    { dr: 0, dc: 1, currWall: 'right', nextWall: 'left' },
    { dr: 1, dc: 0, currWall: 'bottom', nextWall: 'top' },
    { dr: 0, dc: -1, currWall: 'left', nextWall: 'right' },
  ];

  while (stack.length > 0) {
    const [r, c] = stack[stack.length - 1];
    const unvisited = neighborsDir.filter(({ dr, dc }) => {
      const nr = r + dr;
      const nc = c + dc;
      return nr >= 0 && nr < rows && nc >= 0 && nc < cols && !visited[nr][nc];
    });

    if (unvisited.length === 0) {
      stack.pop();
      continue;
    }

    const picked = unvisited[Math.floor(rng() * unvisited.length)];
    const nr = r + picked.dr;
    const nc = c + picked.dc;

    cells[r][c][picked.currWall] = false;
    cells[nr][nc][picked.nextWall] = false;
    visited[nr][nc] = true;
    stack.push([nr, nc]);
  }

  // Open entrance (top-left) and exit (bottom-right)
  cells[0][0].left = false;
  cells[rows - 1][cols - 1].right = false;

  // Build deduplicated SVG path commands in unit cell coordinates (1 cell = 20 units)
  const cellUnit = 20;
  const segments: string[] = [];

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const cell = cells[r][c];
      const x = c * cellUnit;
      const y = r * cellUnit;

      if (cell.top) {
        segments.push(`M${x} ${y}H${x + cellUnit}`);
      }
      if (cell.left) {
        segments.push(`M${x} ${y}V${y + cellUnit}`);
      }
      if (r === rows - 1 && cell.bottom) {
        segments.push(`M${x} ${y + cellUnit}H${x + cellUnit}`);
      }
      if (c === cols - 1 && cell.right) {
        segments.push(`M${x + cellUnit} ${y}V${y + cellUnit}`);
      }
    }
  }

  return {
    cols,
    rows,
    cells,
    svgWallPath: segments.join(' '),
  };
}
