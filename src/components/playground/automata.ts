export const boardSize = 8;

const patterns = {
  glider: [19, 28, 34, 35, 36],
  blinker: [26, 27, 28],
  blank: [],
} as const;

export type Pattern = keyof typeof patterns;

export function makeBoard(pattern: Pattern) {
  const liveCells: readonly number[] = patterns[pattern];
  return Array.from({ length: boardSize * boardSize }, (_, cell) => liveCells.includes(cell));
}

export function stepLife(board: readonly boolean[]) {
  return board.map((alive, cell) => {
    const row = Math.floor(cell / boardSize);
    const column = cell % boardSize;
    let neighbours = 0;

    for (let y = Math.max(0, row - 1); y <= Math.min(boardSize - 1, row + 1); y++) {
      for (let x = Math.max(0, column - 1); x <= Math.min(boardSize - 1, column + 1); x++) {
        const neighbour = y * boardSize + x;
        if (neighbour !== cell && board[neighbour]) neighbours++;
      }
    }

    return neighbours === 3 || (alive && neighbours === 2);
  });
}

export function stepElementary(row: readonly boolean[], rule: number) {
  return row.map((middle, index) => {
    const neighbourhood = Number(Boolean(row[index - 1])) * 4 + Number(middle) * 2 + Number(Boolean(row[index + 1]));
    return Boolean((rule >> neighbourhood) & 1);
  });
}
