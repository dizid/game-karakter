import type { GridNode, GridSize, NodeState } from '../types/game'
import { activateNode, checkWin } from './grid-engine'

function serializeGrid(grid: GridNode[][]): string {
  return grid.map(row => row.map(n => n.state === 'on' ? '1' : '0').join('')).join('|')
}

export function findNextMove(
  grid: GridNode[][],
  targetPattern: NodeState[][],
  gridSize: GridSize,
  _nodeTypes?: Record<string, string>
): { row: number; col: number } | null {
  if (checkWin(grid, targetPattern)) return null

  // BFS with depth limit
  const maxDepth = 12
  const visited = new Set<string>()
  visited.add(serializeGrid(grid))

  interface QueueItem {
    grid: GridNode[][]
    firstMove: { row: number; col: number }
    depth: number
  }

  const queue: QueueItem[] = []

  // Seed queue with all possible first moves
  for (let r = 0; r < gridSize.rows; r++) {
    for (let c = 0; c < gridSize.cols; c++) {
      const result = activateNode(grid, r, c)
      const key = serializeGrid(result.newGrid)
      if (!visited.has(key)) {
        visited.add(key)
        if (checkWin(result.newGrid, targetPattern)) {
          return { row: r, col: c }
        }
        queue.push({
          grid: result.newGrid,
          firstMove: { row: r, col: c },
          depth: 1,
        })
      }
    }
  }

  // BFS
  while (queue.length > 0) {
    const item = queue.shift()!
    if (item.depth >= maxDepth) continue

    // Limit visited set size to prevent browser freezing
    if (visited.size > 50000) break

    for (let r = 0; r < gridSize.rows; r++) {
      for (let c = 0; c < gridSize.cols; c++) {
        const result = activateNode(item.grid, r, c)
        const key = serializeGrid(result.newGrid)
        if (!visited.has(key)) {
          visited.add(key)
          if (checkWin(result.newGrid, targetPattern)) {
            return item.firstMove
          }
          queue.push({
            grid: result.newGrid,
            firstMove: item.firstMove,
            depth: item.depth + 1,
          })
        }
      }
    }
  }

  // Fallback: return first cell that changes state
  for (let r = 0; r < gridSize.rows; r++) {
    for (let c = 0; c < gridSize.cols; c++) {
      const result = activateNode(grid, r, c)
      if (serializeGrid(result.newGrid) !== serializeGrid(grid)) {
        return { row: r, col: c }
      }
    }
  }

  return null
}
