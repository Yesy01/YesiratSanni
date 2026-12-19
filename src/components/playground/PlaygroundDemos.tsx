"use client";

import { useState, useSyncExternalStore, type KeyboardEvent } from "react";
import { boardSize, makeBoard, stepElementary, stepLife, type Pattern } from "./automata";

const cellLabels = Array.from({ length: boardSize }, (_, index) => index);
const subscribe = () => () => {};
const initialRow = Array.from({ length: 21 }, (_, index) => index === 10);
const historyLimit = 12;

function LifeDemo({ interactive }: { interactive: boolean }) {
  const [pattern, setPattern] = useState<Pattern>("glider");
  const [simulation, setSimulation] = useState(() => ({ board: makeBoard("glider"), generation: 0 }));
  const [activeCell, setActiveCell] = useState(0);
  const { board, generation } = simulation;

  function reset(nextPattern: Pattern) {
    setPattern(nextPattern);
    setSimulation({ board: makeBoard(nextPattern), generation: 0 });
  }

  function moveCell(event: KeyboardEvent<HTMLButtonElement>, row: number, column: number) {
    const offsets: Record<string, readonly [number, number]> = {
      ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1],
    };
    const offset = offsets[event.key];
    if (!offset) return;
    event.preventDefault();

    const nextRow = Math.max(0, Math.min(boardSize - 1, row + offset[0]));
    const nextColumn = Math.max(0, Math.min(boardSize - 1, column + offset[1]));
    const nextCell = nextRow * boardSize + nextColumn;
    event.currentTarget.closest('[role="grid"]')?.querySelector<HTMLButtonElement>(`[data-cell="${nextCell}"]`)?.focus();
  }

  return (
    <section className="interior-section work-section" aria-labelledby="game-of-life">
      <h2 id="game-of-life">Conway’s Game of Life</h2>
      <div className="editorial-prose">
        <p id="life-grid-instructions">Choose a starting pattern or toggle cells yourself, then advance one generation at a time. Use the arrow keys to move between cells and Space or Enter to toggle one. Cells beyond the board are treated as empty.</p>
      </div>
      <fieldset className="lab-demo" disabled={!interactive}>
        <legend className="sr-only">Game of Life controls</legend>
        <div className="lab-controls">
          <label htmlFor="life-pattern">Starting pattern</label>
          <select id="life-pattern" value={pattern} onChange={(event) => reset(event.target.value as Pattern)}>
            <option value="glider">Glider</option>
            <option value="blinker">Blinker</option>
            <option value="blank">Blank</option>
          </select>
          <button type="button" onClick={() => setSimulation(({ board, generation }) => ({
            board: stepLife(board),
            generation: generation + 1,
          }))}>Step</button>
          <button type="button" onClick={() => reset(pattern)}>Reset</button>
        </div>
        <div className="lab-board" role="grid" aria-label="Game of Life board" aria-describedby="life-grid-instructions">
          {cellLabels.map((row) => (
            <div className="lab-row" role="row" key={row}>
              {cellLabels.map((column) => {
                const index = row * boardSize + column;
                return (
                  <div role="gridcell" key={column}>
                    <button
                      type="button"
                      aria-label={`Row ${row + 1}, column ${column + 1}`}
                      aria-pressed={board[index]}
                      data-cell={index}
                      tabIndex={activeCell === index ? 0 : -1}
                      onFocus={() => setActiveCell(index)}
                      onKeyDown={(event) => moveCell(event, row, column)}
                      onClick={() => setSimulation(({ board, generation }) => ({
                        board: board.map((alive, cell) => cell === index ? !alive : alive),
                        generation,
                      }))}
                    />
                  </div>
                );
              })}
            </div>
          ))}
        </div>
        <p className="interior-meta" role="status">Generation {generation} · Live cells {board.filter(Boolean).length}</p>
      </fieldset>
    </section>
  );
}

function ElementaryDemo({ interactive }: { interactive: boolean }) {
  const [rule, setRule] = useState(30);
  const [simulation, setSimulation] = useState({ rows: [initialRow], generation: 0 });
  const { rows, generation } = simulation;

  function reset() {
    setSimulation({ rows: [initialRow], generation: 0 });
  }

  return (
    <section className="interior-section work-section" aria-labelledby="one-dimensional">
      <h2 id="one-dimensional">One-dimensional automata</h2>
      <p className="editorial-prose">Each new row follows a rule based on the three cells above it. Start with one live cell and compare the patterns produced by Rules 30, 90 and 110.</p>
      <fieldset className="lab-demo" disabled={!interactive}>
        <legend className="sr-only">One-dimensional automata controls</legend>
        <div className="lab-controls">
          <label htmlFor="elementary-rule">Rule</label>
          <select id="elementary-rule" value={rule} onChange={(event) => {
            setRule(Number(event.target.value));
            reset();
          }}>
            <option value="30">30</option>
            <option value="90">90</option>
            <option value="110">110</option>
          </select>
          <button type="button" onClick={() => setSimulation(({ rows, generation }) => ({
            rows: [...rows.slice(-(historyLimit - 1)), stepElementary(rows[rows.length - 1], rule)],
            generation: generation + 1,
          }))}>Step</button>
          <button type="button" onClick={reset}>Reset</button>
        </div>
        <div className="lab-history" aria-hidden="true">
          {rows.map((row, index) => (
            <div className="lab-history__row" key={generation - rows.length + index}>
              {row.map((alive, position) => <span key={position} data-alive={alive} />)}
            </div>
          ))}
        </div>
        <p className="interior-meta" role="status">
          Generation {generation} · Live columns {rows[rows.length - 1].flatMap((alive, position) => alive ? [position + 1] : []).join(", ") || "none"}
        </p>
      </fieldset>
    </section>
  );
}

export function PlaygroundDemos() {
  const interactive = useSyncExternalStore(subscribe, () => true, () => false);

  return (
    <>
      <noscript><p className="editorial-prose">The starting patterns are shown below. Enable JavaScript to change the rules or step the simulations.</p></noscript>
      <LifeDemo interactive={interactive} />
      <ElementaryDemo interactive={interactive} />
    </>
  );
}
