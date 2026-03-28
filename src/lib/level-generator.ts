import type { GridSize, Level, NodeState, NodeType, TutorialStep } from '../types/game'
import { activateNode, createGrid } from './grid-engine'

export function mulberry32(seed: number): () => number {
  let s = seed >>> 0
  return function () {
    s += 0x6d2b79f5
    let t = s
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export interface LevelConfig {
  id: number
  gridSize: GridSize
  nodeTypes: Record<string, NodeType>
  par: number
  seed: number
  tutorialSteps?: TutorialStep[]
}

export function generateLevel(config: LevelConfig): Level {
  const { id, gridSize, nodeTypes, par, seed, tutorialSteps } = config
  const totalCells = gridSize.rows * gridSize.cols

  const targetPattern: NodeState[][] = Array.from({ length: gridSize.rows }, () =>
    Array(gridSize.cols).fill('off') as NodeState[]
  )

  let attempts = 0
  const maxAttempts = 10

  while (attempts < maxAttempts) {
    const rand = mulberry32(seed + attempts * 9999)

    let grid = createGrid(gridSize, nodeTypes, targetPattern)
    const solutionReversed: number[][] = []

    for (let i = 0; i < par; i++) {
      const idx = Math.floor(rand() * totalCells)
      const r = Math.floor(idx / gridSize.cols)
      const c = idx % gridSize.cols
      const result = activateNode(grid, r, c)
      grid = result.newGrid
      solutionReversed.push([r, c])
    }

    const initialPattern: NodeState[][] = grid.map(row => row.map(node => node.state))

    let differs = false
    outer: for (let r = 0; r < gridSize.rows; r++) {
      for (let c = 0; c < gridSize.cols; c++) {
        if (initialPattern[r]?.[c] !== targetPattern[r]?.[c]) {
          differs = true
          break outer
        }
      }
    }

    if (!differs) {
      attempts++
      continue
    }

    const solution = [...solutionReversed].reverse()

    return {
      id,
      gridSize,
      nodeTypes,
      targetPattern,
      initialPattern,
      par,
      solution,
      tutorialSteps,
    }
  }

  // Fallback
  const fallbackInitial: NodeState[][] = Array.from({ length: gridSize.rows }, (_, r) =>
    Array.from({ length: gridSize.cols }, (_, c) => ((r + c) % 2 === 0 ? 'on' : 'off') as NodeState)
  )
  return {
    id,
    gridSize,
    nodeTypes,
    targetPattern,
    initialPattern: fallbackInitial,
    par,
    solution: [[0, 0]],
    tutorialSteps,
  }
}
