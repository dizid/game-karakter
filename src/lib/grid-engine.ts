import type { GridNode, GridSize, NodeState, NodeType, ToggleResult } from '../types/game'

function cloneNode(node: GridNode): GridNode {
  return { ...node }
}

export function cloneGrid(grid: GridNode[][]): GridNode[][] {
  return grid.map(row => row.map(cloneNode))
}

export function createGrid(
  gridSize: GridSize,
  nodeTypes: Record<string, NodeType>,
  initialPattern: NodeState[][]
): GridNode[][] {
  const grid: GridNode[][] = []
  for (let r = 0; r < gridSize.rows; r++) {
    const row: GridNode[] = []
    for (let c = 0; c < gridSize.cols; c++) {
      const key = `${r},${c}`
      const type: NodeType = nodeTypes[key] ?? 'normal'
      const state: NodeState = initialPattern[r]?.[c] ?? 'off'
      row.push({
        row: r,
        col: c,
        type,
        state,
        shieldActive: type === 'shield',
      })
    }
    grid.push(row)
  }
  return grid
}

export function getAffectedCells(
  grid: GridNode[][],
  row: number,
  col: number
): { row: number; col: number }[] {
  const rows = grid.length
  const cols = grid[0]?.length ?? 0
  const node = grid[row]?.[col]

  if (!node) return []

  const inBounds = (r: number, c: number) => r >= 0 && r < rows && c >= 0 && c < cols

  if (node.type === 'shield') {
    if (node.shieldActive) {
      return [{ row, col }]
    }
  }

  if (node.type === 'pulse') {
    const cells: { row: number; col: number }[] = [{ row, col }]
    const diagonals: [number, number][] = [[-1, -1], [-1, 1], [1, -1], [1, 1]]
    for (const [dr, dc] of diagonals) {
      const nr = row + dr
      const nc = col + dc
      if (inBounds(nr, nc)) {
        cells.push({ row: nr, col: nc })
      }
    }
    return cells
  }

  if (node.type === 'amplifier') {
    const cells: { row: number; col: number }[] = [{ row, col }]
    const directions: [number, number][] = [[-1, 0], [1, 0], [0, -1], [0, 1]]
    for (const [dr, dc] of directions) {
      const nr1 = row + dr
      const nc1 = col + dc
      if (inBounds(nr1, nc1)) {
        cells.push({ row: nr1, col: nc1 })
      }
      const nr2 = row + dr * 2
      const nc2 = col + dc * 2
      if (inBounds(nr2, nc2)) {
        cells.push({ row: nr2, col: nc2 })
      }
    }
    return cells
  }

  // Normal (and shield with shieldActive=false)
  const cells: { row: number; col: number }[] = [{ row, col }]
  const directions: [number, number][] = [[-1, 0], [1, 0], [0, -1], [0, 1]]
  for (const [dr, dc] of directions) {
    const nr = row + dr
    const nc = col + dc
    if (inBounds(nr, nc)) {
      cells.push({ row: nr, col: nc })
    }
  }
  return cells
}

function toggleState(state: NodeState): NodeState {
  return state === 'on' ? 'off' : 'on'
}

export function activateNode(
  grid: GridNode[][],
  row: number,
  col: number
): ToggleResult {
  const newGrid = cloneGrid(grid)
  const node = newGrid[row]?.[col]

  if (!node) {
    return { newGrid, affectedCells: [], shieldBlocked: false }
  }

  if (node.type === 'shield' && node.shieldActive) {
    node.shieldActive = false
    return {
      newGrid,
      affectedCells: [{ row, col }],
      shieldBlocked: true,
    }
  }

  const affectedCells = getAffectedCells(grid, row, col)

  for (const { row: r, col: c } of affectedCells) {
    const cell = newGrid[r]?.[c]
    if (cell) {
      cell.state = toggleState(cell.state)
    }
  }

  return {
    newGrid,
    affectedCells,
    shieldBlocked: false,
  }
}

export function checkWin(grid: GridNode[][], targetPattern: NodeState[][]): boolean {
  for (let r = 0; r < grid.length; r++) {
    const gridRow = grid[r]
    const targetRow = targetPattern[r]
    if (!gridRow || !targetRow) return false
    for (let c = 0; c < gridRow.length; c++) {
      if (gridRow[c]?.state !== targetRow[c]) {
        return false
      }
    }
  }
  return true
}

export function calculateStars(movesUsed: number, par: number): 0 | 1 | 2 | 3 {
  if (movesUsed <= par) return 3
  if (movesUsed <= par + 3) return 2
  return 1
}
