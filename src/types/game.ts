export type NodeType = 'normal' | 'amplifier' | 'shield' | 'pulse'
export type NodeState = 'off' | 'on'

export interface GridNode {
  row: number
  col: number
  type: NodeType
  state: NodeState
  shieldActive: boolean
}

export interface GridSize {
  rows: number
  cols: number
}

export interface ToggleResult {
  newGrid: GridNode[][]
  affectedCells: { row: number; col: number }[]
  shieldBlocked: boolean
}

export interface Level {
  id: number
  gridSize: GridSize
  nodeTypes: Record<string, NodeType>
  targetPattern: NodeState[][]
  initialPattern: NodeState[][]
  par: number
  solution: number[][]
  tutorialSteps?: TutorialStep[]
}

export interface TutorialStep {
  message: string
  highlightCell?: { row: number; col: number }
  requireAction?: 'click_cell' | 'click_undo' | 'click_hint'
}

export interface LevelProgress {
  completed: boolean
  bestStars: number
  bestMoves: number
}

export interface SaveData {
  version: number
  levelProgress: Record<number, LevelProgress>
  settings: Settings
}

export interface Settings {
  animationSpeed: 'fast' | 'normal' | 'skip'
  reducedMotion: boolean
  soundEnabled: boolean
}
